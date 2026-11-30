/* =====================================================================
   cadastro-usuario.js — página cadastro.html
   Valida o formulário e cria a conta do usuário.
   (usa funções de comum.js)
   ===================================================================== */

const formulario = document.querySelector("#formulario-cadastro-usuario");
const nome = document.querySelector("#nome");
const email = document.querySelector("#email");
const senha = document.querySelector("#senha");
const confirmarSenha = document.querySelector("#confirmar-senha");

const erroNome = document.querySelector("#erro-nome");
const erroEmail = document.querySelector("#erro-email");
const erroSenha = document.querySelector("#erro-senha");
const erroConfirmarSenha = document.querySelector("#erro-confirmar-senha");

// Roda quando o usuário clica em "Criar conta"
formulario.addEventListener("submit", async (evento) => {
  evento.preventDefault(); // impede a página de recarregar

  // 1) Valida cada campo (todos são validados, para mostrar todos os erros de uma vez)
  const nomeValido = validarCampo(
    nome, erroNome,
    nome.value.trim() !== "",
    "Informe seu nome."
  );
  const emailValido = validarCampo(
    email, erroEmail,
    email.value.trim() !== "" && email.checkValidity(),
    "Informe um e-mail válido, como nome@exemplo.com."
  );
  const senhaValida = validarCampo(
    senha, erroSenha,
    senha.value.length >= 8,
    "A senha deve ter pelo menos 8 caracteres."
  );
  const confirmacaoValida = validarCampo(
    confirmarSenha, erroConfirmarSenha,
    confirmarSenha.value !== "" && confirmarSenha.value === senha.value,
    "As senhas não são iguais."
  );

  if (!(nomeValido && emailValido && senhaValida && confirmacaoValida)) {
    document.querySelector('[aria-invalid="true"]').focus();
    return;
  }

  if (!crypto.subtle) {
    alert("Não foi possível utilizar a criptografia neste navegador. Abra o projeto pelo localhost.");
    return;
  }

  // 2) O e-mail já está em uso?
  const usuarios = lerDados("usuarios", []);
  const emailDigitado = email.value.trim().toLowerCase();

  if (usuarios.some((u) => u.email === emailDigitado)) {
    validarCampo(email, erroEmail, false, "Este e-mail já está cadastrado.");
    email.focus();
    return;
  }

  // 3) Cria o usuário. A senha vira hash + salt (veja gerarHash em comum.js)
  const salt = crypto.randomUUID();

  usuarios.push({
    id: crypto.randomUUID(),
    nome: nome.value.trim(),
    email: emailDigitado,
    senhaSalt: salt,
    senhaHash: await gerarHash(senha.value, salt)
  });

  salvarDados("usuarios", usuarios);

  alert("Conta criada com sucesso!");
  window.location.href = "login.html";
});
