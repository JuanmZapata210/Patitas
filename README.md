# Patitas 

Motor de gestión de historiales clínicos para la veterinaria **Patitas**, desarrollado en JavaScript (Node.js) con estructuras de datos implementadas desde cero.

---

## Estructura del proyecto

```text
patitas-motor/
├── src/
│   ├── Nodo.js              # Clase Nodo (dato y referencia siguiente)
│   ├── ListaEnlazada.js     # Lista simplemente enlazada con cabeza, cola y tamaño
│   ├── RegistroClinico.js   # Índice de historiales (Map de mascota -> ListaEnlazada)
│   └── reporte.js           # Reporte por consola con historiales, totales y vacunación
├── pruebas/
│   ├── nodos.js             # Prueba de enlace y recorrido manual de nodos
│   └── lista.js             # Pruebas de inserción, búsqueda, eliminación y casos borde
├── bitacora.md              # Diagramas, casos borde y análisis de complejidad Big O
└── README.md                # Documentación del proyecto
```

---

## Cómo ejecutarlo

Requisitos: **Node.js** (v18 o superior).

```bash
# Ejecutar el reporte clínico completo (v0.1)
node src/reporte.js

# Ejecutar pruebas de nodos manuales
node pruebas/nodos.js

# Ejecutar pruebas de la ListaEnlazada y casos borde
node pruebas/lista.js
```

---

## Estructuras implementadas (v0.1)

- **`Nodo`**: unidad básica que guarda una atención clínica y la referencia al siguiente nodo.
- **`ListaEnlazada`**: administra la cadena con `cabeza`, `cola` y `tamanio`. Soporta inserción al inicio y al final en `O(1)`, recorrido con callbacks, búsqueda, inserción intermedia y eliminación controlada.
- **`RegistroClinico`**: organiza una `ListaEnlazada` independiente por cada mascota usando un `Map`.

---

## Autor

**Juan Manuel Zapata Serna**  
GitHub: [@JuanmZapata210](https://github.com/JuanmZapata210)