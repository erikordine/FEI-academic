// 1️⃣ Importa o prompt-sync e já inicializa
const prompt = require('prompt-sync')(); 

class VideoGame {
    #marca;
    #nControles;
    #tipoMidia;
    #ligado;

    constructor(marca, nControles, tipoMidia, ligado = false) {
        this.#marca = marca;
        this.#nControles = nControles;
        this.#tipoMidia = tipoMidia;
        this.#ligado = ligado;
    }

    get marca() {
        return this.#marca;
    }

    get nControles() {
        return this.#nControles;
    }

    get tipoMidia() {
        return this.#tipoMidia;
    }

    set marca(novaMarca) {
        this.#marca = novaMarca;
    }

    set nControles(novoNControles) {
        this.#nControles = novoNControles;
    }

    set tipoMidia(novoTipoMidia) {
        this.#tipoMidia = novoTipoMidia;
    }

    ligar(estado = true) {
        this.#ligado = estado;
        console.log(`Video Game ${estado ? 'ligado' : 'desligado'}.`);
    }

    jogar() {
        if (this.#ligado) {
            console.log("Jogando no Video Game...");
        } else {
            console.log("O Video Game está desligado. Ligue-o para jogar.");
        }
    }

    salvarJogo() {
        if (this.#ligado) {
            console.log("Jogo salvo com sucesso.");
        } else {
            console.log("Não é possível salvar o jogo. O Video Game está desligado.");
        }
    }
}

function obterInformacoesVideoGame() {
    const marca = prompt("Digite a marca do Video Game: ");
    if (!marca) {
        console.error("Marca não pode ser vazia.");
        return null;
    }

    const nControles = parseInt(prompt("Digite o número de controles: "));
    if (isNaN(nControles) || nControles <= 0) {
        console.error("Número de controles deve ser um número positivo.");
        return null;
    }

    const tipoMidia = prompt("Digite o tipo de mídia (ex: dvd, blu-ray): ");
    if (!tipoMidia) {
        console.error("Tipo de mídia não pode ser vazio.");
        return null;
    }

    return new VideoGame(marca, nControles, tipoMidia);
}

// Exemplo de uso
const meuVideoGame = obterInformacoesVideoGame();

if (meuVideoGame) {
    meuVideoGame.ligar();
    meuVideoGame.jogar();
    meuVideoGame.salvarJogo();
}
