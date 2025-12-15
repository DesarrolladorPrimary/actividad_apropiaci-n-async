// 3. Version con Async/Await
// Meta: Ver cómo el código se lee de forma secuencial y limpia.

import PromptSync from "prompt-sync";
const prompt = PromptSync();

let usuarioDB = "Keyner";
let permisosDB = ["R ", " W"];

// Las funciones retornan PROMESAS (igual que en tu ejercicio original)
function buscarUsuario(nombre) {
  console.log(`\n1. Buscando usuario "${nombre}"...`);
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (nombre === usuarioDB) resolve("Usuario encontrado");
      else reject("Usuario desconocido");
    }, 1000);
  });
}

function consultarPermisos(respuesta) {
  console.log("2. Consultando permisos...");
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (respuesta === "s") resolve(permisosDB);
      else reject("Permisos no solicitados");
    }, 2000);
  });
}

function reporteFinal(nombre, permisos) {
  console.log("3. Generando reporte...");
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(
        `\n=== INFORME FINAL (Async/Await) ===\nUsuario: ${nombre}\nPermisos: [${permisos}]\nEstado: ACTIVO`
      );
    }, 1000);
  });
}

// --- EJECUCIÓN (Async/Await) ---
async function ejecutarProceso() {
  try {
    let user = prompt("Escriba el nombre del usuario: ");

    // Paso 1: Esperamos a que se, busque el usuario
    let msgUsuario = await buscarUsuario(user);
    console.log(`Log: ${msgUsuario}`);

    // Paso 2: Si no falló lo anterior, preguntamos
    let perms = prompt("¿Quieres consultar permisos? (s/n): ").toLowerCase();

    // Paso 3: Esperamos los permisos
    let listaPermisos = await consultarPermisos(perms);
    console.log(`Log: Permisos obtenidos: ${listaPermisos}`);

    // Paso 4: Esperamos el reporte
    let reporte = await reporteFinal(user, listaPermisos);
    console.log(reporte);
  } catch (error) {
    // Cualquier error en CUALQUIERA de los pasos cae aquí
    console.error(`\n❌ Proceso detenido: ${error}`);
  }
}

ejecutarProceso();
