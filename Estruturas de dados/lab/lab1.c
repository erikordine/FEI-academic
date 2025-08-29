#include <stdio.h>
#include <stdlib.h>

// Estrutura de uma célula da lista duplamente ligada
typedef struct Celula {
	int valor;					// Valor armazenado na célula
	struct Celula *proximo;		// Ponteiro para o próximo elemento
	struct Celula *anterior;	// Ponteiro para o elemento anterior
} Celula;

// Estrutura da fila com ponteiros para início e fim
typedef struct {
	Celula *head;	// Ponteiro para o primeiro elemento (início da fila)
	Celula *tail;	// Ponteiro para o último elemento (fim da fila)
	int qtde;		// Contador de elementos na fila
} Queue;

// Cria uma nova célula com o valor especificado
Celula *cria_celula(int valor){
	Celula *nova_celula = malloc(sizeof(Celula));
    nova_celula->valor = valor;
    nova_celula->proximo = NULL;
    nova_celula->anterior = NULL;
    return nova_celula;
}

// Cria uma nova fila vazia
Queue *cria_queue(){
	Queue *nova_fila = malloc(sizeof(Queue));
    nova_fila->head = NULL;
    nova_fila->tail = NULL;
    nova_fila->qtde = 0;
    return nova_fila;
}

// Operação ENQUEUE: insere elemento no final da fila (FIFO)
// queue: É o ponteiro para a fila ()
void enqueue(Queue *queue, int valor){
    // Implementar
    Celula *nova_celula = cria_celula(valor);
    nova_celula->proximo = NULL; // Nova celula aponta para NULL
    nova_celula->anterior = queue->tail; // Anterior aponta para o ultimo da fila
    // Se a fila nao estiver vazia
    if(queue->tail != NULL){
        queue->tail->proximo = nova_celula;
    }
    queue->tail = nova_celula;
    // Se a fila estiver vazia
    if(queue->head == NULL){
        queue->head = nova_celula;
    }
    queue->qtde++;
}

// Operação DEQUEUE: remove elemento do início da fila (FIFO)
int dequeue(Queue *queue){
    // Implementar
    if(queue->qtde == 0){
        return -1;
    }
    Celula *celula = queue->head;
    int valor_removido = celula->valor;

    queue->head = celula->proximo;
    // Se a fila nao estiver vazia ele irá apontar para o anterior da primeira celula
    if(queue->head != NULL){
        queue->head->anterior = NULL;
    }
    // Se a fila estiver vazia, aponta para NULL 
    else {
        queue->tail = NULL; // Fila fica vazia
    }
    free(celula);
    queue->qtde--;
    return valor_removido;
}

// Exibe todos os elementos da fila (do início ao fim)
void show(Queue *queue){
    Celula *celula = queue->head;
    while(celula != NULL){
        printf("%d ", celula->valor);
        celula = celula->proximo;
    }
    printf("\n");
}

int main(void) {
    Queue *fila = cria_queue(); // Cria uma nova fila

    int valores[] = {10, 2, 0, 4, 5, 5, 6, 2, 8, 1, 9}; // Valores a serem inseridos
    int n = sizeof(valores) / sizeof(valores[0]); // Quantidade de elementos

    printf("=== INSERINDO ELEMENTOS ===\n");
    for (int i = 0; i < n; i++){
        enqueue(fila, valores[i]);
        printf("Inserido %d: ", valores[i]);
        show(fila);
    }

    printf("\n=== REMOVENDO ELEMENTOS ===\n");
    while (fila->qtde > 0){
        int removido = dequeue(fila);
        printf("Valor removido: %d, Fila restante: ", removido);
        show(fila);
    }

    return 0;
}