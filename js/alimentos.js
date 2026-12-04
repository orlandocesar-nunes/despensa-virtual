/* =====================================================================
   alimentos.js — página alimentos.html
   Parte 1: formulário para cadastrar um alimento na despensa.
   Parte 2: lista "Minha despensa", com busca, filtro e botões.
   (usa comum.js e dados.js)
   ===================================================================== */

exigirLogin(); // sem usuário logado, volta para o login

const imagemPadrao = "assets/alimentos/padrao.png";

/* ======================= PARTE 1 — CADASTRAR ======================= */

const formulario = document.querySelector("#formulario-cadastro");
const categoria = document.querySelector("#categoria");
const alimento = document.querySelector("#alimento");
const imagemAlimento = document.querySelector("#imagem-alimento");
const nomeAlimento = document.querySelector("#nome-alimento");
const quantidade = document.querySelector("#quantidade");
const unidade = document.querySelector("#unidade");
const validade = document.querySelector("#validade");

// Devolve o item do catálogo que está escolhido (ou undefined se não há nenhum)
function alimentoEscolhido() {
  if (!categoria.value) return undefined;
  return catalogo[categoria.value].find((item) => item.nome === alimento.value);
}

// Mostra a foto e o nome do alimento escolhido
function atualizarPrevia() {
  const item = alimentoEscolhido();

  imagemAlimento.src = item ? item.imagem : imagemPadrao;
  nomeAlimento.textContent = item ? item.nome : "Nenhum alimento selecionado";
}

// Quando a categoria muda, refaz a lista de alimentos do segundo campo
function preencherAlimentos() {
  alimento.disabled = !categoria.value;

  let opcoes = `<option value="">
    ${categoria.value ? "Selecione um alimento" : "Escolha primeiro uma categoria"}
  </option>`;

  if (categoria.value) {
    for (const item of catalogo[categoria.value]) {
      opcoes += `<option value="${item.nome}">${item.nome}</option>`;
    }
  }

  alimento.innerHTML = opcoes;
  atualizarPrevia();
}

// Marca em vermelho os campos inválidos e devolve true se está tudo certo
function formularioValido() {
  // [campo, id da mensagem de erro, está válido?, texto do erro]
  const campos = [
    [categoria, "erro-categoria", categoria.value !== "", "Escolha uma categoria."],
    [alimento, "erro-alimento", alimento.value !== "", "Escolha um item."],
    [quantidade, "erro-quantidade", Number(quantidade.value) > 0, "Informe uma quantidade maior que zero."],
    [unidade, "erro-unidade", unidade.value !== "", "Escolha uma unidade."],
    [validade, "erro-validade", validade.value !== "", "Informe a data de validade."]
  ];

  let tudoCerto = true;

  for (const [campo, idErro, valido, mensagem] of campos) {
    if (!validarCampo(campo, document.querySelector(`#${idErro}`), valido, mensagem)) tudoCerto = false;
  }

  return tudoCerto;
}

formulario.addEventListener("submit", (evento) => {
  evento.preventDefault();

  if (!formularioValido()) {
    // O foco vai para o primeiro campo com erro; o leitor de tela lê a mensagem dele
    formulario.querySelector('[aria-invalid="true"]').focus();
    return;
  }

  const item = alimentoEscolhido();
  const despensa = lerDespensa(); 

  despensa.push({
    id: crypto.randomUUID(),
    categoria: categoria.value,
    nome: item.nome,
    imagem: item.imagem,
    quantidade: Number(quantidade.value),
    unidade: unidade.value,
    validade: validade.value
  });

  salvarDespensa(despensa);
  anunciar(document.querySelector("#aviso-cadastro"), `${item.nome} cadastrado na despensa.`);

  formulario.reset();
  preencherAlimentos();
  exibirDespensa(); // atualiza a lista logo abaixo
});

categoria.addEventListener("change", preencherAlimentos);
alimento.addEventListener("change", atualizarPrevia);

/* ======================= PARTE 2 — DESPENSA ======================= */

const listaAlimentos = document.querySelector("#lista-alimentos");
const busca = document.querySelector("#busca");
const filtroCategoria = document.querySelector("#filtro-categoria");
const mensagemVazia = document.querySelector("#mensagem-vazia");
const avisos = document.querySelector("#avisos"); // texto só para leitor de tela

// Quantos dias faltam para vencer (negativo = já venceu)
function calcularDiasRestantes(dataValidade) {
  const hoje = new Date();
  hoje.setHours(0, 0, 0, 0); // zera a hora para contar só os dias

  const vencimento = new Date(`${dataValidade}T00:00:00`);
  const milissegundosPorDia = 1000 * 60 * 60 * 24;

  return Math.ceil((vencimento - hoje) / milissegundosPorDia);
}

