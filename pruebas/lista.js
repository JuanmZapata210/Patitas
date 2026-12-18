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