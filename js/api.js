import { URL, PALAVRAS } from "./config.js";

export async function buscarPalavras(quantidade = 6) {
    try {
        const response = await fetch(`${URL}/api/palavras.php?quantidade=${quantidade}`);

        if (!response.ok) {
            throw new Error(`Erro ${response.status}`);
        }

        const palavras = await response.json();
        return Array.isArray(palavras) && palavras.length > 0 ? palavras : PALAVRAS;
    } catch (error) {
        console.log("Erro ao buscar palavras:", error);
        return PALAVRAS;
    }
}

export async function salvarPartida(partida) {
    try {
        const response = await fetch(`${URL}/api/salvar.php`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(partida),
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(`Erro ${response.status}: ${data.erro || "Falha ao salvar"}`);
        }

        return data;
    } catch (error) {
        console.log("Erro ao salvar partida:", error);
        throw error;
    }
}

export async function buscarRanking() {
    try {
        const response = await fetch(`${URL}/api/ranking.php`);

        if (!response.ok) {
            throw new Error(`Erro ${response.status}`);
        }

        const data = await response.json();
        return data.ranking || [];
    } catch (error) {
        console.log("Erro ao buscar ranking:", error);
        return [];
    }
}