// Escolhe a cor (classe CSS) e o texto do aviso de validade
function definirAlerta(dias) {
  if (dias < 0) return { classe: "vencido", texto: "Vencido" };
  if (dias <= 3) return { classe: "urgente", texto: `Vence em ${dias} dia(s)` };
  if (dias <= 7) return { classe: "atencao", texto: `Vence em ${dias} dias` };
  return { classe: "ok", texto: `Vence em ${dias} dias` };
}

// Monta o HTML do cartão de um alimento
function criarCartao(item) {
  const alerta = definirAlerta(calcularDiasRestantes(item.validade));
  const dataBR = new Date(`${item.validade}T00:00:00`).toLocaleDateString("pt-BR");

  // Produtos de limpeza ganham uma etiqueta e o botão "Usar 1" (em vez de "Consumir 1")
  const ehLimpeza = item.categoria === "limpeza";
  const etiqueta = ehLimpeza ? `<span class="etiqueta-limpeza">Limpeza</span>` : "";
  const textoBotao = ehLimpeza ? "Usar 1" : "Consumir 1";

  return `
    <article class="cartao-alimento ${alerta.classe} ${ehLimpeza ? "limpeza" : ""}">
      <img src="${item.imagem || imagemPadrao}" alt="">

      <div class="cartao-informacoes">
        <h3>${item.nome} ${etiqueta}</h3>
        <p>${item.quantidade} ${item.unidade} • vence em ${dataBR}</p>
      </div>

      <div class="cartao-status">
        <span class="selo-validade">${alerta.texto}</span>
        <button type="button" class="botao-consumir" data-id="${item.id}" aria-label="${textoBotao} de ${item.nome}">${textoBotao}</button>
        <button type="button" class="botao-remover" data-id="${item.id}" aria-label="Remover ${item.nome} da despensa">Remover</button>
      </div>
    </article>
  `;
}

// Desenha a lista na tela, respeitando a busca e o filtro de categoria
function exibirDespensa() {
  const despensa = lerDespensa();
  const termoBusca = busca.value.trim().toLowerCase();

  const filtrados = despensa.filter((item) => {
    const nomeCombina = item.nome.toLowerCase().includes(termoBusca);
    const categoriaCombina = !filtroCategoria.value || item.categoria === filtroCategoria.value;
    return nomeCombina && categoriaCombina;
  });

  // Ordena pela data: os alimentos que vencem primeiro aparecem no topo.
  filtrados.sort((a, b) => new Date(a.validade) - new Date(b.validade));

  listaAlimentos.innerHTML = filtrados.map(criarCartao).join("");

  mensagemVazia.hidden = filtrados.length > 0;
  mensagemVazia.textContent = despensa.length === 0
    ? "Sua despensa está vazia. Cadastre seu primeiro alimento acima."
    : "Nenhum alimento corresponde à busca ou ao filtro.";
}

// Um único "ouvinte" na lista inteira trata os botões de todos os cartões
listaAlimentos.addEventListener("click", (evento) => {
  const botao = evento.target.closest("button[data-id]");
  if (!botao) return;

  let despensa = lerDespensa();
  const item = despensa.find((i) => i.id === botao.dataset.id);
  if (!item) return;

  const querConsumir = botao.classList.contains("botao-consumir");
  const classeBotao = querConsumir ? "botao-consumir" : "botao-remover";

  // Remover apaga o dado do usuário: pede confirmação (WCAG 3.3.4)
  if (!querConsumir && !confirm(`Remover ${item.nome} da despensa?`)) return;

  // Guarda a posição do botão para devolver o foco depois que a lista for redesenhada
  const posicao = [...listaAlimentos.querySelectorAll(`.${classeBotao}`)].indexOf(botao);
  let aviso;

  if (querConsumir && item.quantidade > 1) {
    item.quantidade -= 1; // gasta uma unidade
    aviso = `${item.nome}: restam ${item.quantidade} ${item.unidade}.`;
  } else {
    // "Remover", ou consumiu a última unidade: tira o alimento da despensa
    despensa = despensa.filter((i) => i.id !== item.id);
    aviso = querConsumir ? `${item.nome} acabou e saiu da despensa.` : `${item.nome} removido da despensa.`;
  }

  salvarDespensa(despensa);
  exibirDespensa();
  anunciar(avisos, aviso);

  // A lista foi redesenhada e o botão clicado sumiu: o foco vai para o botão que ocupa o lugar dele
  const botoes = listaAlimentos.querySelectorAll(`.${classeBotao}`);
  (botoes[posicao] || botoes[botoes.length - 1] || document.querySelector("#titulo-despensa")).focus();
});

busca.addEventListener("input", exibirDespensa);
filtroCategoria.addEventListener("change", exibirDespensa);

// Ao abrir a página, prepara o formulário e mostra a despensa
preencherAlimentos();
exibirDespensa();
