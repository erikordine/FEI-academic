# Estruturas de Dados — Resumo

## 1. Fila (Queue)
**Descrição:** Estrutura onde o primeiro elemento a entrar é o primeiro a sair (**FIFO — First In, First Out**).  
**Operações principais:**  
- `enqueue` → Enfileirar (adicionar elemento ao final)  
- `dequeue` → Desenfileirar (remover elemento do início)  

**Exemplo:**  
Fila de espera em um banco, onde os clientes são atendidos na ordem de chegada.

---

## 2. Pilha (Stack)
**Descrição:** Estrutura onde o último elemento a entrar é o primeiro a sair (**LIFO — Last In, First Out**).  
**Operações principais:**  
- `push` → Empilhar (inserir elemento no topo)  
- `pop` → Desempilhar (remover elemento do topo)  

**Exemplo:**  
Pilha de livros, onde o último livro colocado é o primeiro a ser retirado.

---

## 3. Lista
**Descrição:** Estrutura de dados que permite inserir, remover e buscar elementos.  
**Exemplo:**  
Lista de compras, onde os itens são adicionados conforme a necessidade.

---

## 4. Dicionário / Tabela de Dispersão (Hash Table)
**Descrição:** Estrutura que armazena pares **chave → valor** para acesso rápido.  
**Exemplo:**  
Agenda telefônica, onde o nome é a chave e o telefone é o valor.

---

## 5. Conceito de TDA (Tipo Abstrato de Dados)
O **TDA** permite abstrair os detalhes de implementação de uma estrutura de dados, possibilitando ao desenvolvedor trabalhar sem se preocupar com como ela funciona internamente.  

**Exemplo:**  
Uma pilha de livros, onde a ordem de empilhamento facilita encontrar o livro desejado, sem que o usuário precise saber como os livros são fisicamente organizados.

---

## 6. Operações da Pilha (Stack)
- `criar()` → Cria uma pilha vazia.  
- `empilhar(S, x)` → Insere o elemento `x` no topo da pilha `S`.  
- `desempilhar(S)` → Remove o elemento do topo.  
- `topo(S)` → Consulta o elemento no topo.  
- `vazia(S)` → Verifica se a pilha está vazia.  

---

## 7. Arrays
**Descrição:** Estrutura de tamanho fixo onde cada elemento é armazenado em uma posição de índice.  

**Sintaxe:**  
`int v[n]` → `v` é um array com `n` elementos.  
Se `n = 10`, `v` é um array de 10 elementos.  

**Exemplos:**  
- `v[3]` → Retorna o 4º elemento do array.  
- `v[4]` → Retorna o 5º elemento do array.  

Cada espaço armazena **4 bytes** (no caso de `int`).

![alt text](<Captura de tela 2025-08-11 194831.png>)

---

## 8. LDE — Lista Duplamente Encadeada
**Descrição:** Estrutura onde cada elemento (nó) contém um ponteiro para o elemento anterior e outro para o próximo.  

**Exemplo visual:**  
Cada nó armazena um valor e dois ponteiros (um para o anterior e outro para o próximo).  

**Em Python:**  
```python
lista = []
lista.append(1)
lista.append(2)
lista.append(3)
# Resultado: [1, 2, 3]
```

**Em C:**  
```c
typedef struct Celula {
    struct Celula *anterior;
    struct Celula *proximo;
    int valor;
} Celula;
```