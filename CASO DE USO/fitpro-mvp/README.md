# FitPro MVP - Plataforma de Monetización Fitness

Una plataforma demo lista para presentar a entrenadores personales y dueños de gimnasios. Diseñada para mostrar cómo pueden monetizar su audiencia digital.

## 🚀 Inicio Rápido

Simplemente abre `index.html` en tu navegador. No requiere servidor ni instalación.

```
fitpro-mvp/
├── index.html      → Landing page principal
├── planes.html     → Sistema de planes y precios
├── dashboard.html  → Panel del alumno
├── contenido.html  → Biblioteca de contenido
└── comunidad.html  → Feed de comunidad
```

## 🎨 Personalización Rápida

### Cambiar Colores de Marca

Edita `css/variables.css`:

```css
:root {
  --color-primary: #FF6B35;      /* Tu color principal */
  --color-accent: #00D9FF;       /* Tu color de acento */
}
```

### Cambiar Logo y Nombre

Busca y reemplaza en todos los archivos HTML:

```html
<!-- Nombre -->
<span>FitPro</span>  →  <span>Tu Marca</span>

<!-- Emoji/Logo -->
<div class="logo-icon">💪</div>  →  <div class="logo-icon">🏋️</div>
```

Para un logo personalizado, reemplaza el emoji con una imagen:
```html
<div class="logo-icon"><img src="tu-logo.png" alt="Logo"></div>
```

### Cambiar Textos del Programa

En `index.html`, edita:
- Título del hero: "Transforma tu Cuerpo en 21 Días"
- Nombre del programa: "Reto Transformación 21D"
- Estadísticas: "2,500+ Alumnos Activos"

### Cambiar Precios

En `planes.html`, modifica los valores:
```html
<div class="plan-price-value">
  <span class="currency">$</span>49
</div>
```

## 📱 Características

- ✅ **Mobile-first** - Diseño responsive
- ✅ **Dark mode moderno** - Estilo fitness/wellness
- ✅ **Asistente IA** - Chat flotante con respuestas simuladas
- ✅ **Sin backend** - Funciona como archivos estáticos
- ✅ **Fácil personalización** - Variables CSS centralizadas

## 🎬 Ideal Para...

- Presentaciones en video Loom
- Demos en llamadas de ventas
- Mostrar el concepto antes de desarrollo
- Levantar inversión o validar idea

## 📁 Estructura de Archivos

```
fitpro-mvp/
├── css/
│   ├── variables.css    # 👈 Personalización aquí
│   ├── base.css         # Estilos base
│   ├── components.css   # Componentes reutilizables
│   ├── landing.css      # Estilos de landing
│   ├── dashboard.css    # Estilos del dashboard
│   ├── contenido.css    # Biblioteca de contenido
│   ├── comunidad.css    # Feed de comunidad
│   └── planes.css       # Página de planes
├── js/
│   ├── main.js          # Navegación y utilidades
│   └── ai-assistant.js  # Chat de asistente IA
├── index.html           # Landing page
├── planes.html          # Precios
├── dashboard.html       # Panel del alumno
├── contenido.html       # Videos y recursos
└── comunidad.html       # Feed social
```

## 🤖 Asistente IA

El chat del asistente responde automáticamente a preguntas comunes:
- "¿Cómo empiezo?" → Instrucciones de inicio
- "¿Qué incluye?" → Lista de beneficios
- "¿Puedo cancelar?" → Política de garantía
- "¿Cuánto cuesta?" → Información de precios

Para personalizar las respuestas, edita `js/ai-assistant.js` en la función `getBotResponse()`.

---

**Diseñado para demostraciones. No incluye funcionalidad de backend real.**
