const Nodo = require("./Nodo");

class ListaEnlazada {
  constructor() {
    this.cabeza = null;
    this.cola = null;
    this.tamanio = 0;

  }

  // Complejidad: O(1)
  agregarAlFinal(dato) {
    const nuevo = new Nodo(dato);
    if (this.estaVacia()) {
      this.cabeza = nuevo;
      this.cola = nuevo;
    } else {
      this.cola.siguiente = nuevo;
      this.cola = nuevo;
    }
    this.tamanio++;
  }

  // Complejidad: O(1)
  agregarAlInicio(dato) {
    const nuevo = new Nodo(dato);
    if (this.estaVacia()) {
      this.cabeza = nuevo;
      this.cola = nuevo;
    } else {
      nuevo.siguiente = this.cabeza;
      this.cabeza = nuevo;
    }
    this.tamanio++;
  }

  // Complejidad: O(n)
  recorrer(callback) {
    let actual = this.cabeza;
    while (actual !== null) {
      callback(actual.dato);
      actual = actual.siguiente;
    }
  }

  // Complejidad: O(n)
  aArreglo() {
    const resultado = [];
    this.recorrer((dato) => resultado.push(dato));
    return resultado;
  }

  // Complejidad: O(1)
  estaVacia() {
    return this.tamanio === 0;
  }

  // Complejidad: O(1)
  obtenerTamanio() {
    return this.tamanio;
  }
  // Complejidad: O(n)
  buscar(condicion) {
    let actual = this.cabeza;
    while (actual !== null) {
      if (condicion(actual.dato)) {
        return actual.dato;
      }
      actual = actual.siguiente;
    }
    return null;
  }

  // Complejidad: O(n)
  insertarDespuesDe(condicion, dato) {
    let actual = this.cabeza;
    while (actual !== null) {
      if (condicion(actual.dato)) {
        const nuevo = new Nodo(dato);
        nuevo.siguiente = actual.siguiente;
        actual.siguiente = nuevo;

        if (actual === this.cola) {
          this.cola = nuevo;
        }
        this.tamanio++;
        return true;
      }
      actual = actual.siguiente;
    }
    return false;
  }

  // Complejidad: O(n)
  eliminar(condicion) {
    if (this.estaVacia()) {
      return null;
    }

    let anterior = null;
    let actual = this.cabeza;

    while (actual !== null) {
      if (condicion(actual.dato)) {
        const datoEliminado = actual.dato;

        // Caso 1: Eliminar la cabeza
        if (actual === this.cabeza) {
          this.cabeza = actual.siguiente;
          // Si era el único nodo, la cola también queda en null
          if (this.cabeza === null) {
            this.cola = null;
          }
        } else {
          // Caso 2 y 3: Nodo intermedio o cola
          anterior.siguiente = actual.siguiente;
          if (actual === this.cola) {
            this.cola = anterior;
          }
        }

        this.tamanio--;
        return datoEliminado;
      }

      anterior = actual;
      actual = actual.siguiente;
    }

    return null;
  }
  // --- MINI RETO 11: MÉTODOS RECURSIVOS ---

  tamanioRecursivo() {
    const contar = (nodo) => {
      if (nodo === null) return 0;
      return 1 + contar(nodo.siguiente);
    };
    return contar(this.cabeza);
  }

  costoTotalRecursivo() {
    const sumar = (nodo) => {
      if (nodo === null) return 0;
      const costoActual = nodo.dato && typeof nodo.dato.costo === "number" ? nodo.dato.costo : 0;
      return costoActual + sumar(nodo.siguiente);
    };
    return sumar(this.cabeza);
  }

  buscarRecursivo(condicion) {
    const buscarNodo = (nodo) => {
      if (nodo === null) return null;
      if (condicion(nodo.dato)) return nodo.dato;
      return buscarNodo(nodo.siguiente);
    };
    return buscarNodo(this.cabeza);
  }

  imprimirAlReves() {
    const imprimir = (nodo) => {
      if (nodo === null) return;
      imprimir(nodo.siguiente); // Primero baja hasta el último nodo
      const { fecha, motivo, veterinario, costo } = nodo.dato;
      console.log(`   - [${fecha}] ${motivo} | ${veterinario} | $${costo.toLocaleString("es-CO")}`);
    };
    imprimir(this.cabeza);
  }
}

module.exports = ListaEnlazada;