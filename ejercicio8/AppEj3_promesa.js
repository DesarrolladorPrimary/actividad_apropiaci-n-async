// Ejercicio Integrador 3: Simulador de Consulta - Promesas

const usuarios = [101, 102, 103, 104];

// Simulaciones con Promesas
const consultarUsuario = (id) =>
  new Promise((resolve) => {
    setTimeout(() => resolve({ id, nombre: `Usuario ${id}` }), 1200);
  });

const consultarSeguridad = (data) =>
  new Promise((resolve) => {
    setTimeout(() => {
      data.seguridad = "OK";
      resolve(data);
    }, 800);
  });

const consultarRoles = (data) =>
  new Promise((resolve) => {
    setTimeout(() => {
      data.roles = ["admin", "ventas"];
      resolve(data);
    }, 2000);
  });

const registrarAcceso = (data) =>
  new Promise((resolve) => {
    setTimeout(() => {
      resolve(data); // Ya terminamos
    }, 600);
  });

// Función que coordina el flujo secuencial de UN usuario
function procesarUsuario(id) {
  const inicioUsuario = Date.now();

  // Encadenamiento secuencial
  return consultarUsuario(id)
    .then((data) => consultarSeguridad(data))
    .then((data) => consultarRoles(data))
    .then((data) => registrarAcceso(data))
    .then((data) => {
      const finUsuario = Date.now();
      data.tiempoTotal = `${(finUsuario - inicioUsuario) / 1000} segundos`;
      console.log(`> Usuario ${id} completado en ${data.tiempoTotal}`);
      return data;
    });
}

console.log("--- INICIO VERSIÓN PROMESAS (Paralelo por usuario) ---");
const inicioGlobal = Date.now();

// Ejecutamos todos los flujos de usuario simultáneamente
const promesasUsuarios = usuarios.map((id) => procesarUsuario(id));

Promise.all(promesasUsuarios)
  .then((resultados) => {
    const finGlobal = Date.now();
    console.log("\n--- RESULTADOS FINALES ---");
    console.log(resultados);
    console.log(
      `\nTiempo total del grupo: ${(finGlobal - inicioGlobal) / 1000}s`
    );
    console.log(
      "Observación: Aunque cada usuario es secuencial internamente, todos se procesan a la vez."
    );
  })
  .catch((err) => console.error(err));
