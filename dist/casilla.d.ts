import type * as React from 'react';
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
export declare function Casilla({ texto, className, disabled, ...props }: CasillaProps): React.JSX.Element;
/** A Casilla as a whole clickable card, for picking one or more options of a short list. */
export declare function TarjetaConCasilla({ texto, icono, className, disabled, ...props }: TarjetaConCasillaProps): React.JSX.Element;
