const preguntas = [
  { id: 1, tipo: "autocompletar", pregunta: "Escribe la palabra clave que se usa para definir una función en Python", respuesta: "def" },
  { id: 2, tipo: "autocompletar", pregunta: "Escribe el tipo de dato lógico que representa verdadero o falso", respuesta: "bool" },
  { id: 3, tipo: "autocompletar", pregunta: "Escribe la palabra clave para imprimir en Python", respuesta: "print" },
  { id: 4, tipo: "autocompletar", pregunta: "Escribe la función para mostrar datos en PHP", respuesta: "echo" },
  { id: 5, tipo: "autocompletar", pregunta: "Escribe el símbolo usado para variables en PHP", respuesta: "$" },
  { id: 6, tipo: "autocompletar", pregunta: "¿Qué tipo de dato es este en Python? {'nombre': 'Juan', 'edad': 16}", respuesta: "dict" },
  { id: 7, tipo: "autocompletar", pregunta: "¿Qué tipo de dato es este en Python? 'Hola mundo'", respuesta: "str" },
  { id: 8, tipo: "autocompletar", pregunta: "¿Qué tipo de dato en MySQL se usa para guardar cadenas de texto de longitud variable?", respuesta: "varchar" },
  { id: 9, tipo: "autocompletar", pregunta: "¿Qué comando usarías para eliminar a tu ex de tu vida dentro del código?", respuesta: "delete" },
  { id: 10, tipo: "autocompletar", pregunta: "¿Qué estructura de programación es como un ex que no te suelta y sigue apareciendo una y otra vez?", respuesta: "while" },
  { id: 11, tipo: "autocompletar", pregunta: "Si tu ex te llama y quieres ignorarlo, ¿qué estructura de control usarías para decidir qué hacer?", respuesta: "if" },

  { id: 12, tipo: "opcion_multiple", pregunta: "¿Qué tipo de dato se usa para textos en Python?", opciones: ["int", "float", "str", "bool"], respuesta: "str" },
  { id: 13, tipo: "opcion_multiple", pregunta: "¿Qué instrucción se usa para mostrar datos en Python?", opciones: ["echo", "print", "printf", "mostrar"], respuesta: "print" },
  { id: 14, tipo: "opcion_multiple", pregunta: "¿Cuál es el tipo de dato para valores verdaderos o falsos?", opciones: ["string", "bool", "int", "char"], respuesta: "bool" },
  { id: 15, tipo: "opcion_multiple", pregunta: "¿Cuál de estos es un tipo de dato numérico entero?", opciones: ["string", "bool", "float", "int"], respuesta: "int" },
  { id: 16, tipo: "opcion_multiple", pregunta: "¿Qué función de PHP imprime en pantalla?", opciones: ["print", "mostrar", "echo", "console.log"], respuesta: "echo" },
  { id: 17, tipo: "opcion_multiple", pregunta: "¿Qué tipo de dato representa un número decimal?", opciones: ["float", "int", "char", "bool"], respuesta: "float" },
  { id: 18, tipo: "opcion_multiple", pregunta: "¿Qué función se usa para obtener datos de un formulario en PHP?", opciones: ["$_GET", "$form", "GET[]", "form_get"], respuesta: "$_GET" },
  { id: 19, tipo: "opcion_multiple", pregunta: "¿Qué tipo de dato se usa para guardar texto en MySQL?", opciones: ["TEXT", "STRING", "CHARACTER", "str"], respuesta: "TEXT" },
  { id: 20, tipo: "opcion_multiple", pregunta: "¿Qué tipo de dato se usa para almacenar cadenas de texto de longitud variable?", opciones: ["TEXT", "VARCHAR", "CHAR", "STR"], respuesta: "VARCHAR" },
  { id: 21, tipo: "opcion_multiple", pregunta: "Para que la conexión a MySQL funcione correctamente en un archivo PHP, ¿qué debe coincidir con el nombre en la cadena de conexión?", opciones: ["El nombre de la tabla", "El nombre de la base de datos", "El nombre del servidor", "El nombre del usuario"], respuesta: "El nombre de la base de datos" }
];
