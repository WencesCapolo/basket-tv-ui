# basket-tv-ui

Estilos y marco compartidos de las apps de `basket-app.com` (Portal, Facturación, Incidencias, Analytics): que todas se vean como un solo producto.

- `estilos.css`: tokens (escala neutra cálida `--n-*`, rojo `--accent*`, verde `--ok*`, naranja de advertencia `--warn*`, navy `--navy-*`, radio, sombras, fuentes) y los colores de Tailwind que salen de ellos (`bg-n-50`, `text-accent`, `bg-warn-soft`…). Solo claro.
- `Marco`: la barra lateral navy con el logo blanco, el nombre de la app, las secciones (compactable, cajón debajo de `lg`) y **Elegir aplicación** al pie; el encabezado con **Volver** (atrás dentro de la app, el selector de apps desde la raíz) y la cabecera de la app.
- `CampanaDeSolicitudes`: la campana de Solicitudes de acceso y su modal, solo UI.
- `MenuDeUsuario`: el usuario en el encabezado. Desde `sm`, el chip y el botón de salir; en el celular, las iniciales abren un menú con el nombre, el rol, **Elegir aplicación** y **Cerrar sesión**.
- `Select`: el select del Portal: se usa como un `<select>` nativo, pero la lista abierta es propia, en la compu y en el celular.
- `Campo`, `AreaDeTexto`, `CampoDeFecha`, `CampoDeMes`, `CampoConSugerencias`, `Casilla`, `TarjetaConCasilla`, `CampoDeArchivo`: los demás campos de un formulario. Toda app arma sus formularios con estos y `Select`.
- `Boton`: el botón de todas las apps. `Desplazable`: una tabla larga y ancha con las barras de scroll propias.
- `ChipDeUsuario`, `BotonDeSalir`, `urlDelLanzador`, `urlDeSolicitud`, `unir` (une clases y resuelve choques de Tailwind como el `cn` del Portal, con `tailwind-merge`).

Requiere React 19 y Tailwind CSS 4.

## Uso

Se instala como dependencia de git, fijada a un tag:

```json
"basket-tv-ui": "github:<owner>/basket-tv-ui#v0.9.0"
```

`dist/` está commiteado: la instalación no compila nada.

### CSS

```css
@import 'tailwindcss';
@import 'basket-tv-ui/estilos.css';
```

`estilos.css` trae su propio `@source` a `dist/`, así Tailwind genera las clases del marco.

### Fuentes

Poppins, Oswald e IBM Plex Mono. En Next, con `next/font/google` y `variable: '--font-poppins'` / `'--font-oswald'` / `'--font-plex-mono'` en el `<html>`. En Vite, el `<link>` de Google Fonts: los tokens ya nombran las familias.

### Logos

Copiá `assets/basket-tv-horizontal-blanco.png` y `assets/basket-tv-horizontal-rojo.png` a `public/`. Si viven en otra ruta, pasalas con `logo` y `logoEnCabecera`.

### Marco

```tsx
'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Marco, MenuDeUsuario } from 'basket-tv-ui';

<Marco
  nombreDeApp="Incidencias"
  lanzadorUrl={urlDelLanzador(portalUrl)}
  enlace={Link}
  secciones={[{ clave: 'ar', titulo: 'Argentina', icono: <Radio />, href: '/ar', activa: pathname.startsWith('/ar') }]}
  cabecera={
    <MenuDeUsuario
      nombre="Ana Pérez"
      rol="Operador"
      salirUrl={`${portalUrl}/logout`}
      lanzadorUrl={urlDelLanzador(portalUrl)}
    />
  }
>
  {children}
</Marco>
```

Con `alto="pantalla"`, desde `sm` la página mide lo mismo que la ventana: un hijo con `flex-1 min-h-0` (una tabla larga) se queda con lo que sobra y se desplaza solo, con sus barras de scroll siempre a la vista. Si el contenido no entra, se desplaza la página adentro del marco. En el celular la página se desplaza como siempre.

Con `grupo` en las secciones, la barra lateral pinta un rótulo chico cada vez que cambia entre secciones seguidas (`{ …, grupo: 'Caja' }`). No se pinta con la barra compacta ni en el cajón del celular. Sin `grupo`, la barra queda como siempre.

Sin `lanzadorUrl` no se muestran Volver ni Elegir aplicación: pasá `null` a quien tenga menos de dos apps. Con secciones, Volver se esconde debajo de `sm`: el cajón ya tiene Elegir aplicación y en el celular no entra todo en la fila. `enlace` es opcional: por defecto es un `<a>`.

Volver es el atrás del navegador dentro de la app: de `/int/123` vuelve a `/int?dia=…` con sus filtros. En la raíz (`/` o la página de una sección, con o sin query) lleva al selector de apps. Si al detalle se entró directo (sin página propia atrás), lleva a la sección activa; sin sección activa, al selector. `BotonDeVolver` se exporta para shells que no usan `Marco`.

En la `cabecera` del celular entran el menú, el logo y dos botones más: la campana y `MenuDeUsuario`. `ChipDeUsuario` + `BotonDeSalir` siguen andando, pero en el celular ocupan un lugar más.

