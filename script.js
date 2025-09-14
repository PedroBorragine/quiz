// Array de perguntas
const perguntas = [
  {
    pergunta: "Qual é a capital do Brasil?",
    opcoes: ["Rio de Janeiro", "São Paulo", "Brasília", "Salvador"],
    correta: "Brasília"
  },
  {
    pergunta: "Qual linguagem é usada para estilizar páginas web?",
    opcoes: ["HTML", "CSS", "JavaScript", "Python"],
    correta: "CSS"
  },
  {
    pergunta: "Qual o resultado de 2 + 2?",
    opcoes: ["3", "4", "5", "22"],
    correta: "4"
  }
];

let indice = 0;
let pontuacao = 0;

// Seleciona elementos
const perguntaEl = document.getElementById("pergunta");
const opcoesEl = document.getElementById("opcoes");
const resultadoEl = document.getElementById("resultado");

// Função para mostrar pergunta
function mostrarPergunta() {
  opcoesEl.innerHTML = ""; // Limpa opções anteriores
  const atual = perguntas[indice];
  perguntaEl.textContent = atual.pergunta;

  atual.opcoes.forEach(opcao => {
    const btn = document.createElement("button");
    btn.textContent = opcao;
    btn.addEventListener("click", () => {
      if (opcao === atual.correta) {
        pontuacao++;
      }
      indice++;
      if (indice < perguntas.length) {
        mostrarPergunta();
      } else {
        mostrarResultado();
      }
    });
    opcoesEl.appendChild(btn);
  });
}

// Função para mostrar resultado final
function mostrarResultado() {
  perguntaEl.style.display = "none";
  opcoesEl.style.display = "none";
  resultadoEl.textContent = `Você acertou ${pontuacao} de ${perguntas.length} perguntas!`;
}

// Inicializa o quiz
mostrarPergunta();
