"use strict";

// Em telas pequenas, o menu pode ser aberto e fechado pelo botão.
// Sem JavaScript, os links continuam visíveis.

const botaoMenu = document.getElementById("botao-menu");
const navegacaoPrincipal = document.getElementById("navegacao-principal");
const telaPequena = window.matchMedia("(max-width: 820px)");

function ajustarMenu() {
    const menuCompacto = telaPequena.matches;
    botaoMenu.hidden = !menuCompacto;
    navegacaoPrincipal.hidden = menuCompacto;
    botaoMenu.setAttribute("aria-expanded", String(!menuCompacto));
}

if (botaoMenu && navegacaoPrincipal) {
    ajustarMenu();
    telaPequena.addEventListener("change", ajustarMenu);

    botaoMenu.addEventListener("click", function () {
        const aberto = botaoMenu.getAttribute("aria-expanded") === "true";
        navegacaoPrincipal.hidden = aberto;
        botaoMenu.setAttribute("aria-expanded", String(!aberto));
        if (!aberto) {
            const primeiroLink = navegacaoPrincipal.querySelector("a");
            if (primeiroLink) primeiroLink.focus();
        }
    });

    document.addEventListener("keydown", function (evento) {
        if (evento.key === "Escape" && telaPequena.matches && !navegacaoPrincipal.hidden) {
            navegacaoPrincipal.hidden = true;
            botaoMenu.setAttribute("aria-expanded", "false");
            botaoMenu.focus();
        }
    });
}