### Cerrar sesión

`BotonDeSalir` (y el **Cerrar sesión** de `MenuDeUsuario`) apunta siempre a `${portalUrl}/logout`: el route handler del Portal termina la sesión compartida, borra las cookies de todos los subdominios y lleva a `/login`. Es una navegación completa, no un `signOut()` del cliente ni una server action: con esos la sesión puede quedar viva y hay que salir dos veces.

### Solicitudes de acceso

Quien entra a una app sin Acceso va al formulario del Portal, que registra qué app pidió:

```ts
redirect(urlDeSolicitud(portalUrl, 'facturacion')); // → ${portalUrl}/no-access?app=facturacion
```

Los admins de la app deciden desde `CampanaDeSolicitudes`, en la `cabecera` del `Marco`. El componente no lee datos: cada app carga sus pendientes y pasa sus server actions.

```tsx
<CampanaDeSolicitudes
  solicitudes={pendientes.map((s) => ({
    id: s.id,
    app: s.app,
    nombreDeApp: 'Facturación',
    nombre: s.fullName,
    email: s.email,
    telefono: s.phone,
    ciudad: s.ciudad,
    mensaje: s.mensaje,
    roles: rolesQuePuedeOtorgar, // [{ valor: 'editor', etiqueta: 'Editor' }], ya filtrados por rango
  }))}
  aprobar={aprobarSolicitudAction}
  rechazar={rechazarSolicitudAction}
/>
```

- Los dos formularios envían `solicitudId` y `app`; `aprobar` además envía `rol`. `camposOcultos` agrega otros campos a ambos (una ruta de vuelta, por ejemplo).
- La acción vuelve a chequear el rango y reclama la Solicitud: el componente no autoriza nada.
- Con varios roles hay que elegir uno; con uno solo viene elegido; sin roles solo se puede rechazar.
- `decision` reemplaza el selector de rol en un ítem: el apex lo usa para el formulario propio del Portal.
- Se abre sola una vez por conjunto de pendientes y por pestaña (`sessionStorage`). El modal va a `<body>`, así el `backdrop-blur` del encabezado no lo recorta.

### Select

Es el `Select` del Portal (`src/components/ui/select.tsx`), movido acá. Se usa igual que un `<select>`: los mismos hijos y props, solo cambia el import.

```tsx
import { Select } from 'basket-tv-ui';

<label htmlFor="periodo">Período</label>
<Select id="periodo" name="periodo" value={periodo} onChange={(e) => setPeriodo(e.target.value)} required>
  <option value="">Todos los períodos</option>
  <optgroup label="2026">
    <option value="2026-10">Octubre 2026</option>
    <option value="2026-11" disabled>Noviembre 2026</option>
  </optgroup>
</Select>
```

- Hijos: `<option>` y `<optgroup>` directos (o dentro de un Fragment o un array). Un componente propio que devuelve `<option>` no se lee: mapeá las opciones ahí mismo.
- `value` + `onChange` (controlado) o `defaultValue` (no controlado; vuelve al inicial con el `reset` del formulario). `onChange` recibe el evento `change` real del `<select>` oculto: `e.target.value`, `e.target.name`.
- `name`, `form`, `required`, `autoComplete` van al `<select>` oculto: entra en el `FormData` y valida. Si `required` queda vacío al enviar, el botón se pinta con `--accent` / `--accent-soft` hasta que se elige algo.
- `disabled`, `autoFocus`, `defaultOpen` y cualquier prop de `<button>` (`id`, `aria-*`, `title`, `onBlur`, `onKeyDown`…) van al botón. `className` también, y gana sobre las clases propias (`rounded-xl`, `h-11`, `px-3`…).
- La lista va a `<body>` (o al `<dialog>` abierto que la contiene: con `showModal()` lo demás queda inerte y debajo) con `position: fixed` y `z-[400]` (arriba del cajón del `Marco`, `z-[100]`, y de los modales, `z-[90]`); se abre para arriba si abajo no entra y se reubica al hacer scroll o cambiar el tamaño. Un clic adentro no llega a los `mousedown` de afuera, así un modal no se cierra.
- Teclado: el _select-only combobox_ del WAI-ARIA APG. Flechas, Home y End (saltean las deshabilitadas), Enter o Espacio eligen, Escape cierra sin cerrar el modal y Tab sale. Escribir salta a la primera opción que empieza así, sin importar tildes ni mayúsculas.
- En el celular también se usa la lista propia: no hay `<select>` del sistema.

`variante="pastilla"`: la pastilla chica en mayúsculas para una celda de una grilla (el estado en facturacion-bp). Trae colores neutros; los suyos van en `className`:

```tsx
<Select variante="pastilla" aria-label="Estado" value={estado} onChange={(e) => cambiar(e.target.value)} className="border-ok-border bg-ok-soft text-ok">
  <option value="pendiente">Pendiente</option>
  <option value="pagada">Pagada</option>
</Select>
```

