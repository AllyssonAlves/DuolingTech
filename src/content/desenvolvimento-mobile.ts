import { cards, list, type Unit } from "./shared";

export const course = {
  title: "Desenvolvimento Mobile",
  imageSrc: "/mobile/curso.svg",
};

// Follows the 100 classes of the subject plan
export const units: Unit[] = [
  {
    title: "Unidade 1 · O mundo mobile",
    description: "Aulas 1 a 3",
    goal: "Entender o que é um aplicativo móvel e as formas de criar um.",
    lessons: [
      {
        title: "O que é desenvolvimento mobile",
        summary: [
          "Desenvolvimento mobile: criar aplicativos para celulares, tablets e relógios.",
          "Os dois sistemas principais são Android (Google) e iOS (Apple).",
          "Nesta disciplina você vai criar apps com a linguagem Dart e o Flutter.",
        ],
        questions: [
          list("O que é desenvolvimento mobile?", [
            "Criar aplicativos para celulares e tablets",
            "Consertar a tela quebrada de celulares",
            "Vender chips de operadora",
          ]),
          cards("Quais são os dois sistemas principais dos celulares?", [
            "Android e iOS",
            "Windows e Linux",
            "Chrome e Firefox",
          ]),
          cards("De qual empresa é o iOS?", ["Apple", "Google", "Samsung"]),
          cards("De qual empresa é o Android?", ["Google", "Apple", "Nokia"]),
          cards("Qual linguagem você vai usar nesta disciplina?", [
            "Dart",
            "Pascal",
            "PHP",
          ]),
          cards("Qual ferramenta de criação de telas você vai usar?", [
            "Flutter",
            "Photoshop",
            "WordPress",
          ]),
          list("O que um app usa e um site comum quase não usa?", [
            "Câmera, GPS e notificações do aparelho",
            "Textos, imagens e botões coloridos",
            "Endereço que começa com www",
          ]),
          list("Onde se instala um app no Android, em geral?", [
            "Na Google Play",
            "Na App Store",
            "No Painel de Controle",
          ]),
          list("Onde se instala um app no iPhone, em geral?", [
            "Na App Store",
            "Na Google Play",
            "No Microsoft Teams",
          ]),
          list(
            "O celular tem tela pequena e toque. O que isso muda no projeto?",
            [
              "Botões maiores e menos coisas por tela",
              "Letras menores para caber o site inteiro",
              "Nada, é igual ao computador",
            ],
          ),
        ],
      },
      {
        title: "Pensar no uso do celular",
        summary: [
          "O usuário usa o app em pé, com uma mão, com pressa e às vezes sem internet.",
          "Pense em bateria, dados móveis, tamanho de tela e permissões.",
          "Peça permissão só quando precisar e diga o motivo.",
        ],
        questions: [
          list("Qual situação é comum no uso do celular?", [
            "Uma mão só, na rua e com pressa",
            "Sentado, com mouse e dois monitores",
            "Sempre com internet muito rápida",
          ]),
          list("O app usa o GPS o tempo todo, sem precisar. O que ocorre?", [
            "A bateria acaba mais cedo",
            "A tela fica mais brilhante",
            "O celular fica mais leve",
          ]),
          list(
            "O usuário entrou no elevador e ficou sem sinal. O que um bom app faz?",
            [
              "Avisa e guarda o que ele digitou",
              "Fecha e apaga o que ele digitou",
              "Pede um celular novo",
            ],
          ),
          list("App de lanterna pede acesso aos contatos. O que pensar?", [
            "Pedido suspeito, não faz sentido",
            "Normal, a luz precisa dos nomes",
            "Todo app é obrigado a pedir",
          ]),
          list("Quando pedir a permissão da câmera?", [
            "Quando a pessoa tocar em tirar foto",
            "Assim que o app for instalado",
            "Nunca, é só usar escondido",
          ]),
          list("Onde pôr o botão mais usado?", [
            "Perto do polegar, na parte de baixo",
            "No canto de cima, bem pequeno",
            "Em um menu dentro de outro menu",
          ]),
          cards("Qual tamanho mínimo de área de toque o Material recomenda?", [
            "48 x 48",
            "5 x 5",
            "400 x 400",
          ]),
          list("O que é uma notificação útil?", [
            "Sua consulta é amanhã às 9h",
            "Sentimos muito a sua falta hoje",
            "Abra o app agora mesmo",
          ]),
          list("Fotos de 12 MB em uma lista. Qual é o problema?", [
            "Gasta dados e demora a carregar",
            "Ficam bonitas demais na tela",
            "O Android recusa fotos",
          ]),
          list("Por que testar em telas de tamanhos diferentes?", [
            "O layout pode quebrar em algumas",
            "Todas as telas são iguais",
            "O Flutter só abre em uma",
          ]),
        ],
      },
      {
        title: "Nativo, híbrido e multiplataforma",
        summary: [
          "Nativo: um código para cada sistema (Kotlin no Android, Swift no iOS).",
          "Híbrido: páginas web dentro de um app (Ionic, Cordova).",
          "Multiplataforma: um código gera apps para vários sistemas (Flutter, React Native).",
        ],
        questions: [
          list("O que é um app nativo?", [
            "Feito só para um sistema",
            "Feito por quem nasceu no Brasil",
            "Página da web com ícone",
          ]),
          cards("Qual linguagem é usada no app nativo Android?", [
            "Kotlin",
            "Swift",
            "HTML",
          ]),
          cards("Qual linguagem é usada no app nativo iOS?", [
            "Swift",
            "Kotlin",
            "Dart",
          ]),
          list("O que é um app híbrido?", [
            "Páginas web dentro de um app",
            "App que funciona a gasolina e álcool",
            "Dois apps instalados juntos",
          ]),
          cards("Qual destes é multiplataforma?", [
            "Flutter",
            "Swift",
            "Android Studio",
          ]),
          list("Qual é a maior vantagem do multiplataforma?", [
            "Um código para Android e iOS",
            "Não precisar de nenhum teste",
            "Funcionar sem celular",
          ]),
          list("Quando o nativo costuma ser melhor?", [
            "Quando usa muitos recursos do aparelho",
            "Quando a equipe tem uma pessoa e pouco tempo",
            "Quando o app tem uma tela só",
          ]),
          list("Equipe pequena quer Android e iOS em 2 meses. O que sugerir?", [
            "Multiplataforma",
            "Dois apps nativos separados",
            "Um app só para relógio",
          ]),
          list("Fazer dois apps nativos significa o quê?", [
            "Manter dois códigos diferentes",
            "Escrever uma vez e copiar o arquivo",
            "Ter um código com dois nomes",
          ]),
          list("Ionic e Cordova são exemplos de quê?", [
            "Desenvolvimento híbrido",
            "Desenvolvimento nativo",
            "Sistemas operacionais",
          ]),
        ],
      },
    ],
  },
  {
    title: "Unidade 2 · Android por dentro",
    description: "Aulas 4 e 5",
    goal: "Conhecer a história e as camadas do Android.",
    lessons: [
      {
        title: "História do Android",
        summary: [
          "2003: a empresa Android nasce. 2005: o Google compra. 2008: sai o primeiro celular.",
          "2017: Kotlin vira linguagem oficial. Hoje o sistema recebe uma versão grande por ano.",
          "Nível de API: número que identifica a versão para o programador.",
        ],
        questions: [
          cards("Quem comprou a empresa Android em 2005?", [
            "Google",
            "Apple",
            "Motorola",
          ]),
          cards("Em que ano saiu o primeiro celular com Android?", [
            "2008",
            "1998",
            "2017",
          ]),
          cards("Qual linguagem virou oficial no Android em 2017?", [
            "Kotlin",
            "Swift",
            "Pascal",
          ]),
          cards("Qual linguagem era a principal antes do Kotlin?", [
            "Java",
            "Dart",
            "Ruby",
          ]),
          list("O que é o nível de API do Android?", [
            "Número da versão para o programador",
            "Quantidade de apps instalados no celular",
            "Nota dada pelos usuários na loja",
          ]),
          list(
            "O app exige API mínima 24. O que ocorre em um celular com API 21?",
            [
              "Não instala",
              "Instala e fica mais rápido",
              "Atualiza o celular sozinho",
            ],
          ),
          list("Por que não exigir só a versão mais nova?", [
            "Muita gente tem celular mais antigo",
            "A versão nova não aceita aplicativos",
            "As lojas cobram por versão",
          ]),
          list("O Android é usado só pela Google?", [
            "Não, muitas marcas usam e adaptam",
            "Sim, só há celulares da Google",
            "Sim, desde o ano de 2005",
          ]),
          list("Que tipo de licença tem a base do Android (AOSP)?", [
            "Código aberto",
            "Segredo industrial",
            "Aluguel por mês",
          ]),
          list("Muitas marcas e versões diferentes geram qual desafio?", [
            "Testar em aparelhos variados",
            "Achar um celular com Android",
            "Escolher o nome do app",
          ]),
        ],
      },
      {
        title: "As camadas do Android",
        summary: [
          "De baixo para cima: kernel Linux, HAL, bibliotecas e ART, framework, aplicativos.",
          "Kernel: memória, processos e drivers. HAL: conversa com o hardware.",
          "ART: executa os apps. Framework: recursos prontos, como notificações.",
        ],
        questions: [
          cards("Qual camada fica na base do Android?", [
            "Kernel Linux",
            "Aplicativos",
            "Framework",
          ]),
          cards("Qual camada o usuário vê?", [
            "Aplicativos",
            "HAL",
            "Kernel Linux",
          ]),
          list("O que o kernel controla?", [
            "Memória, processos e drivers",
            "As cores do aplicativo",
            "As avaliações na loja",
          ]),
          list("O que faz a HAL?", [
            "Liga o sistema ao hardware",
            "Desenha os ícones da tela",
            "Faz backup das fotos",
          ]),
          list("O que faz o ART?", [
            "Executa os aplicativos",
            "Cria desenhos e pinturas",
            "Guarda os contatos",
          ]),
          list("O que o framework oferece ao programador?", [
            "Recursos prontos, como notificações",
            "Bateria extra para o aparelho",
            "Internet sem pagar nada",
          ]),
          list("O app quer usar a câmera. Quem fala direto com a peça?", [
            "O driver, na camada de baixo",
            "O texto do botão da tela",
            "A loja de aplicativos",
          ]),
          list("Cada app roda isolado dos outros. Por quê?", [
            "Segurança: um não mexe no outro",
            "Beleza: cada um tem a sua cor",
            "Economia de letras no código",
          ]),
          list("Que arquivo declara permissões e o nome do app Android?", [
            "AndroidManifest.xml",
            "build.settings.html",
            "main.dart",
          ]),
          list("Qual é o formato enviado hoje para publicar na Google Play?", [
            "Android App Bundle (.aab)",
            "Documento de texto (.docx)",
            "Imagem de disco (.iso)",
          ]),
        ],
      },
    ],
  },
  {
    title: "Unidade 3 · Linguagens e ferramentas",
    description: "Aulas 6 a 9",
    goal: "Comparar opções de desenvolvimento e conhecer o Flutter.",
    lessons: [
      {
        title: "Linguagens e IDEs",
        summary: [
          "IDE: programa para escrever, executar e depurar código.",
          "Android Studio: a oficial do Android, com emulador. VS Code: leve, com extensões.",
          "Xcode: para iOS, só funciona no Mac.",
        ],
        questions: [
          list("O que é uma IDE?", [
            "Programa para escrever e executar código",
            "Peça que liga o celular ao computador",
            "Tipo de tela de celular",
          ]),
          cards("Qual é a IDE oficial do Android?", [
            "Android Studio",
            "Xcode",
            "Bloco de Notas",
          ]),
          cards("Qual IDE é usada para iOS e só roda no Mac?", [
            "Xcode",
            "Android Studio",
            "VS Code",
          ]),
          list("Para usar Flutter no VS Code, o que instalar?", [
            "A extensão do Flutter",
            "O pacote do Office",
            "Um antivírus novo",
          ]),
          cards("O computador da escola é fraco. Qual editor é mais leve?", [
            "VS Code",
            "Android Studio",
            "Xcode",
          ]),
          list("O que é depurar?", [
            "Achar e corrigir a causa de um erro",
            "Apagar o projeto e recomeçar",
            "Publicar o app na loja",
          ]),
          list("O que é um emulador?", [
            "Celular simulado no computador",
            "Cabo que carrega o celular",
            "Cópia impressa das telas",
          ]),
          list("Só tenho Windows. Consigo gerar o app para iPhone nele?", [
            "Não, é preciso um Mac com Xcode",
            "Sim, basta mudar o nome do arquivo",
            "Sim, com qualquer emulador",
          ]),
          list("O que é um SDK?", [
            "Conjunto de ferramentas para desenvolver",
            "Senha usada para abrir o projeto",
            "Tela de cristal líquido",
          ]),
          list("Dá para testar Dart sem instalar nada?", [
            "Sim, no site DartPad",
            "Não, só com um celular novo",
            "Não, só no Mac",
          ]),
        ],
      },
      {
        title: "Kotlin, Flutter e React Native",
        summary: [
          "Kotlin: nativo Android, criado pela JetBrains.",
          "Flutter: do Google, usa Dart e desenha os próprios componentes.",
          "React Native: da Meta, usa JavaScript e os componentes do sistema.",
        ],
        questions: [
          cards("Quem criou o Kotlin?", ["JetBrains", "Meta", "Apple"]),
          cards("Quem criou o Flutter?", ["Google", "Microsoft", "JetBrains"]),
          cards("Quem criou o React Native?", [
            "Meta (Facebook)",
            "Google",
            "Oracle",
          ]),
          cards("Qual linguagem o React Native usa?", [
            "JavaScript",
            "Dart",
            "Swift",
          ]),
          cards("Qual linguagem o Flutter usa?", [
            "Dart",
            "JavaScript",
            "Kotlin",
          ]),
          list("Como o Flutter mostra os componentes?", [
            "Desenha os próprios na tela",
            "Abre uma página no navegador",
            "Usa imagens tiradas da internet",
          ]),
          list("Como o React Native mostra os componentes?", [
            "Usa os componentes do próprio sistema",
            "Desenha cada ponto com papel e tinta",
            "Mostra só texto preto",
          ]),
          cards(
            "Quem já sabe React na web tende a aprender mais rápido qual?",
            ["React Native", "Kotlin", "Swift"],
          ),
          cards(
            "O app só vai existir no Android e usa muito o sistema. Qual faz sentido?",
            ["Kotlin", "Swift", "HTML puro"],
          ),
          list("Como escolher entre as opções?", [
            "Pelo projeto, pela equipe e pelo prazo",
            "Pela mais nova que apareceu no vídeo",
            "Pela cor do logotipo de cada uma",
          ]),
        ],
      },
      {
        title: "O framework Flutter",
        summary: [
          "Flutter: ferramenta gratuita para criar apps de celular, web e computador com um só código.",
          "Tudo na tela é um widget: texto, botão, espaço, coluna.",
          "Versão 1.0 em 2018. Hot reload mostra a mudança em instantes.",
        ],
        questions: [
          list("O que é o Flutter?", [
            "Ferramenta para criar apps com um só código",
            "Linguagem que substituiu o Dart no celular",
            "Loja de aplicativos do Google",
          ]),
          cards("No Flutter, tudo na tela é o quê?", [
            "Um widget",
            "Uma tabela",
            "Um vírus",
          ]),
          list("Quanto custa usar o Flutter?", [
            "É gratuito",
            "R$ 500 por mês",
            "Só pago na publicação",
          ]),
          list("Além do celular, onde um app Flutter pode rodar?", [
            "Na web e no computador",
            "Só no iPhone",
            "Em papel impresso",
          ]),
          list("O que é o hot reload?", [
            "Ver a mudança sem reiniciar o app",
            "Esquentar o celular antes do teste",
            "Baixar o Flutter outra vez",
          ]),
          cards("Qual destes é um widget?", ["Text", "int", "git"]),
          list("Os widgets se organizam como?", [
            "Em árvore, um dentro do outro",
            "Em fila única, sem nenhuma ligação",
            "Em ordem alfabética",
          ]),
          list("Um espaço vazio entre dois textos também é widget?", [
            "Sim, como o SizedBox",
            "Não, espaço não existe no código",
            "Não, só o que tem cor",
          ]),
          list("Livros antigos citam FlatButton e RaisedButton. O que fazer?", [
            "Usar TextButton e ElevatedButton",
            "Instalar o Flutter de 2018",
            "Desistir de criar botões",
          ]),
          list("Onde ver a documentação oficial?", [
            "docs.flutter.dev",
            "flutter.com.br.net",
            "Em um grupo de mensagens",
          ]),
        ],
      },
    ],
  },
  {
    title: "Unidade 4 · Começando em Dart",
    description: "Aulas 10 a 13",
    goal: "Escrever os primeiros programas e guardar dados em variáveis.",
    lessons: [
      {
        title: "Primeiro programa",
        summary: [
          "Todo programa Dart começa na função main(). print() mostra no console.",
          "Cada comando termina com ponto e vírgula. // é comentário.",
          "Nas próximas questões, os trechos curtos ficam dentro do main().",
        ],
        questions: [
          list("Por onde começa um programa Dart?", [
            "Pela função main()",
            "Pela última linha",
            "Pelo primeiro print",
          ]),
          list("O que faz o print?", [
            "Mostra no console",
            "Imprime na impressora",
            "Cria um botão",
          ]),
          cards("O que termina cada comando em Dart?", [
            "Ponto e vírgula",
            "Ponto final",
            "Dois-pontos",
          ]),
          cards("O que aparece no console?\nprint('Olá, turma');", [
            "Olá, turma",
            "'Olá, turma'",
            "print",
          ]),
          cards("O que aparece no console?\nprint(2 + 3);", [
            "5",
            "2 + 3",
            "23",
          ]),
          cards("O que aparece no console?\nprint('2' + '3');", [
            "23",
            "5",
            "2 + 3",
          ]),
          cards("O que aparece no console?\n// print('A');\nprint('B');", [
            "B",
            "A, B",
            "A",
          ]),
          list("Como se escreve um comentário de uma linha?", [
            "// comentário",
            "# comentário",
            "<!-- comentário -->",
          ]),
          list("O que falta?\nvoid main() {\n  print('Oi')\n}", [
            "Ponto e vírgula depois do print",
            "Aspas duplas no lugar das simples",
            "A palavra return no final",
          ]),
          cards("Qual site oficial executa Dart no navegador?", [
            "dartpad.dev",
            "dart.exe",
            "pub.zip",
          ]),
        ],
      },
      {
        title: "Variáveis e tipos",
        summary: [
          "int: inteiro. double: decimal. String: texto. bool: true ou false.",
          "var descobre o tipo pelo valor. Depois, o tipo não muda.",
          "Nomes em lowerCamelCase: precoTotal.",
        ],
        questions: [
          cards("Qual tipo guarda 15?", ["int", "String", "bool"]),
          cards("Qual tipo guarda 5.99?", ["double", "int", "bool"]),
          cards("Qual tipo guarda 'Ana'?", ["String", "double", "int"]),
          cards("Qual tipo guarda true?", ["bool", "String", "int"]),
          cards(
            "O que aparece no console?\nint idade = 16;\nidade = 17;\nprint(idade);",
            ["17", "16", "33"],
          ),
          cards(
            "O que aparece no console?\nvar nome = 'Bia';\nprint(nome.length);",
            ["3", "Bia", "4"],
          ),
          list("Por que este código não compila?\nint n = 10;\nn = 'dez';", [
            "n é int e não aceita texto",
            "10 precisa de aspas também",
            "Falta a palavra var",
          ]),
          cards("Qual nome segue o padrão do Dart?", [
            "precoTotal",
            "preco_total",
            "PRECOTOTAL",
          ]),
          cards("O que aparece no console?\ndouble p = 4.5;\nprint(p * 3);", [
            "13.5",
            "13",
            "4.54.54.5",
          ]),
          cards("Com var idade = 16, qual é o tipo?", ["int", "String", "var"]),
        ],
      },
      {
        title: "final e const",
        summary: [
          "final: recebe valor uma vez só. const: valor fixo, conhecido ao compilar.",
          "Use final quando o valor só é sabido ao executar, como a data de hoje.",
          "No Flutter, const em widgets evita reconstruir à toa.",
        ],
        questions: [
          list("O que faz o final?", [
            "Impede trocar o valor depois",
            "Encerra o programa naquela linha",
            "Apaga a variável",
          ]),
          cards("Qual serve para a data e hora atual?", [
            "final",
            "const",
            "Nenhum dos dois",
          ]),
          list(
            "Por que este código não compila?\nfinal nome = 'Ana';\nnome = 'Leo';",
            [
              "final não pode receber outro valor",
              "Falta dizer que o nome é um texto",
              "Leo tem letras de menos",
            ],
          ),
          list(
            "Por que este código não compila?\nconst agora = DateTime.now();",
            [
              "const precisa de valor já conhecido",
              "DateTime só funciona em inglês",
              "Falta um número na data",
            ],
          ),
          cards("O que aparece no console?\nconst pi = 3.14;\nprint(pi * 2);", [
            "6.28",
            "6",
            "3.142",
          ]),
          list("Qual valor combina com const?", [
            "A quantidade de dias da semana",
            "A senha que o usuário digitou",
            "A temperatura lida agora",
          ]),
          cards(
            "O que aparece no console?\nfinal lista = [1, 2];\nlista.add(3);\nprint(lista);",
            ["[1, 2, 3]", "[1, 2]", "[3]"],
          ),
          list("Uma lista final aceita add. Por quê?", [
            "O conteúdo muda, a variável não",
            "O final só vale para os textos",
            "O Dart esqueceu de conferir",
          ]),
          list("No Flutter, const Text('Oi') ajuda em quê?", [
            "Evita reconstruir sem necessidade",
            "Deixa o texto em negrito",
            "Traduz o texto para inglês",
          ]),
          list("Na dúvida entre var e final, o que é mais seguro?", [
            "final, se o valor não vai mudar",
            "var, para poder trocar o tipo depois",
            "Nenhum, use só números",
          ]),
        ],
      },
      {
        title: "Textos",
        summary: [
          "$nome coloca a variável no texto. ${conta} coloca uma expressão.",
          "toUpperCase(), length, contains(), trim() ajudam.",
          "Três aspas criam texto com várias linhas.",
        ],
        questions: [
          cards(
            "O que aparece no console?\nvar nome = 'Ana';\nprint('Oi, $nome');",
            ["Oi, Ana", "Oi, $nome", "Oi, nome"],
          ),
          cards(
            "O que aparece no console?\nvar a = 2, b = 3;\nprint('Soma: ${a + b}');",
            ["Soma: 5", "Soma: 2 + 3", "Soma: ${a + b}"],
          ),
          cards("O que aparece no console?\nprint('flutter'.toUpperCase());", [
            "FLUTTER",
            "flutter",
            "Flutter",
          ]),
          cards(
            "O que aparece no console?\nprint('Fortaleza'.contains('leza'));",
            ["true", "false", "leza"],
          ),
          cards("O que aparece no console?\nprint('  oi  '.trim().length);", [
            "2",
            "6",
            "4",
          ]),
          cards(
            "O que aparece no console?\nvar p = 4.5;\nprint('R\\$ ${p.toStringAsFixed(2)}');",
            ["R$ 4.50", "R$ 4.5", "R$ 4,50"],
          ),
          list("Para que serve toStringAsFixed(2)?", [
            "Mostrar 2 casas decimais",
            "Repetir o texto 2 vezes",
            "Somar 2 ao número",
          ]),
          cards(
            "O que aparece no console?\nprint('a,b,c'.split(',').length);",
            ["3", "5", "1"],
          ),
          cards(
            "O que aparece no console?\nprint('gasolina'.replaceAll('a', 'o'));",
            ["gosolino", "gosolina", "gasolino"],
          ),
          cards(
            "Complete para mostrar o dobro no texto.\nvar n = 4;\nprint('Dobro: ______');",
            ["${n * 2}", "$n * 2", "(n * 2)"],
          ),
        ],
      },
      {
        title: "Conversões e valores nulos",
        summary: [
          "int.parse('10') converte. Se o texto não for número, dá erro. int.tryParse devolve null.",
          "Tipo com ? aceita null: String? apelido.",
          "?? dá um valor reserva. ?. só acessa se não for nulo.",
        ],
        questions: [
          cards("O que aparece no console?\nprint(int.parse('10') + 5);", [
            "15",
            "105",
            "10 + 5",
          ]),
          cards("O que aparece no console?\nprint(int.tryParse('abc'));", [
            "null",
            "0",
            "abc",
          ]),
          list("O que ocorre com int.parse('abc')?", [
            "Dá um erro (FormatException)",
            "Devolve zero sem avisar",
            "Devolve o texto abc",
          ]),
          list("Por que este código não compila?\nString nome = null;", [
            "String sem ? não aceita null",
            "null precisa estar entre aspas",
            "Falta o ponto de interrogação no fim",
          ]),
          cards(
            "O que aparece no console?\nString? apelido;\nprint(apelido ?? 'sem apelido');",
            ["sem apelido", "null", "apelido"],
          ),
          cards(
            "O que aparece no console?\nString? nome;\nprint(nome?.length);",
            ["null", "0", "4"],
          ),
          cards("O que aparece no console?\nint? n = 7;\nprint(n ?? 0);", [
            "7",
            "0",
            "null",
          ]),
          cards(
            "O usuário deixou o campo de idade vazio. O que usar para converter?",
            ["int.tryParse", "int.parse", "toUpperCase"],
          ),
          cards("Qual declaração aceita ficar sem valor?", [
            "int? nota",
            "int nota",
            "final int nota",
          ]),
          list("Por que o Dart separa String de String?", [
            "Avisa antes sobre valores nulos",
            "Para o código ficar mais comprido",
            "Porque são duas linguagens diferentes",
          ]),
        ],
      },
    ],
  },
  {
    title: "Unidade 5 · Operadores",
    description: "Aulas 14 a 16",
    goal: "Calcular, comparar e combinar condições.",
    lessons: [
      {
        title: "Operadores aritméticos",
        summary: [
          "+ - * / fazem contas. ~/ divide e devolve inteiro. % é o resto.",
          "A divisão com / sempre dá double: no celular, 10 / 2 mostra 5.0.",
          "Multiplicação e divisão vêm antes. Parênteses mudam a ordem.",
        ],
        questions: [
          cards("O que aparece no console?\nprint(7 / 2);", ["3.5", "3", "1"]),
          cards("O que aparece no console?\nprint(7 ~/ 2);", ["3", "3.5", "4"]),
          cards("O que aparece no console?\nprint(7 % 2);", ["1", "3", "3.5"]),
          cards("O que aparece no console?\nprint(2 + 3 * 4);", [
            "14",
            "20",
            "24",
          ]),
          cards("O que aparece no console?\nprint((2 + 3) * 4);", [
            "20",
            "14",
            "24",
          ]),
          cards("Qual é o tipo do resultado de 10 / 2?", [
            "double",
            "int",
            "String",
          ]),
          cards("Qual operador serve para saber se um número é par?", [
            "%",
            "~/",
            "/",
          ]),
          cards(
            "O que aparece no console?\nvar min = 135;\nprint('${min ~/ 60}h ${min % 60}min');",
            ["2h 15min", "2h 25min", "135h 0min"],
          ),
          list("Por que este código não compila?\nint metade = 9 / 2;", [
            "A divisão / dá double, não int",
            "9 não pode ser dividido por 2",
            "Falta um print",
          ]),
          cards("O que aparece no console?\nprint((6 + 7 + 8) / 4);", [
            "5.25",
            "21",
            "7",
          ]),
        ],
      },
      {
        title: "Atribuição e incremento",
        summary: [
          "total += 5 é o mesmo que total = total + 5.",
          "i++ soma 1. i-- tira 1.",
          "??= só guarda se a variável estiver nula.",
        ],
        questions: [
          cards("O que aparece no console?\nvar t = 10;\nt += 5;\nprint(t);", [
            "15",
            "10",
            "5",
          ]),
          cards("O que aparece no console?\nvar v = 20;\nv -= 8;\nprint(v);", [
            "12",
            "28",
            "8",
          ]),
          cards("O que aparece no console?\nvar x = 3;\nx *= 4;\nprint(x);", [
            "12",
            "7",
            "34",
          ]),
          cards(
            "O que aparece no console?\nvar i = 5;\ni++;\ni++;\nprint(i);",
            ["7", "6", "5"],
          ),
          cards("O que aparece no console?\nvar i = 5;\ni--;\nprint(i);", [
            "4",
            "5",
            "6",
          ]),
          cards(
            "O que aparece no console?\nint? n;\nn ??= 8;\nn ??= 3;\nprint(n);",
            ["8", "3", "null"],
          ),
          cards("Qual é o mesmo que total = total + preco?", [
            "total += preco",
            "total =+ preco",
            "total == preco",
          ]),
          cards(
            "O que aparece no console?\nvar a = 2;\nvar b = a;\na = 9;\nprint(b);",
            ["2", "9", "11"],
          ),
          cards(
            "O que aparece no console?\nvar i = 5;\nprint(i++);\nprint(i);",
            ["5, 6", "6, 6", "5, 5"],
          ),
          cards(
            "O que aparece no console?\nvar s = 'a';\ns += 'b';\nprint(s);",
            ["ab", "a", "b"],
          ),
        ],
      },
      {
        title: "Operadores relacionais",
        summary: [
          "== igual. != diferente. > < >= <= comparam.",
          "O resultado é bool: true ou false.",
          "Não confunda: = guarda, == compara.",
        ],
        questions: [
          cards("O que aparece no console?\nprint(5 > 3);", [
            "true",
            "false",
            "5",
          ]),
          cards("O que aparece no console?\nprint(5 == 3);", [
            "false",
            "true",
            "5",
          ]),
          cards("O que aparece no console?\nprint(5 != 3);", [
            "true",
            "false",
            "2",
          ]),
          cards("O que aparece no console?\nvar nota = 6;\nprint(nota >= 6);", [
            "true",
            "false",
            "6",
          ]),
          cards("O que aparece no console?\nprint('ana' == 'Ana');", [
            "false",
            "true",
            "ana",
          ]),
          list("Qual é a diferença entre = e ==?", [
            "= guarda e == compara",
            "= compara e == guarda",
            "Nenhuma, são iguais",
          ]),
          cards("De que tipo é o resultado de uma comparação?", [
            "bool",
            "int",
            "String",
          ]),
          cards("Regra: maior de idade a partir de 18. Qual está certa?", [
            "idade >= 18",
            "idade > 18",
            "idade = 18",
          ]),
          cards(
            "O que aparece no console?\nvar a = 4, b = 2;\nprint(a / b == 2);",
            ["true", "false", "2"],
          ),
          cards("O que aparece no console?\nprint(10 % 5 == 0);", [
            "true",
            "false",
            "0",
          ]),
        ],
      },
      {
        title: "Operadores lógicos",
        summary: [
          "&& (e): os dois verdadeiros. || (ou): pelo menos um. ! (não): inverte.",
          "&& é avaliado antes de ||. Use parênteses para deixar claro.",
          "Se o primeiro lado já decide, o segundo nem é avaliado.",
        ],
        questions: [
          cards("O que aparece no console?\nprint(true && false);", [
            "false",
            "true",
            "null",
          ]),
          cards("O que aparece no console?\nprint(true || false);", [
            "true",
            "false",
            "null",
          ]),
          cards("O que aparece no console?\nprint(!true);", [
            "false",
            "true",
            "null",
          ]),
          cards(
            "O que aparece no console?\nvar idade = 20;\nvar temCnh = false;\nprint(idade >= 18 && temCnh);",
            ["false", "true", "20"],
          ),
          cards(
            "O que aparece no console?\nvar sabado = false;\nvar feriado = true;\nprint(sabado || feriado);",
            ["true", "false", "feriado"],
          ),
          list("Nota de 0 a 10. Qual condição está certa?", [
            "n >= 0 && n <= 10",
            "n >= 0 || n <= 10",
            "0 <= n <= 10",
          ]),
          cards(
            "O campo está vazio ou a nota é inválida. Qual operador une as duas?",
            ["||", "&&", "!"],
          ),
          cards(
            "O que aparece no console?\nvar texto = '';\nprint(!texto.isEmpty);",
            ["false", "true", "''"],
          ),
          cards("O que aparece no console?\nprint(true || false && false);", [
            "true",
            "false",
            "null",
          ]),
          list("Só entra quem tem ingresso e documento. Qual código?", [
            "ingresso && documento",
            "ingresso || documento",
            "!ingresso && documento",
          ]),
        ],
      },
    ],
  },
  {
    title: "Unidade 6 · Decisões",
    description: "Aulas 17 a 20",
    goal: "Fazer o programa escolher caminhos.",
    lessons: [
      {
        title: "if e else",
        summary: [
          "if executa se a condição for verdadeira. else executa se não for.",
          "else if testa outra condição. O primeiro que der certo ganha.",
          "Coloque a condição mais exigente primeiro.",
        ],
        questions: [
          list(
            "O que aparece no console?\nvar n = 7;\nif (n >= 6) {\n  print('Aprovado');\n} else {\n  print('Recuperação');\n}",
            ["Aprovado", "Recuperação", "Aprovado, Recuperação"],
          ),
          cards(
            "O que aparece no console?\nvar n = 4;\nif (n >= 6) {\n  print('Aprovado');\n}\nprint('Fim');",
            ["Fim", "Aprovado, Fim", "Aprovado"],
          ),
          cards(
            "O que aparece no console?\nvar t = 25;\nif (t > 30) {\n  print('Quente');\n} else if (t > 20) {\n  print('Agradável');\n} else {\n  print('Frio');\n}",
            ["Agradável", "Quente", "Frio"],
          ),
          list("Quando o else é executado?", [
            "Quando a condição é falsa",
            "Sempre, depois do if",
            "Quando há um erro",
          ]),
          cards(
            "O que aparece no console?\nvar n = 9;\nif (n >= 6) {\n  print('Bom');\n} else if (n >= 9) {\n  print('Ótimo');\n}",
            ["Bom", "Ótimo", "Bom, Ótimo"],
          ),
          list('Com n = 9, "Ótimo" nunca aparece. Como corrigir?', [
            "Testar n >= 9 antes de n >= 6",
            "Trocar o else if por um comentário",
            "Aumentar a nota para 10",
          ]),
          cards(
            "O que aparece no console?\nvar x = 5;\nif (x % 2 == 0) {\n  print('par');\n} else {\n  print('ímpar');\n}",
            ["ímpar", "par", "5"],
          ),
          cards(
            "O que aparece no console?\nvar a = 3, b = 8;\nif (a > b) {\n  print(a);\n} else {\n  print(b);\n}",
            ["8", "3", "3, 8"],
          ),
          list(
            "Por que este código não compila?\nvar n = 5;\nif (n) {\n  print('ok');\n}",
            [
              "A condição precisa ser bool",
              "O número 5 é ímpar",
              "O print está dentro das chaves",
            ],
          ),
          list("O que as chaves { } marcam no if?", [
            "O bloco que será executado",
            "O comentário do programa",
            "O valor da variável",
          ]),
        ],
      },
      {
        title: "Ternário e valores reserva",
        summary: [
          "condição ? valorSeSim : valorSeNao escolhe entre dois valores.",
          "Bom para casos curtos e muito usado nas telas do Flutter.",
          "Ternário dentro de ternário fica difícil de ler: prefira if.",
        ],
        questions: [
          cards(
            "O que aparece no console?\nvar n = 8;\nprint(n >= 6 ? 'Passou' : 'Não passou');",
            ["Passou", "Não passou", "8"],
          ),
          cards(
            "O que aparece no console?\nvar qtd = 1;\nvar t = qtd == 1 ? 'item' : 'itens';\nprint('$qtd $t');",
            ["1 item", "1 itens", "1"],
          ),
          list("O que vem depois dos dois-pontos no ternário?", [
            "O valor se for falso",
            "O valor se for verdadeiro",
            "A condição",
          ]),
          cards(
            "Complete para mostrar \"Aberto\".\nvar hora = 10;\nvar ok = hora < 18;\nprint(ok ______ 'Aberto' : 'Fechado');",
            ["?", "??", ":"],
          ),
          cards(
            "O que aparece no console?\nvar a = 4, b = 9;\nvar maior = a > b ? a : b;\nprint(maior);",
            ["9", "4", "true"],
          ),
          cards(
            "O que aparece no console?\nString? foto;\nprint(foto == null ? 'sem foto' : foto);",
            ["sem foto", "null", "foto"],
          ),
          list("Há 3 ternários na mesma linha. O que fazer?", [
            "Trocar por if e else",
            "Colocar mais dois",
            "Escrever tudo em maiúsculas",
          ]),
          list("Em qual caso o ternário é boa escolha?", [
            "Escolher entre dois textos",
            "Repetir 10 vezes uma ação",
            "Executar 20 linhas em cada lado",
          ]),
          cards(
            "O que aparece no console?\nvar online = false;\nprint(online ? 'verde' : 'cinza');",
            ["cinza", "verde", "false"],
          ),
          list(
            "Qual código faz o mesmo que \"nome == null ? 'Visitante' : nome\"?",
            [
              "nome ?? 'Visitante'",
              "nome && 'Visitante'",
              "nome + 'Visitante'",
            ],
          ),
        ],
      },
      {
        title: "switch",
        summary: [
          "switch compara um valor com várias opções. default pega o resto.",
          "A forma moderna devolve um valor: var x = switch (y) { 1 => 'a', _ => 'b' };",
          "O _ vale para qualquer outro valor.",
        ],
        questions: [
          cards(
            "O que aparece no console?\nvar op = 2;\nswitch (op) {\n  case 1:\n    print('Novo');\n  case 2:\n    print('Abrir');\n  default:\n    print('Inválido');\n}",
            ["Abrir", "Novo", "Abrir, Inválido"],
          ),
          cards(
            "O que aparece no console?\nvar op = 9;\nswitch (op) {\n  case 1:\n    print('Novo');\n  default:\n    print('Inválido');\n}",
            ["Inválido", "Novo", "9"],
          ),
          list("Quando o default é executado?", [
            "Quando nenhum case combina",
            "Sempre, no começo",
            "Só quando o valor é 1",
          ]),
          cards(
            "O que aparece no console?\nvar dia = 'sab';\nvar tipo = switch (dia) {\n  'sab' || 'dom' => 'folga',\n  _ => 'aula',\n};\nprint(tipo);",
            ["folga", "aula", "sab"],
          ),
          cards(
            "O que aparece no console?\nvar n = 3;\nprint(switch (n) {\n  1 => 'um',\n  2 => 'dois',\n  _ => 'outro',\n});",
            ["outro", "dois", "3"],
          ),
          list("No switch moderno, o que significa _?", [
            "Qualquer outro valor",
            "Valor proibido",
            "Espaço em branco",
          ]),
          list("Quando o switch é melhor que vários if?", [
            "Um valor com muitas opções fixas",
            "Comparar se um número é maior que outro",
            "Repetir uma lista",
          ]),
          cards(
            "O que aparece no console?\nvar nota = 8;\nprint(switch (nota) {\n  >= 9 => 'A',\n  >= 7 => 'B',\n  _ => 'C',\n});",
            ["B", "A", "C"],
          ),
          list("Menu com 5 opções, e o usuário digitou 8. O que tratar?", [
            "O default, com aviso",
            "O case 1, por ser o primeiro",
            "Nada, o app fecha",
          ]),
          list(
            "Por que este código não compila?\nvar n = 2;\nvar t = switch (n) {\n  1 => 'um',\n};",
            [
              "Falta tratar os outros valores",
              "O número 2 devia ser texto",
              "O switch só aceita três casos",
            ],
          ),
        ],
      },
      {
        title: "Praticar decisões",
        summary: [
          "Leia o problema, ache as entradas, a regra e a saída.",
          "Teste os valores da borda: o limite e os vizinhos.",
          "Desconto: até R$ 100, zero. Acima, 10%.",
        ],
        questions: [
          cards(
            "O que aparece no console?\nvar compra = 200;\nvar d = compra > 100 ? 0.1 : 0;\nvar total = compra * (1 - d);\nprint(total.toStringAsFixed(2));",
            ["180.00", "200.00", "20.00"],
          ),
          cards(
            "O que aparece no console?\nvar compra = 100;\nprint(compra > 100 ? 'com' : 'sem');",
            ["sem", "com", "100"],
          ),
          cards("Desconto acima de R$ 100. Quais valores testar?", [
            "100 e 101",
            "10 e 20",
            "500 e 900",
          ]),
          cards(
            "O que aparece no console?\nvar a = 5, b = 5, c = 8;\nif (a == b && b == c) {\n  print('equilátero');\n} else if (a == b || b == c || a == c) {\n  print('isósceles');\n} else {\n  print('escaleno');\n}",
            ["isósceles", "equilátero", "escaleno"],
          ),
          cards(
            "O que aparece no console?\nvar ano = 2028;\nvar bi = ano % 4 == 0 && ano % 100 != 0\n    || ano % 400 == 0;\nprint(bi);",
            ["true", "false", "2028"],
          ),
          cards("Ingresso: até 12 anos paga meia. Qual condição?", [
            "idade <= 12",
            "idade >= 12",
            "idade == 12",
          ]),
          cards(
            "O que aparece no console?\nvar usuario = 'ana', senha = '123';\nif (usuario == 'ana' && senha == '321') {\n  print('Entrou');\n} else {\n  print('Negado');\n}",
            ["Negado", "Entrou", "ana"],
          ),
          list('Por que não dizer "a senha está errada" no login?', [
            "Revela que o usuário existe",
            "A frase fica comprida demais",
            "O Dart não aceita acento",
          ]),
          cards(
            "O que aparece no console?\nvar h = 13;\nprint(h < 12 ? 'Bom dia'\n    : h < 18 ? 'Boa tarde' : 'Boa noite');",
            ["Boa tarde", "Bom dia", "Boa noite"],
          ),
          list("Qual é o primeiro passo para resolver um problema assim?", [
            "Entender entradas, regra e saída",
            "Escrever o código sem ler o texto",
            "Escolher a cor do botão",
          ]),
        ],
      },
    ],
  },
  {
    title: "Unidade 7 · Repetição",
    description: "Aulas 21 a 23",
    goal: "Repetir ações e percorrer listas.",
    lessons: [
      {
        title: "for",
        summary: [
          "for (início; condição; passo) repete enquanto a condição for verdadeira.",
          "Use quando sabe quantas vezes repetir.",
          "Conferir a borda: i < 3 repete com 0, 1 e 2.",
        ],
        questions: [
          cards(
            "O que aparece no console?\nfor (var i = 0; i < 3; i++) {\n  print(i);\n}",
            ["0, 1, 2", "1, 2, 3", "0, 1, 2, 3"],
          ),
          cards(
            "O que aparece no console?\nfor (var i = 1; i <= 3; i++) {\n  print(i * 2);\n}",
            ["2, 4, 6", "1, 2, 3", "2, 4"],
          ),
          cards(
            "O que aparece no console?\nvar s = 0;\nfor (var i = 1; i <= 4; i++) {\n  s += i;\n}\nprint(s);",
            ["10", "4", "6"],
          ),
          cards("Quantas vezes repete?\nfor (var i = 0; i < 5; i++)", [
            "5",
            "4",
            "6",
          ]),
          cards(
            "O que aparece no console?\nfor (var i = 3; i > 0; i--) {\n  print(i);\n}",
            ["3, 2, 1", "1, 2, 3", "3, 2, 1, 0"],
          ),
          cards(
            "O que aparece no console?\nfor (var i = 0; i < 10; i += 4) {\n  print(i);\n}",
            ["0, 4, 8", "0, 4, 8, 12", "4, 8"],
          ),
          cards(
            "O que aparece no console?\nfor (var i = 1; i <= 3; i++) {\n  if (i == 2) continue;\n  print(i);\n}",
            ["1, 3", "1, 2, 3", "2"],
          ),
          cards(
            "O que aparece no console?\nfor (var i = 1; i <= 5; i++) {\n  if (i == 3) break;\n  print(i);\n}",
            ["1, 2", "1, 2, 3", "4, 5"],
          ),
          list("O que faz o break?", [
            "Sai da repetição",
            "Pula só uma volta",
            "Reinicia o contador",
          ]),
          list("Qual parte do for muda o contador?", [
            "A terceira, como i++",
            "A primeira, como i = 0",
            "A segunda, como i < 3",
          ]),
        ],
      },
      {
        title: "while e do while",
        summary: [
          "while testa antes: pode não executar nenhuma vez.",
          "do while executa e depois testa: roda pelo menos uma vez.",
          "Se a condição nunca fica falsa, vira repetição infinita.",
        ],
        questions: [
          cards(
            "O que aparece no console?\nvar n = 3;\nwhile (n > 0) {\n  print(n);\n  n--;\n}",
            ["3, 2, 1", "3, 2, 1, 0", "3"],
          ),
          cards(
            "O que aparece no console?\nvar n = 0;\nwhile (n > 0) {\n  print(n);\n}\nprint('fim');",
            ["fim", "0, fim", "0"],
          ),
          cards(
            "O que aparece no console?\nvar n = 0;\ndo {\n  print(n);\n} while (n > 0);",
            ["0", "Nada", "0, 0"],
          ),
          cards("Qual executa pelo menos uma vez?", [
            "do while",
            "while",
            "for",
          ]),
          cards("Qual é o problema?\nvar n = 1;\nwhile (n > 0) {\n  n++;\n}", [
            "Nunca termina",
            "Nunca começa",
            "n fica negativo",
          ]),
          cards(
            "O que aparece no console?\nvar x = 1;\nwhile (x < 20) {\n  x *= 3;\n}\nprint(x);",
            ["27", "9", "20"],
          ),
          cards(
            "O que aparece no console?\nvar saldo = 10, dias = 0;\nwhile (saldo >= 3) {\n  saldo -= 3;\n  dias++;\n}\nprint('$dias $saldo');",
            ["3 1", "4 1", "3 0"],
          ),
          cards("Pedir a senha até acertar. Qual combina?", [
            "do while",
            "for de 1 a 10",
            "switch",
          ]),
          list("Quando usar while em vez de for?", [
            "Quando não se sabe quantas vezes",
            "Quando são exatamente 10 vezes",
            "Quando não há repetição",
          ]),
          list("O app travou, e o celular esquentou. O que suspeitar?", [
            "Uma repetição infinita",
            "Um texto muito curto",
            "Uma cor clara demais",
          ]),
        ],
      },
      {
        title: "Listas",
        summary: [
          "List guarda vários valores em ordem. A primeira posição é 0.",
          "add, remove, length, contains, isEmpty.",
          "Posição que não existe dá RangeError.",
        ],
        questions: [
          cards(
            "O que aparece no console?\nvar f = ['uva', 'pera', 'kiwi'];\nprint(f[0]);",
            ["uva", "pera", "kiwi"],
          ),
          cards(
            "O que aparece no console?\nvar f = ['uva', 'pera', 'kiwi'];\nprint(f.length);",
            ["3", "2", "kiwi"],
          ),
          cards(
            "O que aparece no console?\nvar f = ['uva'];\nf.add('figo');\nprint(f);",
            ["[uva, figo]", "[figo]", "[figo, uva]"],
          ),
          cards(
            "O que aparece no console?\nvar n = [5, 8, 2];\nn.remove(8);\nprint(n);",
            ["[5, 2]", "[5, 8]", "[8]"],
          ),
          cards(
            "O que aparece no console?\nvar n = [5, 8, 2];\nn.sort();\nprint(n);",
            ["[2, 5, 8]", "[8, 5, 2]", "[5, 8, 2]"],
          ),
          cards(
            "O que aparece no console?\nvar n = [5, 8, 2];\nprint(n.last);",
            ["2", "8", "5"],
          ),
          list("A lista tem 3 itens. O que ocorre com lista[3]?", [
            "Dá RangeError",
            "Mostra o terceiro item",
            "Mostra null",
          ]),
          cards(
            "O que aparece no console?\nvar n = [5, 8];\nprint(n.contains(8));",
            ["true", "false", "1"],
          ),
          list("Qual declaração aceita só textos?", [
            "List<String> nomes = [];",
            "List<int> nomes = [];",
            "String nomes = [];",
          ]),
          cards(
            "O que aparece no console?\nvar t = [];\nprint(t.isEmpty ? 'vazia' : 'cheia');",
            ["vazia", "cheia", "[]"],
          ),
        ],
      },
      {
        title: "for-in, forEach e map",
        summary: [
          "for (var x in lista) passa por cada item. forEach recebe uma função.",
          "map transforma cada item. toList() volta a ser lista.",
          "No Flutter, map transforma dados em widgets.",
        ],
        questions: [
          cards(
            "O que aparece no console?\nfor (var c in ['A', 'B']) {\n  print(c);\n}",
            ["A, B", "0, 1", "[A, B]"],
          ),
          cards(
            "O que aparece no console?\n[1, 2].forEach((n) => print(n * 10));",
            ["10, 20", "1, 2", "30"],
          ),
          cards(
            "O que aparece no console?\nvar d = [1, 2, 3].map((n) => n * 2);\nprint(d.toList());",
            ["[2, 4, 6]", "[1, 2, 3]", "12"],
          ),
          list("O que faz o map na lista?", [
            "Transforma cada item",
            "Apaga os itens repetidos",
            "Ordena os itens",
          ]),
          cards(
            "O que aparece no console?\nvar s = 0;\nfor (var n in [4, 6]) {\n  s += n;\n}\nprint(s / 4);",
            ["2.5", "10", "5"],
          ),
          cards(
            "O que aparece no console?\nvar p = [3, 8, 5].where((n) => n > 4);\nprint(p.toList());",
            ["[8, 5]", "[3]", "[true, true]"],
          ),
          cards("O que faz o where?", [
            "Filtra os itens",
            "Mostra a posição",
            "Soma os itens",
          ]),
          cards(
            "O que aparece no console?\nvar n = ['Ana', 'Leo'];\nprint(n.join(' e '));",
            ["Ana e Leo", "Ana, Leo", "[Ana, Leo]"],
          ),
          list("Por que usar toList() depois do map no Flutter?", [
            "children espera uma lista",
            "O map apaga os textos",
            "O toList muda a cor",
          ]),
          cards(
            "O que aparece no console?\nvar maior = 0;\nfor (var n in [7, 12, 9]) {\n  if (n > maior) maior = n;\n}\nprint(maior);",
            ["12", "9", "28"],
          ),
        ],
      },
    ],
  },
  {
    title: "Unidade 8 · Funções e mapas",
    description: "Aulas 24 e 25",
    goal: "Organizar o código em funções e guardar dados com nome.",
    lessons: [
      {
        title: "Funções",
        summary: [
          "Função: bloco com nome, que recebe dados e pode devolver um resultado com return.",
          "void: não devolve nada. => devolve direto, em uma linha.",
          "Escreva o tipo do retorno antes do nome.",
        ],
        questions: [
          cards(
            "O que aparece no console?\nint dobro(int n) {\n  return n * 2;\n}\n\nvoid main() {\n  print(dobro(4));\n}",
            ["8", "4", "42"],
          ),
          cards(
            "O que aparece no console?\nint soma(int a, int b) => a + b;\n\nvoid main() {\n  print(soma(2, 5));\n}",
            ["7", "25", "a + b"],
          ),
          list("O que significa void?", [
            "A função não devolve valor",
            "A função está vazia por erro",
            "A função é secreta",
          ]),
          list("O que faz o return?", [
            "Devolve o resultado e sai da função",
            "Volta ao começo do programa",
            "Mostra o valor na tela",
          ]),
          cards(
            "O que aparece no console?\nvoid ola(String n) {\n  print('Oi, $n');\n}\n\nvoid main() {\n  ola('Bia');\n  ola('Leo');\n}",
            ["Oi, Bia, Oi, Leo", "Oi, Bia", "Bia, Leo"],
          ),
          list('Qual função é igual a "int d(int n) { return n * 2; }"?', [
            "int d(int n) => n * 2;",
            "void d(int n) => n * 2;",
            "int d() => n * 2;",
          ]),
          cards(
            "O que aparece no console?\nString nivel(int p) {\n  if (p >= 100) return 'ouro';\n  return 'prata';\n}\n\nvoid main() {\n  print(nivel(80));\n}",
            ["prata", "ouro", "80"],
          ),
          list("Por que usar funções?", [
            "Reaproveitar e organizar o código",
            "Deixar o app com mais telas",
            "Evitar usar variáveis",
          ]),
          list(
            "Por que este código não compila?\nint dobro(int n) => n * 2;\n\nvoid main() {\n  print(dobro('4'));\n}",
            [
              "A função espera int, não texto",
              "O número 4 é pequeno demais",
              "Falta a palavra void na função",
            ],
          ),
          list(
            "A função calcula, mas esqueci de usar o resultado. O que ocorre?",
            [
              "O valor se perde",
              "O app mostra o valor sozinho",
              "O Dart pergunta o que fazer",
            ],
          ),
        ],
      },
      {
        title: "Parâmetros",
        summary: [
          "Nomeados ficam entre { } e são chamados pelo nome: criar(nome: 'Ana').",
          "required obriga a informar. Também dá para definir um valor padrão.",
          "O Flutter usa parâmetros nomeados o tempo todo.",
        ],
        questions: [
          cards(
            "O que aparece no console?\nvoid oi({String nome = 'visitante'}) {\n  print('Oi, $nome');\n}\n\nvoid main() {\n  oi();\n}",
            ["Oi, visitante", "Oi, null", "Oi,"],
          ),
          cards(
            "O que aparece no console?\nvoid oi({String nome = 'visitante'}) {\n  print('Oi, $nome');\n}\n\nvoid main() {\n  oi(nome: 'Rui');\n}",
            ["Oi, Rui", "Oi, visitante", "Oi, nome"],
          ),
          list("O que faz o required?", [
            "Obriga a informar o parâmetro",
            "Deixa o parâmetro opcional",
            "Muda o tipo para texto",
          ]),
          list(
            "Por que este código não compila?\nint area({required int l, required int c}) {\n  return l * c;\n}\n\nvoid main() {\n  print(area(l: 3));\n}",
            [
              "Faltou informar o c",
              "O l devia ser um texto",
              "Falta um return no main",
            ],
          ),
          cards(
            "O que aparece no console?\nint area({required int l, required int c}) {\n  return l * c;\n}\n\nvoid main() {\n  print(area(c: 5, l: 3));\n}",
            ["15", "53", "8"],
          ),
          list("Nos parâmetros nomeados, a ordem importa?", [
            "Não, o nome identifica cada um",
            "Sim, sempre na ordem alfabética",
            "Sim, do maior para o menor",
          ]),
          cards("Em Text('Oi', style: estilo), qual é o parâmetro nomeado?", [
            "style",
            "'Oi'",
            "Text",
          ]),
          cards(
            "O que aparece no console?\nint pot(int b, [int e = 2]) {\n  var r = 1;\n  for (var i = 0; i < e; i++) r *= b;\n  return r;\n}\n\nvoid main() {\n  print('${pot(5)} ${pot(2, 3)}');\n}",
            ["25 8", "10 6", "5 8"],
          ),
          list("Os colchetes em [int e = 2] indicam o quê?", [
            "Parâmetro opcional pela posição",
            "Lista com um número só dentro",
            "Parâmetro obrigatório",
          ]),
          list("Função com 7 parâmetros em ordem. O que melhora a leitura?", [
            "Usar parâmetros nomeados",
            "Usar nomes com uma letra",
            "Tirar os tipos",
          ]),
        ],
      },
      {
        title: "Escopo e funções anônimas",
        summary: [
          "Variável criada dentro de { } só existe ali.",
          "Função anônima: sem nome, passada para outra. Ex.: onPressed: () { ... }.",
          "Variável fora das funções é vista por todas: use com cuidado.",
        ],
        questions: [
          list("O que é escopo?", [
            "Onde a variável pode ser usada",
            "O tamanho da tela do app",
            "O nome do arquivo",
          ]),
          list(
            "Por que este código não compila?\nvoid main() {\n  if (true) {\n    var x = 5;\n  }\n  print(x);\n}",
            [
              "x só existe dentro do if",
              "O valor 5 é pequeno demais",
              "O if precisa de else",
            ],
          ),
          cards(
            "O que aparece no console?\nvar x = 1;\n\nvoid muda() {\n  x = 7;\n}\n\nvoid main() {\n  muda();\n  print(x);\n}",
            ["7", "1", "8"],
          ),
          cards(
            "O que aparece no console?\nvar x = 1;\n\nvoid muda() {\n  var x = 7;\n  x++;\n}\n\nvoid main() {\n  muda();\n  print(x);\n}",
            ["1", "7", "8"],
          ),
          cards("O que é uma função anônima?", [
            "Função sem nome",
            "Função sem autor",
            "Função com erro",
          ]),
          list("O que é isso?\nonPressed: () {\n  print('clicou');\n}", [
            "Função executada ao tocar",
            "Texto do botão",
            "Comentário do código",
          ]),
          cards(
            "O que aparece no console?\nvoid repetir(int n, Function f) {\n  for (var i = 0; i < n; i++) f();\n}\n\nvoid main() {\n  repetir(2, () => print('oi'));\n}",
            ["oi, oi", "oi", "2"],
          ),
          list(
            "Duas funções têm uma variável chamada total. Uma muda a outra?",
            [
              "Não, cada uma tem a sua",
              "Sim, o nome é o mesmo",
              "Sim, a segunda vence",
            ],
          ),
          list("Muitas variáveis globais causam o quê?", [
            "Dificuldade de saber quem mudou o valor",
            "O app fica mais rápido em todos os celulares",
            "O Dart cria novas telas",
          ]),
          list("onPressed: salvar e onPressed: salvar(). Qual está certo?", [
            "salvar, sem parênteses",
            "salvar(), com parênteses",
            "Os dois fazem igual",
          ]),
        ],
      },
      {
        title: "Mapas e enums",
        summary: [
          "Map guarda pares de chave e valor: {'nome': 'Ana', 'idade': 16}.",
          "mapa['chave'] lê. Chave que não existe devolve null.",
          "enum: lista fixa de opções. JSON vira Map em Dart.",
        ],
        questions: [
          cards(
            "O que aparece no console?\nvar a = {'nome': 'Ana', 'idade': 16};\nprint(a['nome']);",
            ["Ana", "nome", "16"],
          ),
          cards(
            "O que aparece no console?\nvar a = {'nome': 'Ana'};\nprint(a['email']);",
            ["null", "email", "Ana"],
          ),
          cards(
            "O que aparece no console?\nvar p = {'pão': 1};\np['pão'] = 3;\np['bolo'] = 2;\nprint(p.length);",
            ["2", "3", "1"],
          ),
          cards(
            "O que aparece no console?\nvar p = {'pão': 1};\nprint(p.containsKey('bolo'));",
            ["false", "true", "null"],
          ),
          cards(
            "O que aparece no console?\nvar e = {'a': 1, 'b': 2};\ne.remove('a');\nprint(e);",
            ["{b: 2}", "{a: 1}", "{a: null, b: 2}"],
          ),
          cards("O que guarda pares de chave e valor?", [
            "Map",
            "List",
            "bool",
          ]),
          cards(
            "O que aparece no console?\nenum Status { aberto, feito }\n\nvoid main() {\n  var s = Status.feito;\n  print(s.name);\n}",
            ["feito", "aberto", "1"],
          ),
          list("Para que serve um enum?", [
            "Limitar as opções possíveis",
            "Contar os itens da tela",
            "Guardar senhas",
          ]),
          cards("Qual estrutura combina com os dados de um contato?", [
            "Map ou classe",
            "bool",
            "int",
          ]),
          cards(
            "O que aparece no console?\nvar l = [\n  {'n': 'Ana', 'v': 3},\n  {'n': 'Leo', 'v': 5},\n];\nprint(l[1]['n']);",
            ["Leo", "Ana", "5"],
          ),
        ],
      },
    ],
  },
  {
    title: "Unidade 9 · Código assíncrono",
    description: "Aula 26",
    goal: "Esperar respostas demoradas sem travar o aplicativo.",
    lessons: [
      {
        title: "Future",
        summary: [
          "Future: promessa de um valor que chega depois, como dados da internet.",
          "Enquanto espera, o app continua respondendo.",
          "Future.delayed espera um tempo antes de seguir.",
        ],
        questions: [
          list("O que é um Future?", [
            "Valor que vai chegar depois",
            "Versão futura do Flutter",
            "Data de entrega do app",
          ]),
          list("Qual tarefa costuma devolver um Future?", [
            "Buscar dados na internet",
            "Somar dois números",
            "Criar uma variável",
          ]),
          list("Por que não travar a tela durante a espera?", [
            "O usuário acha que o app parou",
            "A bateria carrega mais rápido",
            "O texto fica torto",
          ]),
          cards(
            "O que aparece no console?\nFuture.delayed(\n  Duration(milliseconds: 50),\n  () => print('B'),\n);\nprint('A');",
            ["A, B", "B, A", "A"],
          ),
          list("No código com Future.delayed, por que A veio antes de B?", [
            "O programa não ficou parado esperando",
            "A letra A vem antes no alfabeto do Dart",
            "O B tinha um erro",
          ]),
          list("O que significa Future<String>?", [
            "Um texto que chega depois",
            "Uma lista de textos",
            "Um texto muito longo",
          ]),
          list("O que mostrar na tela enquanto os dados não chegam?", [
            "Um indicador de carregamento",
            "Uma tela branca sem aviso",
            "Um erro vermelho",
          ]),
          cards("Quais podem ser os resultados de um Future?", [
            "Sucesso ou erro",
            "Só sucesso",
            "Só erro",
          ]),
          list("Ler um arquivo grande do aparelho deve ser como?", [
            "Assíncrono",
            "Com a tela travada",
            "Impossível",
          ]),
          list('Como se diz em Dart "espere 2 segundos"?', [
            "Duration(seconds: 2)",
            "Time.wait('2 s')",
            "wait 2",
          ]),
        ],
      },
      {
        title: "async e await",
        summary: [
          "async marca a função que espera. await espera o Future e entrega o valor.",
          "await só funciona dentro de função async.",
          "A função async sempre devolve um Future.",
        ],
        questions: [
          cards(
            "O que aparece no console?\nFuture<int> buscar() async {\n  return 42;\n}\n\nvoid main() async {\n  print(await buscar());\n}",
            ["42", "Future", "null"],
          ),
          list("O que faz o await?", [
            "Espera o Future terminar",
            "Cancela a função em uso",
            "Repete a chamada",
          ]),
          list("Onde o await pode ser usado?", [
            "Dentro de função async",
            "Em qualquer lugar do código",
            "Só no pubspec.yaml",
          ]),
          cards(
            "O que aparece no console?\nFuture<void> tarefa() async {\n  await Future.delayed(Duration.zero);\n  print('tarefa');\n}\n\nvoid main() async {\n  await tarefa();\n  print('fim');\n}",
            ["tarefa, fim", "fim, tarefa", "fim"],
          ),
          cards(
            "O que aparece no console?\nFuture<void> tarefa() async {\n  await Future.delayed(Duration.zero);\n  print('tarefa');\n}\n\nvoid main() {\n  tarefa();\n  print('fim');\n}",
            ["fim, tarefa", "tarefa, fim", "fim"],
          ),
          list(
            "Por que este código não compila?\nint buscar() async {\n  return 5;\n}",
            [
              "O retorno deve ser Future<int>",
              "O número 5 não pode voltar",
              "Falta um await no return",
            ],
          ),
          list(
            "Esqueci o await e apareceu \"Instance of 'Future'\". O que houve?",
            [
              "Usei a promessa, não o valor",
              "O valor veio em outro idioma",
              "O celular ficou sem memória",
            ],
          ),
          list("Duas buscas que não dependem uma da outra. O que ajuda?", [
            "Esperar as duas juntas com Future.wait",
            "Fazer uma hoje e a outra amanhã",
            "Tirar o async",
          ]),
          cards(
            "O que aparece no console?\nvoid main() async {\n  var r = await Future.wait([\n    Future.value(2),\n    Future.value(3),\n  ]);\n  print(r);\n}",
            ["[2, 3]", "5", "2"],
          ),
          cards("Função que usa await deve ter qual palavra?", [
            "async",
            "void",
            "static",
          ]),
        ],
      },
      {
        title: "Erros: try, catch e finally",
        summary: [
          "try tenta. catch trata o erro. finally executa sempre.",
          "Trate o que pode falhar: internet, arquivo, conversão.",
          "Mostre ao usuário uma mensagem que ele entenda.",
        ],
        questions: [
          cards(
            "O que aparece no console?\ntry {\n  int.parse('x');\n  print('ok');\n} catch (e) {\n  print('inválido');\n}",
            ["inválido", "ok", "ok, inválido"],
          ),
          cards(
            "O que aparece no console?\ntry {\n  print('A');\n} finally {\n  print('B');\n}",
            ["A, B", "A", "B"],
          ),
          list("Quando o finally é executado?", [
            "Com erro ou sem erro",
            "Só quando há erro",
            "Só quando dá certo",
          ]),
          cards(
            "O que aparece no console?\ntry {\n  int.parse('x');\n} on FormatException {\n  print('formato');\n} catch (e) {\n  print('outro');\n}",
            ["formato", "outro", "formato, outro"],
          ),
          list('Para que serve "on FormatException"?', [
            "Tratar só esse tipo de erro",
            "Criar um tipo de erro novo",
            "Desligar os avisos",
          ]),
          list("O que faz o throw?", [
            "Lança um erro",
            "Joga a variável fora",
            "Fecha o app sem avisar",
          ]),
          cards(
            "O que aparece no console?\nint sacar(int s, int v) {\n  if (v > s) throw 'sem saldo';\n  return s - v;\n}\n\nvoid main() {\n  try {\n    print(sacar(10, 50));\n  } catch (e) {\n    print(e);\n  }\n}",
            ["sem saldo", "-40", "10"],
          ),
          list("Qual mensagem é melhor para o usuário?", [
            "Sem internet. Tente de novo",
            "SocketException: errno 7",
            "Algo aconteceu",
          ]),
          list("catch vazio, sem fazer nada. Qual é o problema?", [
            "O erro fica escondido",
            "O app fica colorido demais",
            "O Dart apaga o try",
          ]),
          list("O await falhou por falta de internet. Como tratar?", [
            "Colocar o await dentro do try",
            "Colocar dois await seguidos",
            "Tirar o async da função",
          ]),
        ],
      },
    ],
  },
  {
    title: "Unidade 10 · Dart orientado a objetos",
    description: "Aulas 27 a 30",
    goal: "Criar classes para representar as coisas do aplicativo.",
    lessons: [
      {
        title: "Classes e objetos",
        summary: [
          "Classe: molde. Objeto: criado a partir dela. Em Dart não precisa de new.",
          "Atributos guardam dados. Métodos fazem ações.",
          "Tudo no Flutter é classe: Text('Oi') cria um objeto.",
        ],
        questions: [
          list("O que é uma classe?", [
            "Molde para criar objetos",
            "Sala com 40 variáveis",
            "Tipo de número",
          ]),
          cards(
            "O que aparece no console?\nclass Livro {\n  String titulo = 'Iracema';\n}\n\nvoid main() {\n  var l = Livro();\n  print(l.titulo);\n}",
            ["Iracema", "titulo", "Livro"],
          ),
          cards(
            "O que aparece no console?\nclass Conta {\n  int saldo = 0;\n  void depositar(int v) {\n    saldo += v;\n  }\n}\n\nvoid main() {\n  var c = Conta();\n  c.depositar(30);\n  c.depositar(20);\n  print(c.saldo);\n}",
            ["50", "20", "0"],
          ),
          list("O que é um método?", [
            "Função dentro da classe",
            "Variável fora da classe",
            "Nome do arquivo",
          ]),
          cards(
            "O que aparece no console?\nclass Gato {\n  String nome = '';\n}\n\nvoid main() {\n  var a = Gato()..nome = 'Mimi';\n  var b = Gato()..nome = 'Tom';\n  print('${a.nome} ${b.nome}');\n}",
            ["Mimi Tom", "Tom Tom", "Mimi Mimi"],
          ),
          list("É preciso escrever new para criar um objeto em Dart?", [
            "Não, é opcional e pouco usado",
            "Sim, sem new não compila",
            "Sim, menos no Flutter",
          ]),
          list("Em Text('Oi'), o que está sendo criado?", [
            "Um objeto da classe Text",
            "Uma variável do tipo Oi",
            "Um comentário",
          ]),
          list("Para um app de tarefas, qual classe faz sentido?", [
            "Tarefa, com título e se foi feita",
            "Celular, com marca e preço",
            "Dia, com sol e chuva",
          ]),
          cards("Como se escreve o nome de uma classe em Dart?", [
            "MinhaTarefa",
            "minha_tarefa",
            "minhatarefa",
          ]),
          list("Dois objetos da mesma classe têm o mesmo saldo sempre?", [
            "Não, cada um guarda o seu",
            "Sim, a classe é uma só",
            "Sim, até o app fechar",
          ]),
        ],
      },
      {
        title: "Construtores",
        summary: [
          "Construtor: executado ao criar o objeto. Tarefa(this.titulo) já guarda o valor.",
          "Com { } vira nomeado: Tarefa({required this.titulo}).",
          "Construtor nomeado: Tarefa.vazia().",
        ],
        questions: [
          cards(
            "O que aparece no console?\nclass Aluno {\n  String nome;\n  Aluno(this.nome);\n}\n\nvoid main() {\n  print(Aluno('Davi').nome);\n}",
            ["Davi", "nome", "Aluno"],
          ),
          list('O que faz "this.nome" no construtor?', [
            "Guarda o valor recebido no atributo",
            "Mostra o nome na tela do celular",
            "Cria uma cópia da classe",
          ]),
          cards(
            "O que aparece no console?\nclass Produto {\n  final String nome;\n  final double preco;\n  Produto({required this.nome,\n      this.preco = 9.9});\n}\n\nvoid main() {\n  var p = Produto(nome: 'Lápis');\n  print('${p.nome} ${p.preco}');\n}",
            ["Lápis 9.9", "Lápis null", "9.9 Lápis"],
          ),
          cards(
            "O que aparece no console?\nclass Ponto {\n  int x, y;\n  Ponto(this.x, this.y);\n  Ponto.origem() : x = 0, y = 0;\n}\n\nvoid main() {\n  var p = Ponto.origem();\n  print('${p.x},${p.y}');\n}",
            ["0,0", "x,y", "null,null"],
          ),
          list("Ponto.origem() é um exemplo de quê?", [
            "Construtor nomeado",
            "Atributo privado",
            "Variável global",
          ]),
          list(
            "Por que este código não compila?\nclass Aluno {\n  String nome;\n}",
            [
              "nome precisa receber um valor",
              "A classe precisa ter dois atributos",
              "String não pode ficar em classe",
            ],
          ),
          cards(
            "O que aparece no console?\nclass Tarefa {\n  String t;\n  bool feita;\n  Tarefa(this.t, [this.feita = false]);\n}\n\nvoid main() {\n  print(Tarefa('Ler').feita);\n}",
            ["false", "true", "Ler"],
          ),
          list("Quando o construtor é executado?", [
            "Ao criar o objeto",
            "Ao fechar o app",
            "A cada print",
          ]),
          list("Atributo final em uma classe quer dizer o quê?", [
            "Não muda depois de criado",
            "É o último da lista",
            "Só aparece no fim",
          ]),
          list("Qual chamada combina com Tarefa({required this.titulo})?", [
            "Tarefa(titulo: 'Ler')",
            "Tarefa('Ler')",
            "Tarefa.titulo('Ler')",
          ]),
        ],
      },
      {
        title: "Encapsulamento",
        summary: [
          "Nome com _ no começo é privado do arquivo (biblioteca).",
          "get lê e set altera com regra.",
          "Protege os dados: ninguém põe valor inválido direto.",
        ],
        questions: [
          list("Como deixar um atributo privado em Dart?", [
            "Começar o nome com _",
            "Escrever private antes",
            "Pôr o nome em maiúsculas",
          ]),
          cards(
            "O que aparece no console?\nclass Conta {\n  double _saldo = 50.5;\n  double get saldo => _saldo;\n}\n\nvoid main() {\n  print(Conta().saldo);\n}",
            ["50.5", "_saldo", "0"],
          ),
          cards(
            "O que aparece no console?\nclass Aluno {\n  int _nota = 0;\n  int get nota => _nota;\n  set nota(int n) {\n    if (n >= 0 && n <= 10) _nota = n;\n  }\n}\n\nvoid main() {\n  var a = Aluno();\n  a.nota = 8;\n  a.nota = 50;\n  print(a.nota);\n}",
            ["8", "50", "0"],
          ),
          list(
            "O set nota só aceita de 0 a 10. O que ocorre com a.nota = 50?",
            [
              "O valor é ignorado e a nota não muda",
              "A nota vira 50 mesmo assim",
              "A nota vira 10",
            ],
          ),
          list("O _ protege em relação a quê?", [
            "A outros arquivos",
            "À linha de baixo",
            "Ao próprio método da classe",
          ]),
          cards("Para que serve o get?", [
            "Ler um valor",
            "Baixar um pacote",
            "Apagar o objeto",
          ]),
          cards(
            "O que aparece no console?\nclass Ret {\n  int l, a;\n  Ret(this.l, this.a);\n  int get area => l * a;\n}\n\nvoid main() {\n  print(Ret(4, 5).area);\n}",
            ["20", "9", "45"],
          ),
          list("int get area => l * a; guarda o valor da área?", [
            "Não, calcula quando é lido",
            "Sim, para sempre no aparelho",
            "Sim, em um arquivo",
          ]),
          list("Saldo público, que qualquer tela altera. Qual é o risco?", [
            "Ficar com valor inválido",
            "Ficar com valor certo demais",
            "O saldo mudar de cor",
          ]),
          list("Qual é a vantagem de um set com regra?", [
            "A validação fica em um lugar só",
            "O código roda sem internet",
            "O atributo deixa de existir",
          ]),
        ],
      },
      {
        title: "Herança e telas",
        summary: [
          "extends: a classe herda da outra. super chama a parte da mãe.",
          "@override: substitui um método herdado.",
          "Toda tela Flutter faz isso: class Home extends StatelessWidget.",
        ],
        questions: [
          cards(
            "O que aparece no console?\nclass Animal {\n  String som() => '...';\n}\n\nclass Cao extends Animal {\n  @override\n  String som() => 'Au';\n}\n\nvoid main() {\n  print(Cao().som());\n}",
            ["Au", "...", "Cao"],
          ),
          list("O que faz o extends?", [
            "Herda de outra classe",
            "Aumenta a tela do app",
            "Cria um arquivo",
          ]),
          list("O que indica @override?", [
            "Está substituindo um método herdado",
            "O método está com erro",
            "O método é o mais importante",
          ]),
          cards(
            "O que aparece no console?\nclass Pessoa {\n  String nome;\n  Pessoa(this.nome);\n}\n\nclass Prof extends Pessoa {\n  String area;\n  Prof(super.nome, this.area);\n}\n\nvoid main() {\n  var p = Prof('Lia', 'Web');\n  print('${p.nome} ${p.area}');\n}",
            ["Lia Web", "Web Lia", "Prof Web"],
          ),
          list("O que faz super.nome no construtor?", [
            "Envia o valor para a classe mãe",
            "Deixa o nome em destaque",
            "Cria outro atributo na filha",
          ]),
          cards('Em "class Home extends StatelessWidget", quem é a mãe?', [
            "StatelessWidget",
            "Home",
            "class",
          ]),
          cards("Qual método toda tela StatelessWidget substitui?", [
            "build",
            "print",
            "main",
          ]),
          cards(
            "O que aparece no console?\nabstract class Forma {\n  double area();\n}\n\nclass Quad implements Forma {\n  double l;\n  Quad(this.l);\n  @override\n  double area() => l * l;\n}\n\nvoid main() {\n  print(Quad(1.5).area());\n}",
            ["2.25", "1.5", "3"],
          ),
          list("Dá para criar um objeto de uma classe abstract?", [
            "Não, ela só serve de base",
            "Sim, mas só um por app",
            "Sim, com a palavra new",
          ]),
          list(
            "O que aparece no console?\nclass Item {\n  String nome;\n  Item(this.nome);\n  @override\n  String toString() => 'Item $nome';\n}\n\nvoid main() {\n  print(Item('pão'));\n}",
            ["Item pão", "Instance of 'Item'", "pão"],
          ),
        ],
      },
      {
        title: "Modelo de dados do app",
        summary: [
          "Classe de modelo: representa um dado, como Tarefa ou Contato.",
          "toMap transforma o objeto em Map para gravar. fromMap faz o caminho de volta.",
          "Você vai usar isso no banco e na internet.",
        ],
        questions: [
          cards(
            "O que aparece no console?\nclass Tarefa {\n  String titulo;\n  Tarefa(this.titulo);\n  Map<String, Object> toMap() =>\n      {'titulo': titulo};\n}\n\nvoid main() {\n  print(Tarefa('Ler').toMap());\n}",
            ["{titulo: Ler}", "Ler", "[titulo, Ler]"],
          ),
          list(
            "O que aparece no console?\nclass Tarefa {\n  String titulo;\n  Tarefa(this.titulo);\n  Tarefa.fromMap(Map m)\n      : titulo = m['titulo'];\n}\n\nvoid main() {\n  var t = Tarefa.fromMap(\n      {'titulo': 'Estudar'});\n  print(t.titulo);\n}",
            ["Estudar", "titulo", "{titulo: Estudar}"],
          ),
          list("Para que serve o toMap?", [
            "Preparar o objeto para gravar",
            "Mostrar o objeto no mapa da cidade",
            "Apagar o objeto",
          ]),
          list("Para que serve o fromMap?", [
            "Criar o objeto a partir do banco",
            "Enviar o app para a loja",
            "Mudar o nome da classe",
          ]),
          cards(
            "O que aparece no console?\nclass Tarefa {\n  bool feita = false;\n  void alternar() => feita = !feita;\n}\n\nvoid main() {\n  var t = Tarefa();\n  t.alternar();\n  print(t.feita);\n}",
            ["true", "false", "feita"],
          ),
          list("O que é melhor para representar um contato?", [
            "Uma classe Contato",
            "Quatro listas separadas",
            "Uma frase com tudo junto",
          ]),
          list('O SQLite não tem bool. Como gravar "feita"?', [
            "1 para sim e 0 para não",
            "Como uma foto",
            "Não dá para gravar",
          ]),
          cards(
            "O que aparece no console?\nvar l = [\n  {'t': 'A', 'f': true},\n  {'t': 'B', 'f': false},\n];\nvar p = l.where((m) => m['f'] == false);\nprint(p.length);",
            ["1", "2", "0"],
          ),
          list("Onde guardar a classe Tarefa no projeto?", [
            "Em um arquivo próprio, em lib",
            "Dentro do AndroidManifest",
            "Na área de trabalho",
          ]),
          list("Mudou o nome da chave só no toMap. O que ocorre?", [
            "O fromMap não acha o dado",
            "O banco corrige o nome",
            "Nada, chave é enfeite",
          ]),
        ],
      },
    ],
  },
  {
    title: "Unidade 11 · Preparar o Flutter",
    description: "Aulas 31, 32 e 36",
    goal: "Instalar, criar o primeiro projeto e usar o hot reload.",
    lessons: [
      {
        title: "Instalar e conferir",
        summary: [
          "Instale o Flutter SDK, o Android Studio (com o SDK do Android) e a extensão no editor.",
          "flutter doctor mostra o que falta.",
          "Pasta sem espaço nem acento evita problemas.",
        ],
        questions: [
          cards("Qual comando mostra o que falta no ambiente?", [
            "flutter doctor",
            "flutter hospital",
            "dart check-up",
          ]),
          list("O flutter doctor mostrou um X no Android. O que fazer?", [
            "Ler a mensagem e seguir a orientação",
            "Formatar o computador inteiro",
            "Ignorar, X quer dizer certo",
          ]),
          list("Qual comando aceita as licenças do Android?", [
            "flutter doctor --android-licenses",
            "flutter accept --all-the-terms",
            "flutter pay licenses",
          ]),
          list("Onde é melhor instalar o Flutter?", [
            "C:\\dev\\flutter",
            "C:\\Área de Trabalho\\meu flutter",
            "Na lixeira",
          ]),
          list("O que é a variável PATH do sistema?", [
            "Lista de pastas onde achar programas",
            "Endereço da pasta da escola na rede",
            "Senha do Flutter",
          ]),
          list('"flutter não é reconhecido como comando." O que falta?', [
            "Pôr a pasta bin do Flutter no PATH",
            "Reiniciar a internet da casa",
            "Comprar a versão completa",
          ]),
          list("Por que instalar o Android Studio mesmo usando VS Code?", [
            "Traz o SDK e o emulador do Android",
            "O VS Code não abre arquivos de texto",
            "É obrigatório por lei",
          ]),
          list("Qual comando mostra a versão instalada?", [
            "flutter --version",
            "flutter idade",
            "flutter quando",
          ]),
          cards("Qual comando atualiza o Flutter?", [
            "flutter upgrade",
            "flutter maior",
            "flutter novo",
          ]),
          list(
            "Computadores da turma com versões diferentes. O que pode ocorrer?",
            [
              "O código funciona em um e falha em outro",
              "A turma aprende duas linguagens",
              "Nada, versão é só um número",
            ],
          ),
        ],
      },
      {
        title: "Criar o projeto",
        summary: [
          "flutter create meu_app cria o projeto. O nome usa letras minúsculas e _.",
          "lib/main.dart: código. pubspec.yaml: nome, versão e pacotes. android e ios: partes de cada sistema.",
          "flutter run executa.",
        ],
        questions: [
          list("Qual comando cria um projeto?", [
            "flutter create meu_app",
            "flutter new-app",
            "dart start meu_app",
          ]),
          cards("Qual nome de projeto é válido?", [
            "lista_compras",
            "Lista Compras",
            "1lista-compras",
          ]),
          cards("Em qual arquivo fica o código principal?", [
            "lib/main.dart",
            "pubspec.yaml",
            "README.md",
          ]),
          list("Em qual arquivo ficam os pacotes usados?", [
            "pubspec.yaml",
            "main.dart",
            "AndroidManifest.xml",
          ]),
          cards("Qual comando executa o app?", [
            "flutter run",
            "flutter play",
            "flutter go",
          ]),
          list("Qual comando adiciona um pacote?", [
            "flutter pub add http",
            "flutter baixar http",
            "dart copy http",
          ]),
          cards("Onde procurar pacotes do Dart e do Flutter?", [
            "pub.dev",
            "play.google.com",
            "flutter.zip",
          ]),
          list(
            "O pubspec.yaml deu erro depois que mexi nos espaços. Por quê?",
            [
              "No YAML, o recuo faz parte da regra",
              "O arquivo só aceita letras maiúsculas",
              "Espaço é proibido no YAML",
            ],
          ),
          list(
            "O que runApp faz?\nvoid main() {\n  runApp(const MeuApp());\n}",
            [
              "Inicia o app com esse widget",
              "Instala o app na loja",
              "Cria um arquivo chamado MeuApp",
            ],
          ),
          list("Antes de adotar um pacote, o que conferir?", [
            "Atualização recente, nota e licença",
            "Se o nome é fácil de falar",
            "Se foi o primeiro da lista",
          ]),
        ],
      },
      {
        title: "Emulador, celular e hot reload",
        summary: [
          "Emulador: criado no Device Manager do Android Studio.",
          "Celular: ative as opções do desenvolvedor e a depuração USB.",
          "r faz hot reload (mantém os dados). R faz hot restart (recomeça).",
        ],
        questions: [
          list("Onde se cria um emulador?", [
            "No Device Manager",
            "Na Google Play",
            "No pubspec.yaml",
          ]),
          list("O que ativar no celular para testar pelo cabo?", [
            "Depuração USB",
            "Modo avião",
            "Economia de bateria",
          ]),
          list("Como aparecem as opções do desenvolvedor no Android?", [
            "Tocando 7 vezes no número da versão",
            "Desligando o aparelho 7 vezes",
            "Ligando para a operadora",
          ]),
          cards("Qual tecla faz o hot reload no terminal?", ["r", "q", "x"]),
          cards("Qual tecla faz o hot restart?", ["R", "r", "h"]),
          cards(
            "O contador estava em 5 e fiz hot reload. Qual é o valor agora?",
            ["5", "0", "1"],
          ),
          cards(
            "O contador estava em 5 e fiz hot restart. Qual é o valor agora?",
            ["0", "5", "6"],
          ),
          list(
            "Mudei a função main() e o hot reload não mostrou. O que fazer?",
            ["Hot restart", "Comprar outro cabo", "Apagar o main"],
          ),
          list(
            "O emulador está muito lento no computador da escola. O que usar?",
            [
              "Um celular pelo cabo USB",
              "Dois emuladores ao mesmo tempo",
              "Uma foto do app",
            ],
          ),
          cards("Qual comando lista os aparelhos disponíveis?", [
            "flutter devices",
            "flutter phones",
            "flutter list",
          ]),
        ],
      },
      {
        title: "O import do Material",
        summary: [
          "Material: os componentes no estilo do Google. Cupertino: no estilo da Apple.",
          "Projetos novos (Flutter 3.50) usam import 'package:material_ui/material_ui.dart'.",
          "Livros e vídeos usam 'package:flutter/material.dart': ainda funciona, com aviso de que é antigo.",
        ],
        questions: [
          list("O que é o Material?", [
            "Componentes no estilo do Google",
            "Tecido usado na capinha",
            "Lista de peças do celular",
          ]),
          list("O que é o Cupertino?", [
            "Componentes no estilo da Apple",
            "Versão paga do Flutter para lojas",
            "Tipo de banco de dados",
          ]),
          list("Qual import um projeto novo usa no Flutter 3.50?", [
            "package:material_ui/material_ui.dart",
            "package:android/android.dart",
            "package:google/telas.dart",
          ]),
          list(
            "O vídeo de 2023 usa package:flutter/material.dart. O que pensar?",
            [
              "É o caminho antigo, ainda funciona",
              "É de outra linguagem de programação",
              "É um vírus no projeto",
            ],
          ),
          list('O que quer dizer "deprecated"?', [
            "Antigo: funciona, mas será trocado",
            "Proibido: nunca mais funciona",
            "Novo: acabou de ser criado",
          ]),
          list("Qual comando ajuda a trocar código antigo pelo novo?", [
            "dart fix --apply",
            "dart delete old",
            "flutter doctor --new",
          ]),
          list("O que ocorre sem importar o Material?", [
            "Text e Scaffold não são reconhecidos",
            "O app fica sem ícone na loja",
            "O celular fica em preto e branco",
          ]),
          list("Para que serve o MaterialApp?", [
            "Base do app: tema, título e rotas",
            "Botão para comprar o app",
            "Lista de materiais escolares",
          ]),
          cards(
            "O que falta?\nrunApp(const MaterialApp(\n  ______: Text('Oi'),\n));",
            ["home", "casa", "main"],
          ),
          list("Aviso amarelo no editor é o mesmo que erro vermelho?", [
            "Não, o app ainda pode rodar",
            "Sim, os dois impedem o app",
            "Sim, muda só a cor",
          ]),
        ],
      },
    ],
  },
  {
    title: "Unidade 12 · Widgets, layout e estado",
    description: "Aulas 33 a 35",
    goal: "Montar telas e fazer a interface reagir.",
    lessons: [
      {
        title: "A árvore de widgets",
        summary: [
          "Um widget fica dentro do outro. child: um filho. children: vários.",
          "StatelessWidget: não muda sozinho. build devolve o que aparece.",
          "Se a árvore cresceu demais, separe em widgets menores.",
        ],
        questions: [
          cards("Quantos filhos aceita o parâmetro child?", [
            "Um",
            "Vários",
            "Nenhum",
          ]),
          cards("Quantos filhos aceita o parâmetro children?", [
            "Vários",
            "Só um",
            "Exatamente dois",
          ]),
          cards(
            "Qual widget é filho do Center?\nCenter(\n  child: Text('Oi'),\n)",
            ["Text", "Center", "child"],
          ),
          list("O que o Center faz?", [
            "Centraliza o filho",
            "Aumenta o filho",
            "Esconde o filho",
          ]),
          list("O que o método build devolve?", [
            "O widget que aparece na tela",
            "O número de telas do app",
            "O arquivo instalado",
          ]),
          list("Para que serve o StatelessWidget?", [
            "Partes que não guardam mudanças",
            "Partes que mudam a cada toque",
            "Partes que ninguém vê",
          ]),
          cards(
            "Qual palavra completa a tela?\nclass Ola extends StatelessWidget {\n  const Ola({super.key});\n  @override\n  Widget ______(BuildContext context) {\n    return const Text('Olá');\n  }\n}",
            ["build", "main", "print"],
          ),
          list("O build ficou com 300 linhas. O que fazer?", [
            "Separar em widgets menores",
            "Escrever tudo em uma linha",
            "Apagar os textos",
          ]),
          cards("Column usa child ou children?", [
            "children",
            "child",
            "Os dois juntos",
          ]),
          list("Para que serve a vírgula no fim de cada parâmetro?", [
            "O formatador alinha melhor o código",
            "O app fica mais rápido",
            "É obrigatória para compilar",
          ]),
        ],
      },
      {
        title: "Linhas e colunas",
        summary: [
          "Column: um embaixo do outro. Row: lado a lado. Stack: um sobre o outro.",
          "mainAxisAlignment: eixo principal. crossAxisAlignment: o outro eixo.",
          "Expanded ocupa o espaço que sobra.",
        ],
        questions: [
          cards("Qual widget põe um item embaixo do outro?", [
            "Column",
            "Row",
            "Stack",
          ]),
          cards("Qual widget põe itens lado a lado?", [
            "Row",
            "Column",
            "Center",
          ]),
          cards("Qual widget põe um item sobre o outro?", [
            "Stack",
            "Row",
            "Column",
          ]),
          list(
            "Como os textos aparecem?\nRow(\n  children: [Text('A'), Text('B')],\n)",
            ["A e B lado a lado", "A em cima e B embaixo", "B sobre A"],
          ),
          list("Na Column, qual é o eixo principal?", [
            "O vertical",
            "O horizontal",
            "O da profundidade",
          ]),
          list("O que centraliza os itens na vertical em uma Column?", [
            "mainAxisAlignment",
            "crossAxisAlignment",
            "textAlign",
          ]),
          list("O que faz MainAxisAlignment.spaceBetween?", [
            "Espalha, com espaço entre os itens",
            "Junta todos os itens no meio",
            "Remove os espaços",
          ]),
          list(
            "O que faz o Expanded?\nRow(\n  children: [\n    Expanded(child: TextField()),\n    Icon(Icons.search),\n  ],\n)",
            [
              "O campo ocupa o espaço que sobra",
              "O ícone fica do tamanho da tela",
              "O campo desaparece",
            ],
          ),
          list("Faixa amarela e preta na tela. O que ela indica?", [
            "O conteúdo não coube (overflow)",
            "O app está em manutenção",
            "A bateria está fraca",
          ]),
          list("A Column não cabe na tela com o teclado aberto. O que usar?", [
            "SingleChildScrollView",
            "Outra Column dentro dela",
            "Letras em negrito",
          ]),
        ],
      },
      {
        title: "Estado: StatefulWidget",
        summary: [
          "Estado: dado que muda e afeta a tela, como um contador.",
          "StatefulWidget guarda o estado. setState avisa que mudou, e o build roda de novo.",
          "Sem setState, o valor muda, mas a tela não.",
        ],
        questions: [
          list("O que é estado em um app?", [
            "Dado que muda e afeta a tela",
            "Ceará, Bahia ou Piauí",
            "Nome do programador",
          ]),
          cards("Qual widget guarda dados que mudam?", [
            "StatefulWidget",
            "StatelessWidget",
            "SizedBox",
          ]),
          list("O que faz o setState?", [
            "Avisa que o dado mudou e redesenha",
            "Salva o dado no banco de dados",
            "Fecha a tela atual",
          ]),
          list("Mudei a variável sem setState. O que ocorre?", [
            "O valor muda, mas a tela não",
            "A tela muda, mas o valor não",
            "O app é desinstalado",
          ]),
          list(
            "O que falta para a tela mostrar o novo valor?\nonPressed: () {\n  contador++;\n}",
            [
              "Colocar dentro de setState",
              "Trocar ++ por --",
              "Escrever print(contador)",
            ],
          ),
          list(
            "O que ocorre ao tocar?\nonPressed: () {\n  setState(() {\n    contador += 2;\n  });\n}",
            [
              "Soma 2 e atualiza a tela",
              "Soma 2 e não mostra nada",
              "Volta para zero",
            ],
          ),
          list("Onde fica a variável do contador?", [
            "Na classe State",
            "Dentro do método build",
            "No pubspec.yaml",
          ]),
          list("Se o contador for criado dentro do build, o que ocorre?", [
            "Volta ao valor inicial a cada redesenho",
            "Aumenta sozinho a cada segundo",
            "Fica salvo para sempre",
          ]),
          list("Qual destes é estado?", [
            "Se a caixinha está marcada",
            "O nome fixo do app no topo",
            "O ícone que nunca muda",
          ]),
          list("Quando usar StatelessWidget?", [
            "Quando nada muda ali dentro",
            "Quando há um contador na tela",
            "Quando o usuário digita",
          ]),
        ],
      },
      {
        title: "Primeira navegação",
        summary: [
          "Navigator empilha telas. push abre uma nova. pop volta.",
          "MaterialPageRoute diz qual tela abrir.",
          "A AppBar mostra a seta de voltar sozinha.",
        ],
        questions: [
          list("O que faz o Navigator.push?", [
            "Abre uma nova tela por cima",
            "Apaga a tela atual para sempre",
            "Fecha o app",
          ]),
          list("O que faz o Navigator.pop?", [
            "Volta para a tela anterior",
            "Abre uma janela de propaganda",
            "Reinicia o celular",
          ]),
          list("As telas ficam organizadas como?", [
            "Em pilha: a última fica por cima",
            "Em círculo, sem começo nem fim",
            "Em ordem alfabética",
          ]),
          cards("Abri A, depois B, depois C e fiz pop. Qual tela aparece?", [
            "B",
            "A",
            "C",
          ]),
          list(
            "O que falta?\nNavigator.push(\n  context,\n  MaterialPageRoute(\n    builder: (context) => ______,\n  ),\n);",
            ["const TelaDetalhe()", "'TelaDetalhe'", "Navigator.pop"],
          ),
          list("Preciso criar o botão de voltar na AppBar?", [
            "Não, ele aparece sozinho",
            "Sim, sempre à mão, em cada tela",
            "Sim, com uma foto",
          ]),
          list("O que é uma rota?", [
            "O caminho para uma tela",
            "O cabo que liga o celular",
            "A cor do tema",
          ]),
          list("O que é o context?", [
            "A posição do widget na árvore",
            "O texto que aparece na tela",
            "A versão do Flutter",
          ]),
          list("Dei pop na primeira tela do app. O que pode ocorrer?", [
            "Sair do app ou ficar tela preta",
            "Abrir a segunda tela sozinha",
            "Ganhar uma tela nova",
          ]),
          list("Tela de detalhe do produto: o que fazer ao terminar?", [
            "pop para voltar à lista",
            "push da lista de novo",
            "Desligar o celular",
          ]),
        ],
      },
    ],
  },
  {
    title: "Unidade 13 · Container, texto, botão e campo",
    description: "Aulas 37 a 40",
    goal: "Usar os widgets mais comuns de uma tela.",
    lessons: [
      {
        title: "Container",
        summary: [
          "Caixa com largura, altura, cor, margem, preenchimento e borda.",
          "padding: espaço por dentro. margin: espaço por fora.",
          "Use color ou decoration, nunca os dois juntos.",
        ],
        questions: [
          list("Para que serve o Container?", [
            "Criar uma caixa com cor e espaços",
            "Guardar arquivos do usuário",
            "Abrir outra tela",
          ]),
          cards("Qual é o espaço de dentro da caixa?", [
            "padding",
            "margin",
            "width",
          ]),
          cards("Qual é o espaço de fora da caixa?", [
            "margin",
            "padding",
            "color",
          ]),
          list("O que faz EdgeInsets.all(16)?", [
            "16 de espaço nos quatro lados",
            "16 caixas na mesma tela",
            "Letra de tamanho 16",
          ]),
          list("O que faz EdgeInsets.symmetric(horizontal: 20)?", [
            "20 na esquerda e na direita",
            "20 em cima e 20 embaixo",
            "20 só na esquerda",
          ]),
          list("Onde se define canto arredondado?", [
            "Na decoration, com borderRadius",
            "No child, com um texto redondo",
            "No margin, com redondo",
          ]),
          list(
            "Qual é o problema?\nContainer(\n  color: Colors.red,\n  decoration: BoxDecoration(),\n)",
            [
              "Não pode usar os dois juntos",
              "Falta um texto na caixa",
              "Vermelho não existe no Flutter",
            ],
          ),
          list("Só preciso de um espaço de 20 entre dois textos. O que usar?", [
            "SizedBox(height: 20)",
            "Text com 20 espaços",
            "Outra tela",
          ]),
          cards(
            "Só preciso de espaço por dentro. Qual widget é mais simples?",
            ["Padding", "Stack", "ListView"],
          ),
          cards(
            "Qual é a largura da caixa?\nContainer(\n  width: 120,\n  height: 60,\n  color: Colors.green,\n)",
            ["120", "60", "180"],
          ),
        ],
      },
      {
        title: "Text",
        summary: [
          "Text mostra texto. style: TextStyle(fontSize, fontWeight, color).",
          "textAlign alinha. maxLines e overflow controlam textos longos.",
          "Evite tamanho fixo exagerado: o usuário pode aumentar a letra do celular.",
        ],
        questions: [
          cards("Qual parâmetro define a aparência do texto?", [
            "style",
            "look",
            "format",
          ]),
          cards("Qual opção deixa o texto em negrito?", [
            "FontWeight.bold",
            "FontSize.big",
            "TextAlign.bold",
          ]),
          cards("Qual opção define o tamanho da letra?", [
            "fontSize: 24",
            "size: '24px'",
            "fontWeight: 24",
          ]),
          list("Qual opção centraliza o texto?", [
            "textAlign: TextAlign.center",
            "style: TextStyle.center",
            "align: meio",
          ]),
          list("O que faz TextOverflow.ellipsis?", [
            "Mostra ... se o texto não couber",
            "Repete o texto até preencher",
            "Traduz o texto",
          ]),
          cards("O que aparece se nome = 'Ana'?\nText('Oi, $nome')", [
            "Oi, Ana",
            "Oi, $nome",
            "Oi, nome",
          ]),
          cards("Como mostrar um número inteiro n no Text?", [
            "Text('$n')",
            "Text(n)",
            "Text(int n)",
          ]),
          list("Por que Text(5) dá erro?", [
            "O Text espera um texto (String)",
            "O número 5 é pequeno demais",
            "Falta a cor do texto",
          ]),
          list("Título de notícia muito longo em uma lista. O que usar?", [
            "maxLines: 2 com reticências",
            "fontSize: 2 para caber tudo",
            "Um Text para cada letra",
          ]),
          list(
            "O usuário aumentou a letra do celular, e o texto cortou. O que rever?",
            [
              "Alturas fixas das caixas",
              "A cor do ícone do app",
              "O nome da variável",
            ],
          ),
        ],
      },
      {
        title: "Botões",
        summary: [
          "ElevatedButton e FilledButton: ação principal. OutlinedButton: secundária. TextButton: discreta.",
          "IconButton: só ícone. onPressed: o que fazer ao tocar.",
          "onPressed: null deixa o botão desativado.",
        ],
        questions: [
          cards("Qual botão serve para a ação principal?", [
            "FilledButton",
            "TextButton",
            "Um Text comum",
          ]),
          cards("Qual botão tem só contorno?", [
            "OutlinedButton",
            "FilledButton",
            "IconButton",
          ]),
          cards("Qual botão é só texto, discreto?", [
            "TextButton",
            "ElevatedButton",
            "FilledButton",
          ]),
          cards("Qual botão mostra só um ícone?", [
            "IconButton",
            "TextButton",
            "OutlinedButton",
          ]),
          cards("Qual parâmetro define o que ocorre ao tocar?", [
            "onPressed",
            "onTouch",
            "whenClick",
          ]),
          cards("Qual parâmetro põe o texto dentro do botão?", [
            "child",
            "label2",
            "text",
          ]),
          cards(
            "O que aparece escrito no botão?\nFilledButton(\n  onPressed: () => print('ok'),\n  child: const Text('Salvar'),\n)",
            ["Salvar", "ok", "FilledButton"],
          ),
          cards(
            "O que aparece no console ao tocar em Salvar?\nFilledButton(\n  onPressed: () => print('ok'),\n  child: const Text('Salvar'),\n)",
            ["ok", "Salvar", "print"],
          ),
          cards("Como deixar um botão desativado?", [
            "onPressed: null",
            "onPressed: 'não'",
            "child: null",
          ]),
          list("Qual texto de botão é melhor?", [
            "Salvar contato",
            "OK",
            "Clique aqui para continuar o processo",
          ]),
        ],
      },
      {
        title: "TextField",
        summary: [
          "Campo de digitação. TextEditingController lê e altera o texto.",
          "decoration: InputDecoration(labelText: 'Nome'). keyboardType escolhe o teclado.",
          "Libere o controller no dispose.",
        ],
        questions: [
          cards("Qual widget serve para digitar?", [
            "TextField",
            "Text",
            "TextButton",
          ]),
          list("O que lê o texto digitado?", [
            "O TextEditingController",
            "O MaterialApp da tela",
            "O SizedBox",
          ]),
          cards("Como pegar o texto do controller?", [
            "controller.text",
            "controller.read",
            "controller.get()",
          ]),
          cards("De que tipo é controller.text?", ["String", "int", "double"]),
          list("Qual opção abre o teclado numérico?", [
            "keyboardType: TextInputType.number",
            "decoration: InputDecoration.number",
            "obscureText: true",
          ]),
          list("Qual opção esconde a senha digitada?", [
            "obscureText: true",
            "hidden: 'sim'",
            "maxLines: 0",
          ]),
          list("Onde se coloca o rótulo do campo?", [
            "labelText, no InputDecoration",
            "title, no Scaffold da tela",
            "name, no TextField",
          ]),
          list("O que faz controller.clear()?", [
            "Apaga o texto do campo",
            "Fecha a tela do formulário",
            "Salva o texto",
          ]),
          list("Onde liberar o controller?", [
            "No método dispose",
            "No método main",
            "No pubspec.yaml",
          ]),
          list(
            'O usuário digitou "7,5". double.tryParse devolve null. Como resolver?',
            [
              "Trocar a vírgula por ponto antes",
              "Pedir que ele digite por extenso",
              "Somar 7 com 5",
            ],
          ),
        ],
      },
      {
        title: "Montar um formulário simples",
        summary: [
          "Campo, botão e texto de resultado: a base de muitos apps.",
          "Leia o controller, converta, calcule e mostre com setState.",
          "Trate campo vazio e texto inválido.",
        ],
        questions: [
          list("Qual é a ordem ao tocar em Calcular?", [
            "Ler, converter, calcular, mostrar",
            "Mostrar, calcular, ler, converter",
            "Converter, fechar, abrir, ler",
          ]),
          list(
            "O que este código evita?\nfinal n = double.tryParse(ctrl.text);\nif (n == null) {\n  setState(() => msg = 'Digite um número');\n  return;\n}",
            [
              "O app quebrar com texto inválido",
              "O usuário digitar o número certo",
              "O teclado abrir",
            ],
          ),
          cards(
            "Qual é o resultado mostrado se o usuário digitar 8?\nfinal n = int.parse(ctrl.text);\nsetState(() => msg = 'Dobro: ${n * 2}');",
            ["Dobro: 16", "Dobro: 88", "Dobro: 8"],
          ),
          list("Onde a variável msg deve ficar?", [
            "Na classe State",
            "Dentro do onPressed",
            "No arquivo README",
          ]),
          list("Como fechar o teclado depois de calcular?", [
            "FocusScope.of(context).unfocus()",
            "Keyboard.of(context).close()",
            "Navigator.push",
          ]),
          list("Campo vazio e o usuário tocou em Calcular. O que mostrar?", [
            "Aviso do que falta preencher",
            "O resultado igual a zero",
            "Nada, sem aviso",
          ]),
          cards("Qual widget dá espaço em volta do formulário?", [
            "Padding",
            "Stack",
            "Icon",
          ]),
          list("O teclado cobriu o botão. O que ajuda?", [
            "SingleChildScrollView",
            "Um segundo teclado",
            "Diminuir a senha",
          ]),
          list("Como dar um valor inicial ao campo?", [
            "TextEditingController(text: 'Ana')",
            "TextField(valorInicial: 'Ana')",
            "Text(inicial: 'Ana')",
          ]),
          cards("Dois campos, nome e idade. Quantos controllers?", [
            "2",
            "1",
            "0",
          ]),
        ],
      },
    ],
  },
  {
    title: "Unidade 14 · Listas na tela",
    description: "Aulas 41 a 44",
    goal: "Mostrar muitos itens com rolagem.",
    lessons: [
      {
        title: "ListView",
        summary: [
          "ListView: coluna com rolagem. Bom para poucos itens.",
          "ListTile: linha pronta com leading, title, subtitle e trailing.",
          "Card e Divider ajudam a separar.",
        ],
        questions: [
          list("Qual é a diferença entre Column e ListView?", [
            "O ListView tem rolagem",
            "A Column tem rolagem",
            "O ListView só aceita um item",
          ]),
          list("O que é o ListTile?", [
            "Linha pronta para listas",
            "Piso da tela inicial",
            "Botão de excluir",
          ]),
          cards("O que fica à esquerda no ListTile?", [
            "leading",
            "trailing",
            "subtitle",
          ]),
          cards("O que fica à direita no ListTile?", [
            "trailing",
            "leading",
            "title",
          ]),
          cards(
            "O que aparece em destaque?\nListTile(\n  leading: Icon(Icons.person),\n  title: Text('Ana'),\n  subtitle: Text('Turma DDS'),\n)",
            ["Ana", "Turma DDS", "person"],
          ),
          cards("Qual parâmetro trata o toque no ListTile?", [
            "onTap",
            "onList",
            "pressed",
          ]),
          cards("Qual widget desenha uma linha entre os itens?", [
            "Divider",
            "Spacer",
            "Padding",
          ]),
          cards("Qual widget cria um cartão com sombra?", [
            "Card",
            "Center",
            "Row",
          ]),
          list("ListView dentro de Column deu erro de altura. O que fazer?", [
            "Colocar o ListView em um Expanded",
            "Trocar os textos por números",
            "Apagar a Column e o app",
          ]),
          list("Tenho 5 opções fixas de menu. ListView simples serve?", [
            "Sim, são poucos itens",
            "Não, exige no mínimo mil itens",
            "Não, só aceita imagens",
          ]),
        ],
      },
      {
        title: "Lista horizontal",
        summary: [
          "scrollDirection: Axis.horizontal faz rolar para o lado.",
          "Precisa de altura definida: coloque em um SizedBox.",
          "Boa para categorias, fotos e destaques.",
        ],
        questions: [
          list("Qual opção faz a lista rolar para o lado?", [
            "scrollDirection: Axis.horizontal",
            "scrollMode: Axis.lado",
            "direction: 'lado'",
          ]),
          cards("A lista horizontal sumiu ou deu erro. O que faltou?", [
            "Definir a altura",
            "Definir o idioma",
            "Definir a senha",
          ]),
          cards("Qual widget define a altura da lista?", [
            "SizedBox",
            "Text",
            "Divider",
          ]),
          list("Qual uso combina com lista horizontal?", [
            "Categorias no topo da loja",
            "Texto longo de uma notícia",
            "Formulário de cadastro",
          ]),
          cards(
            "Qual é a altura da lista?\nSizedBox(\n  height: 120,\n  child: ListView(\n    scrollDirection: Axis.horizontal,\n    children: [Text('A'), Text('B')],\n  ),\n)",
            ["120", "2", "A tela toda"],
          ),
          list("Como o usuário percebe que há mais itens ao lado?", [
            "O último item aparece cortado",
            "Por uma mensagem de erro",
            "Desligando a tela",
          ]),
          list("Cada item precisa de 100 de largura. Onde definir?", [
            "No Container de cada item",
            "No nome da variável da lista",
            "No pubspec.yaml",
          ]),
          cards("Qual é o valor normal de scrollDirection?", [
            "Axis.vertical",
            "Axis.horizontal",
            "Axis.none",
          ]),
          list(
            "Lista horizontal com 40 informações importantes. Qual é o risco?",
            [
              "O usuário não ver a maioria",
              "O usuário ver tudo de uma vez",
              "O celular virar sozinho",
            ],
          ),
          list("Lista horizontal dentro de uma vertical funciona?", [
            "Sim, com altura definida",
            "Não, o Flutter proíbe",
            "Só em iPhone",
          ]),
        ],
      },
      {
        title: "ListView.builder",
        summary: [
          "Cria os itens conforme aparecem na tela: ótimo para listas grandes.",
          "itemCount: quantos. itemBuilder: como montar cada um, pelo index.",
          "index começa em 0.",
        ],
        questions: [
          list("Qual é a vantagem do ListView.builder?", [
            "Monta só o que aparece na tela",
            "Mostra tudo sem precisar rolar",
            "Dispensa a lista de dados",
          ]),
          list("O que o itemCount define?", [
            "A quantidade de itens",
            "A cor de fundo dos itens",
            "O primeiro item",
          ]),
          list("O que o itemBuilder faz?", [
            "Monta o item de cada posição",
            "Conta quantos itens faltam",
            "Apaga os itens antigos",
          ]),
          cards(
            "O que aparece na primeira linha?\nfinal nomes = ['Bia', 'Leo'];\nListView.builder(\n  itemCount: nomes.length,\n  itemBuilder: (context, i) =>\n      Text(nomes[i]),\n)",
            ["Bia", "Leo", "0"],
          ),
          list("Esqueci o itemCount em uma lista de 3 nomes. O que ocorre?", [
            "Erro ao passar do último item",
            "Aparecem só os dois primeiros",
            "A lista fica em ordem",
          ]),
          list("Lista com 5 mil contatos. Qual usar?", [
            "ListView.builder",
            "Column com 5 mil textos",
            "Row",
          ]),
          cards("O que i vale no terceiro item?", ["2", "3", "1"]),
          list("Qual cria separadores entre os itens?", [
            "ListView.separated",
            "ListView.divided",
            "ListView.lines",
          ]),
          list(
            "O que aparece na linha de i = 0?\nitemBuilder: (context, i) =>\n    Text('${i + 1}. ${nomes[i]}')",
            [
              "1. e o primeiro nome",
              "0. e o primeiro nome",
              "1. e o segundo nome",
            ],
          ),
          list("A lista está vazia. O que mostrar?", [
            "Uma mensagem: nenhum item ainda",
            "Uma tela branca sem nada",
            "O número zero gigante",
          ]),
        ],
      },
      {
        title: "Adicionar e remover itens",
        summary: [
          "Mudou a lista? Use setState para redesenhar.",
          "add inclui, removeAt(i) tira pela posição, insert(0, x) põe no começo.",
          "Peça confirmação ou ofereça desfazer ao excluir.",
        ],
        questions: [
          list(
            "O que falta para a lista aparecer atualizada?\nonPressed: () {\n  itens.add(ctrl.text);\n}",
            [
              "setState em volta do add",
              "Um segundo add",
              "Trocar add por print",
            ],
          ),
          cards(
            "O que aparece no console?\nvar l = ['a', 'b', 'c'];\nl.removeAt(1);\nprint(l);",
            ["[a, c]", "[b, c]", "[a, b]"],
          ),
          cards(
            "O que aparece no console?\nvar l = ['b'];\nl.insert(0, 'a');\nprint(l);",
            ["[a, b]", "[b, a]", "[a]"],
          ),
          list("Depois de adicionar, o que fazer com o campo?", [
            "Limpar com ctrl.clear()",
            "Deixar o texto para repetir",
            "Fechar o app",
          ]),
          list("O usuário tocou em adicionar com o campo vazio. O que fazer?", [
            "Não adicionar e avisar",
            "Adicionar uma linha em branco",
            "Apagar a lista",
          ]),
          list("Fechei o app e a lista sumiu. Por quê?", [
            "Estava só na memória",
            "O Android apaga listas à noite",
            "O setState falhou",
          ]),
          list("Como fazer a lista continuar depois de fechar?", [
            "Salvar em um banco ou arquivo",
            "Usar uma lista maior",
            "Não fechar o app nunca",
          ]),
          cards(
            "O que aparece no console?\nvar l = [3, 1, 2];\nl.sort((a, b) => b.compareTo(a));\nprint(l);",
            ["[3, 2, 1]", "[1, 2, 3]", "[3, 1, 2]"],
          ),
          list("Para que serve a key em cada item da lista?", [
            "Identificar o item quando a lista muda",
            "Trancar o item com uma senha do usuário",
            "Mudar a cor do item",
          ]),
          cards("Excluiu sem querer. O que um bom app oferece?", [
            "Desfazer",
            "Uma bronca",
            "Nada",
          ]),
        ],
      },
    ],
  },
  {
    title: "Unidade 15 · App Álcool ou Gasolina",
    description: "Aulas 45 a 47",
    goal: "Construir o primeiro app completo.",
    lessons: [
      {
        title: "A regra do app",
        summary: [
          "Divida o preço do álcool pelo da gasolina.",
          "Até 0,7: o álcool compensa. Acima: gasolina.",
          "É uma regra aproximada: depende do consumo do carro.",
        ],
        questions: [
          list("Qual é a conta do app?", [
            "álcool ÷ gasolina",
            "gasolina + álcool",
            "álcool x gasolina",
          ]),
          cards("Álcool a R$ 3,50 e gasolina a R$ 5,00. Quanto dá a divisão?", [
            "0,7",
            "1,4",
            "8,5",
          ]),
          cards("Álcool a R$ 3,50 e gasolina a R$ 5,00. O que compensa?", [
            "Álcool",
            "Gasolina",
            "Nenhum",
          ]),
          cards("Álcool a R$ 4,80 e gasolina a R$ 6,00. O que compensa?", [
            "Gasolina",
            "Álcool",
            "Tanto faz",
          ]),
          cards(
            "O que aparece no console?\nvar a = 4.2, g = 6.5;\nprint(a / g <= 0.7 ? 'Álcool' : 'Gasolina');",
            ["Álcool", "Gasolina", "0.7"],
          ),
          list("Por que o limite é cerca de 70%?", [
            "O carro costuma render menos com álcool",
            "O posto dá 70% de desconto no álcool",
            "O tanque tem 70 litros",
          ]),
          list("A regra vale igual para todo carro?", [
            "Não, depende do consumo de cada um",
            "Sim, para todos, sem exceção",
            "Só para motos",
          ]),
          list("Quais são as entradas do app?", [
            "Preço do álcool e da gasolina",
            "Placa, cor e modelo do carro",
            "Nome do posto",
          ]),
          list("Qual é a saída?", [
            "Qual combustível compensa",
            "O valor do carro",
            "O caminho até o posto",
          ]),
          cards(
            "O que aparece no console?\nprint((4.0 / 6.4).toStringAsFixed(3));",
            ["0.625", "0.62", "1.600"],
          ),
        ],
      },
      {
        title: "A tela do app",
        summary: [
          "Column com imagem, dois TextField, botão e resultado.",
          "Teclado numérico e rótulo claro.",
          "Tela muda depois do cálculo: StatefulWidget.",
        ],
        questions: [
          cards("Que tipo de widget é a tela, se o resultado muda?", [
            "StatefulWidget",
            "StatelessWidget",
            "SizedBox",
          ]),
          cards("Quantos TextField a tela precisa?", ["2", "1", "3"]),
          list("Qual teclado usar nos preços?", [
            "Numérico com decimal",
            "Teclado de e-mail",
            "De texto comum",
          ]),
          list("Qual rótulo é mais claro?", [
            "Preço do álcool (R$)",
            "Valor número um",
            "Digite",
          ]),
          cards(
            "O que falta?\nTextField(\n  ______: ctrlAlcool,\n  keyboardType:\n    TextInputType.numberWithOptions(\n      decimal: true),\n)",
            ["controller", "child", "title"],
          ),
          cards("Qual widget organiza os itens de cima para baixo?", [
            "Column",
            "Row",
            "Stack",
          ]),
          list("Onde mostrar o resultado?", [
            "Em um Text abaixo do botão",
            "No nome do app",
            "No console, para o usuário",
          ]),
          cards("O que envolve a tela para dar espaço nas bordas?", [
            "Padding",
            "Divider",
            "IconButton",
          ]),
          list("O que ocorre se a Column não couber em um celular pequeno?", [
            "Aparece a faixa de overflow",
            "O celular aumenta a tela",
            "A Column vira Row",
          ]),
          list("Qual texto combina com o botão?", [
            "Calcular",
            "Enviar para o servidor",
            "Sim",
          ]),
        ],
      },
      {
        title: "O cálculo e os cuidados",
        summary: [
          "Troque vírgula por ponto, use tryParse e confira se é maior que zero.",
          "Separe a regra em uma função: fica fácil de testar.",
          "Teste valores na borda de 0,7.",
        ],
        questions: [
          cards(
            "O que aparece no console?\ndouble? ler(String s) =>\n    double.tryParse(s.replaceAll(',', '.'));\n\nvoid main() {\n  print(ler('5,49'));\n}",
            ["5.49", "null", "549"],
          ),
          list("Por que replaceAll(',', '.')?", [
            "O Dart usa ponto no decimal",
            "A vírgula ocupa mais espaço",
            "O posto só usa ponto",
          ]),
          cards(
            "O que aparece no console?\nString melhor(double a, double g) =>\n    a / g <= 0.7 ? 'Álcool' : 'Gasolina';\n\nvoid main() {\n  print(melhor(4.9, 6.2));\n}",
            ["Gasolina", "Álcool", "0.79"],
          ),
          list("Gasolina igual a zero. Qual é o problema?", [
            "Divisão por zero dá resultado sem sentido",
            "O posto passou a dar gasolina de graça",
            "O teclado não tem o zero",
          ]),
          list("Por que separar a regra em uma função?", [
            "Testar sem precisar abrir a tela",
            "Deixar o app com mais arquivos",
            "Esconder a regra do usuário",
          ]),
          list(
            "O que este código faz?\nif (a == null || g == null || g <= 0) {\n  setState(() => res = 'Confira os preços');\n  return;\n}",
            [
              "Avisa e para se houver valor inválido",
              "Calcula mesmo com valor inválido",
              "Fecha o app",
            ],
          ),
          cards("Quais valores testam a borda de 0,7 com gasolina a R$ 10?", [
            "7,00 e 7,01",
            "1,00 e 2,00",
            "20,00 e 30,00",
          ]),
          list("O usuário quer comparar outro posto. O que oferecer?", [
            "Botão para limpar os campos",
            "Reinstalar o app a cada posto",
            "Trocar de celular",
          ]),
          cards(
            "O resultado não apareceu, mas o console mostra certo. O que faltou?",
            ["setState", "Internet", "Um ícone"],
          ),
          list("O que acrescentar em uma versão 2?", [
            "O consumo do próprio carro",
            "Uma senha de 20 letras",
            "Mais 10 telas vazias",
          ]),
        ],
      },
    ],
  },
  {
    title: "Unidade 16 · Toques e Scaffold",
    description: "Aulas 48 a 55",
    goal: "Reagir a gestos e montar a estrutura completa da tela.",
    lessons: [
      {
        title: "GestureDetector",
        summary: [
          "Detecta gestos em qualquer widget: onTap, onDoubleTap, onLongPress, arrastar.",
          "InkWell faz o mesmo toque com efeito visual de onda.",
          "Gesto escondido precisa de outra forma de fazer a ação.",
        ],
        questions: [
          list("Para que serve o GestureDetector?", [
            "Detectar gestos em qualquer widget",
            "Detectar gestos com a câmera",
            "Desenhar uma mão na tela",
          ]),
          cards("Qual evento é um toque simples?", [
            "onTap",
            "onLongPress",
            "onDoubleTap",
          ]),
          cards("Qual evento é tocar e segurar?", [
            "onLongPress",
            "onTap",
            "onScale",
          ]),
          cards("Qual evento é tocar duas vezes?", [
            "onDoubleTap",
            "onTap",
            "onLongPress",
          ]),
          list(
            "O que ocorre ao tocar na caixa?\nGestureDetector(\n  onTap: () => print('tocou'),\n  child: Container(\n    width: 80, height: 80,\n    color: Colors.blue),\n)",
            [
              'Mostra "tocou" no console',
              "A caixa muda para verde",
              "Abre outra tela",
            ],
          ),
          cards("Qual mostra o efeito de onda ao tocar?", [
            "InkWell",
            "SizedBox",
            "Text",
          ]),
          list("Só dá para excluir segurando o item. Qual é o problema?", [
            "O usuário pode não descobrir",
            "O dedo cansa em um segundo",
            "O item fica pesado",
          ]),
          list("Quero uma imagem que possa ser tocada. O que usar?", [
            "GestureDetector em volta dela",
            "Um Text em cima da imagem",
            "Uma imagem maior",
          ]),
          list("Para um botão comum, o que é melhor?", [
            "FilledButton, que já é acessível",
            "GestureDetector com um texto",
            "Um Container vermelho",
          ]),
          list("Por que mostrar um efeito visual ao tocar?", [
            "A pessoa sabe que o toque funcionou",
            "O app precisa gastar um pouco de bateria",
            "O gesto fica proibido",
          ]),
        ],
      },
      {
        title: "Scaffold, AppBar e body",
        summary: [
          "Scaffold: a estrutura da tela. appBar: topo. body: conteúdo.",
          "AppBar: title, leading (esquerda) e actions (direita).",
          "SafeArea evita o recorte da câmera e as bordas.",
        ],
        questions: [
          list("Para que serve o Scaffold?", [
            "Dar a estrutura básica da tela",
            "Fazer a conexão com a internet",
            "Guardar os dados do app",
          ]),
          cards("Qual parte fica no topo?", ["appBar", "body", "drawer"]),
          cards("Qual parte é o conteúdo principal?", [
            "body",
            "appBar",
            "actions",
          ]),
          cards("Onde ficam os ícones da direita na AppBar?", [
            "actions",
            "leading",
            "title",
          ]),
          cards(
            "Qual é o título da tela?\nScaffold(\n  appBar: AppBar(\n    title: const Text('Contatos'),\n  ),\n  body: const Center(\n    child: Text('Nenhum contato'),\n  ),\n)",
            ["Contatos", "Nenhum contato", "Scaffold"],
          ),
          list(
            "O texto apareceu amarelo e sublinhado, sem fundo. O que faltou?",
            ["O Scaffold na tela", "A internet", "O ponto e vírgula"],
          ),
          list("O que faz o SafeArea?", [
            "Evita câmera e bordas da tela",
            "Protege o app contra vírus",
            "Pede senha ao abrir",
          ]),
          list("Quantos widgets o body aceita?", [
            "Um, que pode conter outros",
            "Exatamente três, em ordem",
            "Só textos",
          ]),
          list("Como colocar vários itens no body?", [
            "Usar uma Column ou ListView",
            "Escrever body várias vezes",
            "Separar por vírgula sem widget",
          ]),
          list("Título de AppBar com 60 letras. O que fazer?", [
            "Encurtar o título",
            "Tirar a AppBar da tela",
            "Diminuir a letra até caber",
          ]),
        ],
      },
      {
        title: "FloatingActionButton",
        summary: [
          "Botão flutuante para a ação principal da tela, como adicionar.",
          "Só um por tela, com ícone claro.",
          "tooltip explica o botão e ajuda na acessibilidade.",
        ],
        questions: [
          list("Para que serve o FloatingActionButton?", [
            "Ação principal da tela",
            "Voltar para a tela anterior",
            "Mostrar a hora",
          ]),
          list('Qual ícone combina com "adicionar tarefa"?', [
            "Icons.add",
            "Icons.delete",
            "Icons.battery_full",
          ]),
          list("Quantos por tela é o recomendado?", [
            "Um",
            "Cinco",
            "Um para cada item",
          ]),
          cards("Em qual parte da tela ele é colocado?", [
            "No Scaffold",
            "Dentro do Text",
            "No pubspec.yaml",
          ]),
          list(
            "O que ocorre ao tocar?\nfloatingActionButton:\n  FloatingActionButton(\n    onPressed: () => setState(() => n++),\n    tooltip: 'Somar',\n    child: const Icon(Icons.add),\n  ),",
            [
              "n aumenta 1 e a tela atualiza",
              "n volta a zero",
              "Abre a tela Somar",
            ],
          ),
          list("Para que serve o tooltip?", [
            "Explicar o botão",
            "Mudar a cor do botão",
            "Contar os toques",
          ]),
          list('Botão flutuante com "Excluir tudo". É boa ideia?', [
            "Não, ação perigosa em destaque",
            "Sim, é a mais importante",
            "Sim, se for vermelho",
          ]),
          list("O botão cobre o último item da lista. O que fazer?", [
            "Dar espaço no fim da lista",
            "Apagar o último item",
            "Tirar a lista",
          ]),
          list("Qual opção muda a posição do botão?", [
            "floatingActionButtonLocation",
            "floatingButtonPlace",
            "appBar",
          ]),
          list("Qual tela combina com o botão flutuante?", [
            "Lista de contatos, para criar um novo",
            "Tela com os termos de uso do serviço",
            "Tela de carregamento",
          ]),
        ],
      },
      {
        title: "Barra de navegação inferior",
        summary: [
          "BottomNavigationBar ou NavigationBar (Material 3): de 3 a 5 destinos.",
          "O índice atual fica no estado. Ao tocar, setState troca a página.",
          "Mostre ícone e texto.",
        ],
        questions: [
          list("Para que serve a barra inferior?", [
            "Trocar entre as partes principais",
            "Mostrar o texto da licença",
            "Digitar mensagens",
          ]),
          cards("Quantos destinos são recomendados?", [
            "De 3 a 5",
            "De 10 a 15",
            "Só 1",
          ]),
          cards("Qual é o widget no estilo Material 3?", [
            "NavigationBar",
            "FooterBar",
            "BottomText",
          ]),
          list("O que guardar no estado?", [
            "O índice da aba atual",
            "O número do celular",
            "A cor da bateria",
          ]),
          cards(
            "Qual página aparece se atual = 1?\nfinal paginas = [Inicio(), Busca(),\n    Perfil()];\nbody: paginas[atual],",
            ["Busca", "Inicio", "Perfil"],
          ),
          cards(
            "O que falta?\nonDestinationSelected: (i) {\n  ______(() => atual = i);\n},",
            ["setState", "print", "Navigator"],
          ),
          list("Só ícones, sem texto. Qual é o problema?", [
            "A pessoa pode não entender o ícone",
            "O texto apareceria duas vezes",
            "A barra fica pesada",
          ]),
          list("Toquei na aba e nada mudou. O que verificar?", [
            "Se o índice muda dentro do setState",
            "Se o celular está em português",
            "Se há mais de 5 ícones",
          ]),
          list("App com 8 seções. O que fazer?", [
            "Deixar as principais e pôr o resto no menu",
            "Pôr as 8 na barra, com letra pequena",
            "Criar 8 aplicativos",
          ]),
          cards("Qual destino não combina com a barra?", [
            "Excluir conta",
            "Início",
            "Perfil",
          ]),
        ],
      },
      {
        title: "Rodapé e menu lateral",
        summary: [
          "persistentFooterButtons: botões fixos no rodapé da tela.",
          "Drawer: menu lateral, aberto pelo ícone de três linhas.",
          "DrawerHeader no topo e ListTile para cada opção.",
        ],
        questions: [
          list("O que é o persistentFooterButtons?", [
            "Botões fixos no rodapé",
            "Botões que somem ao rolar",
            "Botões do teclado",
          ]),
          list("O persistentFooterButtons recebe o quê?", [
            "Uma lista de widgets",
            "Um só texto comprido",
            "Um número",
          ]),
          list("O que é o Drawer?", [
            "Menu lateral",
            "Gaveta de arquivos do Windows",
            "Lista de compras",
          ]),
          cards("Que ícone aparece na AppBar quando há um Drawer?", [
            "Três linhas",
            "Uma estrela",
            "Uma câmera",
          ]),
          cards("O que se usa para cada opção do menu?", [
            "ListTile",
            "TextField",
            "Slider",
          ]),
          cards("Qual widget fica no topo do menu?", [
            "DrawerHeader",
            "AppFooter",
            "Divider",
          ]),
          list("O que fazer ao tocar em uma opção do menu?", [
            "Fechar o menu e abrir a tela",
            "Abrir a tela e deixar o menu na frente",
            "Fechar o app",
          ]),
          list("Como fechar o Drawer pelo código?", [
            "Navigator.pop(context)",
            "Drawer.close(agora)",
            "exit(0)",
          ]),
          cards("Qual opção do Scaffold recebe o menu lateral?", [
            "drawer",
            "menu",
            "side",
          ]),
          list(
            'Tela de contrato com "Aceitar" e "Recusar" sempre visíveis. O que usar?',
            ["persistentFooterButtons", "DrawerHeader com imagem", "Tooltip"],
          ),
        ],
      },
    ],
  },
  {
    title: "Unidade 17 · Grade e navegação",
    description: "Aulas 56 a 58",
    goal: "Mostrar itens em grade e trocar dados entre telas.",
    lessons: [
      {
        title: "GridView",
        summary: [
          "GridView.count: número de colunas (crossAxisCount). GridView.builder: listas grandes.",
          "mainAxisSpacing e crossAxisSpacing: espaços.",
          "GridView.extent: largura máxima, bom para tablet.",
        ],
        questions: [
          list("Quando usar GridView?", [
            "Itens lado a lado em linhas e colunas",
            "Um texto longo, com vários parágrafos",
            "Um botão sozinho",
          ]),
          list("O que define crossAxisCount?", [
            "O número de colunas",
            "O número de telas",
            "A altura do app",
          ]),
          cards(
            "Quantas linhas aparecem?\nGridView.count(\n  crossAxisCount: 3,\n  children: [\n    for (var i = 0; i < 6; i++)\n      Text('$i'),\n  ],\n)",
            ["2", "3", "6"],
          ),
          cards("7 itens com 2 colunas. Quantas linhas?", ["4", "3", "7"]),
          list("Qual é melhor para mil fotos?", [
            "GridView.builder",
            "Column",
            "GridView.count com mil itens",
          ]),
          cards("Qual opção dá espaço entre as colunas?", [
            "crossAxisSpacing",
            "textAlign",
            "itemCount",
          ]),
          list("No tablet sobram espaços enormes. O que ajuda?", [
            "GridView.extent, com largura máxima",
            "Uma coluna só, esticada na tela",
            "Letras bem maiores",
          ]),
          list("Qual conteúdo combina com grade?", [
            "Fotos e produtos",
            "Conversas de texto",
            "Termos de uso",
          ]),
          list("O que faz childAspectRatio: 2?", [
            "Item com largura igual ao dobro da altura",
            "Dois itens aparecem por vez em cada tela",
            "Item com o dobro de texto",
          ]),
          list("A grade rola na tela?", [
            "Sim, como o ListView",
            "Não, precisa de botão",
            "Só no iPhone",
          ]),
        ],
      },
      {
        title: "Enviar dados para outra tela",
        summary: [
          "Passe os dados pelo construtor da nova tela.",
          "A tela recebe em atributos final com required.",
          "Tela de detalhe mostra o item escolhido.",
        ],
        questions: [
          list("Como enviar o nome para a tela de detalhe?", [
            "Pelo construtor da tela",
            "Por e-mail",
            "Pelo nome do arquivo",
          ]),
          list(
            "O que a tela Detalhe mostra?\nNavigator.push(\n  context,\n  MaterialPageRoute(\n    builder: (_) => Detalhe(nome: 'Ana'),\n  ),\n);",
            ["Os dados de Ana", "Uma lista de telas", "Nada, falta o pop"],
          ),
          list("Como a tela declara o dado que recebe?", [
            "final String nome;",
            "print(nome) no main;",
            "import nome;",
          ]),
          cards(
            "O que falta?\nclass Detalhe extends StatelessWidget {\n  final String nome;\n  const Detalhe({super.key,\n      ______ this.nome});",
            ["required", "async", "return"],
          ),
          list("Toquei no terceiro item da lista. O que enviar?", [
            "lista[2]",
            "lista.length",
            "A lista toda, sem dizer qual",
          ]),
          list("Qual é o jeito mais organizado de enviar um contato?", [
            "Um objeto Contato",
            "Oito textos soltos",
            "Uma frase com tudo",
          ]),
          cards("Em um StatefulWidget, como a State lê o dado recebido?", [
            "widget.nome",
            "state.nome",
            "this.widget()",
          ]),
          list("A tela de detalhe abriu em branco. O que verificar?", [
            "Se o dado foi enviado e usado",
            "Se o celular tem capinha",
            "Se a lista está em ordem",
          ]),
          list("O usuário edita na tela 2. A tela 1 muda sozinha?", [
            "Não, é preciso devolver ou compartilhar",
            "Sim, toda tela conversa com a outra",
            "Sim, depois de 5 minutos",
          ]),
          list(
            "Guardar o dado em variável global só para trocar de tela. O que acha?",
            [
              "Funciona, mas complica o controle",
              "É o jeito recomendado pelo Flutter",
              "É impossível em Dart",
            ],
          ),
        ],
      },
      {
        title: "Receber dados de volta",
        summary: [
          "pop pode devolver um valor: Navigator.pop(context, valor).",
          "Quem abriu espera com await.",
          "O valor pode ser null se a pessoa só voltou.",
        ],
        questions: [
          list("Como devolver um valor ao fechar a tela?", [
            "Navigator.pop(context, valor)",
            "return valor dentro do build",
            "print(valor)",
          ]),
          list("Quem abriu a tela recebe o valor como?", [
            "Com await no push",
            "Com um segundo pop",
            "Com um TextField",
          ]),
          cards(
            "O que r recebe?\nfinal r = await Navigator.push(...);\n\n// na outra tela:\nNavigator.pop(context, 'salvo');",
            ["salvo", "A outra tela", "true"],
          ),
          cards("O usuário tocou na seta de voltar. Qual é o valor recebido?", [
            "null",
            "salvo",
            "0",
          ]),
          list("O que fazer antes de usar o valor recebido?", [
            "Verificar se não é null",
            "Converter para letra maiúscula",
            "Fechar o app",
          ]),
          cards(
            "O que falta depois de receber a nova tarefa?\nfinal t = await Navigator.push(...);\nif (t != null) {\n  ______(() => tarefas.add(t));\n}",
            ["setState", "Navigator", "print"],
          ),
          list("Depois de um await, antes de usar o context, o que conferir?", [
            "if (!context.mounted) return;",
            "if (context == 0) return;",
            "await context;",
          ]),
          list("Por que conferir o mounted?", [
            "A tela pode ter sido fechada na espera",
            "O celular pode ter trocado de cor",
            "O await apaga o context sempre",
          ]),
          list("Tela de escolher cor: o que devolver?", [
            "A cor escolhida",
            "A lista de todas as cores",
            "A tela inteira",
          ]),
          list("Para qual função é preciso o async?", [
            "A que chama o push com await",
            "A que só faz pop",
            "Nenhuma, await dispensa async",
          ]),
        ],
      },
      {
        title: "Rotas com nome",
        summary: [
          "No MaterialApp: routes com '/' e '/detalhe'. Navigator.pushNamed abre pelo nome.",
          "pushReplacement troca a tela atual: útil depois do login.",
          "Apps grandes costumam usar o pacote go_router.",
        ],
        questions: [
          list("Onde se declaram as rotas com nome?", [
            "No MaterialApp, em routes",
            "No AndroidManifest.xml",
            "Em cada botão",
          ]),
          cards("Qual rota é a inicial, por padrão?", ["/", "/fim", "/zero"]),
          list("Qual comando abre pelo nome?", [
            "Navigator.pushNamed(context, '/perfil')",
            "Navigator.openRoute(context, 'perfil')",
            "MaterialApp('/perfil')",
          ]),
          cards(
            "Depois do login, voltar não deve mostrar o login. O que usar?",
            ["pushReplacement", "push", "print"],
          ),
          list("Digitei '/perfl' em vez de '/perfil'. O que ocorre?", [
            "Erro: a rota não existe",
            "O Flutter corrige a palavra",
            "Abre a tela mais próxima",
          ]),
          list("Como evitar erro de digitação nas rotas?", [
            "Guardar os nomes em constantes",
            "Escrever cada vez de um jeito",
            "Usar nomes de uma letra",
          ]),
          cards("Qual pacote é muito usado em apps com muitas rotas?", [
            "go_router",
            "sqflite",
            "http",
          ]),
          list("O que faz popUntil?", [
            "Volta até uma tela escolhida",
            "Avança até a última tela criada",
            "Abre todas as telas",
          ]),
          cards(
            "Qual tela abre primeiro?\nMaterialApp(\n  initialRoute: '/login',\n  routes: {\n    '/': (_) => Home(),\n    '/login': (_) => Login(),\n  },\n)",
            ["Login", "Home", "As duas juntas"],
          ),
          list("App com 3 telas simples. Preciso de go_router?", [
            "Não, push e pop bastam",
            "Sim, é obrigatório",
            "Sim, a partir de 2 telas",
          ]),
        ],
      },
    ],
  },
  {
    title: "Unidade 18 · Calculadora de IMC",
    description: "Aulas 59 a 62",
    goal: "Criar um app com cálculo, faixas e segunda tela.",
    lessons: [
      {
        title: "A fórmula",
        summary: [
          "IMC = peso (kg) ÷ altura (m) ao quadrado.",
          "Atenção à unidade: 170 cm são 1,70 m.",
          "É só um número de triagem: não mostra a saúde da pessoa sozinho.",
        ],
        questions: [
          list("Qual é a fórmula do IMC?", [
            "peso ÷ (altura x altura)",
            "peso x altura",
            "altura ÷ peso",
          ]),
          cards(
            "O que aparece no console?\nvar p = 70.0, h = 1.75;\nprint((p / (h * h)).toStringAsFixed(1));",
            ["22.9", "40.0", "122.5"],
          ),
          list("O usuário digitou a altura como 175. O que fazer?", [
            "Tratar como cm e dividir por 100",
            "Usar 175 metros na conta",
            "Recusar sem dizer o motivo",
          ]),
          cards("O que aparece no console?\nvar cm = 160;\nprint(cm / 100);", [
            "1.6",
            "16",
            "160",
          ]),
          cards(
            "O que aparece no console?\ndouble imc(double p, double h) =>\n    p / (h * h);\n\nvoid main() {\n  print(imc(80, 2.0) == 20);\n}",
            ["true", "false", "20"],
          ),
          cards(
            "O que aparece no console?\nvar p = 61.5, h = 1.5;\nprint(p / h * h);",
            ["61.5", "27.3", "41"],
          ),
          list("Em p / h * h, por que o resultado não é o IMC?", [
            "Faltaram parênteses em h * h",
            "O peso devia ser em gramas",
            "O Dart não multiplica",
          ]),
          list("O IMC diz sozinho se a pessoa está saudável?", [
            "Não, é só um sinal entre outros",
            "Sim, substitui o médico",
            "Sim, em qualquer idade",
          ]),
          list("As faixas de adulto valem para adolescentes?", [
            "Não, eles usam tabela por idade",
            "Sim, são as mesmas faixas",
            "Sim, a partir de 10 anos",
          ]),
          list("Quem deve avaliar a saúde de verdade?", [
            "Um profissional de saúde",
            "O próprio aplicativo",
            "O colega de turma",
          ]),
        ],
      },
      {
        title: "As faixas",
        summary: [
          "Faixas da OMS para adultos: menos de 18,5; de 18,5 a 24,9; de 25 a 29,9; 30 ou mais.",
          "Use if em ordem ou switch com comparação.",
          "Escreva o texto com respeito, sem julgar.",
        ],
        questions: [
          cards("Quantas faixas o app vai mostrar?", ["4", "2", "10"]),
          cards(
            "O que aparece no console?\nString faixa(double i) {\n  if (i < 18.5) return 'faixa 1';\n  if (i < 25) return 'faixa 2';\n  if (i < 30) return 'faixa 3';\n  return 'faixa 4';\n}\n\nvoid main() {\n  print(faixa(22.9));\n}",
            ["faixa 2", "faixa 1", "faixa 3"],
          ),
          cards("Com i < 25 na segunda condição, em que faixa cai 25,0?", [
            "Na terceira",
            "Na segunda",
            "Em nenhuma",
          ]),
          cards("Quais valores testar perto de 18,5?", [
            "18,4 e 18,5",
            "10 e 40",
            "22 e 23",
          ]),
          list("Por que a ordem dos if importa?", [
            "O primeiro que combina decide",
            "O Dart lê de baixo para cima",
            "O último sempre ganha",
          ]),
          list("Se testarmos i < 30 primeiro, o que ocorre com 17?", [
            "Cai na faixa errada",
            "Cai na faixa certa",
            "Dá erro de compilação",
          ]),
          list("Qual texto respeita o usuário?", [
            "Resultado: 27,1. Converse com um profissional",
            "Seu resultado é ruim, mude isso o quanto antes",
            "Que resultado feio",
          ]),
          list("O app guarda peso e altura. O que isso é, segundo a LGPD?", [
            "Dado de saúde, que pede mais cuidado",
            "Dado sem importância, pode ser publicado",
            "Dado público",
          ]),
          list("Precisa pedir nome e CPF para calcular o IMC?", [
            "Não, peça só o necessário",
            "Sim, para ficar completo",
            "Sim, todo app pede",
          ]),
          list("O que o app deve avisar junto do resultado?", [
            "É uma estimativa para adultos",
            "É um diagnóstico definitivo",
            "É uma nota de 0 a 100",
          ]),
        ],
      },
      {
        title: "As telas do IMC",
        summary: [
          "Tela 1: campos e botão. Tela 2: resultado e faixa.",
          "Envie o resultado pelo construtor.",
          "Slider é uma opção para escolher a altura sem digitar.",
        ],
        questions: [
          cards("O que a tela 1 envia para a tela 2?", [
            "O IMC calculado",
            "O teclado",
            "A tela inteira",
          ]),
          cards(
            "O que falta?\nNavigator.push(\n  context,\n  MaterialPageRoute(\n    builder: (_) => Resultado(______),\n  ),\n);",
            ["imc: valor", "'imc'", "pop()"],
          ),
          cards("Qual widget permite escolher um valor arrastando?", [
            "Slider",
            "Drawer",
            "Divider",
          ]),
          cards(
            "Qual é a altura mínima do Slider?\nSlider(\n  min: 120,\n  max: 220,\n  value: altura,\n  onChanged: (v) =>\n      setState(() => altura = v),\n)",
            ["120", "220", "v"],
          ),
          list("O Slider não se move. O que faltou?", [
            "Atualizar o valor com setState",
            "Aumentar a tela do celular",
            "Pôr um texto dentro",
          ]),
          list('Botão "Recalcular" na tela 2 faz o quê?', [
            "pop para voltar",
            "push da tela 1 de novo",
            "Apaga o app",
          ]),
          list("Como mostrar 22.857 como 22.9?", [
            "toStringAsFixed(1)",
            "toString()",
            "round()",
          ]),
          list("A mesma caixa se repete 4 vezes na tela. O que fazer?", [
            "Criar um widget próprio",
            "Copiar o código 4 vezes",
            "Fazer 4 telas",
          ]),
          list("Peso vazio e a pessoa tocou em calcular. O que fazer?", [
            "Mostrar o que falta",
            "Abrir o resultado com zero",
            "Travar a tela",
          ]),
          list("Qual cor usar para o resultado?", [
            "Neutra, sem depender só da cor",
            "Vermelho forte para assustar",
            "Branco sobre branco",
          ]),
        ],
      },
    ],
  },
  {
    title: "Unidade 19 · Lista de tarefas",
    description: "Aulas 63 a 67",
    goal: "Criar o app To Do List com deslizar para excluir.",
    lessons: [
      {
        title: "Dismissible",
        summary: [
          "Permite deslizar um item para o lado e remover.",
          "Precisa de key única. onDismissed: tire o item da lista.",
          "background: o que aparece atrás. confirmDismiss: pergunta antes.",
        ],
        questions: [
          list("O que o Dismissible permite?", [
            "Deslizar o item para remover",
            "Aumentar o item com dois dedos",
            "Copiar o item",
          ]),
          cards("O que é obrigatório em cada Dismissible?", [
            "Uma key única",
            "Uma foto",
            "Um som",
          ]),
          cards("Em qual evento tirar o item da lista?", [
            "onDismissed",
            "onTap",
            "build",
          ]),
          list(
            'Deslizei e deu erro: "ainda faz parte da árvore". O que faltou?',
            [
              "Remover o item da lista",
              "Deslizar com mais força",
              "Colocar dois itens iguais",
            ],
          ),
          list("O que é o background do Dismissible?", [
            "O que aparece atrás ao deslizar",
            "A música que toca de fundo",
            "O papel de parede",
          ]),
          list("Qual combina com o fundo ao excluir?", [
            "Vermelho com ícone de lixeira",
            "Verde com ícone de música",
            "Transparente e sem nada",
          ]),
          list("O que faz o confirmDismiss?", [
            "Pergunta antes de remover",
            "Remove sem perguntar",
            "Desfaz a remoção",
          ]),
          cards(
            "O que falta?\nonDismissed: (_) {\n  setState(() => tarefas.______(i));\n},",
            ["removeAt", "add", "length"],
          ),
          list("Duas tarefas iguais com a mesma key. O que ocorre?", [
            "O Flutter confunde os itens",
            "O Flutter junta as tarefas",
            "Nada, key é opcional",
          ]),
          list(
            "Deslizar para a direita marca, e para a esquerda exclui. O que usar?",
            [
              "A direção recebida em onDismissed",
              "Dois aplicativos, um para cada lado",
              "O volume do celular",
            ],
          ),
        ],
      },
      {
        title: "O modelo e a tela",
        summary: [
          "Classe Tarefa: titulo e feita.",
          "CheckboxListTile: texto com caixinha.",
          "Lista vazia mostra uma mensagem amigável.",
        ],
        questions: [
          list("O que a classe Tarefa guarda?", [
            "Título e se foi feita",
            "Bateria e sinal do celular",
            "Nome do celular",
          ]),
          cards("Qual widget junta texto e caixinha?", [
            "CheckboxListTile",
            "TextButton",
            "Slider",
          ]),
          cards('Qual é o tipo de "feita"?', ["bool", "String", "double"]),
          cards(
            "O que aparece no console?\nclass Tarefa {\n  String titulo;\n  bool feita = false;\n  Tarefa(this.titulo);\n}\n\nvoid main() {\n  var l = [Tarefa('A'), Tarefa('B')];\n  l[0].feita = true;\n  print(l.where((t) => t.feita).length);\n}",
            ["1", "2", "0"],
          ),
          list("Tarefa feita: como mostrar?", [
            "Texto riscado e caixinha marcada",
            "Texto piscando em vermelho",
            "Letras de cabeça para baixo",
          ]),
          cards("O que faz TextDecoration.lineThrough?", [
            "Risca o texto",
            "Sublinha o texto",
            "Apaga o texto",
          ]),
          cards(
            "O que falta?\nCheckboxListTile(\n  title: Text(t.titulo),\n  value: t.feita,\n  onChanged: (v) =>\n    ______(() => t.feita = v ?? false),\n)",
            ["setState", "print", "return"],
          ),
          cards("Por que v ?? false?", [
            "v pode ser null",
            "v é um texto",
            "v é sempre true",
          ]),
          cards(
            "O que aparece no console?\nvar feitas = 3, total = 4;\nprint('${(feitas / total * 100).round()}%');",
            ["75%", "34%", "7%"],
          ),
          list("Nenhuma tarefa ainda. Qual texto ajuda?", [
            "Toque em + para criar a primeira",
            "Lista nula: tamanho igual a zero",
            "Erro 0",
          ]),
        ],
      },
      {
        title: "Adicionar e desfazer",
        summary: [
          "Botão + abre um diálogo com campo.",
          "trim() tira espaços. Não aceite vazio.",
          'SnackBar com "Desfazer" devolve o item na posição original.',
        ],
        questions: [
          cards(
            "O que aparece no console?\nvar t = '   ';\nprint(t.trim().isEmpty);",
            ["true", "false", "3"],
          ),
          list("Por que usar trim antes de salvar?", [
            "Evita tarefa só com espaços",
            "Deixa o texto em negrito",
            "Traduz a tarefa",
          ]),
          cards(
            "O que aparece no console?\nvar l = ['A', 'B', 'C'];\nvar r = l.removeAt(1);\nl.insert(1, r);\nprint(l);",
            ["[A, B, C]", "[A, C, B]", "[A, C]"],
          ),
          list("O que guardar para poder desfazer?", [
            "O item e a posição",
            "Só o tamanho da lista",
            "A hora do celular",
          ]),
          cards('Onde aparece o botão "Desfazer"?', [
            "No SnackBar",
            "No teclado",
            "Na bateria",
          ]),
          list("Quando salvar a tarefa digitada?", [
            "Ao tocar em Salvar ou Enter",
            "A cada letra digitada",
            "Ao desligar o celular",
          ]),
          list("O que faz autofocus: true no campo?", [
            "Já abre pronto para digitar",
            "Corrige a ortografia do campo",
            "Foca a câmera",
          ]),
          list("Depois de salvar no diálogo, o que fazer?", [
            "Fechar o diálogo e atualizar a lista",
            "Deixar o diálogo aberto para sempre",
            "Abrir outro app",
          ]),
          cards(
            "O que aparece no console?\nvar l = ['ler', 'correr'];\nprint(l.any((t) => t == 'ler'));",
            ["true", "false", "ler"],
          ),
          list("Tarefa repetida: o que o app pode fazer?", [
            "Avisar que já existe",
            "Apagar as duas tarefas",
            "Travar",
          ]),
        ],
      },
      {
        title: "Manter os dados",
        summary: [
          "Sem gravar, a lista some ao fechar o app.",
          "shared_preferences: dados simples, como tema. SQLite: listas e tabelas.",
          "jsonEncode transforma a lista em texto.",
        ],
        questions: [
          list("O que ocorre com a lista ao fechar o app, sem gravar?", [
            "Some",
            "Fica guardada na tela",
            "Vai para a nuvem sozinha",
          ]),
          list("Para guardar se o tema é escuro, o que basta?", [
            "shared_preferences",
            "Um servidor na nuvem",
            "Um banco com 10 tabelas",
          ]),
          list("Para guardar 500 tarefas com data e busca, o que usar?", [
            "SQLite",
            "Uma variável global",
            "Um Text escondido",
          ]),
          cards(
            "O que aparece no console?\nimport 'dart:convert';\n\nvoid main() {\n  print(jsonEncode(['a', 'b']));\n}",
            ['["a","b"]', "[a, b]", "a,b"],
          ),
          list("O que faz o jsonDecode?", [
            "Transforma o texto em lista ou mapa",
            "Apaga o texto JSON do aparelho",
            "Protege com senha",
          ]),
          cards("Em qual método carregar os dados ao abrir a tela?", [
            "initState",
            "dispose",
            "main do Android",
          ]),
          list("Por que não carregar dentro do build?", [
            "O build roda muitas vezes",
            "O build só aceita imagens",
            "O build é secreto",
          ]),
          list("Senha do usuário em shared_preferences. É seguro?", [
            "Não, use armazenamento seguro",
            "Sim, ninguém consegue ler",
            "Sim, se a senha for curta",
          ]),
          list("Quando gravar a lista?", [
            "A cada mudança",
            "Uma vez por ano",
            "Só se o usuário pedir por e-mail",
          ]),
          list("O que é initState?", [
            "Executa uma vez, ao criar a tela",
            "Executa a cada toque do usuário",
            "Executa ao desinstalar",
          ]),
        ],
      },
    ],
  },
  {
    title: "Unidade 20 · Escolhas, abas e avisos",
    description: "Aulas 68 a 72",
    goal: "Usar listas suspensas, abas, mensagens e diálogos.",
    lessons: [
      {
        title: "Lista suspensa",
        summary: [
          "DropdownButton: abre opções. value: escolhida. items: opções. onChanged: ao escolher.",
          "DropdownMenu é a versão do Material 3.",
          "Mostra poucas opções fixas. Para muitas, use busca.",
        ],
        questions: [
          list("Para que serve o DropdownButton?", [
            "Escolher uma opção de uma lista",
            "Digitar um texto bem longo",
            "Baixar um arquivo",
          ]),
          cards("Qual parâmetro guarda a opção escolhida?", [
            "value",
            "child",
            "title",
          ]),
          list("O que fazer em onChanged?", [
            "setState com o novo valor",
            "Navigator.pop sempre",
            "Nada",
          ]),
          cards("Qual é a versão do Material 3?", [
            "DropdownMenu",
            "ListSelect",
            "ComboBox98",
          ]),
          list("Qual dado combina com lista suspensa?", [
            "Turma: DDS, Redes, Enfermagem",
            "Nome completo do aluno",
            "Comentário livre",
          ]),
          list("O que ocorre se value não estiver entre os items?", [
            "Dá erro",
            "Escolhe o primeiro",
            "Mostra todos",
          ]),
          cards(
            "O que falta?\nDropdownButton<String>(\n  value: turma,\n  ______: ['A', 'B']\n      .map((t) => DropdownMenuItem(\n          value: t, child: Text(t)))\n      .toList(),\n  onChanged: (v) =>\n      setState(() => turma = v!),\n)",
            ["items", "children", "list"],
          ),
          cards("184 municípios do Ceará na lista. O que melhora?", [
            "Campo com busca",
            "Letra menor",
            "Tirar metade",
          ]),
          list("Nenhuma opção escolhida ainda. O que mostrar?", [
            "Uma dica: Escolha a turma",
            "A última opção da lista",
            "Uma tela em branco",
          ]),
          cards("O que define um item da lista?", [
            "DropdownMenuItem",
            "ListTileButton",
            "MenuRow",
          ]),
        ],
      },
      {
        title: "Habilitar e desabilitar",
        summary: [
          "onPressed: null desativa. onPressed: podeEnviar ? enviar : null.",
          "Explique por que está desativado.",
          "Desative durante o envio para evitar toque duplo.",
        ],
        questions: [
          list(
            "Quando o botão fica ativo?\nFilledButton(\n  onPressed: aceitou ? enviar : null,\n  child: const Text('Enviar'),\n)",
            ["Quando aceitou é true", "Quando aceitou é false", "Sempre"],
          ),
          list("Como fica um botão com onPressed: null?", [
            "Cinza e sem reagir",
            "Vermelho e piscando",
            "Invisível",
          ]),
          list("Por que desativar durante o envio?", [
            "Evita enviar duas vezes",
            "Economiza letras no código",
            "O servidor pede silêncio",
          ]),
          list(
            "O botão está desativado e o usuário não sabe por quê. O que fazer?",
            [
              "Mostrar o que falta preencher",
              "Tirar o botão da tela inteira",
              "Trocar o ícone do app",
            ],
          ),
          cards("Qual widget é a caixinha de aceitar os termos?", [
            "Checkbox",
            "Slider",
            "Radio de música",
          ]),
          cards("Qual widget liga e desliga uma opção?", [
            "Switch",
            "Divider",
            "Text",
          ]),
          list(
            "O que o botão mostra enquanto envia?\nchild: enviando\n    ? const CircularProgressIndicator()\n    : const Text('Enviar'),",
            ["Um indicador girando", "O texto Enviar em cinza", "Nada"],
          ),
          list(
            "O que falta para o botão reagir à caixinha?\nCheckbox(\n  value: aceitou,\n  onChanged: (v) => aceitou = v!,\n)",
            [
              "setState ao mudar aceitou",
              "Outra caixinha igual",
              "Um segundo botão",
            ],
          ),
          cards("O campo nome está vazio. Qual condição libera o botão?", [
            "nome.isNotEmpty",
            "nome.isEmpty",
            "nome == null",
          ]),
          list("Depois do envio com erro, como deve ficar o botão?", [
            "Ativo, para tentar de novo",
            "Desativado para sempre",
            "Escondido",
          ]),
        ],
      },
      {
        title: "Abas com TabBar",
        summary: [
          "TabBar: os títulos. TabBarView: os conteúdos. DefaultTabController: liga os dois.",
          "length precisa ser igual ao número de abas.",
          "Abas: partes do mesmo assunto.",
        ],
        questions: [
          list("O que o TabBar mostra?", [
            "Os títulos das abas",
            "O conteúdo das abas",
            "O teclado",
          ]),
          list("O que o TabBarView mostra?", [
            "O conteúdo da aba escolhida",
            "Os títulos de todas as abas",
            "As mensagens de erro",
          ]),
          list("Quem liga os títulos aos conteúdos?", [
            "DefaultTabController",
            "SafeAreaController",
            "ListTile",
          ]),
          list("O length é 3, mas há 2 abas. O que ocorre?", [
            "Dá erro",
            "Aparece uma aba surpresa",
            "A terceira fica vazia",
          ]),
          list("Onde costuma ficar o TabBar?", [
            "Na parte de baixo da AppBar",
            "Dentro do botão flutuante",
            "No pubspec.yaml",
          ]),
          cards(
            "Quantas abas haverá?\nDefaultTabController(\n  length: 2,\n  child: Scaffold(\n    appBar: AppBar(\n      bottom: const TabBar(tabs: [\n        Tab(text: 'Abertas'),\n        Tab(text: 'Feitas'),\n      ]),\n    ),\n  ),\n)",
            ["2", "1", "4"],
          ),
          list("Como trocar de aba além de tocar?", [
            "Deslizando para o lado",
            "Sacudindo o celular",
            "Falando o nome",
          ]),
          list('Abas "Abertas" e "Feitas" na lista de tarefas. É bom uso?', [
            "Sim, são partes do mesmo assunto",
            "Não, abas só servem para fotos",
            "Não, precisa de 10 abas",
          ]),
          cards("Qual widget cria cada título?", ["Tab", "Page", "Title"]),
          list("Início, Loja e Perfil são partes bem diferentes. O que usar?", [
            "Barra de navegação inferior",
            "TabBar dentro de um botão",
            "Um SnackBar",
          ]),
        ],
      },
      {
        title: "SnackBar",
        summary: [
          "Aviso rápido no rodapé, que some sozinho.",
          "ScaffoldMessenger.of(context).showSnackBar(...).",
          "Bom para confirmar. Ruim para erro grave.",
        ],
        questions: [
          list("Para que serve o SnackBar?", [
            "Dar um aviso rápido",
            "Vender lanches no app",
            "Pedir a senha",
          ]),
          list("Como mostrar um SnackBar?", [
            "ScaffoldMessenger.of(context).showSnackBar",
            "Navigator.of(context).pushSnackBar()",
            "print('SnackBar')",
          ]),
          list("O SnackBar some sozinho?", [
            "Sim, depois de alguns segundos",
            "Não, só reiniciando o app",
            "Não, fica para sempre",
          ]),
          list("Qual mensagem combina com SnackBar?", [
            "Contato salvo",
            "Leia os 12 termos de uso",
            "Todos os dados foram perdidos",
          ]),
          list(
            "O que aparece na tela?\nSnackBar(\n  content: const Text('Tarefa excluída'),\n  action: SnackBarAction(\n    label: 'Desfazer',\n    onPressed: desfazer,\n  ),\n)",
            [
              "Tarefa excluída e o botão Desfazer",
              "A tarefa excluída volta para a lista",
              "A tarefa outra vez",
            ],
          ),
          list("Para que serve a action?", [
            "Oferecer uma ação, como desfazer",
            "Mudar a cor de fundo do celular",
            "Tocar um som",
          ]),
          cards("Qual opção define quanto tempo ele fica?", [
            "duration",
            "height",
            "value",
          ]),
          list("5 avisos seguidos entram na fila. O que evita isso?", [
            "Fechar o atual antes do novo",
            "Aumentar o tempo de cada um",
            "Escrever em maiúsculas",
          ]),
          list("Erro grave que exige decisão. SnackBar serve?", [
            "Não, use um diálogo",
            "Sim, ele some rápido",
            "Sim, com letra menor",
          ]),
          list('"Erro 500 no endpoint" para o usuário. O que melhorar?', [
            "Dizer o que houve e o que fazer",
            "Aumentar o número do erro",
            "Repetir três vezes",
          ]),
        ],
      },
      {
        title: "AlertDialog",
        summary: [
          "Janela que pede uma decisão. showDialog abre. actions: botões.",
          "pop(context, true) devolve a resposta.",
          "Use para ações que não têm volta.",
        ],
        questions: [
          list("Quando usar um AlertDialog?", [
            "Quando é preciso decidir algo",
            "A cada toque dado na tela",
            "Para mostrar a hora",
          ]),
          cards("Qual função abre o diálogo?", [
            "showDialog",
            "openAlert",
            "runApp",
          ]),
          cards("Onde ficam os botões do diálogo?", [
            "actions",
            "leading",
            "body",
          ]),
          list("Quais botões são mais claros para excluir?", [
            "Cancelar e Excluir",
            "Continuar e Prosseguir",
            "OK e OK",
          ]),
          cards(
            "O que ok recebe se tocar em Excluir?\nfinal ok = await showDialog<bool>(...);\n\n// botão Excluir:\nonPressed: () =>\n    Navigator.pop(context, true),",
            ["true", "false", "Excluir"],
          ),
          cards("O usuário tocou fora do diálogo. Qual é a resposta?", [
            "null",
            "true",
            "Excluir",
          ]),
          list("O que fazer se a resposta for null?", [
            "Tratar como cancelado",
            "Excluir assim mesmo",
            "Perguntar 10 vezes",
          ]),
          list("Diálogo para cada tarefa marcada como feita. O que acha?", [
            "Cansa: marcar é fácil de desfazer",
            "Ótimo, quanto mais avisos melhor",
            "É obrigatório no Android",
          ]),
          list("Qual título é melhor?", [
            'Excluir "Comprar pão"?',
            "Atenção!!!",
            "Mensagem do sistema",
          ]),
          list("barrierDismissible: false faz o quê?", [
            "Impede fechar tocando fora",
            "Fecha sozinho em 1 segundo",
            "Tira os botões",
          ]),
        ],
      },
    ],
  },
  {
    title: "Unidade 21 · Banco de dados com SQLite",
    description: "Aulas 73 a 80",
    goal: "Guardar dados no aparelho com criar, ler, atualizar e excluir.",
    lessons: [
      {
        title: "Conceitos",
        summary: [
          "SQLite: banco pequeno, em um arquivo, dentro do celular. Funciona sem internet.",
          "Pacote sqflite: usa SQLite no Flutter. path: monta o caminho do arquivo.",
          "CRUD: criar, ler, atualizar e excluir.",
        ],
        questions: [
          list("Onde fica o banco SQLite do app?", [
            "No próprio aparelho",
            "Na loja de aplicativos",
            "Só na internet",
          ]),
          list("O SQLite precisa de internet?", [
            "Não",
            "Sim, sempre",
            "Só no fim de semana",
          ]),
          cards("Qual pacote usa SQLite no Flutter?", [
            "sqflite",
            "sqlnet",
            "flutter_db2",
          ]),
          list("Qual comando instala os dois pacotes?", [
            "flutter pub add sqflite path",
            "flutter install banco",
            "dart sqlite new",
          ]),
          list("O que significa CRUD?", [
            "Criar, ler, atualizar e excluir",
            "Copiar, rodar, unir e dividir",
            "Cores, rotas, usuários e dados",
          ]),
          cards("Qual comando SQL lê os dados?", [
            "SELECT",
            "INSERT",
            "DELETE",
          ]),
          cards("Qual comando SQL cria um registro?", [
            "INSERT",
            "SELECT",
            "UPDATE",
          ]),
          list("Para que serve o pacote path?", [
            "Montar o caminho do arquivo do banco",
            "Mostrar o caminho no mapa da cidade",
            "Criar rotas de tela",
          ]),
          list("Desinstalei o app. O que ocorre com o banco local?", [
            "É apagado junto",
            "Continua no celular para sempre",
            "Vai para o seu e-mail",
          ]),
          list(
            "Dados que dois celulares precisam ver ao mesmo tempo. SQLite local basta?",
            [
              "Não, é preciso um servidor",
              "Sim, os celulares se conectam sozinhos",
              "Sim, por Bluetooth automático",
            ],
          ),
        ],
      },
      {
        title: "Abrir e criar a tabela",
        summary: [
          "openDatabase abre o arquivo. onCreate roda só na primeira vez.",
          "SQLite usa INTEGER, REAL e TEXT. Não tem bool nem data próprios.",
          "Abra uma vez e reaproveite.",
        ],
        questions: [
          cards("Qual função abre o banco?", [
            "openDatabase",
            "createServer",
            "openFile",
          ]),
          list("Quando o onCreate é executado?", [
            "Na primeira vez que o banco é criado",
            "Toda vez que o usuário abre o app",
            "A cada consulta",
          ]),
          cards("Qual tipo guarda números inteiros no SQLite?", [
            "INTEGER",
            "TEXT",
            "IMAGE",
          ]),
          cards("Qual tipo guarda números com vírgula no SQLite?", [
            "REAL",
            "INTEGER",
            "TEXT",
          ]),
          cards(
            "O que falta?\nawait db.execute('''\n  CREATE TABLE tarefa(\n    id INTEGER PRIMARY KEY,\n    titulo ______ NOT NULL,\n    feita INTEGER)\n''');",
            ["TEXT", "STRING_DART", "WIDGET"],
          ),
          list("O que faz o PRIMARY KEY?", [
            "Identifica cada registro",
            "Protege a tabela com senha",
            "Deixa o texto maior",
          ]),
          list("Como guardar uma data no SQLite?", [
            "Como texto no formato 2027-03-15",
            "Como uma foto do calendário",
            "Não é possível",
          ]),
          list("Mudei o CREATE TABLE, e a tabela não mudou. Por quê?", [
            "O onCreate não roda de novo",
            "O SQLite não aceita mudanças",
            "O celular está sem internet",
          ]),
          list(
            "O que esta função devolve?\nFuture<Database> abrir() async {\n  final p = join(\n      await getDatabasesPath(), 'app.db');\n  return openDatabase(p, version: 1,\n      onCreate: criar);\n}",
            [
              "O banco aberto, depois da espera",
              "O texto app.db, na mesma hora",
              "Uma tela",
            ],
          ),
          list("Por que NOT NULL no título?", [
            "Impede tarefa sem título",
            "Deixa o título em negrito",
            "Permite títulos repetidos",
          ]),
        ],
      },
      {
        title: "Inserir",
        summary: [
          "db.insert('tarefa', mapa) grava e devolve o id.",
          "As chaves do mapa são os nomes das colunas.",
          "conflictAlgorithm decide o que fazer se o id já existir.",
        ],
        questions: [
          cards("Qual método grava um registro?", ["insert", "query", "open"]),
          list("O que o insert devolve?", [
            "O id do novo registro",
            "A tabela inteira",
            "O nome do banco",
          ]),
          list("O que as chaves do mapa precisam ser?", [
            "Nomes das colunas",
            "Números em ordem",
            "Cores",
          ]),
          list(
            "O que será gravado em feita?\nawait db.insert('tarefa', {\n  'titulo': 'Estudar',\n  'feita': 0,\n});",
            [
              "0, que quer dizer não feita",
              "1, que quer dizer estudar",
              "true",
            ],
          ),
          list("Escrevi 'titlo' em vez de 'titulo'. O que ocorre?", [
            "Erro: a coluna não existe",
            "O SQLite corrige o nome",
            "Grava em outra tabela",
          ]),
          list("Preciso informar o id ao inserir?", [
            "Não, o SQLite gera",
            "Sim, sempre à mão",
            "Sim, com 10 dígitos",
          ]),
          list("O que faz ConflictAlgorithm.replace?", [
            "Troca o registro com o mesmo id",
            "Apaga o banco inteiro do aparelho",
            "Cria um id repetido",
          ]),
          cards("O que falta?\n______ db.insert('tarefa', t.toMap());", [
            "await",
            "return void",
            "print",
          ]),
          list("Como o objeto vira mapa?", [
            "Com o método toMap",
            "Com o hot reload",
            "Com o Navigator",
          ]),
          list("Depois de inserir, a lista na tela não mudou. O que fazer?", [
            "Buscar de novo e usar setState",
            "Reinstalar o app no celular",
            "Inserir outra vez",
          ]),
        ],
      },
      {
        title: "Consultar",
        summary: [
          "db.query('tarefa') devolve uma lista de mapas.",
          "where: 'feita = ?', whereArgs: [0] filtra. orderBy ordena.",
          "O ? evita injeção de SQL.",
        ],
        questions: [
          list("O que o query devolve?", [
            "Uma lista de mapas",
            "Um único texto",
            "Um widget",
          ]),
          list(
            "O que este código busca?\nawait db.query('tarefa',\n    where: 'feita = ?',\n    whereArgs: [0]);",
            ["As tarefas não feitas", "Todas as tarefas", "A tarefa de id 0"],
          ),
          list("Por que usar ? e whereArgs?", [
            "Evita injeção de SQL",
            "Deixa a busca mais bonita",
            "É exigência da loja",
          ]),
          list("Qual opção ordena pelo título?", [
            "orderBy: 'titulo'",
            "sort: titulo",
            "where: 'titulo'",
          ]),
          cards(
            "O que aparece no console?\nvar linhas = [\n  {'id': 1, 'titulo': 'Ler'},\n  {'id': 2, 'titulo': 'Jogar'},\n];\nvar t = linhas.map((m) => m['titulo']);\nprint(t.toList());",
            ["[Ler, Jogar]", "[1, 2]", "Ler"],
          ),
          list("Como transformar os mapas em objetos Tarefa?", [
            "map com Tarefa.fromMap",
            "setState com Navigator",
            "Navigator.push",
          ]),
          cards("Qual widget espera o Future e mostra a lista?", [
            "FutureBuilder",
            "SizedBox",
            "Divider",
          ]),
          list("No FutureBuilder, o que mostrar enquanto espera?", [
            "CircularProgressIndicator",
            "Uma mensagem de erro",
            "A lista anterior de outro app",
          ]),
          list('Qual SQL busca títulos com a palavra "prova"?', [
            "titulo LIKE '%prova%'",
            "titulo = %prova%",
            "titulo + 'prova'",
          ]),
          cards("A consulta não achou nada. O que o query devolve?", [
            "Uma lista vazia",
            "null",
            "Um erro",
          ]),
        ],
      },
      {
        title: "Atualizar e excluir",
        summary: [
          "db.update('tarefa', mapa, where: 'id = ?', whereArgs: [id]).",
          "db.delete('tarefa', where: 'id = ?', whereArgs: [id]).",
          "Sem where, muda ou apaga tudo.",
        ],
        questions: [
          cards("Qual método altera um registro?", [
            "update",
            "insert",
            "query",
          ]),
          cards("Qual método exclui um registro?", [
            "delete",
            "update",
            "remove",
          ]),
          list("O que ocorre?\nawait db.delete('tarefa');", [
            "Apaga todas as tarefas",
            "Apaga só a primeira",
            "Não apaga nada",
          ]),
          list(
            "O que ocorre com o registro 3?\nawait db.update('tarefa', {'feita': 1},\n    where: 'id = ?', whereArgs: [3]);",
            ["É marcado como feito", "É excluído da tabela", "Muda de id"],
          ),
          list("O update e o delete devolvem o quê?", [
            "Quantas linhas foram afetadas",
            "O nome da tabela alterada",
            "A lista completa",
          ]),
          list("O delete devolveu 0. O que isso significa?", [
            "Nenhum registro tinha esse id",
            "Apagou o registro zero",
            "O banco foi apagado",
          ]),
          list("Antes de excluir de vez, o que fazer na tela?", [
            "Confirmar ou oferecer desfazer",
            "Excluir duas vezes, por garantia",
            "Fechar o app",
          ]),
          cards("Marcar uma tarefa como feita usa qual letra do CRUD?", [
            "U, de update",
            "C, de create",
            "D, de delete",
          ]),
          cards(
            "O que falta?\nawait db.delete('tarefa',\n    where: 'id = ?',\n    ______: [t.id]);",
            ["whereArgs", "values", "children"],
          ),
          list("Depois do update, o que fazer?", [
            "Atualizar a tela com os dados novos",
            "Criar a tabela de novo, do zero",
            "Desinstalar o app",
          ]),
        ],
      },
      {
        title: "Versão do banco e organização",
        summary: [
          "Mudou a estrutura? Aumente version e escreva onUpgrade.",
          "onUpgrade altera a tabela sem perder os dados.",
          "Deixe o banco em uma classe separada das telas.",
        ],
        questions: [
          list(
            "O app já está publicado e preciso de uma coluna nova. O que fazer?",
            [
              "Aumentar version e usar onUpgrade",
              "Pedir a todos que reinstalem",
              "Mudar o nome do app",
            ],
          ),
          list(
            "O que faz este comando?\nALTER TABLE tarefa ADD COLUMN prazo TEXT",
            [
              "Cria a coluna prazo",
              "Apaga a tabela tarefa",
              "Troca o título pelo prazo",
            ],
          ),
          cards(
            "O banco passou da versão 1 para a 2. O que é executado em quem já tinha o app?",
            ["onUpgrade", "onCreate", "onDelete"],
          ),
          cards(
            "Quem instala o app pela primeira vez já na versão 2 executa o quê?",
            ["onCreate", "onUpgrade", "Nenhum dos dois"],
          ),
          list("Por que o onCreate também precisa ter a coluna nova?", [
            "Quem instala agora não passa pelo onUpgrade",
            "O onUpgrade apaga o onCreate",
            "O SQLite pede a coluna duas vezes",
          ]),
          list("DROP TABLE no onUpgrade. Qual é o risco?", [
            "O usuário perde os dados",
            "O app fica mais bonito",
            "A versão volta para 1",
          ]),
          list("Onde colocar o código do banco?", [
            "Em uma classe própria, como TarefaDao",
            "Dentro do método build de cada tela",
            "No AndroidManifest",
          ]),
          list("Qual é a vantagem de separar o banco das telas?", [
            "Mudar um sem quebrar o outro",
            "O app ocupa duas telas",
            "O banco fica na nuvem",
          ]),
          list(
            "Tela chama dao.inserir(t). O que a tela precisa saber de SQL?",
            ["Nada", "Todos os comandos", "Só o DROP"],
          ),
          cards(
            "Preciso gravar 3 registros: ou todos, ou nenhum. O que usar?",
            ["Uma transação", "Três telas", "Um SnackBar"],
          ),
        ],
      },
    ],
  },
  {
    title: "Unidade 22 · Formulários e Firebase",
    description: "Aulas 81 a 85",
    goal: "Validar dados e guardar na nuvem.",
    lessons: [
      {
        title: "Validar formulários",
        summary: [
          "Form com GlobalKey<FormState> e TextFormField.",
          "validator devolve null se está certo ou a mensagem de erro.",
          "formKey.currentState!.validate() confere todos.",
        ],
        questions: [
          cards("Qual campo permite validação em um Form?", [
            "TextFormField",
            "Text",
            "Divider",
          ]),
          cards("O que o validator devolve quando está tudo certo?", [
            "null",
            "true",
            "'ok'",
          ]),
          list("O que o validator devolve quando há erro?", [
            "A mensagem de erro",
            "A palavra false",
            "O número 0",
          ]),
          cards(
            "O que aparece se o campo estiver vazio?\nvalidator: (v) {\n  if (v == null || v.trim().isEmpty) {\n    return 'Informe o nome';\n  }\n  return null;\n}",
            ["Informe o nome", "null", "Nada"],
          ),
          cards("Qual método confere todos os campos?", [
            "validate()",
            "check()",
            "test()",
          ]),
          cards(
            "O que falta?\nif (formKey.currentState!.______()) {\n  salvar();\n}",
            ["validate", "dispose", "build"],
          ),
          cards(
            "O que aparece no console?\nString? idade(String? v) {\n  final n = int.tryParse(v ?? '');\n  if (n == null) return 'Digite um número';\n  if (n < 0) return 'Idade inválida';\n  return null;\n}\n\nvoid main() {\n  print(idade('dez'));\n}",
            ["Digite um número", "Idade inválida", "null"],
          ),
          cards(
            "O que aparece no console?\nString? email(String v) =>\n    v.contains('@')\n        ? null : 'E-mail inválido';\n\nvoid main() {\n  print(email('ana.com'));\n}",
            ["E-mail inválido", "null", "ana.com"],
          ),
          list("Para que serve a GlobalKey no Form?", [
            "Acessar o estado do formulário",
            "Abrir o app com uma senha geral",
            "Traduzir os campos",
          ]),
          list("Qual mensagem de erro ajuda mais?", [
            "A senha precisa de 8 letras ou mais",
            "O campo contém um valor inválido",
            "Erro",
          ]),
        ],
      },
      {
        title: "Boas práticas em formulários",
        summary: [
          "Teclado certo, rótulo claro, só os campos necessários.",
          "Mostre o erro perto do campo e mantenha o que foi digitado.",
          "Validar no app ajuda, mas o servidor também precisa validar.",
        ],
        questions: [
          list("Qual teclado usar no e-mail?", [
            "TextInputType.emailAddress",
            "TextInputType.phone",
            "TextInputType.number",
          ]),
          list("O erro aparece onde?", [
            "Perto do campo com problema",
            "Só no console do programador",
            "Em outra tela",
          ]),
          list("Deu erro no envio. O que fazer com os dados digitados?", [
            "Manter nos campos",
            "Apagar tudo",
            "Mandar para outro usuário",
          ]),
          list("O app valida. O servidor precisa validar também?", [
            "Sim, dá para burlar o app",
            "Não, seria repetido",
            "Não, o app nunca falha",
          ]),
          list("Cadastro para receber notícias pede CPF. O que acha?", [
            "Pede mais do que precisa",
            "Certo, quanto mais dados melhor",
            "Obrigatório por lei",
          ]),
          list("Quando validar cada campo?", [
            "Depois que a pessoa sai dele ou envia",
            "Antes de digitar a primeira letra",
            "Só no dia seguinte",
          ]),
          list("O que faz textInputAction: TextInputAction.next?", [
            "O teclado leva ao próximo campo",
            "Fecha o aplicativo",
            "Envia o formulário duas vezes",
          ]),
          list("Telefone: como ajudar a digitar?", [
            "Mostrar um exemplo: (85) 99999-0000",
            "Recusar o número sem explicar o motivo",
            "Pedir por extenso",
          ]),
          list("Só a borda fica vermelha no erro. O que falta?", [
            "Um texto dizendo o problema",
            "Uma borda mais grossa",
            "Um som alto",
          ]),
          list("Senha: qual botão ajuda?", [
            "Mostrar ou esconder o texto",
            "Copiar a senha para o grupo",
            "Pintar o campo",
          ]),
        ],
      },
      {
        title: "Conhecer o Firebase",
        summary: [
          "Firebase: serviços do Google na nuvem. Firestore: banco. Authentication: login.",
          "flutterfire configure liga o app ao projeto.",
          "Firebase.initializeApp() vem antes do runApp.",
        ],
        questions: [
          list("O que é o Firebase?", [
            "Serviços na nuvem do Google",
            "Emulador do Android",
            "Linguagem de programação",
          ]),
          cards("Qual serviço é o banco de dados?", [
            "Firestore",
            "Authentication",
            "Hot reload",
          ]),
          cards("Qual serviço cuida do login?", [
            "Authentication",
            "Firestore",
            "pub.dev",
          ]),
          list("Qual comando liga o app ao projeto Firebase?", [
            "flutterfire configure",
            "flutter doctor --cloud",
            "dart fix",
          ]),
          list("O que deve ser chamado antes do runApp?", [
            "Firebase.initializeApp()",
            "Navigator.pop(context)",
            "setState()",
          ]),
          list("Por que main vira async com Firebase?", [
            "É preciso esperar a inicialização",
            "O Firebase só roda à noite",
            "Para o app abrir mais devagar",
          ]),
          cards("Qual pacote é a base para usar Firebase?", [
            "firebase_core",
            "sqflite",
            "path",
          ]),
          list("Qual é a diferença para o SQLite?", [
            "Os dados ficam na nuvem",
            "Os dados ficam em papel",
            "Não há diferença",
          ]),
          list("O plano grátis do Firebase tem limites?", [
            "Sim, confira o uso",
            "Não, é ilimitado",
            "Não existe plano grátis",
          ]),
          cards("Dois celulares com o mesmo app veem os mesmos dados?", [
            "Sim, pela nuvem",
            "Não, nunca",
            "Só com cabo",
          ]),
        ],
      },
      {
        title: "Gravar e ler no Firestore",
        summary: [
          "Coleção guarda documentos. Documento é parecido com um Map.",
          "add cria. snapshots() avisa a cada mudança. StreamBuilder mostra na tela.",
          "Regras de segurança definem quem lê e quem escreve.",
        ],
        questions: [
          cards("O que uma coleção guarda?", [
            "Documentos",
            "Telas",
            "Teclados",
          ]),
          cards("Com o que um documento se parece?", [
            "Com um Map",
            "Com um número",
            "Com uma foto",
          ]),
          list(
            "O que este código faz?\nawait FirebaseFirestore.instance\n    .collection('contatos')\n    .add({'nome': 'Ana'});",
            [
              "Cria um documento em contatos",
              "Apaga a coleção contatos",
              "Lê o nome da Ana",
            ],
          ),
          list("O que o snapshots() oferece?", [
            "Atualização a cada mudança",
            "Uma foto da tela do usuário",
            "Uma cópia impressa",
          ]),
          cards("Qual widget mostra os dados que chegam sem parar?", [
            "StreamBuilder",
            "SizedBox",
            "TextField",
          ]),
          list("O que é um Stream?", [
            "Vários valores ao longo do tempo",
            "Um valor que chega uma vez",
            "Um tipo de botão",
          ]),
          list("Regras do Firestore abertas a todos. Qual é o risco?", [
            "Qualquer um lê e apaga os dados",
            "O app fica mais seguro",
            "Os dados ficam em inglês",
          ]),
          list("Quem deveria alterar um contato?", [
            "O usuário dono, com login",
            "Qualquer visitante do app",
            "Ninguém, nunca",
          ]),
          list("Sem internet, o que o app deve fazer ao salvar?", [
            "Avisar ou guardar para enviar depois",
            "Dizer que salvou na nuvem, mesmo sem salvar",
            "Fechar sozinho",
          ]),
          list("Dados reais de alunos em projeto de teste. O que fazer?", [
            "Usar nomes inventados",
            "Usar, é só a turma",
            "Publicar para testar",
          ]),
        ],
      },
    ],
  },
  {
    title: "Unidade 23 · Aparência e telas",
    description: "Aulas 86 a 90: apoio ao projeto",
    goal: "Cuidar do tema, das animações e dos tamanhos de tela.",
    lessons: [
      {
        title: "Temas e estilos",
        summary: [
          "ThemeData define cores e textos do app todo. ColorScheme.fromSeed cria a paleta.",
          "Theme.of(context) lê o tema.",
          "theme, darkTheme e themeMode cuidam do claro e do escuro.",
        ],
        questions: [
          list("Para que serve o ThemeData?", [
            "Definir a aparência do app todo",
            "Guardar os dados do usuário",
            "Criar rotas",
          ]),
          list("O que faz ColorScheme.fromSeed?", [
            "Cria a paleta a partir de uma cor",
            "Planta uma semente no jogo",
            "Apaga as cores",
          ]),
          list("Como usar a cor do tema em um widget?", [
            "Theme.of(context)",
            "Navigator.of(context)",
            "Color.now()",
          ]),
          list("Mudei a cor no tema. O que ocorre?", [
            "Muda em todas as telas que o usam",
            "Muda só no botão que toquei",
            "Nada, precisa mudar uma a uma",
          ]),
          cards("Qual parâmetro define o tema escuro?", [
            "darkTheme",
            "nightMode",
            "black",
          ]),
          list("O que faz ThemeMode.system?", [
            "Segue a escolha do celular",
            "Usa sempre o tema claro",
            "Muda a cada hora",
          ]),
          list("Escrever Colors.blue em 40 lugares. Qual é o problema?", [
            "Difícil de mudar depois",
            "O azul acaba depois de 30",
            "O app não compila",
          ]),
          list("Texto preto fixo no tema escuro. O que ocorre?", [
            "Some no fundo escuro",
            "Fica mais bonito",
            "Vira branco sozinho",
          ]),
          cards(
            "O que falta?\nMaterialApp(\n  ______: ThemeData(\n    colorScheme: ColorScheme.fromSeed(\n      seedColor: Colors.teal),\n  ),\n)",
            ["theme", "home", "title"],
          ),
          list("Como usar uma fonte própria?", [
            "Declarar no pubspec.yaml",
            "Colar no main.dart",
            "Instalar no celular do usuário",
          ]),
        ],
      },
      {
        title: "Animações",
        summary: [
          "AnimatedContainer, AnimatedOpacity: mude o valor com setState e ele anima.",
          "duration: quanto tempo. curve: o ritmo.",
          "Hero: imagem que viaja entre duas telas.",
        ],
        questions: [
          list("O que o AnimatedContainer anima?", [
            "Mudanças de tamanho e cor",
            "O texto que sai no console",
            "O som do celular",
          ]),
          cards("O que define a duração?", ["duration", "time", "speed"]),
          list(
            "O que ocorre ao mudar grande com setState?\nAnimatedContainer(\n  duration: const Duration(\n      milliseconds: 300),\n  width: grande ? 200 : 100,\n  height: 50,\n  color: Colors.orange,\n)",
            [
              "A largura muda aos poucos",
              "A largura muda de repente",
              "A caixa some",
            ],
          ),
          list("Quanto dura a animação de 300 milissegundos?", [
            "Menos de meio segundo",
            "Cerca de 3 segundos",
            "5 minutos",
          ]),
          cards("Qual widget faz aparecer e sumir aos poucos?", [
            "AnimatedOpacity",
            "Divider",
            "AppBar",
          ]),
          list("O que faz o Hero?", [
            "Leva a imagem de uma tela à outra",
            "Deixa o usuário mais forte",
            "Cria um jogo",
          ]),
          list("O que é a curve?", [
            "O ritmo da animação",
            "O canto da caixa",
            "A forma do celular",
          ]),
          list("Toda a tela pisca e gira. Qual é o problema?", [
            "Distrai e pode fazer mal a alguém",
            "Deixa o app com cara de profissional",
            "Economiza bateria",
          ]),
          list("Para que serve uma boa animação?", [
            "Mostrar o que mudou",
            "Esconder a demora de um erro",
            "Encher a tela",
          ]),
          list('Pessoa ativou "remover animações" no celular. O que fazer?', [
            "Respeitar e reduzir",
            "Ignorar a escolha",
            "Aumentar a duração",
          ]),
        ],
      },
      {
        title: "Telas de tamanhos diferentes",
        summary: [
          "MediaQuery.sizeOf(context) dá o tamanho da tela. LayoutBuilder dá o espaço disponível.",
          "Celular: uma coluna. Tablet: lista e detalhe lado a lado.",
          "Evite largura fixa. Use Expanded, Flexible e Wrap.",
        ],
        questions: [
          list("O que o MediaQuery informa?", [
            "O tamanho da tela",
            "O nome do usuário",
            "A senha do Wi-Fi",
          ]),
          list("O que o LayoutBuilder informa?", [
            "O espaço disponível para o widget",
            "A quantidade de memória do celular",
            "O idioma",
          ]),
          list(
            "O que aparece em uma tela de 800 de largura?\nLayoutBuilder(\n  builder: (context, c) =>\n    c.maxWidth > 600\n        ? const Duas()\n        : const Uma(),\n)",
            ["Duas", "Uma", "As duas, sobrepostas"],
          ),
          list("Botão com width: 400 em celular de 360. O que ocorre?", [
            "Não cabe na tela",
            "Fica perfeito",
            "O celular aumenta",
          ]),
          list("O que faz o Wrap?", [
            "Passa para a linha de baixo quando não cabe",
            "Corta os itens que não cabem na primeira linha",
            "Embrulha o app para presente",
          ]),
          list("No tablet, o que aproveita melhor o espaço?", [
            "Lista de um lado e detalhe do outro",
            "Uma lista esticada na tela toda",
            "Letras gigantes",
          ]),
          list("Celular deitado: o que testar?", [
            "Se a tela rola e nada some",
            "Se a música toca",
            "Se a bateria carrega",
          ]),
          list("O que faz o Flexible?", [
            "Ocupa o espaço, podendo ser menor",
            "Permite dobrar a tela do celular",
            "Fixa o tamanho em 10",
          ]),
          list("Onde testar vários tamanhos sem ter os aparelhos?", [
            "Em emuladores diferentes",
            "Na loja de celulares",
            "No papel",
          ]),
          list("Por que evitar números fixos de largura?", [
            "Cada aparelho tem um tamanho",
            "O Dart não aceita números",
            "O número muda sozinho",
          ]),
        ],
      },
      {
        title: "Imagens, ícones e acessibilidade",
        summary: [
          "Image.asset: do projeto (declare no pubspec). Image.network: da internet.",
          "semanticLabel descreve a imagem para o leitor de tela.",
          "Contraste, toque de 48 e texto que cresce.",
        ],
        questions: [
          cards("Qual mostra uma imagem do projeto?", [
            "Image.asset",
            "Image.network",
            "Icon",
          ]),
          cards("Qual mostra uma imagem da internet?", [
            "Image.network",
            "Image.asset",
            "Text",
          ]),
          list('"Unable to load asset." O que verificar?', [
            "Se a pasta está no pubspec.yaml",
            "Se a internet está ligada",
            "Se a foto é bonita",
          ]),
          list("Para que serve o semanticLabel?", [
            "Descrever a imagem a quem não vê",
            "Dar nome ao arquivo da imagem",
            "Diminuir a imagem",
          ]),
          list("A imagem da internet não carregou. O que oferecer?", [
            "Um desenho reserva com errorBuilder",
            "Um espaço vazio, sem nenhum aviso",
            "Um alarme",
          ]),
          cards("Qual leitor de tela vem no Android?", [
            "TalkBack",
            "Playback",
            "Hotspot",
          ]),
          list("O que BoxFit.cover faz?", [
            "Preenche a área, cortando o que sobra",
            "Mostra a imagem de costas",
            "Deixa a imagem em preto e branco",
          ]),
          list("Ícone sozinho no botão. O que acrescentar?", [
            "Um tooltip",
            "Outro ícone igual",
            "Uma borda",
          ]),
          list("Foto enorme em uma miniatura. O que melhora?", [
            "Usar uma versão menor",
            "Usar uma versão maior",
            "Mostrar duas vezes",
          ]),
          cards(
            "O que declarar no pubspec para usar a pasta?\nflutter:\n  ______:\n    - assets/imagens/",
            ["assets", "photos", "folder"],
          ),
        ],
      },
    ],
  },
  {
    title: "Unidade 24 · Estado global e APIs",
    description: "Aulas 86 a 90: apoio ao projeto",
    goal: "Compartilhar dados entre telas e buscar dados da internet.",
    lessons: [
      {
        title: "Estado local e global",
        summary: [
          "Local: só uma tela usa, como o texto de um campo. setState basta.",
          "Global: várias telas usam, como carrinho e usuário logado.",
          "Ponha o estado no lugar mais próximo de quem usa.",
        ],
        questions: [
          cards("O texto de um campo é qual estado?", [
            "Local",
            "Global",
            "Nenhum",
          ]),
          cards("O carrinho de compras é qual estado?", [
            "Global",
            "Local",
            "Fixo",
          ]),
          cards("O usuário logado é qual estado?", [
            "Global",
            "Local",
            "Constante",
          ]),
          cards("Para estado local, o que basta?", [
            "setState",
            "Um servidor",
            "Firebase",
          ]),
          list(
            "Passar o carrinho por 8 telas pelo construtor. Qual é o problema?",
            [
              "Fica repetitivo e difícil de manter",
              "O carrinho perde produtos no caminho",
              "O Flutter só permite 3",
            ],
          ),
          list("A aba atual da barra inferior costuma ser qual estado?", [
            "Local da tela principal",
            "Global da internet",
            "Do Android",
          ]),
          list("Tudo no estado global. Qual é o risco?", [
            "Difícil saber quem mudou o quê",
            "O app passa a abrir mais rápido",
            "O código some",
          ]),
          list("Onde guardar o estado usado por dois widgets irmãos?", [
            "No pai dos dois",
            "Em cada um, com uma cópia",
            "No pubspec.yaml",
          ]),
          list(
            "Duas cópias do mesmo dado em telas diferentes. O que pode ocorrer?",
            [
              "Uma fica desatualizada",
              "As duas se juntam",
              "O dado fica mais seguro",
            ],
          ),
          cards("Tema claro ou escuro escolhido no app é qual estado?", [
            "Global",
            "Local",
            "Aleatório",
          ]),
        ],
      },
      {
        title: "Provider",
        summary: [
          "Provider: pacote que compartilha dados na árvore.",
          "ChangeNotifier guarda os dados. notifyListeners() avisa. watch escuta, read só chama.",
          "Outras opções: Riverpod e Bloc.",
        ],
        questions: [
          list("O que o Provider faz?", [
            "Compartilha dados entre widgets",
            "Fornece internet para o app",
            "Vende aplicativos",
          ]),
          list("O que faz notifyListeners()?", [
            "Avisa que os dados mudaram",
            "Manda e-mail ao usuário",
            "Toca uma notificação",
          ]),
          cards("Qual classe costuma guardar os dados?", [
            "ChangeNotifier",
            "SizedBox",
            "AppBar",
          ]),
          cards(
            "O que falta para a tela atualizar?\nclass Carrinho extends ChangeNotifier {\n  int itens = 0;\n  void adicionar() {\n    itens++;\n    ______();\n  }\n}",
            ["notifyListeners", "setState", "print"],
          ),
          list("context.watch<Carrinho>() serve para quê?", [
            "Ler e redesenhar quando mudar",
            "Só chamar um método, sem ouvir",
            "Apagar o carrinho",
          ]),
          list("context.read<Carrinho>() serve para quê?", [
            "Chamar um método, como no toque",
            "Redesenhar a cada segundo",
            "Criar outra tela",
          ]),
          list("Onde fica o ChangeNotifierProvider?", [
            "Acima das telas que usam os dados",
            "Dentro do Text que mostra o total",
            "No fim do arquivo SQL",
          ]),
          list('"Could not find the correct Provider." O que houve?', [
            "O Provider não está acima desse widget",
            "O celular está sem sinal da operadora",
            "O nome do app é longo",
          ]),
          cards("Quais são outras opções de gerenciamento de estado?", [
            "Riverpod e Bloc",
            "Figma e Canva",
            "Git e GitHub",
          ]),
          cards("Dentro de onPressed, qual usar?", ["read", "watch", "build"]),
        ],
      },
      {
        title: "Buscar dados de uma API",
        summary: [
          "Pacote http: http.get(Uri.parse('...')). Devolve statusCode e body.",
          "200: deu certo. jsonDecode transforma o texto em Map ou List.",
          "Sempre com await e try.",
        ],
        questions: [
          cards("Qual pacote faz pedidos à internet?", [
            "http",
            "path",
            "sqflite",
          ]),
          cards("O que indica statusCode 200?", [
            "Deu certo",
            "Não encontrado",
            "Erro no servidor",
          ]),
          cards("O que indica statusCode 404?", [
            "Não encontrado",
            "Deu certo",
            "Sem internet",
          ]),
          list("O que o body contém?", [
            "O texto da resposta",
            "O corpo da tela",
            "O tamanho do app",
          ]),
          list(
            "O que aparece no console?\nimport 'dart:convert';\n\nvoid main() {\n  var t = '{\"cidade\": \"Fortaleza\"}';\n  var d = jsonDecode(t);\n  print(d['cidade']);\n}",
            ["Fortaleza", "cidade", '{"cidade": "Fortaleza"}'],
          ),
          cards(
            'O que aparece no console?\nimport \'dart:convert\';\n\nvoid main() {\n  var t = \'[{"n": "Ana"}, {"n": "Leo"}]\';\n  List l = jsonDecode(t);\n  print(l.length);\n}',
            ["2", "1", "Ana"],
          ),
          cards(
            "O que falta?\nfinal r = ______ http.get(\n    Uri.parse('https://viacep.com.br/ws/'\n        '60000000/json/'));",
            ["await", "void", "new"],
          ),
          list("Para que serve Uri.parse?", [
            "Transformar o texto em endereço",
            "Traduzir a página para português",
            "Converter em número",
          ]),
          list("A API do ViaCEP recebe um CEP e devolve o quê?", [
            "O endereço",
            "O dono da casa",
            "A previsão do tempo",
          ]),
          list("Permissão de internet no Android fica onde?", [
            "No AndroidManifest.xml",
            "No arquivo main.dart",
            "No Text",
          ]),
        ],
      },
      {
        title: "Tratar erros e mostrar na tela",
        summary: [
          "FutureBuilder: carregando, erro ou dados.",
          "snapshot.hasError, snapshot.hasData.",
          "Não crie o Future dentro do build: ele se repete.",
        ],
        questions: [
          list("Quais são os três estados de uma busca?", [
            "Carregando, erro e dados",
            "Norte, sul e leste",
            "Início, recreio e fim",
          ]),
          list("O que mostrar com snapshot.hasError?", [
            "Mensagem e botão tentar de novo",
            "A tela em branco",
            "O código do erro em inglês",
          ]),
          list(
            "O que aparece enquanto os dados não chegam?\nif (s.hasError) return const Text('Falhou');\nif (!s.hasData) {\n  return const CircularProgressIndicator();\n}\nreturn Text('${s.data}');",
            [
              "O indicador de carregamento",
              "O texto Falhou, em vermelho",
              "O texto null",
            ],
          ),
          cards("Onde criar o Future da busca?", [
            "No initState",
            "Dentro do build",
            "No Text",
          ]),
          list("Future criado dentro do build. O que ocorre?", [
            "A busca se repete a cada redesenho",
            "A busca acontece uma vez só",
            "O app não abre",
          ]),
          list("A API demora para sempre. O que usar?", [
            "timeout",
            "sleep eterno",
            "Outra API sem testar",
          ]),
          cards(
            "O que aparece no console?\nFuture<String> buscar() async {\n  throw Exception('sem internet');\n}\n\nvoid main() async {\n  try {\n    print(await buscar());\n  } catch (e) {\n    print('Tente de novo');\n  }\n}",
            ["Tente de novo", "sem internet", "null"],
          ),
          list("A API devolveu 500. O que fazer?", [
            "Avisar e permitir tentar de novo",
            "Mostrar os dados mesmo assim",
            "Culpar o usuário",
          ]),
          list("Chave secreta da API escrita no app. Qual é o risco?", [
            "Alguém extrai a chave do app",
            "A chave perde a validade à noite",
            "O app fica sem ícone",
          ]),
          list("A internet caiu, e já temos dados salvos. O que mostrar?", [
            "Os dados salvos, avisando a data",
            "Nada até a internet voltar",
            "Dados inventados",
          ]),
        ],
      },
    ],
  },
  {
    title: "Unidade 25 · Projeto final",
    description: "Aulas 91 a 100",
    goal: "Planejar, construir, testar e apresentar um aplicativo completo.",
    lessons: [
      {
        title: "Planejar o hackathon",
        summary: [
          "Problema, público, 3 funções principais e telas no papel.",
          "Requisitos: 3 telas ou mais, navegação, lista, formulário e dados salvos.",
          "Divida: telas, dados, testes e apresentação.",
        ],
        questions: [
          list("O que é um hackathon?", [
            "Maratona para criar um projeto",
            "Aula sobre invasão de sistemas",
            "Prova individual de Dart",
          ]),
          list("O que definir primeiro?", [
            "O problema e quem tem o problema",
            "A cor do ícone do aplicativo",
            "O nome da empresa",
          ]),
          cards("Quantas funções principais escolher para começar?", [
            "Umas 3",
            "Umas 40",
            "Nenhuma",
          ]),
          list("Por que desenhar as telas antes?", [
            "Errar no papel é rápido",
            "O Flutter exige o desenho",
            "O papel vai para a loja",
          ]),
          list("Qual ideia cabe em 10 aulas?", [
            "Agenda de provas da turma",
            "Rede social com 1 milhão de pessoas",
            "Novo sistema operacional",
          ]),
          list("Como dividir o trabalho?", [
            "Por partes, com um responsável em cada",
            "Todos no mesmo arquivo ao mesmo tempo",
            "Um faz e os outros assistem",
          ]),
          list("O que usar para não perder o código da equipe?", [
            "Git e GitHub",
            "Pen drive do colega",
            "Fotos da tela",
          ]),
          list("O que fazer primeiro no código?", [
            "O caminho principal funcionando",
            "A animação de abertura do app",
            "A tela Sobre",
          ]),
          list("Na metade do prazo, falta muito. O que fazer?", [
            "Cortar funções secundárias",
            "Aumentar a lista de ideias",
            "Trocar de tema",
          ]),
          list("Quais dados o app vai pedir? Por que pensar nisso cedo?", [
            "Define o banco e a privacidade",
            "Define o tamanho do celular",
            "Não faz diferença",
          ]),
        ],
      },
      {
        title: "Montar o projeto",
        summary: [
          "Pastas: lib/telas, lib/modelos, lib/dados, lib/widgets.",
          "Integre cedo: junte as partes todo dia.",
          "Nomes claros e widgets pequenos.",
        ],
        questions: [
          list("Onde guardar as telas?", [
            "lib/telas",
            "android/telas",
            "Na raiz do computador",
          ]),
          cards("Onde guardar a classe Tarefa?", [
            "lib/modelos",
            "assets/imagens",
            "test/fotos",
          ]),
          cards("Onde guardar o código do SQLite?", [
            "lib/dados",
            "lib/telas/botao",
            "web",
          ]),
          list("Nome de arquivo em Dart segue qual padrão?", [
            "tela_inicial.dart",
            "TelaInicial.dart",
            "Tela Inicial.dart",
          ]),
          list("Por que juntar as partes todo dia?", [
            "O problema aparece cedo",
            "O GitHub cobra por semana",
            "O código estraga à noite",
          ]),
          list("O mesmo cartão aparece em 3 telas. O que fazer?", [
            "Criar um widget reutilizável",
            "Copiar e colar 3 vezes",
            "Tirar de 2 telas",
          ]),
          list("Qual é a ordem que ajuda?", [
            "Modelo, dados, telas, visual",
            "Visual, ícone, slogan, modelo",
            "Loja, propaganda, código, ideia",
          ]),
          list("A tela funciona com dados de mentira. Isso ajuda?", [
            "Sim, permite trabalhar antes do banco",
            "Não, é proibido testar assim",
            "Não, o Flutter apaga",
          ]),
          list("Mensagem de commit útil: qual?", [
            "Cria tela de cadastro de provas",
            "mudei umas coisas aqui",
            "mudei",
          ]),
          list("O main.dart tem 1.500 linhas. O que fazer?", [
            "Separar em arquivos",
            "Comemorar o tamanho",
            "Escrever mais 500",
          ]),
        ],
      },
      {
        title: "Testar e corrigir",
        summary: [
          "flutter analyze aponta problemas. flutter test executa os testes.",
          "Teste em celular real, sem internet, com letra grande e com campos vazios.",
          "Peça a alguém de fora para usar sem ajuda.",
        ],
        questions: [
          cards("Qual comando aponta problemas no código?", [
            "flutter analyze",
            "flutter look",
            "flutter smile",
          ]),
          cards("Qual comando executa os testes?", [
            "flutter test",
            "flutter exam",
            "flutter try",
          ]),
          list(
            "O que este teste confere?\ntest('70% compensa', () {\n  expect(melhor(3.5, 5.0), 'Álcool');\n});",
            [
              "A regra do combustível",
              "A cor do botão",
              "A velocidade da internet",
            ],
          ),
          list("O que um teste de widget faz?", [
            "Monta o widget e confere a tela",
            "Mede o tamanho do celular",
            "Vende o widget",
          ]),
          list("Qual situação testar no celular real?", [
            "Sem internet",
            "Só com tudo perfeito",
            "Só na tela inicial",
          ]),
          list("O app fecha sozinho. O que ler primeiro?", [
            "A mensagem de erro no console",
            "A avaliação do colega na loja",
            "O manual do celular",
          ]),
          list('"setState() called after dispose()." O que houve?', [
            "A tela fechou antes da resposta",
            "O botão foi tocado devagar",
            "O celular foi trocado",
          ]),
          list('"Null check operator used on a null value." O que procurar?', [
            "Um ! usado em valor nulo",
            "Uma vírgula a mais",
            "Um texto longo",
          ]),
          list("Quem deve testar além da equipe?", [
            "Alguém que nunca viu o app",
            "Só quem escreveu o código",
            "Ninguém",
          ]),
          list("Achou 10 defeitos na véspera. Qual corrigir primeiro?", [
            "O que impede o uso principal",
            "O texto 2 pixels torto",
            "O mais fácil de contar",
          ]),
        ],
      },
      {
        title: "Gerar o app e publicar",
        summary: [
          "flutter build apk: arquivo para instalar. flutter build appbundle: para a Google Play.",
          "Ícone, nome, versão no pubspec e assinatura digital.",
          "A loja pede política de privacidade e informações sobre os dados.",
        ],
        questions: [
          list("Qual comando gera um arquivo para instalar no Android?", [
            "flutter build apk",
            "flutter print app",
            "flutter zip",
          ]),
          list("Qual comando gera o arquivo para a Google Play?", [
            "flutter build appbundle",
            "flutter build playstore",
            "flutter run",
          ]),
          list("Em version: 1.2.0+5, o que é o 5?", [
            "O número da compilação",
            "A nota do app",
            "A quantidade de telas",
          ]),
          list("Vou enviar uma atualização. O que aumentar?", [
            "A versão no pubspec.yaml",
            "O preço do celular",
            "O nome do app",
          ]),
          list("Para que serve a assinatura digital?", [
            "Provar que o app é do mesmo autor",
            "Enfeitar a tela inicial do app",
            "Pagar a loja",
          ]),
          list("Perdi a chave de assinatura. Qual é o problema?", [
            "Fica difícil atualizar o app",
            "O app fica mais rápido",
            "Nada acontece",
          ]),
          list("O app coleta e-mail. O que a loja pede?", [
            "Política de privacidade",
            "Uma foto do autor do app",
            "O e-mail de todos",
          ]),
          list("APK recebido por mensagem de desconhecido. O que fazer?", [
            "Não instalar",
            "Instalar para testar",
            "Enviar aos amigos",
          ]),
          list("O modo debug é mais lento. Como medir a velocidade real?", [
            "Com flutter run --release",
            "Com o celular desligado",
            "Com dois emuladores",
          ]),
          list("O que não deve ir para o GitHub?", [
            "A chave de assinatura e as senhas",
            "O arquivo main.dart e os widgets",
            "O README",
          ]),
        ],
      },
      {
        title: "Apresentar o app",
        summary: [
          "Problema, demonstração ao vivo, como foi feito, o que aprendemos.",
          "Tenha um vídeo reserva e o celular carregado.",
          "Mostre o app sendo usado, não o código inteiro.",
        ],
        questions: [
          list("Como começar a apresentação?", [
            "Pelo problema que o app resolve",
            "Pela lista de pacotes instalados",
            "Pela versão do Dart",
          ]),
          list("O que mais convence?", [
            "Usar o app ao vivo",
            "Ler o main.dart inteiro",
            "Mostrar o logotipo 5 minutos",
          ]),
          list("O emulador travou na hora. O que ter?", [
            "Um vídeo gravado antes",
            "Uma desculpa longa",
            "Outro tema",
          ]),
          list("Como mostrar o celular no projetor?", [
            "Espelhando a tela",
            "Levantando o aparelho",
            "Desenhando no quadro",
          ]),
          list("O que preparar no app antes da demonstração?", [
            "Dados de exemplo que façam sentido",
            "Uma lista vazia, para ser sincero",
            "Nomes como aaa e teste123",
          ]),
          list("Perguntaram por que SQLite e não Firebase. O que responder?", [
            "O motivo ligado ao projeto",
            "Foi o primeiro que achamos",
            "Não sei, foi o colega",
          ]),
          list("Qual frase mostra aprendizado?", [
            "Guardávamos só na memória e passamos a gravar",
            "Foi tudo muito fácil desde o primeiro dia",
            "O professor pediu",
          ]),
          list("O que pôr no README do GitHub?", [
            "O que faz, imagens e como executar",
            "A senha do banco, para facilitar",
            "Só o nome da turma",
          ]),
          list("Qual é um bom próximo passo?", [
            "Testar com usuários e melhorar",
            "Apagar o projeto",
            "Refazer em outra linguagem sem motivo",
          ]),
          list("Depois da disciplina, como continuar aprendendo?", [
            "Criar um app pequeno que você usaria",
            "Decorar o nome de todos os widgets",
            "Esperar a próxima versão",
          ]),
        ],
      },
    ],
  },
];
