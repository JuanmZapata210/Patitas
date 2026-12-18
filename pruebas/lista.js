const ListaEnlazada = require("../src/ListaEnlazada");

function verificar(titulo, lista) {
  console.log(`\n--- ${titulo} ---`);
  console.log("Datos   :", lista.aArreglo());
  console.log("Cabeza  :", lista.cabeza ? lista.cabeza.dato : null);
  console.log("Cola    :", lista.cola ? lista.cola.dato : null);
  console.log("Tamaño  :", lista.obtenerTamanio());
}

// CASOS AGREGAR AL FINAL
const listaFinal = new ListaEnlazada();

// 1. Agregar al final en lista vacía
listaFinal.agregarAlFinal("A (02/02)");
verificar("1. Final en lista vacía", listaFinal);
console.log("¿cabeza === cola?:", listaFinal.cabeza === listaFinal.cola);

// 2. Agregar al final en lista con 1 nodo
listaFinal.agregarAlFinal("B (15/03)");
verificar("2. Final en lista con 1 nodo", listaFinal);

// 3. Agregar al final en lista con varios nodos
listaFinal.agregarAlFinal("C (20/05)");
verificar("3. Final en lista con varios nodos", listaFinal);

// CASOS AGREGAR AL INICIO
const listaInicio = new ListaEnlazada();

// 4. Agregar al inicio en lista vacía
listaInicio.agregarAlInicio("C (20/05)");
verificar("4. Inicio en lista vacía", listaInicio);
console.log("¿cabeza === cola?:", listaInicio.cabeza === listaInicio.cola);

// 5. Agregar al inicio en lista con 1 nodo
listaInicio.agregarAlInicio("B (15/03)");
verificar("5. Inicio en lista con 1 nodo", listaInicio);

// 6. Agregar al inicio en lista con varios nodos
listaInicio.agregarAlInicio("A (02/02)");
verificar("6. Inicio en lista con varios nodos", listaInicio);
console.log("\n================ MINI RETO 3: CASOS BORDE ================");

// 1. Eliminar en lista vacía
const lVacia = new ListaEnlazada();
console.log("1. Eliminar en vacía (debe ser null):", lVacia.eliminar((x) => x === "A"));
verificar("Estado lista vacía", lVacia);

// 2. Eliminar el único nodo
const lUnico = new ListaEnlazada();
lUnico.agregarAlFinal("Único");
console.log("2. Eliminar único nodo:", lUnico.eliminar((x) => x === "Único"));
verificar("Estado tras eliminar único", lUnico);

// 3. Eliminar la cabeza
const lCabeza = new ListaEnlazada();
lCabeza.agregarAlFinal("A");
lCabeza.agregarAlFinal("B");
lCabeza.agregarAlFinal("C");
console.log("3. Eliminar cabeza:", lCabeza.eliminar((x) => x === "A"));
verificar("Estado tras eliminar cabeza", lCabeza);

// 4. Eliminar la cola
const lCola = new ListaEnlazada();
lCola.agregarAlFinal("A");
lCola.agregarAlFinal("B");
lCola.agregarAlFinal("C");
console.log("4. Eliminar cola:", lCola.eliminar((x) => x === "C"));
verificar("Estado tras eliminar cola", lCola);
console.log("¿cola.siguiente === null?:", lCola.cola.siguiente === null);

// 5. Eliminar algo que no existe
console.log("5. Eliminar inexistente (debe ser null):", lCola.eliminar((x) => x === "Z"));
verificar("Estado sin cambios", lCola);

// 6. Insertar después de la cola
console.log("6. Insertar después de la cola:", lCola.insertarDespuesDe((x) => x === "B", "D"));
verificar("Estado tras insertar después de cola", lCola);
console.log("¿Nueva cola es D?:", lCola.cola.dato === "D" && lCola.cola.siguiente === null);

// Prueba rápida de buscar
console.log("\nBuscar 'B':", lCola.buscar((x) => x === "B"));
console.log("Buscar 'X' (no existe):", lCola.buscar((x) => x === "X"));