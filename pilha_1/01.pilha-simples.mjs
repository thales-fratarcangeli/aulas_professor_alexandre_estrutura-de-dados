/*
    1. Utilizando o arquivo "PILHA" da pasta "lib".
    Descreva todo o código abaixo a partir do estado da pilha (inicialmente vazia)
    e após cada uma das operações a seguir:
    
    push(5)
    push(9)
    pop()
    push(3)
    push(8)
    pop()
    pop()
    push(6)
    push()
    push(2)
    pop()
    push(10)
    push(1)
    pop()
    pop()
    push(15)
    pop()
    pop()
    
*/

import Stack from './Stack.mjs'

let p = new Stack()

console.log('inicio: pilha vazia')
console.log('print:', p.print())

p.push(5)
console.log('depois de push(5) — topo 5, de baixo pra cima: 5')
console.log('print:', p.print())

p.push(9)
console.log('depois de push(9) — topo 9')
console.log('print:', p.print())

let a = p.pop()
console.log('depois de pop() — tirou do topo:', a)
console.log('print:', p.print())

p.push(3)
console.log('depois de push(3)')
console.log('print:', p.print())

p.push(8)
console.log('depois de push(8)')
console.log('print:', p.print())

console.log('pop:', p.pop())
console.log('print:', p.print())

console.log('pop:', p.pop())
console.log('print:', p.print())

p.push(6)
console.log('depois de push(6)')
console.log('print:', p.print())

// no enunciado veio push() sem numero, acho que faltou o valor; em JS vira undefined
p.push()
console.log('depois de push() sem argumento — empilha undefined')
console.log('print:', p.print())

p.push(2)
console.log('depois de push(2)')
console.log('print:', p.print())

console.log('pop:', p.pop())
console.log('print:', p.print())

p.push(10)
console.log('depois de push(10)')
console.log('print:', p.print())

p.push(1)
console.log('depois de push(1)')
console.log('print:', p.print())

console.log('pop:', p.pop())
console.log('print:', p.print())

console.log('pop:', p.pop())
console.log('print:', p.print())

p.push(15)
console.log('depois de push(15)')
console.log('print:', p.print())

console.log('pop:', p.pop())
console.log('print:', p.print())

console.log('pop:', p.pop())
console.log('print:', p.print())