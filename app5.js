// 5. Transformando Callbacks en Promesas
// Ejercicio: Convertir el ejercicio anterior en una estructura basada en Promesas con .then()
// Meta: visualizar cómo mejora la legibilidad.

console.log("CONVERSIÓN A PROMESAS");

// Versión corregida con Promesas que SÍ cumple el enunciado:

function obtenerDatos() {
    return new Promise((resolve) => {
        setTimeout(() => {
            console.log("1. Obteniendo datos...");
            resolve(10); // Retornamos un valor
        }, 1000);
    });
}

function procesarDatos(numero) {
    return new Promise((resolve) => {
        setTimeout(() => {
            console.log("2. Procesando:", numero);
            resolve(numero * 2); // Usamos el valor anterior
        }, 800);
    });
}

function mostrarResultado(resultado) {
    return new Promise((resolve) => {
        setTimeout(() => {
            console.log("3. Mostrando resultado:", resultado);
            resolve("PROCESO COMPLETADO");
        }, 600);
    });
}

console.log("Encadenamiento con .then():");
obtenerDatos()
    .then((datos) => {
        console.log("   Datos obtenidos:", datos);
        return procesarDatos(datos);
    })
    .then((procesado) => {
        console.log("   Datos procesados:", procesado);
        return mostrarResultado(procesado);
    })
    .then((mensajeFinal) => {
        console.log("   Mensaje final:", mensajeFinal);
        console.log("¡Sin callback hell! Código lineal y legible");
    })
    .catch((error) => {
        console.error("Error:", error);
    });

console.log("Proceso iniciado...");