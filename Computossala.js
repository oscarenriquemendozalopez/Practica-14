const readline = require("readline");

const cs = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

const matriz = [
  [1, 0, 1, 0],
  [0, 1, 1, 0],
  [1, 1, 0, 1]
];

function mostrarMenu() {
  console.log("\n=== Menú principal ===");
  console.log("1. Mostrar matriz y resumen");
  console.log("2. Actualizar ocupación");
  console.log("3. Salir");

  cs.question("Selecciona una opción: ", (opcion) => {
    switch (opcion.trim()) {
      case "1":
        mostrarMatrizYResumen();
        mostrarMenu();
        break;

      case "2":
        actualizarOcupacion();
        break;

      case "3":
        console.log("Programa finalizado.");
        cs.close();
        break;

      default:
        console.log("Error: el número de sala debe estar entre 1 y 3.");
        mostrarMenu();
    }
  });
}

function mostrarMatrizYResumen() {
  let totalGeneral = 0;

  console.log("\n--- Ocupación de las salas ---");

  for (let sala = 0; sala < matriz.length; sala++) {
    let subtotalSala = 0;
    console.log(`\nSala ${sala + 1}:`);

    for (let franja = 0; franja < matriz[sala].length; franja++) {
      const estado = matriz[sala][franja] === 1
        ? "==Ocupada=="
        : "--Disponible--";

      console.log(`  Franja ${franja + 1}: ${estado}`);
      subtotalSala += matriz[sala][franja];
    }

    console.log(`  Total de franjas ocupadas: ${subtotalSala}`);
    totalGeneral += subtotalSala;
  }

  console.log(`\nTotal general de franjas ocupadas: ${totalGeneral}`);
}

function actualizarOcupacion() {
  cs.question("Número de sala (1 a 3): ", (salaTexto) => {
    const sala = Number(salaTexto);

    if (!Number.isInteger(sala) || sala < 1 || sala > 3) {
      console.log("Error: la sala debe ser un número 1 y 3.");
      mostrarMenu();
      return;
    }

    cs.question("Número de franja horaria (1 a 4): ", (franjaTexto) => {
      const franja = Number(franjaTexto);

      if (!Number.isInteger(franja) || franja < 1 || franja > 4) {
        console.log("Error: la franja debe ser un número entero entre 1 y 4.");
        mostrarMenu();
        return;
      }

      cs.question("Nuevo estado (1 = ocupada, 0 = disponible): ", (estadoTexto) => {
        const estado = estadoTexto.trim();

        if (estado !== "1" && estado !== "0") {
          console.log("Error: el nuevo estado debe ser exactamente 1 o 0.");
          mostrarMenu();
          return;
        }

        matriz[sala - 1][franja - 1] = Number(estado);
        console.log("Ocupación actualizada correctamente.");
        mostrarMenu();
      });
    });
  });
}

mostrarMenu();