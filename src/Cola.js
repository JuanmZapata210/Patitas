const Nodo = require("./Nodo");

class Cola {
  constructor() {
    this.frente = null;
    this.final = null;
    this._tamanio = 0;
  }

  // Complejidad: O(1)
  encolar(dato) {
    const nuevo = new Nodo(dato);
    if (this.estaVacia()) {
      this.frente = nuevo;
      this.final = nuevo;
    } else {
      this.final.siguiente = nuevo;
      this.final = nuevo;
    }
    this._tamanio++;
  }

  // Complejidad: O(1)
  desencolar() {
    if (this.estaVacia()) {
      return null;
    }

    const datoSalida = this.frente.dato;
    this.frente = this.frente.siguiente;
    this._tamanio--;

    if (this.frente === null) {
      this.final = null;
    }

    return datoSalida;
  }

  // Complejidad: O(1)
  verFrente() {
    return this.frente ? this.frente.dato : null;
  }

  // Complejidad: O(1)
  estaVacia() {
    return this._tamanio === 0;
  }

  // Complejidad: O(1)
  tamanio() {
    return this._tamanio;
  }
}

module.exports = Cola;