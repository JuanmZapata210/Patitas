# Bitácora - Motor Clínico Patitas

## 1. La consulta cero: Nodos enlazados manualmente (MiniReto 1)

### Diagrama de nodos y flechas
```text
cabeza
  │
  ▼
┌───────────────────────────────┐     ┌───────────────────────────────┐     ┌───────────────────────────────┐
│ 02/02 - Vacunación            │     │ 15/03 - Control de peso       │     │ 20/05 - Limpieza dental       │
│ Dra. Ríos | $85.000           │ ──► │ Dr. Gómez | $40.000           │ ──► │ Dra. Ríos | $150.000          │
│ siguiente ────────────────────┼────►│ siguiente ────────────────────┼────►│ siguiente: null               │
└───────────────────────────────┘     └───────────────────────────────┘     └───────────────────────────────┘

## 2. El historial clínico como lista enlazada (MiniReto 2)

### Diagramas de referencias (6 casos)

**Agregar al final:**
- *Lista vacía*: `cabeza` y `cola` pasan de `null` a apuntar al `nuevo` nodo.
- *Lista con 1 nodo*: `cola.siguiente = nuevo` y `cola = nuevo` (`cabeza` no cambia).
- *Lista con varios nodos*: `cola.siguiente = nuevo` y `cola = nuevo` (`cabeza` no cambia).

**Agregar al inicio:**
- *Lista vacía*: `cabeza` y `cola` pasan de `null` a apuntar al `nuevo` nodo.
- *Lista con 1 nodo*: `nuevo.siguiente = cabeza` y `cabeza = nuevo` (`cola` no cambia).
- *Lista con varios nodos*: `nuevo.siguiente = cabeza` y `cabeza = nuevo` (`cola` no cambia).

### Complejidad Big O de cada método
| Método | Complejidad | Justificación |
| :--- | :---: | :--- |
| `agregarAlFinal(dato)` | $O(1)$ | Usa la referencia directa `this.cola`, sin ciclos. |
| `agregarAlInicio(dato)` | $O(1)$ | Usa la referencia directa `this.cabeza`, sin ciclos. |
| `estaVacia()` | $O(1)$ | Solo compara `this.tamanio === 0`. |
| `obtenerTamanio()` | $O(1)$ | Devuelve el atributo `this.tamanio`. |
| `recorrer(callback)` | $O(n)$ | Visita los $n$ nodos uno por uno desde `cabeza`. |
| `aArreglo()` | $O(n)$ | Recorre todos los nodos para copiarlos a un arreglo. 
## 3. Corregir el historial sin romper la cadena (MiniReto 3)

### Diagramas de los 3 casos de eliminación

1. **Eliminar la cabeza (`A`):**
   ```text
   Antes:   cabeza -> [A] -> [B] -> [C] -> null
   Después: cabeza --------> [B] -> [C] -> null

   ## 4. Patitas v0.1: Lista enlazada vs. Arreglo (MiniReto 4)

### Tabla comparativa de complejidad Big O

| Operación | `ListaEnlazada` (con cabeza y cola) | Arreglo (`Array`) | Explicación |
| :--- | :---: | :---: | :--- |
| **Agregar al final** | $O(1)$ | $O(1)$ amortizado | La lista usa `this.cola`; el arreglo inserta al final (`push`). |
| **Agregar al inicio** | $O(1)$ | $O(n)$ | La lista solo cambia `this.cabeza`; el arreglo debe desplazar todos los elementos (`unshift`). |
| **Acceder a la atención número $k$** | $O(n)$ | $O(1)$ | La lista debe recorrer nodo por nodo; el arreglo accede directo por índice `arr[k]`. |
| **Buscar** | $O(n)$ | $O(n)$ | En ambos casos (sin orden) hay que revisar elemento por elemento en el peor caso. |
| **Eliminar la primera** | $O(1)$ | $O(n)$ | La lista solo mueve `cabeza = cabeza.siguiente`; el arreglo debe desplazar todo hacia la izquierda (`shift`). |

## 5. La sala de espera: Cola de turnos (MiniReto 5)

