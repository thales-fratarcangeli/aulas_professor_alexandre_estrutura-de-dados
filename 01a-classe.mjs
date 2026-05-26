    class FormaGeometrica { //classe forma geométrica, classe é um molde 
    // instancia de uma classe é uma classe preenchida com valores especificos, no caso
    //fiat uno é o carro instanciado, ou seja, um objeto

        #base //são os atributos, valores, no caso são atributos privados (por conta do #)
        #altura //ser privado significa estar "protegido" dentro de um cofre chamado classe, ou seja, nenhuma operação
        #tipo //externa pode alterar seu valor

        constructor(base, altura, tipo) { // é tipo uma função f(x, y, z), pois organiza a ordem com que os atributos vão "entrar"
            this.base = base //significa "esta instancia desse objeto é igual a instancia base"
            this.altura = altura //na prática fica algo como this.altura = 10 = valor que tá lá no new Formageometrica(x, 10, z)
            this.tipo = tipo

        }

        //exemplo para entender a função do constructor
        //constructor(x, y, z) {
            //this.x=x
            //this.y=y
            //this.z=z
        //}

        //significa "considere o vetor (x, y, z)"
        //this.x=x significa "a primeira variavel a ser recebida entra no primeiro lugar do vetor"...e assim pras demais
        //depois, será usado FormaGeometrica(10, 3, 'T')
        //o constructor será chamado, dizendo, o 10 é a primeira variavel e vai no local do x (primeira variavel)
        //ou seja, this.x=10=primeira variavel...e assim por diante (valor pra segunda e terceira variáveis)

        //em resumo resumido = o constructor serve pra botas as variaveis do FormaGeometrica(x, y, z) no lugar certo
        //pq se eu apenas falar FormaGeometrica(x, y, z) tu vai pensar "qual é a base, qual a altura e qual o tipo?"
        //o constructor liga cada coisa no seu respectivo local

        get base() { // getters: é um função "sabor" variável, quando voce chama forma1.base ele usa o get 
            return this.#base //retorne o valor armazenado na variavel privada #base
            //pessoa consegue apenas visualizar o valor da variavel privada, mas nao consegue modificar seu valor
        }

        get altura() {
            return this.#altura //mesmo esquema
        }

        get tipo() {
            return this.#tipo //mesmíssimo esquema
        }

        set base(valor) { //o set permite voce alterar o valor da variavel privada, mas logico: com verificação!
            //usar forma1.base = 7

            if(typeof valor !== 'number' || valor <= 0) { //se passar por essa verificação/requisito, então
                // || significa OU
                throw new Error('ERRO: a base precisa ser numérica e maior que zero.') //interrompa o programa e apite o erro descrito na tela
            }

            //caso contrario, a variavel privada #base recebe o "valor" que tu botou ali no input da função
            this.#base = valor
        }

        set altura(valor) { //mesma fita

            if(typeof valor !== 'number' || valor <= 0) {
                throw new Error('ERRO: a altura precisa ser numérica e maior que zero.')
            }

            this.#altura = valor
        }

        set tipo(valor) { //mesmo bagui

            if(! ['R', 'T', 'E'].includes(valor)) { //[X, Y].includes(valor) vê se X tá dentro da string/array "valor"
                // aí é "se não for o caso em que isso acontece" (por conta de !, que significa negação) 
                throw new Error('ERRO: o tipo precisa ser um dos valores: "R", "T" ou "E".')
            }

            this.#tipo = valor
        }

        calcArea() { //define a função cálculo de area
            switch(this.tipo) { //switch case, famoso menuzinho! 
                case 'R':
                    return this.base * this.altura
                case 'T':
                    return this.base * this.altura / 2
                case 'E':
                    return (this.base / 2) * (this.altura / 2) * Math.PI
            }
        }

        get area() { //aqui ele definiu 
            switch(this.tipo) { //escolha
                case 'R': //caso o input for R 
                    return this.base * this.altura //retorne isso
                case 'T': //caso o input for T
                    return this.base * this.altura / 2 //retorne isso
                case 'E':
                    return (this.base / 2) * (this.altura / 2) * Math.PI
            }
        }

    }

    let forma1 = new FormaGeometrica(15, 16, 'T') //aqui é criado um novo objeto (let define uma variável) com base na classe FormaGeométrica
    // perceba que foi usado o constructor (explicação lá pra cima)

    console.log(forma1.base, forma1.altura, forma1.tipo) //aqui ele imprime a base da forma1, depois a sua altura e dps o respectivo tipo
    //quando voce chama a base em forma1.base você aciona a função get, não a variável base, pois essa está trancada dentro da classe

    let forma2 = new FormaGeometrica(9.7, 5, 'E') //o new usa o constructor para criar um novo objeto
    console.log(forma2.base, forma2.altura, forma2.tipo)//aqui ele só imprime, acessando via get

    forma1.base = 7 //aqui ele muda os valores das propriedades (aqui o set é usado por detrás dos panos, ao invés de mudar diretamente)
    forma1.altura = 22.5
    forma1.tipo = 'R'
    console.log(forma1.base, forma1.altura, forma1.tipo) //depois de mudar usando set, ele imprime...acessando a variavel via get

    let forma3 = new FormaGeometrica(14, 10, 'T') //aqui é criado mais um objeto (forma3)

//não existe nenhuma variavel chamada "area", apenas uma função que a calcula

    console.log('Área da forma1:', forma1.calcArea()) //isso é um método (função dentro de classe) - execute uma operação
    console.log('Área da forma2:', forma2.calcArea())
    console.log('Área da forma3:', forma3.calcArea())

    console.log('Área da forma1:', forma1.area) //isso é uma função disfarçada de variável - me entregue um valor
    console.log('Área da forma2:', forma2.area)
    console.log('Área da forma3:', forma3.area)

    //o resultado retornado prático entre ambas as formas (forma1.calcArea e forma1.area) é o mesmo
    //quando chama area, ambas executam a mesmo função, a única coisa que muda é o jeito de representar 

    //detalhe: a diferença prática está no fato de que 
    //numa função podemos fazer forma1.calcArea(X) -> isso retorna algo
    //no get não podemos fazer objeto.funcao(X), pq ele funciona apenas como objeto.funcao


    //objeto.função(X)

    //CURIOSIDADE: API é o modo com que o programador interage com a classe/objeto
    /*

class Conta {              classe Conta

    sacar() {}                        função sacar

    get saldo() {}               get que recupera valor saldo
}



a API dela é


conta.sacar()                dentro do objeto conta, ele executa a função sacar (pq ela é uma função)
conta.saldo                  dentro do objeto conta, ele captura o valor saldo 
                             ou seja, na real ambos executam o mesmo codigo pra gerar o ultimo valor, mas um dá ideia de executação
                             outro, de propriedade














    */