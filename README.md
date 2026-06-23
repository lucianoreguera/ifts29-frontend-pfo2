# PFO2: Prompt Engineering en Agentes de IA ⚡

## METALLUM ACADEMY — Portal de Acceso Unificado

Este repositorio contiene el desarrollo de la **Práctica Formativa Obligatoria 2 (PFO2)** para la materia **Desarrollo de Sistemas Web (Front End)** del **IFTS N.°29**.

El objetivo principal de este proyecto es diseñar y estructurar un único prompt inicial de alta precisión basado en lineamientos oficiales (Anthropic y OpenAI) para generar una Landing Page temática. Dicha instrucción fue ejecutada de forma paralela en dos agentes de desarrollo de software para evaluar y comparar su capacidad de resolución autónoma, respetando la restricción estricta de no modificar el código de forma manual.

---

## 👤 Datos del Estudiante

- **Nombre y Apellido:** Luciano Oscar Reguera
- **Institución:** IFTS N.°29
- **Materia:** Desarrollo de Sistemas Web (Front End)
- **Fecha de Entrega:** 26/06/2026

---

## 🌐 Despliegue (Deploy Unificado)

El proyecto se encuentra totalmente operativo y centralizado a través de una portada de acceso en el siguiente enlace de Vercel:

🔗 **[LINK AL DEPLOY EN VERCEL](https://ifts29-frontend-pfo2.vercel.app/)** _(https://ifts29-frontend-pfo2.vercel.app/)_

_La portada redirige de manera directa al texto plano del prompt y a las dos soluciones independientes generadas por cada agente._

---

## 🤖 Agentes y Modelos Utilizados

Para realizar la comparativa de desarrollo autónomo se seleccionaron las siguientes herramientas:

1. **Primer Agente:** Antigravity
   - **Modelo de Lenguaje:** Gemini 3.5 Flash
2. **Segundo Agente:** Claude Code (CLI)
   - **Modelo de Lenguaje:** Claude 4.6 Sonnet

---

## 📝 El Prompt Exacto Utilizado

A continuación se detalla la instrucción inicial de alta precisión inyectada en ambos agentes de manera idéntica:

```text
# ROL
Actúas como un Desarrollador Front-End Senior y Diseñador UI/UX experto, especializado en interfaces web inmersivas y de alto impacto para la industria musical. Tu objetivo es generar código limpio, semántico, modular y 100% functional desde el primer intento.

# CONTEXTO DE EVALUACIÓN AUTÓNOMA
Esta generación se evaluará bajo un entorno estricto de desarrollo autónomo (Práctica Formativa Obligatoria). No habrá intervención humana posterior ni se modificará el código manualmente. Por lo tanto, está ESTRICTAMENTE PROHIBIDO dejar código incompleto, funciones vacías, secciones a medias o comentarios/marcadores de posición como "/* agrega tus estilos aquí */" o "// todo: implementar". Todo el HTML, CSS y JavaScript debe estar completamente escrito, integrado y listo para producción.

# TAREA Y ARCHIVOS A GENERAR
Debes inicializar y escribir un proyecto web estático que conste estrictamente de tres (3) archivos vinculados entre sí:
1. `index.html` (Estructura semántica HTML5, con los enlaces correctos a la hoja de estilos y al script).
2. `style.css` (Diseño responsivo, variables CSS, animaciones y maquetación).
3. `script.js` (Interactividad Vanilla JS para animaciones de scroll y validación de UI).

# TEMÁTICA, ESTÉTICA Y DIRECCIÓN DE ARTE: HEAVY METAL & ROCK ACADEMY
El sitio web es la Landing Page oficial de "METALLUM ACADEMY — Escuela de Rock y Alta Disformidad Rítmica".
- Paleta de Colores: Estricto Dark Mode. Fondo principal negro profundo (#0b0b0b) y gris asfalto texturizado (#161616). Detalles de acento en rojo fuego/sangre (#c8102e) y dorado eléctrico (#f1c40f) para simular luces de escenario y amplificadores. Texto principal en blanco puro (#ffffff) y secundario en gris claro (#aaaaaa).
- Tipografía: Importar desde Google Fonts la fuente "Metal Mania" o "Permanent Marker" (o en su defecto "Bebas Neue") para títulos desgarrados de alto impacto, e "Inter" o "Roboto" para párrafos con excelente legibilidad.
- Estilo Visual: Bordes afilados, sombras pronunciadas de color rojo sutil (`box-shadow`), tarjetas con fondos semitransparentes oscuros que simulen la estética de un festival o el backstage de un concierto, y botones CTA que emulen interruptores de amplificadores de guitarra (Marshall/Orange) con efectos hover electrizantes.
- Copywriting: Todo el contenido escrito debe utilizar jerga e iconografía del Rock y Heavy Metal (guitarras, fuego, distorsión, moshpits, riffs).

# ESTRUCTURA OBLIGATORIA DE LA LANDING PAGE (7 SECCIONES EN ORDEN DESCENDENTE)
1. Cabecera (Header): Navbar fijo con logotipo en texto "⚡ METALLUM ACADEMY", menú de navegación con enlaces ancla (Inicio, El Gremio, Clínicas, Leyendas, Inscripción) y efecto blur por scroll en JS.
2. Hero Section: Título impactante "Desatá el Poder del Riff: Domina el Escenario", subtítulo épico y botón de llamada a la acción (CTA) "¡Únete al Moshpit!" con scroll suave al formulario.
3. Descripción / Sobre Nosotros ("El Gremio del Rock"): Bloque explicativo de la academia, filosofía independiente e infraestructura valvular.
4. Sección de Servicios / Características ("Clínicas de Distorsión"): Formato Grid responsivo con 4 tarjetas estilizadas (Guitarras Incendiarias, Batería Extrema, Canto Gutural, Producción y Audio Pesado) con emojis e iluminación de bordes en hover.
5. Testimonios / Reseñas ("Voces del Backstage"): Tres reseñas simuladas con diseño diferenciado (Lemmy K., Ozzy O., Tarja T.).
6. Formulario de Contacto ("El Tablón de Reclutamiento"): Formulario visual con campos estilizados: Nombre, Email, Instrumento (Dropdown Select) y Mensaje con botón "Enviar Audición".
7. Pie de Página (Footer): Copyright 2026, enlaces secundarios rápidos y 4 enlaces simulados a redes sociales (Twitter, Instagram, YouTube, Spotify) mediante texto y emojis.

# REQUISITOS TÉCNICOS Y RESTRICCIONES
- Prohibido el uso de frameworks de JS o librerías de CSS. Todo HTML5, CSS3 puro y Vanilla JS.
- Aplicar enfoque "Mobile First" estricto utilizando Media Queries.
- El archivo `script.js` debe incluir un `IntersectionObserver` o lógica nativa para generar efectos de "fade-in" fluidos en las secciones a medida que el usuario hace scroll.
```

---

## 🏗️ Estructura del Repositorio

```
├── index.html          # Portada unificada de acceso (Landing de Selección)
├── prompt.txt          # Texto plano con la instrucción exacta utilizada
├── img/                # Capturas de pantalla de las landings generadas por cada agente
├── agente-antigravity/ # Código 100% autónomo generado por Antigravity
│ ├── index.html
│ ├── style.css
│ └── script.js
└── agente-claude/      # Código 100% autónomo generado por Claude Code
  ├── index.html
  ├── style.css
  └── script.js
```

---

## 📸 Capturas de Pantalla del Resultado

### 1. Landing Page - Agente Antigravity (Gemini 3.5 Flash)

![Inicio](img/inicio-antigravity.png)
![Gremio](img/gremio-antigravity.png)
![Clínicas](img/clinicas-antigravity.png)
![Leyendas](img/leyendas-antigravity.png)
![Inscripción](img/inscripcion-antigravity.png)

### 2. Landing Page - Agente Claude Code (Claude 4.6 Sonnet)

![Inicio](img/inicio-claude.png)
![Gremio](img/gremio-claude.png)
![Clínicas](img/clinicas-claude.png)
![Leyendas](img/leyendas-claude.png)
![Inscripción](img/inscripcion-claude.png)

## 📚 Fuentes de Prompt Engineering

🔗 **[Anthropic — Prompt Engineering Guide](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/overview)**

🔗 **[OpenAI — Prompt Engineering Guide](https://developers.openai.com/api/docs/guides/prompt-engineering)**

---

Este proyecto es de carácter educativo — IFTS N°29 · 2026
