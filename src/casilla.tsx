import type * as React from 'react';
import { Icono } from './iconos.js';
import { unir } from './unir.js';

export type CasillaProps = Omit<React.ComponentProps<'input'>, 'type' | 'children'> & {
  /** The text beside the box. Without it, give the box an `aria-label` (a grid cell). */
  texto?: React.ReactNode;
};

export type TarjetaConCasillaProps = Omit<React.ComponentProps<'input'>, 'type' | 'children'> & {
  texto: React.ReactNode;
  /** Drawn in a tile to the left of the text. */
  icono?: React.ReactNode;
};

/** A checkbox drawn with the tokens. A native `<input type="checkbox">` underneath: same props, form and keyboard. */
export function Casilla({ texto, className, disabled, ...props }: CasillaProps) {
  return (
    <label className={unir('inline-flex items-center gap-2 text-sm text-[var(--foreground)]', disabled ? 'cursor-not-allowed opacity-55' : 'cursor-pointer', className)}>
      <Caja {...props} disabled={disabled} />
      {texto}
    </label>
  );
}

const TARJETA =
  'flex w-full items-center gap-4 rounded-[var(--panel-radius)] border border-[var(--border)] bg-[var(--surface)] px-4 py-4 text-left transition has-[:checked]:border-[var(--accent)] has-[:checked]:bg-[var(--accent-soft)] has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-[var(--accent-border)]';

/** A Casilla as a whole clickable card, for picking one or more options of a short list. */
export function TarjetaConCasilla({ texto, icono, className, disabled, ...props }: TarjetaConCasillaProps) {
  return (
    <label className={unir(TARJETA, disabled ? 'cursor-not-allowed opacity-55' : 'cursor-pointer hover:border-[var(--accent-border)] hover:bg-[var(--accent-soft)]', className)}>
      {icono ? <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-[var(--background-soft)] text-[var(--foreground)]">{icono}</span> : null}
      <span className="min-w-0 flex-1 text-[15px] font-bold text-[var(--foreground)]">{texto}</span>
      <Caja {...props} disabled={disabled} />
    </label>
  );
}

function Caja(props: Omit<React.ComponentProps<'input'>, 'type' | 'children'>) {
  return (
    <span className="relative grid size-4 shrink-0 place-items-center">
      <input
        {...props}
        type="checkbox"
        className="peer size-4 appearance-none rounded-[4px] border border-[var(--n-300)] bg-[var(--surface)] outline-none transition checked:border-[var(--accent)] checked:bg-[var(--accent)] focus-visible:ring-2 focus-visible:ring-[var(--accent-border)] disabled:cursor-not-allowed"
      />
      <Icono nombre="elegida" grosor={3} className="pointer-events-none absolute size-3 text-white opacity-0 peer-checked:opacity-100" />
    </span>
  );
}
