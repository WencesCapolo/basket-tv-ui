import type * as React from 'react';
declare const VARIANTES: {
    readonly primario: "bg-[var(--accent)] text-white hover:bg-[var(--accent-strong)]";
    readonly secundario: "border border-[var(--border)] bg-[var(--surface)] text-[var(--foreground)] hover:bg-[var(--background-soft)]";
    readonly fantasma: "border border-transparent bg-transparent text-[var(--muted)] hover:bg-[var(--background-soft)] hover:text-[var(--foreground)]";
    readonly peligro: "border border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent-strong)] hover:bg-[var(--accent-border)]";
    /** On a dark bar, like the actions of a selected row. */
    readonly sobreOscuro: "border border-transparent bg-transparent text-[var(--n-300)] hover:bg-white/10 hover:text-white";
};
declare const TAMANOS: {
    readonly chico: "px-3 py-1.5 font-semibold";
    readonly normal: "px-4 py-2.5 font-semibold";
    readonly grande: "h-[52px] px-5 font-extrabold";
};
export type VarianteDeBoton = keyof typeof VARIANTES;
export type TamanoDeBoton = keyof typeof TAMANOS;
export type BotonProps = React.ComponentProps<'button'> & {
    variante?: VarianteDeBoton;
    tamano?: TamanoDeBoton;
    /** In `primario` it gets its own darker block at the end; in the others it goes before the text. */
    icono?: React.ReactNode;
};
/** The button of every app. `type="button"` unless told otherwise. */
export declare function Boton({ variante, tamano, icono, type, className, children, ...props }: BotonProps): React.JSX.Element;
export {};
