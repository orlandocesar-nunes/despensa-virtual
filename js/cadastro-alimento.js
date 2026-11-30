(function () {

const alimentosPorCategoria = {
  frutas: [
    { nome: "Maçã", imagem: "assets/alimentos/maca.png" },
    { nome: "Banana", imagem: "assets/alimentos/banana.png" },
    { nome: "Laranja", imagem: "assets/alimentos/laranja.png" },
    { nome: "Mamão", imagem: "assets/alimentos/mamao.png" },
    { nome: "Morango", imagem: "assets/alimentos/morango.png" }
  ],

  verduras: [
    { nome: "Alface", imagem: "assets/alimentos/alface.png" },
    { nome: "Tomate", imagem: "assets/alimentos/tomate.png" },
    { nome: "Cenoura", imagem: "assets/alimentos/cenoura.png" },
    { nome: "Brócolis", imagem: "assets/alimentos/brocolis.png" },
    { nome: "Batata", imagem: "assets/alimentos/batata.png" }
  ],

  laticinios: [
    { nome: "Leite", imagem: "assets/alimentos/leite.png" },
    { nome: "Queijo", imagem: "assets/alimentos/queijo.png" },
    { nome: "Iogurte", imagem: "assets/alimentos/iogurte.png" },
    { nome: "Manteiga", imagem: "assets/alimentos/manteiga.png" },
    { nome: "Requeijão", imagem: "assets/alimentos/requeijao.png" }
  ],

  carnes: [
    { nome: "Frango", imagem: "assets/alimentos/frango.png" },
    { nome: "Carne bovina", imagem: "assets/alimentos/carne.png" },
    { nome: "Ovo", imagem: "assets/alimentos/ovo.png" },
    { nome: "Peixe", imagem: "assets/alimentos/peixe.png" },
    { nome: "Presunto", imagem: "assets/alimentos/presunto.png" }
  ]

  mantimentos: [
    { nome: "Arroz", arquivo: "assets/alimentos/arroz.png" },
    { nome: "Feijão", arquivo: "assets/alimentos/feijao.png" },
    { nome: "Macarrão", arquivo: "assets/alimentos/macarrao.png" },
    { nome: "Açúcar", arquivo: "assets/alimentos/acucar.png" },
    { nome: "Café", arquivo: "assets/alimentos/cafe.png" },
    { nome: "Óleo", arquivo: "assets/alimentos/oleo.png" },
    { nome: "Sal", arquivo: "assets/alimentos/sal.png" },
    { nome: "Farinha", arquivo: "assets/alimentos/farinha.png" }
  ]
};

const usuarioLogado = localStorage.getItem("usuarioLogado");

if (!usuarioLogado) {
  window.location.href = "login.html";
}

const chaveDespensa = `despensa_${usuarioLogado}`;

if (
  localStorage.getItem(chaveDespensa) === null &&
  localStorage.getItem("despensa") !== null
) {
  localStorage.setItem(chaveDespensa, localStorage.getItem("despensa"));
  localStorage.removeItem("despensa");
}

const formulario = document.querySelector("#formulario-cadastro");
const categoria = document.querySelector("#categoria");
const alimento = document.querySelector("#alimento");
const imagemAlimento = document.querySelector("#imagem-alimento");
const nomeAlimento = document.querySelector("#nome-alimento");
const quantidade = document.querySelector("#quantidade");
const unidade = document.querySelector("#unidade");
const validade = document.querySelector("#validade");

const imagemPadrao = "assets/alimentos/padrao.png";

function atualizarImagem() {
  const indiceSelecionado = alimento.value;
  const itensDaCategoria = alimentosPorCategoria[categoria.value];

  if (!categoria.value || !itensDaCategoria || indiceSelecionado === "") {
    imagemAlimento.src = imagemPadrao;
    imagemAlimento.alt = "Imagem do alimento selecionado";
    nomeAlimento.textContent = "Nenhum alimento selecionado";
    return;
  }

  const alimentoSelecionado = itensDaCategoria[Number(indiceSelecionado)];

  imagemAlimento.src = alimentoSelecionado.imagem;
  imagemAlimento.alt = `Imagem de ${alimentoSelecionado.nome}`;
  nomeAlimento.textContent = alimentoSelecionado.nome;
}

function preencherAlimentos() {
  alimento.innerHTML = "";
  alimento.disabled = !categoria.value;

  const opcaoInicial = document.createElement("option");
  opcaoInicial.value = "";
  opcaoInicial.textContent = categoria.value
    ? "Selecione um alimento"
    : "Escolha primeiro uma categoria";

  alimento.appendChild(opcaoInicial);

  if (!categoria.value) {
    atualizarImagem();
    return;
  }

  alimentosPorCategoria[categoria.value].forEach((item, indice) => {
    const opcao = document.createElement("option");
    opcao.value = String(indice);
    opcao.textContent = item.nome;
    alimento.appendChild(opcao);
  });

  atualizarImagem();
}

function validarFormulario() {
  let formularioValido = true;

  const campos = [
    {
      elemento: categoria,
      valido: categoria.value !== ""
    },
    {
      elemento: alimento,
      valido: alimento.value !== ""
    },
    {
      elemento: quantidade,
      valido: quantidade.value !== "" && Number(quantidade.value) > 0
    },
    {
      elemento: unidade,
      valido: unidade.value !== ""
    },
    {
      elemento: validade,
      valido: validade.value !== ""
    }
  ];

  campos.forEach((campo) => {
    if (campo.valido) {
      campo.elemento.setAttribute("aria-invalid", "false");
    } else {
      campo.elemento.setAttribute("aria-invalid", "true");
      formularioValido = false;
    }
  });

  return formularioValido;
}

function salvarAlimento(evento) {
  evento.preventDefault();

  const formularioValido = validarFormulario();

  if (!formularioValido) {
    alert("Preencha todos os campos obrigatórios antes de cadastrar.");
    return;
  }

  const alimentoSelecionado =
    alimentosPorCategoria[categoria.value][Number(alimento.value)];

  const novoAlimento = {
    id: crypto.randomUUID(),
    categoria: categoria.value,
    nome: alimentoSelecionado.nome,
    imagem: alimentoSelecionado.imagem,
    quantidade: Number(quantidade.value),
    unidade: unidade.value,
    validade: validade.value,
    status: "ativo"
  };

  const despensa = JSON.parse(localStorage.getItem(chaveDespensa) || "[]");
  despensa.push(novoAlimento);

  localStorage.setItem(chaveDespensa, JSON.stringify(despensa));

  alert("Alimento cadastrado com sucesso!");

  formulario.reset();
  alimento.disabled = true;

  alimento.innerHTML = `
    <option value="">Escolha primeiro uma categoria</option>
  `;

  atualizarImagem();
}

categoria.addEventListener("change", preencherAlimentos);
alimento.addEventListener("change", atualizarImagem);
formulario.addEventListener("submit", salvarAlimento);

preencherAlimentos();

})();
