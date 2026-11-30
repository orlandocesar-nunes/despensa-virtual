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
  return valido;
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

function montarCabecalho() {
  const cabecalho = document.querySelector("#cabecalho");
  if (!cabecalho) return;

  // Visitante vê "Entrar / Cadastre-se"; usuário logado vê "Olá, nome / Sair".
  const areaUsuario = usuarioAtual
    ? `<span class="saudacao-usuario" id="saudacao"></span>
       <button type="button" class="botao-sair" id="botao-sair">Sair</button>`
    : `<a href="login.html" class="botao-entrar">Entrar</a>
       <a href="cadastro.html" class="botao-cadastrar">Cadastre-se</a>`;

  cabecalho.innerHTML = `
    <a href="index.html" class="marca">sua despensa virtual.</a>

    <nav class="navegacao" aria-label="Navegação principal">
      <a href="index.html">Início</a>
      <a href="alimentos.html">Alimentos</a>
      <a href="receitas.html">Receitas</a>
      <a href="lista.html">Lista de compras</a>
    </nav>

    <div class="acoes-usuario">${areaUsuario}</div>
  `;

  if (usuarioAtual) {
    // textContent (e não innerHTML) evita que um nome com código HTML seja executado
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
