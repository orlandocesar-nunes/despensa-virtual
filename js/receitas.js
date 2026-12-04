/* =====================================================================
   receitas.js — página receitas.html
   Parte 1: sugere receitas com os alimentos que vencem primeiro.
   Parte 2: carrossel de imagens.
   Parte 3: janela (modal) com a receita completa.
   (usa comum.js e dados.js — as receitas estão em dados.js)
   ===================================================================== */

const listaReceitas = document.querySelector("#lista-receitas");

exigirLogin();

/* ======================= PARTE 1 — SUGESTÕES ======================= */

// Nomes dos 5 alimentos da despensa que vencem primeiro
function alimentosPrioritarios() {
  return lerDespensa()
    .filter((item) => item.categoria !== "limpeza") // produtos de limpeza não entram em receita
    .sort((a, b) => new Date(a.validade) - new Date(b.validade))
    .slice(0, 5)
    .map((item) => item.nome);
}

// HTML do cartão de uma receita (mostra só os ingredientes que o usuário tem)
function criarCartaoReceita(receita) {
  return `
    <article class="cartao-receita">
      <img src="${receita.imagem}" alt="">

      <div class="informacoes-receita">
        <h2>${receita.nome}</h2>
        <p>${receita.descricao}</p>

        <p class="ingredientes">
          <strong>Ingredientes disponíveis:</strong>
          ${receita.ingredientesUsados.join(", ")}
        </p>

        <button type="button" class="botao-ver-receita" data-id="${receita.id}"
                aria-label="Ver receita de ${receita.nome}">
          Ver receita
        </button>
      </div>
    </article>
  `;
}

function exibirReceitas() {
  const prioritarios = alimentosPrioritarios();

  if (prioritarios.length === 0) {
    listaReceitas.innerHTML = `
      <p class="mensagem-vazia">
        Cadastre alimentos na sua despensa para receber sugestões de receitas.
      </p>`;
    return;
  }

  // Guarda apenas receitas que aproveitam alimentos da despensa.
  const sugeridas = [];

  for (const receita of receitas) {
    const ingredientesDisponiveis = receita.ingredientes.filter((ingrediente) =>
      prioritarios.includes(ingrediente)
    );

    if (ingredientesDisponiveis.length > 0) {
      sugeridas.push({
        ...receita,
        ingredientesUsados: ingredientesDisponiveis
      });
    }
  }

  // Mostra primeiro as receitas que aproveitam mais ingredientes.
  sugeridas.sort((a, b) => b.ingredientesUsados.length - a.ingredientesUsados.length);

  if (sugeridas.length === 0) {
    listaReceitas.innerHTML = `
      <p class="mensagem-vazia">
        Ainda não há receitas compatíveis com os alimentos cadastrados na sua despensa.
      </p>`;
    return;
  }

  listaReceitas.innerHTML = sugeridas.map(criarCartaoReceita).join("");
}

/* ======================= PARTE 2 — CARROSSEL =======================
   As imagens ficam lado a lado numa "faixa". Para trocar de imagem,
   deslocamos a faixa para a esquerda (translateX). */

const faixa = document.querySelector("#carrossel-imagens");
const totalImagens = faixa.children.length;
const indicadores = document.querySelectorAll(".indicador");
let imagemAtual = 0;

function mostrarImagem(indice) {
  // o "% totalImagens" faz voltar ao início depois da última (e à última antes da primeira)
  imagemAtual = (indice + totalImagens) % totalImagens;

  faixa.style.transform = `translateX(-${imagemAtual * 100}%)`;

  indicadores.forEach((bolinha, i) => {
    bolinha.classList.toggle("ativo", i === imagemAtual);

    // aria-current diz ao leitor de tela qual é a receita atual
    if (i === imagemAtual) bolinha.setAttribute("aria-current", "true");
    else bolinha.removeAttribute("aria-current");
  });

  // Só o slide visível fica disponível para o leitor de tela
  faixa.querySelectorAll(".slide").forEach((slide, i) => {
    slide.setAttribute("aria-hidden", String(i !== imagemAtual));
  });
}

document.querySelector(".carrossel-botao.proximo")
  .addEventListener("click", () => mostrarImagem(imagemAtual + 1));

document.querySelector(".carrossel-botao.anterior")
  .addEventListener("click", () => mostrarImagem(imagemAtual - 1));

indicadores.forEach((bolinha, i) => {
  bolinha.addEventListener("click", () => mostrarImagem(i));
});

/* ======================= PARTE 3 — MODAL =======================
   <dialog> é um elemento do próprio HTML para janelas; showModal() abre e close() fecha. */

const modal = document.querySelector("#modal-receita");

function abrirReceita(receita) {
  modal.innerHTML = `
    <div class="conteudo-modal-receita">
      <button type="button" class="fechar-modal-receita" aria-label="Fechar receita">×</button>

      <img src="${receita.imagem}" alt="" class="imagem-modal-receita">

      <h2 id="titulo-modal-receita">${receita.nome}</h2>
      <p>${receita.descricao}</p>

      <h3>Ingredientes</h3>
      <ul>${receita.ingredientes.map((ing) => `<li>${ing}</li>`).join("")}</ul>

      <h3>Modo de preparo</h3>
      <ol>${receita.preparo.map((passo) => `<li>${passo}</li>`).join("")}</ol>
    </div>
  `;

  modal.showModal();
}

// Clique em "Ver receita"
listaReceitas.addEventListener("click", (evento) => {
  const botao = evento.target.closest(".botao-ver-receita");
  if (!botao) return;

  abrirReceita(receitas.find((r) => r.id === Number(botao.dataset.id)));
});

// Fecha ao clicar no "×" ou fora da janela (no fundo escuro)
modal.addEventListener("click", (evento) => {
  if (evento.target === modal || evento.target.closest(".fechar-modal-receita")) {
    modal.close();
  }
});

// Ao abrir a página
mostrarImagem(0); // marca o slide inicial para o leitor de tela
exibirReceitas();
