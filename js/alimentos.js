const usuarioLogado = localStorage.getItem("usuarioLogado");

if (!usuarioLogado) {
  window.location.href = "login.html";
}

const chaveDespensa = `despensa_${usuarioLogado}`;

const listaAlimentos = document.querySelector("#lista-alimentos");
const busca = document.querySelector("#busca");
const filtroCategoria = document.querySelector("#filtro-categoria");
const mensagemVazia = document.querySelector("#mensagem-vazia");

function carregarDespensa() {
  let dados = localStorage.getItem(chaveDespensa);

  if (dados === null) {
    const despensaAntiga = localStorage.getItem("despensa");

    if (despensaAntiga !== null) {
      dados = despensaAntiga;

      localStorage.setItem(chaveDespensa, dados);
      localStorage.removeItem("despensa");
    }
  }

  return JSON.parse(dados || "[]");
}

function calcularDiasRestantes(validade) {
  const hoje = new Date();
  hoje.setHours(0, 0, 0, 0);

  const dataValidade = new Date(validade + "T00:00:00");
  const diferenca = dataValidade - hoje;

  return Math.ceil(diferenca / (1000 * 60 * 60 * 24));
}

function definirAlerta(diasRestantes) {
  if (diasRestantes < 0) {
    return {
      classe: "vencido",
      texto: "Vencido"
    };
  }

  if (diasRestantes <= 3) {
    return {
      classe: "urgente",
      texto: `Vence em ${diasRestantes} dia(s)`
    };
  }

  if (diasRestantes <= 7) {
    return {
      classe: "atencao",
      texto: `Vence em ${diasRestantes} dias`
    };
  }

  return {
    classe: "ok",
    texto: `Vence em ${diasRestantes} dias`
  };
}

function criarCartao(alimento) {
  const diasRestantes = calcularDiasRestantes(alimento.validade);
  const alerta = definirAlerta(diasRestantes);

  const coresCategoria = {
    frutas: "categoria-frutas",
    verduras: "categoria-verduras",
    laticinios: "categoria-laticinios",
    carnes: "categoria-carnes"
  };

  const artigo = document.createElement("article");

  artigo.className = `cartao-alimento ${alerta.classe} ${
    coresCategoria[alimento.categoria] || ""
  }`;

  artigo.innerHTML = `
    <img
      src="${alimento.imagem}"
      alt="Imagem de ${alimento.nome}"
    >

    <div class="cartao-informacoes">
      <h3>${alimento.nome}</h3>

      <p>
        ${alimento.quantidade} ${alimento.unidade} •
        vence em ${new Date(alimento.validade + "T00:00:00")
          .toLocaleDateString("pt-BR")}
      </p>
    </div>

    <div class="cartao-status">
      <span class="selo-validade">
        ${alerta.texto}
      </span>

      <button
        type="button"
        class="botao-consumir"
        data-id="${alimento.id}"
      >
        Consumi
      </button>

      <button
        type="button"
        class="botao-remover"
        data-id="${alimento.id}"
      >
        Remover
      </button>
    </div>
  `;

  return artigo;
}

function exibirAlimentos() {
  const alimentos = carregarDespensa();

  const termo = busca.value.trim().toLowerCase();
  const categoriaSelecionada = filtroCategoria.value;

  const alimentosFiltrados = alimentos.filter((alimento) => {
    const correspondeBusca = alimento.nome
      .toLowerCase()
      .includes(termo);

    const correspondeCategoria =
      categoriaSelecionada === "" ||
      alimento.categoria === categoriaSelecionada;

    return correspondeBusca && correspondeCategoria;
  });

  listaAlimentos.innerHTML = "";

  if (alimentosFiltrados.length === 0) {
    mensagemVazia.hidden = false;
    return;
  }

  mensagemVazia.hidden = true;

  alimentosFiltrados
    .sort((a, b) => new Date(a.validade) - new Date(b.validade))
    .forEach((alimento) => {
      listaAlimentos.appendChild(criarCartao(alimento));
    });

  if (alimentosFiltrados.length === 0) {
    listaAlimentos.innerHTML = `
        <p class="mensagem-vazia">
            Nenhum alimento encontrado.
        </p>
    `;
    return;
}
}

listaAlimentos.addEventListener("click", (evento) => {
  const botao = evento.target.closest("button");

  if (!botao) {
    return;
  }

  const id = botao.dataset.id;
  const alimentos = carregarDespensa();

  const alimentoSelecionado = alimentos.find(
    (alimento) => alimento.id === id
  );

  if (!alimentoSelecionado) {
    return;
  }

  if (botao.classList.contains("botao-consumir")) {
    if (alimentoSelecionado.quantidade > 1) {
      alimentoSelecionado.quantidade -= 1;
    } else {
      const indice = alimentos.findIndex(
        (alimento) => alimento.id === id
      );

      alimentos.splice(indice, 1);
    }
  }

  if (botao.classList.contains("botao-remover")) {
    const indice = alimentos.findIndex(
      (alimento) => alimento.id === id
    );

    alimentos.splice(indice, 1);
  }

  localStorage.setItem(
    chaveDespensa,
    JSON.stringify(alimentos)
  );

  exibirAlimentos();
});

busca.addEventListener("input", exibirAlimentos);
filtroCategoria.addEventListener("change", exibirAlimentos);

exibirAlimentos();