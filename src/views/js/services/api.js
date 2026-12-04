// src/views/js/services/api.js

const API_URL = 'http://localhost:3000/api';

// Função para buscar todas as Ordens de Serviço
export async function listarOrdensServico() {
    try {
        const response = await fetch(`${API_URL}/os`);
        if (!response.ok) throw new Error('Erro ao carregar as Ordens de Serviço.');
        return await response.json();
    } catch (error) {
        console.error("Erro na API:", error);
        throw error;
    }
}

// Função para criar uma nova Ordem de Serviço
export async function criarOrdemServico(dados, token) {
    try {
        const response = await fetch(`${API_URL}/os`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify(dados)
        });

        if (!response.ok) throw new Error('Falha ao registar a Ordem de Serviço.');
        return await response.json();
    } catch (error) {
        console.error("Erro na API:", error);
        throw error;
    }
}