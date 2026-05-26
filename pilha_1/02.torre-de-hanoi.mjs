/*
    1. Veja, na imagem "Torre-De-Hanoi-4-Discos.png", como funciona o jogo das Torres de Hanoi com 4 discos.

    2. Cada uma das torres do jogo se comporta como uma pilha.

    3. Em hipótese alguma, um disco maior pode ficar sobre um disco menor.

    3. Importe a classe apropriada "PILHA" da pasta "lib" e crie três pilhas, representando as três torres.
    
    4. Comece o jogo com os 4 discos na TorreB conforme a imagem "Torre-De-Hanoi-4-Discos.png", nesta ordem [1,2,3,4].

    5. Implemente o método correto que move um disco de uma torre para outra.

    6. Finalize o jogo com os 4 discos na TorreA. Use o método print() para exibir as três pilhas ANTES e DEPOIS,
    conforme a imagem "Torre-Impressao.png". DEPOIS das movimentações, a TorreA deve estar com os discos na
    ordem [1,2,3,4] e as outras duas torres (TorreB e TorreC) devem estar vazias.
*/

import Stack from './Stack.mjs'

let TorreA = new Stack()
let TorreB = new Stack()
let TorreC = new Stack()

// disco 1 menor no topo: empilha do maior pro menor (4 embaixo, 1 em cima)
TorreB.push(4)
TorreB.push(3)
TorreB.push(2)
TorreB.push(1)

function mostrarTorres(msg) {
  console.log('--- ' + msg + ' ---')
  console.log('TorreA', TorreA.print())
  console.log('TorreB', TorreB.print())
  console.log('TorreC', TorreC.print())
}

mostrarTorres('ANTES das jogadas (4 discos na B, topo=1)')

function moverDisco(origem, destino) {
  let disco = origem.pop()
  if (disco === undefined) {
    console.log('erro: torre de origem vazia')
    return
  }
  if (!destino.isEmpty) {
    let topo = destino.peek()
    if (topo < disco) {
      console.log('movimento invalido, disco maior em cima do menor')
      origem.push(disco)
      return
    }
  }
  destino.push(disco)
}

function hanoi(n, origem, destino, aux) {
  if (n === 1) {
    moverDisco(origem, destino)
    return
  }
  hanoi(n - 1, origem, aux, destino)
  moverDisco(origem, destino)
  hanoi(n - 1, aux, destino, origem)
}

// levar tudo da TorreB pra TorreA usando C
hanoi(4, TorreB, TorreA, TorreC)

mostrarTorres('DEPOIS (tudo na A, B e C vazias)')