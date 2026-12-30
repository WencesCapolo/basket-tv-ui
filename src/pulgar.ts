/** The least a thumb measures, so it can always be grabbed. */
const LARGO_MINIMO = 44;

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
export function medirPulgar({ visible, total, posicion, pista }: MedidasDeDesplazamiento): Pulgar | null {
  const recorrido = total - visible;
  // Fractional layouts report one pixel of overflow that cannot be scrolled.
  if (recorrido <= 1) return null;
  const largo = Math.min(pista, Math.max(LARGO_MINIMO, (pista * visible) / total));
  const libre = pista - largo;
  return {
    largo,
    desde: (Math.min(Math.max(posicion, 0), recorrido) / recorrido) * libre,
    razon: libre > 0 ? recorrido / libre : 0,
  };
}