### Diagrama de la cola (`frente` y `final`)
**Después de encolar a Lola, Toby y Mía:**
```text
frente                                final
  │                                     │
  ▼                                     ▼
[Lola] ──────► [Toby] ──────► [Mía] ──► null

## 6. Urgencias primero: Simulación con dos colas (MiniReto 6)

### Cálculo manual previo (cada atención dura 20 min)
| Orden | Mascota | Tipo | Llegada | Inicio atención | Fin atención | Espera (min) |
| :---: | :--- | :--- | :---: | :---: | :---: | :---: |
| 1 | Toby | General | 08:00 | 08:00 | 08:20 | 0 |
| 2 | Luna | Urgencia | 08:10 | 08:20 | 08:40 | 10 |
| 3 | Kira | Urgencia | 08:25 | 08:40 | 09:00 | 15 |
| 4 | Rocky | Urgencia | 09:00 | 09:00 | 09:20 | 0 |
| 5 | Max | General | 08:05 | 09:20 | 09:40 | 75 |
| 6 | Simón | General | 08:20 | 09:40 | 10:00 | 80 |
| 7 | Nala | General | 08:40 | 10:00 | 10:20 | 80 |

- **Promedio Urgencias**: $(10 + 15 + 0) / 3 = \mathbf{8.33\text{ min}}$.
- **Promedio Generales**: $(0 + 75 + 80 + 80) / 4 = \mathbf{58.75\text{ min}}$.

### Comparación programa vs. cálculo manual
El resultado de `node src/simulacion.js` coincide exactamente con el cálculo manual: ninguna mascota es atendida antes de llegar, Rocky (que llega justo a las 09:00 cuando sale Kira) pasa inmediatamente antes que Max, Simón y Nala por ser urgencia, y dentro de cada tipo se respeta el orden FIFO.

## 7. Deshacer y rehacer: La pila (MiniReto 7)

### Decisión de diseño: Nodos vs. Arreglo
Se implementó `Pila` usando **nodos (`Nodo.js`)** con una referencia `tope`.
- **Justificación**: todas las operaciones (`apilar`, `desapilar`, `verTope`, `estaVacia`, `tamanio`) son **$O(1)$ en el peor caso** (un arreglo con `push`/`pop` es $O(1)$ amortizado, pero puede requerir redimensionamiento interno). Además, reutiliza la clase `Nodo` ya construida en el motor.

### Traza de los 8 pasos (tope a la izquierda)
| Paso | Acción | Historial de Lola | Pila Deshacer (tope → fondo) | Pila Rehacer (tope → fondo) |
| :---: | :--- | :--- | :--- | :--- |
| 1 | `agregar A` | `[A]` | `[agregar(A)]` | `[]` |
| 2 | `agregar B` | `[A, B]` | `[agregar(B), agregar(A)]` | `[]` |
| 3 | `eliminar A` | `[B]` | `[eliminar(A), agregar(B), agregar(A)]` | `[]` |
| 4 | `deshacer` | `[B, A]` | `[agregar(B), agregar(A)]` | `[eliminar(A)]` |
| 5 | `deshacer` | `[A]` | `[agregar(A)]` | `[agregar(B), eliminar(A)]` |
| 6 | `rehacer` | `[A, B]` | `[agregar(B), agregar(A)]` | `[eliminar(A)]` |
| 7 | `agregar C` | `[A, B, C]` | `[agregar(C), agregar(B), agregar(A)]` | `[]` *(se vacía)* |
| 8 | `rehacer` | `[A, B, C]` | `[agregar(C), agregar(B), agregar(A)]` | `[]` *(sin efecto)* |

## 8. Patitas v0.2: Tabla de estructuras del motor (MiniReto 8)

| Estructura | Principio | Uso en Patitas | Operaciones principales y complejidad |
| :--- | :--- | :--- | :--- |
| **`ListaEnlazada`** | Secuencial (dinámica) | Historial clínico cronológico de cada mascota | `agregarAlInicio` $O(1)$, `agregarAlFinal` $O(1)$, `buscar` $O(n)$, `insertarDespuesDe` $O(n)$, `eliminar` $O(n)$ |
| **`Cola`** | **FIFO** (primero en entrar, primero en salir) | Sala de espera en `Recepcion` (cola de urgencias y cola de generales) | `encolar` $O(1)$, `desencolar` $O(1)$, `verFrente` $O(1)$, `estaVacia` $O(1)$ |
| **`Pila`** | **LIFO** (último en entrar, primero en salir) | Sistema de `deshacer` y `rehacer` en `Editor` | `apilar` $O(1)$, `desapilar` $O(1)$, `verTope` $O(1)$, `estaVacia` $O(1)$ |
| **`Map` (nativo)** | Clave–valor (hash) | Índice de historiales por mascota en `RegistroClinico` | `get` $O(1)$, `set` $O(1)$, `has` $O(1)$ |

## 9. El catálogo de servicios anidado (MiniReto 9)

### Diseño recursivo de las funciones

1. **`contarServicios(categoria)`**
   - **Caso base** *(implícito)*: la categoría no tiene subcategorías (`subcategorias.length === 0`), no entra al `for...of` y devuelve `categoria.servicios.length`.
   - **Reducción**: llamar a `contarServicios(sub)` por cada subcategoría (un subárbol más pequeño).
   - **Combinación**: sumar `categoria.servicios.length` con lo que devuelve cada llamada recursiva.

2. **`listarCatalogo(categoria, nivel)`**
   - **Caso base** *(implícito)*: `subcategorias` está vacío, imprime la categoría y sus servicios, y termina.
   - **Reducción**: llamar a `listarCatalogo(sub, nivel + 1)` por cada subcategoría.
   - **Combinación**: la impresión en orden preorden con sangría `"  ".repeat(nivel)` construye la jerarquía visual.

3. **`profundidad(categoria)`**
   - **Caso base**: si `categoria.subcategorias.length === 0`, devuelve `1` (solo este nivel).
   - **Reducción**: calcular `profundidad(sub)` para cada subcategoría.
   - **Combinación**: devolver `1 + Math.max(...)` de las profundidades de las subcategorías.

### Traza de la pila de llamadas: `contarServicios(Cirugías)`
```text
1. entra contarServicios("Cirugías")           -> total = 0
   2. entra contarServicios("Esterilización")  -> total = 2 (sin subcategorías)
   2. sale  contarServicios("Esterilización")  -> retorna 2
   (en "Cirugías": total = 0 + 2 = 2)
   3. entra contarServicios("Limpieza dental") -> total = 1 (sin subcategorías)
   3. sale  contarServicios("Limpieza dental") -> retorna 1
   (en "Cirugías": total = 2 + 1 = 3)
