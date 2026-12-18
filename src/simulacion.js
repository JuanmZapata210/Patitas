const Recepcion = require("./dominio/Recepcion");
const RegistroClinico = require("./dominio/RegistroClinico");
const Editor = require("./dominio/Editor");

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
    { hora: "08:00", mascota: "Toby", tipo: "General", motivo: "Control de vacunas", costo: 85000 },
    { hora: "08:05", mascota: "Max", tipo: "General", motivo: "Revisión de piel", costo: 60000 },
    { hora: "08:10", mascota: "Luna", tipo: "Urgencia", motivo: "Intoxicación", costo: 180000 },
    { hora: "08:20", mascota: "Simón", tipo: "General", motivo: "Corte de uñas", costo: 30000 },
    { hora: "08:25", mascota: "Kira", tipo: "Urgencia", motivo: "Herida en pata", costo: 140000 },
    { hora: "08:40", mascota: "Nala", tipo: "General", motivo: "Desparasitación", costo: 45000 },
    { hora: "09:00", mascota: "Rocky", tipo: "Urgencia", motivo: "Dificultad para respirar", costo: 200000 },
];

const DURACION_ATENCION = 20;
const recepcion = new Recepcion();
const registro = new RegistroClinico();
const editor = new Editor(registro);
const resultados = [];

// Función auxiliar segura para llamar al siguiente
function llamarConSeguridad(rec) {
    const siguiente = rec.llamarSiguiente();
    if (!siguiente) {
        console.log("⚠️  Aviso: No hay mascotas esperando en la sala.");
        return null;
    }
    return siguiente;
}

console.log("=== INICIO DE LA JORNADA - PATITAS v0.2 ===");
// Validación de seguridad con la sala vacía antes de abrir
llamarConSeguridad(recepcion);

let indiceLlegada = 0;
let consultorioLibreEn = aMinutos("08:00");
let minutoActual = aMinutos("08:00");

while (indiceLlegada < llegadasSabado.length || recepcion.hayEnEspera()) {
    // 1. Registrar llegadas en el minuto actual
    while (
        indiceLlegada < llegadasSabado.length &&
        aMinutos(llegadasSabado[indiceLlegada].hora) <= minutoActual
    ) {
        recepcion.registrarLlegada(llegadasSabado[indiceLlegada]);
        indiceLlegada++;
    }

    // 2. Atender si el consultorio está libre
    if (minutoActual >= consultorioLibreEn && recepcion.hayEnEspera()) {
        const atendido = llamarConSeguridad(recepcion);
        if (atendido) {
            const espera = minutoActual - aMinutos(atendido.hora);
            const horaAtencion = aHoraStr(minutoActual);

            resultados.push({
                Mascota: atendido.mascota,
                Tipo: atendido.tipo,
                Llegada: atendido.hora,
                Atención: horaAtencion,
                "Espera (min)": espera,
            });

            const registroAtencion = {
                fecha: `Sábado ${horaAtencion}`,
                motivo: atendido.motivo,
                veterinario: atendido.tipo === "Urgencia" ? "Dra. Ríos" : "Dr. Gómez",
                costo: atendido.costo,
            };

            // Simular error de la recepcionista al registrar a Luna (la registra en Toby)
            if (atendido.mascota === "Luna") {
                console.log("\n❌ Error detectado: La recepcionista registró la atención de Luna en el historial de Toby.");
                editor.agregar("Toby", registroAtencion);

                console.log("↩️  Corrigiendo error con editor.deshacer()...");
                editor.deshacer();

                console.log("✅ Registrando la atención correctamente en el historial de Luna.\n");
                editor.agregar("Luna", registroAtencion);
            } else {
                editor.agregar(atendido.mascota, registroAtencion);
            }

            consultorioLibreEn = minutoActual + DURACION_ATENCION;
        }
    }

    minutoActual++;
}

// Validación de seguridad al cierre (sala vacía)
console.log("=== CIERRE DE JORNADA ===");
llamarConSeguridad(recepcion);

// 1. Reporte de atención
console.log("\n=== REPORTE DE ATENCIÓN DE LA MAÑANA ===");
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

// 2. Historiales actualizados
console.log("\n=== HISTORIALES CLÍNICOS ACTUALIZADOS ===");
for (const mascota of registro.obtenerMascotas()) {
    const hist = registro.obtenerHistorial(mascota);
    console.log(`\n🐾 ${mascota} (${hist.obtenerTamanio()} atención/es):`);
    hist.recorrer((a) => {
        console.log(`   - [${a.fecha}] ${a.motivo} | ${a.veterinario} | $${a.costo.toLocaleString("es-CO")}`);
    });
}