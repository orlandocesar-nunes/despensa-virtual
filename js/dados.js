/* =====================================================================
   dados.js — informações FIXAS do projeto (não mudam enquanto o site é usado)
   Fica separado para que os outros arquivos tenham só lógica.
   ===================================================================== */

// Nome bonito de cada categoria (usado na lista de compras)
const nomesCategorias = {
  frutas: "Frutas",
  verduras: "Verduras",
  laticinios: "Laticínios",
  carnes: "Carnes",
  mercado: "Mercado",
  limpeza: "Limpeza"
};

// Catálogo: para cada categoria, os itens disponíveis e a imagem de cada um.
// É usado na página de alimentos (despensa) e na lista de compras.
const catalogo = {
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
  ],
  mercado: [
    { nome: "Arroz", imagem: "assets/alimentos/arroz.png" },
    { nome: "Feijão", imagem: "assets/alimentos/feijao.png" },
    { nome: "Macarrão", imagem: "assets/alimentos/macarrao.png" },
    { nome: "Açúcar", imagem: "assets/alimentos/acucar.png" },
    { nome: "Café", imagem: "assets/alimentos/cafe.png" },
    { nome: "Óleo", imagem: "assets/alimentos/oleo.png" },
    { nome: "Sal", imagem: "assets/alimentos/sal.png" },
    { nome: "Farinha", imagem: "assets/alimentos/farinha.png" }
  ],
  limpeza: [
    { nome: "Detergente", imagem: "assets/lista/detergente.png" },
    { nome: "Sabão em pó", imagem: "assets/lista/sabao-em-po.png" },
    { nome: "Esponja", imagem: "assets/lista/esponja.png" },
    { nome: "Papel toalha", imagem: "assets/lista/papel-toalha.png" },
    { nome: "Água sanitária", imagem: "assets/lista/agua-sanitaria.png" }
  ]
};

// Receitas sugeridas. Os nomes em "ingredientes" são iguais aos do catálogo,
// por isso conseguimos comparar com o que o usuário tem na despensa.
const receitas = [
  {
    id: 1,
    nome: "Omelete com legumes",
    ingredientes: ["Ovo", "Tomate", "Cenoura"],
    imagem: "assets/receitas/receita-3.png",
    descricao: "Uma opção rápida para aproveitar ovos e legumes que estão na despensa.",
    preparo: [
      "Pique o tomate e a cenoura em pedaços pequenos.",
      "Bata os ovos em um recipiente.",
      "Misture os legumes aos ovos batidos.",
      "Aqueça uma frigideira untada.",
      "Despeje a mistura e cozinhe em fogo baixo.",
      "Vire a omelete quando estiver firme e cozinhe o outro lado."
    ]
  },
  {
    id: 2,
    nome: "Salada colorida",
    ingredientes: ["Alface", "Tomate", "Cenoura", "Maçã"],
    imagem: "assets/receitas/receita-2.png",
    descricao: "Ideal para consumir frutas, verduras e legumes frescos antes que vencam.",
    preparo: [
      "Lave bem todos os ingredientes.",
      "Corte a alface e o tomate.",
      "Rale a cenoura.",
      "Corte a maçã em pedaços pequenos.",
      "Misture todos os ingredientes em uma tigela.",
      "Tempere a gosto antes de servir."
    ]
  },
  {
    id: 3,
    nome: "Legumes assados",
    ingredientes: ["Batata", "Cenoura", "Brócolis"],
    imagem: "assets/receitas/receita-5.png",
    descricao: "Uma preparação simples para aproveitar verduras e legumes do estoque.",
    preparo: [
      "Lave e descasque os legumes, se necessário.",
      "Corte a batata e a cenoura em pedaços.",
      "Separe o brócolis em pequenos floretes.",
      "Tempere os legumes com sal e outros temperos de sua preferência.",
      "Coloque em uma assadeira.",
      "Leve ao forno preaquecido até que os legumes estejam macios e dourados."
    ]
  },
  {
    id: 4,
    nome: "Vitamina de frutas",
    ingredientes: ["Banana", "Maçã", "Leite"],
    imagem: "assets/receitas/receita-4.png",
    descricao: "Ótima opção para usar frutas maduras e leite próximo da validade.",
    preparo: [
      "Lave a maçã e descasque a banana.",
      "Corte as frutas em pedaços.",
      "Coloque as frutas e o leite no liquidificador.",
      "Bata até obter uma mistura homogênea.",
      "Sirva imediatamente."
    ]
  },
  {
    id: 5,
    nome: "Frango com legumes",
    ingredientes: ["Frango", "Batata", "Cenoura", "Tomate"],
    imagem: "assets/receitas/receita-1.png",
    descricao: "Uma refeição completa para aproveitar carnes e vegetais disponíveis.",
    preparo: [
      "Corte o frango em pedaços e tempere a gosto.",
      "Descasque e corte a batata e a cenoura.",
      "Pique o tomate.",
      "Aqueça uma panela e cozinhe o frango até dourar.",
      "Adicione os legumes e um pouco de água.",
      "Cozinhe até os legumes ficarem macios e o frango completamente cozido."
    ]
  }

  ,
  {
    id: 6,
    nome: "Carne bovina com tomate e batata",
    ingredientes: ["Carne bovina", "Tomate", "Batata"],
    imagem: "assets/receitas/receita-6.png",
    descricao: "Uma refeição simples com carne bovina e vegetais da despensa.",
    preparo: [
      "Corte a carne bovina em tiras ou cubos.",
      "Descasque e corte a batata em pedaços pequenos.",
      "Pique o tomate.",
      "Aqueça uma panela com um fio de óleo e doure a carne.",
      "Adicione a batata, o tomate, sal e os temperos de sua preferência.",
      "Acrescente um pouco de água, tampe a panela e cozinhe até a batata ficar macia e a carne completamente cozida."
    ]
  },
  {
    id: 7,
    nome: "Panqueca de banana com ovo",
    ingredientes: ["Banana", "Ovo"],
    imagem: "assets/receitas/receita-7.png",
    descricao: "Uma panqueca prática feita com apenas banana e ovos.",
    preparo: [
      "Amasse bem a banana com um garfo.",
      "Quebre os ovos em um recipiente e bata.",
      "Misture os ovos batidos com a banana amassada.",
      "Aqueça uma frigideira antiaderente em fogo baixo.",
      "Despeje pequenas porções da massa na frigideira.",
      "Quando a parte de baixo estiver firme, vire com cuidado e doure o outro lado."
    ]
  }

];
