const formulario = document.querySelector("form");
const email = document.querySelector("#email");
const senha = document.querySelector("#senha");
const erroEmail = document.querySelector("#erro-email");
const erroSenha = document.querySelector("#erro-senha");
const botaoSenha = document.querySelector(".mostrar-senha");

function validarEmail() {
  const valido = email.value.trim() !== "" && email.checkValidity();

  email.setAttribute("aria-invalid", valido ? "false" : "true");
  erroEmail.hidden = valido;

  return valido;
}

function validarSenha() {
  const valido = senha.value.length >= 8;

  senha.setAttribute("aria-invalid", valido ? "false" : "true");
  erroSenha.hidden = valido;

  return valido;
}

formulario.addEventListener("submit", (evento) => {
  evento.preventDefault();

  const emailValido = validarEmail();
  const senhaValida = validarSenha();

  if (!emailValido) {
    email.focus();
    return;
  }

  if (!senhaValida) {
    senha.focus();
    return;
  }

  alert("Login realizado com sucesso.");
});

botaoSenha.addEventListener("click", () => {
  const mostrando = senha.type === "text";

  senha.type = mostrando ? "password" : "text";
  botaoSenha.textContent = mostrando ? "Mostrar senha" : "Ocultar senha";
  botaoSenha.setAttribute("aria-pressed", String(!mostrando));
});