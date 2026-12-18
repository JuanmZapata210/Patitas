const Pila = require("../estructuras/Pila");

class Editor {
  constructor(registroClinico) {
    this.registro = registroClinico;
    this.pilaDeshacer = new Pila();
    this.pilaRehacer = new Pila();
  }

  agregar(mascota, atencion) {
    this.registro.registrarAtencion(mascota, atencion);
    this.pilaDeshacer.apilar({ tipo: "agregar", mascota, atencion });
    // Regla: cualquier acción nueva vacía la pila de rehacer
    this.pilaRehacer = new Pila();
  }

  eliminar(mascota, condicion) {
    const historial = this.registro.obtenerHistorial(mascota);
    if (!historial) return null;

    const eliminado = historial.eliminar(condicion);
    if (eliminado !== null) {
      this.pilaDeshacer.apilar({ tipo: "eliminar", mascota, atencion: eliminado });
      this.pilaRehacer = new Pila();
    }
    return eliminado;
  }

  deshacer() {
    if (this.pilaDeshacer.estaVacia()) {
      return null;
    }

    const accion = this.pilaDeshacer.desapilar();
    if (accion.tipo === "agregar") {
      const historial = this.registro.obtenerHistorial(accion.mascota);
      if (historial) {
        historial.eliminar((a) => a === accion.atencion);
      }
    } else if (accion.tipo === "eliminar") {
      this.registro.registrarAtencion(accion.mascota, accion.atencion);
    }

    this.pilaRehacer.apilar(accion);
    return accion;
  }

  rehacer() {
    if (this.pilaRehacer.estaVacia()) {
      return null;
    }

    const accion = this.pilaRehacer.desapilar();
    if (accion.tipo === "agregar") {
      this.registro.registrarAtencion(accion.mascota, accion.atencion);
    } else if (accion.tipo === "eliminar") {
      const historial = this.registro.obtenerHistorial(accion.mascota);
      if (historial) {
        historial.eliminar((a) => a === accion.atencion);
      }
    }

    this.pilaDeshacer.apilar(accion);
    return accion;
  }
}

module.exports = Editor;