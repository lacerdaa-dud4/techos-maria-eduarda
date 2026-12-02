const formOS = document.getElementById('form-os');
const listaOS = document.getElementById('lista-os');
let contadorOS = 102;

// Função para avançar o status de qualquer item da lista
function alterarStatus(botao, novoStatus) {
    const itemLi = botao.closest('li');
    const spanStatus = itemLi.querySelector('.status-texto');
    spanStatus.textContent = novoStatus;

    if (novoStatus === 'Concluída') {
        itemLi.classList.add('os-concluida');
        botao.parentElement.remove(); // Remove os botões após concluir
    }
}

formOS.addEventListener('submit', function(event) {
    event.preventDefault();

    const cliente = document.getElementById('cliente').value;
    const equipamento = document.getElementById('equipamento').value;
    const defeito = document.getElementById('defeito').value;
    const valor = parseFloat(document.getElementById('valor').value).toFixed(2);

    const novoItem = document.createElement('li');
    novoItem.innerHTML = `
        <div>
            <strong>OS #${contadorOS}</strong> - ${equipamento} (Cliente: ${cliente})<br>
            <small>Defeito: ${defeito} | Status: <em class="status-texto">Aberta</em> | R$ ${valor}</small>
        </div>
        <div class="acoes-os">
            <button type="button" class="btn-status" onclick="alterarStatus(this, 'Em Andamento')">Iniciar</button>
            <button type="button" class="btn-concluir" onclick="alterarStatus(this, 'Concluída')">Concluir</button>
        </div>
    `;

    listaOS.appendChild(novoItem);
    contadorOS++;
    formOS.reset();
});