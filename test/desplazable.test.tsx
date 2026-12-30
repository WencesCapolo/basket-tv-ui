import { cleanup, fireEvent, render } from '@testing-library/react';
import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import { Desplazable } from '../src/desplazable';

// jsdom has no layout: a 500 px window over a 1000 px wide table that fits in height.
beforeEach(() => {
  vi.stubGlobal('ResizeObserver', class { observe() {} disconnect() {} });
  vi.stubGlobal('matchMedia', () => ({ matches: true }));
  vi.spyOn(Element.prototype, 'clientWidth', 'get').mockReturnValue(500);
  vi.spyOn(Element.prototype, 'scrollWidth', 'get').mockReturnValue(1000);
});

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

function montar() {
  const { container } = render(
    <Desplazable>
      <table />
    </Desplazable>,
  );
  const barra = (eje: string) => container.querySelector<HTMLElement>(`[data-barra=${eje}]`)!;
  return {
    cuerpo: container.querySelector('table')!.parentElement!,
    horizontal: barra('horizontal'),
    vertical: barra('vertical'),
    pulgar: barra('horizontal').lastElementChild as HTMLElement,
  };
}

it('shows only the scrollbar of the axis that overflows', () => {
  const { horizontal, vertical } = montar();
  expect(horizontal.hidden).toBe(false);
  expect(vertical.hidden).toBe(true);
});

it('follows the content without ever moving it', () => {
  const { cuerpo, pulgar } = montar();
  const escrituras = vi.fn();
  Object.defineProperty(cuerpo, 'scrollLeft', { get: () => 250, set: escrituras });

  fireEvent.scroll(cuerpo);

  expect(pulgar.style.transform).toBe('translateX(125px)');
  expect(escrituras).not.toHaveBeenCalled();
});

it('moves the content in proportion to the drag, and stops at the end', () => {
  const { cuerpo, horizontal, pulgar } = montar();

  fireEvent.pointerDown(pulgar, { button: 0, clientX: 10 });
  fireEvent.pointerMove(horizontal, { clientX: 110 });
  expect(cuerpo.scrollLeft).toBe(200);

  fireEvent.pointerMove(horizontal, { clientX: 900 });
  expect(cuerpo.scrollLeft).toBe(500);

  fireEvent.pointerUp(horizontal);
  fireEvent.pointerMove(horizontal, { clientX: 10 });
  expect(cuerpo.scrollLeft).toBe(500);
});

it('moves most of a page when the bar is pressed beside the thumb', () => {
  const { cuerpo, horizontal } = montar();
  fireEvent.pointerDown(horizontal, { button: 0, clientX: 400 });
  expect(cuerpo.scrollLeft).toBe(400);
});
