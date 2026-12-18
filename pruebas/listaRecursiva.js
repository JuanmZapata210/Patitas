const ListaEnlazada = require("../src/ListaEnlazada");
const RegistroClinico = require("../src/dominio/RegistroClinico");

const registro = new RegistroClinico();

// Datos de Lola, Toby y Mía
registro.registrarAtencion("Lola", { fecha: "02/02", motivo: "Vacunación anual", veterinario: "Dra. Ríos", costo: 85000 });
registro.registrarAtencion("Lola", { fecha: "15/03", motivo: "Control de peso", veterinario: "Dr. Gómez", costo: 40000 });
registro.registrarAtencion("Lola", { fecha: "20/05", motivo: "Limpieza dental", veterinario: "Dra. Ríos", costo: 150000 });

registro.registrarAtencion("Toby", { fecha: "10/01", motivo: "Consulta por cojera", veterinario: "Dr. Gómez", costo: 60000 });
registro.registrarAtencion("Toby", { fecha: "12/01", motivo: "Radiografía de pata", veterinario: "Dr. Gómez", costo: 120000 });
registro.registrarAtencion("Toby", { fecha: "05/04", motivo: "Vacunación anual", veterinario: "Dra. Ríos", costo: 85000 });

registro.registrarAtencion("Mía", { fecha: "18/02", motivo: "Esterilización", veterinario: "Dra. Ríos", costo: 280000 });
registro.registrarAtencion("Mía", { fecha: "25/02", motivo: "Control posquirúrgico", veterinario: "Dra. Ríos", costo: 0 });

console.log("=== VERIFICACIÓN: ITERATIVO VS RECURSIVO ===");

for (const mascota of registro.obtenerMascotas()) {
    const hist = registro.obtenerHistorial(mascota);

    // Costo iterativo para comparar
    let costoIterativo = 0;
    hist.recorrer((a) => (costoIterativo += a.costo));

    const tamIter = hist.obtenerTamanio();
    const tamRec = hist.tamanioRecursivo();
    const costoRec = hist.costoTotalRecursivo();
    const vacIter = hist.buscar((a) => a.motivo.toLowerCase().includes("vacunación"));
    const vacRec = hist.buscarRecursivo((a) => a.motivo.toLowerCase().includes("vacunación"));

    console.log(`\n🐾 ${mascota}:`);
    console.log(`   Tamaño -> Iter: ${tamIter} | Rec: ${tamRec} | ¿Iguales?: ${tamIter === tamRec}`);
    console.log(`   Costo  -> Iter: $${costoIterativo} | Rec: $${costoRec} | ¿Iguales?: ${costoIterativo === costoRec}`);
    console.log(`   Buscar -> ¿Iguales?: ${vacIter === vacRec}`);
    console.log("   Historial al revés (más reciente a más antigua):");
    hist.imprimirAlReves();
}

// Prueba de desbordamiento con 100.000 atenciones
console.log("\n=== PRUEBA DE DESBORDAMIENTO (100.000 ATENCIONES) ===");
const listaGigante = new ListaEnlazada();
for (let i = 1; i <= 100000; i++) {
    listaGigante.agregarAlFinal({ fecha: "01/01", motivo: `Atención #${i}`, veterinario: "Dr. Gómez", costo: 10000 });
}

console.log("Tamaño iterativo (O(1)):", listaGigante.obtenerTamanio());
try {
    console.log("Tamaño recursivo:", listaGigante.tamanioRecursivo());
} catch (error) {
    console.log("❌ Error capturado al ejecutar tamanioRecursivo():");
    console.log(`   ${error.name}: ${error.message}`);
}