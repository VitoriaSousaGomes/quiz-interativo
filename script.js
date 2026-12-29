// SELETORES DO DOM
// elementos das telas
const telaInicial = document.querySelector("#tela-inicial");
const telaPerguntas = document.querySelector("#tela-perguntas");
const telaResultado = document.querySelector("#tela-resultado");
const btnComecar = document.querySelector("#btn-comecar");
// elementos da tela de pergunta
const numeroPergunta = document.querySelector("#numero-pergunta");
const barraProgresso = document.querySelector("#progresso");
const txtPergunta = document.querySelector("#texto-pergunta");
const cAlternativas = document.querySelector(".alternativas");
const btnProxima = document.querySelector("#btn-proximo");
// elementos Feedback
const cFeedback = document.querySelector("#feedback");
const txtFeedback = document.querySelector("#texto-feedback");
const btnReiniciar = document.querySelector("#btn-reiniciar");
const pontuacaoFinal = document.querySelector("#pontuacao-final");
const totalAcertos = document.querySelector("#total-acertos");
const recorde = document.querySelector("#recorde");
// Botão das alternativas
const btnAlternativas = document.querySelectorAll(".alternativa");


/* Banco de perguntas:
Armazenará os enunciados, alternativas, respostas corretas e dificuldades*/
let perguntas = [ {
    //Primeira
    pergunta: "Qual é o maior planeta do Sistema Solar?",
    alternativas: ["A) Terra", "B) Marte", "C) Júpiter", "D) Vênus"],
    respostaCorreta: 2,
    dificuldade: "fácil",
    categoria: "Ciências"},

    {
    //Segunda
    pergunta: "Qual é o maior oceano do planeta Terra?",
    alternativas:["A) Oceano Atlântico", "B) Oceano Índico", "C) Oceano Ártico", "D) Oceano Pacífico"],
    respostaCorreta: 3,
    dificuldade: "fácil",
    categoria: "Geografia"},

    {
    //Terceira
    pergunta: "Qual civilização antiga construiu as pirâmides de Gizé?",
    alternativas:["A) Romanos", "B) Egípcios", "C) Gregos", "D) Persas"],
    respostaCorreta: 1,
    dificuldade: "fácil",
    categoria: "História"},

    {
    //Quarta
    pergunta: "Qual é o elemento químico representado pelo símbolo O?",
    alternativas:["A) Ouro", "B) Ósmio", "C) Oxigênio", "D) Prata"],
    respostaCorreta: 2,
    dificuldade: "média",
    categoria: "Ciências"},

    {
    //Quinta
    pergunta: "Quem é conhecido como o criador da World Wide Web?",
    alternativas:["A) Bill Gates", "B) Steve Jobs", "C) Tim Berners-Lee", "D) Mark Zuckerberg"],
    respostaCorreta: 2,
    dificuldade: "média",
    categoria: "Tecnologia"},

    {
    //Sexta
    pergunta: "Qual destes países possui o maior território?",
    alternativas:["A) Canadá", "B) China", "C) Estados Unidos", "D) Brasil"],
    respostaCorreta: 0,
    dificuldade: "média",
    categoria: "Geografia"},

    {
    //Sétima
    pergunta: "Quem pintou a obra Mona Lisa?",
    alternativas:["A) Vincent van Gogh", "B) Leonardo da Vinci", "C) Pablo Picasso", "D) Michelangelo"],
    respostaCorreta: 1,
    dificuldade: "média",
    categoria: "Artes e cultura"},

    {
    //Oitava
    pergunta: "Em qual país surgiu o judô?",
    alternativas:["A) China", "B) Coreia do Sul", "C) Japão", "D) Tailândia"],
    respostaCorreta: 2,
    dificuldade: "difícil",
    categoria: "Esportes"},

    {
    //Nona
    pergunta: "Qual é a unidade de medida da resistência elétrica?",
    alternativas:["A) Volt", "B) Ampere", "C) Watt", "D) Ohm"],
    respostaCorreta: 3,
    dificuldade: "difícil",
    categoria: "Ciências"},

    {
    //Décima
    pergunta: "Em qual ano ocorreu a queda do Muro de Berlim?",
    alternativas:["A) 1975", "B) 1989", "C) 1991", "D) 2001"],
    respostaCorreta: 1,
    dificuldade: "difícil",
    categoria: "História"},
];

// Estado do jogo
let indiceAtual = 0;
let pontuacao = 0;
let acertos = 0;
let respondida = false;

// Funções

// Reinicia os dados e inicia uma nova rodada
function iniciarQuiz() {
    indiceAtual = 0;
    pontuacao = 0;
    acertos = 0;

    // Troca de telas
    telaInicial.classList.add("oculta");
    telaResultado.classList.add("oculta");
    telaPerguntas.classList.remove("oculta");

    exibirPergunta();
}

btnComecar.addEventListener("click", iniciarQuiz);
btnReiniciar.addEventListener("click", iniciarQuiz);

// Atualiza a tela com os dados da pergunta atual
function exibirPergunta() {
    respondida = false;
    txtFeedback.textContent = "Aguardando resposta...";

    let perguntaAtual = perguntas[indiceAtual];

    txtPergunta.textContent = perguntaAtual.pergunta;
    numeroPergunta.textContent = (`Pergunta ${indiceAtual + 1} de ${perguntas.length}`);

    barraProgresso.value = indiceAtual + 1;

    perguntaAtual.alternativas.forEach(function(alternativa, indice) {
        let botao = btnAlternativas[indice];
        botao.textContent = alternativa;

        botao.onclick = function() {
            verificarResposta(indice);
        };
    });

    btnAlternativas.forEach(function(botao) {
        botao.disabled = false;
        botao.classList.remove("correta");
        botao.classList.remove("incorreta");
    })
}
// Verifica a alternativa escolhida e atualiza a pontuação
function verificarResposta(indiceEscolhido) {
    let perguntaAtual = perguntas[indiceAtual];
    if(respondida) {
        return;
    }

    respondida = true;
    btnProxima.classList.remove("oculta");
    let botaoCorreto = btnAlternativas[perguntaAtual.respostaCorreta];

    if (indiceEscolhido === perguntaAtual.respostaCorreta) {
        acertos += 1;
        pontuacao += 10;

        txtFeedback.textContent = "Resposta Correta!🎉";
        botaoCorreto.classList.add("correta");
    } else {
        txtFeedback.textContent = "Resposta Incorreta!😢";
        let botaoIncorreto = btnAlternativas[indiceEscolhido];
        botaoIncorreto.classList.add("incorreta");
        botaoCorreto.classList.add("correta");
    }

    btnAlternativas.forEach(function(botao) {
        botao.disabled = true;
    })
}

// Avança para a próxima pergunta ou exibe o resultado final
function proximaPergunta() {
    if(indiceAtual === perguntas.length -1) {
        telaPerguntas.classList.add("oculta");
        telaResultado.classList.remove("oculta");
        pontuacaoFinal.textContent = (`${pontuacao} de 100 pontos`);
        totalAcertos.textContent = (`${acertos} acertos`);
        let recordeSalvo = JSON.parse(localStorage.getItem("recordeQuiz")) || 0;
        if(pontuacao > recordeSalvo) {
            recordeSalvo = pontuacao;
            localStorage.setItem("recordeQuiz", JSON.stringify(recordeSalvo));
        }
        recorde.textContent = (`Seu recorde: ${recordeSalvo} pontos`);
        return;
    }

    indiceAtual += 1;
    btnProxima.classList.add("oculta");
    exibirPergunta();
}

btnProxima.addEventListener("click", proximaPergunta);