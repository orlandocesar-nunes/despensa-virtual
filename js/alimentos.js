(function () {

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

  try {
    const lista = JSON.parse(dados || "[]");
    return Array.isArray(lista) ? lista : [];
  } catch {
    return [];
  }
}

function calcularDiasRestantes(validade) {
  const hoje = new Date();
  hoje.setHours(0, 0, 0, 0);
  const dataValidade = new Date(`${validade}T00:00:00`);
  return Math.ceil((dataValidade - hoje) / (1000 * 60 * 60 * 24));
}

function definirAlerta(diasRestantes) {
  if (diasRestantes < 0) return { classe: "vencido", texto: "Vencido" };
  if (diasRestantes <= 3) return { classe: "urgente", texto: `Vence em ${diasRestantes} dia(s)` };
  if (diasRestantes <= 7) return { classe: "atencao", texto: `Vence em ${diasRestantes} dias` };
  return { classe: "ok", texto: `Vence em ${diasRestantes} dias` };
}

function criarCartao(alimento) {
  const diasRestantes = calcularDiasRestantes(alimento.validade);
  const alerta = definirAlerta(diasRestantes);
  const artigo = document.createElement("article");
  artigo.className = `cartao-alimento ${alerta.classe}`;

  const imagem = document.createElement("img");
  imagem.src = alimento.imagem || "assets/alimentos/padrao.png";
  imagem.alt = `Imagem de ${alimento.nome}`;

  const informacoes = document.createElement("div");
  informacoes.className = "cartao-informacoes";

  const nome = document.createElement("h3");
  nome.textContent = alimento.nome;

  const detalhes = document.createElement("p");
  detalhes.textContent = `${alimento.quantidade} ${alimento.unidade} • vence em ${new Date(`${alimento.validade}T00:00:00`).toLocaleDateString("pt-BR")}`;

  informacoes.append(nome, detalhes);

  const status = document.createElement("div");
  status.className = "cartao-status";

  const selo = document.createElement("span");
  selo.className = "selo-validade";
  selo.textContent = alerta.texto;

  const consumir = document.createElement("button");
  consumir.type = "button";
  consumir.className = "botao-consumir";
  consumir.dataset.id = String(alimento.id);
  consumir.textContent = "Consumir 1";

  const remover = document.createElement("button");
  remover.type = "button";
  remover.className = "botao-remover";
  remover.dataset.id = String(alimento.id);
  remover.textContent = "Remover";

  status.append(selo, consumir, remover);
  artigo.append(imagem, informacoes, status);
  return artigo;
}

function exibirAlimentos() {
  if (!listaAlimentos || !busca || !filtroCategoria || !mensagemVazia) return;

  const alimentos = carregarDespensa();
  const termo = busca.value.trim().toLowerCase();
  const categoriaSelecionada = filtroCategoria.value;

  const alimentosFiltrados = alimentos.filter((item) => {
    const nome = String(item.nome || "").toLowerCase();
    const correspondeBusca = nome.includes(termo);
    const correspondeCategoria = !categoriaSelecionada || item.categoria === categoriaSelecionada;
    return correspondeBusca && correspondeCategoria;
  });

  listaAlimentos.replaceChildren();

  if (alimentosFiltrados.length === 0) {
    mensagemVazia.hidden = false;
    mensagemVazia.textContent = alimentos.length === 0
      ? "Sua despensa está vazia. Cadastre seu primeiro alimento acima."
      : "Nenhum alimento corresponde à busca ou ao filtro.";
    return;
  }

  mensagemVazia.hidden = true;

  alimentosFiltrados
    .sort((a, b) => new Date(a.validade) - new Date(b.validade))
    .forEach((item) => listaAlimentos.appendChild(criarCartao(item)));
}

listaAlimentos.addEventListener("click", (evento) => {
  const botao = evento.target.closest("button[data-id]");
  if (!botao || !listaAlimentos.contains(botao)) return;

  const id = botao.dataset.id;
  const alimentos = carregarDespensa();
  const indice = alimentos.findIndex((item) => String(item.id) === id);
  if (indice === -1) return;

  if (botao.classList.contains("botao-consumir")) {
    const quantidadeAtual = Number(alimentos[indice].quantidade);

    if (!Number.isFinite(quantidadeAtual) || quantidadeAtual <= 0) {
      alert("A quantidade cadastrada não é válida.");
      return;
    }

    if (quantidadeAtual > 1) {
      alimentos[indice].quantidade = quantidadeAtual - 1;
    } else {
      alimentos.splice(indice, 1);
    }
  } else if (botao.classList.contains("botao-remover")) {
    alimentos.splice(indice, 1);
  } else {
    return;
  }

  localStorage.setItem(chaveDespensa, JSON.stringify(alimentos));
  exibirAlimentos();
});

busca.addEventListener("input", exibirAlimentos);
filtroCategoria.addEventListener("change", exibirAlimentos);
exibirAlimentos();

})();
