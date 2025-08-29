import React from "react";
import "./App.css";

class App extends React.Component {
  render() {
    return (
      <div>
        <h1>Calculadora</h1>
        <Calculadora />
      </div>
    );
  }
}

export default App;

// Mostrara a expressão e o resultado
class Display extends React.Component {
  render() {
    // Declara a variavel
    const { expressao, resultado } = this.props; // props -> É o que recebe os valores do componente pai
    return (
      <div className="display">
        {/* Se a expressao tiver algo mostra, se nao mostra 0 */}
        <div className="expressao">{expressao || "0"}</div>
        {/* Se o resultado for diferente de null mostra o valor, se nao mostra vazio */}
        <div className="resultado">{resultado !== null ? resultado : ""}</div>
      </div>
    );
  }
}

// Botao para os numeros
class Botao extends React.Component {
  // método para tratar o clique (arrow function -> utilizado para evitar o this. Ou seja, dentro dela você consegue acessar o this.props sem precisar fazer bind no construtor)
  handleClick = () => {
    const { onClick, label } = this.props; // onClick pega o valor do click no botao e o label serve para indicar os numeros na tela
    if (onClick) onClick(label); // Só chama a função se ela realmente foi passada pelo pai
  };

  render() {
    // classe -> Serve para alterar o estilo do botao e o label -> Serve para indicar os numeros
    const { classe, label } = this.props;
    return (
      // Cria um buttom com a classe e o label no HTML
      <button className={classe} onClick={this.handleClick}>
        {label}
      </button>
    );
  }
}

class Calculadora extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      expressao: "", // expressão completa (ex: "8+9*3")
      resultado: null, // resultado só aparece quando apertar "="
    };
  }

  // Função para limpar tudo
  limparTudo = () => {
    // setState -> Serve para alterar o que está aparecendo na tela, então se clicar em AC vai limpar tudo
    this.setState({
      expressao: "",
      resultado: null,
    });
  };

  // Função para adicionar números e ponto
  adicionar = (label) => {
    // (prev) -> Serve para pegar o número anterior que foi digitado (Se eu cliquei em 8 ele recebe 8, se eu depois clicar em + ele recebe 8+)
    // => { .. } -> corpo da função
    this.setState((prev) => {
      // impedir dois pontos decimais no mesmo número
      const partes = prev.expressao.split(/[+\-*/]/); // Dividir a expressão pelos operadores (+ - * /)
      const ultimoNumero = partes[partes.length - 1]; // Pega o último número digitado
      // se label for ponto e ultimoNumero incluir ponto ele não adiciona mais um ponto
      if (label === "." && ultimoNumero.includes(".")) {
        return null; // não antera duas vezes o ponto
      }
      return {
        expressao: prev.expressao + label,
        resultado: null, // ao digitar, esconda o resultado anterior
      };
    });
  };

  // Função para operadores e igual
  executar = (operador) => {
    if (operador === "=") {
      const { expressao } = this.state; // Pega a expressão
      if (!expressao) return;

      try {
        // eslint-disable-next-line no-eval
        const valor = eval(this.state.expressao); // Avalia a expressão
        this.setState({ resultado: String(valor) }); // Mostra o resultado
      } catch (e) {
        this.setState({ resultado: "Erro" });
      }
    } else {
      this.setState((prev) => {
        let exp = prev.expressao;
        const ultimo = exp.slice(-1);
        if (["+", "-", "*", "/"].includes(ultimo)) {
          exp = exp.slice(0, -1);
        }
        return {
          expressao: exp + operador,
          resultado: null, // ao trocar operador, também zere o resultado exibido
        };
      });
    }
  };

  render() {
    const { expressao, resultado } = this.state;

    const botoes = [
      // l -> label, f -> funcao, c -> classe, a -> area
      
      // primeira linha (AC, /, *, -)
      { l: "AC", f: this.limparTudo, c: "acao", a: "ac" },
      { l: "/", f: this.executar,    c: "operacao", a: "divide" },
      { l: "*", f: this.executar,    c: "operacao", a: "multiply" },
      { l: "-", f: this.executar,    c: "operacao", a: "subtract" },

      // 7 8 9 +
      { l: "7", f: this.adicionar,   a: "seven" },
      { l: "8", f: this.adicionar,   a: "eight" },
      { l: "9", f: this.adicionar,   a: "nine" },
      { l: "+", f: this.executar,    c: "operacao", a: "add" },

      // 4 5 6 =
      { l: "4", f: this.adicionar,   a: "four" },
      { l: "5", f: this.adicionar,   a: "five" },
      { l: "6", f: this.adicionar,   a: "six" },
      { l: "=", f: this.executar,    c: "igual", a: "equals" },

      // 1 2 3 .
      { l: "1", f: this.adicionar,   a: "one" },
      { l: "2", f: this.adicionar,   a: "two" },
      { l: "3", f: this.adicionar,   a: "three" },
      { l: ".", f: this.adicionar,   a: "dot" },

      // 0 (ocupa 2 colunas)
      { l: "0", f: this.adicionar, a: "zero" },
    ];

    return (
      <div className="calculadora">
        <Display expressao={expressao} resultado={resultado} />
        {/* map -> Serve para percorrer um array e mostrar os elementos */}
        {botoes.map((botao, index) => (
          <Botao
            key={index}
            label={botao.l}
            onClick={botao.f}
            // Lendo: se botao.c tiver algo, concatene o botao.c com o botao.a
            classe={`${botao.c ? botao.c + ' ' : ''}${botao.a ? 'area-' + botao.a : ''}`}
          />
        ))}
      </div>
    );
  }
}
