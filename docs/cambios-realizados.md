# Cambios realizados

## Limpieza

- Se eliminó la dependencia del HTML exportado desde WordPress, que venía con exceso de CSS, JS y rutas de difícil mantenimiento.
- Se conservaron y reorganizaron las imágenes útiles del proyecto.
- Se creó una estructura clara para Live Server.

## Organización

- `index.html`: página principal semántica y ordenada.
- `css/styles.css`: estilos centralizados y responsive.
- `js/products.js`: catálogo de productos extraído del material original.
- `js/app.js`: filtros, búsqueda, carrito/cotización y WhatsApp.
- `assets/img`: imágenes separadas por tipo.

## Funcionalidad agregada

- Catálogo dinámico.
- Filtros por categoría.
- Buscador en tiempo real.
- Cotización con contador, cantidades, subtotal por día y envío por WhatsApp.
- Menú responsive para móvil.
- Formulario de contacto conectado a WhatsApp.

## Limitaciones

- No hay backend ni gestión real de inventario.
- Los precios son referenciales porque provienen del material estático entregado.
- La disponibilidad debe confirmarse manualmente.
