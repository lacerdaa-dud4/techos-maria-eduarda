class OrdemServico {
    constructor(id, clienteId, equipamento, defeito, status = 'Aberta', valor = 0) {
        this.id = id;
        this.clienteId = clienteId;
        this.equipamento = equipamento;
        this.defeito = defeito;
        this.status = status;
        this.valor = valor;
    }

    atualizarStatus(novoStatus) {
        this.status = novoStatus;
    }

    exibirResumo() {
        return `OS #${this.id} | Equipamento: ${this.equipamento} | Status: ${this.status} | Valor: R$ ${this.valor.toFixed(2)}`;
    }
}

module.exports = OrdemServico;