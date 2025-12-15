// Ejercicio integrador 1:

import PromptSync from "prompt-sync";

// Simular un proceso de “consulta de usuario”, que requiere:
// 1. “Buscar usuario” (promesa de 1 segundo)
// 2. “Consultar permisos” (promesa de 2 segundos)
// 3. “Generar reporte final” (promesa de 1 segundo) Realizarlo en tres versiones:
// • Con callbacks
// • Con promesas
// • Con async/await
// Meta: identificar ventajas y desventajas reales de cada técnica.





//2.Promesas

const prompt = PromptSync();

let usuario = "Keyner";
let user = prompt("Escriba el nombre del usuario: ");

function buscarUsuario() {
  return new Promise((resolve, reject) => {
    console.log("Buscando usuario...");
    setTimeout(() => {
      if (user == usuario) {
        resolve("Usuario encontrado");
      } else {
        reject("Usuario desconocido");
      }
    }, 1000);
  });
}

buscarUsuario()
  .then((mensaje) => {
    console.log(`Log: ${mensaje}`);
  })
  .catch((mensaje) => {
    console.log(`Log: ${mensaje}`);
  });


let permisos = ["R ", " W"]

let perms = prompt("Quieres consultar permisos? (s/n): ").toLowerCase();

function consultarPermisos() {
    return new Promise((resolve, reject) => {
        console.log("Consultando permisos...");
        setTimeout(() => {
            if (perms == "s") {
                    resolve(`Permiso de usuario: ${permisos}`);
                }
                
            else {
                reject("Permisos no solicitados")
            }
        }, 2000);
        
    })
}


consultarPermisos()
  .then((mensaje) => {
    console.log(`${mensaje}`);
  })
  .catch((mensaje) => {
    console.log(`${mensaje}`);
  });



function reporteFinal() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve(`\nInforme: El usuario: ${usuario} tiene los permisos de ( ${permisos} ) sobre el sistema`)
        }, 1000);
    })
}

reporteFinal()
    .then((mensaje)=> {
        console.log(mensaje);
        
    })