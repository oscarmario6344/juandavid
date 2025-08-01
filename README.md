# README.md

## Descripción de la Aplicación

Esta aplicación web es una herramienta interactiva diseñada para **evaluar el conocimiento de los estudiantes en fundamentos de programación** a través de un sistema de preguntas tipo *quiz*. El objetivo principal es ofrecer un mecanismo sencillo, dinámico y efectivo para medir habilidades básicas de programación en un entorno digital accesible.

### ¿Cómo funciona?

- **Banco de Preguntas:** El sistema cuenta con 21 preguntas cuidadosamente seleccionadas sobre conceptos clave de programación (estructuras, lógica, sintaxis, vocabulario, etc.).
- **Selección Aleatoria:** Cada usuario responde 5 preguntas tomadas de manera totalmente aleatoria del banco, lo que garantiza diversidad de intentos y dificulta la memorización mecánica.
- **Dinámica del Quiz:** El usuario selecciona una respuesta por cada pregunta y avanza progresivamente hasta completar las 5.
- **Puntaje Final:** Al concluir, la aplicación muestra el puntaje obtenido sobre un total de 45 puntos (cada respuesta correcta equivale a 9 puntos), proporcionando retroalimentación clara e inmediata.
- **Reinicio para Nuevos Participantes:** Una vez respondidas las 5 preguntas, la aplicación se reinicia automáticamente, permitiendo que nuevos usuarios utilicen el sistema sin intervención manual.

### Criterios de Diseño

- **Aleatoriedad real en cada intento**, para evaluar el conocimiento genuino y evitar la repetición de preguntas entre distintos usuarios o intentos consecutivos.
- **Interfaz clara y amigable:** El diseño prioriza la simplicidad y accesibilidad, facilitando el uso en ambientes educativos formales o de autoevaluación.
- **Resultados inmediatos:** El usuario recibe su puntaje de inmediato, contribuyendo al aprendizaje y la auto-reflexión.
- **Listo para múltiples usuarios:** Ideal para laboratorios, salones de clases, talleres rápidos o uso en línea, permitiendo la participación de varios estudiantes de forma secuencial.

### Tecnologías Utilizadas

- **HTML:** Estructura y semántica del contenido.
- **CSS:** Visibilidad, estética y diseño responsivo para compatibilidad en computadoras y dispositivos móviles.
- **JavaScript:** Lógica para la gestión de preguntas, selección aleatoria, control de preguntas respondidas, cálculo y visualización del puntaje final, y reinicio automático del quiz.

### Estructura del Proyecto

- `index.html` — Archivo principal de la interfaz web.
- `styles.css` — Hoja de estilos para la presentación visual.
- `script.js` — Archivo con la lógica funcional del quiz.

### Instrucciones de uso

1. Abre `index.html` en cualquier navegador moderno.
2. El usuario visualiza 5 preguntas aleatorias y responde seleccionando su opción preferida.
3. Al finalizar, la aplicación muestra el puntaje logrado.
4. El sistema se reinicia automáticamente para recibir a un nuevo usuario.

### Objetivo

Esta aplicación es ideal como herramienta de autoevaluación, práctica supervisionada o como parte de actividades didácticas en el aula. Su enfoque en la aleatoriedad, sencillez y resultados instantáneos la hace práctica tanto para estudiantes como para educadores que busquen un método efectivo de medición del conocimiento básico en programación.