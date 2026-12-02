const formOS = document.getElementById('form-os');
const listaOS = document.getElementById('lista-os');
const inputPesquisa = document.getElementById('input-pesquisa');
const filtroStatus = document.getElementById('filtro-status');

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

function salvarDados() {
    localStorage.setItem('techos_ordens', JSON.stringify(ordensServico));
}

function renderizarLista() {
    listaOS.innerHTML = '';

    const termoPesquisa = inputPesquisa.value.toLowerCase();
    const statusSelecionado = filtroStatus.value;

    // Filtrar ordens com base na pesquisa e no status selecionado
    const ordensFiltradas = ordensServico.filter(os => {
        const matchTexto = os.cliente.toLowerCase().includes(termoPesquisa) || 
                           os.equipamento.toLowerCase().includes(termoPesquisa);
        const matchStatus = statusSelecionado === 'Todas' || os.status === statusSelecionado;

        return matchTexto && matchStatus;
    });

    if (ordensFiltradas.length === 0) {
        listaOS.innerHTML = '<p style="text-align: center; color: #64748b; padding: 1rem;">Nenhuma ordem de serviço encontrada.</p>';
        return;
    }

    ordensFiltradas.forEach(os => {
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

function alterarStatus(id, novoStatus) {
    const os = ordensServico.find(item => item.id === id);
    if (os) {
        os.status = novoStatus;
        salvarDados();
        renderizarLista();
    }
}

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

// Eventos para escutar alterações na pesquisa e filtros
inputPesquisa.addEventListener('input', renderizarLista);
filtroStatus.addEventListener('change', renderizarLista);

// Inicializar a lista ao abrir a página
renderizarLista();