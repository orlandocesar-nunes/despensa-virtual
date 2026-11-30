/* =====================================================================
   contato.js — página contato.html
   Valida o formulário e abre o app de e-mail do usuário com a mensagem pronta.
   (O site não tem servidor, então não dá para "enviar" sozinho:
    o link mailto: é a forma de entregar a mensagem de verdade.)
   (usa funções de comum.js)
   ===================================================================== */

const emailDestino = "orlando.cesar@sempreceub.com";
const limiteMensagem = 500;

const formulario = document.querySelector("#formulario-contato");
const nome = document.querySelector("#nome-contato");
const email = document.querySelector("#email-contato");
const assunto = document.querySelector("#assunto-contato");
const mensagem = document.querySelector("#mensagem-contato");

const erroNome = document.querySelector("#erro-nome-contato");
const erroEmail = document.querySelector("#erro-email-contato");
const erroAssunto = document.querySelector("#erro-assunto-contato");
const erroMensagem = document.querySelector("#erro-mensagem-contato");

const contador = document.querySelector("#contador-contato");
const avisoEnviado = document.querySelector("#mensagem-contato-enviada");

// Quem já está logado não precisa digitar nome e e-mail de novo
if (usuarioAtual) {
  nome.value = usuarioAtual.nome;
  email.value = usuarioAtual.email;
}

// Assim que o usuário corrige um campo, o erro dele some
const camposComErro = [[nome, erroNome], [email, erroEmail], [assunto, erroAssunto], [mensagem, erroMensagem]];

for (const [campo, erro] of camposComErro) {
  campo.addEventListener("input", () => validarCampo(campo, erro, true));
}

// Contador "120 / 500" embaixo da mensagem
mensagem.addEventListener("input", () => {
  contador.textContent = `${mensagem.value.length} / ${limiteMensagem}`;
  avisoEnviado.hidden = true; // voltou a escrever: esconde o aviso de sucesso
});

formulario.addEventListener("submit", (evento) => {
  evento.preventDefault(); // impede a página de recarregar

  // 1) Valida todos os campos (assim todos os erros aparecem juntos)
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
  const assuntoValido = validarCampo(
    assunto, erroAssunto,
    assunto.value !== "",
    "Escolha um assunto."
  );
  const mensagemValida = validarCampo(
    mensagem, erroMensagem,
    mensagem.value.trim().length >= 10,
    "Escreva uma mensagem com pelo menos 10 caracteres."
  );

  if (!(nomeValido && emailValido && assuntoValido && mensagemValida)) {
    document.querySelector('[aria-invalid="true"]').focus();
    return;
  }

  // 2) Monta o e-mail. encodeURIComponent troca espaços e acentos por códigos
  //    que podem ir dentro de um link.
  const titulo = `[Despensa Virtual] ${assunto.value}`;
  const corpo = `${mensagem.value.trim()}\n\n— ${nome.value.trim()} (${email.value.trim()})`;

  window.location.href =
    `mailto:${emailDestino}?subject=${encodeURIComponent(titulo)}&body=${encodeURIComponent(corpo)}`;

  // 3) Avisa que deu certo e limpa só a mensagem
  avisoEnviado.hidden = false;
  assunto.value = "";
  mensagem.value = "";
  contador.textContent = `0 / ${limiteMensagem}`;
});
