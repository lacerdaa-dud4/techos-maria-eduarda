const formOS = document.getElementById('form-os');
const listaOS = document.getElementById('lista-os');

// Carregar dados guardados no localStorage ou iniciar com uma OS de exemplo
let ordensServico = JSON.parse(localStorage.getItem('techos_ordens')) || [
    {
        id: 101,
        cliente: 'Ana Silva',
        equipamento: 'Notebook Dell Inspiron',
        defeito: 'Não liga / Tela preta',
        valor: '350.00',
        status: 'Em Andamento'
    }
];

// Guardar o array atualizado no localStorage
function salvarDados() {
    localStorage.setItem('techos_ordens', JSON.stringify(ordensServico));
}

// Desenhar todas as OS no ecrã
function renderizarLista() {
    listaOS.innerHTML = '';

    ordensServico.forEach(os => {
        const novoItem = document.createElement('li');
        if (os.status === 'Concluída') {
            novoItem.classList.add('os-concluida');
        }

        const botoesHTML = os.status !== 'Concluída'
            ? `<div class="acoes-os">
                   <button type="button" class="btn-status" onclick="alterarStatus(${os.id}, 'Em Andamento')">Iniciar</button>
                   <button type="button" class="btn-concluir" onclick="alterarStatus(${os.id}, 'Concluída')">Concluir</button>
               </div>`
            : '';

        novoItem.innerHTML = `
            <div>
                <strong>OS #${os.id}</strong> - ${os.equipamento} (Cliente: ${os.cliente})<br>
                <small>Defeito: ${os.defeito} | Status: <em class="status-texto">${os.status}</em> | R$ ${os.valor}</small>
            </div>
            ${botoesHTML}
        `;

        listaOS.appendChild(novoItem);
    });
}

// Atualizar o estado de uma OS pelo ID e guardar
function alterarStatus(id, novoStatus) {
    const os = ordensServico.find(item => item.id === id);
    if (os) {
        os.status = novoStatus;
        salvarDados();
        renderizarLista();
    }
}

// Adicionar nova OS através do formulário
formOS.addEventListener('submit', function(event) {
    event.preventDefault();

    const proximoId = ordensServico.length > 0
        ? Math.max(...ordensServico.map(o => o.id)) + 1
        : 101;

    const novaOS = {
        id: proximoId,
        cliente: document.getElementById('cliente').value,
        equipamento: document.getElementById('equipamento').value,
        defeito: document.getElementById('defeito').value,
        valor: parseFloat(document.getElementById('valor').value).toFixed(2),
        status: 'Aberta'
    };

    ordensServico.push(novaOS);
    salvarDados();
    renderizarLista();
    formOS.reset();
});

// Inicializar a lista ao abrir a página
renderizarLista();