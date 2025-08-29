#include <stdio.h>
#include <stdlib.h>

// Cria a celua
typedef struct Celula {
    int valor;
    struct Celula *prox; // Ponteiro para a próxima célula
} Celula;

typedef struct Pilha {
    int qtde;
    Celula *topo; // Ponteiro para o topo da pilha 
} Pilha;

// Cria a celula
Celula *criarCelula(int valor) {
    Celula *novaCelula = malloc(sizeof(Celula));
    novaCelula->valor = valor;
    novaCelula->prox = NULL;
    return novaCelula;
}

// Cria a pilha
Pilha *criarPilha() {
    Pilha *novaPila = malloc(sizeof(Pilha));
    novaPilha->qtde = 0;
    novaPilha->topo = NULL;
    return novaPilha;
}

void Enqueue(Pilha *pilha, int valor){
    
} 