1. sale  contarServicios("Cirugías")           -> retorna 3

## 10. Buscar en profundidad: rutas y paquetes (MiniReto 10)

### Error común: aplicar el 10% de descuento en cada llamada recursiva
Si `precioPaquete` aplicara `* 0.9` dentro de la recursión en lugar de hacerlo una sola vez al final, los servicios más profundos recibirían el descuento **múltiples veces** (una vez por cada nivel que suben).

**Ejemplo numérico con "Cirugías":**
- **Cálculo correcto** (descuento una sola vez al final):
  - `Esterilización`: $280.000 + 350.000 = 630.000$
  - `Limpieza dental`: $150.000$
  - Total `Cirugías`: $630.000 + 150.000 = 780.000$
  - Con 10% de descuento: $780.000 \times 0.9 = \mathbf{\$702.000}$.

- **Cálculo incorrecto** (aplicando `* 0.9` en cada nivel):
  - `Esterilización` devuelve: $630.000 \times 0.9 = 567.000$
  - `Limpieza dental` devuelve: $150.000 \times 0.9 = 135.000$
  - `Cirugías` vuelve a aplicar 10% a la suma: $(567.000 + 135.000) \times 0.9 = 702.000 \times 0.9 = \mathbf{\$631.800}$.

**Por qué es incorrecto:** Se terminó aplicando un **19% de descuento** ($0.9 \times 0.9 = 0.81$) en lugar del 10% acordado. Por eso se separa `sumarPrecios(categoria)` (recursiva pura) de `precioPaquete(categoria)` (que multiplica por `0.9` una única vez).

