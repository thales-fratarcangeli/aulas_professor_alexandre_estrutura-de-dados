import Queue from './lib/Queue.mjs'

let fila = new Queue()
console.log(fila.print())

fila.enqueue('Cleverton')
fila.enqueue('Lindalvânia')
fila.enqueue('Praxedes')
fila.enqueue('Gerinalda')

console.log(fila.print())

let atendido = fila.dequeue()
console.log({atendido})
console.log(fila.print())

fila.enqueue('Osclerson')
fila.enqueue('Hermenevaldo')
console.log(fila.print())

let proximo = fila.peek()
console.log({proximo})
console.log(fila.print())

atendido = fila.dequeue()
console.log({atendido})
console.log(fila.print())
