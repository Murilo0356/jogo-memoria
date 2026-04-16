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


