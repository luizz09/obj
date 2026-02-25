const Garrafa = require(`./models/Garrafa`)

let garrafa = new Garrafa(`medio`, 7, 7, `amarelo`, `amarelo`)

let area = garrafa.calcularAreaBase()
console.log(`A área da garrafa é: ${area.toFixed(3)} m²`)
let volume = garrafa.calcularVolume()
console.log(`O volume da garrafa é: ${volume.toFixed(3)} m²`)

garrafa.imprimir(volume)