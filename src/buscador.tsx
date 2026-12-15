import type * as React from 'react';
import { CLASES_DE_CAMPO } from './campo.js';
import { Icono } from './iconos.js';
import { unir } from './unir.js';

export type BuscadorProps = Omit<React.ComponentProps<'input'>, 'type'>;

/** The Portal's toolbar search field: a `type="search"` input with the magnifier inside. `className` goes on the wrapper, for layout. */
export function Buscador({ className, ...props }: BuscadorProps) {
  return (
    <div className={unir('relative min-w-0', className)}>
      <Icono nombre="buscar" className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[var(--n-500)]" />
      <input autoComplete="off" {...props} type="search" className={unir(CLASES_DE_CAMPO.campo, 'h-[52px] pl-11')} />
    </div>
  );
}
