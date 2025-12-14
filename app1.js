// 1. Explorando la asincronía básica Ejercicio:
// Escribe un código que imprima “Inicio”, luego una operación con setTimeout que tarde 2
// segundos y finalmente “Fin”.
// Meta: que reconozcan el orden real de ejecución.



console.log("Inicio del programa");

console.log("Esperando 2 segundos...");
setTimeout(() => {
    console.log("....");
    console.log("Fin del programa");
    
}, 2000);


