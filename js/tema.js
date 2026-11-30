/* =====================================================================
   tema.js — modo claro / escuro
   Carregado no <head> de TODAS as páginas, antes do desenho da tela,
   para a cor certa já aparecer (sem "piscar" de claro para escuro).
   Ordem de decisão: 1) escolha salva do usuário  2) tema do sistema.
   ===================================================================== */
(function () {
  const raiz = document.documentElement;
  const consultaEscuro = window.matchMedia ? window.matchMedia("(prefers-color-scheme: dark)") : null;

  // O localStorage pode estar bloqueado (modo privado, etc.): por isso o try/catch
  function lerEscolha() {
    try { return localStorage.getItem("tema"); } catch (erro) { return null; }
  }
  function salvarEscolha(tema) {
    try { localStorage.setItem("tema", tema); } catch (erro) { /* sem problema: só não lembra */ }
  }

  // Mostra no botão se o modo escuro está ligado (aria-pressed lido pelo leitor de tela)
  function atualizarBotoes() {
    const escuro = raiz.getAttribute("data-tema") === "escuro";
    document.querySelectorAll(".botao-tema").forEach((botao) => {
      botao.setAttribute("aria-pressed", String(escuro));
    });
  }

  function aplicar(tema) {
    raiz.setAttribute("data-tema", tema);
    atualizarBotoes();
  }

  const escolhido = lerEscolha();
  aplicar(escolhido === "claro" || escolhido === "escuro"
    ? escolhido
    : (consultaEscuro && consultaEscuro.matches ? "escuro" : "claro"));

  // Enquanto o usuário não escolheu, acompanha o sistema
  if (consultaEscuro && consultaEscuro.addEventListener) {
    consultaEscuro.addEventListener("change", (evento) => {
      if (!lerEscolha()) aplicar(evento.matches ? "escuro" : "claro");
    });
  }

  // Um único ouvinte serve para todos os botões de tema da página
  document.addEventListener("click", (evento) => {
    if (!evento.target.closest(".botao-tema")) return;
    const novoTema = raiz.getAttribute("data-tema") === "escuro" ? "claro" : "escuro";
    salvarEscolha(novoTema);
    aplicar(novoTema);
  });

  // HTML do botão (o texto "Modo escuro" é só para leitor de tela; o ícone troca por CSS)
  window.HTML_BOTAO_TEMA = `
    <button type="button" class="botao-tema" aria-pressed="false" title="Modo escuro">
      <svg class="icone-lua" viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" focusable="false">
        <path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z" fill="none" stroke="currentColor"
              stroke-width="1.8" stroke-linejoin="round"/>
      </svg>
      <svg class="icone-sol" viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" focusable="false">
        <circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="1.8"/>
        <path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"
              fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>
      </svg>
      <span class="so-leitor">Modo escuro</span>
    </button>`;

  // Páginas de login/cadastro têm cabeçalho fixo: o botão entra no espaço reservado
  document.addEventListener("DOMContentLoaded", () => {
    document.querySelectorAll(".acoes-login").forEach((area) => {
      area.insertAdjacentHTML("beforeend", window.HTML_BOTAO_TEMA);
    });
    atualizarBotoes();
  });
})();
