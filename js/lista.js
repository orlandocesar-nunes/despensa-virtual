/* =====================================================================
   lista.js — página lista.html
   Lista de compras: adicionar itens, marcar como comprado e remover.
   (usa comum.js e dados.js)
   ===================================================================== */

const formulario = document.querySelector("#formulario-lista");
const categoriaItem = document.querySelector("#categoria-item");
const campoItem = document.querySelector("#item");
const campoQuantidade = document.querySelector("#quantidade-item");
const campoUnidade = document.querySelector("#unidade-item");
const listaItens = document.querySelector("#lista-itens");
const mensagemListaVazia = document.querySelector("#mensagem-lista-vazia");

// A lista fica salva no navegador com o nome "listaCompras"
const lerLista = () => lerDados("listaCompras", []);
const salvarLista = (lista) => salvarDados("listaCompras", lista);

// Quando a categoria muda, refaz as opções do campo "Item"
function preencherItens() {
  campoItem.disabled = !categoriaItem.value;

  let opcoes = `<option value="">
    ${categoriaItem.value ? "Selecione um item" : "Escolha primeiro uma categoria"}
  </option>`;

  if (categoriaItem.value) {
    for (const item of catalogo[categoriaItem.value]) {
      opcoes += `<option value="${item.nome}">${item.nome}</option>`;
    }
  }

  campoItem.innerHTML = opcoes;
}

// Monta o HTML de um item da lista
function criarItem(item) {
  return `
    <article class="item-lista ${item.comprado ? "comprado" : ""}">
      <input
        type="checkbox"
        id="item-${item.id}"
        data-id="${item.id}"
        ${item.comprado ? "checked" : ""}
        aria-label="Marcar ${item.nome} como comprado"
      >

      <img class="imagem-item" src="${item.imagem}" alt="${item.nome}">

      <div class="informacoes-item">
        <label for="item-${item.id}">${item.nome}</label>
        <p>${nomesCategorias[item.categoria]} • Quantidade: ${item.quantidade} ${item.unidade}</p>
      </div>

      <button
        type="button"
        class="botao-remover-item"
        data-id="${item.id}"
        aria-label="Remover ${item.nome} da lista"
      >Remover</button>
    </article>
  `;
}

// Desenha a lista inteira na tela
function exibirLista() {
  const lista = lerLista();

  listaItens.innerHTML = lista.map(criarItem).join("");
  mensagemListaVazia.hidden = lista.length > 0;
}

// Botão "Adicionar"
formulario.addEventListener("submit", (evento) => {
  evento.preventDefault();

  const categoria = categoriaItem.value;
  const nome = campoItem.value;
  const quantidade = Number(campoQuantidade.value);
  const unidade = campoUnidade.value;

  if (!categoria || !nome || !(quantidade > 0) || !unidade) {
    alert("Preencha todos os campos corretamente.");
    return;
  }

  const lista = lerLista();

  // Se o mesmo item (mesma categoria e unidade) já está na lista, só soma a quantidade
  const itemExistente = lista.find(
    (item) => item.nome === nome && item.categoria === categoria && item.unidade === unidade
  );

  if (itemExistente) {
    itemExistente.quantidade += quantidade;
  } else {
    const itemDoCatalogo = catalogo[categoria].find((item) => item.nome === nome);

    lista.push({
      id: crypto.randomUUID(),
      categoria: categoria,
      nome: nome,
      imagem: itemDoCatalogo.imagem,
      quantidade: quantidade,
      unidade: unidade,
      comprado: false
    });
  }

  salvarLista(lista);

  formulario.reset(); // limpa o formulário (a quantidade volta para 1)
  preencherItens();
  exibirLista();
});

// Marcar / desmarcar como comprado (o evento "change" vem da caixinha)
listaItens.addEventListener("change", (evento) => {
  const lista = lerLista();
  const item = lista.find((i) => i.id === evento.target.dataset.id);
  if (!item) return;

  item.comprado = evento.target.checked;

  salvarLista(lista);
  exibirLista();
});

// Botão "Remover"
listaItens.addEventListener("click", (evento) => {
  const botao = evento.target.closest(".botao-remover-item");
  if (!botao) return;

  salvarLista(lerLista().filter((item) => item.id !== botao.dataset.id));
  exibirLista();
});

categoriaItem.addEventListener("change", preencherItens);

// Ao abrir a página
preencherItens();
exibirLista();
