import { type AnchorHTMLAttributes, type ComponentType, type ReactNode } from 'react';
export interface EnlaceDeNavegacion {
    readonly clave: string;
    readonly titulo: string;
    /** Each app brings its own icon (lucide, inline SVG…), sized by the nav. */
    readonly icono: ReactNode;
    readonly href: string;
    readonly activa: boolean;
    /** Navigates without reloading; a ctrl-click still opens a new tab. */
    readonly onElegir?: () => void;
    /** The sidebar shows it as a small label where it changes: "Caja", "Análisis"… */
    readonly grupo?: string;
}
/** A plain `<a>` by default; a Next app passes `next/link`. */
export type ComponenteDeEnlace = ComponentType<AnchorHTMLAttributes<HTMLAnchorElement> & {
    href: string;
}>;
declare const ANCHOS: {
    readonly normal: "max-w-6xl";
    readonly amplio: "max-w-none";
};
/**
 * The shell every basket-app.com app shares: the navy sidebar with the brand,
 * the sections and "Elegir aplicación" (collapsible, a drawer below lg); the
 * sticky header with "Volver" (back inside the app, the launcher at its top)
 * and the user; and the page.
 */
export declare function Marco({ children, nombreDeApp, secciones, lanzadorUrl, cabecera, ancho, alto, enlace, logo, logoEnCabecera, }: {
    children: ReactNode;
    /** Under the logo, in the sidebar: "Incidencias", "Facturación"… */
    nombreDeApp: string;
    secciones?: readonly EnlaceDeNavegacion[];
    /** The Portal's app launcher. Without it there is no Volver nor Elegir aplicación. */
    lanzadorUrl?: string | null;
    /** The right side of the header: a bell, `MenuDeUsuario` (or the user chip and logout). */
    cabecera?: ReactNode;
    ancho?: keyof typeof ANCHOS;
    /**
     * `pantalla`: from sm up the page is as tall as the window, and a child with
     * `flex-1 min-h-0` takes the rest and scrolls on its own, its scrollbars in view.
     */
    alto?: 'contenido' | 'pantalla';
    enlace?: ComponenteDeEnlace;
    /** White logo, for the navy sidebar. */
    logo?: string;
    /** Red logo, for the white header below lg. */
    logoEnCabecera?: string;
}): import("react").JSX.Element;
/**
 * Portal's ghost logout button, as a link. `href` is always `${portalUrl}/logout`:
 * a full navigation to the Portal's route handler, which ends the shared session
 * and clears the cookies of every subdomain. Always a plain `<a>`: a client
 * link could prefetch it and sign the person out by itself.
 */
export declare function BotonDeSalir({ href }: {
    href: string;
}): import("react").JSX.Element;
export {};
