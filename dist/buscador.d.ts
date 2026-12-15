import type * as React from 'react';
export type BuscadorProps = Omit<React.ComponentProps<'input'>, 'type'>;
/** The Portal's toolbar search field: a `type="search"` input with the magnifier inside. `className` goes on the wrapper, for layout. */
export declare function Buscador({ className, ...props }: BuscadorProps): React.JSX.Element;
