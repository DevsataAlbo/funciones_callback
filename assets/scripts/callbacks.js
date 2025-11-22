// ====================================
// ACTIVIDAD 1: Callback Simple
// ====================================

// Funcion principal que recibe un callback
function saludar(callbackCafe) {
    const mensaje1 = "Buenos dias";
    mostrarEnResultado('resultado-actividad1', mensaje1);

    // Al final ejecutamos el callback
    callbackCafe();
}

// Funcion callback que pregunta por cafe
function preguntarCafe() {
    const mensaje2 = "¿Quieres un cafe?";
    mostrarEnResultado('resultado-actividad1', mensaje2, true);
}

// Evento para ejecutar Actividad 1
document.getElementById('btn-actividad1').addEventListener('click', function() {
    limpiarResultado('resultado-actividad1');

    // Invocacion: llamamos a saludar pasando preguntarCafe como callback
    saludar(preguntarCafe);
});

// ====================================
// ACTIVIDAD 2: Operaciones con Callbacks
// ====================================

// Funcion principal modificada segun requerimientos
function operaciones(a, b, minora, potencias) {
    // Calculamos la diferencia
    var diferencia = a - b;

    // Calculamos la potencia
    var elevado = Math.pow(a, b);

    // Invocamos la primera funcion callback con la diferencia
    minora(diferencia, a, b);

    // Invocamos la segunda funcion callback con el resultado elevado
    potencias(elevado, a, b);
}

// Evento para ejecutar Actividad 2
document.getElementById('btn-actividad2').addEventListener('click', function() {
    limpiarResultado('resultado-actividad2');

    // Obtenemos los valores de los inputs
    const valorA = parseInt(document.getElementById('input-a').value);
    const valorB = parseInt(document.getElementById('input-b').value);

    // Validacion
    if (isNaN(valorA) || isNaN(valorB)) {
        mostrarEnResultado('resultado-actividad2', 'Por favor ingrese numeros validos', false, 'danger');
        return;
    }

    // Invocamos la funcion operaciones con los callbacks como funciones anonimas
    operaciones(
        valorA,
        valorB,
        // Primera funcion anonima - callback minora
        function(diferencia, a, b) {
            const mensaje = `La diferencia entre ${a} y ${b} es: ${diferencia}`;
            mostrarEnResultado('resultado-actividad2', mensaje);
            console.log(mensaje);
        },
        // Segunda funcion anonima - callback potencias
        function(elevado, a, b) {
            const mensaje = `Elevando ${a} a potencia ${b} se obtiene: ${elevado}`;
            mostrarEnResultado('resultado-actividad2', mensaje, true);
            console.log(mensaje);
        }
    );
});

// ====================================
// FUNCIONES AUXILIARES
// ====================================

// Funcion para mostrar mensajes en el resultado
function mostrarEnResultado(idElemento, mensaje, append = false, tipo = 'primary') {
    const elemento = document.getElementById(idElemento);

    if (!elemento) return;

    const div = document.createElement('div');
    div.className = `alert alert-${tipo} mb-2`;
    div.textContent = mensaje;

    if (append) {
        elemento.appendChild(div);
    } else {
        elemento.innerHTML = '';
        elemento.appendChild(div);
    }
}

// Funcion para limpiar resultados
function limpiarResultado(idElemento) {
    const elemento = document.getElementById(idElemento);
    if (elemento) {
        elemento.innerHTML = '';
    }
}

// ====================================
// CODIGO ADICIONAL: Ejemplo en consola
// ====================================

console.log('=== EJEMPLO DE CALLBACKS EN CONSOLA ===');
console.log('');
console.log('Actividad 1: Ejecutando saludar con callback');
console.log('-------------------------------------------');

// Ejecutamos el ejemplo en consola
function saludarConsola(callbackCafe) {
    console.log("Buenos dias");
    callbackCafe();
}

function preguntarCafeConsola() {
    console.log("¿Quieres un cafe?");
}

saludarConsola(preguntarCafeConsola);

console.log('');
console.log('Actividad 2: Ejecutando operaciones con callbacks');
console.log('--------------------------------------------------');

operaciones(
    5,
    3,
    function(diferencia, a, b) {
        console.log(`La diferencia entre ${a} y ${b} es: ${diferencia}`);
    },
    function(elevado, a, b) {
        console.log(`Elevando ${a} a potencia ${b} se obtiene: ${elevado}`);
    }
);

console.log('');
console.log('=== FIN DE EJEMPLOS ===');
