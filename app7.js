// 7. Uso de Async/Await Ejercicio:
// Crear una función async que espere una promesa de 2 segundos y luego muestre el resultado.
// Meta: comprender cómo await pausa la ejecución sin bloquear el hilo.


function promesa() {
    return new Promise((resolve) => {
        setTimeout(() => {
            console.log("Promesa entregada");
        }, 2000);
    })
}


async function entrega() {
    console.log("Esperando promesa...");
    const datos = await promesa();
    console.log(datos);
} 

entrega();