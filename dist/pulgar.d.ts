export interface MedidasDeDesplazamiento {
    /** What fits in view. */
    readonly visible: number;
    /** What there is to see. */
    readonly total: number;
    /** How far the content has moved. */
    readonly posicion: number;
    /** The length of the bar the thumb runs on. */
    readonly pista: number;
}
export interface Pulgar {
    readonly largo: number;
    readonly desde: number;
    /** Content pixels per thumb pixel: what a drag is multiplied by. */
    readonly razon: number;
}
/** Where the thumb of a scrollbar goes, or null when everything fits. */
export declare function medirPulgar({ visible, total, posicion, pista }: MedidasDeDesplazamiento): Pulgar | null;
