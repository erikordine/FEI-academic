# Estrutura de Fila (Queue) em C com Lista Duplamente Ligada

Este código implementa uma **fila (queue)** em linguagem C utilizando **lista duplamente ligada**.  
A fila segue a regra **FIFO (First In, First Out)**: o primeiro elemento inserido é o primeiro a ser removido.

---

## Estruturas Principais

### `Celula`
```c
typedef struct Celula {
    int valor;                 // Valor armazenado na célula
    struct Celula *proximo;    // Ponteiro para o próximo elemento
    struct Celula *anterior;   // Ponteiro para o elemento anterior
} Celula;
```
- Representa cada **nó** da lista (um elemento da fila).
- Contém:
  - `valor`: o número armazenado.
  - `proximo`: ponteiro para a próxima célula.
  - `anterior`: ponteiro para a célula anterior.

---

### `Queue`
```c
typedef struct {
    Celula *head;   // Ponteiro para o primeiro elemento da fila (início)
    Celula *tail;   // Ponteiro para o último elemento da fila (fim)
    int qtde;       // Quantidade de elementos na fila
} Queue;
```
- Estrutura que representa a **fila completa**.
- Contém:
  - `head`: primeiro elemento da fila.
  - `tail`: último elemento da fila.
  - `qtde`: contador de quantos elementos existem na fila.

---

## Funções Implementadas

### Criar uma célula
```c
Celula *cria_celula(int valor);
```
- Cria dinamicamente uma nova célula (nó) na memória.
- Inicializa com o valor informado e ponteiros `NULL`.

---

### Criar uma fila
```c
Queue *cria_queue();
```
- Cria uma nova fila vazia.
- Inicializa `head = NULL`, `tail = NULL` e `qtde = 0`.

---

### Inserir na fila (ENQUEUE)
```c
void enqueue(Queue *queue, int valor);
```
- Insere um novo elemento **no fim da fila**.
- Se a fila estiver vazia, o novo elemento se torna **head** e **tail**.
- Caso contrário, o novo elemento é ligado ao antigo `tail`.

---

### Remover da fila (DEQUEUE)
```c
int dequeue(Queue *queue);
```
- Remove o elemento **do início da fila** (`head`).
- Se a fila ficar vazia após a remoção, ajusta `tail = NULL`.
- Retorna o valor removido.
- Caso a fila esteja vazia, retorna `-1`.

---

### Exibir a fila
```c
void show(Queue *queue);
```
- Percorre a fila do início (`head`) até o fim (`tail`) e imprime os valores.

---

## Fluxo da Estrutura

Visualmente, a fila pode ser representada assim:

```
HEAD → [valor | prox] ↔ [valor | prox] ↔ [valor | prox] ← TAIL
```

- **HEAD**: aponta para o primeiro elemento.
- **TAIL**: aponta para o último elemento.
- Cada célula tem:
  - um **valor**,
  - um ponteiro para o **próximo**,
  - um ponteiro para o **anterior**.

---

## Exemplo de Execução

### Inserindo valores
```
=== INSERINDO ELEMENTOS ===
Inserido 10: 10 
Inserido 2: 10 2 
Inserido 0: 10 2 0 
...
```

### Removendo valores
```
=== REMOVENDO ELEMENTOS ===
Valor removido: 10, Fila restante: 2 0 4 5 5 6 2 8 1 9 
Valor removido: 2, Fila restante: 0 4 5 5 6 2 8 1 9 
...
```
