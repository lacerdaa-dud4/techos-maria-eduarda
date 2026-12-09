const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const JWT_SECRET = process.env.JWT_SECRET || 'segredo_temporario_techos';

// Lista temporária em memória para testes antes da base de dados
const usuarios = [];

class AuthController {
    static async registar(req, res) {
        try {
            const { nome, email, senha } = req.body;
            if (!nome || !email || !senha) {
                return res.status(400).json({ erro: 'Nome, e-mail e senha são obrigatórios.' });
            }

            const jaExiste = usuarios.find(u => u.email === email);
            if (jaExiste) {
                return res.status(409).json({ erro: 'E-mail já registado.' });
            }

            const senhaHash = await bcrypt.hash(senha, 10);
            const novoUsuario = {
                id: usuarios.length + 1,
                nome,
                email,
                senhaHash
            };

            usuarios.push(novoUsuario);
            return res.status(201).json({
                mensagem: 'Utilizador criado com sucesso.',
                usuario: { id: novoUsuario.id, nome: novoUsuario.nome, email: novoUsuario.email }
            });
        } catch (error) {
            return res.status(500).json({ erro: 'Erro ao registar utilizador.' });
        }
    }

    static async login(req, res) {
        try {
            const { email, senha } = req.body;
            const usuario = usuarios.find(u => u.email === email);

            if (!usuario) {
                return res.status(401).json({ erro: 'Credenciais inválidas.' });
            }

            const senhaValida = await bcrypt.compare(senha, usuario.senhaHash);
            if (!senhaValida) {
                return res.status(401).json({ erro: 'Credenciais inválidas.' });
            }

            const token = jwt.sign(
                { id: usuario.id, email: usuario.email },
                JWT_SECRET,
                { expiresIn: '2h' }
            );

            return res.json({ token });
        } catch (error) {
            return res.status(500).json({ erro: 'Erro ao efetuar login.' });
        }
    }
}

module.exports = AuthController;