// Ejercicio Integrador 2: Centro de Procesamiento de Órdenes - Promesas

const ordenes = [
  { id: 1, cliente: "Ana", monto: 120000 },
  { id: 2, cliente: "Luis", monto: 80000 },
  { id: 3, cliente: "María", monto: 150000 },
];

// Simulamos los procesos con Promesas
function verificar(orden) {
  return new Promise((resolve) => {
    console.log(
      `[${new Date().toLocaleTimeString()}] Verificando orden ${orden.id} de ${
        orden.cliente
      }... (1500ms)`
    );
    setTimeout(() => {
      console.log(
        `[${new Date().toLocaleTimeString()}] Orden ${orden.id} verificada.`
      );
      resolve(orden);
    }, 1500);
  });
}

function procesar(orden) {
  return new Promise((resolve) => {
    console.log(
      `[${new Date().toLocaleTimeString()}] Procesando orden ${
        orden.id
      }... (2000ms)`
    );
    setTimeout(() => {
      console.log(
        `[${new Date().toLocaleTimeString()}] Orden ${orden.id} procesada.`
      );
      resolve(orden);
    }, 2000);
  });
}

function registrar(orden) {
  return new Promise((resolve) => {
    console.log(
      `[${new Date().toLocaleTimeString()}] Registrando orden ${
        orden.id
      }... (1000ms)`
    );
    setTimeout(() => {
      console.log(
        `[${new Date().toLocaleTimeString()}] Orden ${orden.id} registrada.`
      );
      resolve(orden);
    }, 1000);
  });
}

function notificar(orden) {
  return new Promise((resolve) => {
    console.log(
      `[${new Date().toLocaleTimeString()}] Notificando cliente ${
        orden.cliente
      }... (500ms)`
    );
    setTimeout(() => {
      console.log(
        `[${new Date().toLocaleTimeString()}] Cliente ${
          orden.cliente
        } notificado.`
      );
      resolve(orden);
    }, 500);
  });
}

// Ejecución con Promesas (Encadenamiento)
console.log("--- INICIO PROCESO CON PROMESAS ---");
const ordenInicio = ordenes[0];

const inicio = Date.now();

verificar(ordenInicio)
  .then((orden) => procesar(orden))
  .then((orden) => registrar(orden))
  .then((orden) => notificar(orden))
  .then((orden) => {
    const fin = Date.now();
    console.log(`--- PROCESO TERMINADO PARA ORDEN ${orden.id} ---`);
    console.log(`Tiempo total: ${(fin - inicio) / 1000} segundos.`);
    console.log(
      "Observación: La estructura es plana y más legible gracias al encadenamiento .then()."
    );
  })
  .catch((error) => console.error("Error:", error));
