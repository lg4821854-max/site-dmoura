let pedidos = [];

// total inicia com frete
let total = 10;

function adicionarPedido(item, valor){

    pedidos.push(item);

    total += valor;

    atualizarCarrinho();

}

function atualizarCarrinho(){

    const lista =
    document.getElementById("lista");

    lista.innerHTML = "";

    for(let i = 0; i < pedidos.length; i++){

        lista.innerHTML +=
        "<li>• " + pedidos[i] + "</li>";

    }

    document.getElementById("total")
    .innerHTML =
    "Total + Frete: R$ " + total.toFixed(2);

}

function abrirFormulario(){

    if(pedidos.length === 0){

        alert("Adicione itens ao pedido.");

        return;

    }

    document.getElementById("modal")
    .style.display = "flex";

}

function enviarPedido(){

    const nome =
    document.getElementById("nome").value;

    const telefone =
    document.getElementById("telefone").value;

    const endereco =
    document.getElementById("endereco").value;

    const pagamento =
    document.getElementById("pagamento").value;

    const observacao =
    document.getElementById("observacao").value;

    const retirada =
    document.getElementById("retirada").checked;

    let subtotal = total - 10;

    let totalFinal = total;

    let frete = 10;

    if(retirada){

        totalFinal = subtotal;

        frete = 0;

    }

    let mensagem =
    "🍛 *NOVO PEDIDO* %0A%0A";

    mensagem +=
    "👤 Nome: " + nome + "%0A";

    mensagem +=
    "📞 Telefone: " + telefone + "%0A";

    if(retirada){

        mensagem +=
        "📍 Pedido para retirada no local %0A";

    }else{

        mensagem +=
        "📍 Endereço: " + endereco + "%0A";

    }

    mensagem +=
    "💳 Pagamento: " + pagamento + "%0A";

    mensagem +=
    "📝 Observações: " + observacao + "%0A%0A";

    mensagem +=
    "📦 *Itens do Pedido* %0A";

    for(let i = 0; i < pedidos.length; i++){

        mensagem +=
        "- " + pedidos[i] + "%0A";

    }

    mensagem +=
    "%0A🧾 Subtotal: R$ " + subtotal.toFixed(2);

    mensagem +=
    "%0A🚚 Frete: R$ " + frete.toFixed(2);

    mensagem +=
    "%0A💰 Total Final: R$ " + totalFinal.toFixed(2);

    const numero = "5564992676261";

    window.open(
      "https://wa.me/" + numero + "?text=" + mensagem,
      "_blank"
    );

}

atualizarCarrinho();