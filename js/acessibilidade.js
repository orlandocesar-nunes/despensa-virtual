// Elementos da barra
const barra = document.querySelector("#barra-acessibilidade");
const botaoMover = document.querySelector("#mover-barra");
const botaoLibras = document.querySelector("#ativar-libras");
const botaoLeitura = document.querySelector("#ler-pagina");
const botaoContraste = document.querySelector("#alto-contraste");
const botaoFechar = document.querySelector("#fechar-acessibilidade");
const botaoAbrir = document.querySelector("#abrir-acessibilidade");

// Ativar tradução em Libras
botaoLibras.addEventListener("click", () => {
    const botaoOficial = document.querySelector("[vw-access-button]");

    if (botaoOficial) {
        botaoOficial.click();
    }
});

// Leitura em voz alta
botaoLeitura.addEventListener("click", () => {

    // Interrompe uma leitura anterior
    window.speechSynthesis.cancel();

    const conteudo = document.querySelector("main");

    if (!conteudo) return;

    const texto = conteudo.innerText;

    const leitura = new SpeechSynthesisUtterance(texto);

    leitura.lang = "pt-BR";
    leitura.rate = 1;

    window.speechSynthesis.speak(leitura);
});

// Ativar ou desativar alto contraste
botaoContraste.addEventListener("click", () => {
    document.body.classList.toggle("alto-contraste");
});

// Fechar barra
botaoFechar.addEventListener("click", () => {
    barra.style.display = "none";
    botaoAbrir.style.display = "block";
});

// Reabrir barra
botaoAbrir.addEventListener("click", () => {
    barra.style.display = "flex";
    botaoAbrir.style.display = "none";
});

// Movimentar barra pela tela
let movimentando = false;

botaoMover.addEventListener("pointerdown", (evento) => {
    movimentando = true;

    const posicao = barra.getBoundingClientRect();

    barra.dataset.deslocamentoX = evento.clientX - posicao.left;
    barra.dataset.deslocamentoY = evento.clientY - posicao.top;

    botaoMover.setPointerCapture(evento.pointerId);
});

botaoMover.addEventListener("pointermove", (evento) => {

    if (!movimentando) return;

    const x = evento.clientX - Number(barra.dataset.deslocamentoX);
    const y = evento.clientY - Number(barra.dataset.deslocamentoY);

    const limiteX = window.innerWidth - barra.offsetWidth;
    const limiteY = window.innerHeight - barra.offsetHeight;

    barra.style.left = Math.max(0, Math.min(x, limiteX)) + "px";
    barra.style.top = Math.max(0, Math.min(y, limiteY)) + "px";
});

botaoMover.addEventListener("pointerup", () => {
    movimentando = false;
});

botaoMover.addEventListener("pointercancel", () => {
    movimentando = false;
});