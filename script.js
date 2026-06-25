function calcular() {

    let area = Number(document.getElementById("area").value);
    let consumo = Number(document.getElementById("consumo").value);

    let resultado = document.getElementById("resultado");

    if(area <= 0 || consumo <= 0){
        resultado.innerHTML = "⚠️ Preencha os valores corretamente.";
        return;
    }

    let total = area * consumo;

    let classificacao = "";
    let dica = "";

    if(total <= 50000){
        classificacao = "🟢 Sustentável";
        dica = "Excelente! Continue utilizando técnicas de irrigação eficiente.";
    }
    else if(total <= 100000){
        classificacao = "🟡 Atenção";
        dica = "Considere sistemas de gotejamento e captação de água da chuva.";
    }
    else{
        classificacao = "🔴 Alto Consumo";
        dica = "Revise o sistema de irrigação para reduzir desperdícios.";
    }

    resultado.innerHTML = `
        <h3>Resultado</h3>
        <p><strong>Consumo Total:</strong> ${total.toLocaleString()} litros</p>
        <p><strong>Classificação:</strong> ${classificacao}</p>
        <p>${dica}</p>
    `;
}