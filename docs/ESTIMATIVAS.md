# Estimativas de Backlog — TechOS (Planning Poker)

As estimativas abaixo foram dimensionadas utilizando a escala de Fibonacci (1, 2, 3, 5, 8, 13) para mensurar a complexidade técnica, o esforço de codificação e o risco de cada User Story do projeto TechOS.

| ID da US | Funcionalidade / História de Usuário | Story Points (Fibonacci) | Justificativa Técnica |
| :--- | :--- | :---: | :--- |
| **US01** | Abertura de Ordem de Serviço | **5** | Envolve formulário completo com validações e gravação relacional no banco. |
| **US02** | Autenticação de Usuário (Login) | **8** | Requer hash criptográfico (bcrypt), geração de tokens JWT e segurança de rotas. |
| **US03** | Cadastro de Clientes | **2** | CRUD básico e direto de inserção e listagem de dados simples. |
| **US04** | Cadastro de Equipamentos | **3** | CRUD com vínculo de chave estrangeira associada a um cliente. |
| **US05** | Atualização de Status da OS | **3** | Regras de negócio simples para transição de estados da Ordem de Serviço. |
| **US06** | Relatórios de Atendimento | **5** | Consultas filtradas, junções de tabelas e agregação de dados no MySQL. |

## Cronograma Estimado pelas Sprints
* **Sprint 1 (Bloco 1):** Concepção, requisitos e planeamento (Encontros 01 a 10).
* **Sprint 2 (Bloco 2):** Estrutura POO, arquitetura MVC e padrões de projeto (Encontros 11 a 20).
* **Sprint 3 (Bloco 3):** Desenvolvimento do Frontend, API RESTful e segurança JWT (Encontros 21 a 30).
* **Sprint 4 (Bloco 4):** Modelagem MySQL, testes de carga, auditoria e deploy (Encontros 31 a 40).
