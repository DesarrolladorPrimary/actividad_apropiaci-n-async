// Ejercicio Integrador 2: Centro de Procesamiento de Órdenes - Callbacks

const ordenes = [
  { id: 1, cliente: "Ana", monto: 120000 },
  { id: 2, cliente: "Luis", monto: 80000 },
  { id: 3, cliente: "María", monto: 150000 },
];

// Simulamos los procesos con callbacks
function verificar(orden, callback) {
  console.log(
    `[${new Date().toLocaleTimeString()}] Verificando orden ${orden.id} de ${
      orden.cliente
    }... (1500ms)`
  );
  setTimeout(() => {
    console.log(
      `[${new Date().toLocaleTimeString()}] Orden ${orden.id} verificada.`
    );
    callback(null, orden);
  }, 1500);
}

function procesar(orden, callback) {
  console.log(
    `[${new Date().toLocaleTimeString()}] Procesando orden ${
      orden.id
    }... (2000ms)`
  );
  setTimeout(() => {
    console.log(
      `[${new Date().toLocaleTimeString()}] Orden ${orden.id} procesada.`
    );
    callback(null, orden);
  }, 2000);
}

function registrar(orden, callback) {
  console.log(
    `[${new Date().toLocaleTimeString()}] Registrando orden ${
      orden.id
    }... (1000ms)`
  );
  setTimeout(() => {
    console.log(
      `[${new Date().toLocaleTimeString()}] Orden ${orden.id} registrada.`
    );
    callback(null, orden);
  }, 1000);
}

function notificar(orden, callback) {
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
    callback(null, orden);
  }, 500);
}

// Ejecución para UNA sola orden (Callback Hell)
console.log("--- INICIO PROCESO CON CALLBACKS ---");
const ordenInicio = ordenes[0];

// Callback Hell: Anidamiento profundo
verificar(ordenInicio, (err, ordenVerificada) => {
  if (err) return console.error(err);

  procesar(ordenVerificada, (err, ordenProcesada) => {
    if (err) return console.error(err);

    registrar(ordenProcesada, (err, ordenRegistrada) => {
      if (err) return console.error(err);

      notificar(ordenRegistrada, (err, ordenFinalizada) => {
        if (err) return console.error(err);

        console.log(
          `--- PROCESO TERMINADO PARA ORDEN ${ordenFinalizada.id} ---`
        );
        console.log(
          "Observación: El código se desplaza a la derecha (Callback Hell), dificultando la lectura."
        );
      });
    });
  });
});
