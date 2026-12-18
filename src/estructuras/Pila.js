const Nodo = require("./Nodo");

class Pila {
  constructor() {
    this.tope = null;
    this._tamanio = 0;
  }

  // Complejidad: O(1)
  apilar(dato) {
    const nuevo = new Nodo(dato);
    nuevo.siguiente = this.tope;
    this.tope = nuevo;
    this._tamanio++;
  }

  // Complejidad: O(1)
  desapilar() {
    if (this.estaVacia()) {
      return null;
    }
    const datoSalida = this.tope.dato;
    this.tope = this.tope.siguiente;
    this._tamanio--;
    return datoSalida;
  }

  // Complejidad: O(1)
  verTope() {
    return this.tope ? this.tope.dato : null;
  }

  // Complejidad: O(1)
  estaVacia() {
    return this._tamanio === 0;
  }

  // Complejidad: O(1)
  tamanio() {
    return this._tamanio;
  }

  // Útil para imprimir el estado de la pila en las pruebas
  aArreglo() {
    const resultado = [];
    let actual = this.tope;
    while (actual !== null) {
      resultado.push(actual.dato);
      actual = actual.siguiente;
    }
    return resultado;
  }
}

module.exports = Pila;