const btnReiniciar = document.getElementById("btnReiniciar");
const board = document.getElementById("board");

let palavras = ["DIV", "META", "HEADER", "JS", "FOOTER", "BODY"];
let primeira = null;
let segunda = null;
let tentativas = 0;
let bloqueado = false;

function iniciar() {
    board.innerHTML = "";

    let embaralhadas = embaralhar([...palavras, ...palavras]);

    embaralhadas.forEach((palavra) => {
        const card = document.createElement("button");
        card.className = "card";
        card.textContent = "?";
        card.dataset.palavra = palavra;

        card.onclick = () => virar(card);

        board.appendChild(card);
    });

    primeira = null;
    segunda = null;
    tentativas = 0;
    bloqueado = false;

    atualizarTentativas();
}

function virar(card) {
    if (bloqueado) return;
    if (card === primeira) return;
    if (card.classList.contains("acertou")) return;
    if (card.textContent !== "?") return;

    card.textContent = card.dataset.palavra;
    card.classList.add("selecionado");

    if (!primeira) {
        primeira = card;
        return;
    }

    segunda = card;
    tentativas++;
    atualizarTentativas();
    verificar();
}

function verificar() {
    if (primeira.dataset.palavra === segunda.dataset.palavra) {
        primeira.classList.remove("selecionado");
        segunda.classList.remove("selecionado");

        primeira.classList.add("acertou");
        segunda.classList.add("acertou");

        primeira.disabled = true;
        segunda.disabled = true;

        primeira = null;
        segunda = null;
    } else {
        bloqueado = true;

        setTimeout(() => {
            primeira.textContent = "?";
            segunda.textContent = "?";

            primeira.classList.remove("selecionado");
            segunda.classList.remove("selecionado");

            primeira = null;
            segunda = null;
            bloqueado = false;
        }, 700);
    }
}

function embaralhar(array) {
    for (let i = array.length - 1; i > 0; i--) {
        let j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }

    return array;
}

function atualizarTentativas() {
    const tentativasEl = document.getElementById("tentativas");
    if (tentativasEl) {
        tentativasEl.textContent = `Tentativas: ${tentativas}`;
    }
}

btnReiniciar.onclick = iniciar;

export function iniciarJogo() {
    iniciar();
}