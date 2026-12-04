import { criarOrdemServico, listarOrdensServico } from './services/api.js';
const formOS = document.getElementById('form-os');
const listaOS = document.getElementById('lista-os');
const inputPesquisa = document.getElementById('input-pesquisa');
const filtroStatus = document.getElementById('filtro-status');
const inputIdEdicao = document.getElementById('os-id-edicao');
const btnSubmitOS = document.getElementById('btn-submit-os');

// Elementos do Dashboard
const statTotal = document.getElementById('stat-total');
const statAbertas = document.getElementById('stat-abertas');
const statAndamento = document.getElementById('stat-andamento');
const statConcluidas = document.getElementById('stat-concluidas');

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

function atualizarDashboard() {
    const total = ordensServico.length;
    const abertas = ordensServico.filter(o => o.status === 'Aberta').length;
    const andamento = ordensServico.filter(o => o.status === 'Em Andamento').length;
    const concluidas = ordensServico.filter(o => o.status === 'Concluída').length;

    statTotal.textContent = total;
    statAbertas.textContent = abertas;
    statAndamento.textContent = andamento;
    statConcluidas.textContent = concluidas;
}

function renderizarLista() {
    listaOS.innerHTML = '';
    atualizarDashboard();

    const termoPesquisa = inputPesquisa.value.toLowerCase();
    const statusSelecionado = filtroStatus.value;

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

        const botoesStatusHTML = os.status !== 'Concluída'
            ? `<button type="button" class="btn-status" onclick="alterarStatus(${os.id}, 'Em Andamento')">Iniciar</button>
               <button type="button" class="btn-concluir" onclick="alterarStatus(${os.id}, 'Concluída')">Concluir</button>`
            : '';

        novoItem.innerHTML = `
            <div>
                <strong>OS #${os.id}</strong> - ${os.equipamento} (Cliente: ${os.cliente})<br>
                <small>Defeito: ${os.defeito} | Status: <em class="status-texto">${os.status}</em> | R$ ${os.valor}</small>
            </div>
            <div class="acoes-os">
                ${botoesStatusHTML}
                <button type="button" class="btn-editar" onclick="editarOS(${os.id})" style="background-color: #f59e0b; color: white; border: none; padding: 0.4rem 0.7rem; border-radius: 5px; cursor: pointer; font-size: 0.85rem;">Editar</button>
                <button type="button" class="btn-excluir" onclick="excluirOS(${os.id})" style="background-color: #ef4444; color: white; border: none; padding: 0.4rem 0.7rem; border-radius: 5px; cursor: pointer; font-size: 0.85rem;">Excluir</button>
            </div>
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

function editarOS(id) {
    const os = ordensServico.find(item => item.id === id);
    if (os) {
        inputIdEdicao.value = os.id;
        document.getElementById('cliente').value = os.cliente;
        document.getElementById('equipamento').value = os.equipamento;
        document.getElementById('defeito').value = os.defeito;
        document.getElementById('valor').value = os.valor;

        btnSubmitOS.textContent = `Guardar Alterações (OS #${os.id})`;
        btnSubmitOS.style.backgroundColor = '#f59e0b';
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
}

function excluirOS(id) {
    if (confirm(`Tens a certeza que pretendes eliminar a OS #${id}?`)) {
        ordensServico = ordensServico.filter(item => item.id !== id);
        salvarDados();
        renderizarLista();
    }
}

formOS.addEventListener('submit', function(event) {
    event.preventDefault();

    const idEditando = inputIdEdicao.value;

    if (idEditando) {
        // Atualizar OS existente
        const index = ordensServico.findIndex(o => o.id === parseInt(idEditando));
        if (index !== -1) {
            ordensServico[index].cliente = document.getElementById('cliente').value;
            ordensServico[index].equipamento = document.getElementById('equipamento').value;
            ordensServico[index].defeito = document.getElementById('defeito').value;
            ordensServico[index].valor = parseFloat(document.getElementById('valor').value).toFixed(2);
        }

        // Repor formulário para o modo de criação
        inputIdEdicao.value = '';
        btnSubmitOS.textContent = 'Abrir Ordem de Serviço';
        btnSubmitOS.style.backgroundColor = '';
    } else {
        // Criar nova OS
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
    }

    salvarDados();
    renderizarLista();
    formOS.reset();
});

inputPesquisa.addEventListener('input', renderizarLista);
filtroStatus.addEventListener('change', renderizarLista);

renderizarLista();