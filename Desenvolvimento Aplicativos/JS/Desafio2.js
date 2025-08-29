const prompt = require('prompt-sync')(); 

// Classe FuncionariosDoHospital
class FuncionariosDoHospital {
    #nome;
    #numeroRestantesDeFerias;

    constructor(nome) {
        this.#nome = nome;
        this.#numeroRestantesDeFerias = 20;
    }

    get nome() {
        return this.#nome;
    }
    get numeroRestantesDeFerias() {
        return this.#numeroRestantesDeFerias;
    }

    set nome(novoNome) {
        this.#nome = novoNome;
    }

    tirarFerias(dias) {
        if (this.#numeroRestantesDeFerias <= dias) {
            dias -= this.#numeroRestantesDeFerias;
            console.log(`${this.nome} tirou ${dias} dias de férias.`);
        } else {
            console.log(`${this.nome} não tem férias suficientes para tirar ${dias} dias.`);
        }
    }
}

// Classe Medico
class Medico extends FuncionariosDoHospital {
    #cpf;

    constructor(nome, cpf) {
        super(nome);
        this.#cpf = cpf;
    }

    get cpf() {
        return this.#cpf;
    }
    set cpf(novoCpf) {
        this.#cpf = novoCpf;
    }
}

// Classe Enfermeira
class Enfermeira extends FuncionariosDoHospital {
    #certificados;

    constructor(nome, certificados = []) {
        super(nome);
        this.#certificados = certificados;
    }

    get certificados() {
        return this.#certificados;
    }
    set certificados(novosCertificados) {
        this.#certificados = novosCertificados;
    }

    adicionarCertificado(certificados) {
        this.#certificados.push(...certificados);
        console.log(`${this.nome} agora possui os seguintes certificados: ${this.#certificados.join(', ')}`);
    }    
}

// Pegar as informações do usuario
const tipoFuncionario = prompt('Qual o tipo de funcionario? (medico ou enfermeira): ');
let funcionario; 

if (tipoFuncionario === 'medico') {
    const nome = prompt('Qual o nome do médico? ');
    const cpf = prompt('Qual o CPF do médico? ');
    funcionario = new Medico(nome, cpf); 
    
    const dias = parseInt(prompt('Quantos dias de férias o médico vai tirar? ')); 

    console.log('\nInformações do médico:');
    console.log(`Nome: ${funcionario.nome}`);
    console.log(`CPF: ${funcionario.cpf}`);
    funcionario.tirarFerias(dias);    

} else if (tipoFuncionario === 'enfermeira') {
    const nome = prompt('Qual o nome da enfermeira? ');
    const certificados = prompt('Quais os certificados da enfermeira? (separados por vírgula): ').split(',');
    funcionario = new Enfermeira(nome, certificados);

    const dias = parseInt(prompt('Quantos dias de férias a enfermeira vai tirar? '));
    funcionario.tirarFerias(dias);

    console.log('\nInformações da enfermeira:');
    console.log(`Nome: ${funcionario.nome}`);
    console.log(`Dias restantes de férias: ${funcionario.numeroRestantesDeFerias}`);
    console.log(`Certificados: ${funcionario.certificados.join(', ')}`);

} else {
    console.log('Tipo de funcionário inválido.');
}