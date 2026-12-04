/* =====================================================================
   lista.js — página lista.html
   Lista de compras: adicionar itens, marcar como comprado e remover.
   (usa comum.js e dados.js)
   ===================================================================== */

exigirLogin();

const formulario = document.querySelector("#formulario-lista");
const categoriaItem = document.querySelector("#categoria-item");
const campoItem = document.querySelector("#item");
const campoQuantidade = document.querySelector("#quantidade-item");
const campoUnidade = document.querySelector("#unidade-item");
const listaItens = document.querySelector("#lista-itens");
const mensagemListaVazia = document.querySelector("#mensagem-lista-vazia");
const avisos = document.querySelector("#avisos"); // texto só para leitor de tela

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
      >

      <img class="imagem-item" src="${item.imagem}" alt="">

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

  atualizarContadorCarrinho(); // mantém a bolinha do carrinho em dia
}

// Botão "Adicionar"
formulario.addEventListener("submit", (evento) => {
  evento.preventDefault();

  const categoria = categoriaItem.value;
  const nome = campoItem.value;
  const quantidade = Number(campoQuantidade.value);
  const unidade = campoUnidade.value;

  const categoriaValida = validarCampo(categoriaItem, document.querySelector("#erro-categoria-item"), categoria !== "", "Escolha uma categoria.");
  const itemValido = validarCampo(campoItem, document.querySelector("#erro-item"), nome !== "", "Escolha um item.");
  const quantidadeValida = validarCampo(campoQuantidade, document.querySelector("#erro-quantidade-item"), quantidade > 0, "Informe uma quantidade maior que zero.");

  if (!(categoriaValida && itemValido && quantidadeValida)) {
    formulario.querySelector('[aria-invalid="true"]').focus();
    return;
  }

  const lista = lerLista();

  // Se o mesmo item (mesma categoria e unidade) já está na lista, só soma a quantidade
  const itemExistente = lista.find((item) =>
    item.nome === nome &&
    item.categoria === categoria &&
    item.unidade === unidade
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
  anunciar(avisos, `${nome} adicionado à lista.`);
});

// Marcar / desmarcar como comprado (o evento "change" vem da caixinha)
listaItens.addEventListener("change", (evento) => {
  const lista = lerLista();
  const item = lista.find((i) => i.id === evento.target.dataset.id);
  if (!item) return;

  item.comprado = evento.target.checked;

  salvarLista(lista);
  exibirLista();
  anunciar(avisos, `${item.nome} ${item.comprado ? "marcado como comprado" : "desmarcado"}.`);

  // A lista foi redesenhada: devolve o foco à mesma caixinha
  document.querySelector(`#item-${item.id}`).focus();
});

// Botão "Remover"
listaItens.addEventListener("click", (evento) => {
  const botao = evento.target.closest(".botao-remover-item");
  if (!botao) return;

  const item = lerLista().find((i) => i.id === botao.dataset.id);
  if (!item) return;

  // Remover apaga o dado do usuário: pede confirmação (WCAG 3.3.4)
  if (!confirm(`Remover ${item.nome} da lista?`)) return;

  const posicao = [...listaItens.querySelectorAll(".botao-remover-item")].indexOf(botao);

  salvarLista(lerLista().filter((i) => i.id !== item.id));
  exibirLista();
  anunciar(avisos, `${item.nome} removido da lista.`);

  // O botão clicado sumiu: o foco vai para o botão que ocupa o lugar dele
  const botoes = listaItens.querySelectorAll(".botao-remover-item");
  (botoes[posicao] || botoes[botoes.length - 1] || document.querySelector("#titulo-lista")).focus();
});

categoriaItem.addEventListener("change", preencherItens);

// Ao abrir a página
preencherItens();
exibirLista();
