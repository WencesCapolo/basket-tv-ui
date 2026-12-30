import * as React from 'react';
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
export declare function Desplazable({ className, clasesDelPanel, clasesDelContenido, clasesDeLaEsquina, children }: DesplazableProps): React.JSX.Element;
