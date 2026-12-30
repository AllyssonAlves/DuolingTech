import { cards, list, type Unit } from "./shared";

export const course = {
  title: "Programação Web",
  imageSrc: "/web/curso.svg",
};

// Follows the 20 weeks of the subject plan
export const units: Unit[] = [
  {
    title: "Unidade 1 · Internet, web e ambiente",
    description: "Aulas 1 a 4",
    goal: "Entender como a web funciona e preparar o computador para criar páginas.",
    lessons: [
      {
        title: "A história da internet e da web",
        summary: [
          "A internet nasceu de uma rede militar e acadêmica dos Estados Unidos, a ARPANET (1969).",
          "Tim Berners-Lee criou a web em 1989, no CERN, na Europa.",
          "Internet é a rede de computadores. Web são as páginas que circulam nela.",
        ],
        questions: [
          cards("Qual rede deu origem à internet?", [
            "ARPANET",
            "ETHERNET",
            "INTRANET",
          ]),
          cards("Quem criou a web?", [
            "Tim Berners-Lee",
            "Bill Gates",
            "Mark Zuckerberg",
          ]),
          cards("Onde Tim Berners-Lee trabalhava quando criou a web?", [
            "No CERN",
            "Na NASA",
            "Na Microsoft",
          ]),
          list("Internet e web são a mesma coisa?", [
            "Não, a web usa a internet",
            "Sim, são dois nomes iguais",
            "Não, a internet usa a web",
          ]),
          list("O que veio primeiro?", [
            "A internet",
            "A web",
            "O navegador Chrome",
          ]),
          list("O que significa WWW?", [
            "World Wide Web",
            "World Web Windows",
            "Web Work World",
          ]),
          list("Qual destes usa a internet, mas não é uma página web?", [
            "Uma ligação por aplicativo",
            "Um blog aberto no Chrome",
            "Um site de notícias",
          ]),
          list("Qual era o objetivo inicial da web no CERN?", [
            "Compartilhar documentos",
            "Vender produtos on-line",
            "Transmitir vídeos",
          ]),
          cards("Em que década a web ficou popular no mundo?", [
            "1990",
            "1950",
            "2010",
          ]),
          cards("Qual organização cuida dos padrões da web, como o CSS?", [
            "W3C",
            "FIFA",
            "ISO 9001",
          ]),
        ],
      },
      {
        title: "Como uma página chega até você",
        summary: [
          "O navegador (cliente) pede. O servidor responde. O idioma é o HTTP ou o HTTPS.",
          "TCP/IP é o conjunto de regras que leva os dados pela internet.",
          "URL é o endereço: protocolo, domínio e caminho.",
        ],
        questions: [
          cards("Quem pede a página?", [
            "O navegador",
            "O servidor",
            "O provedor",
          ]),
          cards("Quem entrega a página?", [
            "O servidor",
            "O navegador",
            "O monitor",
          ]),
          cards("Qual protocolo transfere as páginas?", [
            "HTTP",
            "SMTP",
            "FTP",
          ]),
          cards("O que o S de HTTPS indica?", [
            "Conexão segura",
            "Site do governo",
            "Servidor rápido",
          ]),
          list("O que é uma URL?", [
            "O endereço da página",
            "O nome do navegador",
            "O código da página",
          ]),
          cards("Em https://escola.com.br/cursos, qual é o domínio?", [
            "escola.com.br",
            "https",
            "/cursos",
          ]),
          cards("Em https://escola.com.br/cursos, qual é o caminho?", [
            "/cursos",
            "https",
            ".com.br",
          ]),
          list("Para que serve o TCP/IP?", [
            "Levar os dados pela rede",
            "Dar cor às páginas",
            "Criar o texto da página",
          ]),
          cards("Qual destes é um navegador?", [
            "Firefox",
            "Google Drive",
            "VS Code",
          ]),
          list("O que o navegador faz com o HTML recebido?", [
            "Interpreta e mostra a página",
            "Imprime o código em papel",
            "Envia para outro servidor",
          ]),
        ],
      },
      {
        title: "HTML, CSS e JavaScript",
        summary: [
          "HTML: a estrutura e o conteúdo. CSS: a aparência. JavaScript: o comportamento.",
          "Em uma casa: HTML são as paredes, CSS é a pintura, JavaScript é a parte elétrica.",
          "HTML é linguagem de marcação, não de programação.",
        ],
        questions: [
          list("O que o HTML define?", [
            "A estrutura e o conteúdo",
            "As cores e as fontes",
            "As ações da página",
          ]),
          cards("O que o CSS define?", [
            "A aparência",
            "O conteúdo",
            "O endereço",
          ]),
          cards("O que o JavaScript define?", [
            "O comportamento",
            "A estrutura",
            "O domínio",
          ]),
          list("O que significa HTML?", [
            "Linguagem de Marcação de Hipertexto",
            "Linguagem Moderna de Telas em Alta",
            "Lista de Marcas e Termos da Hora",
          ]),
          list("O que é hipertexto?", [
            "Texto com links para outros",
            "Texto muito comprido",
            "Texto em letra maiúscula",
          ]),
          cards("HTML é uma linguagem de quê?", [
            "Marcação",
            "Programação",
            "Máquina",
          ]),
          cards("Um botão muda a cor da página ao clicar. Quem faz a ação?", [
            "JavaScript",
            "HTML",
            "CSS",
          ]),
          cards("O título deve ficar azul. Quem faz isso?", [
            "CSS",
            "HTML",
            "HTTP",
          ]),
          cards("A página precisa de um parágrafo novo. Onde escrever?", [
            "No HTML",
            "No CSS",
            "No servidor DNS",
          ]),
          cards("Quem criou a primeira versão do HTML?", [
            "Tim Berners-Lee",
            "Brendan Eich",
            "Ada Lovelace",
          ]),
        ],
      },
      {
        title: "Ambiente de desenvolvimento",
        summary: [
          "Você precisa de um editor, como o VS Code, e de um navegador.",
          "Crie uma pasta para o projeto. A página inicial se chama index.html.",
          "Salve com Ctrl + S e atualize o navegador com F5.",
        ],
        questions: [
          cards("Qual programa é um editor de código?", [
            "VS Code",
            "Google Chrome",
            "Adobe Reader",
          ]),
          cards("Qual é o nome comum da página inicial?", [
            "index.html",
            "inicio.docx",
            "pagina.txt",
          ]),
          cards("Qual é a extensão de uma página HTML?", [
            ".html",
            ".css",
            ".js",
          ]),
          cards("Qual atalho salva o arquivo?", [
            "Ctrl + S",
            "Ctrl + P",
            "Ctrl + Z",
          ]),
          list("Mudou o código e nada mudou na tela. O que fazer?", [
            "Salvar e atualizar a página",
            "Reinstalar o navegador",
            "Trocar o nome da pasta",
          ]),
          cards("Qual tecla atualiza a página?", ["F5", "F1", "F12"]),
          cards("Qual tecla abre as ferramentas do desenvolvedor?", [
            "F12",
            "F5",
            "Esc",
          ]),
          cards("Qual nome de arquivo é mais seguro na web?", [
            "sobre-nos.html",
            "Sobre Nós!.html",
            "sobre nós.html",
          ]),
          list("O que faz a extensão Live Server do VS Code?", [
            "Atualiza a página ao salvar",
            "Publica o site na internet",
            "Corrige os erros do código",
          ]),
          list("Por que criar uma pasta para o projeto?", [
            "Para organizar os arquivos",
            "Para a página abrir mais rápido",
            "Para esconder o código",
          ]),
        ],
      },
    ],
  },
  {
    title: "Unidade 2 · A primeira página HTML",
    description: "Aulas 5 a 8",
    goal: "Montar a estrutura de um documento e escrever títulos, parágrafos e textos formatados.",
    lessons: [
      {
        title: "Estrutura do documento",
        summary: [
          "<!DOCTYPE html> avisa que é HTML5. <html> envolve tudo.",
          "<head>: informações da página, como título e codificação. <body>: o que aparece na tela.",
          '<meta charset="UTF-8"> faz os acentos saírem certos.',
        ],
        questions: [
          cards("O que vem na primeira linha?", [
            "<!DOCTYPE html>",
            "<html>",
            "<body>",
          ]),
          cards("Onde fica o conteúdo visível?", [
            "<body>",
            "<head>",
            "<title>",
          ]),
          cards("Qual tag dá o nome da aba do navegador?", [
            "<title>",
            "<h1>",
            "<name>",
          ]),
          list("Onde fica a tag <title>?", [
            "Dentro do <head>",
            "Dentro do <body>",
            "Depois do </html>",
          ]),
          list("Os acentos saíram errados. O que conferir?", [
            '<meta charset="UTF-8">',
            "<title>Página</title>",
            '<html lang="pt-br">',
          ]),
          list('O que <html lang="pt-br"> informa?', [
            "O idioma da página",
            "O país do servidor",
            "O autor do site",
          ]),
          cards("Qual tag envolve todo o documento?", [
            "<html>",
            "<main>",
            "<head>",
          ]),
          cards(
            "Complete para fechar a página.\n<body>\n  <p>Olá</p>\n______",
            ["</body>", "<body>", "<end>"],
          ),
          cards(
            "O que aparece na aba do navegador?\n<head>\n  <title>Meu site</title>\n</head>\n<body>\n  <h1>Bem-vindo</h1>\n</body>",
            ["Meu site", "Bem-vindo", "body"],
          ),
          list("Qual é a ordem correta?", [
            "<head> e depois <body>",
            "<body> e depois <head>",
            "<title> e depois <html>",
          ]),
        ],
      },
      {
        title: "Tags e atributos",
        summary: [
          "Tag marca o conteúdo: <p>texto</p>. A de fechamento tem barra.",
          'Atributo dá informação extra: nome="valor", na tag de abertura.',
          "Algumas tags não fecham: <br>, <hr>, <img>, <input>.",
        ],
        questions: [
          cards("Qual é a tag de fechamento de <p>?", [
            "</p>",
            "<p/>",
            "<\\p>",
          ]),
          list("O que é um atributo?", [
            "Informação extra da tag",
            "O texto entre as tags",
            "O nome do arquivo",
          ]),
          cards('Em <a href="x.html">, qual é o atributo?', [
            "href",
            "a",
            "x.html",
          ]),
          cards('Em <a href="x.html">, qual é o valor?', [
            "x.html",
            "href",
            "a",
          ]),
          cards("Qual destas tags não tem fechamento?", [
            "<br>",
            "<p>",
            "<h1>",
          ]),
          list("Onde os atributos são escritos?", [
            "Na tag de abertura",
            "Na tag de fechamento",
            "Entre as duas tags",
          ]),
          cards("Qual opção está bem aninhada?", [
            "<p><b>Oi</b></p>",
            "<p><b>Oi</p></b>",
            "<b><p>Oi</b></p>",
          ]),
          cards("Como se escreve um comentário em HTML?", [
            "<!-- texto -->",
            "// texto",
            "/* texto */",
          ]),
          list("O comentário aparece na página?", [
            "Não, só no código",
            "Sim, em cinza",
            "Sim, no rodapé",
          ]),
          list("O que está errado?\n<h1>Notícias<h1>", [
            "Falta a barra no fechamento",
            "Falta o atributo do título",
            "O h1 não aceita texto",
          ]),
        ],
      },
      {
        title: "Títulos, parágrafos e quebras",
        summary: [
          "<h1> a <h6>: do título mais importante ao menos importante. Use um <h1> por página.",
          "<p>: parágrafo. <br>: quebra de linha. <hr>: linha horizontal.",
          "Espaços e Enter extras no código não aparecem na tela.",
        ],
        questions: [
          cards("Qual é o título mais importante?", [
            "<h1>",
            "<h6>",
            "<title>",
          ]),
          cards("Quantos níveis de título existem?", ["6", "3", "10"]),
          cards("Qual tag cria um parágrafo?", ["<p>", "<br>", "<pg>"]),
          cards("Qual tag quebra a linha?", ["<br>", "<hr>", "<lb>"]),
          cards("Qual tag cria uma linha horizontal?", [
            "<hr>",
            "<br>",
            "<line>",
          ]),
          cards("Você apertou Enter 5 vezes no código. O que aparece?", [
            "Só um espaço",
            "5 linhas vazias",
            "Um erro",
          ]),
          cards(
            "Para o endereço pular linha dentro do parágrafo, o que usar?",
            ["<br>", "<hr>", "<h6>"],
          ),
          list("Como escolher entre h1, h2 e h3?", [
            "Pela importância do título",
            "Pelo tamanho que fica bonito",
            "Pela ordem do alfabeto",
          ]),
          cards(
            "Quantas linhas de texto aparecem?\n<p>Um<br>Dois<br>Três</p>",
            ["3", "1", "2"],
          ),
          cards("O atributo size do <hr> hoje deve ser trocado por quê?", [
            "CSS",
            "JavaScript",
            "Outro <hr>",
          ]),
        ],
      },
      {
        title: "Negrito, itálico, sublinhado e tachado",
        summary: [
          "<b>: negrito. <i>: itálico. <u>: sublinhado. <s>: tachado.",
          "Dá para combinar: <b><i>texto</i></b>.",
          "Cuidado com o sublinhado: parece link.",
        ],
        questions: [
          cards("Qual tag deixa em negrito?", ["<b>", "<i>", "<u>"]),
          cards("Qual tag deixa em itálico?", ["<i>", "<b>", "<s>"]),
          cards("Qual tag deixa sublinhado?", ["<u>", "<s>", "<i>"]),
          cards("Qual tag deixa tachado?", ["<s>", "<u>", "<b>"]),
          cards("Como mostrar um preço antigo riscado?", [
            "<s>R$ 50</s>",
            "<u>R$ 50</u>",
            "<i>R$ 50</i>",
          ]),
          list("Como fica o texto?\n<b><i>Atenção</i></b>", [
            "Negrito e itálico",
            "Só em negrito",
            "Só em itálico",
          ]),
          list("Por que evitar sublinhar textos comuns?", [
            "O leitor pensa que é link",
            "A tag não existe mais",
            "O texto fica invisível",
          ]),
          cards("O que aparece em negrito?\n<p>Prova na <b>sexta</b></p>", [
            "sexta",
            "Prova na",
            "Tudo",
          ]),
          list("O que está errado?\n<b>Aviso <i>novo</b></i>", [
            "A ordem de fechamento",
            "O nome das tags",
            "Falta um parágrafo",
          ]),
          list("O negrito vale até onde?", [
            "Até a tag </b>",
            "Até o fim da linha",
            "Até o fim da página",
          ]),
        ],
      },
      {
        title: "Texto pré-formatado e símbolos",
        summary: [
          "<pre> mantém espaços e quebras como foram digitados.",
          "Símbolos: &lt; é <, &gt; é >, &amp; é &, &copy; é ©, &nbsp; é um espaço que não quebra.",
          "Para mostrar uma tag na tela, troque < por &lt;.",
        ],
        questions: [
          cards("Qual tag mantém os espaços digitados?", [
            "<pre>",
            "<p>",
            "<br>",
          ]),
          cards("Qual código mostra o símbolo ©?", ["&copy;", "&cop;", "(c;)"]),
          cards("Qual código mostra o sinal <?", ["&lt;", "&gt;", "&amp;"]),
          cards("Qual código mostra o sinal >?", ["&gt;", "&lt;", "&copy;"]),
          cards("Qual código mostra o sinal &?", ["&amp;", "&and;", "&nbsp;"]),
          list("Para que serve &nbsp;?", [
            "Espaço que não quebra",
            "Nova linha",
            "Símbolo de marca",
          ]),
          cards("O que aparece na tela?\n<p>&lt;h1&gt;</p>", [
            "<h1>",
            "&lt;h1&gt;",
            "Um título grande",
          ]),
          list("Quando o <pre> é útil?", [
            "Para mostrar código ou poema",
            "Para criar um menu de links",
            "Para colocar uma imagem",
          ]),
          cards("Como todo código de símbolo começa?", [
            "Com &",
            "Com #",
            "Com /",
          ]),
          cards("Como todo código de símbolo termina?", [
            "Com ;",
            "Com :",
            "Com >",
          ]),
        ],
      },
    ],
  },
  {
    title: "Unidade 3 · Imagens, listas e links",
    description: "Aulas 9 a 12",
    goal: "Colocar imagens e listas, ligar páginas e agrupar elementos.",
    lessons: [
      {
        title: "A tag img",
        summary: [
          '<img src="foto.jpg" alt="descrição">. Não tem fechamento.',
          "src: o caminho do arquivo. alt: o texto para quem não vê a imagem.",
          "width e height reservam o tamanho.",
        ],
        questions: [
          cards("Qual atributo indica o arquivo da imagem?", [
            "src",
            "alt",
            "href",
          ]),
          list("Para que serve o alt?", [
            "Descrever a imagem",
            "Aumentar a imagem",
            "Mudar a cor",
          ]),
          list("Quem mais depende do alt?", [
            "Quem usa leitor de tela",
            "Quem tem tela grande",
            "Quem usa mouse sem fio",
          ]),
          cards("A foto está na pasta img. Qual é o caminho?", [
            "img/foto.jpg",
            "foto/img.jpg",
            "img.foto.jpg",
          ]),
          list("A imagem não aparece. O que conferir primeiro?", [
            "O caminho e o nome do arquivo",
            "A cor do fundo da página",
            "O título da aba",
          ]),
          list("Qual alt é melhor?", [
            "Alunos no laboratório",
            "imagem123_final.jpg",
            "foto da página",
          ]),
          cards('Complete a tag.\n<img ______="logo.png" alt="Logo">', [
            "src",
            "href",
            "link",
          ]),
          cards(
            "A página está em site/ e a foto em site/fotos/. Como chamar?",
            ["fotos/a.jpg", "../fotos/a.jpg", "site.a.jpg"],
          ),
          list("O que ../ significa no caminho?", [
            "Voltar uma pasta",
            "Entrar em uma pasta",
            "Ir para outro site",
          ]),
          list("Só mudou o width. O que ocorre com a altura?", [
            "Acompanha a proporção",
            "Fica igual a zero",
            "Dobra de valor",
          ]),
        ],
      },
      {
        title: "Listas ordenadas e não ordenadas",
        summary: [
          "<ol>: lista com números. <ul>: lista com marcadores. <li>: cada item.",
          "Use <ol> quando a ordem importa.",
          "Uma lista pode ficar dentro de um <li>.",
        ],
        questions: [
          cards("Qual tag cria lista com números?", ["<ol>", "<ul>", "<li>"]),
          cards("Qual tag cria lista com bolinhas?", ["<ul>", "<ol>", "<dl>"]),
          cards("Qual tag cria cada item?", ["<li>", "<it>", "<ul>"]),
          cards("Passos de uma receita. Qual lista usar?", [
            "<ol>",
            "<ul>",
            "<table>",
          ]),
          cards("Ingredientes, sem ordem. Qual lista usar?", [
            "<ul>",
            "<ol>",
            "<pre>",
          ]),
          cards(
            "Quantos itens há nesta lista?\n<ul>\n  <li>HTML</li>\n  <li>CSS</li>\n</ul>",
            ["2", "1", "4"],
          ),
          cards(
            'Qual número aparece antes de "Fim"?\n<ol>\n  <li>Início</li>\n  <li>Meio</li>\n  <li>Fim</li>\n</ol>',
            ["3", "1", "2"],
          ),
          list('O que faz <ol start="5">?', [
            "Começa a contar do 5",
            "Cria uma lista de 5 itens",
            "Termina no item 5",
          ]),
          list("Onde colocar uma sublista?", [
            "Dentro de um <li>",
            "Dentro do <head>",
            "Depois do </body>",
          ]),
          list("O que está errado?\n<ul>\n  <p>Maçã</p>\n</ul>", [
            "O item deve ser <li>",
            "Falta o atributo src",
            "A lista precisa de <ol>",
          ]),
        ],
      },
      {
        title: "Listas de definição",
        summary: [
          "<dl>: a lista. <dt>: o termo. <dd>: a definição.",
          "Boa para glossários e perguntas frequentes.",
          "Um termo pode ter mais de uma definição.",
        ],
        questions: [
          cards("Qual tag cria a lista de definição?", [
            "<dl>",
            "<ol>",
            "<dt>",
          ]),
          cards("Qual tag marca o termo?", ["<dt>", "<dd>", "<dl>"]),
          cards("Qual tag marca a definição?", ["<dd>", "<dt>", "<li>"]),
          list("Para que essa lista combina?", [
            "Glossário de termos",
            "Galeria de fotos",
            "Ranking de times",
          ]),
          list("Complete a lista.\n<dl>\n  <dt>HTML</dt>\n  ______\n</dl>", [
            "<dd>Marcação</dd>",
            "<li>Marcação</li>",
            "<td>Marcação</td>",
          ]),
          list("Um termo pode ter duas definições?", [
            "Sim, com dois <dd>",
            "Não, só uma",
            "Só dentro de <ol>",
          ]),
          list("Como o navegador costuma mostrar o <dd>?", [
            "Com recuo à esquerda",
            "Com número na frente",
            "Em letra maiúscula",
          ]),
          cards(
            "Qual é o termo neste código?\n<dl>\n  <dt>CSS</dt>\n  <dd>Estilo</dd>\n</dl>",
            ["CSS", "Estilo", "dl"],
          ),
          cards("Qual lista usar para o dia e o cardápio de cada dia?", [
            "<dl>",
            "<img>",
            "<hr>",
          ]),
          cards("O <dt> fica dentro de qual tag?", ["<dl>", "<ul>", "<table>"]),
        ],
      },
      {
        title: "Links e URLs",
        summary: [
          '<a href="destino">texto</a>. href é o endereço.',
          'Página do mesmo site: href="contato.html". Outro site: endereço completo, com https://.',
          'target="_blank" abre em nova aba.',
        ],
        questions: [
          cards("Qual tag cria um link?", ["<a>", "<link>", "<url>"]),
          cards("Qual atributo guarda o destino?", ["href", "src", "alt"]),
          cards(
            'O que o usuário vê e clica?\n<a href="fotos.html">Galeria</a>',
            ["Galeria", "fotos.html", "href"],
          ),
          list("Como ligar para contato.html, na mesma pasta?", [
            'href="contato.html"',
            'href="www.contato"',
            'src="contato.html"',
          ]),
          cards("Como abrir em nova aba?", [
            'target="_blank"',
            'href="_new"',
            'tab="new"',
          ]),
          list(
            'O link para o Google não funciona. O que falta?\n<a href="google.com">Google</a>',
            [
              "https:// no endereço",
              'target="_blank" na tag',
              "alt com a descrição",
            ],
          ),
          list("Como criar um link de e-mail?", [
            'href="mailto:a@b.com"',
            'href="email:a@b.com"',
            'src="a@b.com"',
          ]),
          list("Como transformar uma imagem em link?", [
            "Colocar <img> dentro de <a>",
            "Colocar <a> dentro de <img>",
            "Usar href na tag <img>",
          ]),
          list("Qual texto de link é melhor?", [
            "Ver o calendário de provas",
            "Clique aqui para ver",
            "Link da página",
          ]),
          list('O que faz href="#"?', [
            "Fica na mesma página",
            "Abre a página inicial",
            "Fecha a aba atual",
          ]),
        ],
      },
      {
        title: "Âncora, navegação e download",
        summary: [
          'Âncora leva a um ponto da página: href="#contato" vai até id="contato".',
          "Menu é uma lista de links repetida nas páginas.",
          "O atributo download baixa o arquivo.",
        ],
        questions: [
          cards('Como ir até o elemento com id="topo"?', [
            'href="#topo"',
            'href="topo.id"',
            'href="/topo"',
          ]),
          cards("Qual atributo marca o ponto de chegada?", [
            "id",
            "href",
            "src",
          ]),
          cards("Qual atributo baixa o arquivo?", [
            "download",
            "target",
            "save",
          ]),
          cards(
            'Complete para o link funcionar.\n<a href="#fim">Ir</a>\n<h2 ______="fim">Fim</h2>',
            ["id", "href", "link"],
          ),
          list("Como ir à seção preços da página loja.html?", [
            'href="loja.html#precos"',
            'href="#loja.precos"',
            'href="precos/loja.html"',
          ]),
          list("O que um bom menu tem?", [
            "As mesmas opções em todas as páginas",
            "Um texto longo em cada opção",
            "Só imagens sem descrição",
          ]),
          list('Para que serve "Voltar ao topo"?', [
            "Subir a página rápido",
            "Voltar à página anterior",
            "Atualizar a página",
          ]),
          list("Como oferecer a apostila em PDF?", [
            '<a href="a.pdf" download>',
            '<img src="a.pdf" download>',
            '<a src="a.pdf" save>',
          ]),
          list('O href é #sobre, mas não há id="sobre". O que ocorre?', [
            "O link não leva a lugar nenhum",
            "O navegador cria a seção sozinho",
            "A página abre em outra aba",
          ]),
          list("Pode haver dois elementos com o mesmo id na página?", [
            "Não, o id é único",
            "Sim, até três",
            "Sim, sempre",
          ]),
        ],
      },
      {
        title: "div e span",
        summary: [
          "<div>: bloco que agrupa partes da página. Ocupa a linha toda.",
          "<span>: destaca um pedaço dentro da linha.",
          "Sozinhas, não mudam a aparência: servem para receber CSS.",
        ],
        questions: [
          cards("Qual tag agrupa um bloco de elementos?", [
            "<div>",
            "<span>",
            "<br>",
          ]),
          cards("Qual tag marca só uma palavra na frase?", [
            "<span>",
            "<div>",
            "<hr>",
          ]),
          cards("O <div> começa em uma nova linha?", [
            "Sim",
            "Não",
            "Só com <br>",
          ]),
          cards("O <span> começa em uma nova linha?", [
            "Não",
            "Sim",
            "Só no celular",
          ]),
          cards("O que muda na tela ao usar só <span>, sem CSS?", [
            "Nada",
            "Fica em negrito",
            "Fica colorido",
          ]),
          cards("Quantas linhas aparecem?\n<div>A</div>\n<div>B</div>", [
            "2",
            "1",
            "0",
          ]),
          cards("Quantas linhas aparecem?\n<span>A</span>\n<span>B</span>", [
            "1",
            "2",
            "3",
          ]),
          cards("Para pintar só o preço na frase, o que usar?", [
            "<span> com CSS",
            "<div> com <br>",
            "<title> com cor",
          ]),
          cards("Para juntar foto, nome e botão de um produto, o que usar?", [
            "<div>",
            "<span>",
            "<i>",
          ]),
          list("O <span> deve conter um <div>?", [
            "Não, inverta os dois",
            "Sim, é o padrão",
            "Sim, só com id",
          ]),
        ],
      },
    ],
  },
  {
    title: "Unidade 4 · Tabelas",
    description: "Aulas 13 a 16",
    goal: "Organizar dados em linhas e colunas e mesclar células.",
    lessons: [
      {
        title: "Para que servem as tabelas",
        summary: [
          "Tabela organiza dados que se cruzam: horário, notas, preços.",
          "Não use tabela para montar o layout do site: para isso há CSS.",
          "<table> envolve tudo.",
        ],
        questions: [
          list("Qual conteúdo combina com tabela?", [
            "Horário das aulas",
            "Texto de um poema",
            "Foto da turma",
          ]),
          cards("Qual tag envolve a tabela?", ["<table>", "<tab>", "<tr>"]),
          list("Pode usar tabela para montar o layout da página?", [
            "Não, o CSS faz isso",
            "Sim, é o mais moderno",
            "Sim, com imagens",
          ]),
          cards("Quais são as duas direções de uma tabela?", [
            "Linhas e colunas",
            "Cabeça e pés",
            "Dentro e fora",
          ]),
          list("Um boletim com alunos e notas. O que usar?", [
            "Tabela",
            "Lista de definição",
            "Parágrafo",
          ]),
          list("Por que tabelas ajudam o leitor?", [
            "Facilitam comparar dados",
            "Deixam o site mais rápido",
            "Escondem os erros",
          ]),
          list("Uma lista de 3 frutas. Precisa de tabela?", [
            "Não, uma lista basta",
            "Sim, com 3 colunas",
            "Sim, com colspan",
          ]),
          cards('O atributo border="1" hoje deve ser trocado por quê?', [
            "Borda no CSS",
            "Outra tabela",
            "Uma imagem",
          ]),
          list("O que é uma célula?", [
            "O encontro de linha e coluna",
            "O espaço entre duas tabelas",
            "Uma linha inteira da tabela",
          ]),
          list("O que aparece sem linhas dentro de <table>?", [
            "Nenhum dado",
            "Uma tabela 3 por 3",
            "Um erro vermelho",
          ]),
        ],
      },
      {
        title: "Linhas e colunas: tr, td e th",
        summary: [
          "<tr>: linha. <td>: célula comum. <th>: célula de título, em negrito e centralizada.",
          "Monte linha por linha.",
          "Todas as linhas devem somar o mesmo número de colunas.",
        ],
        questions: [
          cards("Qual tag cria uma linha?", ["<tr>", "<td>", "<th>"]),
          cards("Qual tag cria uma célula comum?", ["<td>", "<tr>", "<tc>"]),
          cards("Qual tag cria uma célula de título?", [
            "<th>",
            "<td>",
            "<h1>",
          ]),
          cards(
            "Quantas linhas tem esta tabela?\n<table>\n  <tr><td>A</td><td>B</td></tr>\n  <tr><td>C</td><td>D</td></tr>\n</table>",
            ["2", "4", "1"],
          ),
          cards(
            "Quantas colunas tem esta tabela?\n<table>\n  <tr><td>1</td><td>2</td>\n      <td>3</td></tr>\n</table>",
            ["3", "1", "2"],
          ),
          cards("Onde fica o <td>?", [
            "Dentro do <tr>",
            "Fora da <table>",
            "Dentro do <th>",
          ]),
          cards("Tabela com 4 linhas e 3 colunas. Quantas células?", [
            "12",
            "7",
            "34",
          ]),
          list("Como o <th> costuma aparecer?", [
            "Negrito e centralizado",
            "Itálico e à direita",
            "Riscado",
          ]),
          list("O que está errado?\n<table>\n  <td>Ana</td>\n</table>", [
            "Falta a linha <tr>",
            "Falta o <title>",
            "O td não aceita nomes",
          ]),
          list(
            'Qual célula é "Bia"?\n<tr><td>Ana</td><td>8</td></tr>\n<tr><td>Bia</td><td>9</td></tr>',
            ["Linha 2, coluna 1", "Linha 1, coluna 2", "Linha 2, coluna 2"],
          ),
        ],
      },
      {
        title: "Mesclar: colspan e rowspan",
        summary: [
          'colspan="2": a célula ocupa 2 colunas. rowspan="2": ocupa 2 linhas.',
          "Quando mescla, retire as células que sobraram.",
          "Conte sempre: a soma de colunas deve bater.",
        ],
        questions: [
          cards("Qual atributo junta colunas?", [
            "colspan",
            "rowspan",
            "colunas",
          ]),
          cards("Qual atributo junta linhas?", [
            "rowspan",
            "colspan",
            "linhas",
          ]),
          cards("Título que ocupa a tabela toda, de 3 colunas. O que usar?", [
            'colspan="3"',
            'rowspan="3"',
            'colspan="1"',
          ]),
          cards('"Segunda" vale para 2 linhas de horário. O que usar?', [
            'rowspan="2"',
            'colspan="2"',
            'rowspan="1"',
          ]),
          cards(
            'Tabela de 4 colunas: um td tem colspan="3". Quantos td faltam na linha?',
            ["1", "3", "4"],
          ),
          cards(
            'Quantas colunas esta linha ocupa?\n<tr>\n  <td colspan="2">A</td>\n  <td>B</td>\n</tr>',
            ["3", "2", "1"],
          ),
          cards(
            'A primeira linha tem rowspan="2" na 1ª coluna, em tabela de 3 colunas. Quantos td na 2ª linha?',
            ["2", "3", "1"],
          ),
          list("Mesclou e a tabela ficou torta. Qual é a causa?", [
            "Sobrou uma célula",
            "Falta o <h1>",
            "A cor está errada",
          ]),
          cards("Em qual tag vão colspan e rowspan?", [
            "<td> ou <th>",
            "<table>",
            "<tr>",
          ]),
          cards("Uma célula pode ter colspan e rowspan juntos?", [
            "Sim",
            "Não",
            "Só no <head>",
          ]),
        ],
      },
      {
        title: "Ler e corrigir tabelas",
        summary: [
          "Leia de cima para baixo e da esquerda para a direita.",
          "Recuo no código ajuda a ver onde cada linha começa e termina.",
          "Confira: cada <tr> fecha e cada <td> também.",
        ],
        questions: [
          cards(
            "Qual nota é da Bia?\n<tr><th>Nome</th><th>Nota</th></tr>\n<tr><td>Ana</td><td>7</td></tr>\n<tr><td>Bia</td><td>9</td></tr>",
            ["9", "7", "Bia"],
          ),
          cards(
            "Quais são os títulos?\n<tr><th>Dia</th><th>Aula</th></tr>\n<tr><td>Seg</td><td>Web</td></tr>",
            ["Dia e Aula", "Seg e Web", "Dia e Seg"],
          ),
          cards(
            "Complete a tabela.\n<tr>\n  <td>Mesa</td>\n  <td>R$ 90</td>\n______",
            ["</tr>", "</td>", "<tr>"],
          ),
          cards("Quer acrescentar um aluno no boletim. O que criar?", [
            "Um novo <tr>",
            "Um novo <table>",
            "Um novo <th>",
          ]),
          list('Quer acrescentar a coluna "Faltas". O que fazer?', [
            "Um <td> a mais em cada linha",
            "Um <tr> a mais no fim",
            "Um <table> ao lado",
          ]),
          list("O que está errado?\n<tr>\n  <td>1</td>\n  <td>2</tr>", [
            "Falta fechar um </td>",
            "Falta abrir um <tr>",
            "Falta fechar o </tr>",
          ]),
          cards(
            "Quantas células de dados há?\n<tr><th>X</th><th>Y</th></tr>\n<tr><td>1</td><td>2</td></tr>",
            ["2", "4", "3"],
          ),
          list("Para que serve o recuo no código?", [
            "Facilitar a leitura",
            "Mudar a tabela na tela",
            "Acelerar o site",
          ]),
          list("Uma linha tem 2 td e as outras têm 3. O que aparece?", [
            "Um espaço vazio na linha",
            "A tabela inteira some",
            "As outras perdem uma célula",
          ]),
          list("O que colocar na célula sem informação?", [
            "Um <td> vazio ou com traço",
            "Nada, basta pular a célula",
            "Um <tr> vazio no lugar",
          ]),
        ],
      },
    ],
  },
  {
    title: "Unidade 5 · Formulários",
    description: "Aulas 17 a 20",
    goal: "Criar formulários com campos, opções e botões.",
    lessons: [
      {
        title: "A tag form",
        summary: [
          "Formulário recebe dados do usuário: cadastro, login, busca.",
          "action: para onde os dados vão. method: get (na URL) ou post (no corpo do pedido).",
          "Senha nunca deve ir por get.",
        ],
        questions: [
          list("Para que serve um formulário?", [
            "Receber dados do usuário",
            "Mostrar fotos ao usuário",
            "Ligar uma página a outra",
          ]),
          cards("Qual tag envolve os campos?", [
            "<form>",
            "<input>",
            "<fieldset>",
          ]),
          cards("Qual atributo diz para onde enviar?", [
            "action",
            "method",
            "href",
          ]),
          cards("Qual atributo diz como enviar?", ["method", "action", "type"]),
          cards("Qual método mostra os dados na URL?", ["get", "post", "send"]),
          cards("Qual método usar em um login?", ["post", "get", "url"]),
          cards("Uma busca com link para compartilhar. Qual método?", [
            "get",
            "post",
            "hidden",
          ]),
          list("Qual destes é um formulário?", [
            "Página de cadastro",
            "Galeria de fotos",
            "Página de notícias",
          ]),
          cards(
            'Complete o formulário.\n<form ______="/enviar" method="post">',
            ["action", "href", "src"],
          ),
          list("O HTML sozinho guarda os dados no banco?", [
            "Não, precisa do servidor",
            'Sim, com method="post"',
            "Sim, com o atributo name",
          ]),
        ],
      },
      {
        title: "input e seus atributos",
        summary: [
          "type define o tipo: text, password, email, number...",
          "name: nome enviado ao servidor. placeholder: dica dentro do campo. value: valor inicial.",
          "required: preenchimento obrigatório.",
        ],
        questions: [
          cards("Qual atributo define o tipo do campo?", [
            "type",
            "name",
            "value",
          ]),
          cards("Qual tipo esconde a senha?", [
            'type="password"',
            'type="secret"',
            'type="hidden"',
          ]),
          cards("Qual atributo mostra uma dica no campo?", [
            "placeholder",
            "required",
            "value",
          ]),
          cards("Qual atributo torna o campo obrigatório?", [
            "required",
            "obrigatorio",
            "checked",
          ]),
          cards("Qual atributo dá nome ao dado enviado?", [
            "name",
            "type",
            "alt",
          ]),
          cards("Qual atributo já deixa um valor escrito?", [
            "value",
            "placeholder",
            "name",
          ]),
          list("Sem name, o que acontece com o campo?", [
            "O dado não é enviado",
            "O campo some",
            "O campo fica vermelho",
          ]),
          list(
            'O que aparece dentro do campo?\n<input type="text"\n  placeholder="Seu nome">',
            ["Seu nome, como dica", "A palavra text", "Nada, fica vazio"],
          ),
          cards("A tag <input> tem fechamento?", [
            "Não",
            "Sim, </input>",
            "Sim, </form>",
          ]),
          list("Placeholder substitui o rótulo do campo?", [
            "Não, ele some ao digitar",
            "Sim, é a mesma coisa",
            "Sim, no celular",
          ]),
        ],
      },
      {
        title: "radio e checkbox",
        summary: [
          "radio: escolhe só um do grupo. Todos têm o mesmo name.",
          "checkbox: marca vários.",
          "value é o que vai para o servidor. checked deixa marcado no início.",
        ],
        questions: [
          cards("Escolher só uma opção. Qual tipo?", [
            "radio",
            "checkbox",
            "text",
          ]),
          cards("Escolher várias opções. Qual tipo?", [
            "checkbox",
            "radio",
            "password",
          ]),
          cards("O que os radios do mesmo grupo têm em comum?", [
            "O mesmo name",
            "O mesmo value",
            "O mesmo id",
          ]),
          list("Dois radios ficam marcados juntos. Qual é o erro?", [
            "Têm name diferente",
            "Têm o mesmo name",
            "Falta o checked",
          ]),
          cards("Qual atributo já deixa marcado?", [
            "checked",
            "selected",
            "marked",
          ]),
          cards("Turno: manhã ou tarde. Qual tipo?", [
            "radio",
            "checkbox",
            "date",
          ]),
          cards("Quais esportes você pratica? Qual tipo?", [
            "checkbox",
            "radio",
            "color",
          ]),
          cards('"Li e aceito os termos." Qual tipo?', [
            "checkbox",
            "radio",
            "search",
          ]),
          cards(
            'O que vai para o servidor ao escolher Tarde?\n<input type="radio"\n  name="turno" value="T"> Tarde',
            ["turno=T", "Tarde=turno", "radio=T"],
          ),
          cards(
            'Qual opção vem marcada?\n<input type="radio" name="s"\n  value="P"> P\n<input type="radio" name="s"\n  value="M" checked> M',
            ["M", "P", "Nenhuma"],
          ),
        ],
      },
      {
        title: "select e option",
        summary: [
          "<select>: caixa de seleção. <option>: cada opção.",
          "selected: opção já escolhida. multiple: permite várias.",
          '<optgroup label="..."> agrupa opções.',
        ],
        questions: [
          cards("Qual tag cria a caixa de seleção?", [
            "<select>",
            "<option>",
            "<list>",
          ]),
          cards("Qual tag cria cada opção?", ["<option>", "<select>", "<li>"]),
          cards("Qual atributo deixa a opção escolhida?", [
            "selected",
            "checked",
            "value",
          ]),
          cards("Qual atributo permite escolher várias?", [
            "multiple",
            "many",
            "required",
          ]),
          cards("Escolher entre 27 estados. O que é melhor?", [
            "<select>",
            "27 radios",
            "27 checkboxes",
          ]),
          cards(
            'O que é enviado ao escolher Ceará?\n<select name="uf">\n  <option value="CE">Ceará</option>\n</select>',
            ["uf=CE", "uf=Ceará", "CE=Ceará"],
          ),
          cards(
            "Qual opção aparece primeiro na caixa fechada?\n<select>\n  <option>A</option>\n  <option selected>B</option>\n</select>",
            ["B", "A", "Nenhuma"],
          ),
          cards("Onde vai o name?", [
            "Em <select>",
            "Em <option>",
            "Em <form>",
          ]),
          list("Para que serve o <optgroup>?", [
            "Agrupar opções com um título",
            "Deixar escolher várias opções",
            "Esconder opções repetidas",
          ]),
          list('Complete a caixa.\n<select name="cor">\n  ______\n</select>', [
            "<option>Azul</option>",
            "<li>Azul</li>",
            "<input>Azul</input>",
          ]),
        ],
      },
      {
        title: "textarea e button",
        summary: [
          "<textarea>: texto de várias linhas. rows e cols: tamanho. maxlength e minlength: limites.",
          '<button type="submit">: envia. type="reset": limpa. type="button": só com JavaScript.',
          "O texto inicial do textarea fica entre as tags.",
        ],
        questions: [
          list("Qual campo serve para uma mensagem longa?", [
            "<textarea>",
            '<input type="text">',
            "<select>",
          ]),
          cards("Qual atributo define as linhas visíveis?", [
            "rows",
            "cols",
            "lines",
          ]),
          cards("Qual atributo define a largura em colunas?", [
            "cols",
            "rows",
            "width",
          ]),
          cards("Qual atributo limita o total de letras?", [
            "maxlength",
            "rows",
            "max",
          ]),
          cards("Qual atributo exige um mínimo de letras?", [
            "minlength",
            "cols",
            "min",
          ]),
          cards("Qual botão envia o formulário?", [
            'type="submit"',
            'type="reset"',
            'type="button"',
          ]),
          cards("Qual botão limpa os campos?", [
            'type="reset"',
            'type="submit"',
            'type="clear"',
          ]),
          list("<button> dentro do form, sem type. O que ele faz?", [
            "Envia o formulário",
            "Nada",
            "Limpa os campos",
          ]),
          list("Onde vai o texto inicial do textarea?", [
            "Entre as duas tags",
            "No atributo value",
            "No placeholder",
          ]),
          list("O que o atributo wrap controla?", [
            "A quebra de linha do texto",
            "O número máximo de letras",
            "O tamanho da caixa",
          ]),
        ],
      },
    ],
  },
  {
    title: "Unidade 6 · HTML5 e páginas semânticas",
    description: "Aulas 21 a 24",
    goal: "Usar tags com significado para organizar a página.",
    lessons: [
      {
        title: "De HTML a HTML5",
        summary: [
          "HTML5 trouxe tags semânticas, áudio, vídeo e novos campos, sem plugins.",
          "Foi lançado como padrão em 2014. Hoje o HTML é atualizado aos poucos, sem nova versão.",
          "O DOCTYPE ficou simples: <!DOCTYPE html>.",
        ],
        questions: [
          list("O que o HTML5 trouxe?", [
            "Áudio e vídeo sem plugin",
            "Links entre as páginas",
            "Tabelas com linhas e colunas",
          ]),
          cards("Em que ano o HTML5 virou padrão do W3C?", [
            "2014",
            "1991",
            "2022",
          ]),
          cards("Qual é o DOCTYPE do HTML5?", [
            "<!DOCTYPE html>",
            "<!DOCTYPE html5>",
            "<!HTML 5.0>",
          ]),
          cards("Antes do HTML5, o que era comum para vídeo?", [
            "O plugin Flash",
            "A tag <video>",
            "O arquivo CSS",
          ]),
          cards("Qual tag nasceu com o HTML5?", [
            "<article>",
            "<table>",
            "<h1>",
          ]),
          list("Páginas antigas em HTML ainda abrem?", [
            "Sim, na maioria",
            "Não, foram bloqueadas",
            "Só no celular",
          ]),
          cards("Qual tag antiga foi trocada por CSS?", [
            "<font>",
            "<p>",
            "<a>",
          ]),
          list("O que é HTML semântico?", [
            "Usar a tag pelo significado",
            "Usar a tag pela aparência",
            "Usar só <div> e <span>",
          ]),
          list("O HTML5 funciona no celular?", [
            "Sim",
            "Não",
            "Só com aplicativo",
          ]),
          cards("Qual destes não é novidade do HTML5?", [
            "<table>",
            "<nav>",
            "<video>",
          ]),
        ],
      },
      {
        title: "Por que usar semântica",
        summary: [
          "Tag semântica diz o que é o conteúdo: <nav> é navegação, <footer> é rodapé.",
          "Ajuda buscadores, leitores de tela e quem lê o código.",
          "<div> não diz nada sobre o conteúdo.",
        ],
        questions: [
          list("Quem ganha com a semântica?", [
            "Buscadores e leitores de tela",
            "Só quem cria o visual",
            "Só quem imprime a página",
          ]),
          cards("Qual é mais semântico para o menu?", [
            "<nav>",
            '<div id="menu">',
            "<span>",
          ]),
          list("Quando ainda usar <div>?", [
            "Quando nenhuma tag tem o significado",
            "Em todas as partes da página",
            "Nunca mais",
          ]),
          list("Semântica muda a aparência sozinha?", [
            "Quase nada, o CSS faz isso",
            "Sim, cada tag tem sua cor",
            "Sim, cria o layout pronto",
          ]),
          list("Como o leitor de tela usa o <nav>?", [
            "Pula direto para o menu",
            "Ignora tudo o que há nele",
            "Lê o menu em voz mais alta",
          ]),
          list("Um site ajuda o Google a entendê-lo como?", [
            "Com títulos e tags corretas",
            "Com texto escondido na página",
            "Com muitas palavras repetidas",
          ]),
          list("Trocar <h2> por <p> em negrito é boa ideia?", [
            "Não, perde o significado",
            "Sim, é igual",
            "Sim, é mais rápido",
          ]),
          cards("Qual código é mais claro para a equipe?", [
            "<footer>",
            '<div class="d7">',
            "<div><div>",
          ]),
          list("Acessibilidade na web é o quê?", [
            "Todos conseguirem usar o site",
            "O site abrir sem internet",
            "O site ter senha",
          ]),
          cards('Qual tag diz "isto é um artigo"?', [
            "<article>",
            "<div>",
            "<b>",
          ]),
        ],
      },
      {
        title: "header, nav, main e footer",
        summary: [
          "<header>: topo, com logo e título. <nav>: menu. <main>: conteúdo principal, só um visível por página.",
          "<footer>: rodapé, com contato e direitos.",
          "<header> é diferente de <head>.",
        ],
        questions: [
          cards("Onde vai o logo e o título do site?", [
            "<header>",
            "<head>",
            "<footer>",
          ]),
          cards("Onde vai o menu principal?", ["<nav>", "<main>", "<aside>"]),
          cards("Onde vai o conteúdo principal?", [
            "<main>",
            "<header>",
            "<nav>",
          ]),
          cards("Onde vai © 2027 Minha Escola?", [
            "<footer>",
            "<head>",
            "<nav>",
          ]),
          cards("Quantos <main> visíveis por página?", [
            "1",
            "2",
            "Quantos quiser",
          ]),
          cards("Qual fica fora da tela?", ["<head>", "<header>", "<footer>"]),
          list("O que há de errado?\n<head>\n  <h1>Loja</h1>\n</head>", [
            "O h1 deve ir no <body>",
            "O h1 deve ser h6",
            "Falta um <footer>",
          ]),
          list("O que costuma ficar dentro do <nav>?", [
            "Uma lista de links",
            "O texto do artigo",
            "O vídeo principal",
          ]),
          list("Qual é a ordem comum?", [
            "header, nav, main, footer",
            "footer, main, nav, header",
            "main, footer, header, nav",
          ]),
          cards("Um artigo pode ter seu próprio <header>?", [
            "Sim",
            "Não",
            "Só com id",
          ]),
        ],
      },
      {
        title: "article, section e aside",
        summary: [
          "<article>: conteúdo que faz sentido sozinho, como notícia ou post.",
          "<section>: parte de um assunto, em geral com título.",
          "<aside>: conteúdo de apoio, como links relacionados.",
        ],
        questions: [
          cards("Uma notícia completa vai em qual tag?", [
            "<article>",
            "<aside>",
            "<nav>",
          ]),
          cards('O capítulo "Preços" da página vai em qual tag?', [
            "<section>",
            "<footer>",
            "<span>",
          ]),
          cards('"Leia também", ao lado do texto, vai em qual tag?', [
            "<aside>",
            "<main>",
            "<header>",
          ]),
          cards("Dez posts em um blog. Qual tag para cada um?", [
            "<article>",
            "<main>",
            "<title>",
          ]),
          cards("O que uma <section> costuma ter?", [
            "Um título",
            "Um vídeo",
            "Um formulário",
          ]),
          list("O teste do <article> é qual?", [
            "Faz sentido sozinho?",
            "Fica no alto da página?",
            "Tem mais de 10 linhas?",
          ]),
          cards("Um anúncio lateral vai em qual tag?", [
            "<aside>",
            "<article>",
            "<h1>",
          ]),
          cards("Precisa de uma caixa só para o CSS. Qual tag?", [
            "<div>",
            "<section>",
            "<article>",
          ]),
          cards("Um <article> pode ter <section> dentro?", [
            "Sim",
            "Não",
            "Só uma",
          ]),
          cards(
            "Complete a página.\n<main>\n  <article>...</article>\n  ______Relacionados</aside>\n</main>",
            ["<aside>", "<nav>", "<footer>"],
          ),
        ],
      },
    ],
  },
  {
    title: "Unidade 7 · Formatação de texto no HTML5",
    description: "Aulas 25 a 28",
    goal: "Destacar, marcar e corrigir textos com o significado certo.",
    lessons: [
      {
        title: "strong e em",
        summary: [
          "<strong>: importante. Aparece em negrito. <em>: ênfase. Aparece em itálico.",
          "<b> e <i> mudam só a aparência.",
          "O leitor de tela pode mudar o tom em <strong> e <em>.",
        ],
        questions: [
          cards("Qual tag marca algo importante?", ["<strong>", "<b>", "<u>"]),
          cards("Qual tag marca ênfase?", ["<em>", "<i>", "<s>"]),
          cards("Como o <strong> aparece?", ["Negrito", "Itálico", "Riscado"]),
          cards("Como o <em> aparece?", ["Itálico", "Negrito", "Sublinhado"]),
          list("Qual é a diferença entre <strong> e <b>?", [
            "O <strong> indica importância",
            "O <b> é mais escuro",
            "O <strong> aumenta a letra",
          ]),
          cards('"Não misture os produtos!" Qual tag combina?', [
            "<strong>",
            "<small>",
            "<sub>",
          ]),
          cards("Nome de um termo em outra língua, só em itálico. Qual tag?", [
            "<i>",
            "<em>",
            "<del>",
          ]),
          cards(
            "O que está destacado?\n<p>Entregue <strong>hoje</strong></p>",
            ["hoje", "Entregue", "Tudo"],
          ),
          list("Usar <strong> no texto inteiro é bom?", [
            "Não, nada se destaca",
            "Sim, fica importante",
            "Sim, ajuda o Google",
          ]),
          cards("Quer só engrossar a letra, sem significado. O que usar?", [
            "CSS ou <b>",
            "<strong>",
            "<h1>",
          ]),
        ],
      },
      {
        title: "small e mark",
        summary: [
          "<small>: texto menor, de observação, como letras miúdas.",
          "<mark>: texto marcado, como com caneta marca-texto.",
          "Em geral, <mark> fica com fundo amarelo.",
        ],
        questions: [
          cards("Qual tag parece caneta marca-texto?", [
            "<mark>",
            "<small>",
            "<em>",
          ]),
          cards("Qual tag serve para observações?", [
            "<small>",
            "<mark>",
            "<big>",
          ]),
          cards("Qual é a cor comum do <mark>?", ["Amarela", "Azul", "Verde"]),
          cards("Destacar a palavra buscada no resultado. Qual tag?", [
            "<mark>",
            "<sub>",
            "<ins>",
          ]),
          cards('"Promoção válida até sábado", em letra miúda. Qual tag?', [
            "<small>",
            "<strong>",
            "<h1>",
          ]),
          list("Como mudar a cor do <mark>?", [
            "Com CSS",
            "Com o atributo cor",
            "Não dá",
          ]),
          cards(
            "O que fica com fundo amarelo?\n<p>Leia o <mark>item 3</mark></p>",
            ["item 3", "Leia o", "Nada"],
          ),
          list("O <small> deve ser usado para diminuir o texto todo?", [
            "Não, para isso use CSS",
            "Sim, é o objetivo",
            "Sim, em títulos",
          ]),
          cards("Qual tag não existe mais no HTML5?", [
            "<big>",
            "<small>",
            "<mark>",
          ]),
          cards("Onde o <small> aparece muito?", [
            "No rodapé",
            "No título da aba",
            "No menu",
          ]),
        ],
      },
      {
        title: "del, ins, sub e sup",
        summary: [
          "<del>: texto excluído, riscado. <ins>: texto inserido, sublinhado.",
          "<sub>: abaixo da linha, H₂O. <sup>: acima da linha, m².",
          "<del> e <ins> mostram mudanças no texto.",
        ],
        questions: [
          cards("Qual tag mostra texto excluído?", ["<del>", "<ins>", "<sub>"]),
          cards("Qual tag mostra texto inserido?", ["<ins>", "<del>", "<sup>"]),
          cards("Qual tag põe o número abaixo da linha?", [
            "<sub>",
            "<sup>",
            "<small>",
          ]),
          cards("Qual tag põe o número acima da linha?", [
            "<sup>",
            "<sub>",
            "<ins>",
          ]),
          cards("Como escrever H₂O?", [
            "H<sub>2</sub>O",
            "H<sup>2</sup>O",
            "H<del>2</del>O",
          ]),
          cards("Como escrever m²?", [
            "m<sup>2</sup>",
            "m<sub>2</sub>",
            "m<ins>2</ins>",
          ]),
          list('"A prova mudou de segunda para terça." Como mostrar?', [
            "<del>segunda</del> <ins>terça</ins>",
            "<ins>segunda</ins> <del>terça</del>",
            "<sub>segunda</sub> <sup>terça</sup>",
          ]),
          cards("Como o <ins> aparece?", ["Sublinhado", "Riscado", "Menor"]),
          cards("Como o <del> aparece?", ["Riscado", "Sublinhado", "Marcado"]),
          cards("Nota de rodapé com número pequeno no alto. Qual tag?", [
            "<sup>",
            "<sub>",
            "<mark>",
          ]),
        ],
      },
    ],
  },
  {
    title: "Unidade 8 · Tabelas no HTML5",
    description: "Aulas 29 a 32",
    goal: "Estruturar tabelas com cabeçalho, corpo e rodapé e torná-las acessíveis.",
    lessons: [
      {
        title: "thead, tbody e tfoot",
        summary: [
          "<thead>: linhas de título. <tbody>: os dados. <tfoot>: totais e observações.",
          "Dentro de cada parte continuam as linhas <tr>.",
          "Ajuda no CSS, na impressão e na leitura.",
        ],
        questions: [
          cards("Onde ficam os títulos das colunas?", [
            "<thead>",
            "<tbody>",
            "<tfoot>",
          ]),
          cards("Onde ficam os dados?", ["<tbody>", "<thead>", "<head>"]),
          cards("Onde fica a linha do total?", [
            "<tfoot>",
            "<thead>",
            "<footer>",
          ]),
          cards("O que vai dentro do <thead>?", [
            "<tr> com <th>",
            "<h1> com <p>",
            "<li> com <a>",
          ]),
          list("Qual é a diferença entre <head> e <thead>?", [
            "<thead> é da tabela",
            "São iguais",
            "<head> é da tabela",
          ]),
          cards('Em qual parte vai "Ana, 8,5"?', [
            "<tbody>",
            "<tfoot>",
            "<thead>",
          ]),
          cards(
            "Onde está o valor R$ 30?\n<tfoot>\n  <tr><td>Total</td>\n      <td>R$ 30</td></tr>\n</tfoot>",
            ["No rodapé", "No cabeçalho", "No corpo"],
          ),
          list("Precisa de <tr> dentro do <tbody>?", [
            "Sim",
            "Não",
            "Só na primeira linha",
          ]),
          cards("Quer pintar só o cabeçalho. O que facilita?", [
            "Usar <thead>",
            "Usar 3 tabelas",
            "Usar <br>",
          ]),
          list("Qual é a ordem comum?", [
            "thead, tbody, tfoot",
            "tfoot, thead, tbody",
            "tbody, tfoot, thead",
          ]),
        ],
      },
      {
        title: "colgroup e col",
        summary: [
          "<colgroup> fica no começo da tabela e agrupa colunas para o estilo.",
          '<col span="2"> vale para 2 colunas.',
          "Serve para cor de fundo, largura e borda.",
        ],
        questions: [
          list("Para que serve o <colgroup>?", [
            "Dar estilo a colunas inteiras",
            "Juntar duas células em uma",
            "Criar o título da tabela",
          ]),
          list("Onde o <colgroup> fica?", [
            "No começo da <table>",
            "No fim do <body>",
            "Dentro do <td>",
          ]),
          cards('Para quantas colunas vale <col span="3">?', ["3", "1", "6"]),
          list("O <colgroup> mescla células?", [
            "Não, isso é o colspan",
            "Sim, na horizontal",
            "Sim, na vertical",
          ]),
          cards("Pintar toda a 2ª coluna. O que facilita?", [
            "<col>",
            "<tr>",
            "<hr>",
          ]),
          cards(
            'Quantas colunas estão descritas?\n<colgroup>\n  <col>\n  <col span="2">\n</colgroup>',
            ["3", "2", "1"],
          ),
          list("O que pode ser definido na <col>?", [
            "Largura e cor de fundo",
            "Texto de cada célula",
            "Número de linhas",
          ]),
          cards(
            'Qual coluna fica amarela?\n<colgroup>\n  <col>\n  <col style="background: yellow">\n</colgroup>',
            ["A 2ª", "A 1ª", "Todas"],
          ),
          cards("A tag <col> tem fechamento?", ["Não", "Sim", "Só com span"]),
          cards("Pintar uma linha inteira. Qual tag recebe o estilo?", [
            "<tr>",
            "<col>",
            "<colgroup>",
          ]),
        ],
      },
      {
        title: "Tabelas acessíveis",
        summary: [
          "<caption>: título da tabela, logo depois de <table>.",
          'scope="col" ou scope="row" no <th>: diz se o título vale para a coluna ou para a linha.',
          "Assim, o leitor de tela liga o dado ao título.",
        ],
        questions: [
          cards("Qual tag dá um título à tabela?", [
            "<caption>",
            "<title>",
            "<legend>",
          ]),
          list("Onde o <caption> fica?", [
            "Logo depois de <table>",
            "Depois de </table>",
            "Dentro do primeiro <td>",
          ]),
          cards("Título de coluna: qual atributo no <th>?", [
            'scope="col"',
            'scope="row"',
            'span="col"',
          ]),
          cards("Título de linha: qual atributo no <th>?", [
            'scope="row"',
            'scope="col"',
            "rowspan",
          ]),
          list("Quem mais ganha com o scope?", [
            "Quem usa leitor de tela",
            "Quem usa tela grande",
            "Quem imprime",
          ]),
          list("O que o leitor de tela consegue dizer com scope?", [
            '"Nota: 9", e não só "9"',
            "A cor da célula",
            "O tamanho da letra",
          ]),
          cards('"Notas do 1º bimestre" é título da tabela. Qual tag?', [
            "<caption>",
            "<th>",
            "<h6>",
          ]),
          list("Só a cor vermelha indica nota baixa. O que melhorar?", [
            "Pôr também um texto ou símbolo",
            "Usar vermelho mais forte",
            "Tirar a nota",
          ]),
          list('Qual <th> está certo para "Ana", no início da linha?', [
            '<th scope="row">Ana</th>',
            '<th scope="col">Ana</th>',
            '<th colspan="row">Ana</th>',
          ]),
          list("Tabela muito larga no celular. O que ajuda?", [
            "Permitir rolagem lateral",
            "Diminuir a letra ao mínimo",
            "Apagar os títulos das colunas",
          ]),
        ],
      },
    ],
  },
  {
    title: "Unidade 9 · Áudio, vídeo e formulários melhores",
    description: "Aulas 33 a 36",
    goal: "Inserir mídia, legendas e rótulos e melhorar os formulários.",
    lessons: [
      {
        title: "A tag video",
        summary: [
          '<video src="aula.mp4" controls></video>. controls mostra os botões.',
          "autoplay só costuma funcionar com muted. loop repete. poster é a capa.",
          "<source> oferece mais de um formato, com src e type.",
        ],
        questions: [
          cards("Qual atributo mostra os botões de play e volume?", [
            "controls",
            "autoplay",
            "poster",
          ]),
          cards("Qual atributo mostra uma imagem antes do vídeo?", [
            "poster",
            "loop",
            "src",
          ]),
          cards("Qual atributo repete o vídeo?", ["loop", "muted", "controls"]),
          cards("Qual atributo tira o som?", ["muted", "mute", "silent"]),
          cards("O autoplay não funciona. O que costuma faltar?", [
            "muted",
            "poster",
            "width",
          ]),
          list("Para que serve o <source>?", [
            "Oferecer outro formato",
            "Mostrar a legenda",
            "Mudar a cor",
          ]),
          cards("Qual type é de um vídeo MP4?", [
            "video/mp4",
            "mp4/video",
            "audio/mpeg",
          ]),
          cards("O vídeo aparece, mas não há como dar play. O que falta?", [
            "controls",
            "loop",
            "height",
          ]),
          cards(
            'Complete a tag.\n<video controls>\n  <______ src="a.mp4"\n    type="video/mp4">\n</video>',
            ["source", "img", "link"],
          ),
          list("Vídeo que começa sozinho com som é bom?", [
            "Não, incomoda o visitante",
            "Sim, chama a atenção",
            "Sim, é obrigatório",
          ]),
        ],
      },
      {
        title: "A tag audio",
        summary: [
          '<audio src="som.mp3" controls></audio>.',
          "Aceita autoplay, loop, muted e preload, como o vídeo.",
          'preload="none" não baixa nada até o play.',
        ],
        questions: [
          cards("Qual tag toca um som?", ["<audio>", "<sound>", "<mp3>"]),
          cards("Sem controls, o que aparece?", [
            "Nada na tela",
            "Só o volume",
            "Uma imagem",
          ]),
          cards("Qual type é de um MP3?", [
            "audio/mpeg",
            "video/mp4",
            "image/mp3",
          ]),
          cards("Qual atributo economiza dados no celular?", [
            'preload="none"',
            "autoplay",
            "loop",
          ]),
          cards("Qual formato é de áudio?", ["MP3", "PNG", "MP4 de vídeo"]),
          cards("O áudio deve tocar sem parar. Qual atributo?", [
            "loop",
            "muted",
            "preload",
          ]),
          list("O <audio> tem o atributo poster?", [
            "Não, isso é do vídeo",
            "Sim, mostra a capa do disco",
            "Sim, mas só com MP3",
          ]),
          list("O que ajuda quem não ouve o podcast?", [
            "O texto da conversa",
            "Um volume mais alto",
            "Um formato melhor",
          ]),
          list("Qual código está certo?", [
            '<audio src="a.mp3" controls>',
            '<audio href="a.mp3" play>',
            '<img src="a.mp3" controls>',
          ]),
          list("O texto entre <audio> e </audio> aparece quando?", [
            "Se o navegador não suporta",
            "Sempre, embaixo do player",
            "Quando o som termina",
          ]),
        ],
      },
      {
        title: "figure, figcaption e svg",
        summary: [
          "<figure> junta a imagem e a legenda. <figcaption> é a legenda.",
          "SVG é desenho feito com código: não perde qualidade ao aumentar.",
          "Dentro do <svg>: <circle>, <rect>, <line>.",
        ],
        questions: [
          cards("Qual tag agrupa imagem e legenda?", [
            "<figure>",
            "<figcaption>",
            "<caption>",
          ]),
          cards("Qual tag é a legenda da imagem?", [
            "<figcaption>",
            "<caption>",
            "<legend>",
          ]),
          list("Onde fica o <figcaption>?", [
            "Dentro do <figure>",
            "Dentro do <img>",
            "Dentro do <head>",
          ]),
          list("O <figcaption> substitui o alt?", [
            "Não, cada um tem um papel",
            "Sim, os dois são iguais",
            "Sim, quando há legenda",
          ]),
          cards("Qual formato não perde qualidade ao aumentar?", [
            "SVG",
            "JPG",
            "PNG",
          ]),
          cards("Para qual imagem o SVG é ideal?", [
            "Logotipo",
            "Foto da turma",
            "Vídeo",
          ]),
          cards("Qual tag desenha um círculo no SVG?", [
            "<circle>",
            "<round>",
            "<ball>",
          ]),
          cards("Qual tag desenha um retângulo no SVG?", [
            "<rect>",
            "<box>",
            "<square>",
          ]),
          cards(
            'Complete o código.\n<figure>\n  <img src="a.jpg" alt="Praia">\n  <______>Fortaleza</______>\n</figure>',
            ["figcaption", "caption", "label"],
          ),
          cards("Para uma foto, qual formato é comum?", ["JPG", "SVG", "MP3"]),
        ],
      },
      {
        title: "iframe: outra página dentro da sua",
        summary: [
          '<iframe src="..."> mostra outra página: vídeo do YouTube, mapa.',
          "title descreve o conteúdo. width e height dão o tamanho.",
          "Alguns sites não permitem ser incorporados.",
        ],
        questions: [
          list("O que o <iframe> faz?", [
            "Mostra outra página dentro da sua",
            "Abre a outra página em nova aba",
            "Copia o código da outra página",
          ]),
          cards("Qual atributo indica a página?", ["src", "href", "page"]),
          list("Para colocar o mapa da escola, o que usar?", [
            "O <iframe> do Google Maps",
            "Uma <table> com as ruas",
            "Um <video> do Google Maps",
          ]),
          list("Onde conseguir o código de um vídeo do YouTube?", [
            "Em Compartilhar, Incorporar",
            "No código da sua página",
            "No título do vídeo",
          ]),
          cards("Qual atributo ajuda o leitor de tela?", [
            "title",
            "loop",
            "size",
          ]),
          list("O iframe ficou em branco. O que pode ser?", [
            "O site não permite incorporar",
            "A página tem um título",
            "O iframe tem largura definida",
          ]),
          cards("Muitos iframes na página causam o quê?", [
            "Lentidão",
            "Mais segurança",
            "Menos dados",
          ]),
          list("Qual cuidado ter?", [
            "Usar só sites confiáveis",
            "Usar só sites coloridos",
            "Usar sempre dez",
          ]),
          cards("<iframe> tem fechamento?", [
            "Sim, </iframe>",
            "Não",
            "Só com title",
          ]),
          list("Qual código está certo?", [
            '<iframe src="mapa.html"></iframe>',
            '<iframe href="mapa.html"></iframe>',
            '<frame link="mapa.html"></frame>',
          ]),
        ],
      },
      {
        title: "label, fieldset e legend",
        summary: [
          '<label for="nome"> liga o texto ao campo com id="nome". Clicar no texto ativa o campo.',
          "<fieldset> agrupa campos. <legend> dá título ao grupo.",
          "Todo campo deve ter um <label>.",
        ],
        questions: [
          cards("Qual tag é o rótulo do campo?", [
            "<label>",
            "<legend>",
            "<title>",
          ]),
          cards("O for do label deve ser igual a quê?", [
            "Ao id do campo",
            "Ao name do form",
            "Ao type do campo",
          ]),
          list("O que acontece ao clicar no label?", [
            "O campo é ativado",
            "O form é enviado",
            "O campo some",
          ]),
          cards("Qual tag agrupa campos?", [
            "<fieldset>",
            "<label>",
            "<option>",
          ]),
          cards("Qual tag dá título ao grupo?", [
            "<legend>",
            "<caption>",
            "<h1>",
          ]),
          cards(
            'Complete o código.\n<label for="idade">Idade</label>\n<input type="number" ______="idade">',
            ["id", "for", "label"],
          ),
          list("Por que o label ajuda no celular?", [
            "Aumenta a área de toque",
            "Aumenta o tamanho da letra",
            "Abre o teclado de números",
          ]),
          list('"Endereço": rua, número e bairro juntos. O que usar?', [
            "<fieldset> com <legend>",
            "<select> com <option>",
            "<table> com <caption>",
          ]),
          list(
            'O que está errado?\n<label for="mail">E-mail</label>\n<input type="email" id="email">',
            [
              "O for e o id são diferentes",
              "O label deve vir depois do campo",
              "O type deve ser text",
            ],
          ),
          cards("Só com placeholder, sem label, o que se perde?", [
            "Acessibilidade",
            "A cor",
            "O envio",
          ]),
        ],
      },
      {
        title: "Campo de e-mail",
        summary: [
          'type="email" confere se há @ e abre teclado próprio no celular.',
          "multiple aceita vários e-mails, separados por vírgula.",
          "pattern define uma regra extra.",
        ],
        questions: [
          list('O que type="email" confere?', [
            "Se parece um e-mail",
            "Se o e-mail existe",
            "Se a senha está certa",
          ]),
          cards("Qual destes o campo recusa?", [
            "ana.escola.com",
            "ana@escola.com",
            "a@b.com",
          ]),
          cards("Qual atributo aceita vários e-mails?", [
            "multiple",
            "many",
            "list",
          ]),
          cards("Como separar vários e-mails?", [
            "Com vírgula",
            "Com espaço",
            "Com barra",
          ]),
          list("O que muda no celular?", [
            "O teclado mostra o @",
            "A tela gira",
            "O campo aumenta",
          ]),
          cards("Para aceitar só um domínio da escola, o que usar?", [
            "pattern",
            "poster",
            "preload",
          ]),
          list("O navegador garante que o e-mail é real?", [
            "Não, só o formato",
            "Sim, envia um teste",
            "Sim, liga para a pessoa",
          ]),
          list("Quando a conferência acontece?", [
            "Ao enviar o formulário",
            "Ao abrir a página",
            "Ao fechar a aba",
          ]),
          list("Qual campo está certo?", [
            '<input type="email" required>',
            '<input type="mail" must>',
            "<email required>",
          ]),
          list("A conferência no navegador basta para a segurança?", [
            "Não, o servidor também confere",
            "Sim, o navegador bloqueia tudo",
            "Sim, desde que tenha required",
          ]),
        ],
      },
    ],
  },
  {
    title: "Unidade 10 · Novos campos do HTML5",
    description: "Aulas 37 a 40",
    goal: "Escolher o tipo de campo certo e validar os dados sem JavaScript.",
    lessons: [
      {
        title: "number e range",
        summary: [
          "number: número com setas. range: barra deslizante.",
          "min e max: limites. step: de quanto em quanto.",
          "range não mostra o valor sozinho.",
        ],
        questions: [
          cards("Qual campo aceita só números?", [
            'type="number"',
            'type="text"',
            'type="tel"',
          ]),
          cards("Qual campo é uma barra deslizante?", [
            'type="range"',
            'type="number"',
            'type="slider"',
          ]),
          cards("Qual atributo define o menor valor?", [
            "min",
            "minlength",
            "step",
          ]),
          cards("Qual atributo define o maior valor?", [
            "max",
            "maxlength",
            "size",
          ]),
          cards("Qual atributo define o intervalo?", ["step", "jump", "range"]),
          cards(
            'Quais valores são aceitos?\n<input type="number"\n  min="0" max="10" step="5">',
            ["0, 5 e 10", "0 a 10, todos", "5 e 15"],
          ),
          cards("Nota de 0 a 10, com meio ponto. Qual step?", [
            'step="0.5"',
            'step="5"',
            'step="10"',
          ]),
          cards("Para escolher o volume, qual campo?", ["range", "tel", "url"]),
          cards("Para a idade exata, qual campo?", [
            "number",
            "range",
            "color",
          ]),
          list("CPF deve ser number?", [
            "Não, é um código, não uma quantidade",
            "Sim, porque só tem algarismos",
            "Sim, com min e max definidos",
          ]),
        ],
      },
      {
        title: "tel, search e url",
        summary: [
          "tel: abre o teclado de números no celular. Não confere o formato.",
          "search: campo de busca. url: exige endereço completo, com https://.",
          "pattern ajuda a exigir um formato.",
        ],
        questions: [
          cards("Qual campo é para telefone?", [
            'type="tel"',
            'type="number"',
            'type="fone"',
          ]),
          list("O que o tel muda no celular?", [
            "Abre o teclado numérico",
            "Faz a ligação",
            "Mostra os contatos",
          ]),
          cards("O tel confere o formato sozinho?", [
            "Não, use pattern",
            "Sim, com DDD",
            "Sim, liga antes",
          ]),
          cards("Qual campo é para busca?", [
            'type="search"',
            'type="find"',
            'type="url"',
          ]),
          cards("Qual campo é para endereço de site?", [
            'type="url"',
            'type="site"',
            'type="href"',
          ]),
          list("Qual valor o campo url aceita?", [
            "https://escola.com",
            "escola",
            "www escola com",
          ]),
          cards("O que o search pode mostrar ao digitar?", [
            "Um X para limpar",
            "O mapa",
            "A senha",
          ]),
          cards("[0-9]{8} em um pattern pede o quê?", [
            "8 números",
            "De 0 a 8",
            "9 letras",
          ]),
          list("[A-Z]{3} em um pattern pede o quê?", [
            "3 letras maiúsculas",
            "3 números",
            "Letras de A a C",
          ]),
          list("Por que não usar number para telefone?", [
            "Zeros e sinais importam",
            "É muito longo",
            "O navegador proíbe",
          ]),
        ],
      },
      {
        title: "Datas e horas",
        summary: [
          "date: dia. time: hora. month: mês e ano. week: semana. datetime-local: data e hora.",
          "O valor enviado do date é AAAA-MM-DD.",
          "month e week não funcionam em todos os navegadores.",
        ],
        questions: [
          cards("Qual campo escolhe o dia?", [
            'type="date"',
            'type="time"',
            'type="day"',
          ]),
          cards("Qual campo escolhe a hora?", [
            'type="time"',
            'type="date"',
            'type="hour"',
          ]),
          cards("Qual campo escolhe mês e ano?", [
            'type="month"',
            'type="week"',
            'type="year"',
          ]),
          cards("Qual campo escolhe a semana?", [
            'type="week"',
            'type="month"',
            'type="date"',
          ]),
          cards("Qual campo junta data e hora?", [
            "datetime-local",
            "date-time",
            "timedate",
          ]),
          cards("Como 25 de março de 2027 é enviado?", [
            "2027-03-25",
            "25/03/2027",
            "03-25-2027",
          ]),
          cards("Data de nascimento: qual campo?", ["date", "week", "text"]),
          cards("Validade do cartão, mês e ano: qual campo?", [
            "month",
            "time",
            "date",
          ]),
          cards("Como impedir datas antes de hoje?", [
            "Usando min",
            "Usando step",
            "Usando loop",
          ]),
          list("Por que testar em mais de um navegador?", [
            "Alguns campos variam",
            "Cada um lê outra linguagem",
            "O HTML5 só abre em um",
          ]),
        ],
      },
      {
        title: "color e file",
        summary: [
          "color: abre um seletor e envia em hexadecimal, como #ff0000.",
          "file: escolhe arquivos. accept limita os tipos. multiple aceita vários.",
          'Formulário com arquivo precisa de enctype="multipart/form-data" e method="post".',
        ],
        questions: [
          cards("Qual campo escolhe uma cor?", [
            'type="color"',
            'type="paint"',
            'type="rgb"',
          ]),
          cards("Em que formato a cor é enviada?", [
            "#rrggbb",
            "Nome em inglês",
            "Número de 1 a 10",
          ]),
          cards("Qual cor é #ff0000?", ["Vermelho", "Azul", "Verde"]),
          cards("Qual campo envia um arquivo?", [
            'type="file"',
            'type="upload"',
            'type="doc"',
          ]),
          cards("Como aceitar só imagens?", [
            'accept="image/*"',
            'type="image"',
            'only="jpg"',
          ]),
          cards("Como aceitar vários arquivos?", [
            "multiple",
            "accept",
            "many",
          ]),
          list("O que o form precisa para enviar arquivos?", [
            'enctype="multipart/form-data"',
            'enctype="text/plain"',
            'accept="multipart/file"',
          ]),
          cards("Qual método usar com arquivos?", ["post", "get", "file"]),
          list("O accept garante que o arquivo é seguro?", [
            "Não, o servidor deve conferir",
            "Sim, ele bloqueia os vírus",
            "Sim, ele abre e confere",
          ]),
          list("Enviar currículo em PDF. Qual campo?", [
            'type="file" accept=".pdf"',
            'type="pdf" accept="file"',
            'type="text" value=".pdf"',
          ]),
        ],
      },
      {
        title: "Validar sem JavaScript",
        summary: [
          "required, min, max, minlength, maxlength, pattern e o próprio type validam.",
          "O navegador mostra a mensagem e não envia.",
          "Peça só os dados necessários.",
        ],
        questions: [
          list("O campo nome está vazio e tem required. O que ocorre?", [
            "O envio é bloqueado",
            "O formulário vai sem ele",
            "O nome é preenchido só",
          ]),
          cards(
            'Qual senha é aceita?\n<input type="password"\n  minlength="8">',
            ["abc12345", "1234567", "abc"],
          ),
          cards(
            'Qual quantidade é aceita?\n<input type="number"\n  min="1" max="5">',
            ["5", "0", "6"],
          ),
          cards('Qual código passa?\n<input pattern="[0-9]{4}">', [
            "2027",
            "207",
            "20a7",
          ]),
          cards("Qual atributo combina com pattern para explicar a regra?", [
            "title",
            "loop",
            "href",
          ]),
          cards("Qual atributo desliga a validação do form?", [
            "novalidate",
            "required",
            "disabled",
          ]),
          list("O que faz disabled em um campo?", [
            "Desativa e não envia",
            "Obriga a preencher",
            "Esconde a letra",
          ]),
          list("O que faz readonly em um campo?", [
            "Só leitura, mas envia",
            "Não mostra nem envia",
            "Obriga a preencher",
          ]),
          list("Cadastro para sorteio pede CPF, RG e renda. O que melhorar?", [
            "Pedir só o necessário",
            "Pedir mais dados",
            "Tirar os labels",
          ]),
          list('Erro na mensagem: "Campo inválido". O que é melhor?', [
            "Digite 8 números, sem traço",
            "Erro 42: valor não aceito",
            "Tente de novo mais tarde",
          ]),
        ],
      },
    ],
  },
  {
    title: "Unidade 11 · Introdução ao CSS",
    description: "Aulas 41 a 44",
    goal: "Ligar o CSS à página, escrever regras e aplicar cores e imagens de fundo.",
    lessons: [
      {
        title: "O que é CSS",
        summary: [
          "CSS significa Folhas de Estilo em Cascata. Cuida da aparência.",
          "Um arquivo CSS pode servir para o site inteiro.",
          "Cascata: quando há conflito, vale a regra mais específica e, no empate, a última.",
        ],
        questions: [
          list("O que significa CSS?", [
            "Folhas de Estilo em Cascata",
            "Código Simples de Sites",
            "Cores e Sons do Site",
          ]),
          list("O que o CSS faz?", [
            "Cuida da aparência",
            "Guarda os dados",
            "Cria os textos",
          ]),
          list("Qual destes é tarefa do CSS?", [
            "Mudar a cor do título",
            "Criar um link",
            "Somar dois números",
          ]),
          list("Qual é a vantagem de separar HTML e CSS?", [
            "Mudar o visual em um só lugar",
            "Não precisar de navegador",
            "Escrever tudo duas vezes",
          ]),
          cards("Duas regras iguais em força. Qual vale?", [
            "A última",
            "A primeira",
            "Nenhuma",
          ]),
          cards("Qual é a extensão do arquivo de CSS?", [
            ".css",
            ".html",
            ".style",
          ]),
          cards(
            "Qual cor o parágrafo terá?\np { color: red; }\np { color: blue; }",
            ["Azul", "Vermelha", "Roxa"],
          ),
          list("Um arquivo CSS pode servir para 10 páginas?", [
            "Sim",
            "Não, só para uma",
            "Só se forem iguais",
          ]),
          list("CSS3 trouxe o quê?", [
            "Cantos redondos e animações",
            "Links e listas numeradas",
            "As tags <video> e <audio>",
          ]),
          list("Sem CSS, a página abre?", [
            "Sim, com visual simples",
            "Não, aparece um erro",
            "Não, fica toda em branco",
          ]),
        ],
      },
      {
        title: "Inline, interno e externo",
        summary: [
          'Inline: na tag, com style="...". Interno: em <style>, no <head>.',
          'Externo: arquivo .css ligado com <link rel="stylesheet" href="estilo.css">.',
          "Prefira o externo.",
        ],
        questions: [
          list("Como é o CSS inline?", [
            'Com style="" na tag',
            "Em um arquivo .css",
            "Dentro de <script>",
          ]),
          list("Onde fica o CSS interno?", [
            "Em <style>, no <head>",
            "Em style, na tag",
            "No <footer>",
          ]),
          cards("Qual tag liga o CSS externo?", ["<link>", "<style>", "<a>"]),
          cards("Qual método serve para o site todo?", [
            "Externo",
            "Inline",
            "Interno",
          ]),
          cards('Qual é o método?\n<p style="color: red">Oi</p>', [
            "Inline",
            "Interno",
            "Externo",
          ]),
          cards(
            "Qual é o método?\n<head>\n  <style>\n    p { color: red; }\n  </style>\n</head>",
            ["Interno", "Inline", "Externo"],
          ),
          cards(
            'Complete a ligação.\n<link rel="stylesheet"\n  ______="estilo.css">',
            ["href", "src", "file"],
          ),
          list("Onde vai a tag <link>?", [
            "No <head>",
            "No <footer>",
            "Depois do </html>",
          ]),
          list("O CSS externo não funciona. O que conferir?", [
            "O nome e o caminho do arquivo",
            "O título que aparece na aba",
            "A velocidade da internet",
          ]),
          list("Por que evitar o inline?", [
            "Repete código em cada tag",
            "Não aceita cores",
            "Só funciona no Chrome",
          ]),
        ],
      },
      {
        title: "Seletor, propriedade e valor",
        summary: [
          "seletor { propriedade: valor; }",
          "Exemplo: h1 { color: blue; } pinta todos os h1.",
          "Vários seletores: h1, h2 { }. Comentário: /* texto */.",
        ],
        questions: [
          cards("Em h1 { color: blue; }, qual é o seletor?", [
            "h1",
            "color",
            "blue",
          ]),
          cards("Em h1 { color: blue; }, qual é a propriedade?", [
            "color",
            "h1",
            "blue",
          ]),
          cards("Em h1 { color: blue; }, qual é o valor?", [
            "blue",
            "color",
            "h1",
          ]),
          cards("O que separa propriedade e valor?", [
            "Dois-pontos",
            "Ponto e vírgula",
            "Igual",
          ]),
          cards("O que termina cada declaração?", [
            "Ponto e vírgula",
            "Dois-pontos",
            "Vírgula",
          ]),
          cards("Como comentar em CSS?", [
            "/* texto */",
            "<!-- texto -->",
            "-- texto",
          ]),
          list("Como pintar h1 e h2 juntos?", [
            "h1, h2 { color: red; }",
            "h1 h2 { color: red; }",
            "h1 + h2 = red",
          ]),
          list("O que p b { } seleciona?", [
            "<b> dentro de <p>",
            "<p> dentro de <b>",
            "<p> e <b>, separados",
          ]),
          list("O que está errado?\np {\n  color = red;\n}", [
            "É dois-pontos, não igual",
            "Falta o ponto antes do p",
            "red deve ficar entre aspas",
          ]),
          list("Qual regra está certa?", [
            "p { color: green; }",
            "p ( color: green )",
            "p { green: color; }",
          ]),
        ],
      },
      {
        title: "Cores e background-color",
        summary: [
          "background-color: cor de fundo. color: cor do texto.",
          "Cores: nome (red), hexadecimal (#ff0000), rgb(255, 0, 0).",
          "Garanta contraste entre fundo e texto.",
        ],
        questions: [
          cards("Qual propriedade muda a cor do fundo?", [
            "background-color",
            "color",
            "fill-color",
          ]),
          cards("Qual propriedade muda a cor do texto?", [
            "color",
            "text-color",
            "background",
          ]),
          cards("Qual é o preto em hexadecimal?", [
            "#000000",
            "#ffffff",
            "#111abc",
          ]),
          cards("Qual é o branco em hexadecimal?", [
            "#ffffff",
            "#000000",
            "#f0f0f0",
          ]),
          cards("Qual cor é rgb(0, 0, 255)?", ["Azul", "Vermelho", "Verde"]),
          cards("Qual cor é rgb(0, 255, 0)?", ["Verde", "Azul", "Amarelo"]),
          cards("O que o 4º valor de rgba(0, 0, 0, 0.5) muda?", [
            "A transparência",
            "O brilho da tela",
            "O tamanho",
          ]),
          list("Qual combinação é melhor para ler?", [
            "Preto no branco",
            "Cinza-claro no branco",
            "Amarelo no branco",
          ]),
          list("Como deixar a página toda cinza?", [
            "body { background-color: gray; }",
            "page { background-color: gray; }",
            "body { color: gray; }",
          ]),
          list(
            "O que muda aqui?\np {\n  background-color: yellow;\n  color: black;\n}",
            [
              "Fundo amarelo e letra preta",
              "Fundo preto e letra amarela",
              "Só a borda",
            ],
          ),
        ],
      },
      {
        title: "Imagem de fundo e repetição",
        summary: [
          'background-image: url("fundo.jpg");',
          "A imagem se repete por padrão. background-repeat: no-repeat evita.",
          "repeat-x repete na horizontal. repeat-y, na vertical.",
        ],
        questions: [
          cards("Qual propriedade põe imagem no fundo?", [
            "background-image",
            "image-src",
            "background-photo",
          ]),
          cards("Como indicar o arquivo?", [
            'url("fundo.jpg")',
            'src="fundo.jpg"',
            "file(fundo.jpg)",
          ]),
          cards("O que a imagem de fundo faz por padrão?", [
            "Se repete",
            "Aparece uma vez",
            "Gira",
          ]),
          cards("Como impedir a repetição?", [
            "no-repeat",
            "repeat-none",
            "stop",
          ]),
          list("O que repeat-x faz?", [
            "Repete na horizontal",
            "Repete na vertical",
            "Repete 10 vezes",
          ]),
          list("O que repeat-y faz?", [
            "Repete na vertical",
            "Repete na horizontal",
            "Não repete",
          ]),
          cards(
            'Complete a regra.\nbody {\n  background-image: ______("a.png");\n}',
            ["url", "src", "img"],
          ),
          cards("Foto importante da notícia. Qual usar?", [
            "<img> no HTML",
            "background-image",
            "Nenhum",
          ]),
          list("O texto sumiu sobre a foto de fundo. O que fazer?", [
            "Melhorar o contraste",
            "Repetir mais a foto",
            "Diminuir o texto",
          ]),
          list("O CSS está em css/ e a foto em img/. Qual caminho?", [
            'url("../img/a.jpg")',
            'url("img/a.jpg")',
            'url("css/a.jpg")',
          ]),
        ],
      },
    ],
  },
  {
    title: "Unidade 12 · Fundo e formatação de texto",
    description: "Aulas 45 a 48",
    goal: "Controlar o fundo da página e o visual dos textos.",
    lessons: [
      {
        title: "Posição, fixação e tamanho do fundo",
        summary: [
          "background-position: onde a imagem fica, como center ou top right.",
          "background-attachment: fixed deixa o fundo parado ao rolar. scroll acompanha.",
          "background-size: cover cobre toda a área. contain mostra a imagem inteira.",
        ],
        questions: [
          list("Qual propriedade define o lugar da imagem?", [
            "background-position",
            "background-place",
            "background-size",
          ]),
          cards("Qual valor centraliza?", ["center", "middle", "half"]),
          cards("Qual valor deixa o fundo parado ao rolar?", [
            "fixed",
            "scroll",
            "static",
          ]),
          list("Qual propriedade usa fixed e scroll?", [
            "background-attachment",
            "background-repeat",
            "background-position",
          ]),
          cards("Qual valor cobre toda a área?", [
            "cover",
            "contain",
            "center",
          ]),
          cards("Qual valor mostra a imagem inteira?", [
            "contain",
            "cover",
            "repeat",
          ]),
          list("O que top right indica?", [
            "No alto, à direita",
            "Embaixo, à esquerda",
            "No centro",
          ]),
          list("Com cover, o que pode acontecer?", [
            "Cortar partes da imagem",
            "Sobrar espaço vazio",
            "Repetir a imagem",
          ]),
          list(
            "Onde a imagem fica?\ndiv {\n  background-position: bottom left;\n}",
            ["Embaixo, à esquerda", "No alto, à esquerda", "No centro"],
          ),
          cards(
            "Complete para o fundo ficar parado.\nbody {\n  background-attachment: ______;\n}",
            ["fixed", "scroll", "center"],
          ),
        ],
      },
      {
        title: "background abreviado",
        summary: [
          "Uma linha junta tudo: background: cor imagem repetição posição;",
          'Exemplo: background: #eee url("a.png") no-repeat center;',
          "O que não for escrito volta ao padrão.",
        ],
        questions: [
          list("Para que serve a forma abreviada?", [
            "Escrever tudo em uma linha",
            "Abreviar o nome da cor",
            "Apagar o fundo",
          ]),
          cards("Qual propriedade é a forma abreviada?", [
            "background",
            "bg",
            "background-all",
          ]),
          cards(
            "Qual é a cor de fundo?\ndiv {\n  background: pink no-repeat;\n}",
            ["pink", "no-repeat", "Nenhuma"],
          ),
          list(
            'A imagem se repete aqui?\ndiv {\n  background: url("a.png") center;\n}',
            ["Sim, é o padrão", "Não, está no centro", "Só na vertical"],
          ),
          cards(
            'A imagem se repete aqui?\ndiv {\n  background: url("a.png") no-repeat;\n}',
            ["Não", "Sim", "Só na horizontal"],
          ),
          list("Só quer uma cor. O que é válido?", [
            "background: blue;",
            "background = blue;",
            "background: cor blue;",
          ]),
          list(
            'Qual é a cor final?\ndiv {\n  background-color: red;\n  background: url("a.png");\n}',
            [
              "Transparente, voltou ao padrão",
              "Vermelha, a primeira regra vale",
              "Preta, a cor padrão do fundo",
            ],
          ),
          list("Onde colocar o tamanho na abreviada?", [
            "Depois da posição, com barra",
            "Antes da cor, com vírgula",
            "No começo, entre aspas",
          ]),
          list("Pode misturar abreviada e completa?", [
            "Sim, com atenção à ordem",
            "Não, o CSS não aceita",
            "Sim, a ordem não importa",
          ]),
          list("Qual está correta?", [
            'background: #fff url("a.png") no-repeat;',
            "background: #fff, a.png, no-repeat;",
            "background(#fff, a.png);",
          ]),
        ],
      },
      {
        title: "Família e tamanho da fonte",
        summary: [
          "font-family: Arial, sans-serif; tenta a primeira e, se faltar, usa a próxima.",
          "Genéricas: serif, sans-serif, monospace.",
          "font-size: px é fixo. rem acompanha o tamanho padrão do navegador, em geral 16px.",
        ],
        questions: [
          cards("Qual propriedade define a fonte?", [
            "font-family",
            "font-name",
            "text-font",
          ]),
          cards("Qual propriedade define o tamanho?", [
            "font-size",
            "text-size",
            "font-height",
          ]),
          list("Por que listar mais de uma fonte?", [
            "Se faltar uma, usa a outra",
            "Para misturar as letras",
            "Para carregar mais rápido",
          ]),
          cards("Qual é uma família genérica?", [
            "sans-serif",
            "Arial",
            "Calibri",
          ]),
          cards("Qual família tem letras com a mesma largura?", [
            "monospace",
            "serif",
            "cursive",
          ]),
          cards("1rem costuma valer quantos pixels?", ["16", "10", "100"]),
          cards("2rem costuma valer quantos pixels?", ["32", "2", "20"]),
          cards("Nome de fonte com espaço precisa de quê?", [
            "Aspas",
            "Hífen",
            "Cor",
          ]),
          cards("O texto está pequeno no celular. O que ajustar?", [
            "font-size",
            "font-family",
            "background",
          ]),
          cards(
            "Qual fonte aparece se o PC não tem Roboto?\np {\n  font-family: Roboto, Arial,\n    sans-serif;\n}",
            ["Arial", "Roboto", "Nenhuma"],
          ),
        ],
      },
      {
        title: "Estilo e peso da fonte",
        summary: [
          "font-style: normal, italic. font-weight: normal, bold ou de 100 a 900.",
          "400 é normal e 700 é negrito.",
          "line-height muda o espaço entre linhas.",
        ],
        questions: [
          cards("Qual propriedade deixa em itálico?", [
            "font-style",
            "font-weight",
            "font-size",
          ]),
          cards("Qual propriedade deixa em negrito?", [
            "font-weight",
            "font-style",
            "font-bold",
          ]),
          cards("Qual número equivale ao negrito?", ["700", "400", "100"]),
          cards("Qual número equivale ao normal?", ["400", "700", "900"]),
          list("Como tirar o negrito do h1?", [
            "font-weight: normal;",
            "font-weight: none;",
            "font-style: normal;",
          ]),
          list("Como tirar o itálico do <em>?", [
            "font-style: normal;",
            "font-style: bold;",
            "font-weight: 400;",
          ]),
          cards("Qual propriedade muda o espaço entre linhas?", [
            "line-height",
            "line-space",
            "font-space",
          ]),
          list(
            "Como fica o texto?\np {\n  font-style: italic;\n  font-weight: bold;\n}",
            ["Itálico e negrito", "Só em itálico", "Só em negrito"],
          ),
          cards("Qual é mais grosso?", ["800", "300", "500"]),
          list("Qual regra está errada?", [
            "font-weight: italic;",
            "font-weight: bold;",
            "font-style: italic;",
          ]),
        ],
      },
      {
        title: "Alinhar, decorar e transformar textos",
        summary: [
          "text-align: left, center, right, justify.",
          "text-decoration: underline, line-through, none.",
          "text-transform: uppercase (MAIÚSCULAS), lowercase, capitalize (Cada Palavra).",
        ],
        questions: [
          cards("Qual propriedade centraliza o texto?", [
            "text-align",
            "text-center",
            "align",
          ]),
          cards("Qual valor alinha nos dois lados?", [
            "justify",
            "both",
            "center",
          ]),
          list("Como tirar o sublinhado do link?", [
            "text-decoration: none;",
            "text-underline: no;",
            "text-align: none;",
          ]),
          cards("Qual valor risca o texto?", [
            "line-through",
            "underline",
            "overline",
          ]),
          cards("Qual valor deixa tudo em maiúsculas?", [
            "uppercase",
            "capitalize",
            "bigcase",
          ]),
          cards("Qual valor põe maiúscula em cada palavra?", [
            "capitalize",
            "uppercase",
            "lowercase",
          ]),
          cards('Como aparece "ceará"?\np { text-transform: uppercase; }', [
            "CEARÁ",
            "Ceará",
            "ceará",
          ]),
          cards(
            'Como aparece "ana maria"?\np { text-transform: capitalize; }',
            ["Ana Maria", "ANA MARIA", "Ana maria"],
          ),
          list("Como sublinhar com CSS?", [
            "text-decoration: underline;",
            "text-style: underline;",
            "font-line: under;",
          ]),
          list("O text-transform muda o texto no HTML?", [
            "Não, só a aparência",
            "Sim, reescreve o arquivo",
            "Sim, ao salvar a página",
          ]),
        ],
      },
    ],
  },
  {
    title: "Unidade 13 · Pseudo-classes e efeitos em links",
    description: "Aulas 49 a 52",
    goal: "Mudar o visual conforme o estado do link ou do elemento.",
    lessons: [
      {
        title: "O que é pseudo-classe",
        summary: [
          "Pseudo-classe é um estado do elemento, escrito com dois-pontos: a:hover.",
          "Exemplos: :hover, :focus, :first-child, :checked.",
          "Não há espaço entre o seletor e os dois-pontos.",
        ],
        questions: [
          list("O que é uma pseudo-classe?", [
            "Um estado do elemento",
            "Uma tag nova",
            "Um tipo de fonte",
          ]),
          cards("Qual sinal vem antes dela?", [":", "#", "."]),
          cards("Qual escrita está certa?", ["a:hover", "a hover", "a#hover"]),
          cards("Qual estado indica o mouse em cima?", [
            ":hover",
            ":active",
            ":visited",
          ]),
          cards("Qual indica o campo selecionado para digitar?", [
            ":focus",
            ":hover",
            ":link",
          ]),
          cards("Qual seleciona o primeiro filho?", [
            ":first-child",
            ":one",
            ":top",
          ]),
          cards("Qual seleciona a caixa marcada?", [
            ":checked",
            ":visited",
            ":focus",
          ]),
          cards("O que li:last-child seleciona?", [
            "O último item",
            "Todos os itens",
            "O primeiro item",
          ]),
          list("Pseudo-classe serve só para links?", [
            "Não, para vários elementos",
            "Sim, só funciona em <a>",
            "Sim, e só com o mouse",
          ]),
          list("Para que serve li:nth-child(2)?", [
            "O segundo item",
            "Dois itens",
            "Os itens com id 2",
          ]),
        ],
      },
      {
        title: ":link e :visited",
        summary: [
          ":link é o link ainda não visitado. :visited é o já visitado.",
          "Por padrão: azul e roxo.",
          "Por privacidade, :visited só permite mudar cores.",
        ],
        questions: [
          cards("Qual estado é o link não visitado?", [
            ":link",
            ":visited",
            ":active",
          ]),
          cards("Qual estado é o link já visitado?", [
            ":visited",
            ":link",
            ":hover",
          ]),
          cards("Qual é a cor padrão do link não visitado?", [
            "Azul",
            "Roxo",
            "Preto",
          ]),
          cards("Qual é a cor padrão do link visitado?", [
            "Roxo",
            "Azul",
            "Verde",
          ]),
          list("Por que mostrar os visitados de outra cor?", [
            "Ajuda a saber onde já foi",
            "Deixa o site rápido",
            "Bloqueia o link",
          ]),
          list("Em :visited, o que dá para mudar?", [
            "A cor",
            "O tamanho da letra",
            "A imagem de fundo",
          ]),
          cards(
            "Qual cor terá o link já visitado?\na:link { color: green; }\na:visited { color: gray; }",
            ["Cinza", "Verde", "Roxo"],
          ),
          list("Por que :visited é limitado?", [
            "Para proteger a privacidade",
            "Porque é antigo",
            "Para economizar energia",
          ]),
          cards(
            "Complete para o link novo ficar verde.\na:______ { color: green; }",
            ["link", "new", "first"],
          ),
          list('Como um link volta a ser "não visitado"?', [
            "Limpando o histórico",
            "Atualizando a página",
            "Aumentando o zoom",
          ]),
        ],
      },
      {
        title: ":hover e :active",
        summary: [
          ":hover: mouse em cima. :active: no momento do clique.",
          "Ordem recomendada: link, visited, hover, active.",
          "No toque do celular não há hover de verdade: não esconda nada importante nele.",
        ],
        questions: [
          list("Quando o :hover acontece?", [
            "Com o mouse em cima",
            "Depois de visitar",
            "Ao abrir a página",
          ]),
          list("Quando o :active acontece?", [
            "Durante o clique",
            "Um dia depois",
            "Com o mouse longe",
          ]),
          list("Qual é a ordem recomendada?", [
            "link, visited, hover, active",
            "active, hover, visited, link",
            "hover, link, active, visited",
          ]),
          list("Por que a ordem importa?", [
            "A última regra vence",
            "O navegador lê ao contrário",
            "A cor acaba",
          ]),
          cards("O botão deve escurecer com o mouse em cima. O que usar?", [
            "button:hover",
            "button:link",
            "button:visited",
          ]),
          list("O menu só aparece no hover. Qual é o problema?", [
            "No celular não há mouse",
            "O hover não aceita menus",
            "O link vira :visited",
          ]),
          list(
            "O que acontece com o mouse em cima?\na:hover {\n  text-decoration: underline;\n}",
            [
              "O link fica sublinhado",
              "O link perde o sublinhado",
              "O link abre sozinho",
            ],
          ),
          cards(
            "Qual cor no momento do clique?\na:hover { color: red; }\na:active { color: black; }",
            ["Preta", "Vermelha", "Azul"],
          ),
          cards("O :hover funciona em <div>?", ["Sim", "Não", "Só com href"]),
          cards(
            "Complete para o efeito do mouse.\nbutton:______ {\n  background-color: navy;\n}",
            ["hover", "mouse", "over"],
          ),
        ],
      },
      {
        title: "Efeitos suaves e foco",
        summary: [
          "transition: background-color 0.3s; faz a mudança ser gradual.",
          "cursor: pointer mostra a mãozinha.",
          "Nunca tire o contorno do :focus sem pôr outro destaque: quem usa teclado precisa dele.",
        ],
        questions: [
          cards("Qual propriedade deixa a mudança suave?", [
            "transition",
            "smooth",
            "slow",
          ]),
          list("0.3s é quanto tempo?", [
            "Menos de 1 segundo",
            "Exatamente 3 segundos",
            "Quase meio minuto",
          ]),
          list("Onde colocar o transition?", [
            "No estado normal do elemento",
            "Só dentro do :visited",
            "Na tag <link> do HTML",
          ]),
          cards("Qual propriedade mostra a mãozinha?", [
            "cursor: pointer;",
            "mouse: hand;",
            "hover: hand;",
          ]),
          list("Quem navega com Tab depende de quê?", [
            "Do destaque de :focus",
            "Do efeito de :hover",
            "Da cor de :visited",
          ]),
          list("Tirou o contorno do foco. O que fazer?", [
            "Pôr outro destaque visível",
            "Deixar sem nenhum destaque",
            "Pôr o destaque só no :hover",
          ]),
          list("Como transformar o link em botão?", [
            "Com fundo, padding e borda",
            "Com a tag <input> dentro",
            'Com href="button"',
          ]),
          cards(
            "O que muda devagar?\na {\n  color: blue;\n  transition: color 1s;\n}",
            ["A cor", "O tamanho", "O texto"],
          ),
          list("Efeito de 5 segundos no menu é bom?", [
            "Não, atrasa o usuário",
            "Sim, quanto mais lento melhor",
            "Sim, é o tempo padrão",
          ]),
          cards("Complete o efeito.\nbutton {\n  ______: all 0.2s;\n}", [
            "transition",
            "animation-go",
            "hover",
          ]),
        ],
      },
    ],
  },
  {
    title: "Unidade 14 · Classe, id, tamanho e bordas",
    description: "Aulas 53 a 56",
    goal: "Escolher elementos com precisão e definir medidas e bordas.",
    lessons: [
      {
        title: "Classes",
        summary: [
          'class="aviso" no HTML. .aviso { } no CSS, com ponto.',
          "A mesma classe serve para vários elementos.",
          'Um elemento pode ter várias classes: class="card azul".',
        ],
        questions: [
          cards("Qual sinal indica classe no CSS?", [".", "#", ":"]),
          cards("Qual atributo cria a classe no HTML?", [
            "class",
            "id",
            "style",
          ]),
          cards("Quantos elementos podem ter a mesma classe?", [
            "Vários",
            "Só um",
            "Só dois",
          ]),
          list("Como dar duas classes?", [
            'class="card azul"',
            'class="card" class="azul"',
            'class="card, azul"',
          ]),
          cards('Qual seletor pega <p class="nota">?', [
            ".nota",
            "#nota",
            "nota",
          ]),
          list("O que p.nota seleciona?", [
            "<p> com a classe nota",
            "Todo <p> da página",
            "A tag <nota> no <p>",
          ]),
          cards("Qual nome de classe é melhor?", [
            "botao-comprar",
            "vermelho2",
            "x1",
          ]),
          list("Nome de classe pode ter espaço?", [
            "Não, seriam duas classes",
            "Sim, vira um nome só",
            "Sim, se tiver hífen",
          ]),
          cards(
            'Qual texto fica vermelho?\n<p class="a">Um</p>\n<p>Dois</p>\n<style> .a { color: red; } </style>',
            ["Um", "Dois", "Os dois"],
          ),
          cards("Três cartões com o mesmo visual. O que usar?", [
            "Uma classe",
            "Três ids iguais",
            "Três arquivos",
          ]),
        ],
      },
      {
        title: "id",
        summary: [
          'id="topo" no HTML. #topo { } no CSS, com cerquilha.',
          "É único na página.",
          "Serve também para âncoras, labels e JavaScript.",
        ],
        questions: [
          cards("Qual sinal indica id no CSS?", ["#", ".", "*"]),
          cards("Quantos elementos podem ter o mesmo id?", [
            "Um",
            "Dois",
            "Vários",
          ]),
          cards('Qual seletor pega <div id="menu">?', [
            "#menu",
            ".menu",
            "menu",
          ]),
          cards("Para 5 botões iguais, o que usar?", [
            "Classe",
            "id",
            "Título",
          ]),
          list("Além do CSS, para que serve o id?", [
            "Âncora, label e JavaScript",
            "Repetir o estilo em vários",
            "Enviar o formulário",
          ]),
          cards("Quem é mais forte no CSS?", ["id", "Classe", "Tag"]),
          cards(
            'Qual é a cor final?\n<p id="x" class="y">Oi</p>\n<style>\n  #x { color: red; }\n  .y { color: blue; }\n</style>',
            ["Vermelha", "Azul", "Preta"],
          ),
          cards(
            'Qual é a cor final?\n<p class="y">Oi</p>\n<style>\n  .y { color: blue; }\n  p { color: red; }\n</style>',
            ["Azul", "Vermelha", "Preta"],
          ),
          cards("O id pode começar com número?", [
            "Melhor não",
            "Sim, é o certo",
            "Só com o 1",
          ]),
          cards(
            'Complete o CSS para <h1 id="titulo">.\n______ { color: navy; }',
            ["#titulo", ".titulo", "titulo"],
          ),
        ],
      },
      {
        title: "Agrupar com div e span",
        summary: [
          '<div class="card"> recebe o estilo de um bloco. <span class="preco"> recebe o de um trecho.',
          ".card p { } muda só os parágrafos dentro do card.",
          "Prefira tags semânticas quando houver.",
        ],
        questions: [
          cards("Um cartão com foto e texto. Qual tag agrupa?", [
            "<div>",
            "<span>",
            "<br>",
          ]),
          cards("Só o preço em verde na frase. Qual tag?", [
            "<span>",
            "<div>",
            "<hr>",
          ]),
          list("O que .card p seleciona?", [
            "<p> dentro de .card",
            ".card dentro de <p>",
            "Todos os <p>",
          ]),
          list("O que .card > p seleciona?", [
            "<p> filho direto de .card",
            "Qualquer <p> da página",
            ".card depois de <p>",
          ]),
          cards(
            'Qual texto fica azul?\n<div class="c"><p>A</p></div>\n<p>B</p>\n<style> .c p { color: blue; } </style>',
            ["A", "B", "A e B"],
          ),
          cards(
            "Qual palavra fica verde?\n<p>Só <span>R$ 5</span> hoje</p>\n<style> span { color: green; } </style>",
            ["R$ 5", "Só", "hoje"],
          ),
          cards("Para o menu, qual é melhor que <div>?", [
            "<nav>",
            "<span>",
            "<b>",
          ]),
          list("Muitas <div> uma dentro da outra causam o quê?", [
            "Código difícil de ler",
            "Site mais seguro",
            "Erro no navegador",
          ]),
          list("Quer centralizar o texto do cartão. Onde pôr?", [
            ".card { text-align: center; }",
            ".card { align-text: middle; }",
            ".card { text: center; }",
          ]),
          list("O * no CSS seleciona o quê?", [
            "Todos os elementos",
            "Só os importantes",
            "Os que têm id",
          ]),
        ],
      },
      {
        title: "Largura e altura",
        summary: [
          "width: largura. height: altura. Em px, % e outras.",
          "max-width limita o crescimento: ótimo para celular.",
          "Largura não funciona em elementos inline, como <span>.",
        ],
        questions: [
          cards("Qual propriedade define a largura?", [
            "width",
            "height",
            "size",
          ]),
          cards("Qual propriedade define a altura?", [
            "height",
            "width",
            "top",
          ]),
          cards("width: 50% em uma área de 800px dá quanto?", [
            "400px",
            "50px",
            "850px",
          ]),
          cards("width: 25% em uma área de 400px dá quanto?", [
            "100px",
            "25px",
            "425px",
          ]),
          cards("Imagem passa da tela no celular. O que usar?", [
            "max-width: 100%;",
            "width: 2000px;",
            "height: 0;",
          ]),
          cards("O width não muda o <span>. Por quê?", [
            "Ele é inline",
            "Ele não tem cor",
            "Ele é bloco",
          ]),
          cards("Como manter a proporção da imagem?", [
            "height: auto;",
            "height: 100px;",
            "height: none;",
          ]),
          list("O que max-width: 600px faz?", [
            "Não deixa passar de 600px",
            "Fixa sempre em 600px",
            "Começa em 600px",
          ]),
          cards(
            "Tela com 1000px. Qual é a largura?\ndiv {\n  width: 100%;\n  max-width: 700px;\n}",
            ["700px", "1000px", "100px"],
          ),
          list("Texto maior que a altura fixa. O que acontece?", [
            "Vaza para fora",
            "A letra diminui",
            "O texto some sempre",
          ]),
        ],
      },
      {
        title: "Bordas",
        summary: [
          "border: 2px solid black; junta espessura, tipo e cor.",
          "Tipos: solid, dashed (tracejada), dotted (pontilhada), double.",
          "border-radius arredonda os cantos.",
        ],
        questions: [
          cards("Qual propriedade cria a borda?", [
            "border",
            "outline-box",
            "frame",
          ]),
          cards("Em border: 2px solid black, o que é 2px?", [
            "A espessura",
            "A cor",
            "O tipo",
          ]),
          cards("Em border: 2px solid black, o que é solid?", [
            "O tipo",
            "A espessura",
            "A cor",
          ]),
          cards("Qual tipo é tracejado?", ["dashed", "dotted", "solid"]),
          cards("Qual tipo é pontilhado?", ["dotted", "dashed", "double"]),
          cards("Qual propriedade arredonda os cantos?", [
            "border-radius",
            "border-round",
            "corner",
          ]),
          list("Como fazer um círculo a partir de um quadrado?", [
            "border-radius: 50%;",
            "border: circle;",
            "border-width: 50%;",
          ]),
          list("Como pôr borda só embaixo?", [
            "border-bottom: 1px solid red;",
            "border: bottom 1px solid red;",
            "bottom-border: 1px solid red;",
          ]),
          list("A borda não aparece. O que falta?\np { border: 2px red; }", [
            "O tipo, como solid",
            "A largura da borda",
            "A cor da borda",
          ]),
          cards("Como tirar a borda?", [
            "border: none;",
            "border: off;",
            "border: delete;",
          ]),
        ],
      },
    ],
  },
  {
    title: "Unidade 15 · Box model e posicionamento",
    description: "Aulas 57 a 60",
    goal: "Controlar os espaços e o lugar de cada elemento na tela.",
    lessons: [
      {
        title: "O modelo de caixa",
        summary: [
          "Todo elemento é uma caixa: conteúdo, padding, border e margin, de dentro para fora.",
          "Por padrão, width vale só para o conteúdo.",
          "box-sizing: border-box faz o width incluir padding e borda.",
        ],
        questions: [
          list("Qual é a ordem de dentro para fora?", [
            "conteúdo, padding, border, margin",
            "margin, border, padding, conteúdo",
            "conteúdo, margin, padding, border",
          ]),
          cards("O que fica entre o conteúdo e a borda?", [
            "padding",
            "margin",
            "width",
          ]),
          cards("O que fica fora da borda?", ["margin", "padding", "height"]),
          cards("Por padrão, o width inclui o padding?", [
            "Não",
            "Sim",
            "Só em <div>",
          ]),
          cards("Qual valor faz o width incluir tudo, menos a margem?", [
            "border-box",
            "content-box",
            "full-box",
          ]),
          cards(
            "Qual é a largura da caixa, com borda?\ndiv {\n  width: 200px;\n  padding: 10px;\n  border: 5px solid black;\n}",
            ["230px", "215px", "200px"],
          ),
          cards(
            "Qual é a largura da caixa, com borda?\ndiv {\n  width: 100px;\n  padding: 20px;\n}",
            ["140px", "120px", "100px"],
          ),
          cards(
            "Qual é a largura da caixa, com borda?\ndiv {\n  box-sizing: border-box;\n  width: 200px;\n  padding: 30px;\n}",
            ["200px", "260px", "140px"],
          ),
          list("Onde ver a caixa de um elemento?", [
            "Nas ferramentas do desenvolvedor",
            "Na barra de endereço",
            "No histórico do navegador",
          ]),
          list("O fundo colorido cobre qual parte?", [
            "Conteúdo e padding",
            "Só a margem",
            "Margem e borda",
          ]),
        ],
      },
      {
        title: "margin e padding",
        summary: [
          "margin: espaço de fora. padding: espaço de dentro.",
          "1 valor: todos os lados. 2: vertical e horizontal. 4: cima, direita, baixo, esquerda.",
          "margin: 0 auto; centraliza um bloco com largura definida.",
        ],
        questions: [
          cards("O texto está colado na borda. O que aumentar?", [
            "padding",
            "margin",
            "width",
          ]),
          cards("Dois cartões estão colados. O que aumentar?", [
            "margin",
            "padding",
            "color",
          ]),
          cards("Em margin: 10px 20px, qual é a margem de cima?", [
            "10px",
            "20px",
            "30px",
          ]),
          cards("Em margin: 10px 20px, qual é a margem da esquerda?", [
            "20px",
            "10px",
            "0",
          ]),
          cards("Em padding: 1px 2px 3px 4px, qual é o de baixo?", [
            "3px",
            "2px",
            "4px",
          ]),
          cards("Em padding: 1px 2px 3px 4px, qual é o da direita?", [
            "2px",
            "4px",
            "1px",
          ]),
          list("Como centralizar um bloco de 600px?", [
            "margin: 0 auto;",
            "padding: center;",
            "text-align: block;",
          ]),
          cards("Qual propriedade muda só a margem de cima?", [
            "margin-top",
            "top-margin",
            "margin-up",
          ]),
          cards(
            "Dois parágrafos: um com margem de baixo 20px e outro de cima 30px. Qual é o espaço?",
            ["30px", "50px", "20px"],
          ),
          cards("A margem pode ser negativa?", ["Sim", "Não", "Só em <body>"]),
        ],
      },
      {
        title: "float: elementos flutuantes",
        summary: [
          "float: left ou right encosta o elemento e o texto passa ao lado.",
          "clear: both desce para baixo dos flutuantes.",
          "Hoje, para layout, prefira flexbox.",
        ],
        questions: [
          list("Para que o float combina bem?", [
            "Texto ao redor de uma foto",
            "Colunas do site inteiro",
            "Menu fixo no topo",
          ]),
          cards("Como pôr a foto à direita, com texto ao lado?", [
            "float: right;",
            "align: right;",
            "position: right;",
          ]),
          cards("Qual propriedade desce para baixo dos flutuantes?", [
            "clear",
            "clean",
            "stop",
          ]),
          cards("Qual valor vale para os dois lados?", ["both", "all", "two"]),
          cards("O rodapé subiu para o lado da foto. O que usar?", [
            "clear: both;",
            "float: both;",
            "margin: up;",
          ]),
          list("O pai de elementos flutuantes ficou sem altura. Por quê?", [
            "Flutuantes saem do fluxo normal",
            "O float define altura zero nos filhos",
            "O pai precisa ter um id",
          ]),
          cards("Para menu e colunas, o que é mais atual?", [
            "Flexbox",
            "float",
            "<table>",
          ]),
          cards("float: center existe?", ["Não", "Sim", "Só em imagens"]),
          list("Onde fica a foto?\nimg { float: left; }", [
            "À esquerda, com texto ao lado",
            "À direita, com texto ao lado",
            "À esquerda, com texto embaixo",
          ]),
          cards("O que float: none faz?", [
            "Não flutua",
            "Esconde",
            "Flutua no meio",
          ]),
        ],
      },
      {
        title: "static, relative e absolute",
        summary: [
          "static: padrão. relative: desloca a partir do próprio lugar.",
          "absolute: sai do fluxo e se posiciona pelo ancestral posicionado mais próximo.",
          "Usam top, right, bottom e left.",
        ],
        questions: [
          cards("Qual é o valor padrão de position?", [
            "static",
            "relative",
            "absolute",
          ]),
          cards("Qual desloca a partir do próprio lugar?", [
            "relative",
            "static",
            "fixed",
          ]),
          cards("Qual sai do fluxo da página?", [
            "absolute",
            "relative",
            "static",
          ]),
          list("O absolute usa qual referência?", [
            "O ancestral posicionado",
            "O elemento anterior",
            "O próprio lugar",
          ]),
          list("O pai deve ter o quê para ser referência?", [
            "position: relative;",
            "position: static;",
            "color: relative;",
          ]),
          cards("O top funciona em static?", ["Não", "Sim", "Só em <p>"]),
          list(
            "Para onde vai a caixa?\ndiv {\n  position: relative;\n  left: 20px;\n}",
            ["20px para a direita", "20px para a esquerda", "20px para baixo"],
          ),
          list('Etiqueta "Novo" no canto da foto. O que usar?', [
            "Pai relative e etiqueta absolute",
            "Pai static e etiqueta static",
            "Pai fixed e etiqueta float",
          ]),
          list("Sem ancestral posicionado, o absolute usa o quê?", [
            "A página",
            "O <span> anterior",
            "Nada, dá erro",
          ]),
          cards("O espaço original do relative fica guardado?", [
            "Sim",
            "Não",
            "Só com float",
          ]),
        ],
      },
      {
        title: "fixed, sticky e z-index",
        summary: [
          "fixed: parado na tela ao rolar. sticky: rola e gruda ao chegar no ponto.",
          "z-index: quem fica na frente. Maior vale mais.",
          "z-index só age em elementos posicionados ou em itens flex.",
        ],
        questions: [
          list("Botão do WhatsApp sempre visível. O que usar?", [
            "position: fixed;",
            "position: static;",
            "float: left;",
          ]),
          list("Menu que gruda no topo ao rolar. O que usar?", [
            "position: sticky;",
            "position: relative;",
            "clear: both;",
          ]),
          list("O que o sticky precisa para grudar?", [
            "Um valor como top: 0",
            "Uma borda sólida",
            "Um z-index maior",
          ]),
          cards("Qual propriedade define a ordem das camadas?", [
            "z-index",
            "layer",
            "order-z",
          ]),
          cards("Quem fica na frente?", [
            "z-index: 10",
            "z-index: 2",
            "z-index: -1",
          ]),
          list("O z-index não funciona. O que costuma faltar?", [
            "position diferente de static",
            "Um valor com px no final",
            "Uma largura definida",
          ]),
          cards("Um z-index negativo faz o quê?", [
            "Vai para trás",
            "Some para sempre",
            "Fica na frente",
          ]),
          list("O menu fixo cobre o título. O que ajustar?", [
            "Espaço no topo do conteúdo",
            "A cor de fundo do menu",
            "O z-index do título",
          ]),
          cards(
            "Qual caixa aparece na frente?\n.a { position: absolute; z-index: 1; }\n.b { position: absolute; z-index: 5; }",
            ["b", "a", "Nenhuma"],
          ),
          list(
            "Onde o botão fica?\nbutton {\n  position: fixed;\n  bottom: 10px; right: 10px;\n}",
            [
              "No canto de baixo, à direita",
              "No canto de cima, à direita",
              "No centro da tela",
            ],
          ),
        ],
      },
    ],
  },
  {
    title: "Unidade 16 · Display, Flexbox e animações",
    description: "Aulas 61 a 64",
    goal: "Montar layouts flexíveis e criar movimentos com CSS.",
    lessons: [
      {
        title: "display: block, inline e none",
        summary: [
          "block: ocupa a linha toda, como <div>. inline: só o conteúdo, como <span>.",
          "inline-block: fica na linha e aceita largura e altura.",
          "none: o elemento some e não ocupa espaço.",
        ],
        questions: [
          cards("Qual display ocupa a linha toda?", [
            "block",
            "inline",
            "none",
          ]),
          cards("Qual display é o do <span>?", ["inline", "block", "flex"]),
          cards("Qual display é o do <p>?", ["block", "inline", "none"]),
          cards("Qual fica na linha e aceita width?", [
            "inline-block",
            "inline",
            "block",
          ]),
          cards("Qual faz o elemento sumir?", ["none", "hidden", "zero"]),
          list("visibility: hidden é diferente de none como?", [
            "Esconde, mas guarda o espaço",
            "Esconde e tira o espaço",
            "Apaga o elemento do HTML",
          ]),
          cards("Links em uma linha com width e height. O que usar?", [
            "inline-block",
            "inline",
            "none",
          ]),
          cards(
            "Quantas linhas aparecem?\n<b>A</b> <b>B</b>\n<style> b { display: block; } </style>",
            ["2", "1", "0"],
          ),
          cards("O elemento com display: none ainda está no HTML?", [
            "Sim",
            "Não",
            "Só no Chrome",
          ]),
          list("Item de menu <li> lado a lado, do jeito atual. O que usar?", [
            "display: flex no <ul>",
            "<br> entre os itens",
            "display: none no <li>",
          ]),
        ],
      },
      {
        title: "Flexbox: container e itens",
        summary: [
          "display: flex vai no pai (container). Os filhos viram itens.",
          "Por padrão, os itens ficam em linha, lado a lado.",
          "gap cria espaço entre os itens.",
        ],
        questions: [
          cards("Onde vai display: flex?", [
            "No elemento pai",
            "Em cada filho",
            "No <head>",
          ]),
          list("Como ficam os filhos por padrão?", [
            "Lado a lado",
            "Um embaixo do outro",
            "Escondidos",
          ]),
          cards("Qual propriedade cria espaço entre itens?", [
            "gap",
            "space",
            "gutter",
          ]),
          list("O que são itens flex?", [
            "Os filhos diretos do container",
            "Todos os elementos da página",
            "Só os filhos com classe",
          ]),
          list("O neto do container vira item flex?", [
            "Não, só o filho direto",
            "Sim, todos os de dentro",
            "Sim, mas só o primeiro",
          ]),
          cards(
            'Quantos itens flex há?\n<div class="flex">\n  <p>A</p>\n  <p>B</p>\n  <p>C <b>D</b></p>\n</div>',
            ["3", "4", "1"],
          ),
          list("Para que o flexbox serve?", [
            "Organizar itens em linha ou coluna",
            "Criar animações com etapas",
            "Mudar a cor dos itens",
          ]),
          list("flex: 1 em todos os itens faz o quê?", [
            "Dividem o espaço igualmente",
            "Ficam com 1px de largura",
            "Aparece só um item",
          ]),
          cards("Complete o container.\n.menu { ______: flex; }", [
            "display",
            "position",
            "float",
          ]),
          list("Três cartões lado a lado. Qual código?", [
            ".cards { display: flex; }",
            ".card { display: flex; }",
            ".cards { float: flex; }",
          ]),
        ],
      },
      {
        title: "flex-direction e flex-wrap",
        summary: [
          "flex-direction: row (linha), column (coluna), row-reverse, column-reverse.",
          "flex-wrap: wrap deixa quebrar para outra linha.",
          "Eixo principal (main) segue a direção. Eixo cruzado (cross) é o outro.",
        ],
        questions: [
          cards("Qual valor é o padrão da direção?", ["row", "column", "wrap"]),
          cards("Qual valor empilha os itens?", ["column", "row", "nowrap"]),
          cards("Qual propriedade deixa quebrar a linha?", [
            "flex-wrap",
            "flex-break",
            "flex-line",
          ]),
          cards("Qual é o padrão do flex-wrap?", ["nowrap", "wrap", "column"]),
          cards("No row, o eixo principal é qual?", [
            "Horizontal",
            "Vertical",
            "Diagonal",
          ]),
          cards("No column, o eixo principal é qual?", [
            "Vertical",
            "Horizontal",
            "Nenhum",
          ]),
          list("10 cartões espremidos no celular. O que usar?", [
            "flex-wrap: wrap;",
            "flex-wrap: nowrap;",
            "display: none;",
          ]),
          cards(
            "Em que ordem aparecem A, B e C?\n.x {\n  display: flex;\n  flex-direction: row-reverse;\n}",
            ["C, B, A", "A, B, C", "B, A, C"],
          ),
          list(
            "Como os itens ficam?\n.x {\n  display: flex;\n  flex-direction: column;\n}",
            [
              "Um embaixo do outro",
              "Lado a lado, em linha",
              "Um na frente do outro",
            ],
          ),
          cards("Menu lateral, com itens empilhados. Qual direção?", [
            "column",
            "row",
            "wrap",
          ]),
        ],
      },
      {
        title: "justify-content",
        summary: [
          "Alinha no eixo principal.",
          "flex-start, center, flex-end, space-between, space-around, space-evenly.",
          "space-between: primeiro e último nas pontas.",
        ],
        questions: [
          cards("justify-content age em qual eixo?", [
            "Principal",
            "Cruzado",
            "Nos dois",
          ]),
          cards("Qual valor centraliza?", ["center", "middle", "flex-start"]),
          cards("Qual valor põe tudo no fim?", [
            "flex-end",
            "last",
            "flex-start",
          ]),
          cards("Qual valor deixa itens nas pontas?", [
            "space-between",
            "space-around",
            "center",
          ]),
          cards("Qual valor deixa espaços todos iguais, até nas bordas?", [
            "space-evenly",
            "space-between",
            "flex-end",
          ]),
          cards("Logo à esquerda e menu à direita. Qual valor?", [
            "space-between",
            "center",
            "flex-end",
          ]),
          cards("Com row, center centraliza em qual sentido?", [
            "Horizontal",
            "Vertical",
            "Nos dois",
          ]),
          cards(
            "Com column e altura livre, center centraliza em qual sentido?",
            ["Vertical", "Horizontal", "Nenhum"],
          ),
          list("O justify-content não faz nada. O que pode faltar?", [
            "display: flex no pai",
            "display: block no filho",
            "float: left no pai",
          ]),
          cards(
            "Complete para centralizar na horizontal.\n.x {\n  display: flex;\n  ______: center;\n}",
            ["justify-content", "align-content", "text-justify"],
          ),
        ],
      },
      {
        title: "align-items, align-self e order",
        summary: [
          "align-items: alinha no eixo cruzado. stretch (padrão), center, flex-start, flex-end.",
          "align-self: muda só um item. order: muda a ordem visual.",
          "align-content: espaço entre linhas quando há wrap.",
        ],
        questions: [
          cards("align-items age em qual eixo?", [
            "Cruzado",
            "Principal",
            "Nenhum",
          ]),
          cards("Qual é o valor padrão de align-items?", [
            "stretch",
            "center",
            "flex-end",
          ]),
          list("Centralizar nos dois sentidos. O que usar?", [
            "justify-content e align-items",
            "text-align e float",
            "align-self e order",
          ]),
          cards("Qual propriedade muda só um item?", [
            "align-self",
            "align-items",
            "align-all",
          ]),
          cards("Qual propriedade muda a ordem visual?", [
            "order",
            "z-index",
            "sort",
          ]),
          cards("Qual é o valor padrão de order?", ["0", "1", "10"]),
          cards("Qual propriedade cuida do espaço entre as linhas?", [
            "align-content",
            "align-self",
            "order",
          ]),
          cards("O item com order: -1 vai para onde?", [
            "Para o começo",
            "Para o fim",
            "Some",
          ]),
          cards("Com order, o leitor de tela lê em qual ordem?", [
            "A do HTML",
            "A do CSS",
            "A alfabética",
          ]),
          list(
            "O que este código faz com os itens?\n.x {\n  display: flex;\n  height: 300px;\n  align-items: center;\n}",
            [
              "Centraliza na vertical",
              "Centraliza na horizontal",
              "Põe em coluna",
            ],
          ),
        ],
      },
      {
        title: "Animações com @keyframes",
        summary: [
          "@keyframes nome { from { } to { } } descreve o movimento.",
          "animation-name e animation-duration ligam a animação ao elemento.",
          "Também dá para usar 0%, 50% e 100%.",
        ],
        questions: [
          cards("O que descreve as etapas da animação?", [
            "@keyframes",
            "@media",
            "@import",
          ]),
          cards("O que from representa?", ["O começo", "O fim", "A pausa"]),
          cards("O que to representa?", ["O fim", "O começo", "A repetição"]),
          cards("from equivale a qual porcentagem?", ["0%", "50%", "100%"]),
          cards("to equivale a qual porcentagem?", ["100%", "0%", "10%"]),
          cards("Qual propriedade liga o nome da animação?", [
            "animation-name",
            "animation-link",
            "keyframes",
          ]),
          list("Qual propriedade define a duração?", [
            "animation-duration",
            "animation-time",
            "animation-delay",
          ]),
          list("A animação não acontece. O que costuma faltar?", [
            "animation-duration",
            "animation-delay",
            "transition-name",
          ]),
          cards(
            "Qual é a cor na metade?\n@keyframes cor {\n  0% { color: red; }\n  50% { color: blue; }\n  100% { color: red; }\n}",
            ["Azul", "Vermelha", "Roxa"],
          ),
          list(
            "Complete a regra.\n.bola {\n  animation-name: pular;\n  ______: 2s;\n}",
            ["animation-duration", "animation-size", "transition-name"],
          ),
        ],
      },
      {
        title: "Ritmo da animação",
        summary: [
          "animation-timing-function: linear (igual), ease (padrão), ease-in (começa devagar), ease-out (termina devagar), ease-in-out.",
          "cubic-bezier() cria um ritmo próprio.",
          "animation-iteration-count: infinite repete sempre.",
        ],
        questions: [
          cards("Qual ritmo tem velocidade constante?", [
            "linear",
            "ease",
            "ease-in",
          ]),
          cards("Qual ritmo começa devagar?", [
            "ease-in",
            "ease-out",
            "linear",
          ]),
          cards("Qual ritmo termina devagar?", [
            "ease-out",
            "ease-in",
            "linear",
          ]),
          cards("Qual começa e termina devagar?", [
            "ease-in-out",
            "linear",
            "ease-in",
          ]),
          cards("Qual é o ritmo padrão?", ["ease", "linear", "ease-out"]),
          cards("Qual cria um ritmo personalizado?", [
            "cubic-bezier()",
            "calc()",
            "rgb()",
          ]),
          list("Como repetir sem parar?", [
            "animation-iteration-count: infinite;",
            "animation-duration: infinite;",
            "animation-name: loop;",
          ]),
          cards("Ícone de carregando que gira sem parar. Qual ritmo?", [
            "linear",
            "ease-in",
            "ease-out",
          ]),
          list("Tudo piscando rápido na página. Qual é o risco?", [
            "Mal-estar e distração",
            "Gastar o CSS do arquivo",
            "Mudar a cor do texto",
          ]),
          cards(
            "Quanto dura cada volta?\n.x {\n  animation: girar 3s linear infinite;\n}",
            ["3 segundos", "Infinito", "1 segundo"],
          ),
        ],
      },
    ],
  },
  {
    title: "Unidade 17 · Introdução ao JavaScript",
    description: "Aulas 65 a 68",
    goal: "Entender o papel do JavaScript e usar variáveis, tipos e operadores.",
    lessons: [
      {
        title: "JavaScript e ECMAScript",
        summary: [
          "JavaScript dá comportamento à página. Foi criado por Brendan Eich, em 1995.",
          "ECMAScript (ES) é o padrão. JavaScript é a linguagem que segue esse padrão.",
          "ES6 (2015) trouxe let, const e template string. Hoje sai uma versão por ano.",
        ],
        questions: [
          cards("Quem criou o JavaScript?", [
            "Brendan Eich",
            "Tim Berners-Lee",
            "James Gosling",
          ]),
          list("O que é ECMAScript?", [
            "O padrão da linguagem",
            "Um navegador",
            "Um editor de código",
          ]),
          cards("Qual versão trouxe let e const?", ["ES6", "ES3", "HTML5"]),
          cards("Em que ano saiu o ES6?", ["2015", "1995", "2005"]),
          list("JavaScript e Java são a mesma linguagem?", [
            "Não, são diferentes",
            "Sim, só muda o nome",
            "Sim, Java é mais curto",
          ]),
          list("O que é front-end?", [
            "A parte que roda no navegador",
            "A parte que guarda os dados",
            "A parte que liga os cabos",
          ]),
          list("Onde o JavaScript da página roda?", [
            "No navegador do usuário",
            "No servidor de DNS",
            "No roteador da casa",
          ]),
          list("Qual tarefa é do JavaScript no navegador?", [
            "Validar o campo ao digitar",
            "Definir a cor do título",
            "Criar o domínio",
          ]),
          list("JavaScript também pode rodar no servidor?", [
            "Sim, com o Node.js",
            "Não, só no navegador",
            "Sim, com o CSS externo",
          ]),
          cards("Hoje, de quanto em quanto tempo sai uma versão?", [
            "A cada ano",
            "A cada 10 anos",
            "A cada semana",
          ]),
        ],
      },
      {
        title: "Colocar o JavaScript na página",
        summary: [
          '<script> no fim do <body>, ou <script src="app.js" defer> no <head>.',
          "console.log() mostra no console (F12). alert() abre um aviso.",
          "Comentário: // uma linha, /* várias */.",
        ],
        questions: [
          cards("Qual tag traz o JavaScript?", ["<script>", "<js>", "<style>"]),
          list("Como ligar o arquivo app.js?", [
            '<script src="app.js"></script>',
            '<script href="app.js"></script>',
            '<link js="app.js">',
          ]),
          list("O que defer faz?", [
            "Espera o HTML carregar",
            "Apaga o script",
            "Acelera a internet",
          ]),
          cards("Qual comando mostra no console?", [
            "console.log()",
            "print()",
            "echo()",
          ]),
          cards("Qual comando abre um aviso na tela?", [
            "alert()",
            "console.log()",
            "msg()",
          ]),
          list("Onde ver o console?", [
            "Ferramentas do desenvolvedor, F12",
            "Configurações do Windows",
            "Histórico do navegador",
          ]),
          cards("Como comentar uma linha?", [
            "// texto",
            "<!-- texto -->",
            "# texto",
          ]),
          cards(
            'O que aparece no console?\nconsole.log("Oi");\n// console.log("Tchau");',
            ["Oi", "Oi, Tchau", "Tchau"],
          ),
          list(
            'O que aparece no console?\nconsole.log("A");\nconsole.log("B");',
            ["A, B", "B, A", "AB na mesma linha"],
          ),
          list("O script não acha o botão da página. Qual é a causa comum?", [
            "Rodou antes de o HTML carregar",
            "O botão tem um id em vez de classe",
            "O arquivo termina em .js",
          ]),
        ],
      },
      {
        title: "Variáveis: var, let e const",
        summary: [
          "let: pode mudar. const: não recebe outro valor. var: antiga, evite.",
          "Regra prática: comece com const e troque por let se precisar mudar.",
          "Nomes: sem espaço, sem começar com número. nomeAluno é diferente de nomealuno.",
        ],
        questions: [
          cards("Qual palavra cria variável que pode mudar?", [
            "let",
            "const",
            "fix",
          ]),
          cards("Qual palavra cria valor que não será trocado?", [
            "const",
            "let",
            "var",
          ]),
          cards("Qual é a forma antiga?", ["var", "let", "const"]),
          cards("Qual nome é válido?", ["notaFinal", "2nota", "nota final"]),
          cards("idade e Idade são a mesma variável?", [
            "Não",
            "Sim",
            "Só com var",
          ]),
          cards(
            "O que aparece no console?\nlet x = 5;\nx = 8;\nconsole.log(x);",
            ["8", "5", "13"],
          ),
          cards("O que acontece aqui?\nconst pi = 3.14;\npi = 3;", [
            "Dá erro",
            "pi vira 3",
            "pi vira 6.14",
          ]),
          cards(
            "O que aparece no console?\nlet a = 2;\nlet b = a;\na = 10;\nconsole.log(b);",
            ["2", "10", "12"],
          ),
          cards("O número de curtidas vai mudar. O que usar?", [
            "let",
            "const",
            "alert",
          ]),
          cards('Complete a declaração.\n______ nome = "Ana";', [
            "const",
            "text",
            "string",
          ]),
        ],
      },
      {
        title: "Tipos de dados",
        summary: [
          "string: texto, entre aspas. number: número, com ponto decimal. boolean: true ou false.",
          "undefined: sem valor ainda. null: vazio de propósito.",
          '"5" é texto. 5 é número.',
        ],
        questions: [
          cards('Qual é o tipo de "Fortaleza"?', [
            "string",
            "number",
            "boolean",
          ]),
          cards("Qual é o tipo de 3.5?", ["number", "string", "float"]),
          cards("Qual é o tipo de true?", ["boolean", "string", "number"]),
          cards('Qual é o tipo de "10"?', ["string", "number", "boolean"]),
          cards("Qual valor indica vazio de propósito?", [
            "null",
            "undefined",
            "0",
          ]),
          cards("Variável criada sem valor. O que ela guarda?", [
            "undefined",
            "null",
            '""',
          ]),
          cards("Como se escreve sete e meio?", ["7.5", "7,5", '"7.5"']),
          cards('Para "está logado?", qual tipo usar?', [
            "boolean",
            "string",
            "number",
          ]),
          cards("Para o CEP, qual tipo é melhor?", [
            "string",
            "number",
            "boolean",
          ]),
          cards("O que aparece no console?\nlet x;\nconsole.log(x);", [
            "undefined",
            "null",
            "0",
          ]),
        ],
      },
      {
        title: "typeof e tipagem dinâmica",
        summary: [
          'typeof mostra o tipo: typeof "oi" dá "string".',
          "Tipagem dinâmica: a variável pode mudar de tipo.",
          'Number("5") vira número. String(5) vira texto.',
        ],
        questions: [
          cards("Qual operador mostra o tipo?", ["typeof", "type", "istype"]),
          cards("O que aparece no console?\nconsole.log(typeof 10);", [
            "number",
            "string",
            "10",
          ]),
          cards('O que aparece no console?\nconsole.log(typeof "10");', [
            "string",
            "number",
            "10",
          ]),
          cards("O que aparece no console?\nconsole.log(typeof true);", [
            "boolean",
            "string",
            "true",
          ]),
          cards(
            'O que aparece no console?\nlet x = 5;\nx = "cinco";\nconsole.log(typeof x);',
            ["string", "number", "undefined"],
          ),
          list("O que é tipagem dinâmica?", [
            "O tipo pode mudar",
            "O tipo é escrito à mão",
            "Só existe um tipo",
          ]),
          cards('Como transformar "8" em número?', [
            'Number("8")',
            "String(8)",
            'typeof "8"',
          ]),
          cards('O que aparece no console?\nconsole.log(Number("3") + 2);', [
            "5",
            "32",
            "3",
          ]),
          cards("O que aparece no console?\nconsole.log(typeof null);", [
            "object",
            "null",
            "undefined",
          ]),
          cards('O que Number("abc") devolve?', ["NaN", "0", "abc"]),
        ],
      },
      {
        title: "Concatenação e template string",
        summary: [
          '+ junta textos: "Olá, " + nome.',
          "Template string usa crases: `Olá, ${nome}`.",
          'Cuidado: "2" + 3 dá "23".',
        ],
        questions: [
          cards("O que é concatenar?", [
            "Juntar textos",
            "Somar números",
            "Apagar letras",
          ]),
          cards('O que aparece no console?\nconsole.log("Bom " + "dia");', [
            "Bom dia",
            "Bomdia",
            "Bom + dia",
          ]),
          cards('O que aparece no console?\nconsole.log("2" + 3);', [
            "23",
            "5",
            "2+3",
          ]),
          cards('O que aparece no console?\nconsole.log(2 + 3 + "a");', [
            "5a",
            "23a",
            "2a",
          ]),
          cards(
            'O que aparece no console?\nconst n = "Ana";\nconsole.log(`Oi, ${n}!`);',
            ["Oi, Ana!", "Oi, ${n}!", "Oi, n!"],
          ),
          cards("Qual sinal envolve a template string?", [
            "Crase `",
            'Aspas "',
            "Apóstrofo '",
          ]),
          cards("Como pôr a variável dentro da template string?", [
            "${nome}",
            "{nome}",
            "%nome%",
          ]),
          cards(
            "O que aparece no console?\nconst x = 4;\nconsole.log(`Dobro: ${x * 2}`);",
            ["Dobro: 8", "Dobro: x * 2", "Dobro: 4"],
          ),
          cards(
            'O que aparece no console?\nconst n = "Leo";\nconsole.log("Oi, n");',
            ["Oi, n", "Oi, Leo", 'Oi, "Leo"'],
          ),
          cards('Qual código mostra "7 anos", com idade = 7?', [
            "`${idade} anos`",
            '"${idade} anos"',
            "`idade anos`",
          ]),
        ],
      },
      {
        title: "Operadores aritméticos",
        summary: [
          "+ - * / fazem as contas. % é o resto da divisão. ** é potência.",
          "Ordem: parênteses, potência, multiplicação e divisão, soma e subtração.",
          "x++ soma 1. x += 3 soma 3.",
        ],
        questions: [
          cards("O que aparece no console?\nconsole.log(10 % 3);", [
            "1",
            "3",
            "3.33",
          ]),
          cards("O que aparece no console?\nconsole.log(2 ** 3);", [
            "8",
            "6",
            "23",
          ]),
          cards("O que aparece no console?\nconsole.log(2 + 3 * 4);", [
            "14",
            "20",
            "24",
          ]),
          cards("O que aparece no console?\nconsole.log((2 + 3) * 4);", [
            "20",
            "14",
            "24",
          ]),
          cards("O que aparece no console?\nconsole.log(7 / 2);", [
            "3.5",
            "3",
            "1",
          ]),
          cards(
            "O que aparece no console?\nlet x = 5;\nx++;\nconsole.log(x);",
            ["6", "5", "7"],
          ),
          cards(
            "O que aparece no console?\nlet x = 10;\nx -= 4;\nconsole.log(x);",
            ["6", "4", "14"],
          ),
          cards('O que aparece no console?\nconsole.log("6" * 2);', [
            "12",
            "62",
            "66",
          ]),
          cards("Como saber se n é par?", [
            "n % 2 === 0",
            "n / 2 === 0",
            "n * 2 === 0",
          ]),
          cards("Média de a e b. Qual conta está certa?", [
            "(a + b) / 2",
            "a + b / 2",
            "a + (b / 2)",
          ]),
        ],
      },
      {
        title: "Operadores de comparação",
        summary: [
          "=== compara valor e tipo. == converte o tipo antes: evite.",
          "!== diferente. > < >= <= maior, menor e iguais.",
          "O resultado é true ou false.",
        ],
        questions: [
          cards("Qual operador compara valor e tipo?", ["===", "==", "="]),
          cards("Qual operador significa diferente?", ["!==", "<>", "=!"]),
          cards("O que = faz?", ["Guarda um valor", "Compara", "Soma"]),
          cards('O que aparece no console?\nconsole.log(5 === "5");', [
            "false",
            "true",
            "5",
          ]),
          cards('O que aparece no console?\nconsole.log(5 == "5");', [
            "true",
            "false",
            "5",
          ]),
          cards("O que aparece no console?\nconsole.log(7 >= 7);", [
            "true",
            "false",
            "7",
          ]),
          cards("O que aparece no console?\nconsole.log(3 !== 4);", [
            "true",
            "false",
            "1",
          ]),
          cards(
            "O que aparece no console?\nconst idade = 15;\nconsole.log(idade > 18);",
            ["false", "true", "15"],
          ),
          cards("Nota 6 ou mais passa. Qual condição?", [
            "nota >= 6",
            "nota > 6",
            "nota <= 6",
          ]),
          list("Por que preferir === a ==?", [
            "Evita surpresas com tipos",
            "Funciona também com CSS",
            "Converte os tipos antes",
          ]),
        ],
      },
      {
        title: "Operadores lógicos",
        summary: [
          "&& (E): as duas verdadeiras. || (OU): pelo menos uma. ! (NÃO): inverte.",
          "Tabela do &&: só true && true dá true.",
          "Tabela do ||: só false || false dá false.",
        ],
        questions: [
          cards("O que aparece no console?\nconsole.log(true && false);", [
            "false",
            "true",
            "undefined",
          ]),
          cards("O que aparece no console?\nconsole.log(true || false);", [
            "true",
            "false",
            "undefined",
          ]),
          cards("O que aparece no console?\nconsole.log(!true);", [
            "false",
            "true",
            "!true",
          ]),
          cards("O que aparece no console?\nconsole.log(5 > 3 && 2 > 4);", [
            "false",
            "true",
            "5",
          ]),
          cards("O que aparece no console?\nconsole.log(5 > 3 || 2 > 4);", [
            "true",
            "false",
            "3",
          ]),
          cards("O que aparece no console?\nconsole.log(!(4 > 1));", [
            "false",
            "true",
            "4",
          ]),
          cards("Entra quem tem ingresso e documento. Qual operador?", [
            "&&",
            "||",
            "!",
          ]),
          cards("Paga meia quem é estudante ou idoso. Qual operador?", [
            "||",
            "&&",
            "!",
          ]),
          list("Idade entre 12 e 17, inclusive. Qual condição?", [
            "idade >= 12 && idade <= 17",
            "idade >= 12 || idade <= 17",
            "12 <= idade <= 17",
          ]),
          cards(
            "O que aparece no console?\nconst sol = false;\nconsole.log(!sol && true);",
            ["true", "false", "sol"],
          ),
        ],
      },
      {
        title: "TypeScript: uma visão geral",
        summary: [
          "TypeScript é JavaScript com tipos escritos: let idade: number = 15;",
          "Avisa o erro antes de rodar. Foi criado pela Microsoft.",
          "O navegador não lê TypeScript direto: ele é convertido em JavaScript.",
        ],
        questions: [
          list("O que o TypeScript acrescenta?", [
            "Tipos escritos no código",
            "Novas tags para o HTML",
            "Cores e fontes no código",
          ]),
          cards("Quem criou o TypeScript?", ["Microsoft", "Google", "Apple"]),
          cards("Qual é a extensão do arquivo?", [".ts", ".js", ".tp"]),
          list("O navegador roda TypeScript direto?", [
            "Em geral não, ele é convertido",
            "Sim, igual ao JavaScript",
            "Sim, com a extensão .html",
          ]),
          cards("Em que ele é convertido?", ["JavaScript", "HTML", "Python"]),
          list("Como declarar um texto em TypeScript?", [
            'let nome: string = "Ana";',
            'let string nome = "Ana";',
            'string: nome = "Ana";',
          ]),
          cards(
            'O que o TypeScript aponta aqui?\nlet idade: number = 10;\nidade = "dez";',
            ["Erro de tipo", "Nada", "Idade negativa"],
          ),
          list("Qual é a vantagem principal?", [
            "Achar erros antes de rodar",
            "Deixar o site colorido",
            "Dispensar o HTML",
          ]),
          list("Quem sabe JavaScript aproveita no TypeScript?", [
            "Quase tudo",
            "Nada",
            "Só os comentários",
          ]),
          list("O que aprender primeiro?", [
            "JavaScript",
            "TypeScript",
            "Os dois ao contrário",
          ]),
        ],
      },
    ],
  },
  {
    title: "Unidade 18 · Condicionais",
    description: "Aulas 69 a 72",
    goal: "Fazer o programa decidir com if, else, switch e ternário.",
    lessons: [
      {
        title: "if: condição simples",
        summary: [
          "if (condição) { comandos } só executa se for verdadeira.",
          "Use chaves mesmo com um comando só.",
          "Cuidado: if (x = 5) guarda 5, não compara.",
        ],
        questions: [
          list("Quando o bloco do if executa?", [
            "Quando a condição é verdadeira",
            "Quando a condição é falsa",
            "Sempre, uma única vez",
          ]),
          cards("Onde vai a condição?", [
            "Entre parênteses",
            "Entre chaves",
            "Entre aspas",
          ]),
          cards("Onde vão os comandos?", [
            "Entre chaves",
            "Entre parênteses",
            "Entre crases",
          ]),
          cards(
            'O que aparece no console?\nconst n = 8;\nif (n > 5) {\n  console.log("Maior");\n}',
            ["Maior", "Nada", "8"],
          ),
          cards(
            'O que aparece no console?\nconst n = 3;\nif (n > 5) {\n  console.log("Maior");\n}\nconsole.log("Fim");',
            ["Fim", "Maior, Fim", "Maior"],
          ),
          cards(
            'O que aparece no console?\nconst idade = 18;\nif (idade >= 18) {\n  console.log("Pode votar");\n}',
            ["Pode votar", "Nada", "18"],
          ),
          cards(
            "O que aparece no console?\nlet p = 100;\nif (p > 50) {\n  p = p - 10;\n}\nconsole.log(p);",
            ["90", "100", "50"],
          ),
          list('O que está errado?\nif (x = 5) {\n  console.log("Cinco");\n}', [
            "Usa = no lugar de ===",
            "Falta um else no fim",
            "Falta ; depois do if",
          ]),
          cards(
            'Complete para mostrar só notas 10.\nif (nota ______ 10) {\n  console.log("Parabéns");\n}',
            ["===", "=", "=>"],
          ),
          cards(
            'O que aparece no console?\nconst nome = "";\nif (nome === "") {\n  console.log("Digite o nome");\n}',
            ["Digite o nome", "Nada", "nome"],
          ),
        ],
      },
      {
        title: "if e else",
        summary: [
          'else é o "senão": executa quando a condição é falsa.',
          "Só um dos dois blocos executa.",
          "else não tem condição.",
        ],
        questions: [
          list("Quando o else executa?", [
            "Quando a condição é falsa",
            "Sempre",
            "Quando é verdadeira",
          ]),
          cards("Os dois blocos podem executar juntos?", [
            "Não",
            "Sim",
            "Só no Chrome",
          ]),
          cards("O else recebe condição?", ["Não", "Sim", "Só com números"]),
          list(
            'O que aparece no console?\nconst nota = 5;\nif (nota >= 6) {\n  console.log("Passou");\n} else {\n  console.log("Recuperação");\n}',
            ["Recuperação", "Passou", "Passou, Recuperação"],
          ),
          cards(
            'O que aparece no console?\nconst n = 7;\nif (n % 2 === 0) {\n  console.log("Par");\n} else {\n  console.log("Ímpar");\n}',
            ["Ímpar", "Par", "7"],
          ),
          cards(
            'O que aparece no console?\nconst sol = true;\nif (sol) {\n  console.log("Praia");\n} else {\n  console.log("Cinema");\n}',
            ["Praia", "Cinema", "true"],
          ),
          cards(
            "O que aparece no console?\nconst a = 4, b = 9;\nif (a > b) {\n  console.log(a);\n} else {\n  console.log(b);\n}",
            ["9", "4", "13"],
          ),
          cards(
            "O que aparece no console?\nlet t = 0;\nif (t > 0) {\n  t = 1;\n} else {\n  t = 2;\n}\nconsole.log(t);",
            ["2", "1", "0"],
          ),
          cards(
            'Complete o código.\nif (logado) {\n  console.log("Olá");\n} ______ {\n  console.log("Entre");\n}',
            ["else", "if", "then"],
          ),
          cards("Desconto acima de R$ 100, senão preço normal. O que usar?", [
            "if e else",
            "Só um while",
            "Só um alert",
          ]),
        ],
      },
      {
        title: "Condição encadeada",
        summary: [
          "else if testa outra condição. A primeira verdadeira vence.",
          "Ordene do mais exigente ao menos exigente.",
          "O else final cuida do resto.",
        ],
        questions: [
          list("Para que serve o else if?", [
            "Testar outra condição",
            "Repetir a mesma condição",
            "Encerrar o programa",
          ]),
          cards("Duas condições são verdadeiras. Qual bloco executa?", [
            "O primeiro",
            "O último",
            "Os dois",
          ]),
          cards(
            'O que aparece no console?\nconst n = 7;\nif (n >= 9) {\n  console.log("A");\n} else if (n >= 7) {\n  console.log("B");\n} else {\n  console.log("C");\n}',
            ["B", "A", "C"],
          ),
          cards(
            'O que aparece no console?\nconst n = 10;\nif (n >= 5) {\n  console.log("Ok");\n} else if (n >= 9) {\n  console.log("Ótimo");\n}',
            ["Ok", "Ótimo", "Ok, Ótimo"],
          ),
          cards(
            'O que aparece no console?\nconst t = 15;\nif (t > 30) {\n  console.log("Quente");\n} else if (t > 20) {\n  console.log("Bom");\n} else {\n  console.log("Frio");\n}',
            ["Frio", "Bom", "Quente"],
          ),
          list("Qual ordem testar para notas?", [
            "9, depois 7, depois 5",
            "5, depois 7, depois 9",
            "Tanto faz",
          ]),
          cards(
            'O que aparece no console?\nconst n = 0;\nif (n > 0) {\n  console.log("Positivo");\n} else if (n < 0) {\n  console.log("Negativo");\n} else {\n  console.log("Zero");\n}',
            ["Zero", "Positivo", "Negativo"],
          ),
          cards("O else final é obrigatório?", [
            "Não",
            "Sim",
            "Só com 3 testes",
          ]),
          cards(
            'O que aparece no console?\nconst h = 14;\nif (h < 12) {\n  console.log("Bom dia");\n} else if (h < 18) {\n  console.log("Boa tarde");\n} else {\n  console.log("Boa noite");\n}',
            ["Boa tarde", "Bom dia", "Boa noite"],
          ),
          list("Usar vários if soltos em vez de else if pode causar o quê?", [
            "Mais de um bloco executar",
            "Menos código",
            "Um site mais bonito",
          ]),
        ],
      },
      {
        title: "switch",
        summary: [
          "switch compara uma variável com vários valores fixos (case).",
          "break encerra. Sem break, continua no próximo case.",
          'default é o "nenhum deles".',
        ],
        questions: [
          list("O que o switch compara?", [
            "Um valor com várias opções",
            "Duas condições com &&",
            "Dois blocos de código",
          ]),
          cards("Qual palavra marca cada opção?", ["case", "if", "option"]),
          cards("Qual palavra encerra a opção?", ["break", "stop", "end"]),
          cards("Qual palavra trata os outros casos?", [
            "default",
            "else",
            "other",
          ]),
          cards(
            'O que aparece no console?\nconst d = 2;\nswitch (d) {\n  case 1: console.log("Seg"); break;\n  case 2: console.log("Ter"); break;\n  default: console.log("Outro");\n}',
            ["Ter", "Seg", "Outro"],
          ),
          cards(
            'O que aparece no console?\nconst c = "azul";\nswitch (c) {\n  case "verde": console.log("Siga"); break;\n  default: console.log("Espere");\n}',
            ["Espere", "Siga", "azul"],
          ),
          cards(
            'O que aparece no console?\nconst n = 1;\nswitch (n) {\n  case 1: console.log("Um");\n  case 2: console.log("Dois"); break;\n  case 3: console.log("Três");\n}',
            ["Um, Dois", "Um", "Um, Dois, Três"],
          ),
          cards(
            'O que aparece no console?\nconst m = "b";\nswitch (m) {\n  case "a":\n  case "b": console.log("Letra"); break;\n  default: console.log("Nada");\n}',
            ["Letra", "Nada", "b"],
          ),
          cards(
            'O que aparece no console?\nconst x = "1";\nswitch (x) {\n  case 1: console.log("Número"); break;\n  default: console.log("Outro");\n}',
            ["Outro", "Número", "1"],
          ),
          cards("Menu com 6 opções fixas. O que fica mais claro?", [
            "switch",
            "6 alerts",
            "while",
          ]),
        ],
      },
      {
        title: "Ternário e a melhor escolha",
        summary: [
          "condição ? seVerdadeiro : seFalso",
          "Bom para escolher entre dois valores, em uma linha.",
          "Faixas de valores: if. Valores fixos: switch. Dois valores: ternário.",
        ],
        questions: [
          cards("Quais sinais o ternário usa?", ["? e :", "{ e }", "& e !"]),
          cards(
            'O que aparece no console?\nconst n = 8;\nconsole.log(n >= 6 ? "Passou" : "Não");',
            ["Passou", "Não", "8"],
          ),
          cards(
            'O que aparece no console?\nconst i = 15;\nconst t = i >= 18 ? "adulto" : "menor";\nconsole.log(t);',
            ["menor", "adulto", "15"],
          ),
          cards(
            'O que aparece no console?\nconst q = 1;\nconst p = q === 1 ? "item" : "itens";\nconsole.log(q + " " + p);',
            ["1 item", "1 itens", "item 1"],
          ),
          cards(
            "O que aparece no console?\nconst a = 3, b = 7;\nconsole.log(a > b ? a : b);",
            ["7", "3", "true"],
          ),
          cards("Faixas de nota, de 0 a 10. O que usar?", [
            "if e else if",
            "switch",
            "ternário",
          ]),
          cards("Dias da semana de 1 a 7. O que usar?", [
            "switch",
            "ternário",
            "for",
          ]),
          cards('Escolher entre "Sim" e "Não". O que usar?', [
            "ternário",
            "switch",
            "while",
          ]),
          cards("Três ternários um dentro do outro. Qual é o problema?", [
            "Difícil de ler",
            "Não funciona",
            "Muito lento",
          ]),
          cards(
            "Complete o ternário.\nconst frete = total > 100 ______ 0 : 15;",
            ["?", ":", "="],
          ),
        ],
      },
    ],
  },
  {
    title: "Unidade 19 · Laços de repetição",
    description: "Aulas 73 a 76",
    goal: "Repetir comandos com while, for e do while.",
    lessons: [
      {
        title: "while",
        summary: [
          "while (condição) { } repete enquanto for verdadeira.",
          "Algo dentro do laço precisa mudar a condição.",
          "Se nunca ficar falsa, o laço é infinito e a página trava.",
        ],
        questions: [
          list("Quando o while para?", [
            "Quando a condição fica falsa",
            "Depois de 10 voltas",
            "Quando fica verdadeira",
          ]),
          cards(
            "O que aparece no console?\nlet i = 1;\nwhile (i <= 3) {\n  console.log(i);\n  i++;\n}",
            ["1, 2, 3", "1, 2", "1, 2, 3, 4"],
          ),
          cards(
            "O que aparece no console?\nlet i = 3;\nwhile (i > 0) {\n  console.log(i);\n  i--;\n}",
            ["3, 2, 1", "3, 2, 1, 0", "1, 2, 3"],
          ),
          cards(
            'O que aparece no console?\nlet i = 10;\nwhile (i < 5) {\n  console.log(i);\n  i++;\n}\nconsole.log("Fim");',
            ["Fim", "10, Fim", "10"],
          ),
          cards(
            "O que há de errado?\nlet i = 1;\nwhile (i <= 3) {\n  console.log(i);\n}",
            ["Falta mudar o i", "Falta o else", "Falta um const"],
          ),
          list("O que é laço infinito?", [
            "O que nunca termina",
            "O que roda uma vez",
            "O que não começa",
          ]),
          cards(
            "O que aparece no console?\nlet n = 1;\nwhile (n < 20) {\n  n = n * 2;\n}\nconsole.log(n);",
            ["32", "16", "20"],
          ),
          cards(
            "O que aparece no console?\nlet s = 0, i = 1;\nwhile (i <= 4) {\n  s = s + i;\n  i++;\n}\nconsole.log(s);",
            ["10", "4", "6"],
          ),
          cards("O while pode executar zero vezes?", [
            "Sim",
            "Não",
            "Só com texto",
          ]),
          cards("Pedir a senha até acertar. O que usar?", [
            "while",
            "switch",
            "ternário",
          ]),
        ],
      },
      {
        title: "for",
        summary: [
          "for (início; condição; passo) { }.",
          "Ideal quando se sabe quantas vezes repetir.",
          "for (let i = 0; i < 5; i++) roda 5 vezes.",
        ],
        questions: [
          list("Quais são as três partes do for?", [
            "Início, condição e passo",
            "Nome, cor e tamanho",
            "Entrada, saída e erro",
          ]),
          cards("O que separa as partes?", [
            "Ponto e vírgula",
            "Vírgula",
            "Dois-pontos",
          ]),
          cards(
            "O que aparece no console?\nfor (let i = 0; i < 3; i++) {\n  console.log(i);\n}",
            ["0, 1, 2", "1, 2, 3", "0, 1, 2, 3"],
          ),
          cards(
            "O que aparece no console?\nfor (let i = 1; i <= 3; i++) {\n  console.log(i * 2);\n}",
            ["2, 4, 6", "1, 2, 3", "0, 2, 4"],
          ),
          cards(
            "O que aparece no console?\nfor (let i = 0; i <= 10; i += 5) {\n  console.log(i);\n}",
            ["0, 5, 10", "0, 5", "5, 10"],
          ),
          cards(
            "O que aparece no console?\nfor (let i = 3; i >= 1; i--) {\n  console.log(i);\n}",
            ["3, 2, 1", "1, 2, 3", "3, 2"],
          ),
          cards("Quantas vezes repete?\nfor (let i = 0; i < 8; i++) { }", [
            "8",
            "7",
            "9",
          ]),
          cards("Quantas vezes repete?\nfor (let i = 1; i < 8; i++) { }", [
            "7",
            "8",
            "6",
          ]),
          cards(
            "O que aparece no console?\nlet s = 0;\nfor (let i = 1; i <= 3; i++) {\n  s += i;\n}\nconsole.log(s);",
            ["6", "3", "5"],
          ),
          cards(
            "Complete para contar de 1 a 10.\nfor (let i = 1; i ______ 10; i++) {\n  console.log(i);\n}",
            ["<=", "<", "==="],
          ),
        ],
      },
      {
        title: "do while",
        summary: [
          "do { } while (condição); executa primeiro e testa depois.",
          "Roda pelo menos uma vez.",
          "Bom para menus e jogos: faz e pergunta se repete.",
        ],
        questions: [
          cards("Quantas vezes, no mínimo, o do while executa?", [
            "1",
            "0",
            "2",
          ]),
          cards("Quando ele testa a condição?", [
            "No fim",
            "No começo",
            "Nunca",
          ]),
          cards(
            "O que aparece no console?\nlet i = 10;\ndo {\n  console.log(i);\n  i++;\n} while (i < 5);",
            ["10", "Nada", "10, 11"],
          ),
          cards(
            "O que aparece no console?\nlet i = 1;\ndo {\n  console.log(i);\n  i++;\n} while (i <= 3);",
            ["1, 2, 3", "1, 2", "1"],
          ),
          list("Qual é a diferença para o while?", [
            "Executa ao menos uma vez",
            "Nunca vira laço infinito",
            "Não precisa de condição",
          ]),
          cards("Jogar uma partida e perguntar se quer outra. O que usar?", [
            "do while",
            "switch",
            "if",
          ]),
          cards(
            "O que aparece no console?\nlet n = 5;\ndo {\n  n = n - 2;\n} while (n > 0);\nconsole.log(n);",
            ["-1", "1", "0"],
          ),
          cards("O que vem depois do while no fim?", [
            "Ponto e vírgula",
            "Chave",
            "Dois-pontos",
          ]),
          cards(
            "O que aparece no console?\nlet c = 0;\ndo {\n  c++;\n} while (false);\nconsole.log(c);",
            ["1", "0", "Laço infinito"],
          ),
          cards(
            "Complete o laço.\n______ {\n  jogar();\n} while (continuar);",
            ["do", "for", "if"],
          ),
        ],
      },
      {
        title: "break, continue e listas",
        summary: [
          "break sai do laço. continue pula para a próxima volta.",
          'Array é uma lista: const f = ["uva", "maçã"]; f[0] é "uva".',
          "f.length é a quantidade de itens.",
        ],
        questions: [
          cards("O que o break faz?", [
            "Sai do laço",
            "Pula uma volta",
            "Reinicia",
          ]),
          list("O que o continue faz?", [
            "Pula para a próxima volta",
            "Encerra o laço de vez",
            "Repete a mesma volta",
          ]),
          cards(
            "O que aparece no console?\nfor (let i = 1; i <= 5; i++) {\n  if (i === 3) break;\n  console.log(i);\n}",
            ["1, 2", "1, 2, 3", "1, 2, 4, 5"],
          ),
          cards(
            "O que aparece no console?\nfor (let i = 1; i <= 4; i++) {\n  if (i === 2) continue;\n  console.log(i);\n}",
            ["1, 3, 4", "1", "1, 2, 3, 4"],
          ),
          cards(
            'O que aparece no console?\nconst f = ["uva", "pera"];\nconsole.log(f[0]);',
            ["uva", "pera", "f[0]"],
          ),
          cards(
            'O que aparece no console?\nconst f = ["a", "b", "c"];\nconsole.log(f.length);',
            ["3", "2", "c"],
          ),
          cards(
            'O que aparece no console?\nconst n = ["Ana", "Leo"];\nfor (let i = 0; i < n.length; i++) {\n  console.log(n[i]);\n}',
            ["Ana, Leo", "0, 1", "Leo, Ana"],
          ),
          cards("Qual é o índice do primeiro item?", ["0", "1", "-1"]),
          cards(
            "O que aparece no console?\nconst v = [4, 6];\nconsole.log(v[2]);",
            ["undefined", "6", "0"],
          ),
          cards(
            "O que aparece no console?\nconst v = [3, 9, 5];\nlet m = v[0];\nfor (let i = 1; i < 3; i++) {\n  if (v[i] > m) m = v[i];\n}\nconsole.log(m);",
            ["9", "5", "3"],
          ),
        ],
      },
      {
        title: "Escolher e testar o laço",
        summary: [
          "Sabe quantas vezes: for. Não sabe: while. Pelo menos uma vez: do while.",
          "Teste de mesa: anote o valor da variável a cada volta.",
          "Confira o começo e o fim: é onde mora o erro.",
        ],
        questions: [
          cards("Tabuada do 7, de 1 a 10. Qual laço?", [
            "for",
            "while",
            "do while",
          ]),
          cards("Ler números até digitar 0. Qual laço?", [
            "while",
            "for",
            "Nenhum",
          ]),
          cards("Mostrar o menu e repetir se quiser. Qual laço?", [
            "do while",
            "for",
            "switch",
          ]),
          list("O que é teste de mesa?", [
            "Seguir o código no papel",
            "Testar a mesa do PC",
            "Rodar no celular",
          ]),
          list(
            "O que aparece no console?\nfor (let i = 1; i <= 3; i++) {\n  console.log(`5 x ${i} = ${5 * i}`);\n}",
            [
              "5 x 1 = 5, 5 x 2 = 10, 5 x 3 = 15",
              "5 x 0 = 0, 5 x 1 = 5, 5 x 2 = 10",
              "5, 10, 15",
            ],
          ),
          cards(
            "O que aparece no console?\nlet p = 0;\nfor (let i = 1; i <= 6; i++) {\n  if (i % 2 === 0) p++;\n}\nconsole.log(p);",
            ["3", "6", "2"],
          ),
          cards(
            'O que aparece no console?\nlet t = "";\nfor (let i = 0; i < 4; i++) {\n  t += "*";\n}\nconsole.log(t);',
            ["****", "***", "*"],
          ),
          list("Era para contar até 10 e parou em 9. O que corrigir?", [
            "Trocar < por <=",
            "Trocar let por const",
            "Trocar for por if",
          ]),
          cards("A página travou ao rodar o laço. O que suspeitar?", [
            "Laço infinito",
            "Cor errada",
            "Falta de imagem",
          ]),
          cards(
            "O que aparece no console?\nfor (let a = 1; a <= 2; a++) {\n  for (let b = 1; b <= 2; b++) {\n    console.log(a + b);\n  }\n}",
            ["2, 3, 3, 4", "2, 4", "1, 2, 1, 2"],
          ),
        ],
      },
    ],
  },
  {
    title: "Unidade 20 · Eventos e página interativa",
    description: "Aulas 77 a 80",
    goal: "Responder ao mouse, ao teclado, à janela e aos formulários.",
    lessons: [
      {
        title: "O que é evento",
        summary: [
          "Evento é algo que acontece: clique, tecla, envio.",
          'elemento.addEventListener("click", funcao) fica escutando.',
          'Também existe onclick="..." no HTML, mas o addEventListener separa melhor o código.',
        ],
        questions: [
          list("O que é um evento?", [
            "Algo que acontece na página",
            "Um valor que nunca muda",
            "Um arquivo ligado à página",
          ]),
          cards("Qual método escuta eventos?", [
            "addEventListener",
            "getEvent",
            "onEvent",
          ]),
          cards("Qual evento é o clique?", ["click", "press", "tap"]),
          list("O que é uma função?", [
            "Bloco de código com nome",
            "Texto entre crases",
            "Tipo de dado sem valor",
          ]),
          list("Qual código escuta o clique do botão?", [
            'botao.addEventListener("click", ola)',
            'botao.click = "ola" + event',
            "addEventListener(botao, ola)",
          ]),
          list("Por que não escrever ola() no addEventListener?", [
            "Executaria na hora",
            "Daria outra cor",
            "O nome mudaria",
          ]),
          cards('Onde fica o onclick="..."?', [
            "Na tag HTML",
            "No arquivo CSS",
            "No <title>",
          ]),
          list("O que o parâmetro event traz?", [
            "Dados do que aconteceu",
            "A senha do usuário",
            "O código CSS",
          ]),
          cards("Um botão pode ter dois eventos?", ["Sim", "Não", "Só com id"]),
          cards(
            'Complete para reagir ao clique.\nbotao.addEventListener("______",\n  mostrar);',
            ["click", "onclick", "mouse"],
          ),
        ],
      },
      {
        title: "Achar e mudar elementos",
        summary: [
          'document.querySelector("#titulo") acha pelo seletor CSS.',
          "textContent muda o texto. style.color muda a cor. classList.add() põe uma classe.",
          "value lê o que foi digitado no campo.",
        ],
        questions: [
          list("Qual comando acha um elemento?", [
            "document.querySelector()",
            "document.write()",
            "console.search()",
          ]),
          list('Como achar id="menu"?', [
            'querySelector("#menu")',
            'querySelector(".menu")',
            'querySelector("menu")',
          ]),
          list("Como achar o primeiro com a classe card?", [
            'querySelector(".card")',
            'querySelector("#card")',
            'querySelector("card()")',
          ]),
          cards("Qual propriedade muda o texto?", [
            "textContent",
            "textChange",
            "title",
          ]),
          list("Como mudar a cor do texto?", [
            'el.style.color = "red"',
            'el.color.style = "red"',
            'el.css("red")',
          ]),
          list("Como adicionar uma classe?", [
            'el.classList.add("ativo")',
            'el.class + "ativo"',
            'el.addClass = "ativo"',
          ]),
          list("O que classList.toggle faz?", [
            "Põe se não tem, tira se tem",
            "Apaga todas as classes",
            "Cria um id",
          ]),
          cards("Como ler o que foi digitado?", [
            "campo.value",
            "campo.text",
            "campo.name",
          ]),
          list(
            'O que este código faz?\nconst h = document.querySelector("h1");\nh.textContent = "Olá";',
            ["Troca o texto do h1", "Cria um novo h1", "Apaga a página"],
          ),
          list("O querySelector devolveu null. O que houve?", [
            "O elemento não foi achado",
            "O elemento está sem texto",
            "O elemento tem duas classes",
          ]),
        ],
      },
      {
        title: "Eventos de mouse",
        summary: [
          "click, dblclick (duplo), mouseover (entrou), mouseout (saiu), mousemove (moveu).",
          "mousedown: apertou. mouseup: soltou.",
          "No celular, o click também funciona com o toque.",
        ],
        questions: [
          cards("Qual evento é o clique duplo?", [
            "dblclick",
            "click2",
            "doubleclick",
          ]),
          cards("Qual evento ocorre quando o mouse entra?", [
            "mouseover",
            "mouseout",
            "mouseup",
          ]),
          cards("Qual evento ocorre quando o mouse sai?", [
            "mouseout",
            "mouseover",
            "mousedown",
          ]),
          cards("Qual evento ocorre quando o mouse se move?", [
            "mousemove",
            "mousego",
            "mouseover",
          ]),
          cards("Qual evento ocorre ao soltar o botão?", [
            "mouseup",
            "mousedown",
            "mouseout",
          ]),
          cards("Só mudar a cor com o mouse em cima. O que é mais simples?", [
            ":hover no CSS",
            "mousemove no JS",
            "dblclick no JS",
          ]),
          cards("O click funciona no toque do celular?", [
            "Sim",
            "Não",
            "Só no iPhone",
          ]),
          list(
            'O que este código faz?\nfoto.addEventListener("dblclick", () => {\n  foto.style.width = "600px";\n});',
            [
              "Aumenta a foto no clique duplo",
              "Apaga a foto no clique",
              "Troca a foto ao passar o mouse",
            ],
          ),
          cards(
            'Quantas vezes conta após 3 cliques?\nlet n = 0;\nbotao.addEventListener("click", () => {\n  n++;\n});',
            ["3", "1", "0"],
          ),
          list("Um menu só abre com mouseover. Quem fica sem usar?", [
            "Quem usa teclado ou celular",
            "Quem usa o mouse do notebook",
            "Quem usa tela grande",
          ]),
        ],
      },
      {
        title: "Eventos de teclado",
        summary: [
          "keydown: tecla pressionada. keyup: tecla solta.",
          'event.key diz qual tecla: "Enter", "a", "ArrowUp".',
          "input avisa a cada mudança no campo.",
        ],
        questions: [
          cards("Qual evento ocorre ao apertar a tecla?", [
            "keydown",
            "keyup",
            "keyin",
          ]),
          cards("Qual evento ocorre ao soltar a tecla?", [
            "keyup",
            "keydown",
            "keyout",
          ]),
          cards("Qual propriedade diz a tecla?", [
            "event.key",
            "event.tecla",
            "event.button",
          ]),
          cards("Qual é o nome da tecla de confirmar?", [
            "Enter",
            "Ok",
            "Confirm",
          ]),
          cards("Qual é a seta para cima?", ["ArrowUp", "UpKey", "Top"]),
          cards("Contar letras enquanto digita. Qual evento no campo?", [
            "input",
            "click",
            "load",
          ]),
          list("Fechar a janela com Esc. O que testar?", [
            'event.key === "Escape"',
            'event.key === "Fechar"',
            "event.esc = true",
          ]),
          list(
            'O que este código faz?\ndocument.addEventListener("keydown", (e) => {\n  if (e.key === "Enter") enviar();\n});',
            [
              "Envia ao apertar Enter",
              "Envia a cada tecla",
              "Bloqueia o Enter",
            ],
          ),
          cards("Jogo com setas. Qual evento usar?", [
            "keydown",
            "submit",
            "resize",
          ]),
          list("Por que oferecer uso pelo teclado?", [
            "Nem todos usam mouse",
            "O mouse é proibido",
            "O teclado é mais bonito",
          ]),
        ],
      },
      {
        title: "Eventos de janela",
        summary: [
          "load: tudo carregou. DOMContentLoaded: o HTML está pronto.",
          "resize: a janela mudou de tamanho. scroll: a página rolou.",
          "São escutados em window ou document.",
        ],
        questions: [
          cards("Qual evento ocorre quando tudo carregou?", [
            "load",
            "ready",
            "open",
          ]),
          cards("Qual evento ocorre quando só o HTML está pronto?", [
            "DOMContentLoaded",
            "load",
            "resize",
          ]),
          cards("Qual evento ocorre ao mudar o tamanho da janela?", [
            "resize",
            "scroll",
            "zoom",
          ]),
          cards("Qual evento ocorre ao rolar a página?", [
            "scroll",
            "resize",
            "move",
          ]),
          cards('Mostrar "Voltar ao topo" depois de descer. Qual evento?', [
            "scroll",
            "load",
            "click",
          ]),
          cards("Quem vem primeiro?", [
            "DOMContentLoaded",
            "load",
            "Os dois juntos",
          ]),
          cards("Em qual objeto se escuta o resize?", [
            "window",
            "button",
            "form",
          ]),
          list("O que window.scrollY informa?", [
            "Quanto a página desceu",
            "A largura da tela",
            "A hora",
          ]),
          list(
            'O que este código faz?\nwindow.addEventListener("load", () => {\n  aviso.style.display = "none";\n});',
            [
              "Esconde o aviso ao carregar",
              "Mostra o aviso ao rolar",
              "Fecha a janela",
            ],
          ),
          list("Janela que abre sozinha e cobre o texto é boa?", [
            "Não, atrapalha a leitura",
            "Sim, é obrigatória",
            "Sim, no celular",
          ]),
        ],
      },
      {
        title: "Eventos de formulário",
        summary: [
          "submit: ao enviar. event.preventDefault() impede o recarregamento.",
          "change: o valor mudou. focus: entrou no campo. blur: saiu.",
          "Escute o submit no form, não o click no botão.",
        ],
        questions: [
          cards("Qual evento ocorre ao enviar?", ["submit", "send", "change"]),
          list("Como impedir que a página recarregue?", [
            "event.preventDefault()",
            "event.stop = true",
            "return page",
          ]),
          cards("Qual evento ocorre ao entrar no campo?", [
            "focus",
            "blur",
            "input",
          ]),
          cards("Qual evento ocorre ao sair do campo?", [
            "blur",
            "focus",
            "exit",
          ]),
          cards("Qual evento ocorre ao trocar a opção do select?", [
            "change",
            "click2",
            "blur",
          ]),
          cards("Em qual elemento escutar o submit?", [
            "<form>",
            "<body>",
            "<label>",
          ]),
          list("Por que escutar submit, e não só o click?", [
            "Pega também o Enter",
            "É mais colorido",
            "O click não existe",
          ]),
          cards(
            "Conferir o e-mail quando a pessoa sai do campo. Qual evento?",
            ["blur", "load", "scroll"],
          ),
          list(
            'O que este código mostra com o campo vazio?\nform.addEventListener("submit", (e) => {\n  if (nome.value === "") {\n    e.preventDefault();\n    alert("Digite o nome");\n  }\n});',
            ["Um aviso, e não envia", "Nada, e envia", "Um aviso, e envia"],
          ),
          list("Só o JavaScript confere os dados. É suficiente?", [
            "Não, o servidor também confere",
            "Sim, ele roda no servidor",
            "Sim, ninguém pode mudá-lo",
          ]),
        ],
      },
      {
        title: "Revisão final: HTML, CSS e JavaScript",
        summary: [
          "HTML estrutura, CSS estiliza, JavaScript dá ação.",
          "Um bom site é semântico, legível, funciona no celular e no teclado.",
          "Errou alguma? Volte à unidade do assunto e pratique de novo.",
        ],
        questions: [
          cards("Qual tag cria um link?", ["<a>", "<nav>", "<href>"]),
          cards("Qual atributo descreve a imagem?", ["alt", "src", "title"]),
          cards("Qual tag marca o conteúdo principal?", [
            "<main>",
            "<div>",
            "<head>",
          ]),
          cards("Qual sinal indica classe no CSS?", [".", "#", "@"]),
          cards("Qual propriedade cria espaço dentro da caixa?", [
            "padding",
            "margin",
            "gap-out",
          ]),
          cards("Onde vai display: flex?", [
            "No pai",
            "Nos filhos",
            "No <html>",
          ]),
          cards(
            'O que aparece no console?\nconst x = 3;\nconsole.log(x > 2 ? "Sim" : "Não");',
            ["Sim", "Não", "3"],
          ),
          cards(
            'O que aparece no console?\nfor (let i = 0; i < 2; i++) {\n  console.log("Oi");\n}',
            ["Oi, Oi", "Oi", "Oi, Oi, Oi"],
          ),
          cards("Qual evento é o clique?", ["click", "submit", "load"]),
          list("Como ligar CSS e JS externos?", [
            "<link> e <script>",
            "<style> e <a>",
            "<css> e <js>",
          ]),
        ],
      },
    ],
  },
];
