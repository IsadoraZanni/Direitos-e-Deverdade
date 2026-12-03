"use strict";

// Gabarito e referências locais: nenhuma resposta é enviada pela internet.
const gabarito = [
    {
        "resposta": 0,
        "explicacao": "A Constituição diz que jovens de 16 e 17 anos podem tirar o título e votar, mas não são obrigados.",
        "link": "leis/constituicao.html",
        "lei": "Constituição Federal"
    },
    {
        "resposta": 1,
        "explicacao": "O artigo 53 do ECA garante que o estudante possa questionar a avaliação e pedir que a direção ou outro responsável da escola reveja a decisão.",
        "link": "leis/eca.html",
        "lei": "Estatuto da Criança e do Adolescente"
    },
    {
        "resposta": 2,
        "explicacao": "Para ser considerado bullying, é preciso haver intenção de intimidar e repetição. Mesmo uma agressão isolada deve ser levada a sério.",
        "link": "leis/bullying.html",
        "lei": "Proteção contra o bullying"
    },
    {
        "resposta": 1,
        "explicacao": "O artigo 7º exige que os serviços digitais adotem configurações de privacidade e segurança desde o começo.",
        "link": "leis/eca-digital.html",
        "lei": "ECA Digital"
    },
    {
        "resposta": 0,
        "explicacao": "O artigo 49 permite desistir de compras feitas fora da loja física em até sete dias. O prazo começa na assinatura ou no recebimento do produto ou serviço.",
        "link": "leis/consumidor.html",
        "lei": "Código de Defesa do Consumidor"
    },
    {
        "resposta": 2,
        "explicacao": "A Lei Brasileira de Inclusão proíbe escolas particulares de cobrar a mais pelos recursos de inclusão previstos no artigo 28.",
        "link": "leis/inclusao.html",
        "lei": "Lei Brasileira de Inclusão"
    },
    {
        "resposta": 1,
        "explicacao": "Ofensas raciais são graves. Ofereça apoio, preserve registros com cuidado e procure um adulto de confiança e os serviços competentes.",
        "link": "leis/combate-ao-racismo.html",
        "lei": "Combate ao racismo"
    },
    {
        "resposta": 2,
        "explicacao": "A Lei Maria da Penha reconhece cinco formas de violência: física, psicológica, sexual, patrimonial e moral. Não é preciso esperar uma agressão física para pedir ajuda.",
        "link": "leis/maria-da-penha.html",
        "lei": "Lei Maria da Penha"
    }
];

// Referências aos elementos do formulário, botões e áreas de resultado do quiz
const formularioQuiz = document.getElementById("formulario-quiz");
const botaoCorrigir = document.getElementById("corrigir-quiz");
const botaoReiniciar = document.getElementById("reiniciar-quiz");
const statusQuiz = document.getElementById("quiz-status");
const resultadoQuiz = document.getElementById("quiz-resultado");
const pontuacaoQuiz = document.getElementById("quiz-pontuacao");
const mensagemQuiz = document.getElementById("quiz-mensagem");
let quizCorrigido = false;

// Conta as perguntas respondidas sem corrigir antes da hora.
function atualizarProgresso() {
    if (quizCorrigido) {
        return;
    }

    const respondidas = formularioQuiz.querySelectorAll('input[type="radio"]:checked').length;
    statusQuiz.textContent = respondidas + " de " + gabarito.length + " perguntas respondidas.";
    statusQuiz.classList.remove("tem-aviso");
}

