// 2. Identificando código bloqueante Ejercicio:
// Crea un ciclo muy grande (por ejemplo, uno que cuente hasta millones) y observa cómo afecta
// la ejecución del programa.
// Meta: evidenciar cómo una tarea pesada bloquea el hilo principal.


console.log("Una gran demora bloqueante");

for (let index = 0; index < 10000000000; index++) {
}