/** The least a thumb measures, so it can always be grabbed. */
const LARGO_MINIMO = 44;
/** Where the thumb of a scrollbar goes, or null when everything fits. */
export function medirPulgar({ visible, total, posicion, pista }) {
    const recorrido = total - visible;
    // Fractional layouts report one pixel of overflow that cannot be scrolled.
    if (recorrido <= 1)
        return null;
    const largo = Math.min(pista, Math.max(LARGO_MINIMO, (pista * visible) / total));
    const libre = pista - largo;
    return {
        largo,
        desde: (Math.min(Math.max(posicion, 0), recorrido) / recorrido) * libre,
        razon: libre > 0 ? recorrido / libre : 0,
    };
}
