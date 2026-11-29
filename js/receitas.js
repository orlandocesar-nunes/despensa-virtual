const listaReceitas = document.querySelector("#lista-receitas");

const receitasDisponiveis = [
  {
    id: 1,
    nome: "Omelete com legumes",
    ingredientes: ["Ovo", "Tomate", "Cenoura"],
    imagem: "assets/receitas/receita-3.png",
    descricao:
      "Uma opção rápida para aproveitar ovos e legumes que estão na despensa.",
    preparo: [
      "Pique o tomate e a cenoura em pedaços pequenos.",
      "Bata os ovos em um recipiente.",
      "Misture os legumes aos ovos batidos.",
      "Aqueça uma frigideira untada.",
      "Despeje a mistura e cozinhe em fogo baixo.",
      "Vire a omelete quando estiver firme e cozinhe o outro lado."
    ]
  },

  {
    id: 2,
    nome: "Salada colorida",
    ingredientes: ["Alface", "Tomate", "Cenoura", "Maçã"],
    imagem: "assets/receitas/receita-2.png",
    descricao:
      "Ideal para consumir frutas, verduras e legumes frescos antes que vencam.",
    preparo: [
      "Lave bem todos os ingredientes.",
      "Corte a alface e o tomate.",
      "Rale a cenoura.",
      "Corte a maçã em pedaços pequenos.",
      "Misture todos os ingredientes em uma tigela.",
      "Tempere a gosto antes de servir."
    ]
  },

  {
    id: 3,
    nome: "Legumes assados",
    ingredientes: ["Batata", "Cenoura", "Brócolis"],
    imagem: "assets/receitas/receita-5.png",
    descricao:
      "Uma preparação simples para aproveitar verduras e legumes do estoque.",
    preparo: [
      "Lave e descasque os legumes, se necessário.",
      "Corte a batata e a cenoura em pedaços.",
      "Separe o brócolis em pequenos floretes.",
      "Tempere os legumes com sal e outros temperos de sua preferência.",
      "Coloque em uma assadeira.",
      "Leve ao forno preaquecido até que os legumes estejam macios e dourados."
    ]
  },

  {
    id: 4,
    nome: "Vitamina de frutas",
    ingredientes: ["Banana", "Maçã", "Leite"],
    imagem: "assets/receitas/receita-4.png",
    descricao:
      "Ótima opção para usar frutas maduras e leite próximo da validade.",
    preparo: [
      "Lave a maçã e descasque a banana.",
      "Corte as frutas em pedaços.",
      "Coloque as frutas e o leite no liquidificador.",
      "Bata até obter uma mistura homogênea.",
      "Sirva imediatamente."
    ]
  },

  {
    id: 5,
    nome: "Frango com legumes",
    ingredientes: ["Frango", "Batata", "Cenoura", "Tomate"],
    imagem: "assets/receitas/receita-1.png",
    descricao:
      "Uma refeição completa para aproveitar carnes e vegetais disponíveis.",
    preparo: [
      "Corte o frango em pedaços e tempere a gosto.",
      "Descasque e corte a batata e a cenoura.",
      "Pique o tomate.",
      "Aqueça uma panela e cozinhe o frango até dourar.",
      "Adicione os legumes e um pouco de água.",
      "Cozinhe até os legumes ficarem macios e o frango completamente cozido."
    ]
  }
];

function obterAlimentos() {
  return JSON.parse(localStorage.getItem("despensa")) || [];
}

function calcularDiasRestantes(validade) {
  const hoje = new Date();
  hoje.setHours(0, 0, 0, 0);

  const dataValidade = new Date(validade + "T00:00:00");
  const diferenca = dataValidade - hoje;

  return Math.ceil(diferenca / (1000 * 60 * 60 * 24));
}

function obterIngredientesPrioritarios(alimentos) {
  const alimentosOrdenados = alimentos
    .filter((alimento) => alimento.status === "ativo")
    .sort(
      (a, b) => new Date(a.validade) - new Date(b.validade)
    );

  return alimentosOrdenados.slice(0, 5).map(
    (alimento) => alimento.nome
  );
}

function calcularPontuacao(receita, ingredientesPrioritarios) {
  let pontuacao = 0;

  receita.ingredientes.forEach((ingrediente) => {
    const alimentoEncontrado = ingredientesPrioritarios.find(
      (item) =>
        item.toLowerCase() === ingrediente.toLowerCase()
    );

    if (alimentoEncontrado) {
      pontuacao += 1;
    }
  });

  return pontuacao;
}

function criarCartaoReceita(receita, ingredientesUsados) {
  const artigo = document.createElement("article");

  artigo.className = "cartao-receita";

  artigo.innerHTML = `
    <img
      src="${receita.imagem}"
      alt="Imagem da receita ${receita.nome}"
    >

    <div class="informacoes-receita">
      <h2>${receita.nome}</h2>

      <p>${receita.descricao}</p>

      <p class="ingredientes">
        <strong>Ingredientes disponíveis:</strong>
        ${ingredientesUsados.join(", ")}
      </p>

      <button
        type="button"
        class="botao-ver-receita"
        data-id="${receita.id}"
      >
        Ver receita
      </button>
    </div>
  `;

  return artigo;
}

