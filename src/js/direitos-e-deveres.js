"use strict";

// Cada botão controla o conteúdo indicado em seu atributo aria-controls.
// Sem JavaScript, os textos e as imagens continuam visíveis.

// Seleciona todos os botões de expandir/recolher dos marcos históricos
const botoesEventos = document.querySelectorAll("[data-botao-evento]");

// Configura o comportamento interativo de cada item da linha do tempo
botoesEventos.forEach(function (botao) {
    const idConteudo = botao.getAttribute("aria-controls");
    const conteudo = document.getElementById(idConteudo);
    const item = botao.closest(".linha-tempo-item");
    const textoBotao = botao.querySelector(".evento-botao-texto");
    const sinal = botao.querySelector(".evento-sinal");

    // Garante que os elementos necessários existem antes de continuar
    if (!conteudo || !item) {
        return;
    }

    // Alterna a visibilidade, os atributos de acessibilidade e o texto/sinal do botão
    function atualizarEvento(aberto) {
        conteudo.hidden = !aberto;
        botao.setAttribute("aria-expanded", String(aberto));
        item.classList.toggle("esta-aberto", aberto);
        if (textoBotao) textoBotao.textContent = aberto ? "Recolher evento" : "Explorar evento";
        if (sinal) sinal.textContent = aberto ? "−" : "+";
    }

    // Exibe o botão e inicia cada marco recolhido por padrão.
    // Cada marco pode ser aberto de forma independente.
    botao.hidden = false;
    atualizarEvento(false);

    // Alterna entre abrir e fechar ao clicar no botão do evento
    botao.addEventListener("click", function () {
        const aberto = botao.getAttribute("aria-expanded") === "true";
        atualizarEvento(!aberto);
    });
});