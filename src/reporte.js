const RegistroClinico = require("./RegistroClinico");

const registro = new RegistroClinico();

// Cargar datos digitalizados
// Lola (gata)
registro.registrarAtencion("Lola (gata)", {
  fecha: "02/02",
  motivo: "Vacunación anual",
  veterinario: "Dra. Ríos",
  costo: 85000,
});
registro.registrarAtencion("Lola (gata)", {
  fecha: "15/03",
  motivo: "Control de peso",
  veterinario: "Dr. Gómez",
  costo: 40000,
});
registro.registrarAtencion("Lola (gata)", {
  fecha: "20/05",
  motivo: "Limpieza dental",
  veterinario: "Dra. Ríos",
  costo: 150000,
});

// Toby (perro)
registro.registrarAtencion("Toby (perro)", {
  fecha: "10/01",
  motivo: "Consulta por cojera",
  veterinario: "Dr. Gómez",
  costo: 60000,
});
registro.registrarAtencion("Toby (perro)", {
  fecha: "12/01",
  motivo: "Radiografía de pata",
  veterinario: "Dr. Gómez",
  costo: 120000,
});
registro.registrarAtencion("Toby (perro)", {
  fecha: "05/04",
  motivo: "Vacunación anual",
  veterinario: "Dra. Ríos",
  costo: 85000,
});

// Mía (gata)
registro.registrarAtencion("Mía (gata)", {
  fecha: "18/02",
  motivo: "Esterilización",
  veterinario: "Dra. Ríos",
  costo: 280000,
});
registro.registrarAtencion("Mía (gata)", {
  fecha: "25/02",
  motivo: "Control posquirúrgico",
  veterinario: "Dra. Ríos",
  costo: 0,
});

// Generar reporte por consola
console.log("==============================================================");
console.log("         REPORTE DE HISTORIALES - PATITAS v0.1                ");
console.log("==============================================================\n");

for (const mascota of registro.obtenerMascotas()) {
  const historial = registro.obtenerHistorial(mascota);
  let costoTotal = 0;

  console.log(`🐾 PACIENTE: ${mascota}`);
  console.log(`   Número de atenciones: ${historial.obtenerTamanio()}`);
  console.log("   Historial:");

  historial.recorrer((atencion) => {
    costoTotal += atencion.costo;
    console.log(
      `     - [${atencion.fecha}] ${atencion.motivo} | ${atencion.veterinario} | $${atencion.costo.toLocaleString("es-CO")}`
    );
  });

  const vacuna = historial.buscar((a) =>
    a.motivo.toLowerCase().includes("vacunación")
  );
  const textoVacuna = vacuna
    ? `${vacuna.fecha} (${vacuna.motivo} - ${vacuna.veterinario})`
    : "sin registro";

  console.log(`   Última vacunación   : ${textoVacuna}`);
  console.log(`   Costo total         : $${costoTotal.toLocaleString("es-CO")}`);
  console.log("--------------------------------------------------------------");
}