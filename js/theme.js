export function iniciarTema() {
    const tema = localStorage.getItem("tema") || "light";
    document.documentElement.setAttribute("data-theme", tema);
}

export function alterarTema() {
    const temaAtual = localStorage.getItem("tema") || "light";
    const novoTema = temaAtual === "light" ? "dark" : "light";

    document.documentElement.setAttribute("data-theme", novoTema);
    localStorage.setItem("tema", novoTema);
}