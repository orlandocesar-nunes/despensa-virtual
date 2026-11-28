const carrossel = document.querySelector("#carrossel-imagens");
const imagens = document.querySelectorAll(".imagem-carrossel");
const botaoAnterior = document.querySelector(".anterior");
const botaoProximo = document.querySelector(".proximo");
const indicadores = document.querySelectorAll(".indicador");

let imagemAtual = 0;

function atualizarCarrossel() {
  carrossel.style.transform = `translateX(-${imagemAtual * 100}%)`;

  imagens.forEach((imagem, indice) => {
    imagem.classList.toggle("ativa", indice === imagemAtual);
  });

  indicadores.forEach((indicador, indice) => {
    indicador.classList.toggle("ativo", indice === imagemAtual);
  });
}

function irParaProxima() {
  imagemAtual = (imagemAtual + 1) % imagens.length;
  atualizarCarrossel();
}

function irParaAnterior() {
  imagemAtual = (imagemAtual - 1 + imagens.length) % imagens.length;
  atualizarCarrossel();
}

botaoProximo.addEventListener("click", irParaProxima);
botaoAnterior.addEventListener("click", irParaAnterior);

indicadores.forEach((indicador, indice) => {
  indicador.addEventListener("click", () => {
    imagemAtual = indice;
    atualizarCarrossel();
  });
});

document.addEventListener("keydown", (evento) => {
  if (evento.key === "ArrowRight") {
    irParaProxima();
  }

  if (evento.key === "ArrowLeft") {
    irParaAnterior();
  }
});

atualizarCarrossel();

const receitas = [
  {
    titulo: "Salada aproveitável",
    ingredientes: ["Tomate", "Alface", "Cenoura"],
    descricao:
      "Uma salada leve para consumir verduras antes que percam o frescor.",
    imagem: "assets/receitas/receita-2.png"
  },

  {
    titulo: "Omelete de legumes",
    ingredientes: ["Ovo", "Tomate", "Cenoura"],
    descricao:
      "Opção rápida para aproveitar ovos e vegetais que estão na despensa.",
    imagem: "assets/receitas/receita-3.png"
  },

  {
    titulo: "Frango assado com legumes",
    ingredientes: ["Frango", "Batata", "Cenoura"],
    descricao:
      "Uma refeição completa para utilizar carnes e legumes próximos do vencimento.",
    imagem: "assets/receitas/receita-1.png"
  }
];

const listaReceitas = document.querySelector("#lista-receitas");

function exibirReceitas() {
  const despensa = JSON.parse(localStorage.getItem("despensa")) || [];

  const ingredientesDisponiveis = despensa.map(
    (alimento) => alimento.nome
  );

  listaReceitas.innerHTML = "";

  receitas.forEach((receita) => {
    const ingredientesEncontrados = receita.ingredientes.filter(
      (ingrediente) =>
        ingredientesDisponiveis.some((item) =>
          item.toLowerCase().includes(ingrediente.toLowerCase())
        )
    );

    if (ingredientesEncontrados.length === 0) {
      return;
    }

    const artigo = document.createElement("article");
    artigo.className = "cartao-receita";

    artigo.innerHTML = `
      <img
        src="${receita.imagem}"
        alt="Imagem da receita ${receita.titulo}"
      >

      <div>
        <h2>${receita.titulo}</h2>
        <p>${receita.descricao}</p>
        <p class="ingredientes">
          Você possui: ${ingredientesEncontrados.join(", ")}
        </p>
      </div>
    `;

    listaReceitas.appendChild(artigo);
  });

  if (listaReceitas.children.length === 0) {
    listaReceitas.innerHTML = `
      <p class="mensagem-vazia">
        Cadastre alimentos na despensa para receber sugestões de receitas.
      </p>
    `;
  }
}

exibirReceitas();