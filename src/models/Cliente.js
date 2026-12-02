class Cliente {
    constructor(id, nome, telefone, email) {
        this.id = id;
        this.nome = nome;
        this.telefone = telefone;
        this.email = email;
    }

    exibirDetalhes() {
        return `Cliente: ${this.nome} - Telefone: ${this.telefone}`;
    }
}

module.exports = Cliente;