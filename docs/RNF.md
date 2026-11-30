# Requisitos Não Funcionais (RNF) — TechOS

**RNF01 [Desempenho]:** Os endpoints da API devem responder em até 250ms sob uma carga de 50 requisições simultâneas.

**RNF02 [Segurança OWASP]:** As senhas dos usuários devem ser armazenadas utilizando hash criptográfico seguro (bcrypt ou password_hash com custo >= 10).

**RNF03 [Segurança JWT]:** As rotas privadas da API exigem token Bearer JWT válido com tempo de expiração estipulado em 8 horas.

**RNF04 [Acessibilidade WCAG 2.1]:** A interface web deve manter um contraste mínimo de 4.5:1 nas cores principais e permitir navegação completa via teclado.

**RNF05 [Confiabilidade]:** O banco de dados MySQL deve manter rotinas de backup diário automatizadas para evitar perda de dados de ordens de serviço.

**RNF06 [Manutenibilidade]:** O código-fonte backend deve seguir rigorosamente o padrão arquitetural MVC, separando responsabilidades de dados, lógica e interface.

**RNF07 [Compatibilidade]:** O frontend da aplicação deve rodar nativamente em todos os navegadores modernos (Chrome, Firefox, Edge) sem quebras de layout.

**RNF08 [Portabilidade]:** O ambiente de desenvolvimento deve ser totalmente compatível com Windows, Linux e macOS utilizando XAMPP e Node.js/PHP.
