// 6. Manejo de errores con Promesas
// Ejercicio:
// Crear una promesa que simule un proceso que puede fallar 50% de las veces usando resolve
// y reject.
// Meta: entender .catch() y la importancia del manejo de errores.



const procesoDatos = () => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            console.log("Proceso de datos...");
            
            let a = Math.random()
            console.log(a);
            
            
            if (a > 0.5) {
                resolve("Datos entregados")
            }
            else {
                reject("Datos no entregados")
            }
            
        }, 5000);
    })
}


procesoDatos()
    .then((mensaje) => {
        console.log(`Exito: ${mensaje}`);
    })
    .catch((mensaje) => {
        console.log(`Fallido: ${mensaje}`);
        
    })