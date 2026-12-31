'use client';

import * as React from 'react';
import { medirPulgar } from './pulgar.js';
import { unir } from './unir.js';

/** How long the content takes to catch up with the thumb: enough to feel soft, too little to lag. */
const INERCIA_MS = 70;
const PIXELES_POR_LINEA = 40;

const EJES = {
  horizontal: { posicion: 'scrollLeft', total: 'scrollWidth', visible: 'clientWidth', puntero: 'clientX', borde: 'left', largo: 'width', mover: 'translateX' },
  vertical: { posicion: 'scrollTop', total: 'scrollHeight', visible: 'clientHeight', puntero: 'clientY', borde: 'top', largo: 'height', mover: 'translateY' },
} as const;

type Eje = keyof typeof EJES;

const prefiereSinMovimiento = () => window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;

/** Takes `elemento` to a position along one axis, easing out. A new target while it moves only redirects it. */
function crearMovimiento(elemento: HTMLElement, eje: Eje) {
  const { posicion, total, visible } = EJES[eje];
  let cuadro = 0;
  let actual = 0;
  let destino = 0;
  let antes = 0;

  function avanzar(ahora: number) {
    const lapso = Math.max(0, ahora - antes);
    antes = ahora;
    actual += (destino - actual) * (1 - Math.exp(-lapso / INERCIA_MS));
    const llego = Math.abs(destino - actual) < 0.5;
    if (llego) actual = destino;
    elemento[posicion] = actual;
    cuadro = llego ? 0 : requestAnimationFrame(avanzar);
  }

  function frenar() {
    cancelAnimationFrame(cuadro);
    cuadro = 0;
  }

  function ir(a: number) {
    destino = Math.min(Math.max(a, 0), elemento[total] - elemento[visible]);
    if (prefiereSinMovimiento()) {
      frenar();
      elemento[posicion] = destino;
      return;
    }
    if (cuadro) return;
    actual = elemento[posicion];
    antes = performance.now();
    cuadro = requestAnimationFrame(avanzar);
  }

  return { ir, frenar, sumar: (delta: number) => ir((cuadro ? destino : elemento[posicion]) + delta) };
}

/**
 * One axis of the scroller's own scrollbar. The browser still does the
 * scrolling: the thumb only follows `scroll` and never answers it, so it cannot
 * cut a wheel or trackpad movement short.
 */
function Barra({ eje, cuerpo, className }: { eje: Eje; cuerpo: React.RefObject<HTMLDivElement | null>; className: string }) {
  const pista = React.useRef<HTMLDivElement>(null);
  const pulgar = React.useRef<HTMLDivElement>(null);
  const horizontal = eje === 'horizontal';

  React.useLayoutEffect(() => {
    const { posicion, total, visible, puntero, borde, largo, mover } = EJES[eje];
    const contenido = cuerpo.current;
    const barra = pista.current;
    const asa = pulgar.current;
    if (!contenido || !barra || !asa) return;

    const movimiento = crearMovimiento(contenido, eje);
    let agarre: { puntero: number; posicion: number } | null = null;

    const medir = () =>
      medirPulgar({ visible: contenido[visible], total: contenido[total], posicion: contenido[posicion], pista: barra[visible] });

    function pintar() {
      barra!.hidden = contenido![total] - contenido![visible] <= 1;
      const medida = medir();
      if (!medida) return;
      asa!.style[largo] = `${medida.largo}px`;
      asa!.style.transform = `${mover}(${medida.desde}px)`;
    }

    function alApretar(evento: PointerEvent) {
      if (evento.button !== 0) return;
      evento.preventDefault();
      if (evento.target === asa) {
        agarre = { puntero: evento[puntero], posicion: contenido![posicion] };
        barra!.setPointerCapture?.(evento.pointerId);
        barra!.dataset.agarrada = '';
        return;
      }
      const haciaAtras = evento[puntero] < asa!.getBoundingClientRect()[borde];
      movimiento.sumar((haciaAtras ? -0.8 : 0.8) * contenido![visible]);
    }

    function alMover(evento: PointerEvent) {
      const medida = agarre && medir();
      if (agarre && medida) movimiento.ir(agarre.posicion + (evento[puntero] - agarre.puntero) * medida.razon);
    }

    function alSoltar() {
      agarre = null;
      delete barra!.dataset.agarrada;
    }

    function alGirarSobreLaBarra(evento: WheelEvent) {
      const delta = horizontal ? evento.deltaX || evento.deltaY : evento.deltaY;
      if (!delta) return;
      evento.preventDefault();
      movimiento.sumar(delta * (evento.deltaMode === WheelEvent.DOM_DELTA_LINE ? PIXELES_POR_LINEA : 1));
    }

    const observador = new ResizeObserver(pintar);
    observador.observe(contenido);
    observador.observe(barra);
    if (contenido.firstElementChild) observador.observe(contenido.firstElementChild);

    contenido.addEventListener('scroll', pintar, { passive: true });
    contenido.addEventListener('wheel', movimiento.frenar, { passive: true });
    contenido.addEventListener('touchstart', movimiento.frenar, { passive: true });
    barra.addEventListener('pointerdown', alApretar);
    barra.addEventListener('pointermove', alMover);
    barra.addEventListener('pointerup', alSoltar);
    barra.addEventListener('pointercancel', alSoltar);
    barra.addEventListener('wheel', alGirarSobreLaBarra, { passive: false });
    pintar();

    return () => {
      movimiento.frenar();
      observador.disconnect();
      contenido.removeEventListener('scroll', pintar);
      contenido.removeEventListener('wheel', movimiento.frenar);
      contenido.removeEventListener('touchstart', movimiento.frenar);
      barra.removeEventListener('pointerdown', alApretar);
      barra.removeEventListener('pointermove', alMover);
      barra.removeEventListener('pointerup', alSoltar);
      barra.removeEventListener('pointercancel', alSoltar);
      barra.removeEventListener('wheel', alGirarSobreLaBarra);
    };
  }, [cuerpo, eje, horizontal]);

  return (
    <div ref={pista} data-barra={eje} className={unir('group/barra touch-none select-none', className)}>
      {horizontal && <span className="pointer-events-none absolute inset-x-2.5 top-[7px] h-0.5 rounded-full bg-[var(--n-200)]" />}
      <div ref={pulgar} className={unir('absolute', horizontal ? 'inset-y-0 left-0' : 'inset-x-0 top-0')}>
        <span
          className={unir(
            'pointer-events-none absolute rounded-full bg-[var(--n-900)] transition-[inset] motion-reduce:transition-none forced-colors:bg-[CanvasText]',
            horizontal
              ? 'inset-x-2.5 inset-y-1.5 group-hover/barra:inset-y-[5px] group-data-agarrada/barra:inset-y-[5px]'
              : 'inset-x-1.5 inset-y-1 group-hover/barra:inset-x-[5px] group-data-agarrada/barra:inset-x-[5px]',
          )}
        />
      </div>
    </div>
  );
}

