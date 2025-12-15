// Ejercicio Integrador 3: Simulador de Consulta - Async/Await

const usuarios = [101, 102, 103, 104];
const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function consultarUsuario(id) {
  await delay(1200);
  return { id, nombre: `Usuario ${id}` };
}

async function consultarSeguridad(data) {
  await delay(800);
  data.seguridad = "OK";
  return data;
}

async function consultarRoles(data) {
  await delay(2000);
  data.roles = ["admin", "ventas"];
  return data;
}

async function registrarAcceso(data) {
  await delay(600);
  // Simula registro final
  return data;
}

// Flujo secuencial para un solo usuario usando async/await
async function flujoUsuario(id) {
  const inicio = Date.now();

  // Pasos secuenciales, se espera a que termine uno para iniciar el otro
  let data = await consultarUsuario(id);
  data = await consultarSeguridad(data);
  data = await consultarRoles(data);
  data = await registrarAcceso(data);

  const fin = Date.now();
  data.tiempoTotal = `${(fin - inicio) / 1000} segundos`;
  console.log(`> Usuario ${id} finalizado.`);
  return data;
}

async function main() {
  console.log("--- INICIO VERSIÓN ASYNC/AWAIT ---");
  const inicioGlobal = Date.now();

  // Paralelismo entre usuarios:
  // Creamos un array de promesas llamando a la función async
  const promesas = usuarios.map((id) => flujoUsuario(id));

  // Esperamos a que todas se resuelvan
  const resultados = await Promise.all(promesas);

  const finGlobal = Date.now();

  console.log("\n--- REPORTE FINAL ---");
  console.log(resultados);
  console.log(
    `\nTiempo total del grupo: ${(finGlobal - inicioGlobal) / 1000}s`
  );
  console.log(
    "Observación: Async/await hace que el código secuencial (dentro de flujoUsuario) se lea como síncrono,"
  );
  console.log("mientras mantenemos el paralelismo global con Promise.all().");
}

main();
