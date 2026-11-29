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
    erro.textContent = "";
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
    confirmarSenha.value === senha.value &&
      confirmarSenha.value !== "",
    "As senhas não são iguais."
  );

  return (
    nomeValido &&
    emailValido &&
    senhaValida &&
    confirmacaoValida
  );
}

function gerarSalt() {
  const salt = crypto.getRandomValues(new Uint8Array(16));

  return Array.from(salt)
    .map((byte) => byte.toString(16).padStart(2, "0"))
    .join("");
}

function converterHexadecimalParaBytes(hexadecimal) {
  const bytes = new Uint8Array(hexadecimal.length / 2);

  for (let i = 0; i < bytes.length; i++) {
    bytes[i] = parseInt(
      hexadecimal.substring(i * 2, i * 2 + 2),
      16
    );
  }

  return bytes;
}

async function gerarHashSenha(senha, saltHexadecimal) {
  const salt = converterHexadecimalParaBytes(
    saltHexadecimal
  );

  const chave = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(senha),
    "PBKDF2",
    false,
    ["deriveBits"]
  );

  const resultado = await crypto.subtle.deriveBits(
    {
      name: "PBKDF2",
      salt: salt,
      iterations: 120000,
      hash: "SHA-256"
    },
    chave,
    256
  );

  return Array.from(new Uint8Array(resultado))
    .map((byte) => byte.toString(16).padStart(2, "0"))
    .join("");
}

formulario.addEventListener("submit", async (evento) => {
  evento.preventDefault();

  const formularioValido = validarFormulario();

  if (!formularioValido) {
    const primeiroCampoInvalido = document.querySelector(
      '[aria-invalid="true"]'
    );

    if (primeiroCampoInvalido) {
      primeiroCampoInvalido.focus();
    }

    return;
  }

  if (!crypto.subtle) {
    alert(
      "Não foi possível utilizar a criptografia neste navegador. Abra o projeto pelo localhost."
    );

    return;
  }

  const usuarios = JSON.parse(
    localStorage.getItem("usuarios")
  ) || [];

  const emailNormalizado = email.value.trim().toLowerCase();

  const emailJaCadastrado = usuarios.some(
    (usuario) => usuario.email === emailNormalizado
  );

  if (emailJaCadastrado) {
    email.setAttribute("aria-invalid", "true");
    erroEmail.textContent = "Este e-mail já está cadastrado.";
    erroEmail.hidden = false;
    email.focus();

    return;
  }

  const salt = gerarSalt();

  const hashSenha = await gerarHashSenha(
    senha.value,
    salt
  );

  const novoUsuario = {
    id: crypto.randomUUID(),
    nome: nome.value.trim(),
    email: emailNormalizado,
    senhaSalt: salt,
    senhaHash: hashSenha
  };

  usuarios.push(novoUsuario);

  localStorage.setItem(
    "usuarios",
    JSON.stringify(usuarios)
  );

  alert("Conta criada com sucesso!");

  formulario.reset();

  window.location.href = "login.html";
});