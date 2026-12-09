# Sistema TechOS - Maria Eduarda da Silva Lacerda

## Arquitetura do Sistema
O sistema TechOS utiliza uma arquitetura cliente-servidor em 3 camadas:
- **Frontend:** HTML5, CSS3 e JavaScript no navegador.
- **Backend (API):** Node.js ou PHP gerindo as regras de negócio.
- **Banco de Dados:** Servidor MySQL conectado via TCP na porta 3306.

![Arquitetura TechOS](./docs/arquitetura-techos.png.png)

- Desenvolvimento da branch de modelos de domínio.

## Banco de Dados e DER

* **Script de Criação:** `docs/schema.sql`
* **Dados Iniciais (Seed):** `docs/seed.sql`
* **Diagrama Entidade-Relacionamento:**

![Diagrama DER TechOS](./docs/der-techos.png)

## Como Executar o Projeto

1. Instala as dependências: `npm install`
2. Executa `docs/schema.sql` e `docs/seed.sql` no MySQL Workbench.
3. Inicia o servidor: `node app.js`
4. Abre a interface web (`src/views/index.html`) com `npx serve src/views`.

## Documentação da API (OpenAPI 3.0)

```yaml
openapi: 3.0.3
info:
  title: TechOS API
  version: 1.0.0
  description: Endpoints de autenticação e gestão de Ordens de Serviço.
servers:
  - url: http://localhost:3000
paths:
  /api/auth/register:
    post:
      summary: Regista um novo utilizador
      responses:
        '201':
          description: Utilizador criado com sucesso
  /api/auth/login:
    post:
      summary: Autentica utilizador e gera token JWT
      responses:
        '200':
          description: Token JWT gerado
  /api/os:
    get:
      summary: Lista Ordens de Serviço (requer Bearer Token JWT)
      security:
        - bearerAuth: []
      responses:
        '200':
          description: Lista retornada com sucesso
components:
  securitySchemes:
    bearerAuth:
      type: http
      scheme: bearer
      bearerFormat: JWT