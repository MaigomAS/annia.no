# Logos de partners

Esta carpeta está preparada para cargar y reemplazar los logos de instituciones y aliados que se muestran en la sección **Instituciones y aliados** de la página principal.

## Cómo se identifican

Cada logo se identifica por el `id` del partner definido en `src/i18n/translations.ts`. El nombre del archivo debe usar ese mismo `id` en formato slug:

| Partner | ID | Archivo esperado |
| --- | --- | --- |
| Nordic Council Studio | `nordic-council-studio` | `nordic-council-studio.svg` |
| Fjord Labs | `fjord-labs` | `fjord-labs.svg` |
| Arctic University Network | `arctic-university-network` | `arctic-university-network.svg` |
| Green Capital Port | `green-capital-port` | `green-capital-port.svg` |

## Cómo reemplazarlos después

1. Exporta el logo real como `.svg`, `.png`, `.jpg` o `.webp`.
2. Sube el archivo a esta carpeta.
3. Si mantienes el mismo nombre y extensión actual, no necesitas cambiar código.
4. Si cambias la extensión o el nombre, actualiza la propiedad `logo` del partner correspondiente en `src/i18n/translations.ts`.

Recomendación: usa SVG con fondo transparente cuando sea posible. Si usas PNG/WebP, intenta que mida al menos 480 px de ancho para que se vea nítido en pantallas retina.