// Valida se tudo foi respondido, corrige cada questão e exibe o resultado final
function corrigirQuiz(evento) {
    evento.preventDefault();
    if (quizCorrigido) {
        return;
    }

    let primeiraSemResposta = null;
    let faltam = 0;

    // Primeiro, verifica se todas as perguntas foram respondidas.
    gabarito.forEach(function (item, indice) {
        const numero = indice + 1;
        const questao = document.getElementById("questao-" + numero);
        const selecionada = formularioQuiz.querySelector('input[name="questao-' + numero + '"]:checked');
        questao.classList.toggle("sem-resposta", !selecionada);
        if (!selecionada) {
            faltam += 1;
            if (!primeiraSemResposta) {
                primeiraSemResposta = questao.querySelector("input");
            }
        }
    });

    // Se houver questões em branco, avisa o usuário e foca na primeira pendente
    if (faltam > 0) {
        statusQuiz.textContent = "Faltam " + faltam + " pergunta(s). Marque uma alternativa em cada uma antes de conferir.";
        statusQuiz.classList.add("tem-aviso");
        primeiraSemResposta.focus();
        return;
    }

    // Depois, corrige e monta uma explicação para cada pergunta.
    let acertos = 0;
    gabarito.forEach(function (item, indice) {
        const numero = indice + 1;
        const selecionada = formularioQuiz.querySelector('input[name="questao-' + numero + '"]:checked');
        const acertou = Number(selecionada.value) === item.resposta;
        const feedback = document.getElementById("feedback-" + numero);
        const alternativaCorreta = document.getElementById("questao-" + numero + "-opcao-" + item.resposta);
        const titulo = document.createElement("strong");
        const resposta = document.createElement("p");
        const explicacao = document.createElement("p");
        const link = document.createElement("a");

        if (acertou) {
            acertos += 1;
        }
        titulo.textContent = acertou ? "Você acertou!" : "Vamos entender essa resposta.";
        resposta.textContent = "Resposta correta: " + alternativaCorreta.nextElementSibling.textContent;
        explicacao.textContent = item.explicacao;
        link.textContent = "Revisar: " + item.lei + " →";
        link.href = item.link;

        feedback.textContent = "";
        feedback.append(titulo, resposta, explicacao, link);
        feedback.classList.toggle("resposta-incorreta", !acertou);
        feedback.hidden = false;
    });

    // Bloqueia alterações nas respostas e exibe o placar final
    quizCorrigido = true;
    formularioQuiz.querySelectorAll('input[type="radio"]').forEach(function (campo) {
        campo.disabled = true;
    });
    botaoCorrigir.disabled = true;
    statusQuiz.classList.remove("tem-aviso");
    statusQuiz.textContent = "Quiz corrigido. As explicações estão abaixo de cada pergunta.";
    pontuacaoQuiz.textContent = acertos + " de " + gabarito.length + " acertos";
    if (acertos === gabarito.length) {
        mensagemQuiz.textContent = "Você acertou todas! Continue conhecendo seus direitos.";
    } else if (acertos >= 5) {
        mensagemQuiz.textContent = "Você reconheceu várias situações. Leia as explicações das perguntas que errou.";
    } else {
        mensagemQuiz.textContent = "Tudo bem errar. Leia as explicações e tente novamente quando quiser.";
    }
    resultadoQuiz.hidden = false;
    resultadoQuiz.focus();
}

// Limpa todas as marcações, esconde os feedbacks e libera o quiz para nova tentativa
function reiniciarQuiz() {
    formularioQuiz.reset();
    quizCorrigido = false;
    formularioQuiz.querySelectorAll('input[type="radio"]').forEach(function (campo) {
        campo.disabled = false;
    });
    formularioQuiz.querySelectorAll(".quiz-questao").forEach(function (questao) {
        questao.classList.remove("sem-resposta");
    });
    formularioQuiz.querySelectorAll(".quiz-feedback").forEach(function (feedback) {
        feedback.hidden = true;
        feedback.textContent = "";
        feedback.classList.remove("resposta-incorreta");
    });
    botaoCorrigir.disabled = false;
    resultadoQuiz.hidden = true;
    atualizarProgresso();
    const primeiroCampo = formularioQuiz.querySelector("input");
    if (primeiroCampo) primeiroCampo.focus();
}

// Exibe o formulário quando o JavaScript está ativo e vincula os eventos
if (formularioQuiz) {
    formularioQuiz.hidden = false;
    atualizarProgresso();
    formularioQuiz.addEventListener("change", function (evento) {
        const questao = evento.target.closest(".quiz-questao");
        if (questao) questao.classList.remove("sem-resposta");
        atualizarProgresso();
    });
    formularioQuiz.addEventListener("submit", corrigirQuiz);
    if (botaoReiniciar) {
        botaoReiniciar.addEventListener("click", reiniciarQuiz);
    }
}