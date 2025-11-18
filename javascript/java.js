var moldura = document.getElementById("moldura")
var botaoVoltar = document.getElementById("btnVoltar")
var botaoAvancar = document.getElementById("btnAvancar")
var fotos = ["carrossel1.jpg", "carrossel2.jpg", "carrossel3.jpg"]
var indice = 0
var tempoEspera = 1000
var temporizador

window.onload = Inicio


function Inicio(){
    botaoVoltar.onclick = Voltar
    botaoAvancar.onclick = Avancar 
    MostrarFoto()
    AutomatizarFoto()
    

}




moldura.src = "img/"+fotos[indice]




function Voltar(){ 

    if(indice > 0){
        indice--
    }
    else{

        indice = fotos.length -1
    }

    MostrarFoto()
    PararReiniciar()
    


}

function PararReiniciar(){
    clearInterval(temporizador)
    AutomatizarFoto()
}

function Avancar(){
    if(indice < fotos.length -1){
    indice++
    }

    else{
        indice = 0
    }

    MostrarFoto()
    PararReiniciar()
    

}

function AutomatizarFoto(){
    temporizador = setInterval(Avancar, tempoEspera )

}

function MostrarFoto(){
    moldura.src = "img/"+fotos[indice]
}