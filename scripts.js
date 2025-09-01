//Criar função
function imcCalculo() {
    //Entrada de dados
    let peso = document.getElementById("peso").value;
    let altura = document.getElementById("altura").value;

    //Processamento
    let result = peso / (altura * altura);

    //Saída
    /*document.getElementById("imc").textContent = "Seu IMC é: " + result;*/
    document.getElementById("imc").textContent = "Seu IMC é: " + (result).toFixed(1);
}