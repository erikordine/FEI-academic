#include <stdio.h>
#include <stdlib.h>

typedef struct Celula{
	struct Celula *anterior; // ponteiro para a celula anterior
	struct Celula *proximo; // ponteiro para a celula posterior
	int valor; // dado guardado
}Celula;


// Lista Duplamente Encadeada (LDE)
typedef struct LDDE{
	Celula *primeiro; // ponteiro para a primeira celula
	int qtde; // quantidade de nós
}LDDE;

LDDE *inicializa_lista(){
	LDDE *lista = malloc(sizeof(LDDE));
	lista->primeiro = NULL;
	lista->qtde = 0;
	return lista;
}

// Cria um novo nó (célula) com o valor passado como parâmetro
Celula *inicializa_celula(int valor){
	Celula *celula = malloc(sizeof(Celula)); // aloca memória para a célula
	celula->anterior = NULL; // inicializa o ponteiro anterior como NULL 
	celula->proximo = NULL; // inicializa o ponteiro próximo como NULL
	celula->valor = valor;
	return celula; // guarda o valor passado
}

void inserir(LDDE *lista, int valor) {
    Celula *nova_celula = inicializa_celula(valor);
    Celula *anterior = NULL;
    Celula *atual = lista->primeiro;

    while (atual != NULL && atual->valor < valor) {
        anterior = atual;
        atual = atual->proximo;
    }
	
    nova_celula->proximo = atual;
    nova_celula->anterior = anterior;

    if (anterior != NULL) {
        anterior->proximo = nova_celula;
    } else {
        lista->primeiro = nova_celula;
    }

    if (atual != NULL) {
        atual->anterior = nova_celula;
    }

    lista->qtde++;
}


// Começa no primeiro nó e vai seguindo proximo até o final. Imprime na ordem crescente
void imprimir_crescente(LDDE *lista){
	Celula *atual = lista->primeiro;
	while(atual != NULL){
		printf("%d ", atual->valor);
		atual = atual->proximo;
	}
	printf("\n");
}


void imprimir_decrescente(LDDE *lista){
    // Começa no último nó e vai seguindo anterior até o início. Imprime na ordem decrescente
	Celula *atual = lista->primeiro; // começa no primeiro nó
	Celula *anterior = NULL; 
	while(atual != NULL){
		anterior = atual;
		atual = atual->proximo;
	}
	atual = anterior;
	while(atual != NULL){
		printf("%d ", atual->valor);
		atual = atual->anterior;
	}
	printf("\n");
}

// procura o  valor na lista e retorna o ponteiro para a célula correspondente
Celula *buscar(LDDE *lista, int valor){
	Celula *atual = lista->primeiro;
	while(atual != NULL && atual->valor != valor){
		atual = atual->proximo;
	}
	return atual;
}

void remover(LDDE *lista, int valor) {
    // Remover
	Celula *atual = lista->primeiro;
	// Busca o valor na lista
	while (atual != NULL && atual->valor != valor) { // enqanto não encontrar o valor
		atual = atual->proximo; // avança para o próximo nó
	}
	if (atual == NULL) {
		return; // Se não encontrou o valor, não faz nada
	}
    if (atual->anterior != NULL) {
        atual->anterior->proximo = atual->proximo;
    } else {
        lista->primeiro = atual->proximo; // removendo o primeiro elemento
    }
    if (atual->proximo != NULL) {
        atual->proximo->anterior = atual->anterior;
    }
    free(atual);
    lista->qtde--;
}


int main(void) {
  LDDE *lista = inicializa_lista();
	int in[] = {2, 3, 9, 6, 7, 4, 1, 8, 0, 5};
	int out[] = {0, 9, 1, 8, 5, 5, 6, 2, 3, 4, 7};
	int len_in = sizeof(in) / sizeof(int);
	int len_out = sizeof(out) / sizeof(int);
	for(int i = 0; i < len_in; i ++){
		inserir(lista, in[i]);
		imprimir_crescente(lista);
		imprimir_decrescente(lista);
	}
	for(int j = 0; j < len_out; j++){
		remover(lista, out[j]);
		imprimir_crescente(lista);
		imprimir_decrescente(lista);
	}
  return 0;
}