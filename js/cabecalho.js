document.addEventListener("DOMContentLoaded", () => {
  const acoesUsuario = document.querySelector("#acoes-usuario");

  if (!acoesUsuario) return;

  const usuarioLogado = localStorage.getItem("usuarioLogado");
  const usuarios = JSON.parse(localStorage.getItem("usuarios") || "[]");
  const usuarioAtual = usuarios.find((usuario) => usuario.id === usuarioLogado);

  if (!usuarioAtual) return;

  const primeiroNome = usuarioAtual.nome
    ? usuarioAtual.nome.trim().split(/\\s+/)[0]
    : "usuário";

  acoesUsuario.replaceChildren();

  const saudacao = document.createElement("span");
  saudacao.className = "saudacao-usuario";
  saudacao.textContent = `Olá, ${primeiroNome}`;

  const botaoSair = document.createElement("button");
  botaoSair.type = "button";
  botaoSair.className = "botao-sair";
  botaoSair.id = "botao-sair";
  botaoSair.textContent = "Sair";

  botaoSair.addEventListener("click", () => {
    localStorage.removeItem("usuarioLogado");
    window.location.href = "index.html";
  });

  acoesUsuario.append(saudacao, botaoSair);
});
