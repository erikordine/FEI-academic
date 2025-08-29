class Pessoa {
    #nome = '';
    #idade = 0;
    
    constructor(nome, idade) {
        this.#nome = nome;
        this.#idade = idade;
    }

    get nome() {
        return this.#nome;
    }

    get idade() {
        return this.#idade;
    }

    set nome(novoNome) {
        this.#nome = novoNome;
    }

    set idade(novaIdade) {
        this.#idade = novaIdade;
    }
}

class Aluno extends Pessoa {
    #matricula = 0;

    constructor(nome, idade, matricula) {
        super(nome, idade);
        this.#matricula = matricula;
    }

    get matricula() {
        return this.#matricula;
    }

    set matricula(novaMatricula) {
        this.#matricula = novaMatricula;
    }
}

aluno = new Aluno('João', 20, 12345);
console.log(`Nome: ${aluno.nome}, Idade: ${aluno.idade}, Matrícula: ${aluno.matricula}`);