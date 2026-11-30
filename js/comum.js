/* =====================================================================
   comum.js — funções usadas por VÁRIAS páginas
   Deve ser carregado antes do script de cada página.
   Aqui ficam: acesso aos dados salvos, usuário logado, validação de
   campos, criptografia da senha e o cabeçalho/rodapé.
   ===================================================================== */

/* ---------- 1. Dados salvos no navegador (localStorage) ----------
   O localStorage guarda só texto. Por isso usamos JSON:
   JSON.stringify transforma objeto em texto e JSON.parse faz o caminho inverso. */

function lerDados(chave, valorPadrao) {
  const texto = localStorage.getItem(chave);
  return texto ? JSON.parse(texto) : valorPadrao;
}

function salvarDados(chave, valor) {
  localStorage.setItem(chave, JSON.stringify(valor));
}

/* ---------- 2. Usuário logado ---------- */

// No login guardamos só o id do usuário; aqui descobrimos quem ele é.
const idUsuarioLogado = localStorage.getItem("usuarioLogado");
const usuarioAtual = lerDados("usuarios", []).find((u) => u.id === idUsuarioLogado);

// Cada usuário tem a sua própria despensa: "despensa_" + id dele.
const chaveDespensa = `despensa_${idUsuarioLogado}`;
const lerDespensa = () => lerDados(chaveDespensa, []);
const salvarDespensa = (despensa) => salvarDados(chaveDespensa, despensa);

// Páginas que exigem login chamam esta função no início.
function exigirLogin() {
  if (!usuarioAtual) {
    window.location.href = "login.html";
  }
}

/* ---------- 3. Validação de campos ----------
   Se o campo é válido, esconde a mensagem de erro; se não, mostra a mensagem.
   Devolve true/false para o formulário saber se pode continuar. */

function validarCampo(campo, elementoErro, valido, mensagem) {
  campo.setAttribute("aria-invalid", valido ? "false" : "true");
  elementoErro.textContent = valido ? "" : mensagem;
  elementoErro.hidden = valido;

  // Liga o campo à mensagem de erro: o leitor de tela lê o erro quando o campo recebe foco
  if (elementoErro.id) {
    const ids = (campo.getAttribute("aria-describedby") || "")
      .split(" ")
      .filter((id) => id && id !== elementoErro.id);
    if (!valido) ids.push(elementoErro.id);

    if (ids.length > 0) campo.setAttribute("aria-describedby", ids.join(" "));
    else campo.removeAttribute("aria-describedby");
  }

  return valido;
}

// Avisa o leitor de tela (e mostra o texto, se o elemento for visível).
// Limpa antes de escrever para a mesma frase ser anunciada de novo.
function anunciar(elemento, texto) {
  elemento.textContent = "";
  setTimeout(() => { elemento.textContent = texto; }, 50);
}

/* ---------- 4. Senha criptografada ----------
   Nunca guardamos a senha em texto puro. Guardamos um "hash": um código
   gerado a partir da senha + um "salt" (texto aleatório), que não dá para
   desfazer. No login, geramos o hash da senha digitada e comparamos. */

async function gerarHash(senha, salt) {
  const codificador = new TextEncoder(); // texto -> bytes

  const chave = await crypto.subtle.importKey(
    "raw", codificador.encode(senha), "PBKDF2", false, ["deriveBits"]
  );

  const bits = await crypto.subtle.deriveBits(
    { name: "PBKDF2", salt: codificador.encode(salt), iterations: 120000, hash: "SHA-256" },
    chave,
    256
  );

  // bytes -> texto hexadecimal
  return Array.from(new Uint8Array(bits))
    .map((byte) => byte.toString(16).padStart(2, "0"))
    .join("");
}

/* ---------- 5. Cabeçalho e rodapé ----------
   São iguais em todas as páginas, então são escritos uma única vez aqui.
   Cada página só tem <header id="cabecalho"> e <footer id="rodape"> vazios. */

// Número de itens pendentes no carrinho (a bolinha e o texto lido pelo leitor de tela).
// Pode ser chamada de novo sempre que a lista de compras mudar.
function atualizarContadorCarrinho() {
  const contador = document.querySelector("#carrinho-contador");
  if (!contador) return;

  const lista = JSON.parse(localStorage.getItem("listaCompras")) || [];
  const pendentes = lista.filter((item) => !item.comprado).length;

  contador.textContent = pendentes;
  contador.hidden = pendentes === 0;

  const nomeAcessivel = pendentes === 0
    ? "Lista de compras"
    : `Lista de compras, ${pendentes} ${pendentes === 1 ? "item pendente" : "itens pendentes"}`;
  contador.closest(".carrinho").setAttribute("aria-label", nomeAcessivel);
}

// Marca no menu a página em que o usuário está (aria-current="page")
function marcarPaginaAtual(cabecalho) {
  const arquivo = window.location.pathname.split("/").pop() || "index.html";

  cabecalho.querySelectorAll(".navegacao a, .carrinho").forEach((link) => {
    if (link.getAttribute("href") === arquivo) link.setAttribute("aria-current", "page");
  });
}