`variante="compacto"`: el campo chico de una celda de grilla, como el de `Campo`.

Sin `variante` es el campo del Portal, igual que siempre.

`Selector` queda como alias de `Select`. La API de la v0.6.0 (`valor`, `onCambiar`, `opciones`, `placeholder`) ya no existe.

### Campos

Todos van con su etiqueta afuera (`<label>` o `aria-label`) y tienen `variante`: `campo` (el del Portal, por defecto) o `compacto` (una celda de grilla). `className` gana sobre sus clases.

| Componente | En lugar de | Notas |
|---|---|---|
| `Campo` | `<input>` de texto, número, email, clave, búsqueda | Las mismas props. Se pinta con `--accent` cuando el navegador lo da por inválido. |
| `AreaDeTexto` | `<textarea>` | Las mismas props. |
| `Buscador` | `<input type="search">` de una barra de filtros | La lupa adentro. Las props de `<input>`; `className` va al contenedor, para el layout. |
| `CampoDeFecha` | `<input type="date">` | Calendario propio, lunes primero. `value` en `AAAA-MM-DD`, `onChange(e)` con `e.target.value`, `min`, `max`, `required`, `name`. "Hoy" y, si no es `required`, "Borrar". Teclado: flechas, Re Pág / Av Pág, Inicio / Fin, Enter, Escape. |
| `CampoDeMes` | `<input type="month">` | Los doce meses de un año, flechas para cambiar de año. Muestra "Agosto 2026". `value` en `AAAA-MM`, `onChange(e)`, `min`, `max`, `required`, `name`. "Este mes" y, si no es `required`, "Borrar". Teclado: flechas, Re Pág / Av Pág (año), Inicio / Fin, Enter, Escape. |
| `CampoConSugerencias` | `<input list>` + `<datalist>` | Las props de `Campo` más `sugerencias`. Muestra las que contienen lo escrito, sin importar tildes; se puede escribir otra cosa. Flechas y Enter eligen sin enviar el formulario. |
| `Casilla` | `<input type="checkbox">` | `texto` al lado; sin texto, `aria-label`. |
| `TarjetaConCasilla` | `<input type="checkbox">` | Toda la tarjeta marca la casilla. `texto` e `icono` opcional; para elegir una o varias opciones de una lista corta. |
| `CampoDeArchivo` | `<input type="file">` | Zona para soltar un archivo y botón que abre el selector. `onArchivo(file)`, `accept`, `boton`; los hijos van arriba del botón. |

```tsx
import { Campo, CampoConSugerencias, CampoDeFecha, Casilla } from 'basket-tv-ui';

<label>
  Fecha
  <CampoDeFecha value={fecha} min={desde} max={hasta} onChange={(e) => setFecha(e.target.value)} required />
</label>
<label>
  Liga
  <CampoConSugerencias sugerencias={ligas} value={liga} onChange={(e) => setLiga(e.target.value)} />
</label>
<Casilla texto="Deuda vencida" checked={deuda} onChange={(e) => setDeuda(e.target.checked)} />
```

`Select`, `CampoDeFecha`, `CampoDeMes` y `CampoConSugerencias` abren el mismo panel flotante: en `<body>` o en el `<dialog>` abierto, arriba del cajón y de los modales.

### Boton

Las props de `<button>` (con `type="button"` por defecto) más:

- `variante`: `primario` (por defecto), `secundario`, `fantasma`, `peligro`, `sobreOscuro` (sobre una barra oscura).
- `tamano`: `chico`, `normal` (por defecto), `grande` (52 px, las acciones de página).
- `icono`: en `primario` va al final, en su propio bloque más oscuro; en las demás, antes del texto.

```tsx
<Boton icono={<Descargar className="size-4" />}>Descargar</Boton>
<Boton variante="fantasma" onClick={onCancelar}>Cancelar</Boton>
```

Sin sombra: el rojo plano alcanza para marcar la acción principal.

### Desplazable

Una tabla que se desplaza sola en los dos ejes. Dentro de un `Marco` con `alto="pantalla"`, desde `sm` llena lo que sobra. La barra horizontal es una sola, abajo, y se pega al borde de la ventana si la tabla no entra.

```tsx
<Desplazable clasesDelPanel="rounded-[var(--panel-radius)] border border-[var(--border)] bg-[var(--surface)]">
  <table>…</table>
</Desplazable>
```

- Un solo hijo: de su tamaño salen las barras. Cada una se esconde si en su eje entra todo.
- `clasesDelPanel` va al recuadro, `clasesDelContenido` a lo que se desplaza y `clasesDeLaEsquina` al tramo que queda al lado de un `<thead>` fijo, para seguir su fondo y su borde.
- La rueda, el trackpad, el dedo y el teclado son los del navegador. Arrastrar la barra tiene una inercia corta, que se apaga con `prefers-reduced-motion`.

## Desarrollo

```sh
pnpm install
pnpm test    # vitest + jsdom
pnpm build   # regenera dist/; commitealo junto con src/
```

Una versión nueva es un tag (`v0.2.0`) y un bump del `#tag` en cada app.
