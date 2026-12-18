# Patitas 

Motor de gestión clínica para la veterinaria **Patitas**, desarrollado en JavaScript (Node.js) con estructuras de datos implementadas desde cero: listas enlazadas, colas (FIFO) y pilas (LIFO).

---

## Estructura del proyecto

```text
patitas-motor/
├── src/
│   ├── Nodo.js              # Unidad básica enlazada (dato y siguiente)
│   ├── ListaEnlazada.js     # Historial clínico dinámico (cabeza, cola, tamaño)
│   ├── RegistroClinico.js   # Índice de historiales por mascota (Map)
│   ├── Cola.js              # Cola FIFO basada en nodos (O(1))
│   ├── Recepcion.js         # Gestión de sala de espera con prioridad (urgencias y generales)
│   ├── Pila.js              # Pila LIFO basada en nodos (O(1))
│   ├── Editor.js            # Control de deshacer y rehacer sobre el registro clínico
│   ├── reporte.js           # Reporte de historiales base (v0.1)
│   └── simulacion.js        # Simulación integrada de la mañana del sábado (v0.2)
├── pruebas/
│   ├── nodos.js             # Prueba manual de nodos
│   ├── lista.js             # Pruebas de ListaEnlazada y casos borde
│   ├── cola.js              # Pruebas FIFO y comparativa con Array.shift (100k)
│   └── editor.js            # Prueba de secuencia de 8 pasos de deshacer/rehacer
├── bitacora.md              # Diagramas, trazas, mediciones y tabla de estructuras
└── README.md                # Documentación del proyecto
```

---

## Cómo ejecutarlo

Requisitos: **Node.js** (v18 o superior).

```bash
# Ejecutar la simulación completa de la mañana (v0.2)
node src/simulacion.js

# Ejecutar el reporte de historiales base (v0.1)
node src/reporte.js

# Ejecutar pruebas unitarias por estructura
node pruebas/nodos.js
node pruebas/lista.js
node pruebas/cola.js
node pruebas/editor.js
```

---

## Autor

**Juan Manuel Zapata Serna**  
GitHub: [@JuanmZapata210](https://github.com/JuanmZapata210)