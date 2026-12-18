const Recepcion = require("./Recepcion");

function aMinutos(horaStr) {
  const [horas, minutos] = horaStr.split(":").map(Number);
  return horas * 60 + minutos;
}

function aHoraStr(totalMinutos) {
  const horas = Math.floor(totalMinutos / 60);
  const minutos = totalMinutos % 60;
  return `${String(horas).padStart(2, "0")}:${String(minutos).padStart(2, "0")}`;
}

const llegadasSabado = [
  { hora: "08:00", mascota: "Toby", tipo: "General", motivo: "Control de vacunas" },
  { hora: "08:05", mascota: "Max", tipo: "General", motivo: "Revisión de piel" },
  { hora: "08:10", mascota: "Luna", tipo: "Urgencia", motivo: "Intoxicación" },
  { hora: "08:20", mascota: "Simón", tipo: "General", motivo: "Corte de uñas" },
  { hora: "08:25", mascota: "Kira", tipo: "Urgencia", motivo: "Herida en pata" },
  { hora: "08:40", mascota: "Nala", tipo: "General", motivo: "Desparasitación" },
  { hora: "09:00", mascota: "Rocky", tipo: "Urgencia", motivo: "Dificultad para respirar" },
];

const DURACION_ATENCION = 20;
const recepcion = new Recepcion();
const resultados = [];

let indiceLlegada = 0;
let consultorioLibreEn = aMinutos("08:00");
let minutoActual = aMinutos("08:00");

while (indiceLlegada < llegadasSabado.length || recepcion.hayEnEspera()) {
  // 1. Registrar todas las mascotas que llegan en este minuto
  while (
    indiceLlegada < llegadasSabado.length &&
    aMinutos(llegadasSabado[indiceLlegada].hora) <= minutoActual
  ) {
    recepcion.registrarLlegada(llegadasSabado[indiceLlegada]);
    indiceLlegada++;
  }

  // 2. Si el consultorio está libre y hay alguien esperando, atender al siguiente
  if (minutoActual >= consultorioLibreEn && recepcion.hayEnEspera()) {
    const atendido = recepcion.llamarSiguiente();
    const espera = minutoActual - aMinutos(atendido.hora);

    resultados.push({
      Mascota: atendido.mascota,
      Tipo: atendido.tipo,
      Llegada: atendido.hora,
      Atención: aHoraStr(minutoActual),
      "Espera (min)": espera,
    });

    consultorioLibreEn = minutoActual + DURACION_ATENCION;
  }

  minutoActual++;
}

// Mostrar reporte y promedios
console.log("=== SIMULACIÓN DE LA MAÑANA DEL SÁBADO (PATITAS) ===");
console.table(resultados);

let sumaUrg = 0, cantUrg = 0;
let sumaGen = 0, cantGen = 0;

for (const r of resultados) {
  if (r.Tipo === "Urgencia") {
    sumaUrg += r["Espera (min)"];
    cantUrg++;
  } else {
    sumaGen += r["Espera (min)"];
    cantGen++;
  }
}

console.log(`Promedio espera Urgencias : ${(sumaUrg / cantUrg).toFixed(2)} min`);
console.log(`Promedio espera Generales : ${(sumaGen / cantGen).toFixed(2)} min`);