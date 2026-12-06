# Laboratorio 1: La Encuesta
# Estudiante: Camila Mayte Perrazo Guerra
## Descripción del proyecto

Aplicación desarrollada con React para representar una encuesta de clase mediante el uso de componentes, props y children.

El proyecto contiene tres secciones:

- **Registro:** formulario con campos para nombre, correo electrónico y carrera.
- **Preguntas:** presentación de preguntas con opciones de selección y respuestas de texto.
- **Administración:** formulario para ingresar el texto, tipo, opciones y obligatoriedad de una pregunta.

## Tecnologías utilizadas

- React
- JavaScript
- Vite
- Node.js
- npm
- CSS

## Requisitos previos

Para ejecutar el proyecto es necesario tener instalado Node.js y npm.

## Instalación y ejecución

1. Descargar o clonar el repositorio.
2. Abrir una terminal dentro de la carpeta raíz del proyecto.
3. Instalar las dependencias:

   ```bash
   npm install
   ```

4. Iniciar el servidor de desarrollo:

   ```bash
   npm run dev
   ```

5. Abrir en el navegador la dirección local que aparece en la terminal, normalmente `http://localhost:5173/`.

**Nota para Windows:** si PowerShell bloquea la ejecución de `npm.ps1`, se puede utilizar `npm.cmd install` y `npm.cmd run dev` en su lugar.

## Laboratorio 2: La Encuesta con eventos y estado

En esta segunda etapa se incorporó interactividad a la encuesta manteniendo la estructura de componentes y datos del Laboratorio 1:

- **Eventos utilizados:** se implementaron manejadores con `onChange` en `ChoiceOption` y `TextAnswer`, y con `onClick` en el botón `Borrar mis respuestas` (`type="button"`), pasando las funciones como referencias sin ejecutarlas durante el renderizado.
- **Estado centralizado en `App`:** `App.jsx` administra el estado único `answers` mediante `useState({})` y realiza actualizaciones inmutables con `setAnswers((prev) => ({ ...prev, [questionId]: value }))`. El progreso se calcula en cada renderizado a partir de `answers`, sin usar otro `useState`.
- **Comunicación mediante props y `onAnswer`:** los datos descienden desde `App` hacia `Header` (`answered`, `total`), `ChoiceOption` (`checked`, `onAnswer`) y `TextAnswer` (`value`, `onAnswer`). Los eventos ascienden mediante `onAnswer(questionId, value)` y el botón de borrado restablece `answers` a `{}`.
- **Uso de `useId`:** `Panel.jsx` utiliza `useId()` para generar identificadores únicos y accesibles que vinculan cada `<section className="panel">` con su `<h2>` mediante `aria-labelledby`, recibiendo únicamente `title` y `children`.
- **Ejecución del proyecto:** iniciar el servidor de desarrollo con `npm run dev` (o `npm.cmd run dev` en Windows PowerShell).
- **Verificación (`lint` y `build`):** ejecutar `npm run lint` y `npm run build` (o `npm.cmd run lint` y `npm.cmd run build` en Windows PowerShell).

## Declaración de uso de inteligencia artificial

Se utilizaron herramientas de inteligencia artificial como apoyo en la implementación de eventos y estados, la revisión del código y la orientación para realizar las pruebas de funcionamiento con React DevTools.

Durante la realización del Laboratorio 1 se utilizó ChatGPT como herramienta de consulta y apoyo en algunas actividades específicas.

La ayuda recibida se concentró en los siguientes aspectos:

- **Solución de inconvenientes con npm:** apoyo para resolver un problema presentado al ejecutar comandos desde PowerShell, debido al bloqueo del archivo `npm.ps1`. Se indicó utilizar `npm.cmd` para instalar las dependencias y ejecutar el servidor de desarrollo.
- **Consultas sobre el código:** aclaración de dudas puntuales relacionadas con la organización de los componentes, el uso de props y children, y la corrección de un error en la estructura JSX.
- **Estilos CSS:** apoyo para elaborar estilos sencillos que mejoraran la presentación visual de la encuesta, sin modificar la estructura de los componentes.
- **Redacción del README:** asistencia para redactar y organizar las instrucciones de ejecución y la declaración de uso de inteligencia artificial.
