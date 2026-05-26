import Deque from './lib/Deque.mjs'

let listaCompras = new Deque()
console.log(listaCompras.print())

listaCompras.insertFront('Arroz')
listaCompras.insertFront('Feijão')
listaCompras.insertFront('Macarrão')
console.log(listaCompras.print())

listaCompras.insertBack('Sabão em pó')
listaCompras.insertBack('Desodorante')
listaCompras.insertBack('Água sanitária')
console.log(listaCompras.print())

listaCompras.insertFront('Café')
listaCompras.insertFront('Açúcar')
console.log(listaCompras.print())

listaCompras.insertBack('Amaciante')
listaCompras.insertBack('Shampoo')
console.log(listaCompras.print())

let removido = listaCompras.removeBack()
console.log({removido})
console.log(listaCompras.print())

removido = listaCompras.removeFront()
console.log({removido})
console.log(listaCompras.print())

let proximo = listaCompras.peekFront()
console.log({proximo})
console.log(listaCompras.print())

let ultimo = listaCompras.peekBack()
console.log({ultimo})
console.log(listaCompras.print())
