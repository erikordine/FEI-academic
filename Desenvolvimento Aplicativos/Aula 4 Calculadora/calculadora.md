# Explicação do `App.js` (versão em classes)

Este arquivo monta uma **calculadora** usando **componentes de classe** do React. Ele define 4 classes: `App`, `Display`, `Botao` e `Calculadora`. A calculadora mostra **a expressão digitada** e só **calcula no "="** (respeitando a ordem de operações do JS).

---

## Visão geral dos componentes

- **`App`**  
  Componente raiz. Só renderiza o título e a `<Calculadora />`.

- **`Display`**  
  Componente “tela” da calculadora. Recebe via **props**:
  - `expressao` → string com tudo que o usuário digitou.
  - `resultado` → string (ou `null`) com o resultado após `=`.
  Renderiza as duas linhas: expressão (menor) em cima e resultado (maior) embaixo.

- **`Botao`**  
  Componente genérico para uma tecla. Recebe via **props**:
  - `label` → texto do botão (ex.: `"7"`, `"+"`, `"="`).
  - `onClick` → função a ser chamada ao clicar.
  - `classe` → classes CSS (estilo + *grid-area*).  

  O método `handleClick` é escrito como uma **arrow function**:
  ```js
  handleClick = () => {
    const { onClick, label } = this.props;
    if (onClick) onClick(label);
  };
