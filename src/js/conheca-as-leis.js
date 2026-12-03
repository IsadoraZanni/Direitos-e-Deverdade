"use strict";

// A busca e os filtros alteram apenas a exibição dos cards já presentes no HTML.

// Referências aos elementos do formulário, mensagens de status e cards das leis
const formularioBusca = document.getElementById("formulario-busca");
const campoBusca = document.getElementById("busca-leis");
const filtroCategoria = document.getElementById("filtro-categoria");
const botaoLimpar = document.getElementById("limpar-busca");
const resultadoBusca = document.getElementById("resultado-busca");
const nenhumResultado = document.getElementById("nenhum-resultado");
const cardsLeis = document.querySelectorAll('[data-card="lei"]');

// Remove acentos, converte para minúsculas e limpa espaços extras.
// Assim, "constituicao" também encontra "Constituição".
function normalizarTexto(texto) {
    return texto.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
}

// Filtra os cards visíveis combinando o termo digitado e a categoria escolhida
function filtrarLeis() {
    if (!campoBusca || !filtroCategoria || !resultadoBusca || !nenhumResultado) return;
    const busca = normalizarTexto(campoBusca.value);
    const categoria = filtroCategoria.value;
    let quantidade = 0;

    // Percorre cada card para verificar se corresponde à busca e à categoria
    cardsLeis.forEach(function (card) {
        const texto = normalizarTexto(card.textContent);
        const correspondeBusca = texto.includes(busca);
        const correspondeCategoria = categoria === "todos" || card.dataset.categoria === categoria;
        const mostrar = correspondeBusca && correspondeCategoria;

        card.hidden = !mostrar;
        if (mostrar) {
            quantidade += 1;
        }
    });

    // Atualiza o texto de status e exibe ou oculta o aviso de nenhum resultado
    resultadoBusca.textContent = quantidade === 1
        ? "1 tema encontrado."
        : quantidade + " temas encontrados.";
    nenhumResultado.hidden = quantidade > 0;
}

// Inicializa o formulário e configura os eventos de busca, filtro e limpeza
if (formularioBusca) {
    formularioBusca.hidden = false;
    resultadoBusca.hidden = false;
    filtrarLeis();

    // Evita o recarregamento da página ao enviar o formulário
    formularioBusca.addEventListener("submit", function (evento) {
        evento.preventDefault();
        filtrarLeis();
    });

    // Atualiza a filtragem em tempo real ao digitar ou trocar de categoria
    campoBusca.addEventListener("input", filtrarLeis);
    filtroCategoria.addEventListener("change", filtrarLeis);

    // Reseta os campos de busca e devolve o foco ao input ao clicar em "Limpar"
    if (botaoLimpar) {
        botaoLimpar.addEventListener("click", function () {
            campoBusca.value = "";
            filtroCategoria.value = "todos";
            filtrarLeis();
            campoBusca.focus();
        });
    }
}