import * as Theme from "./theme.js";
import { iniciarJogo } from "./game.js";

document.addEventListener("DOMContentLoaded", () => {
    Theme.iniciarTema();

    const btnAlterarTema = document.getElementById("btnAlterarTema");
    btnAlterarTema.onclick = Theme.alterarTema;

    iniciarJogo();
});