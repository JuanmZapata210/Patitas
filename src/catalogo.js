const catalogo = {
  nombre: "Patitas",
  servicios: [],
  subcategorias: [
    {
      nombre: "Consultas",
      servicios: [
        { nombre: "Consulta general", precio: 60000 },
        { nombre: "Consulta a domicilio", precio: 90000 },
      ],
      subcategorias: [
        {
          nombre: "Especializada",
          servicios: [
            { nombre: "Dermatología", precio: 110000 },
            { nombre: "Cardiología", precio: 130000 },
          ],
          subcategorias: [],
        },
      ],
    },
    {
      nombre: "Cirugías",
      servicios: [],
      subcategorias: [
        {
          nombre: "Esterilización",
          servicios: [
            { nombre: "Gata", precio: 280000 },
            { nombre: "Perra", precio: 350000 },
          ],
          subcategorias: [],
        },
        {
          nombre: "Limpieza dental",
          servicios: [{ nombre: "Con anestesia", precio: 150000 }],
          subcategorias: [],
        },
      ],
    },
    {
      nombre: "Vacunas",
      servicios: [
        { nombre: "Rabia", precio: 45000 },
        { nombre: "Triple felina", precio: 85000 },
      ],
      subcategorias: [],
    },
  ],
};

// 1. Contar todos los servicios a cualquier profundidad
function contarServicios(categoria) {
  let total = categoria.servicios.length;
  for (const sub of categoria.subcategorias) {
    total += contarServicios(sub);
  }
  return total;
}

// 2. Listar catálogo completo con sangría según el nivel
function listarCatalogo(categoria, nivel = 0) {
  const sangria = "  ".repeat(nivel);
  console.log(`${sangria}📁 ${categoria.nombre}`);

  for (const servicio of categoria.servicios) {
    console.log(
      `${sangria}  • ${servicio.nombre} — $${servicio.precio.toLocaleString("es-CO")}`
    );
  }

  for (const sub of categoria.subcategorias) {
    listarCatalogo(sub, nivel + 1);
  }
}

// 3. Calcular cuántos niveles de profundidad tiene el catálogo
function profundidad(categoria) {
  if (categoria.subcategorias.length === 0) {
    return 1;
  }

  let maxSub = 0;
  for (const sub of categoria.subcategorias) {
    const profSub = profundidad(sub);
    if (profSub > maxSub) {
      maxSub = profSub;
    }
  }
  return 1 + maxSub;
}
// --- MINI RETO 10 ---

// 1. Buscar servicio por nombre (con retorno temprano)
function buscarServicio(categoria, nombre) {
  for (const servicio of categoria.servicios) {
    if (servicio.nombre.toLowerCase() === nombre.toLowerCase()) {
      return servicio;
    }
  }

  for (const sub of categoria.subcategorias) {
    const encontrado = buscarServicio(sub, nombre);
    if (encontrado !== null) {
      return encontrado; // Retorno temprano: deja de recorrer apenas lo encuentra
    }
  }

  return null;
}

// 2. Ruta completa hasta un servicio
function rutaDeServicio(categoria, nombre) {
  for (const servicio of categoria.servicios) {
    if (servicio.nombre.toLowerCase() === nombre.toLowerCase()) {
      return [categoria.nombre, servicio.nombre];
    }
  }

  for (const sub of categoria.subcategorias) {
    const subRuta = rutaDeServicio(sub, nombre);
    if (subRuta !== null) {
      return [categoria.nombre, ...subRuta];
    }
  }

  return null;
}

// 3. Suma recursiva auxiliar (sin descuento) + precioPaquete (10% una sola vez)
function sumarPrecios(categoria) {
  let total = 0;
  for (const servicio of categoria.servicios) {
    total += servicio.precio;
  }
  for (const sub of categoria.subcategorias) {
    total += sumarPrecios(sub);
  }
  return total;
}

function precioPaquete(categoria) {
  const totalSinDescuento = sumarPrecios(categoria);
  return totalSinDescuento * 0.9;
}

// 4. Todos los servicios con precio entre min y max (inclusive)
function serviciosEnRango(categoria, min, max) {
  let resultado = [];

  for (const servicio of categoria.servicios) {
    if (servicio.precio >= min && servicio.precio <= max) {
      resultado.push(servicio);
    }
  }

  for (const sub of categoria.subcategorias) {
    resultado = resultado.concat(serviciosEnRango(sub, min, max));
  }

  return resultado;
}

module.exports = {
  catalogo,
  contarServicios,
  listarCatalogo,
  profundidad,
  buscarServicio,
  rutaDeServicio,
  sumarPrecios,
  precioPaquete,
  serviciosEnRango,
};