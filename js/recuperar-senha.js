/* =====================================================================
   recuperar-senha.js — página recuperar-senha.html
   Funciona em 2 etapas:
     1) o usuário informa o e-mail e o site gera um código de 6 dígitos;
     2) ele digita o código + uma nova senha e a senha é trocada.
   Em um site real o código seria enviado por e-mail (isso exige servidor).
   Aqui ele é mostrado na tela, só para demonstrar o fluxo.
   (usa funções de comum.js)
   ===================================================================== */

const formularioEmail = document.querySelector("#formulario-email");
const formularioNovaSenha = document.querySelector("#formulario-nova-senha");

const email = document.querySelector("#email");
const codigo = document.querySelector("#codigo");
const novaSenha = document.querySelector("#nova-senha");
const confirmarNovaSenha = document.querySelector("#confirmar-nova-senha");

const erroEmail = document.querySelector("#erro-email");
const erroCodigo = document.querySelector("#erro-codigo");
const erroNovaSenha = document.querySelector("#erro-nova-senha");
const erroConfirmar = document.querySelector("#erro-confirmar-nova-senha");

const codigoExibido = document.querySelector("#codigo-exibido");
const mensagemSucesso = document.querySelector("#mensagem-sucesso");

// Informações da recuperação em andamento (ficam só na memória da página)
let emailRecuperacao = "";   // de quem está recuperando
let codigoGerado = "";       // o código correto
let codigoExpiraEm = 0;      // horário limite (em milissegundos)
let tentativasRestantes = 3; // erros permitidos antes de pedir outro código

const minutosDeValidade = 10;

// Volta para a etapa 1 e esquece o código
function voltarParaEtapa1() {
  codigoGerado = "";
  formularioNovaSenha.reset();
  formularioNovaSenha.hidden = true;
  formularioEmail.hidden = false;
  email.focus();
}

/* ---------------- ETAPA 1: e-mail ---------------- */

formularioEmail.addEventListener("submit", (evento) => {
  evento.preventDefault();

  const emailValido = validarCampo(
    email, erroEmail,
    email.value.trim() !== "" && email.checkValidity(),
    "Informe um e-mail válido."
  );
  if (!emailValido) {
    email.focus();
    return;
  }

  // A conta existe?
  const emailDigitado = email.value.trim().toLowerCase();
  const existe = lerDados("usuarios", []).some((u) => u.email === emailDigitado);

  if (!existe) {
    validarCampo(email, erroEmail, false, "Não encontramos uma conta com este e-mail.");
    email.focus();
    return;
  }

  // Gera um número aleatório de 6 dígitos (entre 100000 e 999999)
  const sorteio = crypto.getRandomValues(new Uint32Array(1))[0];
  codigoGerado = String(100000 + (sorteio % 900000));

  emailRecuperacao = emailDigitado;
  codigoExpiraEm = Date.now() + minutosDeValidade * 60 * 1000;
  tentativasRestantes = 3;

  // Passa para a etapa 2
  codigoExibido.textContent = codigoGerado;
  formularioEmail.hidden = true;
  formularioNovaSenha.hidden = false;
  codigo.focus();
});

/* ---------------- ETAPA 2: código + nova senha ---------------- */

formularioNovaSenha.addEventListener("submit", async (evento) => {
  evento.preventDefault();

  const codigoPreenchido = validarCampo(
    codigo, erroCodigo,
    codigo.value.trim().length === 6,
    "O código tem 6 dígitos."
  );
  const senhaValida = validarCampo(
    novaSenha, erroNovaSenha,
    novaSenha.value.length >= 8,
    "A senha deve ter pelo menos 8 caracteres."
  );
  const confirmacaoValida = validarCampo(
    confirmarNovaSenha, erroConfirmar,
    confirmarNovaSenha.value !== "" && confirmarNovaSenha.value === novaSenha.value,
    "As senhas não são iguais."
  );

  if (!(codigoPreenchido && senhaValida && confirmacaoValida)) {
    document.querySelector('[aria-invalid="true"]').focus();
    return;
  }

  // O código venceu?
  if (Date.now() > codigoExpiraEm) {
    voltarParaEtapa1();
    validarCampo(email, erroEmail, false, "O código expirou. Gere um novo.");
    return;
  }

  // O código está certo? Só 3 tentativas, para ninguém sair chutando números
  if (codigo.value.trim() !== codigoGerado) {
    tentativasRestantes -= 1;

    if (tentativasRestantes === 0) {
      voltarParaEtapa1();
      validarCampo(email, erroEmail, false, "Muitos erros. Gere um novo código.");
    } else {
      validarCampo(codigo, erroCodigo, false, `Código incorreto. Restam ${tentativasRestantes} tentativa(s).`);
      codigo.focus();
    }
    return;
  }

  if (!crypto.subtle) {
    alert("Não foi possível utilizar a criptografia neste navegador. Abra o projeto pelo localhost.");
    return;
  }

  // Tudo certo: troca a senha. Um novo salt + um novo hash (veja gerarHash em comum.js)
  const usuarios = lerDados("usuarios", []);
  const usuario = usuarios.find((u) => u.email === emailRecuperacao);

  usuario.senhaSalt = crypto.randomUUID();
  usuario.senhaHash = await gerarHash(novaSenha.value, usuario.senhaSalt);

  salvarDados("usuarios", usuarios);
  codigoGerado = ""; // o código só vale uma vez

  formularioNovaSenha.hidden = true;
  mensagemSucesso.hidden = false;

  // Sem redirecionamento automático (WCAG 2.2.1): a pessoa vai ao login quando quiser
  mensagemSucesso.querySelector("a").focus();
});

document.querySelector("#botao-outro-email").addEventListener("click", voltarParaEtapa1);