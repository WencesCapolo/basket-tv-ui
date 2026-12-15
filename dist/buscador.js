import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { CLASES_DE_CAMPO } from './campo.js';
import { Icono } from './iconos.js';
import { unir } from './unir.js';
/** The Portal's toolbar search field: a `type="search"` input with the magnifier inside. `className` goes on the wrapper, for layout. */
export function Buscador({ className, ...props }) {
    return (_jsxs("div", { className: unir('relative min-w-0', className), children: [_jsx(Icono, { nombre: "buscar", className: "pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[var(--n-500)]" }), _jsx("input", { autoComplete: "off", ...props, type: "search", className: unir(CLASES_DE_CAMPO.campo, 'h-[52px] pl-11') })] }));
}
