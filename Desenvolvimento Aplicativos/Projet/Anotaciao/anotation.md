# React

## Create Project React

npx create-react-app my-website
cd my-website
npm start

## Existem dois tipos de componentes

- Componentes de função (Function Components)
- Componentes de classe (Class Components)

## Criar arquivo HTLM e JS
```html
<!DOCTYPE html>
<html lang="en">
    <head>
        <meta charset="UTF-8">
        <title>React</title>
    </head>

    <body>
        <div id="root"></div>
    </body>
</html>
```

```js
import React from 'react';
import ReactDOM from 'react-dom';

function App() {
    return (
        <h1>My First React App</h1>
    )
}
```


