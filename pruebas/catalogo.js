const {
    catalogo,
    contarServicios,
    listarCatalogo,
    profundidad,
    buscarServicio,
    rutaDeServicio,
    precioPaquete,
    serviciosEnRango,
} = require("../src/dominio/catalogo");

console.log("=== MINI RETO 9: CATÁLOGO ORIGINAL ===");
listarCatalogo(catalogo);
console.log("\nTotal de servicios (debe ser 9):", contarServicios(catalogo));
console.log("Profundidad (debe ser 3)       :", profundidad(catalogo));

console.log("\n=== MINI RETO 10: BÚSQUEDAS, RUTAS Y PAQUETES ===");

// 1. buscarServicio (primer nivel, nivel profundo, inexistente)
console.log("Buscar 'Rabia' (nivel 1)       :", buscarServicio(catalogo, "Rabia"));
console.log("Buscar 'Dermatología' (prof.)  :", buscarServicio(catalogo, "Dermatología"));
console.log("Buscar 'Peluquería' (no existe):", buscarServicio(catalogo, "Peluquería"));

// 2. rutaDeServicio
console.log("Ruta 'Rabia'      :", rutaDeServicio(catalogo, "Rabia"));
console.log("Ruta 'Gata'       :", rutaDeServicio(catalogo, "Gata"));
console.log("Ruta 'Peluquería' :", rutaDeServicio(catalogo, "Peluquería"));

// 3. precioPaquete (Cirugías = subcategorias[1] -> debe dar 702.000)
const cirugias = catalogo.subcategorias[1];
console.log("Precio paquete Cirugías (debe ser 702000):", precioPaquete(cirugias));
console.log("Precio paquete completo Patitas          :", precioPaquete(catalogo));

// 4. serviciosEnRango (80.000 a 150.000 -> debe devolver 5 servicios)
const enRango = serviciosEnRango(catalogo, 80000, 150000);
console.log(`Servicios entre $80.000 y $150.000 (${enRango.length} encontrados):`);
console.table(enRango);

// --- Prueba dinámica del MiniReto 9 (Oftalmología) ---
const especializada = catalogo.subcategorias[0].subcategorias[0];
especializada.subcategorias.push({
    nombre: "Oftalmología",
    servicios: [{ nombre: "Examen ocular", precio: 95000 }],
    subcategorias: [],
});

console.log("\n=== CATÁLOGO CON SUBCATEGORÍA NUEVA (OFTALMOLOGÍA) ===");
console.log("Total de servicios (ahora 10):", contarServicios(catalogo));
console.log("Profundidad (ahora 4)        :", profundidad(catalogo));