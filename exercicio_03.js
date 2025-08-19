function tabuada(){
    //Colatando o número do usuário
    let numeroInformado = parseInt(window.prompt("Informe um número para ver a tabuada:"));
    //Verificar o número iformado
    if(isNaN(numeroInformado || numeroInformado <= 0)){
        alert("Número inválido. Por favor, informe um número maior que zero.");
        return;
    }
    //Criando a variável para armazenar a tabuada
    let tabuada = "";
    //Gerando a tabuada
    for(let i = 1; i <= 10; i++){
        tabuada += `${numeroInformado} X ${i} = ${numeroInformado * i}\n`;
    }
    //Exibindo a tabuada
    alert(`Tabuada do ${numeroInformado}:\n${tabuada}`);
    //Retornando a tabuada
    return tabuada;
}

tabuada();