// Menu hambúrguer (celular): abre/fecha o painel e mantém aria-expanded em dia
function configurarMenu(cabecalho) {
  const botao = cabecalho.querySelector("#botao-menu");
  const telaPequena = window.matchMedia("(max-width: 900px)");

  function definirAberto(aberto) {
    botao.setAttribute("aria-expanded", String(aberto));
    cabecalho.classList.toggle("menu-aberto", aberto);
  }

  botao.addEventListener("click", () => {
    definirAberto(botao.getAttribute("aria-expanded") !== "true");
  });

  // Esc fecha o menu e devolve o foco ao botão
  cabecalho.addEventListener("keydown", (evento) => {
    if (evento.key === "Escape" && botao.getAttribute("aria-expanded") === "true") {
      definirAberto(false);
      botao.focus();
    }
  });

  // Clicar fora do cabeçalho também fecha
  document.addEventListener("click", (evento) => {
    if (!cabecalho.contains(evento.target)) definirAberto(false);
  });

  // Ao passar para a tela grande, volta ao estado fechado
  telaPequena.addEventListener("change", () => definirAberto(false));
}

function montarCabecalho() {
  const cabecalho = document.querySelector("#cabecalho");
  if (!cabecalho) return;

  const iconeCarrinho = `
    <a href="lista.html" class="carrinho" aria-label="Lista de compras">
      <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" focusable="false">
        <path d="M3 4h2l2.4 10.2a1 1 0 0 0 1 .8h8.9a1 1 0 0 0 1-.8L20 8H6.2"
              fill="none" stroke="currentColor" stroke-width="1.8"
              stroke-linecap="round" stroke-linejoin="round"/>
        <circle cx="9.5" cy="19" r="1.4" fill="currentColor"/>
        <circle cx="16.5" cy="19" r="1.4" fill="currentColor"/>
      </svg>
      <span class="carrinho-contador" id="carrinho-contador" aria-hidden="true" hidden>0</span>
    </a>`;

  const areaUsuario = usuarioAtual
    ? `<span class="saudacao-usuario" id="saudacao"></span>
       <button type="button" class="botao-sair" id="botao-sair">Sair</button>`
    : `<a href="login.html" class="botao-entrar">Entrar</a>
       <a href="cadastro.html" class="botao-cadastrar">Cadastre-se</a>`;

  cabecalho.innerHTML = `
    <a href="index.html" class="marca">sua despensa virtual.</a>

    <button type="button" class="botao-menu" id="botao-menu" aria-expanded="false" aria-controls="painel-menu">
      <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" focusable="false">
        <line class="linha l1" x1="4" y1="6" x2="20" y2="6"/>
        <line class="linha l2" x1="4" y1="12" x2="20" y2="12"/>
        <line class="linha l3" x1="4" y1="18" x2="20" y2="18"/>
      </svg>
      <span>Menu</span>
    </button>

    <div class="painel-menu" id="painel-menu">
      <nav class="navegacao" aria-label="Navegação principal">
        <a href="index.html">Início</a>
        <a href="alimentos.html">Alimentos</a>
        <a href="receitas.html">Receitas</a>
        <a href="contato.html">Contato</a>
      </nav>

      <div class="acoes-usuario">
        ${iconeCarrinho}
        ${window.HTML_BOTAO_TEMA}
        ${areaUsuario}
      </div>
    </div>
  `;

  configurarMenu(cabecalho);
  marcarPaginaAtual(cabecalho);

  if (usuarioAtual) {
    const primeiroNome = usuarioAtual.nome.split(" ")[0];
    document.querySelector("#saudacao").textContent = `Olá, ${primeiroNome}`;

    document.querySelector("#botao-sair").addEventListener("click", () => {
      localStorage.removeItem("usuarioLogado");
      window.location.href = "index.html";
    });
  }
}

function montarRodape() {
  const rodape = document.querySelector("#rodape");
  if (!rodape) return;

  rodape.innerHTML = `
    <div class="rodape-conteudo">
      <div class="rodape-marca">
        <p class="rodape-nome">sua despensa virtual.</p>
        <p class="rodape-frase">Menos desperdício,<br>mais possibilidades.</p>
      </div>

      <nav class="rodape-navegacao" aria-label="Navegação do rodapé">
        <a href="index.html">Início</a>
        <a href="alimentos.html">Alimentos</a>
        <a href="receitas.html">Receitas</a>
        <a href="lista.html">Lista de compras</a>
        <a href="contato.html">Contato</a>
        <a href="login.html">Entrar</a>
      </nav>
    </div>

    <div class="rodape-base">
      <p>Projeto acadêmico — 2026</p>
      <p>Feito com atenção à alimentação, sustentabilidade e aconchego.</p>
    </div>
  `;
}

montarCabecalho();
montarRodape();

atualizarContadorCarrinho();