const Cola = require("../src/Cola");

const sala = new Cola();

// 1. Encolar 5 turnos
const turnos = [
    { mascota: "Lola", tutor: "Ana", horaLlegada: "08:00", motivo: "Vacunación" },
    { mascota: "Toby", tutor: "Carlos", horaLlegada: "08:05", motivo: "Control de peso" },
    { mascota: "Mía", tutor: "Laura", horaLlegada: "08:10", motivo: "Revisión general" },
    { mascota: "Max", tutor: "Pedro", horaLlegada: "08:15", motivo: "Desparasitación" },
    { mascota: "Luna", tutor: "Sofía", horaLlegada: "08:20", motivo: "Limpieza dental" },
];

for (const turno of turnos) {
    sala.encolar(turno);
}

console.log("=== PRUEBA DE COLA (FIFO) ===");
console.log("En espera:", sala.tamanio());
console.log("Siguiente en pasar (verFrente):", sala.verFrente().mascota);

console.log("\nAtendiendo en orden de llegada:");
while (!sala.estaVacia()) {
    const atendido = sala.desencolar();
    console.log(`- [${atendido.horaLlegada}] ${atendido.mascota} (Tutor: ${atendido.tutor}) - ${atendido.motivo}`);
}

console.log("\n=== VERIFICACIÓN COLA VACÍA ===");
console.log("Desencolar vacía (debe ser null):", sala.desencolar());
console.log("¿frente === null y final === null?:", sala.frente === null && sala.final === null);
console.log("Tamaño:", sala.tamanio());

// 2. Comparativa de rendimiento: 100.000 turnos
const N = 100000;
console.log(`\n=== COMPARATIVA: COLA CON NODOS VS ARREGLO (${N} turnos) ===`);

const colaNodos = new Cola();
console.time("Cola con nodos (encolar + desencolar 100k)");
for (let i = 0; i < N; i++) {
    colaNodos.encolar(i);
}
for (let i = 0; i < N; i++) {
    colaNodos.desencolar();
}
console.timeEnd("Cola con nodos (encolar + desencolar 100k)");

const colaArreglo = [];
console.time("Arreglo con push + shift (100k)");
for (let i = 0; i < N; i++) {
    colaArreglo.push(i);
}
for (let i = 0; i < N; i++) {
    colaArreglo.shift();
}
console.timeEnd("Arreglo con push + shift (100k)");