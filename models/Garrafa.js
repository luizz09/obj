class Garrafa{
    constructor(tamanho = `pequeno`, altura = 1, raio = 2, tampa = `laranja`, rotulo = `verde`){
        this.tamanho = tamanho // pequeno, médio, grande
        this.altura = altura // número real
        this.raio = raio // número real
        this.tampa = tampa // cor (exemplo: laranja, azul, ...)
        this.rotulo = rotulo // cor (exemplo: laranja, azul, ...)
    }

    calcularAreaBase(){
        return Math.PI * this.raio * this.raio
    }

    calcularVolume(){
        return this.altura * this.calcularAreaBase()
    }

    imprimir(val){
        console.log(val)
    }
}

module.exports = Garrafa