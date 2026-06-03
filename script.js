// Capacidade atual do silo
let cargaAtual = 0;

// Capacidade máxima
const capacidadeMaxima = 5000;

// Elementos
const display = document.getElementById("display");
const nivel = document.getElementById("nivel");
const mensagem = document.getElementById("mensagem");

const btnCarregar = document.getElementById("carregar");
const btnReset = document.getElementById("reset");

// Carregamento do silo
btnCarregar.addEventListener("click", () => {

    if(cargaAtual < capacidadeMaxima){

        cargaAtual += 500;

        atualizarSistema();
    }

});

// Esvaziamento do silo
btnReset.addEventListener("click", () => {

    cargaAtual = 0;

    btnCarregar.disabled = false;

    mensagem.textContent = "";

    display.classList.remove("led-alerta");

    atualizarSistema();

});

// Atualização geral
function atualizarSistema(){

    display.textContent = cargaAtual + " kg";

    // Atualiza o nível visual do silo

    let porcentagem =
    (cargaAtual / capacidadeMaxima) * 100;

    nivel.style.height = porcentagem + "%";

    // Verificação da capacidade máxima

    if(cargaAtual >= capacidadeMaxima){

        cargaAtual = capacidadeMaxima;

        mensagem.textContent =
        "CAPACIDADE MÁXIMA ATINGIDA";

        display.classList.add("led-alerta");

        btnCarregar.disabled = true;
    }

}