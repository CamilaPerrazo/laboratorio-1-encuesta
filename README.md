# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the Oxlint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and Oxlint's TypeScript related rules in your project.
# Laboratorio 1: La Encuesta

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

## Declaración de uso de inteligencia artificial

Durante la realización de este laboratorio se utilizó ChatGPT como herramienta de consulta y apoyo en algunas actividades específicas.

La ayuda recibida se concentró en los siguientes aspectos:

- **Configuración del proyecto:** orientación durante la creación del proyecto con React y Vite, así como en la instalación de las dependencias.
- **Solución de inconvenientes con npm:** apoyo para resolver un problema presentado al ejecutar comandos desde PowerShell, debido al bloqueo del archivo `npm.ps1`. Se indicó utilizar `npm.cmd` para instalar las dependencias y ejecutar el servidor de desarrollo.
- **Consultas sobre el código:** aclaración de dudas puntuales relacionadas con la organización de los componentes, el uso de props y children, y la corrección de un error en la estructura JSX.
- **Estilos CSS:** apoyo para elaborar estilos sencillos que mejoraran la presentación visual de la encuesta, sin modificar la estructura de los componentes.
- **Requisitos del laboratorio:** orientación para organizar el trabajo de acuerdo con las indicaciones del docente y comprobar los elementos solicitados.
- **Redacción del README:** asistencia para redactar y organizar las instrucciones de ejecución y la declaración de uso de inteligencia artificial.

La estudiante realizó la integración de los archivos, incorporó los cambios al proyecto y comprobó su funcionamiento. ChatGPT se utilizó como herramienta de apoyo para resolver dudas y dificultades concretas durante el desarrollo.