# Patitas 

Motor de gestión clínica para la veterinaria **Patitas**, desarrollado en JavaScript (Node.js) con estructuras de datos y algoritmos recursivos implementados desde cero.

---

## Estructura del proyecto

```text
patitas-motor/
├── demo.js                        # Demostración completa en 5 secciones (v1.0)
├── src/
│   ├── estructuras/
│   │   ├── Nodo.js                # Unidad enlazada base (dato y siguiente)
│   │   ├── ListaEnlazada.js       # Lista simplemente enlazada (cabeza, cola, tamaño)
│   │   ├── Cola.js                # Cola FIFO basada en nodos
│   │   └── Pila.js                # Pila LIFO basada en nodos
│   ├── dominio/
│   │   ├── RegistroClinico.js     # Índice de historiales por mascota (Map)
│   │   ├── Recepcion.js           # Sala de espera con prioridad (urgencias y generales)
│   │   ├── Editor.js              # Control de deshacer y rehacer sobre historiales
│   │   └── catalogo.js            # Catálogo anidado y funciones recursivas
│   ├── reporte.js                 # Reporte de historiales base
│   └── simulacion.js              # Simulación de la mañana del sábado
├── pruebas/
│   └── todo.js                    # Suite automatizada de pruebas (OK / FALLA)
├── bitacora.md                    # Diagramas, trazas, mediciones y cierre de los 12 retos
└── README.md                      # Documentación del producto
```

---

## Cómo ejecutarlo

Requisitos: **Node.js** (v18 o superior).

```bash
# Ejecutar la demostración oficial completa (5 secciones)
node demo.js

# Ejecutar la suite de pruebas automatizadas (OK / FALLA)
node pruebas/todo.js
```

---

## Estructuras implementadas y complejidad Big O

| Estructura | Principio | Uso en Patitas | Operaciones principales | Complejidad |
| :--- | :--- | :--- | :--- | :---: |
| **`ListaEnlazada`** | Secuencial (nodos) | Historial clínico cronológico por mascota | `agregarAlInicio`, `agregarAlFinal` / `buscar`, `insertarDespuesDe`, `eliminar` | $O(1)$ / $O(n)$ |
| **`Cola`** | **FIFO** | Sala de espera con prioridad en `Recepcion` | `encolar`, `desencolar`, `verFrente`, `estaVacia` | $O(1)$ |
| **`Pila`** | **LIFO** | Historial de `deshacer` y `rehacer` en `Editor` | `apilar`, `desapilar`, `verTope`, `estaVacia` | $O(1)$ |
| **`Map` (nativo)** | Clave–valor | Índice de mascotas en `RegistroClinico` | `get`, `set`, `has` | $O(1)$ |
| **Árbol / JSON anidado** | Jerárquico (recursión) | Catálogo de servicios, rutas y paquetes | `contarServicios`, `buscarServicio`, `rutaDeServicio`, `precioPaquete` | $O(n)$ |

---

## Autor

**Juan Manuel Zapata Serna**  
GitHub: [@JuanmZapata210](https://github.com/JuanmZapata210)