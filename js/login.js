const formularioLogin = document.querySelector("#formulario-login");
const campoEmail = document.querySelector("#email");
const campoSenha = document.querySelector("#senha");
const erroEmail = document.querySelector("#erro-email");
const erroSenha = document.querySelector("#erro-senha");

const botaoMostrarSenha = document.querySelector(
  "#botao-mostrar-senha"
);

function limparErros() {
  erroEmail.hidden = true;
  erroEmail.textContent = "";

  erroSenha.hidden = true;
  erroSenha.textContent = "";

  campoEmail.setAttribute("aria-invalid", "false");
  campoSenha.setAttribute("aria-invalid", "false");
}

function validarCampos() {
  let formularioValido = true;

  const emailValido =
    campoEmail.value.trim() !== "" &&
    campoEmail.checkValidity();

  const senhaValida = campoSenha.value.length >= 8;

  if (!emailValido) {
    erroEmail.textContent = "Informe um e-mail válido.";
    erroEmail.hidden = false;

    campoEmail.setAttribute("aria-invalid", "true");

    formularioValido = false;
  }

  if (!senhaValida) {
    erroSenha.textContent =
      "A senha deve ter pelo menos 8 caracteres.";

    erroSenha.hidden = false;

    campoSenha.setAttribute("aria-invalid", "true");

    formularioValido = false;
  }

  return formularioValido;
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

function gerarSalt() {
  const salt = crypto.getRandomValues(new Uint8Array(16));

  return Array.from(salt)
    .map((byte) => byte.toString(16).padStart(2, "0"))
    .join("");
}

async function verificarSenha(usuario, senhaDigitada) {
  if (usuario.senhaHash && usuario.senhaSalt) {
    const hashDigitado = await gerarHashSenha(
      senhaDigitada,
      usuario.senhaSalt
    );

    return hashDigitado === usuario.senhaHash;
  }

  if (usuario.senha !== undefined) {
    if (usuario.senha !== senhaDigitada) {
      return false;
    }

    const salt = gerarSalt();

    const hash = await gerarHashSenha(
      senhaDigitada,
      salt
    );

    usuario.senhaSalt = salt;
    usuario.senhaHash = hash;

    delete usuario.senha;

    const usuarios = JSON.parse(
      localStorage.getItem("usuarios")
    ) || [];

    const indice = usuarios.findIndex(
      (item) => item.id === usuario.id
    );

    if (indice !== -1) {
      usuarios[indice] = usuario;

      localStorage.setItem(
        "usuarios",
        JSON.stringify(usuarios)
      );
    }

    return true;
  }

  return false;
}

async function realizarLogin(evento) {
  evento.preventDefault();

  limparErros();

  const camposValidos = validarCampos();

  if (!camposValidos) {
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

  const emailNormalizado = campoEmail.value
    .trim()
    .toLowerCase();

  const usuarioEncontrado = usuarios.find(
    (usuario) => usuario.email === emailNormalizado
  );

  if (!usuarioEncontrado) {
    erroEmail.textContent = "E-mail ou senha incorretos.";
    erroEmail.hidden = false;

    campoEmail.setAttribute("aria-invalid", "true");
    campoEmail.focus();

    return;
  }

  const senhaCorreta = await verificarSenha(
    usuarioEncontrado,
    campoSenha.value
  );

  if (!senhaCorreta) {
    erroEmail.textContent = "E-mail ou senha incorretos.";
    erroEmail.hidden = false;

    campoEmail.setAttribute("aria-invalid", "true");
    campoEmail.focus();

    return;
  }

  localStorage.setItem(
    "usuarioLogado",
    usuarioEncontrado.id
  );

  window.location.href = "alimentos.html";
}

function alternarSenha() {
  const senhaEstaVisivel = campoSenha.type === "text";

  if (senhaEstaVisivel) {
    campoSenha.type = "password";

    botaoMostrarSenha.textContent = "Mostrar";

    botaoMostrarSenha.setAttribute(
      "aria-pressed",
      "false"
    );
  } else {
    campoSenha.type = "text";

    botaoMostrarSenha.textContent = "Ocultar";

    botaoMostrarSenha.setAttribute(
      "aria-pressed",
      "true"
    );
  }
}

formularioLogin.addEventListener(
  "submit",
  realizarLogin
);

botaoMostrarSenha.addEventListener(
  "click",
  alternarSenha
);