var cafe = [];
var almoco = [];
var jantar = [];

    var entrada; /* Armazenar os itens, ex: Pão - no Café, ou Arroz - no Almoço */

    /*CAFÉ DA MANHÃ*/
    do {
        entrada = prompt("Digite uma refeição para o Café da Manhã:");

        if (entrada === null) {
            if (cafe.length < 2) {
                alert("Você precisa adicionar pelo menos 2 itens para o Café da Manhã.");
                continue; /*pula uma volta do loop e vai para a próxima */
            } else {
                break; /*sair de um loop mesmo que a condição ainda seja verdadeira */
            }
        }

        if (entrada.trim() === "") { /*impede que o usuario digite espaços em branco */
            alert("Você não pode deixar o campo vazio.");
            continue;
        }

        cafe.push(entrada.trim()); /*O push adiciona a entrada o valor armazenado na entrada ao array cafe*/
    } while (true);



    /*ALMOÇO*/
    do {
        entrada = prompt("Digite uma refeição para o Almoço:");

        if (entrada === null) {
            if (almoco.length < 2) {
                alert("Você precisa adicionar pelo menos 2 itens para o Almoço.");
                continue;
            } else {
                break;
            }
        }

        if (entrada.trim() === "") {
            alert("Você não pode deixar o campo vazio.");
            continue;
        }

        almoco.push(entrada.trim());
    } while (true);


    /*JANTAR*/
    do {
        entrada = prompt("Digite uma refeição para o Jantar:");

        if (entrada === null) {
            if (jantar.length < 2) {
                alert("Você precisa adicionar pelo menos 2 itens para o Jantar.");
                continue;
            } else {
                break;
            }
        }

        if (entrada.trim() === "") {
            alert("Você não pode deixar o campo vazio.");
            continue;
        }

        jantar.push(entrada.trim());
    } while (true);


    /*EXIBINDO NO HTML*/
    document.write("<h1>Meu Cardápio 🥘</h1>");

    document.write("<h2>Café da Manhã ☕</h2><ul>");
    for (var i = 0; i < cafe.length; i++) {
        document.write("<li>" + cafe[i] + "</li>");
    }
    document.write("</ul>");

    document.write("<h2>Almoço 🍗</h2><ul>");
    for (var i = 0; i < almoco.length; i++) {
        document.write("<li>" + almoco[i] + "</li>");
    }
    document.write("</ul>");

    document.write("<h2>Jantar 🍝</h2><ul>");
    for (var i = 0; i < jantar.length; i++) {
        document.write("<li>" + jantar[i] + "</li>");
    }
    document.write("</ul>");