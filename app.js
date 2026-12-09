const express = require('express');
const AuthController = require('./src/controllers/AuthController');
const autenticarToken = require('./src/middlewares/authMiddleware');

const app = express();
app.use(express.json());

// Rotas públicas de autenticação
app.post('/api/auth/register', AuthController.registar);
app.post('/api/auth/login', AuthController.login);

// Rota protegida com JWT
app.get('/api/os', autenticarToken, (req, res) => {
    res.json({
        mensagem: 'Acesso autorizado às Ordens de Serviço',
        usuario: req.usuario
    });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Servidor TechOS a correr na porta ${PORT}`);
});