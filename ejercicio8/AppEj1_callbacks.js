// 1. Version con Callbacks
// Meta: Notar el "Callback Hell" (anidación profunda) necesario para mantener el orden.

import PromptSync from "prompt-sync";
const prompt = PromptSync();

let usuarioDB = "Keyner";
let permisosDB = ["R ", " W"];

// 1. Buscar Usuario
function buscarUsuario(nombre, callback, errorCallback) {
  console.log(`\n1. Buscando usuario "${nombre}"...`);
  setTimeout(() => {
    if (nombre === usuarioDB) {
      callback("Usuario encontrado");
    } else {
      errorCallback("Usuario desconocido");
    }
  }, 1000);
}

// 2. Consultar Permisos
function consultarPermisos(respuesta, callback, errorCallback) {
  console.log("\n2. Consultando permisos...");
  setTimeout(() => {
    if (respuesta === "s") {
      callback(permisosDB);
    } else {
      errorCallback("Permisos no solicitados o denegados");
    }
  }, 2000);
}

// 3. Generar Reporte
function reporteFinal(nombre, permisos, callback) {
  console.log("\n3. Generando reporte...");
  setTimeout(() => {
    let reporte = `\n=== INFORME FINAL ===\nUsuario: ${nombre}\nPermisos: [${permisos}]\nEstado: ACTIVO`;
    callback(reporte);
  }, 1000);
}

// --- EJECUCIÓN (Callback Hell) ---
let user = prompt("Escriba el nombre del usuario: ");

buscarUsuario(
  user,
  (mensajeExito) => {
    console.log(`Log: ${mensajeExito}`);

    // Si encontramos al usuario, preguntamos por permisos
    let perms = prompt("¿Quieres consultar permisos? (s/n): ").toLowerCase();

    consultarPermisos(
      perms,
      (listaPermisos) => {
        console.log(`Log: Permisos obtenidos: ${listaPermisos}`);

        // Si tenemos permisos, generamos reporte
        reporteFinal(user, listaPermisos, (reporte) => {
          console.log(reporte);
        });
      },
      (errorPermisos) => {
        console.error(`Error: ${errorPermisos}`);
      }
    );
  },
  (errorUsuario) => {
    console.error(`Error: ${errorUsuario}`);
  }
);
