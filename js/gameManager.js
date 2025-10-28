class GameManager {
    constructor() {
        this.screens = {
            'welcome': document.getElementById('welcome-screen'),
            'python-importance': document.getElementById('python-importance'),
            'story': document.getElementById('story-screen'),
            'theory': document.getElementById('theory-screen'),
            'level-1-intro': document.getElementById('level-intro-screen'),
            'level-2-intro': document.getElementById('level-2-intro-screen'),
            'level-3-intro': document.getElementById('level-3-intro-screen'),
            'level-4-intro': document.getElementById('level-4-intro-screen'),
            'level-5-intro': document.getElementById('level-5-intro-screen'),
            'level-6-intro': document.getElementById('level-6-intro-screen'),
            'quiz': document.getElementById('quiz-screen'),
            'challenge': document.getElementById('challenge-screen'),
            'level-complete': document.getElementById('level-complete-screen')
        };
        
        this.currentLevel = 1;
        this.levels = [
            { id: 1, name: 'Fundamentos de Python', unlocked: true },
            { id: 2, name: 'Bucles y controles de flujo', unlocked: false },
            { id: 3, name: 'Condiciones y lógica', unlocked: false },
            { id: 4, name: 'Variables y tipos', unlocked: false },
            { id: 5, name: 'Funciones y entrada de datos', unlocked: false },
            { id: 6, name: 'Depuración de errores', unlocked: false }
        ];

        this.quizData = {
            1: [
                { question: "¿Qué tipo de dato sería<br><pre><code>piloto = \"Pedro\"</code></pre>?", options: ["Número", "Texto", "Booleano", "Lista"], correct: 1 },
                { question: "¿Para qué sirve la línea<br><pre><code># Esto es un comentario</code></pre>?", options: ["Ejecuta instrucciones", "Da una nota para el programador", "Cambia la velocidad del auto", "Muestra un mensaje en pantalla"], correct: 1 },
                { question: "Si velocidad = 100,<br>¿qué mostrará print(\"Velocidad:\", velocidad)?", options: ["Velocidad: 100", "100", "Velocidad = 100", "print(velocidad)"], correct: 0 },
                { question: "¿Cuál es un ejemplo de variable?", options: ["50", "velocidad", "print()", "\"Auto\""], correct: 1 },
                { question: "¿Qué tipo de dato es en_carrera = True?", options: ["Texto", "Número", "Booleano", "Lista"], correct: 2 },
                { question: "Si queremos guardar el nombre de la pista,<br>¿qué variable usarías?", options: ["pista = 500", "pista = True", "pista = \"Autódromo\"", "pista = velocidad"], correct: 2 },
                { question: "¿Cuál de estas líneas es correcta en Python?", options: ["velocidad == 100", "velocidad = 100", "velocidad : 100", "velocidad <- 100"], correct: 1 },
                { question: "¿Para qué sirve Python en nuestra carrera?", options: ["Para pintar el auto", "Para que el auto \"hable\" con la computadora", "Para llenar el tanque", "Para elegir la pista"], correct: 1 },
                { question: "Si olvidamos poner comillas en piloto = Pedro,<br>¿qué pasará?", options: ["Python lo tomará como texto automáticamente", "El programa correrá normal", "Python dará error", "El auto acelera solo"], correct: 2 },
                { question: "¿Qué imprime el siguiente código?<br><pre><code>velocidad = 80<br>print(\"¡A toda velocidad!\", velocidad)</code></pre>", options: ["80", "¡A toda velocidad!", "¡A toda velocidad! 80", "print(velocidad)"], correct: 2 }
            ],
            2: [
                { question: "¿Cuántas veces imprimirá \"Vuelta\" este bucle?<br><pre><code>for vuelta in range(1, 4):<br>    print(\"Vuelta\", vuelta)</code></pre>", options: ["2", "3", "4", "5"], correct: 1 },
                { question: "¿Qué hace break dentro de un bucle?", options: ["Salta una vuelta", "Detiene el bucle", "Continua el bucle", "Reinicia el bucle"], correct: 1 },
                { question: "¿Qué hace continue dentro de un bucle?", options: ["Detiene todo el programa", "Sale del bucle", "Salta la iteración actual y sigue con la siguiente", "Termina la función"], correct: 2 },
                { question: "Si combustible = 3,<br>¿cuántas veces se imprimirá \"Sigue en carrera\"?<br><pre><code>while combustible > 0:<br>    print(\"Sigue en carrera\")<br>    combustible -= 1</code></pre>", options: ["1", "2", "3", "4"], correct: 2 },
                { question: "¿Cuál bucle usarías para recorrer todas las vueltas de la pista?", options: ["for", "if", "while", "switch"], correct: 0 },
                { question: "Si queremos saltar un obstáculo y seguir,<br>¿qué instrucción usaríamos?", options: ["break", "continue", "pass", "stop"], correct: 1 },
                { question: "¿Qué pasaría si olvidamos cambiar combustible -= 1 en el bucle while?", options: ["El bucle imprimirá solo una vez", "El bucle terminará inmediatamente", "El bucle será infinito", "Python dará error"], correct: 2 },
                { question: "¿Cuál de estas opciones termina el bucle antes de tiempo?", options: ["continue", "break", "pass", "next"], correct: 1 },
                { question: "¿Qué hace un bucle for en nuestra carrera?", options: ["Hace que el auto frene", "Recorre un número determinado de vueltas", "Acelera el auto", "Cambia la pista"], correct: 1 },
                { question: "Si for vuelta in range(1,6) imprime la vuelta 1 a la 5,<br>¿por qué no imprime la 6?", options: ["Porque 6 es demasiado grande", "Porque range incluye el inicio y excluye el final", "Porque Python solo cuenta hasta 5", "Porque debemos sumar 1 manualmente"], correct: 1 }
            ],
            3: [
                { question: "Si velocidad = 120 y combustible = 50,<br>¿se cumple esta condición?<br><pre><code>if velocidad > 100 and combustible > 20:</code></pre>", options: ["No", "Sí", "Solo si velocidad < 50", "Solo si combustible < 20"], correct: 1 },
                { question: "¿Qué hace elif en una condición?", options: ["Detiene el programa", "Reinicia el if", "Verifica otra condición si el if anterior no se cumple", "Combina condiciones"], correct: 2 },
                { question: "Si queremos que el auto reduzca velocidad cuando la pista está curva,<br>¿qué usaríamos?", options: ["for", "if", "while", "switch"], correct: 1 },
                { question: "¿Qué operador lógico usarías si basta con que una luz esté verde?", options: ["and", "or", "not", "+"], correct: 1 },
                { question: "¿Qué significa not en una condición?", options: ["Hace la condición más rápida", "Repite la condición", "Niega la condición", "Combina condiciones"], correct: 2 },
                { question: "Si velocidad == 100,<br>¿qué mensaje mostrará este código?<br><pre><code>if velocidad > 100:<br>    print(\"¡Vas muy rápido!\")<br>elif velocidad == 100:<br>    print(\"Velocidad perfecta\")<br>else:<br>    print(\"Acelera\")</code></pre>", options: ["¡Vas muy rápido!", "Velocidad perfecta", "Acelera", "Nada"], correct: 1 },
                { question: "¿Qué operador usarías para que ambas condiciones sean verdaderas al mismo tiempo?", options: ["or", "and", "not", "+"], correct: 1 },
                { question: "¿Qué pasa si todas las condiciones de if/elif son falsas y no hay else?", options: ["Python da error", "El programa se detiene", "No se ejecuta ninguna acción", "Se imprime un mensaje automático"], correct: 2 },
                { question: "¿Qué decisión rápida podría tomar tu auto en una curva cerrada?", options: ["Mantener velocidad máxima", "Frenar un poco", "Ignorar la curva", "Cambiar de pista"], correct: 1 },
                { question: "¿Por qué es importante tomar decisiones correctas en la pista y no perder tiempo?", options: ["Porque el auto se puede romper", "Porque cada error te hace perder posiciones", "Porque la pista se acorta", "Porque Python lo requiere"], correct: 1 }
            ],
            4: [
                { question: "Si distancia = 500,<br>¿qué tipo de dato es?", options: ["Texto", "Número", "Booleano", "Lista"], correct: 1 },
                { question: "¿Cuál de estas variables es texto?", options: ["velocidad = 120", "piloto = \"Pedro\"", "en_carrera = True", "distancia = 500"], correct: 1 },
                { question: "¿Qué tipo de dato es True o False?", options: ["Número", "Texto", "Booleano", "Lista"], correct: 2 },
                { question: "¿Por qué es importante mantener claras las variables de tu auto?", options: ["Para cambiar la pista", "Para reaccionar rápido ante cambios y errores", "Para ganar combustible", "Para acelerar más"], correct: 1 },
                { question: "Si velocidad = 100 y luego velocidad = 120,<br>¿qué valor tendrá al final?", options: ["100", "120", "None", "Error"], correct: 1 },
                { question: "¿Qué operador usarías para combinar texto y variables en print?", options: ["==", "-", "+ o f-strings", "*"], correct: 2 },
                { question: "¿Cuál variable usarías para guardar el nombre de la pista?", options: ["distancia", "velocidad", "pista", "carrera"], correct: 2 },
                { question: "¿Qué tipo de dato usarías para saber si el auto sigue en carrera?", options: ["Número", "Texto", "Booleano", "Lista"], correct: 2 },
                { question: "¿Cómo mostrarías por pantalla la velocidad y el piloto al mismo tiempo?", options: ["print(velocidad)", "print(piloto)", "print(f\"Piloto: {piloto} | Velocidad: {velocidad}\")", "print(\"auto\")"], correct: 2 },
                { question: "Si mezclamos tipos de datos sin cuidado,<br>¿qué podría pasar?", options: ["Nada", "El auto acelera", "Python dará un error", "Se imprime automáticamente"], correct: 2 }
            ],
            5: [
                { question: "¿Qué hace la función acelerar() si la llamamos varias veces?", options: ["Nada", "Solo imprime la primera vez", "Ejecuta su bloque de instrucciones cada vez", "Acelera automáticamente el auto real"], correct: 2 },
                { question: "¿Qué diferencia hay entre parámetros y retorno en una función?", options: ["Ninguna", "Solo en bucles", "Parámetros son datos que recibe; retorno es el dato que devuelve", "Retorno es más rápido"], correct: 2 },
                { question: "Si queremos calcular el tiempo usando distancia y velocidad,<br>¿cómo lo haríamos?", options: ["tiempo = velocidad * distancia", "tiempo = distancia / velocidad", "tiempo = distancia + velocidad", "tiempo = distancia - velocidad"], correct: 1 },
                { question: "¿Qué función permite que el piloto ingrese su nombre?", options: ["print()", "input()", "int()", "str()"], correct: 1 },
                { question: "¿Cómo llamarías a tu función para frenar el auto?", options: ["frenar = True", "frenar()", "stop()", "break()"], correct: 1 },
                { question: "¿Qué pasa si no usamos return en una función que debería devolver un resultado?", options: ["Devuelve 0", "Python da error", "La función devuelve None", "Devuelve un texto vacío"], correct: 2 },
                { question: "¿Por qué las funciones son como botones turbo en nuestra carrera?", options: ["Porque pintan el auto", "Porque permiten ejecutar acciones varias veces con un solo comando", "Porque llenan el tanque", "Porque cambian la pista"], correct: 1 },
                { question: "Ejemplo de función que salude al piloto:", options: ["def saludo: print(\"Hola\")", "saludo()", "def saludar(): print(\"¡Hola piloto!\")", "print(\"saludar\")"], correct: 2 },
                { question: "¿Qué sucede si el jugador no ingresa su nombre en input()?", options: ["Python da error", "La variable queda vacía", "Se imprime automáticamente", "Se reinicia el programa"], correct: 1 },
                { question: "¿Por qué es importante usar funciones en un programa largo como nuestra carrera?", options: ["No es importante", "Para organizar el código y no repetir instrucciones", "Para que el auto corra más rápido", "Para cambiar la pista automáticamente"], correct: 1 }
            ],
            6: [
                { question: "¿Qué error hay si olvidamos los : en un if o for?", options: ["Error lógico", "Error de sintaxis", "Ninguno", "Error de ejecución"], correct: 1 },
                { question: "Si escribimos mal el nombre de la variable velocidad como velocida,<br>¿qué pasará?", options: ["Python lo corrige automáticamente", "Se imprime el valor anterior", "Python dará error de variable no definida", "El auto acelera"], correct: 2 },
                { question: "¿Por qué no se puede sumar un número con texto directamente?", options: ["Sí se puede", "Solo si es booleano", "Son tipos de datos incompatibles", "Python lo convierte automáticamente"], correct: 2 },
                { question: "¿Qué hace print() al depurar nuestro código?", options: ["Cambia variables", "Muestra valores de variables o mensajes", "Detiene el programa", "Reinicia el bucle"], correct: 1 },
                { question: "¿Cuál es la primera acción al recibir un mensaje de error?", options: ["Ignorarlo", "Leerlo y entender qué está mal", "Reiniciar la computadora", "Ejecutar el código otra vez"], correct: 1 },
                { question: "Si tu bucle no termina,<br>¿qué podría estar pasando?", options: ["Todo está correcto", "Python se bloquea", "La condición nunca se cumple o falta modificar la variable de control", "El auto gana la carrera"], correct: 2 },
                { question: "¿Qué diferencia hay entre error de sintaxis y error lógico?", options: ["Ninguna", "Solo cambia la velocidad", "Sintaxis: Python no entiende el código; Lógico: el código funciona pero hace algo incorrecto", "Error lógico es más rápido"], correct: 2 },
                { question: "¿Por qué es importante revisar valores de variables antes de la meta?", options: ["No es importante", "Para evitar errores y mantener la carrera bajo control", "Para cambiar la pista", "Para acelerar el auto automáticamente"], correct: 1 },
                { question: "¿Qué significa depurar en nuestra carrera?", options: ["Frenar el auto", "Revisar y corregir errores", "Pintar el auto", "Cambiar pista"], correct: 1 },
                { question: "Da un ejemplo de un error típico y cómo lo arreglarías antes de perder la carrera.", options: ["velocidad = \"100\"; corregir a velocidad = 100", "velocidad = 100; corregir a velocidad = \"100\"", "velocidad = True; corregir a velocidad = \"100\"", "velocidad = 100; dejar así"], correct: 0 }
            ]
        };
        
        this.challengeData = {
            1: [
                {
                    title: 'Reto 1 – Mensaje de arranque',
                    code: 'print("Arrancando la carrera!)',
                    options: [
                        { text: 'Falta cerrar comillas', correct: true },
                        { text: 'Falta print', correct: false },
                        { text: 'Falta variable', correct: false },
                        { text: 'Nada', correct: false }
                    ],
                    explanation: 'Falta cerrar la comilla final',
                    tips: ['Mira el final del mensaje, ¿algo no coincide?', '¿Cómo se escriben los textos en Python?']
                },
                {
                    title: 'Reto 2 – Mostrar velocidad',
                    code: 'velocidad = 100\nprint(Velocidad)',
                    options: [
                        { text: 'print() no funciona', correct: false },
                        { text: 'La variable está mal escrita', correct: true },
                        { text: 'Falta suma', correct: false },
                        { text: 'Nada', correct: false }
                    ],
                    explanation: 'Python distingue mayúsculas y minúsculas',
                    tips: ['Revisa cómo escribiste la variable velocidad', 'Python es sensible a mayúsculas']
                },
                {
                    title: 'Reto 3 – Nombre del piloto',
                    code: 'piloto = Pedro\nprint(piloto)',
                    options: [
                        { text: 'Falta comillas alrededor de Pedro', correct: true },
                        { text: 'Falta print', correct: false },
                        { text: 'Variable no sirve', correct: false },
                        { text: 'Nada', correct: false }
                    ],
                    explanation: 'Los nombres de texto deben ir entre comillas "Pedro"',
                    tips: ['Todo texto va entre " "', '¿Qué pasa si no ponemos comillas en un texto?']
                }
            ],
            2: [
                {
                    title: 'Reto 1 – Bucle for',
                    code: 'for vuelta in range(1,5)\n    print("Vuelta", vuelta)',
                    options: [
                        { text: 'Falta dos puntos :', correct: true },
                        { text: 'Falta print', correct: false },
                        { text: 'Variable mal', correct: false },
                        { text: 'Nada', correct: false }
                    ],
                    explanation: 'for siempre necesita : al final',
                    tips: ['Revisa la línea que inicia el bucle', '¿Cómo empieza un bloque en Python?']
                },
                {
                    title: 'Reto 2 – Bucle while',
                    code: 'combustible = 50\nwhile combustible > 0\n    print("Siguiendo la carrera")\n    combustible -= 10',
                    options: [
                        { text: 'Falta sangría', correct: false },
                        { text: 'Falta dos puntos : en el while', correct: true },
                        { text: 'Falta variable', correct: false },
                        { text: 'Nada', correct: false }
                    ],
                    explanation: 'while necesita : para iniciar el bloque',
                    tips: ['Observa la línea que dice while combustible > 0', '¿Qué marca que empieza un bloque de código?']
                },
                {
                    title: 'Reto 3 – Evitar accidente en curva',
                    code: 'for curva in range(1,4):\n    if curva == 2\n        print("Accidente en curva 2")',
                    options: [
                        { text: 'Falta sangría', correct: false },
                        { text: 'Falta dos puntos : en el if', correct: true },
                        { text: 'Variable mal', correct: false },
                        { text: 'Nada', correct: false }
                    ],
                    explanation: 'Python requiere : después de if',
                    tips: ['Revisa la condición if', '¿Cómo se inicia un bloque condicional?']
                }
            ],
            3: [
                {
                    title: 'Reto 1 – Lluvia en la pista',
                    code: 'lluvia = True\nif lluvia\n    print("Pon llantas de lluvia")',
                    options: [
                        { text: 'Falta dos puntos :', correct: true },
                        { text: 'Falta print', correct: false },
                        { text: 'Variable mal', correct: false },
                        { text: 'Nada', correct: false }
                    ],
                    explanation: 'Falta dos puntos :',
                    tips: ['Observa la línea del if', '¿Qué marca Python para saber dónde empieza el bloque?']
                },
                {
                    title: 'Reto 2 – Combinación de clima',
                    code: 'if lluvia and barro\n    print("¡Cuidado! Reduce velocidad")',
                    options: [
                        { text: 'Falta sangría', correct: false },
                        { text: 'Falta dos puntos :', correct: true },
                        { text: 'Variable mal', correct: false },
                        { text: 'Nada', correct: false }
                    ],
                    explanation: 'Falta dos puntos :',
                    tips: ['Mira la condición del if', '¿Qué signo indica que empieza el bloque?']
                },
                {
                    title: 'Reto 3 – Bandera roja',
                    code: 'bandera_roja = False\nif not bandera_roja\nprint("Sigue acelerando")',
                    options: [
                        { text: 'Falta dos puntos :', correct: true },
                        { text: 'Falta print', correct: false },
                        { text: 'Variable mal', correct: false },
                        { text: 'Nada', correct: false }
                    ],
                    explanation: 'Falta dos puntos :',
                    tips: ['Observa el if not bandera_roja', 'Revisa la sangría del print']
                }
            ],
            4: [
                {
                    title: 'Reto 1 – Variable numérica',
                    code: 'distancia = "500"\nprint(distancia + 100)',
                    options: [
                        { text: 'Falta convertir a número', correct: true },
                        { text: 'Falta print', correct: false },
                        { text: 'Variable mal', correct: false },
                        { text: 'Nada', correct: false }
                    ],
                    explanation: 'No se puede sumar texto y número',
                    tips: ['Usa int() para convertir texto a número', '¿Qué tipo de dato es "500"?']
                },
                {
                    title: 'Reto 2 – Combinar texto',
                    code: 'velocidad = 120\nprint("Velocidad: " velocidad)',
                    options: [
                        { text: 'Falta + para concatenar', correct: true },
                        { text: 'Falta print', correct: false },
                        { text: 'Variable mal', correct: false },
                        { text: 'Nada', correct: false }
                    ],
                    explanation: 'Falta el operador + para unir texto y variable',
                    tips: ['Revisa cómo combinar texto y variables', '¿Qué signo usas para unir strings?']
                },
                {
                    title: 'Reto 3 – Booleano en condición',
                    code: 'en_carrera = "True"\nif en_carrera:\n    print("Sigue corriendo")',
                    options: [
                        { text: 'Falta convertir a booleano', correct: true },
                        { text: 'Falta print', correct: false },
                        { text: 'Variable mal', correct: false },
                        { text: 'Nada', correct: false }
                    ],
                    explanation: 'Texto "True" no es booleano True',
                    tips: ['Convierte con bool()', '¿Qué diferencia hay entre "True" y True?']
                }
            ],
            5: [
                {
                    title: 'Reto 1 – Función sin parámetros',
                    code: 'def saludar\n    print("Hola piloto")',
                    options: [
                        { text: 'Falta paréntesis ()', correct: true },
                        { text: 'Falta print', correct: false },
                        { text: 'Variable mal', correct: false },
                        { text: 'Nada', correct: false }
                    ],
                    explanation: 'Las funciones necesitan () después del nombre',
                    tips: ['Revisa la definición de la función', '¿Qué va después de def nombre?']
                },
                {
                    title: 'Reto 2 – Llamar función',
                    code: 'def acelerar():\n    print("¡Turbo!")\nacelerar',
                    options: [
                        { text: 'Falta paréntesis () al llamar', correct: true },
                        { text: 'Falta print', correct: false },
                        { text: 'Variable mal', correct: false },
                        { text: 'Nada', correct: false }
                    ],
                    explanation: 'Para llamar una función, usa nombre()',
                    tips: ['Revisa cómo se llama la función', '¿Qué agregas después del nombre?']
                },
                {
                    title: 'Reto 3 – Input vacío',
                    code: 'nombre = input()\nprint("Hola" nombre)',
                    options: [
                        { text: 'Falta mensaje en input()', correct: false },
                        { text: 'Falta + para concatenar', correct: true },
                        { text: 'Variable mal', correct: false },
                        { text: 'Nada', correct: false }
                    ],
                    explanation: 'Falta + para unir strings',
                    tips: ['Revisa la línea de print', '¿Cómo unes dos strings?']
                }
            ],
            6: [
                {
                    title: 'Reto 1 – Error de sintaxis',
                    code: 'if velocidad > 100\n    print("Rápido")',
                    options: [
                        { text: 'Falta dos puntos :', correct: true },
                        { text: 'Falta print', correct: false },
                        { text: 'Variable mal', correct: false },
                        { text: 'Nada', correct: false }
                    ],
                    explanation: 'Falta : después de la condición',
                    tips: ['Revisa la línea del if', '¿Qué marca el inicio del bloque?']
                },
                {
                    title: 'Reto 2 – Variable mal escrita',
                    code: 'velocidad = 100\nprint(velocida)',
                    options: [
                        { text: 'La variable está mal escrita', correct: true },
                        { text: 'Falta print', correct: false },
                        { text: 'Falta valor', correct: false },
                        { text: 'Nada', correct: false }
                    ],
                    explanation: 'velocida no está definida, debe ser velocidad',
                    tips: ['Revisa el nombre de la variable', '¿Coincide con la definición?']
                },
                {
                    title: 'Reto 3 – Tipos incompatibles',
                    code: 'numero = 100\ntexto = "Hola"\nprint(numero + texto)',
                    options: [
                        { text: 'No se puede sumar número y texto', correct: true },
                        { text: 'Falta print', correct: false },
                        { text: 'Variable mal', correct: false },
                        { text: 'Nada', correct: false }
                    ],
                    explanation: 'Tipos de datos incompatibles',
                    tips: ['Convierte con str() o int()', '¿Qué tipos estás mezclando?']
                }
            ]
        };
        
        this.engine = null;
        this.car = null;
        this.currentScreen = null;
        
        this.init();
    }
    
    init() {
        // Initialize game engine
        this.engine = new GameEngine('game-canvas');
        
        // Create player's car
        this.car = this.engine.createCar(
            this.engine.width / 2,
            this.engine.height - 100,
            '#ff3366'
        );
        
        // Set up event listeners
        this.setupEventListeners();
        
        // Show welcome screen and update level buttons
        this.showScreen('welcome');
        this.updateLevelButtons();
    }
    
    setupEventListeners() {
        // Navigation buttons
        document.getElementById('start-btn').addEventListener('click', () => {
            this.showScreen('python-importance');
            this.animateCarToCenter();
        });
        
        document.getElementById('continue-btn').addEventListener('click', () => {
            this.showScreen('story');
            this.animateCarToCenter();
        });
        
        document.getElementById('start-learning').addEventListener('click', () => {
            this.startLevel(this.currentLevel);
        });
        
        // Level introduction buttons
        document.getElementById('start-level-2-btn').addEventListener('click', () => {
            this.showScreen('theory', { level: 2 });
        });
        document.getElementById('start-level-3-btn').addEventListener('click', () => {
            this.showScreen('theory', { level: 3 });
        });
        document.getElementById('start-level-4-btn').addEventListener('click', () => {
            this.showScreen('theory', { level: 4 });
        });
        document.getElementById('start-level-5-btn').addEventListener('click', () => {
            this.showScreen('theory', { level: 5 });
        });
        document.getElementById('start-level-6-btn').addEventListener('click', () => {
            this.showScreen('theory', { level: 6 });
        });
        
        // Level navigation
        document.querySelectorAll('.level-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const level = parseInt(e.target.dataset.level);
                if (this.levels[level - 1].unlocked) {
                    this.startLevel(level);
                }
            });
        });
        
        // Quiz and challenge controls
        document.getElementById('run-code').addEventListener('click', () => this.runChallengeCode());
        
        // Handle window resize
        window.addEventListener('resize', () => {
            if (this.engine) {
                this.engine.width = this.engine.canvas.width = window.innerWidth;
                this.engine.height = this.engine.canvas.height = window.innerHeight;
                this.engine.render();
            }
        });
    }
    
    showScreen(screenId, data = {}) {
        // Hide all screens
        Object.values(this.screens).forEach(screen => {
            if (screen) screen.classList.remove('active');
        });
        
        // Show the requested screen
        const screen = this.screens[screenId];
        if (screen) {
            screen.classList.add('active');
            this.currentScreen = screenId;
            
            // Initialize screen-specific content
            switch(screenId) {
                case 'theory':
                    this.loadTheoryContent(data.level || 1);
                    break;
                case 'level-1-intro':
                    this.loadLevelIntro(data.level || 1);
                    break;
                case 'level-2-intro':
                    this.loadLevelIntro(data.level || 2);
                    break;
                case 'level-3-intro':
                    this.loadLevelIntro(data.level || 3);
                    break;
                case 'level-4-intro':
                    this.loadLevelIntro(data.level || 4);
                    break;
                case 'level-5-intro':
                    this.loadLevelIntro(data.level || 5);
                    break;
                case 'level-6-intro':
                    this.loadLevelIntro(data.level || 6);
                    break;
                case 'quiz':
                    this.loadQuizQuestions(data.level || 1);
                    break;
                case 'challenge':
                    this.loadChallenge(data.level || 1);
                    break;
                case 'level-complete':
                    this.showLevelComplete(data);
                    break;
            }
        }
        
        // Play screen transition animation
        this.animateScreenTransition(screen);
    }
    
    animateScreenTransition(screen) {
        if (!screen) return;
        
        screen.style.animation = 'none';
        void screen.offsetWidth; // Trigger reflow
        screen.style.animation = 'fadeIn 0.5s ease-out';
        
        // Add particle effect
        if (this.engine) {
            this.engine.createParticles(
                this.engine.width / 2,
                this.engine.height / 2,
                100,
                '#ffffff',
                { speed: 3, size: 2, life: 1000 }
            );
        }
    }
    
    animateCarToCenter() {
        if (!this.car) return;
        
        // Animate car to center of screen
        this.car.x = this.engine.width / 2;
        this.car.y = this.engine.height - 100;
        this.car.rotation = 0;
        this.car.speed = 0;
        
        // Add some particles for effect
        this.engine.createParticles(
            this.car.x,
            this.car.y,
            50,
            '#ff9900',
            { speed: 2, size: 3, life: 1500 }
        );
    }
    
    startLevel(levelNumber) {
        this.currentLevel = levelNumber;
        if (levelNumber === 1) {
            this.showScreen('theory', { level: levelNumber });
        } else {
            this.showScreen(`level-${levelNumber}-intro`, { level: levelNumber });
        }
    }
    
    loadLevelIntro(level) {
        const levelNames = {
            1: 'Nivel 1 – Fundamentos de Python',
            2: 'Nivel 2 – Bucles y Controles de Flujo',
            3: 'Nivel 3 – Condiciones y Lógica',
            4: 'Nivel 4 – Variables y Tipos',
            5: 'Nivel 5 – Funciones y Entrada de Datos',
            6: 'Nivel 6 – Errores y Depuración'
        };

        const levelIcons = {
            1: 'fas fa-flag-checkered',
            2: 'fas fa-redo',
            3: 'fas fa-brain',
            4: 'fas fa-cogs',
            5: 'fas fa-lightbulb',
            6: 'fas fa-wrench'
        };

        const levelSubtitles = {
            1: 'Motor encendido, piloto ⚡',
            2: 'Bienvenido al circuito infinito 🌀',
            3: 'La pista cambia, la mente decide 🏎️💨',
            4: 'Cada dato cuenta 🔩',
            5: 'Tu equipo está listo, jefe de boxes 🧑‍🔧',
            6: '¡Alerta en el taller! 🚨'
        };

        const levelDescriptions = {
            1: 'Esta es tu primera carrera en el mundo del código. Aprende a controlar tu máquina, dominar la pista y programar cada movimiento con precisión.',
            2: 'Aquí no basta con acelerar: debes mantener el ritmo, repetir maniobras y salir del ciclo en el momento justo. Solo los pilotos que controlan el flujo llegan a la meta.',
            3: 'El semáforo, los obstáculos y los rivales pondrán a prueba tu lógica. Si piensas bien, avanzas; si dudas, pierdes. Usa tus condiciones… y domina la carrera.',
            4: 'Combustible, velocidad, posición… tus variables son la clave del rendimiento. Aprende a controlarlas y a usar cada tipo con precisión. El piloto que domina sus datos, domina la pista.',
            5: 'Crea funciones, da órdenes, recibe información. Eres el estratega que coordina cada parte del auto. La carrera se gana con inteligencia, no solo velocidad.',
            6: 'El motor falló, algo no salió bien. Pero un verdadero piloto no se rinde: analiza, repara y vuelve a acelerar. Los errores no te detienen… te hacen más rápido 🏆'
        };

        const titleEl = document.getElementById('level-intro-title');
        const subtitleEl = document.getElementById('level-intro-subtitle');
        const descriptionEl = document.getElementById('level-intro-description');
        const iconEl = document.getElementById('level-intro-icon');

        if (titleEl) titleEl.textContent = levelNames[level];
        if (subtitleEl) subtitleEl.textContent = levelSubtitles[level];
        if (descriptionEl) descriptionEl.textContent = levelDescriptions[level];
        if (iconEl) iconEl.className = levelIcons[level];
    }
    
    loadTheoryContent(level) {
        const theoryContent = {
            1: {
                title: '🏁 Nivel 1 – Fundamentos de Python',
                cards: [
                    {
                        title: '¡Enciende tu motor!',
                        content: '¡Bienvenido, piloto! 🌟 Tu auto está en boxes, esperando tus órdenes. Para arrancarlo, necesitas aprender a hablar con él… ¡usando Python! Python es como el idioma secreto de los autos inteligentes.',
                        example: 'print("¡Motor encendido!")\n\n💥 Tu auto ruge y la pantalla dice:\n¡Motor encendido!',
                        tips: ['Python obedece instrucción por instrucción, en orden, como si fueran pasos en una pista.']
                    },
                    {
                        title: 'Cada línea es una orden clara',
                        content: 'Cada línea de código es una orden clara que tu vehículo entiende. Si olvidas algo (como comillas o paréntesis), el motor no sabrá qué hacer.',
                        tips: ['Revisa bien antes de acelerar.']
                    },
                    {
                        title: 'Consejo del mecánico',
                        content: '“Un buen piloto siempre revisa su código antes de pisar el acelerador.”',
                        tips: ['Usa comentarios # como notas en tu tablero para recordar instrucciones.']
                    }
                ]
            },
            2: {
                title: '🔁 Nivel 2 – Bucles y controles de flujo',
                cards: [
                    {
                        title: '¡Da vueltas perfectas!',
                        content: 'Ahora que tu auto ya corre, toca practicar las vueltas del circuito. 🏎️ En programación, esas vueltas se llaman bucles. Sirven para repetir acciones sin tener que escribirlas una y otra vez.',
                        example: 'for i in range(5):\n    print("¡Vroom!")',
                        tips: ['Los bucles son como las vueltas en la pista: repites hasta que termina el recorrido.']
                    },
                    {
                        title: 'Controla el flujo',
                        content: 'Y si hay obstáculos en la pista, puedes controlar el flujo. Usa break para frenar en seco o continue para esquivar sin detenerte.',
                        example: 'for vuelta in range(5):\n    if vuelta == 3:\n        print("¡Obstáculo! Saltando…")\n        continue\n    print("Vuelta", vuelta)',
                        tips: ['Así tu auto aprende a tomar decisiones dentro de las vueltas. 🏁']
                    }
                ]
            },
            3: {
                title: '🧠 Nivel 3 – Condiciones y lógica',
                cards: [
                    {
                        title: '¡Decide como un campeón!',
                        content: 'En las carreras, no siempre todo es igual. A veces llueve, hay curvas o poco combustible. Tu auto necesita pensar para reaccionar. 🧩 Ahí entran las condiciones (if, elif, else).',
                        example: 'combustible = 30\n\nif combustible > 50:\n    print("¡A toda velocidad!")\nelif combustible > 20:\n    print("¡Mantén el ritmo!")\nelse:\n    print("¡Cuidado! Combustible bajo.")',
                        tips: ['El auto evalúa la situación y elige qué hacer.']
                    },
                    {
                        title: 'Operadores lógicos',
                        content: 'Los operadores lógicos (and, or, not) ayudan a combinar condiciones.',
                        example: 'if gasolina > 20 and pista_libre:\n    print("¡Acelera!")',
                        tips: ['Así, tu auto no solo corre… ¡piensa como un verdadero piloto! 💡']
                    }
                ]
            },
            4: {
                title: '⚙️ Nivel 4 – Variables y tipos',
                cards: [
                    {
                        title: '¡Ajusta tu motor digital!',
                        content: 'Cada auto tiene partes con valores distintos: velocidad, combustible, posición, etc. En Python, esos valores se guardan en variables, como si fueran medidores en tu tablero. ⛽',
                        example: 'velocidad = 120\nnombre = "Rayo Python"\nen_carrera = True',
                        tips: ['Hay distintos tipos de datos: int, float, str, bool.']
                    },
                    {
                        title: 'No mezcles tipos',
                        content: 'Si mezclas tipos, tu motor puede confundirse.',
                        example: 'print("Tu velocidad es " + str(velocidad))  # ✅\nprint("Tu velocidad es " + velocidad)  # ❌',
                        tips: ['Asegúrate de usar el correcto.']
                    }
                ]
            },
            5: {
                title: '💡 Nivel 5 – Funciones y entrada de datos',
                cards: [
                    {
                        title: '¡Crea tus propias maniobras!',
                        content: 'Las funciones son como trucos especiales que puedes programar. En vez de repetir el mismo código, lo guardas en una función y lo usas cuando quieras.',
                        example: 'def turbo():\n    print("💨 ¡Modo turbo activado!")\n\nturbo()',
                        tips: ['Tus funciones se vuelven las estrategias de tu escudería. 🧑‍🔧']
                    },
                    {
                        title: 'Entrada de datos',
                        content: 'Y si quieres que el jugador decida algo, usa input() para recibir comandos.',
                        example: 'nombre = input("¿Cómo se llama tu auto? ")\nprint("¡Bienvenido a la pista, " + nombre + "!")',
                        tips: ['Así, el jugador forma parte de la carrera.']
                    }
                ]
            },
            6: {
                title: '🔧 Nivel 6 – Errores y depuración',
                cards: [
                    {
                        title: '¡Repara tu auto antes de cruzar la meta!',
                        content: 'Hasta los mejores pilotos cometen errores. En Python, esos errores se llaman bugs, y encontrarlos se llama depurar. 🐞',
                        tips: ['A veces el auto no arranca, o muestra mensajes extraños.']
                    },
                    {
                        title: 'No entres en pánico',
                        content: '¡No entres en pánico! Respira, revisa línea por línea y usa los mensajes de error como pistas. 🕵️‍♀️',
                        example: 'try:\n    velocidad = int(input("Velocidad: "))\n    print("Tu velocidad es", velocidad)\nexcept ValueError:\n    print("⚠️ Ese no es un número, intenta de nuevo.")',
                        tips: ['Así, aunque algo falle, el auto sigue en carrera.']
                    },
                    {
                        title: 'Un buen piloto',
                        content: 'Un buen piloto no solo corre rápido… también sabe arreglar su auto en plena pista. 🏆',
                        tips: ['Revisa valores con print() para depurar.']
                    }
                ]
            }
        };
        
        const content = theoryContent[level] || theoryContent[1];
        const container = document.getElementById('theory-cards');
        
        if (!container) return;
        
        // Clear previous content
        container.innerHTML = '';
        
        // Add cards
        content.cards.forEach((card, index) => {
            const cardEl = document.createElement('div');
            cardEl.className = 'theory-card';
            cardEl.innerHTML = this.createTheoryCard(card, index, content.cards.length);
            
            // Add event listeners for navigation
            const nextBtn = cardEl.querySelector('.next-card');
            const prevBtn = cardEl.querySelector('.prev-card');
            
            if (nextBtn) {
                nextBtn.addEventListener('click', () => {
                    if (index === content.cards.length - 1) {
                        this.showScreen('quiz', { level });
                    } else {
                        const nextCardEl = document.createElement('div');
                        nextCardEl.className = 'theory-card slide-in-right';
                        nextCardEl.innerHTML = this.createTheoryCard(content.cards[index + 1], index + 1, content.cards.length);
                        container.innerHTML = '';
                        container.appendChild(nextCardEl);
                        this.setupCardNavigation(nextCardEl, content, index + 1, level);
                    }
                });
            }
            
            if (prevBtn) {
                prevBtn.addEventListener('click', () => {
                    const prevCardEl = document.createElement('div');
                    prevCardEl.className = 'theory-card slide-in-left';
                    prevCardEl.innerHTML = this.createTheoryCard(content.cards[index - 1], index - 1, content.cards.length);
                    container.innerHTML = '';
                    container.appendChild(prevCardEl);
                    this.setupCardNavigation(prevCardEl, content, index - 1, level);
                });
            }

            if(index === 0) {
                 container.appendChild(cardEl);
                 this.setupCardNavigation(cardEl, content, 0, level);
            }
        });
    }

    setupCardNavigation(cardEl, content, index, level) {
        const nextBtn = cardEl.querySelector('.next-card');
        const prevBtn = cardEl.querySelector('.prev-card');
        const container = document.getElementById('theory-cards');

        if (nextBtn) {
            nextBtn.addEventListener('click', () => {
                if (index < content.cards.length - 1) {
                    const nextCardEl = document.createElement('div');
                    nextCardEl.className = 'theory-card slide-in-right';
                    nextCardEl.innerHTML = this.createTheoryCard(content.cards[index + 1], index + 1, content.cards.length);
                    container.innerHTML = '';
                    container.appendChild(nextCardEl);
                    this.setupCardNavigation(nextCardEl, content, index + 1, level);
                } else {
                    this.showScreen('quiz', { level });
                }
            });
        }

        if (prevBtn) {
            prevBtn.addEventListener('click', () => {
                if (index > 0) {
                    const prevCardEl = document.createElement('div');
                    prevCardEl.className = 'theory-card slide-in-left';
                    prevCardEl.innerHTML = this.createTheoryCard(content.cards[index - 1], index - 1, content.cards.length);
                    container.innerHTML = '';
                    container.appendChild(prevCardEl);
                    this.setupCardNavigation(prevCardEl, content, index - 1, level);
                }
            });
        }
    }
    
    createTheoryCard(card, index, total) {
        return `
            <div class="theory-card-header">
                <h3>${card.title}</h3>
                <span class="card-number">${index + 1}/${total}</span>
            </div>
            <div class="theory-card-content">
                <p>${card.content}</p>
                ${card.example ? `<pre><code>${card.example}</code></pre>` : ''}
                ${card.tips ? `
                <div class="tips">
                    <strong>Consejos:</strong>
                    <ul>
                        ${card.tips.map(tip => `<li>${tip}</li>`).join('')}
                    </ul>
                </div>
                ` : ''}
            </div>
            <div class="theory-card-footer">
                ${index > 0 ? '<button class="btn btn-secondary prev-card">Anterior</button>' : ''}
                <button class="btn btn-primary next-card">
                    ${index === total - 1 ? '¡A las preguntas!' : 'Siguiente'}
                </button>
            </div>
        `;
    }
    
    loadQuizQuestions(level) {
        this.currentQuestionIndex = 0;
        this.currentChallengeIndex = 0;
        this.score = 0;
        this.questions = this.quizData[level] || [];
        document.getElementById('quiz-progress').style.width = '0%';
        this.displayQuestion();
    }

    displayQuestion() {
        if (this.currentQuestionIndex >= this.questions.length) {
            // Después del quiz, ir a challenges
            this.currentChallengeIndex = 0;
            this.showScreen('challenge', { level: this.currentLevel });
            return;
        }

        const questionData = this.questions[this.currentQuestionIndex];
        document.getElementById('question-number').textContent = `${this.currentQuestionIndex + 1}/${this.questions.length}`;
        document.getElementById('question-text').innerHTML = questionData.question;

        const optionsContainer = document.getElementById('options-container');
        optionsContainer.innerHTML = '';
        const optionColors = ['red', 'blue', 'yellow', 'green'];

        questionData.options.forEach((option, index) => {
            const button = document.createElement('button');
            button.className = `btn option-btn ${optionColors[index]}`;
            button.innerHTML = `<div class="shape"></div><span>${option}</span>`;
            button.addEventListener('click', () => this.selectAnswer(index, button));
            optionsContainer.appendChild(button);
        });

        document.getElementById('next-question').style.display = 'none';
        document.getElementById('feedback-text').textContent = '';
        this.startTimer(20);
    }

    startTimer(duration) {
        let timeLeft = duration;
        const timerEl = document.getElementById('timer');
        timerEl.textContent = timeLeft;
        timerEl.style.color = 'var(--light)';

        clearInterval(this.timerInterval);
        this.timerInterval = setInterval(() => {
            timeLeft--;
            timerEl.textContent = timeLeft;
            if (timeLeft <= 5) timerEl.style.color = 'var(--danger)';
            if (timeLeft <= 0) {
                clearInterval(this.timerInterval);
                this.selectAnswer(-1); // -1 indicates timeout
            }
        }, 1000);
    }

    selectAnswer(selectedIndex) {
        clearInterval(this.timerInterval);
        const questionData = this.questions[this.currentQuestionIndex];
        const options = document.querySelectorAll('.option-btn');
        const isCorrect = selectedIndex === questionData.correct;

        options.forEach((btn, index) => {
            btn.disabled = true;
            if (index === questionData.correct) {
                btn.classList.add('correct');
            }
            if (index === selectedIndex && !isCorrect) {
                btn.classList.add('incorrect');
            }
        });

        const feedbackText = document.getElementById('feedback-text');
        if (isCorrect) {
            this.score += 100;
            feedbackText.textContent = '¡Correcto!';
            feedbackText.style.color = 'var(--success)';
            this.engine.createParticles(this.engine.width / 2, this.engine.height / 2, 50, '#4CAF50');
            document.getElementById('success-sound').play();
        } else {
            feedbackText.textContent = '¡Incorrecto!';
            feedbackText.style.color = 'var(--danger)';
            this.engine.createParticles(this.engine.width / 2, this.engine.height / 2, 50, '#F44336');
            document.getElementById('error-sound').play();
        }

        const nextButton = document.getElementById('next-question');
        nextButton.style.display = 'block';
        nextButton.onclick = () => {
            this.currentQuestionIndex++;
            this.displayQuestion();
        };

        const progress = (this.currentQuestionIndex + 1) / this.questions.length * 100;
        document.getElementById('quiz-progress').style.width = `${progress}%`;
    }
    
    loadChallenge(level) {
        this.challenges = this.challengeData[level] || [];
        this.currentChallengeIndex = 0;
        this.displayChallenge();
    }

    displayChallenge() {
        if (this.currentChallengeIndex >= this.challenges.length) {
            // Completar nivel y desbloquear el siguiente
            this.unlockNextLevel();
            this.showScreen('level-complete', { score: this.score, correctAnswers: this.score / 100 });
            return;
        }

        const challengeData = this.challenges[this.currentChallengeIndex];
        document.getElementById('challenge-title').textContent = challengeData.title;
        document.getElementById('challenge-code').textContent = challengeData.code;

        // Update progress bar
        const progress = (this.currentChallengeIndex / this.challenges.length) * 100;
        document.querySelector('.progress-fill').style.width = `${progress}%`;

        // Animate semaphore
        this.animateSemaphore();

        const optionsContainer = document.getElementById('challenge-options');
        optionsContainer.innerHTML = '';

        challengeData.options.forEach((option, index) => {
            const button = document.createElement('button');
            button.className = 'btn option-btn';
            button.textContent = option.text;
            button.addEventListener('click', () => this.selectChallengeAnswer(index, button, challengeData));
            optionsContainer.appendChild(button);
        });

        document.getElementById('challenge-feedback').textContent = '';

        // Ocultar botón de siguiente reto inicialmente
        document.getElementById('next-challenge-btn').style.display = 'none';
    }

    animateSemaphore() {
        const semaphore = document.querySelector('.semaphore');
        const lights = semaphore.querySelectorAll('.light');

        // Reset lights
        lights.forEach(light => {
            light.style.opacity = 0.3;
            light.style.boxShadow = 'none';
        });

        // Animate based on progress
        const progress = (this.currentChallengeIndex / this.challenges.length) * 100;
        if (progress < 25) {
            lights[0].style.opacity = 1; // Rojo
        } else if (progress < 50) {
            lights[0].style.opacity = 0.5; // Rojo tenue
            lights[1].style.opacity = 1; // Naranja
        } else if (progress < 75) {
            lights[1].style.opacity = 0.5; // Naranja tenue
            lights[2].style.opacity = 1; // Verde
        } else {
            lights[2].style.opacity = 1; // Verde
            semaphore.classList.add('active');
        }
    }

    selectChallengeAnswer(selectedIndex, button, challengeData) {
        // Deshabilitar opciones después de responder
        const options = document.querySelectorAll('#challenge-options .btn');
        options.forEach(btn => btn.disabled = true);

        const isCorrect = challengeData.options[selectedIndex].correct;

        if (isCorrect) {
            button.classList.add('correct');
            this.score += 100;
            this.animateCarProgress();
        } else {
            button.classList.add('incorrect');
            // Marcar respuesta correcta
            challengeData.options.forEach((opt, idx) => {
                if (opt.correct) {
                    options[idx].classList.add('correct');
                }
            });
        }

        // Mostrar feedback
        const feedback = document.getElementById('challenge-feedback');
        feedback.textContent = isCorrect ? '¡Correcto! +100 puntos' : `Incorrecto. ${challengeData.explanation}`;
        feedback.style.color = isCorrect ? '#4CAF50' : '#f44336';

        // **Mostrar botones para avanzar después de responder CUALQUIER reto**
        const nextButton = document.getElementById('next-challenge-btn');
        const nextQuestionButton = document.getElementById('next-question-btn');
        nextButton.style.display = 'inline-block'; // Aparece SIEMPRE
        nextQuestionButton.style.display = 'inline-block'; // Aparece SIEMPRE
        if (this.currentChallengeIndex < this.challenges.length - 1) {
            // Secuencia: Responder → Botones aparecen → Clic en cualquiera → Avanzar al siguiente reto
            nextButton.innerHTML = '<i class="fas fa-arrow-right"></i> Siguiente Reto';
            nextButton.onclick = () => {
                this.currentChallengeIndex++;
                this.displayChallenge();
            };
            nextQuestionButton.innerHTML = '<i class="fas fa-forward"></i> Siguiente Pregunta';
            nextQuestionButton.onclick = () => {
                this.currentChallengeIndex++;
                this.displayChallenge();
            };
        } else {
            // Secuencia final: Responder último reto → Botones aparecen → Clic en cualquiera → Desbloquear siguiente nivel
            nextButton.innerHTML = '<i class="fas fa-trophy"></i> ¡Nivel Completado!';
            nextButton.onclick = () => {
                this.unlockNextLevel();
                this.showScreen('level-complete', { score: this.score, correctAnswers: this.score / 100 });
            };
            nextQuestionButton.innerHTML = '<i class="fas fa-forward"></i> ¡Nivel Completado!';
            nextQuestionButton.onclick = () => {
                this.unlockNextLevel();
                this.showScreen('level-complete', { score: this.score, correctAnswers: this.score / 100 });
            };
        }
    }

    showChallengeHelp() {
        const challengeData = this.challenges[this.currentChallengeIndex];
        if (challengeData && challengeData.tips) {
            const tips = challengeData.tips.join('\n');
            alert(`Ayuda del mecánico:\n${tips}`);
        }
    }
    
    runChallengeCode() {
        // Code execution logic
    }
    
    showLevelComplete(data) {
        const nextLevel = this.currentLevel + 1;
        const nextLevelUnlocked = nextLevel <= this.levels.length && this.levels[nextLevel - 1].unlocked;

        document.getElementById('completed-level').textContent = this.currentLevel;
        document.getElementById('correct-answers').textContent = data.correctAnswers;
        document.getElementById('score').textContent = data.score;

        if (nextLevelUnlocked) {
            document.getElementById('next-level-btn').textContent = `¡Jugar Nivel ${nextLevel}!`;
            document.getElementById('next-level-btn').onclick = () => {
                this.startLevel(nextLevel);
            };
        } else {
            document.getElementById('next-level-btn').textContent = '¡Nivel Completado!';
            document.getElementById('next-level-btn').onclick = () => {
                this.showScreen('welcome'); // Volver al menú
            };
        }

        // Mostrar niveles desbloqueados
        this.updateLevelButtons();
    }

    updateLevelButtons() {
        document.querySelectorAll('.level-btn').forEach((btn, index) => {
            const level = index + 1;
            if (this.levels[index].unlocked) {
                btn.classList.add('unlocked');
                btn.classList.remove('locked');
                btn.onclick = () => this.startLevel(level);
            } else {
                btn.classList.add('locked');
                btn.classList.remove('unlocked');
                btn.onclick = null;
            }
        });
    }
    
    unlockNextLevel() {
        if (this.currentLevel < this.levels.length) {
            this.levels[this.currentLevel].unlocked = true;
            return true;
        }
        return false;
    }
}