## 11. El historial, de forma recursiva (MiniReto 11)

### ¿Por qué `imprimirAlReves()` funciona sin arreglos ni pilas explícitas?
Porque la **pila de llamadas (Call Stack)** de JavaScript funciona exactamente como una pila LIFO. Al llamar primero a `imprimir(nodo.siguiente)` antes del `console.log`, cada nodo queda pausado en la pila de llamadas hasta llegar al caso base (`null`). Cuando la recursión empieza a devolverse, los marcos de ejecución se desapilan en orden inverso: primero se imprime el último nodo y al final la `cabeza`.

### Desbordamiento con 100.000 nodos
Al ejecutar `tamanioRecursivo()` sobre una lista de 100.000 atenciones, Node.js lanza:
`RangeError: Maximum call stack size exceeded`

**Causa:** Cada llamada recursiva apila un nuevo marco de ejecución en la pila de llamadas, consumiendo memoria **$O(n)$**. Con 100.000 nodos, se excede el límite máximo de la pila de llamadas de V8 (~10.000 a 15.000 llamadas anidadas), mientras que la versión iterativa usa memoria $O(1)$ y nunca se desborda.

### Tabla comparativa: Iterativo vs. Recursivo

| Operación | Iterativo (Tiempo) | Iterativo (Memoria) | Recursivo (Tiempo) | Recursivo (Memoria) |
| :--- | :---: | :---: | :---: | :---: |
| **Tamaño** | $O(1)$ *(con atributo)* | $O(1)$ | $O(n)$ | $O(n)$ *(call stack)* |
| **Costo total** | $O(n)$ | $O(1)$ | $O(n)$ | $O(n)$ *(call stack)* |
| **Buscar** | $O(n)$ | $O(1)$ | $O(n)$ | $O(n)$ *(call stack)* |
| **Imprimir al revés** | $O(n)$ *(requiere pila/arreglo)* | $O(n)$ | $O(n)$ | $O(n)$ *(call stack)* |

### Decisión oficial para el motor Patitas
- **`obtenerTamanio`, `recorrer`/`costoTotal` y `buscar`**: se dejan las **versiones iterativas** como oficiales. Tienen el mismo o mejor tiempo ($O(1)$ en tamaño), usan memoria constante $O(1)$ y jamás fallan por desbordamiento de pila en historiales largos.
- **`imprimirAlReves`**: es útil para historiales cortos (pocas decenas de atenciones), pero si en producción se requiriera invertir historiales masivos, convendría usar nuestra clase `Pila` explícita en memoria heap para evitar el límite del call stack.

## 12. Cierre de la semana: Resumen Patitas v1.0 (MiniReto 12)

- **MiniRetos 1–4 (v0.1 — Listas enlazadas):** Se creó `Nodo` y `ListaEnlazada` con `cabeza`, `cola` y `tamanio` para administrar historiales clínicos con inserciones $O(1)$ al inicio/final y correcciones seguras (`buscar`, `insertarDespuesDe`, `eliminar`), integrados en `RegistroClinico` con un `Map`.
- **MiniRetos 5–8 (v0.2 — Colas y Pilas):** Se reutilizó `Nodo` para construir `Cola` (FIFO $O(1)$, evitando el $O(n)$ de `Array.shift()`) para la sala de espera con prioridad (`Recepcion`), y `Pila` (LIFO $O(1)$) para el sistema de `deshacer`/`rehacer` (`Editor`), integrados en la simulación de la mañana del sábado.
- **MiniRetos 9–12 (v1.0 — Recursión e integración):** Se resolvieron recorridos, búsquedas con retorno temprano, rutas y paquetes con descuento en un catálogo anidado mediante recursión. Se analizaron las operaciones recursivas en `ListaEnlazada` (confirmando el desbordamiento de pila a 100.000 nodos y dejando las iterativas como oficiales). Finalmente se reorganizó `src/` en `estructuras/` y `dominio/`, se creó `demo.js` y la suite `pruebas/todo.js`.