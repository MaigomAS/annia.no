# ANNiA · Sitio corporativo

- Comprueba el destino de cada enlace comercial y conserva el contexto de idioma. Verifica que los cambios de navegación funcionen con teclado y en pantallas pequeñas.
- Antes de modificar el contacto identifica el manejador que utiliza cada alojamiento. Revisa `api/contact.js` y `public/api/contact.php` para evitar envíos duplicados o mensajes de éxito cuando falla la entrega.
- Solicita solo los datos necesarios para responder. Distingue el permiso para atender una consulta del consentimiento para comunicaciones comerciales.
- Para cambios funcionales ejecuta `npm run lint` y `npm run build`. Si cambias formularios prueba validación, éxito y fallo con respuestas simuladas, sin enviar mensajes reales.

## Coordinación · v1.0

- Lee el README y comprueba el código de la rama actual, los cambios locales y las propuestas en curso antes de editar. Conserva el trabajo de otras tareas.
- Al modificar datos o rutas compartidas, identifica qué componentes los consumen. Mantén compatibilidad o documenta la transición, un ejemplo válido y un caso de error. Distingue lo propuesto de lo que ya funciona.
- Usa datos ficticios para las pruebas. Mantén secretos, enlaces personales y datos de usuarios fuera del repositorio, las capturas y los registros de diagnóstico.
- En cambios de interfaz comprueba los idiomas disponibles, el teclado y el diseño móvil. En la entrega indica qué verificaste, qué queda pendiente y cómo revertir el cambio.