function exibirReceitas() {
  const alimentos = obterAlimentos();

  const ingredientesPrioritarios =
    obterIngredientesPrioritarios(alimentos);

  listaReceitas.innerHTML = "";

  if (ingredientesPrioritarios.length === 0) {
    listaReceitas.innerHTML = `
      <p class="mensagem-vazia">
        Cadastre alimentos na sua despensa para receber
        sugestões de receitas.
      </p>
    `;

    return;
  }

  const receitasOrdenadas = receitasDisponiveis
    .map((receita) => {
      const ingredientesUsados = receita.ingredientes.filter(
        (ingrediente) =>
          ingredientesPrioritarios.some(
            (item) =>
              item.toLowerCase() === ingrediente.toLowerCase()
          )
      );

      return {
        ...receita,
        ingredientesUsados,
        pontuacao: calcularPontuacao(
          receita,
          ingredientesPrioritarios
        )
      };
    })
    .filter((receita) => receita.ingredientesUsados.length > 0)
    .sort((a, b) => b.pontuacao - a.pontuacao);

  if (receitasOrdenadas.length === 0) {
    listaReceitas.innerHTML = `
      <p class="mensagem-vazia">
        Ainda não há receitas compatíveis com os alimentos
        cadastrados na sua despensa.
      </p>
    `;

    return;
  }

  receitasOrdenadas.forEach((receita) => {
    listaReceitas.appendChild(
      criarCartaoReceita(
        receita,
        receita.ingredientesUsados
      )
    );
  });
}

/* CARROSSEL */

const carrossel = document.querySelector("#carrossel-imagens");

if (carrossel) {
  const imagens = carrossel.querySelectorAll(".imagem-carrossel");
  const botaoAnterior = document.querySelector(".carrossel-botao.anterior");
  const botaoProximo = document.querySelector(".carrossel-botao.proximo");
  const indicadores = document.querySelectorAll(".indicador");

  let imagemAtual = 0;

  function atualizarCarrossel() {
    carrossel.style.transform =
      `translateX(-${imagemAtual * 100}%)`;

    imagens.forEach((imagem, indice) => {
      imagem.classList.toggle("ativa", indice === imagemAtual);
    });

    indicadores.forEach((indicador, indice) => {
      indicador.classList.toggle("ativo", indice === imagemAtual);
    });
  }

  function avancarImagem() {
    imagemAtual++;

    if (imagemAtual >= imagens.length) {
      imagemAtual = 0;
    }

    atualizarCarrossel();
  }

  function voltarImagem() {
    imagemAtual--;

    if (imagemAtual < 0) {
      imagemAtual = imagens.length - 1;
    }

    atualizarCarrossel();
  }

  botaoProximo.addEventListener("click", avancarImagem);

  botaoAnterior.addEventListener("click", voltarImagem);

  indicadores.forEach((indicador, indice) => {
    indicador.addEventListener("click", () => {
      imagemAtual = indice;
      atualizarCarrossel();
    });
  });

  atualizarCarrossel();
}

/* MODAL DE RECEITAS */

const modalReceita = document.createElement("dialog");

modalReceita.className = "modal-receita";

document.body.appendChild(modalReceita);

listaReceitas.addEventListener("click", (evento) => {
  const botao = evento.target.closest(".botao-ver-receita");

  if (!botao) {
    return;
  }

  const idReceita = Number(botao.dataset.id);

  const receita = receitasDisponiveis.find(
    (item) => item.id === idReceita
  );

  if (!receita) {
    return;
  }

  modalReceita.innerHTML = `
    <div class="conteudo-modal-receita">

      <button
        type="button"
        class="fechar-modal-receita"
        aria-label="Fechar receita"
      >
        ×
      </button>

      <img
        src="${receita.imagem}"
        alt="${receita.nome}"
        class="imagem-modal-receita"
      >

      <h2>${receita.nome}</h2>

      <p>${receita.descricao}</p>

      <h3>Ingredientes</h3>

      <ul>
        ${receita.ingredientes
          .map((ingrediente) => `<li>${ingrediente}</li>`)
          .join("")}
      </ul>

      <h3>Modo de preparo</h3>

      <ol>
        ${receita.preparo
          .map((passo) => `<li>${passo}</li>`)
          .join("")}
      </ol>

    </div>
  `;

  modalReceita.showModal();

  const botaoFechar = modalReceita.querySelector(
    ".fechar-modal-receita"
  );

  botaoFechar.addEventListener("click", () => {
    modalReceita.close();
  });
});

modalReceita.addEventListener("click", (evento) => {
  if (evento.target === modalReceita) {
    modalReceita.close();
  }
});

exibirReceitas();