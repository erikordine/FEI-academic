## Alguma das novas funcionalidades:

- let
- const
- Classes
- Arrow functions
- Parâmetros default
- Operadores exponenciais(**)
- Operador de rest(...)

## Declaração de variáveis

### 'nada' 
-> É quando não declaramos uma variável, e ela fica disponível para todo o escopo do programa de forma geral.

### var -> Declara uma variável global.
Exemplo:

```js
var x = 10;
```

### let
-> Váriavel com escopo de bloco
Exemplo:

```js
function ola() {
    for (let i = 0; i < 10; i++) {
        let cont = i;
        console.log(cont);
    }
}
ola();
```
-> Diferente do var o console.log(cont) precisa ser colocado dentro do for, pois o let tem um escopo de bloco(sendo assim ele fica disponível apenas dentro do for).

### const
-> É igual ao let mas ele faz com que a variável seja constante, ou seja, ela nunca vai mudar seu valor.

```js
const a = 1
a = 2; // Erro
```

## Declaração de Classes

```js
class Pessoa {
    constructor(nome, idade) {
        this.nome = nome;
        this.idade = idade;
    }
}

// Underline (_) -> serve para declarar uma variável privada. Era só como conexão.
class Pessoa {
    constructor(nome) {
        this._nome = nome;
    }
}

// Hashtag (#) -> serve para declarar uma variável privada. Então não pode ser acessada de fora.
class Pessoa {
    constructor(nome) {
        this.#nome = nome;
    }
}

// Static -> serve para declarar uma variável estática. É uma variável que para chamar ela precisa chamar a classe.
class Pessoa {
    static idade = 0;
}

teste01 = new Pessoa();

console.log(teste01.idade);
console.log(Pessoa.idade)
```

## Arrow functions

```js
// Metodo tradicional
var sum = function (a, b) {
    return a + b;
};

console.log(sum(1, 2));

// Existe uma diferença e que pode melhorar a performance, utilizando o Arrow functions.
var sum = (a, b) => a + b;

console.log(sum(1, 2));
```

Explicando: O Arrow functions utiliza o return implicito, ou seja, ele retorna automaticamente o resultado da funcao. Para isso ele utiliza o =>.


## Parâmetros default

-> Permite atribuir um valor padrão para um ou mais parametros.

```js
function f(a = 2, b = 3) {
    return a + b;
}

console.log(f(1, 2)); // Saida: 3
console.log(f(1)); // Saida: 4 pois vai ser 1 + 3 (default -> O b recebe o valor default)
console.log(f()); // Saida: 5 pois vai ser 2 + 3 (default -> O a e o b recebe o valor default)
```

## Operação de Expanção

-> Utilizado para copiar um array e utilizar os seus elementos.

```js
let v = [1, 2, 3, 4, 5];
let v2 = [...v];
let v3 = [0,...v, 6];

console.log(v);
console.log(v2);
console.log(v3);
``` 

## 2 Conceitos importantes:

-> this:
this referencia o objeto atual.


- bind()
bind() -> serve para vincular uma funcao a um objeto.















