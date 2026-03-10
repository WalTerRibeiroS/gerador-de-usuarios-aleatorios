let nomeDoUsuario = document.getElementById("nomeDoUsuario");
let idadeDoUsuario = document.getElementById("idadeDoUsuario");
let paisDeOrigem = document.getElementById("paisDeOrigem");
let usernameAleatorio = document.getElementById("usernameAleatorio");
let faixaEtaria = document.getElementById("faixaEtaria");

const nomes = ["Lucas","Mateus","Pedro","João","Rafael","Bruno","Felipe","Diego","Gustavo","Henrique","Daniel","Vitor","Leonardo","Caio","André","Thiago","Eduardo","Igor","Samuel","Murilo","Vinicius","Renato","Arthur","Enzo","Gabriel"];

const paises = ["Brasil","Argentina","Chile","Peru","Colômbia","Uruguai","Paraguai","Bolívia","Canadá","Estados Unidos","México","França","Alemanha",
"Itália","Espanha","Portugal","Japão","China","Índia","Austrália","Nova Zelândia","Egito","África do Sul","Turquia","Rússia"]

function gerarUsuario(){

    const randomIndexNomes = Math.floor(Math.random() * nomes.length)
    const nomeRandom = nomes[randomIndexNomes]

    const randomIndexPaises = Math.floor(Math.random() * paises.length)
    const paisRandom = paises[randomIndexPaises]

    const max = 60
    const min = 10
    let idade = Math.floor(Math.random() * (max - min + 1) + min);

    let nome = nomeRandom.charAt(0).toLowerCase() + nomeRandom.slice(1)
    let pais = paisRandom.slice(0,2).toUpperCase()
    
    
    let username = `${nome}_${pais}_${idade}`

    nomeDoUsuario.textContent = nomeRandom;
    idadeDoUsuario.textContent = `${idade} anos`;
    paisDeOrigem.textContent = paisRandom;
    usernameAleatorio.textContent = username;

    if(idade >= 18){
        faixaEtaria.textContent = `${nomeRandom} tem ${idade} anos, voce e um adulto`
    }
    else{
        faixaEtaria.textContent = `${nomeRandom} tem ${idade} anos, voce e de menor`
    }
}






