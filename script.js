const nome = document.getElementById("nome")
const classe = document.getElementById("classe")
const botao = document.getElementById("botao")
const resultado = document.getElementById("res")
const personagens = []

function salvarPersonagens() {
    const texto = JSON.stringify(personagens)
    localStorage.setItem("personagens", texto)
}

function carregarPersonagens() {
    const texto = localStorage.getItem("personagens")
    let dados = []
    if (texto === null) {
        dados = []
    } else {
        dados = JSON.parse(texto)   
    }
    dados.forEach(objetos => {
        personagens.push(objetos)
    })
    atualizarPersonagens()
}

function atualizarPersonagens() {
    resultado.innerHTML = ""
    personagens.forEach((perso, indice) => {
        resultado.innerHTML += `<div>Nome: ${perso.nome}<br>Classe: ${perso.classe}<br><button onclick="remover(${indice})">Remover</button><br>-------------------</div>`
    })
}

function cadastrar() {
    const personagem = {
        nome: nome.value,
        classe: classe.value
    }
    personagens.push(personagem)
    salvarPersonagens()
    atualizarPersonagens()
}

function remover(indice) {
    personagens.splice(indice, 1)
    salvarPersonagens()
    atualizarPersonagens()
}

botao.addEventListener("click", () => {
    cadastrar()
    nome.value = ""
    classe.value = ""
})

carregarPersonagens()