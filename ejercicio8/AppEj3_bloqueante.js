// Ejercicio Integrador 3: Simulador de Consulta - Versión Bloqueante

const usuarios = [101, 102, 103, 104];

// Función para simular bloqueo del hilo principal (CPU intensive)
function esperarBloqueante(ms) {
  const start = Date.now();
  while (Date.now() - start < ms) {
    // No hace nada, solo consume CPU y bloquea
  }
}

function consultarUsuario(id) {
  console.log(`[Bloqueante] Consultando usuario ${id}...`);
  esperarBloqueante(1200);
}

function consultarSeguridad(id) {
  console.log(`[Bloqueante] Verificando seguridad ${id}...`);
  esperarBloqueante(800);
}

function consultarRoles(id) {
  console.log(`[Bloqueante] Obteniendo roles ${id}...`);
  esperarBloqueante(2000);
}

function registrarAcceso(id) {
  console.log(`[Bloqueante] Registrando acceso ${id}...`);
  esperarBloqueante(600);
}

console.log("--- INICIO VERSIÓN BLOQUEANTE ---");
const inicio = Date.now();

usuarios.forEach((id) => {
  console.log(`\nProcesando usuario ${id}...`);
  consultarUsuario(id);
  consultarSeguridad(id);
  consultarRoles(id);
  registrarAcceso(id);
  console.log(`Usuario ${id} terminado.`);
});

const fin = Date.now();
console.log(
  `\n--- FIN BLOQUEANTE. Tiempo total: ${(fin - inicio) / 1000}s ---`
);
console.log(
  "Observación: Durante la ejecución, no se puede hacer nada más. El event loop está detenido."
);
