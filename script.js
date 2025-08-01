const caixaPrincipal = document.querySelector(".caixa-principal");
const caixaPerguntas = document.querySelector(".caixa-perguntas");
const caixaAlternativas = document.querySelector(".caixa-alternativas");
const caixaResultado = document.querySelector(".caixa-resultado");
const textoResultado = document.querySelector(".texto-resultado");

const perguntas = [
    {
        enunciado: "Pizza congelada ou serviço de entrega?",
        alternativas: [
            {
                texto: "Pizza congelada!",
                afirmacao: "Pizza cogelada pela praticidade e preguiça. "
            },
            {
                texto: "serviço de entrega!",
                afirmacao: "Quando não esta com pressa."
            }
        ]
    },
    {
        enunciado: "Inteligência ou beleza?",
        alternativas: [
            {
                texto: "Inteligência.",
                afirmacao: "Inteligência supera a beleza."
            },
            {
                texto: "Beleza",
                afirmacao: "Um pouco superficial, mas gosta de chamar a atenção."
            }
        ]
    },
    {
        enunciado: "Tequila ou uísque?",
        alternativas: [
            {
                texto: "Tequila.",
                afirmacao: "desce queimando feito uma desgraça."
            },
            {
                texto: "uísque.",
                afirmacao: "Gosta de algo que queima, mas não tanto."
            }
        ]
    },
    {
        enunciado: "Jantar elegante ou casual?",
        alternativas: [
            {
                texto: "Casual.",
                afirmacao: "Gosta do simples."
            },
            {
                texto: "Elegante.",
                afirmacao: "Uma boa escolha para um primeiro encontro!"
            }
        ]
    },
    {
        enunciado: "Cerveja ou vinho? ",
        alternativas: [
            {
                texto: "Cerveja.",
                afirmacao: "Bebida alcoolica de conforto."
            },
            {
                texto: "Vinho.",
                afirmacao: "Gosta do simples, mas elegante. "
            }
        ]
    },
];


let atual = 0;
let perguntaAtual;
let historiaFinal = "";

function mostraPergunta() {
    if (atual >= perguntas.length) {
        mostraResultado();
        return;
    }
    perguntaAtual = perguntas[atual];
    caixaPerguntas.textContent = perguntaAtual.enunciado;
    caixaAlternativas.textContent = "";
    mostraAlternativas();
}

function mostraAlternativas(){
    for(const alternativa of perguntaAtual.alternativas) {
        const botaoAlternativas = document.createElement("button");
        botaoAlternativas.textContent = alternativa.texto;
        botaoAlternativas.addEventListener("click", () => respostaSelecionada(alternativa));
        caixaAlternativas.appendChild(botaoAlternativas);
    }
}

function respostaSelecionada(opcaoSelecionada) {
    const afirmacoes = opcaoSelecionada.afirmacao;
    historiaFinal += afirmacoes + " ";
    atual++;
    mostraPergunta();
}

function mostraResultado() {
    caixaPerguntas.textContent = "";
    textoResultado.textContent = historiaFinal;
    caixaAlternativas.textContent = "";
}

mostraPergunta();
