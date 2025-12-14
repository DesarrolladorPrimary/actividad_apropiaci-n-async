// EJEMPLO SIMPLIFICADO DE CALLBACK HELL
// Tres pasos básicos que muestran el problema de anidación

console.log("INICIANDO EJEMPLO SIMPLE");

function obtenerDatos(callback) {
    setTimeout(() => {
        console.log("1. Datos obtenidos");
        callback(10);
    }, 1000);
}

function procesar(numero, callback) {
    setTimeout(() => {
        console.log("2. Procesando:", numero);
        callback(numero * 2);
    }, 800);
}

function mostrar(resultado, callback) {
    setTimeout(() => {
        console.log("3. Resultado:", resultado);
        callback("FINALIZADO");
    }, 600);
}

console.log("Estructura de Callback Hell:");
obtenerDatos((dato) => {
    procesar(dato, (resultado) => {
        mostrar(resultado, (mensaje) => {
            console.log(mensaje);
            console.log("Problema: Código anidado y difícil de leer");
        });
    });
});

console.log("Esperando que terminen los callbacks...");