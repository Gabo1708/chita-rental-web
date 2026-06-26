# Chita Rental - Proyecto web estático

Proyecto organizado para abrirse directamente con **Visual Studio Code + Live Server**.

## Cómo ejecutarlo

1. Descomprimí `chita-rental-web-listo.zip`.
2. Abrí la carpeta `chita-rental-web` en Visual Studio Code.
3. Abrí `index.html`.
4. Clic derecho → **Open with Live Server**.

## Estructura

```text
chita-rental-web/
├── index.html
├── css/
│   └── styles.css
├── js/
│   ├── products.js
│   └── app.js
├── assets/
│   └── img/
│       ├── brand/
│       ├── categories/
│       ├── products/
│       ├── blog/
│       └── social/
└── docs/
    └── cambios-realizados.md
```

## Qué incluye

- Página principal responsive.
- Catálogo generado desde JavaScript.
- Filtros por categoría.
- Buscador de productos.
- Cotización tipo carrito.
- Enlace a WhatsApp con mensaje automático.
- Imágenes reorganizadas por uso.
- Archivos innecesarios de exportación WordPress removidos para dejar el proyecto limpio.

## Nota técnica

Este proyecto es estático. No incluye backend, base de datos ni pagos reales. La cotización funciona como simulación y redirige a WhatsApp.
