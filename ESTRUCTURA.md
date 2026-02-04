# Detox Sexual - Mundo Holístico

## Descripción
Sitio web profesional para el retiro de sanación femenina "Detox Sexual" de Mundo Holístico.

## Estructura del Proyecto

```
DetoxSexual/
├── index.html                 # Archivo principal
├── README.md                  # Este archivo
├── assets/
│   ├── css/
│   │   └── styles.css        # Estilos personalizados
│   ├── images/               # Imágenes del proyecto
│   └── js/
│       ├── main.js           # Script principal (DOM, eventos)
│       ├── tailwind-config.js # Configuración de Tailwind
│       └── [otros scripts]
```

## Stack Tecnológico

- **HTML5**: Estructura semántica
- **Tailwind CSS**: Framework de utilidades (via CDN)
- **JavaScript**: Interactividad y eventos
- **AOS (Animate On Scroll)**: Animaciones al desplazarse
- **Font Awesome**: Iconografía
- **Google Fonts**: Tipografías personalizadas

## Características Principales

### Diseño
- Responsivo (Mobile-first)
- Paleta de colores custom (Nude, Wine, Gold)
- Tipografías: Cormorant Garamond (serif) y Montserrat (sans-serif)
- Wave dividers para separación de secciones
- Efectos hover suave en elementos interactivos

### Secciones
1. **Hero** - Introducción del retiro
2. **Manifiesto** - Mensaje central
3. **Empatía** - Problemas que se abordan
4. **Metodología** - Los 3 pilares del retiro
5. **Guía** - Presentación de Isabela Tena
6. **Itinerario** - Desglose de los 4.5 días
7. **Kit de Sanación** - Qué llevas contigo
8. **Detox Sexual** - Explicación del proceso
9. **Inversión** - Pricing card
10. **FAQ** - Preguntas frecuentes
11. **CTA Final** - Llamada a acción
12. **Footer** - Información de contacto

## Optimizaciones Realizadas

✅ **Eliminado**: Bootstrap (no se usaba)
✅ **Separado**: Estilos inline → archivo CSS externo
✅ **Organizado**: Configuración Tailwind en archivo separado
✅ **Refactorizado**: Scripts en archivo main.js
✅ **Documentado**: Estructura clara y comentada

## Desarrollo

### Para agregar nuevas secciones:
1. Agregar HTML en `index.html`
2. Usar clases de Tailwind para estilos
3. Agregar estilos custom en `assets/css/styles.css` si es necesario

### Para modificar colores:
Editar `assets/js/tailwind-config.js`:
```javascript
colors: {
    nude: { /* paleta */ },
    wine: { /* paleta */ },
    gold: { /* paleta */ }
}
```

### Para agregar animaciones:
Añadir en `assets/css/styles.css` y aplicar con clases de Tailwind.

## Performance

- ✅ Imágenes optimizadas (Unsplash URLs)
- ✅ CDN para librerías externas
- ✅ Scroll suave nativo (sin jQuery)
- ✅ CSS modularizado
- ✅ Sem assets innecesarios

## Compatibilidad

- ✅ Navegadores modernos (Chrome, Firefox, Safari, Edge)
- ✅ Dispositivos móviles (iOS, Android)
- ✅ Tablets y pantallas grandes

## Contacto
- WhatsApp: +52 1 55 1234 5678
- Email: info@mundoholistico.com
- Instagram, Facebook, YouTube (links en footer)

---

**Última actualización**: Febrero 2026
