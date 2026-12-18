const RegistroClinico = require("../src/dominio/RegistroClinico");
const Editor = require("../src/dominio/Editor");

const registro = new RegistroClinico();
const editor = new Editor(registro);
const MASCOTA = "Lola";

const A = { fecha: "01/06", motivo: "Atención A", costo: 50000 };
const B = { fecha: "02/06", motivo: "Atención B", costo: 60000 };
const C = { fecha: "03/06", motivo: "Atención C", costo: 70000 };

function mostrarEstado(paso) {
    const hist = registro.obtenerHistorial(MASCOTA);
    const motivos = hist ? hist.aArreglo().map((x) => x.motivo) : [];
    const deshacer = editor.pilaDeshacer.aArreglo().map((a) => `${a.tipo}(${a.atencion.motivo})`);
    const rehacer = editor.pilaRehacer.aArreglo().map((a) => `${a.tipo}(${a.atencion.motivo})`);

    console.log(`\n--- ${paso} ---`);
    console.log("Historial     :", motivos);
    console.log("Pila Deshacer :", deshacer);
    console.log("Pila Rehacer  :", rehacer);
}

console.log("=== PRUEBA DE EDITOR (DESHACER / REHACER) ===");
console.log("Deshacer en vacío (debe ser null):", editor.deshacer());
console.log("Rehacer en vacío (debe ser null) :", editor.rehacer());

editor.agregar(MASCOTA, A);
mostrarEstado("1. Agregar A");

editor.agregar(MASCOTA, B);
mostrarEstado("2. Agregar B");

editor.eliminar(MASCOTA, (x) => x.motivo === "Atención A");
mostrarEstado("3. Eliminar A");

editor.deshacer();
mostrarEstado("4. Deshacer (revierte eliminar A)");

editor.deshacer();
mostrarEstado("5. Deshacer (revierte agregar B)");

editor.rehacer();
mostrarEstado("6. Rehacer (vuelve a agregar B)");

editor.agregar(MASCOTA, C);
mostrarEstado("7. Agregar C (vacía pila de rehacer)");

const ultimoRehacer = editor.rehacer();
mostrarEstado("8. Rehacer (no debe hacer nada)");
console.log("Retorno del paso 8 (debe ser null):", ultimoRehacer);