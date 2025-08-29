Operação de Inserção (PUSH):

## Criação da estrutura da Celula e Pilha
```c
// Creat celula
typedef struct Celula {
    int valor;
    struct Celula *prox; // É o que aponta para a proxima celula
} Celula;

// Creat Pilha
typedef struct Pilha {
    int qtde;
    struct Celula *topo; // Apontara para o topo da pilha
} Pilha;

// Criar a funcao que cria a celula
Celula *criarCelula(int valor) { // O * é o que aponta para a celula
    Celula *novaCelula = malloc(sizeof(Celula));
    novaCelula->valor = valor;
    novaCelula->prox = NULL;
    return novaCelula; 
}

Pilha *criarPilha(){
   Pilha *novaPilha = malloc(sizeof(Pilha));
   novaPilha->qtde = 0;
   novaPilha->topo = NULL;
   return novaPilha; 
}
```

### Inserção na Pilha

```c
void inserir(Pilha *pilha, int valor) {
    Celula *novaCelula = criarCelula(valor);
    novaCelula->prox = pilha->topo;
    pilha->topo = novaCelula;
    pilha->qtde++;
}
```

### Remoção da Pilha

```c
Celula *remover(Pilha *pilha) {
    Celula *celulaRemovida = pilha->topo;
    pilha->topo = pilha->topo->prox;
    pilha->qtde--;
    return celulaRemovida;
}
```