class Tiquetera {
    constructor({ id, nroTiquetera, cliente, saldo = 0, totalTransacciones = 0 }) {
    this.id = id;
    this.nroTiquetera = nroTiquetera;
    this.cliente = cliente;
    this.saldo = saldo;
    this.totalTransacciones = totalTransacciones;
    this.observaciones = observaciones;
    }
}

module.exports = Tiquetera;
