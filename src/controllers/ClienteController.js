const Cliente = require('../models/Cliente');

class ClienteController {
    constructor() {
        this.clientes = [];
    }

    cadastrarCliente(id, nome, telefone, email) {
        const novoCliente = new Cliente(id, nome, telefone, email);
        this.clientes.push(novoCliente);
        return novoCliente;
    }

    listarClientes() {
        return this.clientes;
    }
}

module.exports = ClienteController;