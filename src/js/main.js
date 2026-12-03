"use strict"; // 
// Em telas pequenas, o menu pode ser aberto e fechado pelo botão.
// Sem JavaScript, os links continuam visíveis.

// Referências ao botão, à barra de navegação e à media query de largura
const botaoMenu = document.getElementById("botao-menu");
const navegacaoPrincipal = document.getElementById("navegacao-principal");
const telaPequena = window.matchMedia("(max-width: 820px)");

// Alterna entre o menu compacto (mobile) e o menu aberto (desktop) conforme o tamanho da tela
function ajustarMenu() {
    const menuCompacto = telaPequena.matches;
    botaoMenu.hidden = !menuCompacto;
    navegacaoPrincipal.hidden = menuCompacto;
    botaoMenu.setAttribute("aria-expanded", String(!menuCompacto));
}

// Ativa o controle do menu responsivo e os atalhos de teclado
if (botaoMenu && navegacaoPrincipal) {
    ajustarMenu();
    telaPequena.addEventListener("change", ajustarMenu);

    // Abre ou fecha o menu ao clicar no botão e move o foco para o primeiro link ao abrir
    botaoMenu.addEventListener("click", function () {
        const aberto = botaoMenu.getAttribute("aria-expanded") === "true";
        navegacaoPrincipal.hidden = aberto;
        botaoMenu.setAttribute("aria-expanded", String(!aberto));
        if (!aberto) {
            const primeiroLink = navegacaoPrincipal.querySelector("a");
            if (primeiroLink) primeiroLink.focus();
        }
    });

    // Fecha o menu móvel ao pressionar a tecla Escape e devolve o foco ao botão
    document.addEventListener("keydown", function (evento) {
        if (evento.key === "Escape" && telaPequena.matches && !navegacaoPrincipal.hidden) {
            navegacaoPrincipal.hidden = true;
            botaoMenu.setAttribute("aria-expanded", "false");
            botaoMenu.focus();
        }
    });
}