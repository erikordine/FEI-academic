#include <stdio.h>
#include <stdlib.h>

// Defini a estrutura da celula
typedef struct Celula {
    int valor;
    struct Celula *prox; // Ponteiro para a próxima célula
} Celula;

typedef struct Pilha {
    int qtde;
    Celula *topo; // Ponteiro para o topo da pilha 
} Pilha;

Celula *criarCelula(int valor) {
    Celula *novaCelula = malloc(sizeof(Celula)); // malloc é uma função que aloca memória (Qauntos bytes tem essa struct)
    novaCelula->valor = valor;
    novaCelula->prox = NULL;
    return novaCelula;
}

Pilha *criarPilha() {
    Pilha *novaPilha = malloc(sizeof(Pilha)); // Vai contar quantos elementos tem na pilha
    novaPilha->qtde = 0;
    novaPilha->topo = NULL;
    return novaPilha;
}

// PUSH (Empilhar)
void empilhar(Pilha *pilha, int valor) {
    Celula *novaCelula = criarCelula(valor); // Ele cria a nova celula
    novaCelula->prox = pilha->topo;  // Ele pega o proximo elemento e se torna o topo da pilha
    pilha->topo = novaCelula; // Ele pega a nova celula e se torna o topo da pilha
    pilha->qtde++; // Ele aumenta a quantidade de elementos na pilha
}

void imprimir(Pilha *pilha){
    Celula *atual = pilha->topo;
    printf("TOPO -> ");
    while (atual != NULL) {
        printf("%d -> ", atual->valor);
        atual = atual->prox;
    }
    printf("FIM\n");
}

int pop(Pilha *pilha) {
    if (pilha->qtde == 0){
        return -1;
    }
    int valor = pilha->topo->valor; // Cria um novo ponteiro
    Celula *tmp = pilha->topo; // Guarda o valor que está no topo
    pilha->topo = pilha->topo->prox; // Ele faz o novo resultado ser o topo
    pilha->qtde--; // Ele diminui a quantidade de elementos na pilha
    free(tmp); // Libera a memoria
    return valor;
}

int main() {
    Pilha *pilha = criarPilha();
    for (int i = 0; i < 10; i++) {
        empilhar(pilha, i);
        imprimir(pilha);
    }
    for (int i = 0; i < 10; i++){
            printf("Valor do topo: %d\n", pop(pilha));
        imprimir(pilha);
    }
    return 0;
}
