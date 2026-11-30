/* =====================================================================
   login.js — página login.html
   Valida o formulário, confere e-mail e senha e registra quem entrou.
   (usa funções de comum.js)
   ===================================================================== */

const formulario = document.querySelector("#formulario-login");
const email = document.querySelector("#email");
const senha = document.querySelector("#senha");
const erroEmail = document.querySelector("#erro-email");
const erroSenha = document.querySelector("#erro-senha");
const botaoMostrarSenha = document.querySelector("#botao-mostrar-senha");

// Roda quando o usuário clica em "Entrar"
formulario.addEventListener("submit", async (evento) => {
  evento.preventDefault(); // impede a página de recarregar

  // 1) Os campos estão preenchidos corretamente?
  const emailValido = validarCampo(
    email, erroEmail,
    email.value.trim() !== "" && email.checkValidity(),
    "Informe um e-mail válido."
  );
  const senhaValida = validarCampo(
    senha, erroSenha,
    senha.value.length >= 8,
    "A senha deve ter pelo menos 8 caracteres."
  );

  if (!emailValido || !senhaValida) {
    document.querySelector('[aria-invalid="true"]').focus();
    return;
  }

  if (!crypto.subtle) {
    alert("Não foi possível utilizar a criptografia neste navegador. Abra o projeto pelo localhost.");
    return;
  }

  // 2) Existe um usuário com esse e-mail?
  const emailDigitado = email.value.trim().toLowerCase();
  const usuario = lerDados("usuarios", []).find((u) => u.email === emailDigitado);

  // 3) A senha digitada gera o mesmo hash que foi guardado no cadastro?
  const hashDigitado = usuario ? await gerarHash(senha.value, usuario.senhaSalt) : null;

  if (!usuario || hashDigitado !== usuario.senhaHash) {
    // Mensagem única de propósito: não revela se foi o e-mail ou a senha que errou
    validarCampo(email, erroEmail, false, "E-mail ou senha incorretos.");
    email.focus();
    return;
  }

  // 4) Deu certo: guarda o id de quem entrou e vai para a despensa
  localStorage.setItem("usuarioLogado", usuario.id);
  window.location.href = "alimentos.html";
});

// Botão "Mostrar / Ocultar" da senha
botaoMostrarSenha.addEventListener("click", () => {
  const estaVisivel = senha.type === "text";

  senha.type = estaVisivel ? "password" : "text";
  botaoMostrarSenha.textContent = estaVisivel ? "Mostrar" : "Ocultar";
  botaoMostrarSenha.setAttribute("aria-pressed", String(!estaVisivel));
});
