const formOS = document.getElementById('form-os');
const listaOS = document.getElementById('lista-os');
let contadorOS = 102; // Começa em 102 porque a 101 já está na lista

formOS.addEventListener('submit', function(event) {
    event.preventDefault(); // Evita que a página recarregue

    // Capturar os valores digitados no formulário
    const cliente = document.getElementById('cliente').value;
    const equipamento = document.getElementById('equipamento').value;
    const defeito = document.getElementById('defeito').value;
    const valor = parseFloat(document.getElementById('valor').value).toFixed(2);

    // Criar um novo item na lista visual
    const novoItem = document.createElement('li');
    novoItem.innerHTML = `<strong>OS #${contadorOS}</strong> - ${equipamento} (Cliente: ${cliente}) | Defeito: ${defeito} | Status: <em>Aberta</em> | R$ ${valor}`;

    listaOS.appendChild(novoItem);
    contadorOS++;

    // Limpar os campos do formulário
    formOS.reset();
});