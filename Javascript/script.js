const display = document.getElementById("display")

let numero1 = ""
let numero2 = ""
let operacao = ""

function adicionar(valor){
    
    if(valor === "+"||
        valor === "-" ||
        valor === "*" ||
        valor === "/"
    ) {
        operacao = valor
        display.value += valor

    } else{
        if(operacao === ""){
            numero1 += valor

        }else {

            numero2 += valor

        }

        display.value += valor
    }
}

function calcular(){
    let resultado
    
    switch(operacao){

        case "+":
        
        resultado = Number(numero1) + Number(numero2)
        break 

        case "-":
        resultado = Number(numero1) - Number(numero2)
        break

        case "*":
        resultado = Number(numero1) * Number(numero2)
        break

        case "/":
        resultado = Number(numero1) / Number(numero2)
        break

        default:
        return
    }

    display.value = resultado

    numero1 = resultado.toString()
    numero2 = ""
    operacao = ""
}

function limpar(){

    display.value = ""

    numero1 = ""
    numero2 = ""
    operacao = ""
}