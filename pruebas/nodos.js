const Nodo = require("../src/Nodo.js");

// 1. Crear los tres nodos con las atenciones de Lola (gata, 4 años)
const nodo1 = new Nodo({
    fecha: "02/02",
    motivo: "Vacunación",
    veterinario: "Dra. Ríos",
    costo: 85000,
});

const nodo2 = new Nodo({
    fecha: "15/03",
    motivo: "Control de peso",
    veterinario: "Dr. Gómez",
    costo: 40000,
});

const nodo3 = new Nodo({
    fecha: "20/05",
    motivo: "Limpieza dental",
    veterinario: "Dra. Ríos",
    costo: 150000,
});

// 2. Enlazar manualmente en orden cronológico
nodo1.siguiente = nodo2;
nodo2.siguiente = nodo3;

// Referencia al primer nodo
const cabeza = nodo1;

// 3. Primer recorrido: imprimir cada atención
console.log("=== HISTORIAL CLÍNICO DE LOLA ===");
let actual = cabeza;
while (actual !== null) {
    const { fecha, motivo, veterinario, costo } = actual.dato;
    console.log(`[${fecha}] ${motivo} - ${veterinario} ($${costo.toLocaleString("es-CO")})`);
    actual = actual.siguiente;
}

// 4. Segundo recorrido: calcular costo total
let costoTotal = 0;
actual = cabeza;
while (actual !== null) {
    costoTotal += actual.dato.costo;
    actual = actual.siguiente;
}
console.log(`\nCosto total del historial: $${costoTotal.toLocaleString("es-CO")}`);

// 5. Prueba del enlace perdido (descomenta para probarlo si quieres verlo en consola)
// nodo1.siguiente = null;
// console.log("\n=== DESPUÉS DE PERDER EL ENLACE (nodo1.siguiente = null) ===");
// actual = cabeza;
// while (actual !== null) {
//   console.log(`[${actual.dato.fecha}] ${actual.dato.motivo}`);
//   actual = actual.siguiente;
// }