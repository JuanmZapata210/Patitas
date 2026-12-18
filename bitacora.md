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