import { jsx as _jsx, Fragment as _Fragment, jsxs as _jsxs } from "react/jsx-runtime";
import { unir } from './unir.js';
const VARIANTES = {
    primario: 'bg-[var(--accent)] text-white hover:bg-[var(--accent-strong)]',
    secundario: 'border border-[var(--border)] bg-[var(--surface)] text-[var(--foreground)] hover:bg-[var(--background-soft)]',
    fantasma: 'border border-transparent bg-transparent text-[var(--muted)] hover:bg-[var(--background-soft)] hover:text-[var(--foreground)]',
    peligro: 'border border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent-strong)] hover:bg-[var(--accent-border)]',
    /** On a dark bar, like the actions of a selected row. */
    sobreOscuro: 'border border-transparent bg-transparent text-[var(--n-300)] hover:bg-white/10 hover:text-white',
};
const TAMANOS = {
    chico: 'px-3 py-1.5 font-semibold',
    normal: 'px-4 py-2.5 font-semibold',
    grande: 'h-[52px] px-5 font-extrabold',
};
/** The button of every app. `type="button"` unless told otherwise. */
export function Boton({ variante = 'primario', tamano = 'normal', icono, type = 'button', className, children, ...props }) {
    const partido = variante === 'primario' && Boolean(icono);
    return (_jsx("button", { type: type, className: unir('inline-flex items-center justify-center gap-2 rounded-[var(--panel-radius)] text-sm whitespace-nowrap transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] disabled:cursor-not-allowed disabled:opacity-50', TAMANOS[tamano], VARIANTES[variante], 
        // The block keeps its colour while the rest darkens towards it, never past it.
        partido && 'overflow-hidden pr-0 hover:bg-[color-mix(in_srgb,var(--accent),var(--accent-strong)_45%)]', className), ...props, children: partido ? (_jsxs(_Fragment, { children: [_jsx("span", { className: "flex flex-1 items-center justify-center", children: children }), _jsx("span", { className: unir('ml-2 flex items-center self-stretch bg-[var(--accent-strong)] px-3', tamano !== 'grande' && '-my-2.5', tamano === 'chico' && '-my-1.5 px-2'), children: icono })] })) : (_jsxs(_Fragment, { children: [icono, children] })) }));
}