export type DesplazableProps = {
  className?: string;
  /** The box around the content and its scrollbars: border, background, height on a phone. */
  clasesDelPanel?: string;
  clasesDelContenido?: string;
  /** The corner beside a sticky `<thead>`, above the vertical scrollbar: its background and border. */
  clasesDeLaEsquina?: string;
  /** A single element, usually a table. */
  children: React.ReactNode;
};

/**
 * A long, wide table that from `sm` up fills what `Marco` (`alto="pantalla"`)
 * leaves it and scrolls on its own, with the package's scrollbars. The
 * horizontal one sticks to the bottom of the window, so it is at hand even when
 * the table does not fit.
 */
export function Desplazable({ className, clasesDelPanel, clasesDelContenido, clasesDeLaEsquina, children }: DesplazableProps) {
  const cuerpo = React.useRef<HTMLDivElement>(null);
  const [altoDeCabecera, setAltoDeCabecera] = React.useState(0);

  React.useLayoutEffect(() => {
    const cabecera = cuerpo.current?.querySelector('thead');
    if (!cabecera) return;
    const observador = new ResizeObserver(() => setAltoDeCabecera(cabecera.offsetHeight));
    observador.observe(cabecera);
    return () => observador.disconnect();
  }, []);

  return (
    <div className={unir('relative flex flex-1 flex-col sm:min-h-80', className)}>
      {/* Absolute: in the flow it would be as tall as all the rows. `clip` and
          not `hidden`, which would keep the bar from sticking to the window. */}
      <div className={unir('isolate flex flex-1 flex-col overflow-clip sm:absolute sm:inset-0', clasesDelPanel)}>
        <div className="relative flex min-h-0 flex-1 flex-col">
          <div
            ref={cuerpo}
            className={unir(
              'mr-4 min-h-0 flex-1 overflow-auto overscroll-x-contain [scrollbar-width:none] [&::-webkit-scrollbar]:hidden',
              clasesDelContenido,
            )}
          >
            {children}
          </div>
          <div aria-hidden className="absolute inset-y-0 right-0 flex w-4 flex-col">
            <div className={unir('shrink-0', clasesDeLaEsquina)} style={{ height: altoDeCabecera }} />
            <Barra eje="vertical" cuerpo={cuerpo} className="relative min-h-0 flex-1" />
          </div>
        </div>
        <div aria-hidden className="sticky bottom-0 z-30 shrink-0 bg-[var(--surface)]">
          <Barra eje="horizontal" cuerpo={cuerpo} className="relative h-4" />
        </div>
      </div>
    </div>
  );
}
