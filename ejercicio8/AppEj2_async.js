// Ejercicio Integrador 2: Centro de Procesamiento de Órdenes - Async/Await

const ordenes = [
  { id: 1, cliente: "Ana", monto: 120000 },
  { id: 2, cliente: "Luis", monto: 80000 },
  { id: 3, cliente: "María", monto: 150000 },
];

// Reutilizamos la lógica basada en promesas pero para uso con await
const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function verificar(orden) {
  console.log(
    `[${new Date().toLocaleTimeString()}] Verificando orden ${orden.id} (${
      orden.cliente
    })...`
  );
  await delay(1500);
  return orden;
}

async function procesar(orden) {
  console.log(
    `[${new Date().toLocaleTimeString()}] Procesando orden ${orden.id}...`
  );
  await delay(2000);
  return orden;
}

async function registrar(orden) {
  console.log(
    `[${new Date().toLocaleTimeString()}] Registrando orden ${orden.id}...`
  );
  await delay(1000);
  return orden;
}

async function notificar(orden) {
  console.log(
    `[${new Date().toLocaleTimeString()}] Notificando a ${orden.cliente}...`
  );
  await delay(500);
  return orden;
}

// Función helper que ejecuta el flujo completo de UNA orden
async function gestionarOrden(orden) {
  await verificar(orden);
  await procesar(orden);
  await registrar(orden);
  await notificar(orden);
  console.log(`> Orden ${orden.id} terminada.`);
  return orden;
}

async function ejecutarSerie() {
  console.log("\n--- INICIO EJECUCIÓN EN SERIE (Async/Await) ---");
  const inicio = Date.now();

  for (const orden of ordenes) {
    await gestionarOrden(orden);
  }

  const fin = Date.now();
  console.log(`--- FIN SERIE. Tiempo total: ${(fin - inicio) / 1000}s ---`);
}

async function ejecutarParalelo() {
  console.log("\n--- INICIO EJECUCIÓN EN PARALELO (Async/Await) ---");
  const inicio = Date.now();

  // Disparamos todas las promesas al mismo tiempo con map
  const promesas = ordenes.map((orden) => gestionarOrden(orden));

  // Esperamos que todas terminen
  await Promise.all(promesas);

  const fin = Date.now();
  console.log(`--- FIN PARALELO. Tiempo total: ${(fin - inicio) / 1000}s ---`);
}

// Ejecución principal
async function main() {
  await ejecutarSerie();
  console.log("\nEspacio para diferenciar logs...\n");
  await ejecutarParalelo();

  console.log("\nCONCLUSIÓN:");
  console.log(
    "- Serie: La suma de los tiempos individuales de todas las órdenes."
  );
  console.log(
    "- Paralelo: Aproximadamente el tiempo de la orden más lenta (porque corren simultáneamente)."
  );
}

main();
