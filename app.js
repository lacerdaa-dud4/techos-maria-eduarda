const ClienteController = require('./src/controllers/ClienteController');
const OrdemServicoController = require('./src/controllers/OrdemServicoController');

// Instanciar os controladores
const clienteCtrl = new ClienteController();
const osCtrl = new OrdemServicoController();

console.log("=== SISTEMA TECHOS - TESTE DE FLUXO MVC ==_\n");

// 1. Cadastrar um cliente
const cliente1 = clienteCtrl.cadastrarCliente(1, "Ana Silva", "(11) 98765-4321", "ana@email.com");
console.log("Cliente Cadastrado com Sucesso:");
console.log(cliente1.exibirDetalhes());

// 2. Abrir uma Ordem de Serviço para esse cliente
const novaOS = osCtrl.abrirOrdemServico(101, cliente1.id, "Notebook Dell Inspiron", "Não liga / Tela preta", 350.00);
console.log("\nOrdem de Serviço Aberta:");
console.log(novaOS.exibirResumo());

// 3. Atualizar o status da OS
osCtrl.atualizarStatusOS(101, "Em Andamento");
console.log("\nApós atualização de status:");
console.log(novaOS.exibirResumo());