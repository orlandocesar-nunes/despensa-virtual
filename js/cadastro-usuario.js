const formulario = document.querySelector("#formulario-cadastro-usuario");
const nome = document.querySelector("#nome");
const email = document.querySelector("#email");
const senha = document.querySelector("#senha");
const confirmarSenha = document.querySelector("#confirmar-senha");

const erroNome = document.querySelector("#erro-nome");
const erroEmail = document.querySelector("#erro-email");
const erroSenha = document.querySelector("#erro-senha");
const erroConfirmarSenha = document.querySelector("#erro-confirmar-senha");

function validarCampo(campo, erro, valido, mensagem) {
  if (valido) {
    campo.setAttribute("aria-invalid", "false");
    erro.hidden = true;
    return true;
  }

  campo.setAttribute("aria-invalid", "true");
  erro.textContent = mensagem;
  erro.hidden = false;
  return false;
}

function validarFormulario() {
  const nomeValido = validarCampo(
    nome,
    erroNome,
    nome.value.trim() !== "",
    "Informe seu nome."
  );

  const emailValido = validarCampo(
    email,
    erroEmail,
    email.value.trim() !== "" && email.checkValidity(),
    "Informe um e-mail válido, como nome@exemplo.com."
  );

  const senhaValida = validarCampo(
    senha,
    erroSenha,
    senha.value.length >= 8,
    "A senha deve ter pelo menos 8 caracteres."
  );

  const confirmacaoValida = validarCampo(
    confirmarSenha,
    erroConfirmarSenha,
    confirmarSenha.value === senha.value && confirmarSenha.value !== "",
    "As senhas não são iguais."
  );

  return nomeValido && emailValido && senhaValida && confirmacaoValida;
}

formulario.addEventListener("submit", (evento) => {
  evento.preventDefault();

  const formularioValido = validarFormulario();

  if (!formularioValido) {
    const primeiroCampoInvalido = document.querySelector(
      '[aria-invalid="true"]'
    );

    primeiroCampoInvalido.focus();
    return;
  }

  const usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];

  const emailJaCadastrado = usuarios.some(
    (usuario) => usuario.email === email.value.trim().toLowerCase()
  );

  if (emailJaCadastrado) {
    email.setAttribute("aria-invalid", "true");
    erroEmail.textContent = "Este e-mail já está cadastrado.";
    erroEmail.hidden = false;
    email.focus();
    return;
  }

  const novoUsuario = {
    id: crypto.randomUUID(),
    nome: nome.value.trim(),
    email: email.value.trim().toLowerCase(),
    senha: senha.value
  };

  usuarios.push(novoUsuario);

  localStorage.setItem("usuarios", JSON.stringify(usuarios));

  alert("Conta criada com sucesso!");

  formulario.reset();

  window.location.href = "login.html";
});