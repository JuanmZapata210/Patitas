// demo.js
const RegistroClinico = require("./src/dominio/RegistroClinico");
const Recepcion = require("./src/dominio/Recepcion");
const Editor = require("./src/dominio/Editor");
const {
  catalogo,
  contarServicios,
  listarCatalogo,
  profundidad,
  buscarServicio,
  rutaDeServicio,
  precioPaquete,
} = require("./src/dominio/catalogo");

function aMinutos(horaStr) {
  const [horas, minutos] = horaStr.split(":").map(Number);
  return horas * 60 + minutos;
}

function aHoraStr(totalMinutos) {
  const horas = Math.floor(totalMinutos / 60);
  const minutos = totalMinutos % 60;
  return `${String(horas).padStart(2, "0")}:${String(minutos).padStart(2, "0")}`;
}

console.log("==============================================================");
console.log("            DEMOSTRACIÓN OFICIAL - PATITAS v1.0               ");
console.log("==============================================================\n");

// ==============================================================
// SECCIÓN 1: CATÁLOGO DE SERVICIOS CON SU JERARQUÍA
// ==============================================================
console.log("--- 1. CATÁLOGO DE SERVICIOS (RECURSIÓN) ---");
listarCatalogo(catalogo);
console.log(`\nTotal de servicios: ${contarServicios(catalogo)} | Profundidad: ${profundidad(catalogo)} niveles\n`);

// ==============================================================
// SECCIÓN 2: SIMULACIÓN DE LA MAÑANA CON URGENCIAS
// ==============================================================
console.log("--- 2. SIMULACIÓN DE LA MAÑANA DEL SÁBADO (COLAS FIFO) ---");
const llegadasSabado = [
  { hora: "08:00", mascota: "Toby", tipo: "General", motivo: "Control de vacunas", costo: 85000 },
  { hora: "08:05", mascota: "Max", tipo: "General", motivo: "Revisión de piel", costo: 60000 },
  { hora: "08:10", mascota: "Luna", tipo: "Urgencia", motivo: "Intoxicación", costo: 180000 },
  { hora: "08:20", mascota: "Simón", tipo: "General", motivo: "Corte de uñas", costo: 30000 },
  { hora: "08:25", mascota: "Kira", tipo: "Urgencia", motivo: "Herida en pata", costo: 140000 },
  { hora: "08:40", mascota: "Nala", tipo: "General", motivo: "Desparasitación", costo: 45000 },
  { hora: "09:00", mascota: "Rocky", tipo: "Urgencia", motivo: "Dificultad para respirar", costo: 200000 },
];

const recepcion = new Recepcion();
const registro = new RegistroClinico();
const editor = new Editor(registro);
const resultados = [];

let idx = 0;
let libreEn = aMinutos("08:00");
let minActual = aMinutos("08:00");

while (idx < llegadasSabado.length || recepcion.hayEnEspera()) {
  while (idx < llegadasSabado.length && aMinutos(llegadasSabado[idx].hora) <= minActual) {
    recepcion.registrarLlegada(llegadasSabado[idx]);
    idx++;
  }

  if (minActual >= libreEn && recepcion.hayEnEspera()) {
    const atendido = recepcion.llamarSiguiente();
    const horaAtencion = aHoraStr(minActual);
    resultados.push({
      Mascota: atendido.mascota,
      Tipo: atendido.tipo,
      Llegada: atendido.hora,
      Atención: horaAtencion,
      "Espera (min)": minActual - aMinutos(atendido.hora),
    });

    editor.agregar(atendido.mascota, {
      fecha: `Sábado ${horaAtencion}`,
      motivo: atendido.motivo,
      veterinario: atendido.tipo === "Urgencia" ? "Dra. Ríos" : "Dr. Gómez",
      costo: atendido.costo,
    });

    libreEn = minActual + 20;
  }
  minActual++;
}

console.table(resultados);
console.log();

// ==============================================================
// SECCIÓN 3: CORRECCIÓN CON DESHACER Y REHACER
// ==============================================================
console.log("--- 3. CORRECCIÓN DE ERRORES (PILAS LIFO - EDITOR) ---");
const atencionEquivocada = {
  fecha: "Sábado 10:30",
  motivo: "Limpieza dental (registro erróneo)",
  veterinario: "Dra. Ríos",
  costo: 150000,
};

console.log("1) Recepcionista registra por error una atención extra en Toby.");
editor.agregar("Toby", atencionEquivocada);
console.log("   Atenciones de Toby tras error:", registro.obtenerHistorial("Toby").obtenerTamanio());

console.log("2) Se ejecuta editor.deshacer() para revertir el error.");
editor.deshacer();
console.log("   Atenciones de Toby tras deshacer:", registro.obtenerHistorial("Toby").obtenerTamanio());

console.log("3) Se prueba editor.rehacer() y luego editor.deshacer() nuevamente.");
editor.rehacer();
console.log("   Atenciones de Toby tras rehacer:", registro.obtenerHistorial("Toby").obtenerTamanio());
editor.deshacer();
console.log("   Atenciones de Toby finales:", registro.obtenerHistorial("Toby").obtenerTamanio(), "\n");

// ==============================================================
// SECCIÓN 4: HISTORIALES FINALES
// ==============================================================
console.log("--- 4. HISTORIALES CLÍNICOS FINALES (LISTAS ENLAZADAS) ---");
for (const mascota of registro.obtenerMascotas()) {
  const hist = registro.obtenerHistorial(mascota);
  console.log(`🐾 ${mascota} (${hist.obtenerTamanio()} atención/es):`);
  hist.recorrer((a) => {
    console.log(`   - [${a.fecha}] ${a.motivo} | ${a.veterinario} | $${a.costo.toLocaleString("es-CO")}`);
  });
}
console.log();

// ==============================================================
// SECCIÓN 5: BÚSQUEDA DE SERVICIO, RUTA Y PAQUETE
// ==============================================================
console.log("--- 5. FACTURACIÓN: BÚSQUEDA, RUTA Y PAQUETE ---");
const servicio = buscarServicio(catalogo, "Gata");
const ruta = rutaDeServicio(catalogo, "Gata");
const cirugias = catalogo.subcategorias[1];

console.log("Servicio buscado ('Gata') :", servicio);
console.log("Ruta completa             :", ruta ? ruta.join(" › ") : "No encontrado");
console.log("Paquete 'Cirugías' (-10%) : $", precioPaquete(cirugias).toLocaleString("es-CO"));
console.log("\n==============================================================");