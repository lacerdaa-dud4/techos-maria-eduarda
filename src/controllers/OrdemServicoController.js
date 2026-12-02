const OrdemServico = require('../models/OrdemServico');

class OrdemServicoController {
    constructor() {
        this.ordensServico = [];
    }

    abrirOrdemServico(id, clienteId, equipamento, defeito, valor) {
        const novaOS = new OrdemServico(id, clienteId, equipamento, defeito, 'Aberta', valor);
        this.ordensServico.push(novaOS);
        return novaOS;
    }

    listarOrdensServico() {
        return this.ordensServico;
    }

    atualizarStatusOS(id, novoStatus) {
        const os = this.ordensServico.find(ordem => ordem.id === id);
        if (os) {
            os.atualizarStatus(novoStatus);
            return true;
        }
        return false;
    }
}

module.exports = OrdemServicoController;