# Matriz de Stack Tecnológica — TechOS

Este documento apresenta a matriz comparativa e a justificativa técnica das tecnologias selecionadas para o desenvolvimento da arquitetura cliente-servidor em 3 camadas do sistema TechOS.

## 1. Matriz Comparativa das Camadas

| Camada | Tecnologia Escolhida | Alternativa Avaliada | Critério de Decisão |
| :--- | :--- | :--- | :--- |
| **Frontend** | HTML5, CSS3, JavaScript (ES6+) | React / Vue.js | Leveza, carregamento nativo rápido no navegador e domínio directo da manipulação do DOM sem sobrecarga de build. |
| **Backend (API)** | Node.js (Express) / PHP 8+ (XAMPP) | Java Spring Boot / Python Django | Alta velocidade de desenvolvimento RESTful, excelente integração com JSON e suporte nativo no ambiente local do laboratório. |
| **Banco de Dados** | MySQL 8.0 | PostgreSQL / MongoDB | Modelo relacional robusto ideal para integridade referencial entre Clientes, Equipamentos e Ordens de Serviço. |
| **Autenticação** | JWT (JSON Web Token) + Bcrypt | Sessões Tradicionais / MD5 | Segurança stateless para APIs RESTful e proteção criptográfica forte contra ataques de força bruta. |

## 2. Justificativa Arquitetural
A combinação escolhida atende integralmente aos Requisitos Não Funcionais definidos na ISO 25010 (`RNF.md`), garantindo:
* **Desempenho:** Respostas da API abaixo de 300ms graças à leveza das consultas SQL indexadas e payloads JSON enxutos.
* **Manutenibilidade:** Separação clara de responsabilidades por meio do padrão arquitetural **MVC (Model-View-Controller)**.
* **Portabilidade e Deploy:** Facilidade de execução tanto em ambiente local (XAMPP/Node) quanto em serviços modernos de hospedagem em nuvem.
