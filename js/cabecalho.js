document.addEventListener("DOMContentLoaded", () => {
  const acoesUsuario = document.querySelector("#acoes-usuario");

  if (!acoesUsuario) {
    console.warn("Elemento #acoes-usuario não encontrado.");
    return;
  }

  const usuarioLogado = localStorage.getItem("usuarioLogado");
  const usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];

  const usuarioAtual = usuarios.find(
    (usuario) => usuario.id === usuarioLogado
  );

  if (!usuarioAtual) {
    return;
  }

  const primeiroNome = usuarioAtual.nome
    ? usuarioAtual.nome.split(" ")[0]
    : "usuário";

  elemento.textContent = `
    <span class="saudacao-usuario">
      Olá, ${primeiroNome}
    </span>

    <button
      type="button"
      class="botao-sair"
      id="botao-sair"
    >
      Sair
    </button>
  `;

  const botaoSair = document.querySelector("#botao-sair");

  if (botaoSair) {
    botaoSair.addEventListener("click", () => {
      localStorage.removeItem("usuarioLogado");
      window.location.href = "index.html";
    });
  }
});