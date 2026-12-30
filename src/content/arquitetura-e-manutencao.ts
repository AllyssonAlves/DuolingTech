import { cards, list, type Unit } from "./shared";

export const course = {
  title: "Arquitetura e Manutenção de Computadores",
  imageSrc: "/arquitetura/curso.svg",
};

// Follows the 16 weeks of the subject plan
export const units: Unit[] = [
  {
    title: "Unidade 1 · História da computação",
    description: "Aulas 1 a 3",
    goal: "Conhecer as pessoas e as invenções que levaram do ábaco ao computador atual.",
    lessons: [
      {
        title: "Antes do computador eletrônico",
        summary: [
          "O ábaco foi uma das primeiras ferramentas de cálculo.",
          "A Pascalina (1642) somava e subtraía com engrenagens.",
          "Hollerith usou cartões perfurados para acelerar o censo dos Estados Unidos, em 1890.",
        ],
        questions: [
          cards("Qual ferramenta antiga faz contas com peças que deslizam?", [
            "Ábaco",
            "Pascalina",
            "Cartão perfurado",
          ]),
          list("O que a Pascalina fazia?", [
            "Somava e subtraía",
            "Imprimia textos",
            "Guardava fotos",
          ]),
          cards("Como a Pascalina funcionava?", [
            "Com engrenagens",
            "Com eletricidade",
            "Com transistores",
          ]),
          cards("Quem inventou a Pascalina?", [
            "Blaise Pascal",
            "Alan Turing",
            "Bill Gates",
          ]),
          cards("Para que Hollerith usou cartões perfurados?", [
            "Acelerar o censo",
            "Enviar cartas",
            "Tocar música",
          ]),
          list("Em um cartão perfurado, o que representava a informação?", [
            "A posição dos furos",
            "A cor do papel",
            "O peso do cartão",
          ]),
          cards("A empresa de Hollerith deu origem a qual companhia?", [
            "IBM",
            "Apple",
            "Microsoft",
          ]),
          list("O que essas máquinas tinham em comum?", [
            "Ajudavam a calcular",
            "Usavam internet",
            "Tinham tela",
          ]),
          list("Qual veio primeiro?", [
            "Ábaco",
            "Pascalina",
            "Máquina de Hollerith",
          ]),
          list("Por que as pessoas criaram máquinas de calcular?", [
            "Para errar menos e ganhar tempo",
            "Para substituir os livros da escola",
            "Para enviar mensagens a distância",
          ]),
        ],
      },
      {
        title: "Personagens da computação",
        summary: [
          "Charles Babbage projetou a Máquina Analítica, com ideias usadas até hoje.",
          "Ada Lovelace escreveu o que é considerado o primeiro programa.",
          "Alan Turing criou a base teórica da computação. Von Neumann descreveu o programa guardado na memória.",
        ],
        questions: [
          cards("Quem projetou a Máquina Analítica?", [
            "Charles Babbage",
            "Steve Jobs",
            "Herman Hollerith",
          ]),
          cards("Quem é considerada a primeira programadora?", [
            "Ada Lovelace",
            "Grace Hopper",
            "Marie Curie",
          ]),
          cards("Quem criou a base teórica da computação?", [
            "Alan Turing",
            "Blaise Pascal",
            "Henry Ford",
          ]),
          list("Qual ideia é ligada a Von Neumann?", [
            "Guardar o programa na memória",
            "Ligar computadores por satélite",
            "Usar o mouse para clicar",
          ]),
          list("Alan Turing também ficou conhecido por quê?", [
            "Ajudar a decifrar códigos de guerra",
            "Criar os primeiros cartões perfurados",
            "Montar o primeiro computador pessoal",
          ]),
          list("Grace Hopper teve papel importante em quê?", [
            "Linguagens de programação",
            "Fabricação de telas",
            "Redes sociais",
          ]),
          list("Para qual máquina Ada Lovelace escreveu instruções?", [
            "Máquina Analítica",
            "ENIAC",
            "IBM PC",
          ]),
          cards("Quem fundou a Microsoft com Paul Allen?", [
            "Bill Gates",
            "Steve Jobs",
            "John Von Neumann",
          ]),
          cards("Quem fundou a Apple com Steve Wozniak?", [
            "Steve Jobs",
            "Bill Gates",
            "Charles Babbage",
          ]),
          list("Os computadores atuais ainda seguem a ideia de Von Neumann?", [
            "Sim, na maior parte",
            "Não, foi abandonada",
            "Só os celulares seguem",
          ]),
        ],
      },
      {
        title: "1ª e 2ª gerações",
        summary: [
          "1ª geração: válvulas. Máquinas enormes, quentes e que falhavam muito. Exemplo: ENIAC (1946).",
          "2ª geração: transistores. Menores, mais rápidas e com menos defeitos.",
          "O transistor faz o papel da válvula gastando muito menos energia.",
        ],
        questions: [
          cards("Qual componente marcou a 1ª geração?", [
            "Válvula",
            "Transistor",
            "Microprocessador",
          ]),
          list("Qual componente marcou a 2ª geração?", [
            "Transistor",
            "Válvula",
            "Circuito integrado",
          ]),
          cards("O ENIAC é de qual geração?", ["1ª", "2ª", "4ª"]),
          list("Qual era um problema das válvulas?", [
            "Esquentavam e queimavam",
            "Eram pequenas demais",
            "Só funcionavam à noite",
          ]),
          list("O que o transistor trouxe de melhor?", [
            "Menor tamanho e menos calor",
            "Mais peso e mais calor",
            "Telas coloridas",
          ]),
          list("Que tamanho tinha o ENIAC?", [
            "Ocupava uma sala inteira",
            "Cabia em uma mochila",
            "Era como um celular",
          ]),
          list("Quem usava os primeiros computadores?", [
            "Governo, militares e universidades",
            "Lojas, mercados e farmácias",
            "Famílias com muito dinheiro",
          ]),
          cards("O transistor substituiu qual peça?", [
            "A válvula",
            "O teclado",
            "O disco rígido",
          ]),
          list("O que um transistor faz, de forma simples?", [
            "Liga e desliga a corrente",
            "Guarda fotos e vídeos",
            "Resfria o computador",
          ]),
          list("Por que trocar válvulas dava tanto trabalho?", [
            "Eram milhares e queimavam sempre",
            "Eram feitas de ouro maciço",
            "Ficavam em outro país",
          ]),
        ],
      },
      {
        title: "3ª, 4ª e 5ª gerações",
        summary: [
          "3ª geração: circuitos integrados (chips), com vários transistores em uma peça.",
          "4ª geração: microprocessador, a CPU inteira em um chip. Nasce o computador pessoal.",
          "5ª geração: inteligência artificial, processamento paralelo e internet.",
        ],
        questions: [
          list("Qual componente marcou a 3ª geração?", [
            "Circuito integrado",
            "Válvula",
            "Transistor solto",
          ]),
          cards("Qual componente marcou a 4ª geração?", [
            "Microprocessador",
            "Válvula",
            "Cartão perfurado",
          ]),
          list("Qual tema marca a 5ª geração?", [
            "Inteligência artificial",
            "Cartões perfurados",
            "Engrenagens",
          ]),
          list("O que é um circuito integrado?", [
            "Muitos transistores em um chip",
            "Um fio que liga dois PCs",
            "Uma válvula menor",
          ]),
          list("O que é um microprocessador?", [
            "A CPU inteira em um chip",
            "Um HD em miniatura",
            "Uma placa de som",
          ]),
          cards("Qual foi o primeiro microprocessador comercial da Intel?", [
            "4004",
            "Pentium",
            "Core i7",
          ]),
          cards("Em qual geração surgiu o computador pessoal?", [
            "4ª",
            "1ª",
            "2ª",
          ]),
          list("O que são vários núcleos trabalhando juntos?", [
            "Processamento paralelo",
            "Processamento manual",
            "Memória virtual",
          ]),
          list("Coloque em ordem.", [
            "Válvula, transistor, chip",
            "Chip, válvula, transistor",
            "Transistor, chip, válvula",
          ]),
          list("O que aconteceu com os computadores a cada geração?", [
            "Ficaram menores e mais rápidos",
            "Ficaram maiores e mais lentos",
            "Ficaram iguais, mudou só a cor",
          ]),
        ],
      },
    ],
  },
  {
    title: "Unidade 2 · Bits, bytes e conversões",
    description: "Aulas 4 a 7",
    goal: "Entender como o computador representa informações e converter entre binário e decimal.",
    lessons: [
      {
        title: "Bit e byte",
        summary: [
          "Bit é a menor informação: 0 ou 1. Byte é um grupo de 8 bits.",
          "Tudo vira bits: texto, foto, som e vídeo.",
          "Em textos simples, cada letra ocupa 1 byte.",
        ],
        questions: [
          list("O que é um bit?", [
            "A menor unidade de informação",
            "A maior unidade de informação",
            "O mesmo que 8 bytes",
          ]),
          cards("Quais valores um bit pode ter?", [
            "0 ou 1",
            "1 a 10",
            "A ou B",
          ]),
          cards("Quantos bits há em 1 byte?", ["8", "10", "16"]),
          cards("Quantos bits há em 2 bytes?", ["16", "8", "20"]),
          cards("Quantos bytes há em 32 bits?", ["4", "8", "2"]),
          cards(
            "A palavra CASA, sem acento, ocupa quantos bytes em texto simples?",
            ["4", "1", "8"],
          ),
          cards("Quantos valores diferentes cabem em 1 byte?", [
            "256",
            "8",
            "100",
          ]),
          list("Por que o computador usa só 0 e 1?", [
            "Representam desligado e ligado",
            "São os números mais bonitos",
            "Ocupam menos papel",
          ]),
          cards("Uma foto dentro do computador é guardada como o quê?", [
            "Bits",
            "Papel",
            "Luz",
          ]),
          list("O que é o código ASCII?", [
            "Uma tabela que liga letras a números",
            "Um programa que apaga arquivos",
            "Uma peça da placa-mãe",
          ]),
        ],
      },
      {
        title: "KB, MB, GB e TB",
        summary: [
          "Do menor para o maior: byte, KB, MB, GB, TB.",
          "No Windows, cada degrau vale 1.024 do anterior. Fabricantes de discos usam 1.000.",
          'Por isso um disco de "1 TB" aparece com cerca de 931 GB no Windows.',
        ],
        questions: [
          cards("Qual é a ordem do menor para o maior?", [
            "KB, MB, GB, TB",
            "MB, KB, TB, GB",
            "TB, GB, MB, KB",
          ]),
          cards("No Windows, 1 GB tem quantos MB?", ["1.024", "1.000", "100"]),
          cards("Para o fabricante de discos, 1 TB tem quantos GB?", [
            "1.000",
            "1.024",
            "8",
          ]),
          cards("Qual é maior?", ["2 GB", "900 MB", "1.500 KB"]),
          list("Um disco de 1 TB aparece com 931 GB. O que houve?", [
            "São formas diferentes de contar",
            "O disco veio com defeito",
            "Um vírus ocupou o espaço",
          ]),
          cards("Quantas músicas de 5 MB cabem em 500 MB?", [
            "100",
            "50",
            "2.500",
          ]),
          cards("Um arquivo tem 4 GB e o pen drive tem 2 GB livres. Cabe?", [
            "Não",
            "Sim",
            "Só se for foto",
          ]),
          cards("Qual tamanho é comum para a memória RAM de um PC atual?", [
            "16 GB",
            "16 KB",
            "16 TB",
          ]),
          list("Qual destes costuma ocupar mais espaço?", [
            "Um filme em alta definição",
            "Um texto de uma página",
            "Uma foto do celular",
          ]),
          cards("100 fotos de 4 MB ocupam quanto?", [
            "400 MB",
            "40 MB",
            "4 GB",
          ]),
        ],
      },
      {
        title: "Binário para decimal",
        summary: [
          "Cada posição vale o dobro da anterior: 128, 64, 32, 16, 8, 4, 2, 1.",
          "Some os valores onde aparece 1.",
          "Exemplo: 1011 = 8 + 2 + 1 = 11.",
        ],
        questions: [
          cards("Quanto vale 10 em decimal?", ["2", "10", "1"]),
          cards("Quanto vale 11 em decimal?", ["3", "11", "2"]),
          cards("Quanto vale 100 em decimal?", ["4", "100", "3"]),
          cards("Quanto vale 111 em decimal?", ["7", "6", "8"]),
          cards("Quanto vale 1001 em decimal?", ["9", "10", "7"]),
          cards("Quanto vale 1100 em decimal?", ["12", "10", "14"]),
          cards("Quanto vale 10001 em decimal?", ["17", "18", "9"]),
          cards("Quanto vale 10110 em decimal?", ["22", "20", "26"]),
          cards("Quanto vale 100000 em decimal?", ["32", "16", "64"]),
          cards("Quanto vale 11111111 em decimal?", ["255", "256", "128"]),
        ],
      },
      {
        title: "Decimal para binário",
        summary: [
          "Divida por 2 até chegar a 0 e leia os restos de baixo para cima.",
          "Outra forma: complete com os valores 16, 8, 4, 2, 1.",
          "Confira convertendo de volta.",
        ],
        questions: [
          cards("Como se escreve 2 em binário?", ["10", "11", "01"]),
          cards("Como se escreve 5 em binário?", ["101", "110", "100"]),
          cards("Como se escreve 6 em binário?", ["110", "101", "111"]),
          cards("Como se escreve 10 em binário?", ["1010", "1100", "1001"]),
          cards("Como se escreve 15 em binário?", ["1111", "1110", "10000"]),
          cards("Como se escreve 16 em binário?", ["10000", "1000", "1111"]),
          cards("Como se escreve 25 em binário?", ["11001", "10011", "11010"]),
          cards("Como se escreve 40 em binário?", [
            "101000",
            "100100",
            "110000",
          ]),
          cards("No método das divisões, por quanto se divide?", [
            "2",
            "10",
            "8",
          ]),
          list("No método das divisões, como se leem os restos?", [
            "Do último para o primeiro",
            "Do primeiro para o último",
            "Em ordem crescente",
          ]),
        ],
      },
    ],
  },
  {
    title: "Unidade 3 · Tipos de computadores e visão geral",
    description: "Aulas 8 a 10",
    goal: "Diferenciar computadores e usuários e localizar as partes de um PC.",
    lessons: [
      {
        title: "Tipos de computadores",
        summary: [
          "Mainframe: muito grande, processa milhões de operações de bancos e governos.",
          "Servidor: atende outros computadores. Microcomputador: o PC de mesa.",
          "Portáteis: notebook. De mão: celular e tablet.",
        ],
        questions: [
          cards(
            "Um banco processa milhões de compras por dia. Qual máquina é típica?",
            ["Mainframe", "Tablet", "Notebook"],
          ),
          cards("Qual computador atende pedidos de outros?", [
            "Servidor",
            "Notebook comum",
            "Celular",
          ]),
          cards("O PC de mesa também é chamado de quê?", [
            "Microcomputador",
            "Mainframe",
            "Servidor",
          ]),
          cards("Qual é um computador portátil?", [
            "Notebook",
            "Mainframe",
            "PC de torre",
          ]),
          cards("Qual é um computador de mão?", [
            "Smartphone",
            "Desktop",
            "Servidor em rack",
          ]),
          list("Qual é uma vantagem do desktop?", [
            "Fácil de trocar peças",
            "Cabe no bolso",
            "Funciona com bateria",
          ]),
          list("Qual é uma vantagem do notebook?", [
            "Pode ser levado a qualquer lugar",
            "Aceita qualquer placa de vídeo",
            "Nunca precisa de carregador",
          ]),
          list("O que é um computador all-in-one?", [
            "Tela e PC em uma peça só",
            "PC sem tela",
            "Vários PCs em rede",
          ]),
          list("Por que um servidor precisa ser confiável?", [
            "Muitos dependem dele ao mesmo tempo",
            "Ele fica na mesa do usuário",
            "Ele é usado só para jogar",
          ]),
          cards("Qual destes também tem um computador dentro?", [
            "Caixa eletrônico",
            "Cadeira",
            "Caderno",
          ]),
        ],
      },
      {
        title: "Tipos de usuários",
        summary: [
          "Usuário comum: internet, vídeos e textos. Peças simples resolvem.",
          "Usuário de escritório: planilhas e muitas janelas. Precisa de boa RAM e SSD.",
          "Gamer e profissional de vídeo ou 3D: precisam de placa de vídeo e processador fortes.",
        ],
        questions: [
          list("Quem precisa de uma placa de vídeo forte?", [
            "Quem edita vídeo em 3D",
            "Quem só lê e-mail",
            "Quem escreve cartas",
          ]),
          cards("Qual peça mais ajuda quem abre muitas janelas?", [
            "Memória RAM",
            "Placa de som",
            "Leitor de DVD",
          ]),
          list("Uma avó quer ver fotos e fazer chamadas. Qual PC indicar?", [
            "Um simples, com SSD",
            "Um gamer completo",
            "Um servidor",
          ]),
          list("Um arquiteto usa modelos 3D pesados. Qual PC indicar?", [
            "Uma workstation",
            "O mais barato",
            "Um tablet simples",
          ]),
          list("O que perguntar primeiro ao cliente?", [
            "Para que ele vai usar o PC",
            "Qual cor ele prefere",
            "Quantos anos tem a mesa",
          ]),
          list("Um aluno faz pesquisas e textos. O que é exagero para ele?", [
            "Placa de vídeo de última geração",
            "SSD de tamanho médio para o sistema",
            "Memória RAM de 8 GB",
          ]),
          list("O PC da secretaria demora para ligar. Qual troca ajuda mais?", [
            "HD por SSD",
            "Mouse por outro mouse",
            "Gabinete por um maior",
          ]),
          list(
            "Um gamer reclama de imagem travando. Quais peças olhar primeiro?",
            [
              "Placa de vídeo e processador",
              "Teclado e caixa de som",
              "Gabinete e webcam",
            ],
          ),
          list("Um caixa de mercado usa um programa só. O que importa mais?", [
            "Confiabilidade",
            "Luzes coloridas",
            "Placa de vídeo forte",
          ]),
          list("Por que não vender a peça mais cara para todos?", [
            "O cliente paga pelo que não usa",
            "A peça cara sempre queima antes",
            "A loja fica sem espaço",
          ]),
        ],
      },
      {
        title: "Componentes internos e externos",
        summary: [
          "Externos: monitor, teclado, mouse, impressora. São os periféricos.",
          "Internos: placa-mãe, processador, RAM, armazenamento, fonte e placas.",
          "A placa-mãe liga todos os outros.",
        ],
        questions: [
          cards("Qual destes fica dentro do gabinete?", [
            "Processador",
            "Monitor",
            "Teclado",
          ]),
          cards("Qual destes é externo?", [
            "Mouse",
            "Memória RAM",
            "Placa-mãe",
          ]),
          cards("Qual peça liga todas as outras?", [
            "Placa-mãe",
            "Fonte",
            "SSD",
          ]),
          cards("Qual peça fornece energia?", [
            "Fonte",
            "Cooler",
            "Placa de rede",
          ]),
          cards("Qual peça faz os cálculos?", [
            "Processador",
            "Gabinete",
            "HD",
          ]),
          cards("Qual peça guarda os arquivos com o PC desligado?", [
            "SSD",
            "Memória RAM",
            "Processador",
          ]),
          cards("Qual peça guarda o que está em uso agora?", [
            "Memória RAM",
            "HD externo",
            "Fonte",
          ]),
          list("Para que serve o gabinete?", [
            "Proteger e fixar as peças",
            "Aumentar a velocidade",
            "Guardar arquivos",
          ]),
          list("Muita gente chama o gabinete de CPU. Isso está certo?", [
            "Não, CPU é o processador",
            "Sim, são a mesma peça",
            "Sim, só no desktop",
          ]),
          list("O que é hardware?", [
            "A parte física do computador",
            "Os programas instalados",
            "A conexão com a internet",
          ]),
        ],
      },
      {
        title: "Arquitetura aberta e o IBM PC",
        summary: [
          "Em 1981, a IBM lançou o PC com peças de vários fabricantes.",
          "Arquitetura aberta: qualquer empresa pode fazer peças compatíveis.",
          "Por isso hoje dá para montar um PC com marcas diferentes.",
        ],
        questions: [
          cards("Em que ano saiu o IBM PC?", ["1981", "1946", "2001"]),
          list("O que significa PC?", [
            "Computador pessoal",
            "Placa central",
            "Programa de cálculo",
          ]),
          list("O que é arquitetura aberta?", [
            "Vários fabricantes fazem peças compatíveis",
            "O gabinete fica sempre sem tampa",
            "O usuário não pode trocar peças",
          ]),
          list("Qual é uma vantagem da arquitetura aberta?", [
            "Mais opções e preços menores",
            "Só uma marca de peça",
            "Peças que não se trocam",
          ]),
          list('O que eram os "compatíveis com IBM PC"?', [
            "PCs de outras marcas, com o mesmo padrão",
            "Impressoras fabricadas pela IBM",
            "PCs que só abriam programas da Apple",
          ]),
          cards("O IBM PC usava processador de qual empresa?", [
            "Intel",
            "AMD",
            "Apple",
          ]),
          cards("Qual sistema operacional acompanhava muitos IBM PC?", [
            "DOS",
            "Android",
            "Windows 11",
          ]),
          list(
            "Trocar a memória por outra marca compatível é possível por quê?",
            [
              "As peças seguem um padrão",
              "Todas são da mesma fábrica",
              "A memória não tem encaixe",
            ],
          ),
          list("O que é arquitetura fechada?", [
            "Só o fabricante define as peças",
            "O PC não liga na tomada",
            "O gabinete é de vidro",
          ]),
          list("Montar um PC com peças de 6 marcas mostra qual ideia?", [
            "Arquitetura aberta",
            "Arquitetura fechada",
            "Overclock",
          ]),
        ],
      },
    ],
  },
  {
    title: "Unidade 4 · Funcionamento e processador",
    description: "Aulas 11 a 14",
    goal: "Entender o caminho dos dados, os periféricos e tudo sobre a CPU e seu resfriamento.",
    lessons: [
      {
        title: "Como o computador funciona",
        summary: [
          "Entrada, processamento, saída e armazenamento.",
          "O programa sai do disco, vai para a RAM e a CPU executa.",
          "Barramentos são os caminhos por onde os dados andam.",
        ],
        questions: [
          list("Qual é a ordem básica?", [
            "Entrada, processamento, saída",
            "Saída, entrada, processamento",
            "Processamento, saída, entrada",
          ]),
          cards("Quem faz o processamento?", ["CPU", "Monitor", "Teclado"]),
          list("Ao abrir um programa, o que acontece?", [
            "Vai do disco para a RAM",
            "Vai da RAM para a fonte",
            "Vai do monitor para o disco",
          ]),
          list("O que é um barramento?", [
            "Um caminho para os dados",
            "Um tipo de gabinete",
            "Um vírus",
          ]),
          cards("Você digita, a letra aparece. O que é a letra na tela?", [
            "Saída",
            "Entrada",
            "Armazenamento",
          ]),
          cards("Salvar o trabalho é qual etapa?", [
            "Armazenamento",
            "Entrada",
            "Processamento",
          ]),
          list("O PC desligou antes de salvar. Por que o texto sumiu?", [
            "Estava só na RAM",
            "Estava só no SSD",
            "Estava no processador",
          ]),
          list("Por que não rodar tudo direto do disco?", [
            "O disco é bem mais lento",
            "O disco não guarda programas",
            "O disco gasta papel",
          ]),
          cards("A RAM encheu. O que o sistema usa no lugar?", [
            "Parte do disco",
            "Parte do monitor",
            "A memória ROM",
          ]),
          list("Qual comparação explica a RAM?", [
            "A mesa onde se trabalha",
            "O arquivo no fundo da sala",
            "A porta da sala",
          ]),
        ],
      },
      {
        title: "Periféricos de entrada e saída",
        summary: [
          "Entrada: levam dados ao PC, como teclado, mouse, microfone e scanner.",
          "Saída: mostram o resultado, como monitor, caixa de som e impressora.",
          "Entrada e saída: tela sensível ao toque, multifuncional e headset.",
        ],
        questions: [
          cards("Qual é um periférico de entrada?", [
            "Teclado",
            "Monitor",
            "Caixa de som",
          ]),
          cards("Qual é um periférico de saída?", [
            "Impressora comum",
            "Mouse",
            "Microfone",
          ]),
          list("Qual faz entrada e saída?", [
            "Tela sensível ao toque",
            "Mouse com fio e luz",
            "Scanner de mesa",
          ]),
          cards("O scanner é de qual tipo?", [
            "Entrada",
            "Saída",
            "Processamento",
          ]),
          cards("A caixa de som é de qual tipo?", [
            "Saída",
            "Entrada",
            "Armazenamento",
          ]),
          cards("O headset com microfone é de qual tipo?", [
            "Entrada e saída",
            "Só entrada",
            "Só saída",
          ]),
          cards("A webcam é de qual tipo?", [
            "Entrada",
            "Saída",
            "Entrada e saída",
          ]),
          cards(
            "A impressora multifuncional também digitaliza. Qual é o tipo?",
            ["Entrada e saída", "Só saída", "Só entrada"],
          ),
          cards("O leitor de código de barras do mercado é de qual tipo?", [
            "Entrada",
            "Saída",
            "Entrada e saída",
          ]),
          cards("Qual conexão os periféricos mais usam hoje?", [
            "USB",
            "Porta serial",
            "AGP",
          ]),
        ],
      },
      {
        title: "Dentro do processador",
        summary: [
          "ULA faz contas e comparações. UC comanda e organiza as etapas.",
          "Registradores são memórias minúsculas e muito rápidas, dentro da CPU.",
          "Ciclo: buscar a instrução, decodificar e executar.",
        ],
        questions: [
          list("O que significa ULA?", [
            "Unidade Lógica e Aritmética",
            "Unidade Leitora de Arquivos",
            "União de Linhas de Acesso",
          ]),
          list("O que a ULA faz?", [
            "Contas e comparações",
            "Leitura de discos",
            "Controle da energia",
          ]),
          list("O que a UC faz?", [
            "Coordena as etapas",
            "Guarda os arquivos",
            "Fornece energia",
          ]),
          list("O que são registradores?", [
            "Memórias rápidas dentro da CPU",
            "Discos ligados por cabo",
            "Parafusos do socket",
          ]),
          list("Qual é a ordem do ciclo?", [
            "Buscar, decodificar e executar",
            "Executar, buscar e desligar",
            "Decodificar, salvar e buscar",
          ]),
          cards("5 + 3 é resolvido por qual parte?", ["ULA", "UC", "HD"]),
          cards('"A é maior que B?" é resolvido por qual parte?', [
            "ULA",
            "Registrador",
            "Cooler",
          ]),
          cards("Qual é a memória mais rápida?", ["Registrador", "RAM", "SSD"]),
          list("O que é um núcleo (core)?", [
            "Uma unidade que processa sozinha",
            "Uma pasta térmica melhor",
            "Um tipo de slot",
          ]),
          list("Um processador com 4 núcleos pode fazer o quê?", [
            "Várias tarefas ao mesmo tempo",
            "Guardar 4 vezes mais arquivos",
            "Usar 4 fontes",
          ]),
        ],
      },
      {
        title: "x86 e x64",
        summary: [
          "São as arquiteturas de 32 bits (x86) e de 64 bits (x64).",
          "Sistemas de 32 bits comuns usam até 4 GB de RAM. Os de 64 bits usam muito mais.",
          "Um Windows de 64 bits roda programas de 32. O contrário não funciona.",
        ],
        questions: [
          cards("O x86 costuma indicar quantos bits?", ["32", "64", "86"]),
          cards("O x64 indica quantos bits?", ["64", "32", "46"]),
          cards("Qual é o limite comum de RAM em um sistema de 32 bits?", [
            "4 GB",
            "16 GB",
            "64 GB",
          ]),
          list("Um PC tem 8 GB de RAM e Windows de 32 bits. O que acontece?", [
            "Parte da RAM não é usada",
            "A RAM queima",
            "O PC fica duas vezes mais rápido",
          ]),
          cards("Um programa de 64 bits roda em Windows de 32 bits?", [
            "Não",
            "Sim",
            "Só com internet",
          ]),
          cards("Um programa de 32 bits roda em Windows de 64 bits?", [
            "Em geral, sim",
            "Nunca",
            "Só no celular",
          ]),
          cards("O Windows 11 existe em qual versão?", [
            "Só 64 bits",
            "Só 32 bits",
            "32 e 64 bits",
          ]),
          cards("Qual arquitetura é comum nos celulares?", [
            "ARM",
            "x86",
            "AGP",
          ]),
          cards("Vai instalar Windows em um PC com 16 GB. Qual versão?", [
            "64 bits",
            "32 bits",
            "16 bits",
          ]),
          list("Onde ver se o Windows é de 32 ou 64 bits?", [
            "Em Configurações, Sobre",
            "No SETUP, em Boot",
            "Em Rede e Internet",
          ]),
        ],
      },
      {
        title: "Clock e overclock",
        summary: [
          "Clock é o ritmo do processador, em GHz: bilhões de ciclos por segundo.",
          "Só o clock não define tudo: núcleos, cache e geração também contam.",
          "Overclock é passar do clock de fábrica. Gera mais calor e pode reduzir a vida útil.",
        ],
        questions: [
          cards("Em que unidade se mede o clock?", ["GHz", "GB", "Watts"]),
          cards("3 GHz são quantos ciclos por segundo?", [
            "3 bilhões",
            "3 mil",
            "3 milhões",
          ]),
          list("O que é overclock?", [
            "Passar do clock de fábrica",
            "Trocar o relógio da tela",
            "Desligar um núcleo",
          ]),
          cards("Qual é um risco do overclock?", [
            "Superaquecer",
            "Perder a senha",
            "Apagar o monitor",
          ]),
          list("O que é preciso para fazer overclock com segurança?", [
            "Boa refrigeração",
            "Mais um teclado",
            "Um gabinete fechado",
          ]),
          list("Clock maior significa sempre PC mais rápido?", [
            "Não, há outros fatores",
            "Sim, sempre",
            "Sim, se for Intel",
          ]),
          list("Após o overclock, o PC trava. O que fazer?", [
            "Voltar ao clock de fábrica",
            "Aumentar mais o clock",
            "Tirar o cooler",
          ]),
          list("O que é o modo turbo?", [
            "A CPU sobe o clock sozinha",
            "O PC desliga mais rápido",
            "A fonte dobra a força",
          ]),
          list("A CPU esquentou demais e ficou lenta. Por quê?", [
            "Reduziu o clock para se proteger",
            "Perdeu um núcleo para sempre",
            "Gastou a memória cache",
          ]),
          list("Onde se faz o overclock em muitos PCs?", [
            "No SETUP da BIOS",
            "No Bloco de Notas",
            "No painel da impressora",
          ]),
        ],
      },
      {
        title: "Intel, AMD e sockets",
        summary: [
          "Intel e AMD são as principais fabricantes de processadores para PC.",
          "Linhas: Intel Core e AMD Ryzen.",
          "Socket é o encaixe da CPU na placa-mãe. CPU e placa precisam ter o mesmo socket e suporte.",
        ],
        questions: [
          cards("Quais são as duas principais fabricantes de CPU para PC?", [
            "Intel e AMD",
            "Dell e HP",
            "Sony e LG",
          ]),
          cards("A linha Ryzen é de qual empresa?", [
            "AMD",
            "Intel",
            "Kingston",
          ]),
          cards("A linha Core é de qual empresa?", ["Intel", "AMD", "Asus"]),
          list("O que é o socket?", [
            "O encaixe da CPU na placa",
            "O encaixe da RAM na placa",
            "O encaixe da placa de vídeo",
          ]),
          list("Processador AM4 em placa LGA 1700. Funciona?", [
            "Não, os encaixes são diferentes",
            "Sim, basta apertar mais",
            "Sim, com pasta térmica",
          ]),
          list("O que conferir além do socket?", [
            "Se a placa aceita aquele modelo",
            "Se a caixa é da mesma cor",
            "Se o teclado é compatível",
          ]),
          list("Onde consultar a lista de processadores aceitos?", [
            "No site do fabricante da placa",
            "Na nota fiscal do monitor",
            "Na etiqueta do gabinete",
          ]),
          cards("No encaixe LGA, onde ficam os pinos?", [
            "Na placa-mãe",
            "No processador",
            "No cooler",
          ]),
          cards("No AMD AM4, onde ficam os pinos?", [
            "No processador",
            "Na placa-mãe",
            "Na fonte",
          ]),
          list("A placa aceita a CPU nova só depois de quê, em alguns casos?", [
            "Atualizar a BIOS",
            "Trocar o gabinete",
            "Formatar o SSD",
          ]),
        ],
      },
      {
        title: "Refrigeração",
        summary: [
          "Dissipador: bloco de metal que espalha o calor. Fan: a ventoinha. Cooler: o conjunto.",
          "A pasta térmica preenche as falhas entre a CPU e o dissipador.",
          "Water cooler usa líquido. No gabinete, o ar frio entra e o quente sai.",
        ],
        questions: [
          cards("O que o dissipador faz?", [
            "Espalha o calor",
            "Cria energia",
            "Guarda dados",
          ]),
          cards("O que é a fan?", ["A ventoinha", "O metal", "A pasta"]),
          cards("De que metais são feitos os dissipadores?", [
            "Alumínio e cobre",
            "Ferro e chumbo",
            "Ouro e prata",
          ]),
          list("Para que serve a pasta térmica?", [
            "Melhorar a passagem de calor",
            "Colar a CPU na placa",
            "Isolar a eletricidade",
          ]),
          list("O que acontece se ligar o PC sem cooler na CPU?", [
            "Ele esquenta e desliga",
            "Ele fica mais rápido",
            "Nada muda",
          ]),
          cards("O que o water cooler usa?", ["Líquido", "Gelo", "Areia"]),
          list("Qual é o fluxo de ar comum no gabinete?", [
            "Entra pela frente e sai por trás",
            "Entra por trás e sai pela frente",
            "Todo o ar fica dentro",
          ]),
          list("Qual é uma causa comum de calor em PCs antigos?", [
            "Poeira no dissipador",
            "Muitos ícones na tela",
            "Cabo de rede longo",
          ]),
          list(
            "O cooler faz barulho alto e a CPU está quente. O que fazer primeiro?",
            ["Limpar a poeira", "Tirar a ventoinha", "Tapar as entradas de ar"],
          ),
          list(
            "Um cooler foi feito para 65 W e a CPU gera 125 W. O que ocorre?",
            [
              "Ele não dá conta do calor",
              "Ele resfria em dobro",
              "Ele economiza energia",
            ],
          ),
        ],
      },
    ],
  },
  {
    title: "Unidade 5 · Memórias",
    description: "Aulas 14 a 17",
    goal: "Diferenciar os tipos de memória e escolher o pente certo para cada PC.",
    lessons: [
      {
        title: "Memória principal e secundária",
        summary: [
          "Principal: a RAM, usada pela CPU durante o trabalho.",
          "Secundária: HD, SSD e pen drive, que guardam com o PC desligado.",
          "Volátil perde os dados sem energia. Não volátil mantém.",
        ],
        questions: [
          cards("Qual é a memória principal?", ["RAM", "HD", "Pen drive"]),
          cards("Qual é uma memória secundária?", ["SSD", "RAM", "Cache"]),
          list("O que é memória volátil?", [
            "Perde os dados sem energia",
            "Guarda os dados para sempre",
            "Só pode ser lida",
          ]),
          cards("Qual destas é volátil?", ["RAM", "SSD", "ROM"]),
          cards("Qual destas não é volátil?", ["HD", "RAM", "Cache"]),
          list("Faltou luz e o trabalho estava salvo no SSD. O que ocorre?", [
            "O trabalho continua lá",
            "O trabalho some",
            "O SSD apaga metade",
          ]),
          cards("Qual costuma ter maior capacidade em um PC?", [
            "Armazenamento",
            "RAM",
            "Cache",
          ]),
          cards("Qual costuma ser mais rápida?", ["RAM", "HD", "Pen drive"]),
          cards('"Meu PC tem 512 GB". Isso é mais provável de ser o quê?', [
            "Armazenamento",
            "RAM",
            "Cache",
          ]),
          cards('"Meu PC tem 8 GB de memória". Isso costuma ser o quê?', [
            "RAM",
            "SSD",
            "ROM",
          ]),
        ],
      },
      {
        title: "Memória RAM",
        summary: [
          "RAM significa memória de acesso aleatório.",
          "Mais RAM permite mais programas abertos ao mesmo tempo.",
          "DIMM é o pente do desktop. SODIMM é o pente menor, do notebook.",
        ],
        questions: [
          cards("O que a sigla RAM indica?", [
            "Acesso aleatório",
            "Somente leitura",
            "Disco rígido",
          ]),
          cards("Qual pente é do desktop?", ["DIMM", "SODIMM", "M.2"]),
          cards("Qual pente é do notebook?", ["SODIMM", "DIMM", "SATA"]),
          cards("O PC fica lento com 20 abas abertas. O que pode faltar?", [
            "RAM",
            "Pasta térmica",
            "Placa de som",
          ]),
          cards("O pente do desktop cabe no notebook?", [
            "Não, é maior",
            "Sim, é igual",
            "Só o de 8 GB",
          ]),
          list("Para que serve o corte (chanfro) no pente?", [
            "Impedir o encaixe errado",
            "Deixar mais leve",
            "Medir a temperatura",
          ]),
          list("Onde ver o uso de RAM no Windows?", [
            "Gerenciador de Tarefas",
            "Limpeza de Disco",
            "Windows Update",
          ]),
          cards("O PC tem 4 GB e 95% de uso. O que recomendar?", [
            "Adicionar RAM",
            "Trocar o monitor",
            "Apagar a BIOS",
          ]),
          list("Colocar 128 GB para só ver e-mails ajuda?", [
            "Não, vai sobrar",
            "Sim, fica 10 vezes mais rápido",
            "Sim, o e-mail exige",
          ]),
          list("O que verificar antes de comprar RAM?", [
            "Tipo, tamanho máximo e slots livres",
            "Marca do teclado e do mouse",
            "Tamanho do monitor",
          ]),
        ],
      },
      {
        title: "De DDR a DDR5",
        summary: [
          "Cada geração é mais rápida e gasta menos energia: DDR, DDR2, DDR3, DDR4 e DDR5.",
          "O corte muda de lugar: uma geração não encaixa no slot da outra.",
          "Tensões comuns: DDR3 1,5 V, DDR4 1,2 V e DDR5 1,1 V.",
        ],
        questions: [
          cards("Qual é a mais nova?", ["DDR5", "DDR4", "DDR3"]),
          cards("Um pente DDR3 encaixa em slot DDR4?", [
            "Não",
            "Sim",
            "Só virado",
          ]),
          list("Por que uma geração não entra no slot da outra?", [
            "O corte fica em outro lugar",
            "O pente é bem mais comprido",
            "O pente usa um cabo próprio",
          ]),
          list("O que melhora a cada geração?", [
            "Velocidade e consumo",
            "Só o tamanho do pente",
            "Só a cor do pente",
          ]),
          cards("Qual gasta menos energia?", ["DDR4", "DDR3", "DDR2"]),
          cards("Qual é a tensão comum da DDR4?", ["1,2 V", "12 V", "5 V"]),
          cards("Em DDR4-3200, o que é 3200?", [
            "A velocidade",
            "A capacidade",
            "O preço",
          ]),
          cards(
            "Pentes DDR4 de 2666 e 3200 juntos. Qual é a velocidade comum?",
            ["2666", "3200", "5866"],
          ),
          list("Onde ver qual DDR a placa usa?", [
            "No manual da placa-mãe",
            "No manual do monitor",
            "Na tomada",
          ]),
          list("A placa é DDR4 e o cliente comprou DDR5. O que fazer?", [
            "Trocar o pente por DDR4",
            "Lixar o corte do pente",
            "Encaixar com força",
          ]),
        ],
      },
      {
        title: "Dual channel",
        summary: [
          "Com dois pentes nos slots certos, a CPU usa dois caminhos ao mesmo tempo.",
          "Prefira pentes iguais: mesma capacidade e velocidade.",
          "Os slots certos estão no manual. Em placas com 4, costumam ser o 2 e o 4.",
        ],
        questions: [
          list("O que é dual channel?", [
            "Dois caminhos para a RAM",
            "Dois processadores",
            "Dois monitores",
          ]),
          cards("Quantos pentes são precisos para o dual channel comum?", [
            "2",
            "1",
            "3",
          ]),
          cards("Qual opção usa dual channel?", [
            "2 pentes de 8 GB",
            "1 pente de 16 GB",
            "1 pente de 8 GB",
          ]),
          list("Como escolher os pentes?", [
            "Iguais em capacidade e velocidade",
            "Um DDR3 e um DDR4",
            "Um de notebook e um de desktop",
          ]),
          list("Onde ver os slots certos?", [
            "No manual da placa-mãe",
            "Na caixa do mouse",
            "No site do antivírus",
          ]),
          list("Quem ganha mais com dual channel?", [
            "PC com vídeo integrado",
            "PC com placa de som",
            "PC com um pente só",
          ]),
          list("Os 2 pentes estão em slots do mesmo canal. O que ocorre?", [
            "Trabalham em um canal só",
            "Só um dos pentes é lido",
            "O PC não liga mais",
          ]),
          list("Dual channel dobra a quantidade de GB?", [
            "Não, aumenta a vazão",
            "Sim, 8 viram 16",
            "Sim, só na DDR4",
          ]),
          cards("Qual programa mostra se está em dual channel?", [
            "CPU-Z",
            "Paint",
            "Calculadora",
          ]),
          cards(
            "Placa com 4 slots e 2 pentes. Quais slots costumam ser usados?",
            ["2 e 4", "1 e 2", "3 e 4"],
          ),
        ],
      },
      {
        title: "ROM e memória flash",
        summary: [
          "ROM: memória de leitura, que guarda o programa inicial (firmware).",
          "Flash: não volátil e regravável. Está no pen drive, no cartão, no SSD e no celular.",
          "Hoje a BIOS fica em um chip flash, por isso pode ser atualizada.",
        ],
        questions: [
          list("O que significa ROM?", [
            "Memória somente de leitura",
            "Memória de acesso rápido",
            "Rede de computadores",
          ]),
          list("O que a ROM guarda no PC?", [
            "O programa inicial",
            "Suas fotos",
            "As abas do navegador",
          ]),
          cards("A ROM perde os dados sem energia?", [
            "Não",
            "Sim",
            "Só no inverno",
          ]),
          cards("Onde há memória flash?", [
            "Pen drive",
            "Pente de RAM",
            "Dissipador",
          ]),
          cards("A memória flash pode ser regravada?", [
            "Sim",
            "Não",
            "Só uma vez",
          ]),
          list("O que é firmware?", [
            "Programa gravado no aparelho",
            "Programa baixado da loja",
            "Peça que esfria o chip",
          ]),
          list("Por que hoje dá para atualizar a BIOS?", [
            "Ela fica em memória flash",
            "Ela fica na RAM",
            "Ela fica no monitor",
          ]),
          cards("Qual destes usa memória flash?", [
            "SSD",
            "HD com pratos",
            "DVD",
          ]),
          cards("A memória flash tem partes que giram?", [
            "Não",
            "Sim",
            "Só no celular",
          ]),
          list("Por que remover o pen drive com segurança?", [
            "Para terminar a gravação",
            "Para esfriar o cabo",
            "Para liberar a RAM",
          ]),
        ],
      },
      {
        title: "Memória cache",
        summary: [
          "Cache guarda o que a CPU usa muito, para não esperar a RAM.",
          "L1: menor e mais rápida. L2: média. L3: maior e, em geral, dividida entre os núcleos.",
          "A CPU procura na ordem L1, L2, L3 e só depois na RAM.",
        ],
        questions: [
          list("Para que serve a cache?", [
            "Acelerar o acesso da CPU",
            "Guardar arquivos do usuário",
            "Aumentar a energia da CPU",
          ]),
          cards("Onde fica a cache?", [
            "No processador",
            "No pen drive",
            "No monitor",
          ]),
          cards("Qual cache é a mais rápida?", ["L1", "L2", "L3"]),
          cards("Qual cache costuma ser a maior?", ["L3", "L1", "L2"]),
          cards("Qual é a ordem de busca?", [
            "L1, L2, L3, RAM",
            "RAM, L3, L2, L1",
            "L3, RAM, L1, L2",
          ]),
          cards("Qual cache costuma ser dividida entre os núcleos?", [
            "L3",
            "L1",
            "Nenhuma",
          ]),
          cards("O usuário pode adicionar cache comprando um pente?", [
            "Não, vem na CPU",
            "Sim, na loja",
            "Sim, por USB",
          ]),
          list("Qual comparação explica a cache?", [
            "O lápis já na sua mão",
            "O estojo na mochila",
            "A papelaria da rua",
          ]),
          list("Ordene da mais rápida para a mais lenta.", [
            "Cache, RAM, SSD, HD",
            "HD, SSD, RAM, cache",
            "RAM, cache, HD, SSD",
          ]),
          list("Por que não fazer toda a memória igual à cache?", [
            "Seria cara demais",
            "Seria lenta demais",
            "Seria pesada demais",
          ]),
        ],
      },
      {
        title: "Memória de vídeo (VRAM)",
        summary: [
          "VRAM guarda imagens e texturas para a placa de vídeo.",
          "Vídeo dedicado tem VRAM própria. Vídeo integrado usa parte da RAM do PC.",
          "Tipo comum: GDDR6. Resolução maior pede mais VRAM.",
        ],
        questions: [
          list("O que a VRAM guarda?", [
            "Imagens e texturas",
            "Senhas e e-mails",
            "A hora do PC",
          ]),
          cards("Quem usa a VRAM?", [
            "A placa de vídeo",
            "A placa de rede",
            "A fonte",
          ]),
          cards("O vídeo integrado usa qual memória?", [
            "Parte da RAM",
            "VRAM própria",
            "O SSD inteiro",
          ]),
          cards("A placa de vídeo dedicada usa qual memória?", [
            "VRAM própria",
            "Parte da ROM",
            "A cache L1",
          ]),
          cards("Qual é um tipo de memória de vídeo?", [
            "GDDR6",
            "SODIMM",
            "SATA",
          ]),
          list("O PC tem 8 GB, mas aparecem 7 GB livres para uso. Por quê?", [
            "O vídeo integrado reservou parte",
            "O pente perdeu um pedaço",
            "O gabinete usa 1 GB",
          ]),
          cards("Jogar em 4K pede mais do quê?", [
            "VRAM",
            "Teclas",
            "Cabos de rede",
          ]),
          cards("Faltou VRAM no jogo. O que acontece?", [
            "A imagem trava",
            "O som aumenta",
            "O PC fica gelado",
          ]),
          list("Como aliviar a falta de VRAM sem trocar a placa?", [
            "Baixar a qualidade das texturas",
            "Aumentar a resolução do jogo",
            "Trocar o cabo HDMI do monitor",
          ]),
          list("Dá para trocar a VRAM como um pente de RAM?", [
            "Não, é soldada na placa",
            "Sim, no slot azul",
            "Sim, com pen drive",
          ]),
        ],
      },
    ],
  },
  {
    title: "Unidade 6 · HD, SSD e RAID",
    description: "Aulas 17 e 18",
    goal: "Comparar discos, escolher o armazenamento certo e entender o RAID.",
    lessons: [
      {
        title: "HD (disco rígido)",
        summary: [
          "Guarda dados em pratos magnéticos que giram, lidos por uma cabeça.",
          "Velocidades comuns: 5.400 e 7.200 RPM.",
          "É sensível a quedas. Estalos repetidos são sinal de defeito.",
        ],
        questions: [
          list("Onde o HD guarda os dados?", [
            "Em pratos magnéticos",
            "Em chips de memória flash",
            "Na memória cache",
          ]),
          list("O que significa RPM?", [
            "Rotações por minuto",
            "Registros por memória",
            "Rede por minuto",
          ]),
          cards("Qual destes é mais rápido?", [
            "7.200 RPM",
            "5.400 RPM",
            "4.200 RPM",
          ]),
          list("Por que não balançar um HD ligado?", [
            "A cabeça pode riscar o prato",
            "A cor da etiqueta sai",
            "O cabo fica mais curto",
          ]),
          list("O HD faz estalos repetidos. O que fazer primeiro?", [
            "Copiar os arquivos importantes",
            "Desfragmentar o disco inteiro",
            "Formatar e instalar o Windows",
          ]),
          list("Qual é uma vantagem do HD?", [
            "Custa menos por GB",
            "É o mais rápido",
            "Não tem partes móveis",
          ]),
          cards("Qual é o tamanho comum do HD de desktop?", [
            "3,5 polegadas",
            "2,5 metros",
            "1 polegada",
          ]),
          cards("Qual é o tamanho comum do HD de notebook?", [
            "2,5 polegadas",
            "3,5 polegadas",
            "5,25 polegadas",
          ]),
          list("Para que o HD ainda é boa escolha?", [
            "Guardar muitos arquivos",
            "Iniciar o sistema rápido",
            "Usar em lugar que treme",
          ]),
          list("Pode abrir o HD em casa para consertar?", [
            "Não, a poeira o estraga",
            "Sim, com chave comum",
            "Sim, basta soprar",
          ]),
        ],
      },
      {
        title: "SSD",
        summary: [
          "SSD usa memória flash: sem partes móveis, silencioso e rápido.",
          "Formatos: 2,5 polegadas SATA e M.2 (SATA ou NVMe).",
          "Tem um limite de gravações (TBW), que o uso comum demora anos para atingir.",
        ],
        questions: [
          list("O que o SSD usa para guardar?", [
            "Memória flash",
            "Pratos magnéticos",
            "Fita",
          ]),
          list("Por que o SSD é silencioso?", [
            "Não tem partes móveis",
            "Tem ventoinha pequena",
            "Usa menos parafusos",
          ]),
          list("O que melhora ao trocar o HD pelo SSD?", [
            "Tempo de abertura dos programas",
            "Tamanho do monitor",
            "Velocidade da internet contratada",
          ]),
          list("Qual SSD é o mais rápido?", [
            "M.2 NVMe",
            "2,5 polegadas SATA",
            "M.2 SATA",
          ]),
          cards("O SSD parecido com um pente pequeno é qual?", [
            "M.2",
            "2,5 polegadas",
            "3,5 polegadas",
          ]),
          list("O que o TBW indica?", [
            "Total de gravação previsto",
            "Total de memória do SSD",
            "Velocidade de leitura",
          ]),
          cards("O SSD resiste melhor a quedas que o HD?", [
            "Sim",
            "Não",
            "São iguais",
          ]),
          list("O PC antigo só tem portas SATA. Qual SSD usar?", [
            "2,5 polegadas SATA",
            "M.2 NVMe sem adaptador",
            "M.2 de qualquer tipo",
          ]),
          list("O SSD está quase cheio. O que pode ocorrer?", [
            "Ficar mais lento",
            "Girar mais rápido",
            "Fazer estalos",
          ]),
          cards("Onde é melhor instalar o Windows?", [
            "No SSD",
            "No HD",
            "No pen drive",
          ]),
        ],
      },
      {
        title: "HD ou SSD: escolher",
        summary: [
          "SSD para sistema e programas. HD para muito espaço por menos dinheiro.",
          "Dá para usar os dois no mesmo PC.",
          "Em qualquer caso, faça backup: todo disco pode falhar.",
        ],
        questions: [
          cards("O PC do escritório está lento ao ligar. O que instalar?", [
            "SSD",
            "HD maior",
            "Leitor de DVD",
          ]),
          cards(
            "O cliente tem 6 TB de vídeos antigos e pouco dinheiro. O que indicar?",
            ["HD", "SSD NVMe", "RAM"],
          ),
          cards("Um PC com SSD e HD. Onde pôr o sistema?", [
            "SSD",
            "HD",
            "Tanto faz",
          ]),
          cards("Um PC com SSD e HD. Onde pôr filmes antigos?", [
            "HD",
            "Memória RAM",
            "Cache",
          ]),
          cards("Notebook usado na rua, com muita vibração. O que indicar?", [
            "SSD",
            "HD",
            "Disquete",
          ]),
          list("Ordene do mais rápido para o mais lento.", [
            "NVMe, SSD SATA, HD",
            "HD, SSD SATA, NVMe",
            "SSD SATA, HD, NVMe",
          ]),
          list("Um SSD novo dispensa backup?", [
            "Não, também pode falhar",
            "Sim, ele não tem defeito",
            "Sim, só o HD falha",
          ]),
          list("O disco avisa falha no S.M.A.R.T. O que é isso?", [
            "Um alerta de saúde do disco",
            "Um vírus do navegador",
            "Um modo de economia",
          ]),
          cards("Qual programa mostra a saúde do disco?", [
            "CrystalDiskInfo",
            "Paint",
            "WinRAR",
          ]),
          list("O que fazer com um disco em alerta?", [
            "Copiar os dados e trocar",
            "Ignorar e usar mais",
            "Desfragmentar todo dia",
          ]),
        ],
      },
      {
        title: "RAID",
        summary: [
          "RAID junta discos. RAID 0: soma velocidade, mas se um falha perde tudo.",
          "RAID 1: espelho, os dois têm os mesmos dados. RAID 5: usa 3 ou mais e aguenta a falha de 1.",
          "RAID não é backup: se você apagar, apaga em todos.",
        ],
        questions: [
          cards("O que é RAID?", [
            "União de discos",
            "Limpeza de disco",
            "Marca de SSD",
          ]),
          cards("Qual RAID faz espelho?", ["RAID 1", "RAID 0", "RAID 5"]),
          cards("Qual RAID busca só velocidade?", [
            "RAID 0",
            "RAID 1",
            "RAID 5",
          ]),
          cards("Qual é o mínimo de discos no RAID 5?", ["3", "2", "1"]),
          list("Em RAID 0, um disco falhou. O que ocorre?", [
            "Perde todos os dados",
            "Continua normal",
            "Perde só a metade",
          ]),
          list("Em RAID 1, um disco falhou. O que ocorre?", [
            "Os dados seguem no outro",
            "Perde todos os dados",
            "O PC vira servidor",
          ]),
          cards("2 discos de 1 TB em RAID 1. Qual é o espaço útil?", [
            "1 TB",
            "2 TB",
            "500 GB",
          ]),
          cards("2 discos de 1 TB em RAID 0. Qual é o espaço útil?", [
            "2 TB",
            "1 TB",
            "3 TB",
          ]),
          cards("3 discos de 1 TB em RAID 5. Qual é o espaço útil?", [
            "2 TB",
            "3 TB",
            "1 TB",
          ]),
          list("RAID 1 substitui o backup?", [
            "Não, o erro vai para os dois",
            "Sim, são sempre duas cópias",
            "Sim, ele guarda versões antigas",
          ]),
        ],
      },
    ],
  },
  {
    title: "Unidade 7 · Placa-mãe e barramentos",
    description: "Aulas 18 a 22",
    goal: "Reconhecer a placa-mãe, seus slots, conectores e caminhos de dados.",
    lessons: [
      {
        title: "Tipos de placa-mãe",
        summary: [
          "Onboard: vídeo, som e rede já vêm nela. Offboard: usa placas separadas.",
          "Formatos: ATX (grande), Micro-ATX (média) e Mini-ITX (pequena).",
          "Socket, chipset e tipo de RAM definem o que ela aceita.",
        ],
        questions: [
          list("O que é uma placa-mãe onboard?", [
            "Traz recursos integrados",
            "Usa só placas separadas",
            "Funciona sem CPU",
          ]),
          list("O que é uma placa offboard?", [
            "Depende de placas separadas",
            "Já traz tudo nela",
            "Fica fora do gabinete",
          ]),
          cards("Qual formato é o maior?", ["ATX", "Micro-ATX", "Mini-ITX"]),
          cards("Qual formato é o menor?", ["Mini-ITX", "ATX", "Micro-ATX"]),
          cards("Placa ATX em gabinete Mini-ITX. Cabe?", [
            "Não",
            "Sim",
            "Só sem parafusos",
          ]),
          cards("Placa Micro-ATX em gabinete ATX. Cabe?", [
            "Sim",
            "Não",
            "Só cortando",
          ]),
          cards("Para um PC bem pequeno na sala, qual formato?", [
            "Mini-ITX",
            "ATX",
            "AT",
          ]),
          list("O som onboard queimou. O que fazer sem trocar a placa-mãe?", [
            "Usar placa de som separada",
            "Trocar o processador",
            "Colocar mais RAM",
          ]),
          list("Qual vantagem tem o onboard?", [
            "Custo menor",
            "Mais desempenho em jogos",
            "Mais slots livres que qualquer outra",
          ]),
          list("O que conferir para combinar CPU, RAM e placa?", [
            "Socket, chipset e tipo de DDR",
            "Cor, peso e tamanho da caixa",
            "Marca do monitor e do mouse",
          ]),
        ],
      },
      {
        title: "Barramentos antigos: PCI, AGP e IDE",
        summary: [
          "PCI: placas de som, rede e modem. AGP: só para placa de vídeo.",
          "IDE: ligava HD e leitor de CD com cabo largo, até 2 por cabo (mestre e escravo).",
          "Ainda aparecem em PCs antigos na manutenção.",
        ],
        questions: [
          cards("Para que servia o AGP?", ["Placa de vídeo", "HD", "Teclado"]),
          cards("Qual barramento antigo ligava o HD com cabo largo?", [
            "IDE",
            "AGP",
            "USB",
          ]),
          cards("Quantos dispositivos cabiam em um cabo IDE?", ["2", "1", "8"]),
          cards("O que os jumpers definiam no IDE?", [
            "Mestre e escravo",
            "Cor e brilho",
            "Volume do som",
          ]),
          cards("Qual barramento era usado por placas de som e rede antigas?", [
            "PCI",
            "AGP",
            "M.2",
          ]),
          cards("O que substituiu o AGP?", [
            "PCI-Express",
            "IDE",
            "Porta paralela",
          ]),
          cards("O que substituiu o IDE nos discos?", ["SATA", "AGP", "VGA"]),
          cards(
            "Dois HDs IDE no mesmo cabo, os dois como mestre. O que ocorre?",
            ["Conflito", "Dobro de espaço", "RAID 1"],
          ),
          cards("Uma placa de vídeo AGP encaixa em slot PCI-Express?", [
            "Não",
            "Sim",
            "Só com força",
          ]),
          list("Por que conhecer padrões antigos?", [
            "Ainda há PCs assim para consertar",
            "São mais rápidos que os novos",
            "São obrigatórios por lei",
          ]),
        ],
      },
      {
        title: "PCI-Express",
        summary: [
          "É o slot atual das placas. Tamanhos: x1, x4, x8 e x16. O número indica as vias (pistas).",
          "x16 é o da placa de vídeo. x1 serve para rede, som e USB.",
          "Cada versão nova dobra a velocidade por via. Uma placa funciona em versões diferentes.",
        ],
        questions: [
          cards("Qual slot a placa de vídeo usa hoje?", [
            "PCI-Express x16",
            "PCI-Express x1",
            "AGP",
          ]),
          list("O que o número depois do x indica?", [
            "Quantidade de vias",
            "Ano de fabricação",
            "Tensão",
          ]),
          cards("Uma placa de rede simples usa qual slot?", [
            "x1",
            "x16",
            "IDE",
          ]),
          list("Uma placa x1 funciona em slot x16?", [
            "Sim",
            "Não",
            "Só com adaptador de vídeo",
          ]),
          list("Placa de vídeo PCIe 4.0 em slot PCIe 3.0. O que ocorre?", [
            "Funciona na velocidade 3.0",
            "Não encaixa no slot",
            "Funciona na velocidade 4.0",
          ]),
          list("Qual trava segura a placa de vídeo no slot?", [
            "A trava na ponta do slot",
            "A trava do socket da CPU",
            "A trava do slot de RAM",
          ]),
          list("Vai tirar a placa de vídeo. O que soltar além do parafuso?", [
            "A trava do slot",
            "A bateria da placa",
            "O cooler da CPU",
          ]),
          list("A placa de vídeo pesada está torta. O que ajuda?", [
            "Um suporte",
            "Mais pasta térmica",
            "Tirar o parafuso",
          ]),
          list("A placa de vídeo forte tem conector extra. Para quê?", [
            "Receber mais energia",
            "Ligar a internet",
            "Ligar o teclado",
          ]),
          list(
            "A placa de vídeo está no slot, mas sem o cabo de energia. O que pode ocorrer?",
            ["Não dar imagem", "Ficar mais rápida", "Economizar VRAM"],
          ),
        ],
      },
      {
        title: "SATA e M.2",
        summary: [
          "SATA liga HD e SSD com dois cabos: dados (fino) e energia. SATA III vai a 6 Gb/s.",
          "M.2 é o encaixe direto na placa, sem cabos. Pode ser SATA ou NVMe (PCI-Express).",
          "NVMe é bem mais rápido. Confira no manual o que o slot aceita.",
        ],
        questions: [
          cards("Quantos cabos um SSD SATA de 2,5 polegadas usa?", [
            "2",
            "1",
            "0",
          ]),
          cards("Quais são os cabos do disco SATA?", [
            "Dados e energia",
            "Vídeo e som",
            "Rede e telefone",
          ]),
          cards("Qual é a velocidade do SATA III?", [
            "6 Gb/s",
            "60 Gb/s",
            "600 Kb/s",
          ]),
          cards("Quantos cabos um SSD M.2 usa?", ["0", "1", "2"]),
          cards("M.2 é o nome de quê?", [
            "Do encaixe",
            "Da velocidade",
            "Da marca",
          ]),
          cards("Qual SSD M.2 é mais rápido?", ["NVMe", "SATA", "São iguais"]),
          list("O slot M.2 só aceita NVMe e o SSD é M.2 SATA. O que ocorre?", [
            "Não é reconhecido",
            "Fica mais rápido",
            "Vira NVMe",
          ]),
          list("Como o SSD M.2 fica preso?", [
            "Com um parafuso pequeno",
            "Com duas travas de RAM",
            "Com o cabo de energia",
          ]),
          cards("O HD SATA gira, mas não aparece. Qual cabo suspeitar?", [
            "O de dados",
            "O de energia",
            "O do monitor",
          ]),
          cards("Em muitas placas, usar o M.2 desliga o quê?", [
            "Uma porta SATA",
            "A memória RAM",
            "O teclado",
          ]),
        ],
      },
      {
        title: "Espelho, conectores e slots",
        summary: [
          "Espelho é a chapa atrás do gabinete, onde aparecem USB, rede, som e vídeo.",
          "ATX de 24 pinos alimenta a placa. O de 4 ou 8 pinos (EPS) alimenta a CPU.",
          "CPU_FAN é o conector do cooler. SYS_FAN é o das ventoinhas do gabinete.",
        ],
        questions: [
          list("O que é o espelho da placa-mãe?", [
            "A chapa das portas traseiras",
            "A tampa lateral do gabinete",
            "A base que segura o cooler",
          ]),
          cards("Quantos pinos tem o conector principal ATX atual?", [
            "24",
            "4",
            "7",
          ]),
          list("O conector de 4 ou 8 pinos perto da CPU serve para quê?", [
            "Energia do processador",
            "Energia da placa de vídeo",
            "Ligação do painel frontal",
          ]),
          cards("Onde ligar o cooler do processador?", [
            "CPU_FAN",
            "SYS_FAN",
            "USB 2.0",
          ]),
          cards("Onde ligar a ventoinha do gabinete?", [
            "SYS_FAN",
            "CPU_FAN",
            "SATA",
          ]),
          list("Quais destas são portas de vídeo?", [
            "HDMI e DisplayPort",
            "RJ-45 e USB-A",
            "SATA e áudio P2",
          ]),
          cards("Qual é a porta de rede?", ["RJ-45", "HDMI", "P2"]),
          cards("Qual cor é comum na saída de som?", [
            "Verde",
            "Rosa",
            "Preta",
          ]),
          list("A CPU não recebe energia. Qual conector foi esquecido?", [
            "EPS de 4 ou 8 pinos",
            "SATA de energia do disco",
            "F_PANEL do botão",
          ]),
          list('"CPU Fan Error" ao ligar. O que verificar?', [
            "Se o cooler está no CPU_FAN",
            "Se o mouse está ligado",
            "Se há internet",
          ]),
        ],
      },
      {
        title: "Chipset, northbridge e southbridge",
        summary: [
          "Chipset é o conjunto de chips que coordena a comunicação na placa.",
          "Northbridge: ligava CPU, RAM e vídeo (partes rápidas). Southbridge: USB, SATA, som e rede.",
          "Hoje a função do northbridge está dentro da CPU. Resta um chip, o PCH na Intel.",
        ],
        questions: [
          list("O que o chipset faz?", [
            "Coordena a comunicação na placa",
            "Converte a energia da tomada",
            "Processa as imagens do monitor",
          ]),
          cards("O northbridge cuidava de quê?", [
            "CPU, RAM e vídeo",
            "USB e som",
            "Teclado e mouse",
          ]),
          cards("O southbridge cuidava de quê?", [
            "USB, SATA e som",
            "RAM e vídeo",
            "Só da CPU",
          ]),
          cards("Qual ficava mais perto da CPU?", [
            "Northbridge",
            "Southbridge",
            "Bateria",
          ]),
          list("Onde está hoje a função do northbridge?", [
            "Dentro da CPU",
            "Dentro da fonte",
            "Dentro do monitor",
          ]),
          cards("Todas as portas USB e SATA falham juntas. Quem é suspeito?", [
            "O chipset",
            "O cooler",
            "O monitor",
          ]),
          list("O chipset influencia o quê?", [
            "Número de portas e recursos",
            "Potência da fonte",
            "Resolução do monitor",
          ]),
          list("Alguns chipsets não permitem overclock. Onde conferir?", [
            "No site da placa-mãe",
            "Na conta de luz",
            "No teclado",
          ]),
          cards("Northbridge significa ponte de onde?", [
            "Norte",
            "Sul",
            "Centro",
          ]),
          list("Por que muitos chipsets têm dissipador?", [
            "Eles também esquentam",
            "Para prender melhor na placa",
            "Para receber mais energia",
          ]),
        ],
      },
    ],
  },
  {
    title: "Unidade 8 · Placas de expansão e gabinetes",
    description: "Aulas 23 e 24",
    goal: "Conhecer placas de vídeo, som, USB e rede e escolher o gabinete adequado.",
    lessons: [
      {
        title: "Placa de vídeo e GPU",
        summary: [
          "GPU é o processador de imagens. Fica na placa de vídeo ou dentro da CPU.",
          "Dedicada: jogos, 3D e vídeo. Integrada: uso comum.",
          "Fabricantes de GPU para PC: NVIDIA, AMD e Intel.",
        ],
        questions: [
          cards("O que a GPU faz?", [
            "Processa imagens",
            "Guarda arquivos",
            "Fornece energia",
          ]),
          list("Qual é a diferença entre GPU e placa de vídeo?", [
            "A GPU é o chip da placa",
            "São palavras iguais",
            "A GPU é o cabo",
          ]),
          cards("Qual uso pede placa dedicada?", [
            "Edição em 3D",
            "Ler e-mails",
            "Escrever textos",
          ]),
          cards("Qual empresa faz a linha GeForce?", [
            "NVIDIA",
            "AMD",
            "Intel",
          ]),
          cards("Qual empresa faz a linha Radeon?", [
            "AMD",
            "NVIDIA",
            "Kingston",
          ]),
          list("O PC tem placa dedicada. Onde ligar o monitor?", [
            "Na saída da placa dedicada",
            "Na saída da placa-mãe",
            "Na porta USB",
          ]),
          list(
            "O cliente ligou o monitor na placa-mãe e o jogo trava. O que fazer?",
            [
              "Mudar o cabo para a placa de vídeo",
              "Trocar a placa por uma nova",
              "Tirar um pente de memória",
            ],
          ),
          cards(
            "Alguns processadores não têm vídeo integrado. O que eles exigem?",
            ["Placa de vídeo", "Placa de som", "Dois discos"],
          ),
          list("Antes de comprar a placa de vídeo, o que conferir?", [
            "Potência da fonte e espaço",
            "Quantidade de portas USB",
            "Tamanho do SSD instalado",
          ]),
          list("Além de jogos, a GPU ajuda em quê?", [
            "Inteligência artificial",
            "Impressão em papel",
            "Telefonia fixa",
          ]),
        ],
      },
      {
        title: "Placas de som, USB e rede",
        summary: [
          "Placas de expansão acrescentam ou substituem funções.",
          "Som: melhor áudio ou troca do onboard queimado. USB: mais portas. Rede: com fio ou Wi-Fi.",
          "Depois de instalar, pode ser preciso o driver.",
        ],
        questions: [
          list("Para que serve uma placa de expansão?", [
            "Acrescentar funções ao PC",
            "Aumentar o gabinete",
            "Trocar o Windows",
          ]),
          cards("Faltam portas USB no PC. O que instalar?", [
            "Placa USB",
            "Placa de vídeo",
            "Mais RAM",
          ]),
          list("O desktop não tem Wi-Fi. O que instalar?", [
            "Placa de rede sem fio",
            "Placa de som",
            "Placa de captura",
          ]),
          list("A rede onboard queimou. Qual é a solução barata?", [
            "Placa de rede separada",
            "Trocar a CPU",
            "Trocar o gabinete",
          ]),
          list("Instalou a placa e ela não funciona. O que verificar?", [
            "O driver",
            "O papel de parede",
            "A resolução",
          ]),
          list("Antes de instalar a placa, o que fazer?", [
            "Desligar e tirar da tomada",
            "Ligar tudo na tomada",
            "Abrir um jogo",
          ]),
          cards("Em qual slot vai uma placa Wi-Fi comum?", [
            "PCI-Express x1",
            "Slot de RAM",
            "Socket",
          ]),
          cards("Existe opção sem abrir o PC para ter Wi-Fi?", [
            "Adaptador USB",
            "Pente de RAM",
            "Cabo SATA",
          ]),
          list("Quem mais usa placa de som separada?", [
            "Quem grava áudio",
            "Quem usa planilhas",
            "Quem lê notícias",
          ]),
          list("Placa mal encaixada pode causar o quê?", [
            "Não ser reconhecida",
            "Internet mais rápida",
            "Mais espaço em disco",
          ]),
        ],
      },
      {
        title: "Tipos de gabinete",
        summary: [
          "Convencional: uso comum. Gamer: mais ventoinhas, vidro e espaço.",
          "Workstation: robusto, para trabalho pesado. Servidor: torre ou rack, para ficar sempre ligado.",
          "Confira: formato da placa-mãe, tamanho da placa de vídeo e do cooler.",
        ],
        questions: [
          cards("Qual gabinete tem muitas ventoinhas e lateral de vidro?", [
            "Gamer",
            "Convencional",
            "Rack",
          ]),
          cards("Qual gabinete é feito para salas de servidores?", [
            "Rack",
            "Gamer",
            "Slim",
          ]),
          cards("Qual serve para edição e 3D profissional?", [
            "Workstation",
            "Slim simples",
            "Mini de TV",
          ]),
          cards("Qual serve para o uso comum de escritório?", [
            "Convencional",
            "Rack",
            "Gamer grande",
          ]),
          list("O que conferir antes de comprar o gabinete?", [
            "Se a placa-mãe cabe",
            "Se o mouse combina",
            "Se há internet",
          ]),
          cards(
            "A placa de vídeo tem 32 cm e o gabinete aceita 28. O que ocorre?",
            ["Não cabe", "Cabe apertado", "Cabe virada"],
          ),
          list("Por que o fluxo de ar importa?", [
            "Tira o calor das peças",
            "Faz menos poeira na rua",
            "Aumenta a RAM",
          ]),
          list("Para que serve o filtro de poeira?", [
            "Segurar a sujeira",
            "Filtrar vírus",
            "Aumentar o som",
          ]),
          cards("Gabinete totalmente fechado, sem ventoinha. Qual é o risco?", [
            "Superaquecimento",
            "Falta de energia",
            "Perda da senha",
          ]),
          list("As luzes RGB deixam o PC mais rápido?", [
            "Não, são enfeite",
            "Sim, as vermelhas",
            "Sim, com driver",
          ]),
        ],
      },
      {
        title: "Painel frontal",
        summary: [
          "Botão de ligar (PWR SW), reiniciar (RESET SW), luz de energia (PWR LED) e luz do disco (HDD LED).",
          "LED tem lado certo (+ e -). Botão não tem.",
          "O desenho dos pinos está no manual, na parte F_PANEL.",
        ],
        questions: [
          cards("O que é o PWR SW?", [
            "Botão de ligar",
            "Luz de energia",
            "Porta de som",
          ]),
          list("O que é o RESET SW?", [
            "Botão de reiniciar",
            "Botão de ligar e desligar",
            "Luz de atividade do disco",
          ]),
          list("O que é o HDD LED?", [
            "Luz de atividade do disco",
            "Luz que mostra o PC ligado",
            "Botão que reinicia o PC",
          ]),
          list("O que é o PWR LED?", [
            "Luz que mostra o PC ligado",
            "Luz de atividade do disco",
            "Botão que liga o PC",
          ]),
          cards("Quais conectores têm lado certo?", [
            "Os LEDs",
            "Os botões",
            "Nenhum",
          ]),
          list(
            "O botão não liga o PC, mas a fonte está boa. O que verificar?",
            ["O conector PWR SW", "O HDD LED", "O USB frontal"],
          ),
          cards(
            "A luz do disco não acende, mas tudo funciona. O que pode ser?",
            ["LED invertido", "HD vazio", "Fonte queimada"],
          ),
          list("Onde achar a posição dos pinos?", [
            "No manual da placa-mãe",
            "No manual do mouse",
            "Na etiqueta da RAM",
          ]),
          list("Como testar o PC se o botão do gabinete quebrou?", [
            "Usando o botão de reset no lugar",
            "Ligando o LED no lugar do botão",
            "Tirando a bateria da placa",
          ]),
          list(
            "O USB frontal não funciona e o traseiro sim. O que verificar?",
            [
              "O cabo frontal na placa",
              "O cabo de 24 pinos da fonte",
              "O driver da placa de vídeo",
            ],
          ),
        ],
      },
    ],
  },
  {
    title: "Unidade 9 · Fontes de alimentação",
    description: "Aulas 24 e 25",
    goal: "Escolher a fonte, conhecer seus conectores e trabalhar com energia em segurança.",
    lessons: [
      {
        title: "O que a fonte faz: AT e ATX",
        summary: [
          "A fonte transforma a corrente alternada da tomada em contínua, com tensões baixas.",
          "AT: antiga, botão corta a energia direto. ATX: atual, a placa-mãe manda ligar e desligar.",
          "Tensões principais: +12 V, +5 V e +3,3 V.",
        ],
        questions: [
          list("O que a fonte faz?", [
            "Converte a energia da tomada",
            "Guarda energia para dias",
            "Aumenta a internet",
          ]),
          cards("Qual corrente vem da tomada?", [
            "Alternada",
            "Contínua",
            "Nenhuma",
          ]),
          cards("Qual corrente as peças do PC usam?", [
            "Contínua",
            "Alternada",
            "As duas juntas",
          ]),
          cards("Qual padrão é o atual?", ["ATX", "AT", "IDE"]),
          list("Na fonte ATX, quem manda ligar?", [
            "A placa-mãe",
            "O monitor",
            "O teclado, sempre",
          ]),
          list(
            "Com o PC desligado, a fonte ATX na tomada ainda entrega o quê?",
            [
              "Uma pequena tensão de espera",
              "A potência máxima da etiqueta",
              "Tensão nenhuma, em nenhum fio",
            ],
          ),
          cards("Qual destas é uma tensão da fonte?", [
            "+12 V",
            "+110 V",
            "+50 V",
          ]),
          cards("Qual tensão alimenta CPU e placa de vídeo?", [
            "+12 V",
            "+3,3 V",
            "-12 V",
          ]),
          list("Como a AT desligava?", [
            "Botão cortava a energia",
            "A placa-mãe dava a ordem",
            "O Windows cortava tudo",
          ]),
          list("Pode abrir a fonte para limpar ou consertar?", [
            "Não, há risco de choque",
            "Sim, se estiver desligada",
            "Sim, com luva de lã",
          ]),
        ],
      },
      {
        title: "Potência real e nominal",
        summary: [
          "Real: o que a fonte entrega de verdade, o tempo todo. Nominal: o que está na etiqueta e pode enganar.",
          "Some o consumo das peças e deixe folga de cerca de 30%.",
          "Selo 80 Plus indica eficiência: menos energia desperdiçada em calor.",
        ],
        questions: [
          list("O que é potência real?", [
            "A que a fonte entrega de fato",
            "A maior escrita na caixa",
            "A da tomada",
          ]),
          list('Por que desconfiar de fonte muito barata de "600 W"?', [
            "A real pode ser bem menor",
            "Ela é sempre a melhor",
            "Ela não tem cabo",
          ]),
          cards("Em que unidade se mede a potência?", [
            "Watts",
            "Volts",
            "Hertz",
          ]),
          cards("As peças gastam 300 W. Com 30% de folga, qual é o mínimo?", [
            "390 W",
            "300 W",
            "330 W",
          ]),
          cards("As peças gastam 400 W. Com 30% de folga, qual é o mínimo?", [
            "520 W",
            "430 W",
            "400 W",
          ]),
          list("O que o selo 80 Plus indica?", [
            "Eficiência",
            "Garantia de 80 anos",
            "Peso",
          ]),
          list("Fonte fraca demais causa o quê?", [
            "PC desliga em uso pesado",
            "PC perde os arquivos salvos",
            "PC não acha a rede Wi-Fi",
          ]),
          list("Colocar fonte de 800 W em PC de 200 W aumenta muito a conta?", [
            "Não, ela entrega o que o PC pede",
            "Sim, ela gasta 800 W o tempo todo",
            "Sim, ela gasta quatro vezes mais",
          ]),
          cards("Qual peça costuma gastar mais em PC gamer?", [
            "Placa de vídeo",
            "SSD",
            "Mouse",
          ]),
          list("Onde ver a potência em +12 V?", [
            "Na etiqueta da fonte",
            "No SETUP, em Boot",
            "No manual do monitor",
          ]),
        ],
      },
      {
        title: "Direta, semimodular e modular",
        summary: [
          "Direta: todos os cabos são fixos. Semimodular: alguns saem. Modular: todos saem.",
          "Menos cabos soltos deixam o ar passar melhor.",
          "Nunca use cabo modular de outra fonte: a ligação interna pode ser diferente e queimar peças.",
        ],
        questions: [
          cards("Qual fonte tem todos os cabos fixos?", [
            "Direta",
            "Modular",
            "Semimodular",
          ]),
          cards("Qual fonte permite tirar todos os cabos?", [
            "Modular",
            "Direta",
            "AT",
          ]),
          cards("Qual fonte tem parte dos cabos fixa?", [
            "Semimodular",
            "Modular",
            "Direta",
          ]),
          list("Qual é a vantagem da modular?", [
            "Usar só os cabos precisos",
            "Ser sempre a mais barata",
            "Não precisar de tomada",
          ]),
          list("Cabo modular de outra marca encaixa. Pode usar?", [
            "Não, pode queimar peças",
            "Sim, todos seguem o mesmo padrão",
            "Sim, se tiver os mesmos pinos",
          ]),
          list("Cabos bem arrumados ajudam em quê?", [
            "No fluxo de ar",
            "Na velocidade da internet",
            "No tamanho da RAM",
          ]),
          list("A fonte direta entrega menos energia por ser direta?", [
            "Não, muda só o cabo",
            "Sim, perde metade no cabo",
            "Sim, por isso é mais barata",
          ]),
          cards(
            "O cliente quer gastar pouco. Qual tipo costuma custar menos?",
            ["Direta", "Modular", "Semimodular"],
          ),
          list("O que fazer com os cabos que sobram na fonte direta?", [
            "Prender em um canto",
            "Cortar com alicate",
            "Ligar no monitor",
          ]),
          list("Quais cabos costumam ser fixos na semimodular?", [
            "24 pinos e CPU",
            "Só os de ventoinha",
            "Os de áudio",
          ]),
        ],
      },
      {
        title: "Conectores da fonte",
        summary: [
          "24 pinos: placa-mãe. 4+4 pinos: CPU. 6+2 pinos: placa de vídeo.",
          "SATA: discos. Molex: peças antigas e ventoinhas.",
          "Os conectores têm formato certo. Se não entra, não force.",
        ],
        questions: [
          cards("Qual conector alimenta a placa-mãe?", [
            "24 pinos",
            "SATA",
            "Molex",
          ]),
          cards("Qual conector alimenta a CPU?", [
            "4+4 pinos",
            "6+2 pinos",
            "Molex",
          ]),
          cards("Qual conector alimenta a placa de vídeo?", [
            "6+2 pinos",
            "4+4 pinos",
            "SATA de dados",
          ]),
          cards("Qual conector alimenta um SSD de 2,5 polegadas?", [
            "SATA de energia",
            "24 pinos",
            "6+2 pinos",
          ]),
          cards("Qual conector é comum em peças antigas?", [
            "Molex",
            "M.2",
            "USB-C",
          ]),
          list("O conector não entra. O que fazer?", [
            "Conferir o lado e o tipo",
            "Empurrar com força",
            "Lixar o plástico",
          ]),
          list("CPU 4+4 e vídeo 6+2 são parecidos. Pode trocar?", [
            "Não, a ligação é diferente",
            "Sim, são iguais",
            "Sim, se tiver 8 pinos",
          ]),
          cards("Qual cor de fio é o terra (GND)?", [
            "Preto",
            "Amarelo",
            "Vermelho",
          ]),
          cards("Na fonte com fios coloridos, qual é o +12 V?", [
            "Amarelo",
            "Vermelho",
            "Laranja",
          ]),
          cards("Na fonte com fios coloridos, qual é o +5 V?", [
            "Vermelho",
            "Amarelo",
            "Preto",
          ]),
        ],
      },
      {
        title: "Segurança: aterramento, fusível e chave de tensão",
        summary: [
          "Aterramento leva a energia de fuga para a terra. É o terceiro pino da tomada.",
          "Fusível queima para proteger o circuito quando a corrente passa do limite.",
          "Chave 110/220 V errada pode queimar a fonte. Muitas atuais são automáticas (bivolt).",
        ],
        questions: [
          list("Para que serve o aterramento?", [
            "Proteger contra choque",
            "Aumentar a potência",
            "Economizar energia",
          ]),
          cards("Qual pino da tomada é o terra?", [
            "O do meio",
            "O da direita",
            "O da esquerda",
          ]),
          list("Pode cortar o pino terra do cabo?", [
            "Não, tira a proteção",
            "Sim, se não couber",
            "Sim, em 110 V",
          ]),
          list("O que o fusível faz?", [
            "Interrompe a corrente em excesso",
            "Mantém o PC ligado sem luz",
            "Transforma alternada em contínua",
          ]),
          list("Fonte em 110 V ligada em tomada de 220 V. O que ocorre?", [
            "Pode queimar",
            "Funciona melhor",
            "Fica mais silenciosa",
          ]),
          list("Fonte em 220 V ligada em tomada de 110 V. O que é comum?", [
            "Não ligar direito",
            "Explodir sempre",
            "Dobrar a potência",
          ]),
          list("O que é uma fonte bivolt automática?", [
            "Ajusta a tensão sozinha",
            "Só funciona em 220 V",
            "Tem chave para trocar a tensão",
          ]),
          cards("Antes de mexer na chave de tensão, o que fazer?", [
            "Tirar da tomada",
            "Ligar o PC",
            "Abrir a fonte",
          ]),
          cards("O que o filtro de linha com proteção ajuda a conter?", [
            "Picos de energia",
            "Vírus",
            "Poeira",
          ]),
          list("O que o nobreak faz que o filtro não faz?", [
            "Mantém o PC ligado sem luz",
            "Protege contra vírus",
            "Limpa a tomada",
          ]),
        ],
      },
      {
        title: "Teste da fonte com jumper",
        summary: [
          "Só com a fonte solta do PC e fora da tomada na hora de ligar o jumper. Faça com o professor.",
          "No conector de 24 pinos, o jumper une o fio verde (PS_ON) a um preto (terra).",
          "Ligou e a ventoinha girou: a fonte dá partida. Isso não garante que as tensões estejam certas.",
        ],
        questions: [
          cards("Qual fio dá a ordem de ligar?", ["Verde", "Vermelho", "Azul"]),
          cards("No teste, o verde é unido a qual fio?", [
            "Preto",
            "Amarelo",
            "Laranja",
          ]),
          list("Quando colocar o jumper?", [
            "Com a fonte fora da tomada",
            "Com a fonte na tomada",
            "Com o PC ligado",
          ]),
          cards("A fonte deve estar ligada às peças no teste?", [
            "Não, solta do PC",
            "Sim, a todas",
            "Sim, só à CPU",
          ]),
          list("A ventoinha girou no teste. O que isso prova?", [
            "A fonte dá partida",
            "As tensões estão perfeitas",
            "O PC está consertado",
          ]),
          list("Como confirmar as tensões?", [
            "Com um multímetro",
            "Com o testador de cabos",
            "Ouvindo a ventoinha",
          ]),
          list("A fonte não ligou no teste com jumper. O que concluir?", [
            "É provável defeito na fonte",
            "O defeito está na placa-mãe",
            "O defeito está no botão do gabinete",
          ]),
          list("Unir o verde ao amarelo é correto?", [
            "Não, pode causar dano",
            "Sim, dá no mesmo",
            "Sim, é mais rápido",
          ]),
          list("A fonte soltou cheiro de queimado. O que fazer?", [
            "Tirar da tomada e trocar",
            "Ligar de novo para ver",
            "Abrir com a energia ligada",
          ]),
          list("Algumas fontes não giram a ventoinha sem carga. Por quê?", [
            "Têm modo silencioso",
            "Estão sem internet",
            "São sempre falsas",
          ]),
        ],
      },
    ],
  },
  {
    title: "Unidade 10 · BIOS, SETUP e POST",
    description: "Aulas 26 a 28",
    goal: "Entender o início do PC e fazer a configuração básica.",
    lessons: [
      {
        title: "BIOS, SETUP e POST",
        summary: [
          "BIOS: programa gravado na placa-mãe que inicia o PC. SETUP: a tela de configuração dela.",
          "POST: o teste das peças ao ligar.",
          "Ordem: energia, POST, procura do disco, sistema operacional.",
        ],
        questions: [
          list("O que é a BIOS?", [
            "O programa que inicia o PC",
            "O programa que limpa o disco",
            "O sistema operacional do PC",
          ]),
          list("O que é o SETUP?", [
            "A tela de configuração da BIOS",
            "A tela de instalação do Windows",
            "O teste das peças ao ligar",
          ]),
          list("O que é o POST?", [
            "O teste das peças ao ligar",
            "Uma mensagem na rede",
            "Um tipo de disco",
          ]),
          list("Onde a BIOS está gravada?", [
            "Em um chip da placa-mãe",
            "Na pasta Windows do SSD",
            "Na memória RAM",
          ]),
          list("Qual é a ordem ao ligar?", [
            "POST, disco, Windows",
            "Windows, POST, disco",
            "Disco, Windows, POST",
          ]),
          list("Qual peça o POST testa?", [
            "Memória RAM",
            "Impressora de rede",
            "Internet",
          ]),
          cards("O POST achou erro na RAM. Como ele pode avisar?", [
            "Com bipes",
            "Com um e-mail",
            "Com uma ligação",
          ]),
          cards("O Windows precisa estar instalado para abrir o SETUP?", [
            "Não",
            "Sim",
            "Só o de 64 bits",
          ]),
          list("O disco foi trocado por um vazio. O SETUP ainda abre?", [
            "Sim, não depende do disco",
            "Não, ele fica gravado no disco",
            "Não, precisa do Windows",
          ]),
          list("O que o PC faz logo depois do POST?", [
            "Procura por onde iniciar",
            "Abre direto o navegador",
            "Atualiza a BIOS sozinho",
          ]),
        ],
      },
      {
        title: "Entrar e navegar no SETUP",
        summary: [
          "Aperte a tecla várias vezes logo ao ligar: em geral Del ou F2.",
          "F10 costuma salvar e sair. Esc costuma voltar.",
          'Mude só o que conhece. "Load Defaults" volta ao padrão.',
        ],
        questions: [
          cards("Quais teclas costumam abrir o SETUP?", [
            "Del ou F2",
            "Enter ou Espaço",
            "Shift ou Tab",
          ]),
          list("Quando apertar a tecla?", [
            "Logo ao ligar",
            "Com o Windows aberto",
            "Ao desligar",
          ]),
          cards("Qual tecla costuma salvar e sair?", ["F10", "F1", "A"]),
          list('O que faz a opção "Load Defaults"?', [
            "Volta ao padrão",
            "Apaga o disco",
            "Troca a senha do Windows",
          ]),
          list("Mudou algo e não lembra o que foi. O que fazer?", [
            "Sair sem salvar",
            "Salvar assim mesmo",
            "Desligar da tomada durante a gravação",
          ]),
          list("O que se vê no SETUP?", [
            "Peças, temperatura e data",
            "Arquivos, fotos e vídeos",
            "Sites, e-mails e senhas",
          ]),
          list("Por que pôr senha no SETUP de um laboratório?", [
            "Evitar mudanças dos usuários",
            "Deixar o PC mais rápido",
            "Economizar energia",
          ]),
          list("A RAM de 16 GB aparece como 8 no SETUP. O que suspeitar?", [
            "Um pente não reconhecido",
            "O Windows é de 32 bits",
            "O SSD está quase cheio",
          ]),
          list("O SSD novo não aparece no SETUP. O que conferir?", [
            "Cabos e encaixe",
            "A versão do Office",
            "O papel de parede",
          ]),
          cards('O que significa "Save & Exit"?', [
            "Salvar e sair",
            "Cancelar tudo",
            "Imprimir a tela",
          ]),
        ],
      },
      {
        title: "Ordem de boot e configurações",
        summary: [
          "Ordem de boot: por qual disco o PC tenta iniciar primeiro.",
          "Para instalar o Windows, inicie pelo pen drive. Depois, volte para o SSD.",
          "Outras opções: data e hora, vídeo integrado, virtualização, perfil da memória (XMP).",
        ],
        questions: [
          list("O que é a ordem de boot?", [
            "A sequência de discos para iniciar",
            "A ordem dos programas na tela",
            "A fila da impressora",
          ]),
          cards(
            "Vai instalar o Windows pelo pen drive. O que deve vir primeiro?",
            ["Pen drive", "SSD", "Rede"],
          ),
          list("Depois de instalar, o que deve vir primeiro?", [
            "O disco com o sistema",
            "O pen drive de instalação",
            "A placa de rede",
          ]),
          list('"No bootable device". O que significa?', [
            "Não achou por onde iniciar",
            "A memória RAM não foi achada",
            "A placa de vídeo está sem driver",
          ]),
          list("Um pen drive esquecido pode impedir o PC de iniciar?", [
            "Sim, se vier antes na ordem",
            "Não, pen drive nunca inicia",
            "Não, só o DVD impede",
          ]),
          list("O menu de boot rápido serve para quê?", [
            "Escolher o disco só desta vez",
            "Mudar a ordem para sempre",
            "Fazer o Windows abrir mais rápido",
          ]),
          list("O que o perfil XMP faz?", [
            "Usa a velocidade anunciada da RAM",
            "Junta dois pentes em um só",
            "Libera a RAM usada pelo vídeo",
          ]),
          cards("Para usar máquinas virtuais, o que ativar?", [
            "Virtualização",
            "Modo avião",
            "HDD LED",
          ]),
          list("A data volta para o ano antigo sempre. O que trocar?", [
            "A bateria da placa",
            "A fonte do gabinete",
            "O pente de memória",
          ]),
          list("Por que a data errada atrapalha a internet?", [
            "Os certificados dos sites falham",
            "A placa de rede é desligada",
            "O roteador bloqueia o computador",
          ]),
        ],
      },
      {
        title: "UEFI, Secure Boot e atualização",
        summary: [
          "UEFI é a BIOS moderna: aceita mouse, inicia mais rápido e discos maiores que 2 TB (GPT).",
          "Secure Boot só deixa iniciar sistemas confiáveis. TPM guarda chaves de segurança.",
          "Atualizar a BIOS tem risco: use o arquivo do modelo exato e não deixe faltar energia.",
        ],
        questions: [
          list("O que é UEFI?", [
            "A versão moderna da BIOS",
            "A versão antiga da BIOS",
            "A memória que guarda a data",
          ]),
          list("Qual é uma vantagem da UEFI?", [
            "Aceita discos maiores que 2 TB",
            "Dispensa instalar o Windows",
            "Aumenta a quantidade de RAM",
          ]),
          cards("Qual estilo de partição combina com UEFI?", [
            "GPT",
            "MBR",
            "FAT",
          ]),
          list("O que o Secure Boot faz?", [
            "Barra sistemas não confiáveis",
            "Liga o PC em um horário marcado",
            "Copia os arquivos por segurança",
          ]),
          list("Para que serve o TPM?", [
            "Guardar chaves de segurança",
            "Medir a temperatura da CPU",
            "Guardar os drivers da placa",
          ]),
          cards("Qual sistema exige TPM 2.0 oficialmente?", [
            "Windows 11",
            "Windows 7",
            "Windows XP",
          ]),
          list("Qual é o maior risco ao atualizar a BIOS?", [
            "Faltar energia no meio",
            "O mouse travar",
            "A tela ficar clara",
          ]),
          list("Onde baixar a atualização?", [
            "No site do fabricante da placa",
            "Em um site de drivers qualquer",
            "Em um vídeo com link na descrição",
          ]),
          list("Tudo funciona bem. Precisa atualizar a BIOS sempre?", [
            "Não, só com motivo",
            "Sim, toda semana",
            "Sim, todo dia",
          ]),
          list("Usou o arquivo de outro modelo. O que pode ocorrer?", [
            "A placa não ligar mais",
            "A RAM dobrar",
            "O Windows ficar grátis",
          ]),
        ],
      },
    ],
  },
  {
    title: "Unidade 11 · Defeitos em simulador",
    description: "Aulas 29 a 35",
    goal: "Praticar o diagnóstico em simuladores, com método e sem risco para as peças.",
    lessons: [
      {
        title: "O método do diagnóstico",
        summary: [
          "Ouvir o cliente, observar, testar do simples ao complexo, corrigir e confirmar.",
          "Mude uma coisa por vez e anote.",
          "Troque a peça suspeita por uma boa para confirmar.",
        ],
        questions: [
          list("Qual é o primeiro passo?", [
            "Ouvir o cliente e observar",
            "Formatar e testar de novo",
            "Trocar a peça mais suspeita",
          ]),
          list("Por onde começar os testes?", [
            "Pelo mais simples",
            "Pelo mais caro",
            "Pela CPU",
          ]),
          list('"Não liga". Qual teste vem primeiro?', [
            "Conferir tomada e cabo",
            "Tirar a placa-mãe",
            "Medir a fonte aberta",
          ]),
          list("Por que mudar uma coisa por vez?", [
            "Para saber o que resolveu",
            "Para usar menos ferramentas",
            "Para não perder a garantia",
          ]),
          list("Como confirmar uma peça suspeita?", [
            "Trocar por uma que funciona",
            "Trocar por outra com defeito",
            "Deixar o PC ligado a noite toda",
          ]),
          list("Qual pergunta ajuda mais?", [
            "O que mudou antes do defeito?",
            "Quanto custou o PC?",
            "Qual é a cor do gabinete?",
          ]),
          list("O defeito surgiu depois de instalar RAM nova. O que testar?", [
            "Tirar a RAM nova",
            "Trocar o monitor",
            "Mudar o papel de parede",
          ]),
          list("Por que anotar os testes?", [
            "Para não repetir e fazer o laudo",
            "Para mudar o preço no final",
            "Para não precisar testar no fim",
          ]),
          list("Consertou. Qual é o último passo?", [
            "Testar tudo de novo",
            "Fechar e entregar sem ligar",
            "Apagar as anotações",
          ]),
          list("O defeito não aparece na oficina. O que fazer?", [
            "Testar com o uso do cliente",
            "Trocar a peça mais barata",
            "Devolver dizendo que está bom",
          ]),
        ],
      },
      {
        title: "PC que não liga",
        summary: [
          "Nada acende: tomada, cabo, chave da fonte, botão e fonte.",
          "Liga e desliga: curto, calor, CPU sem energia ou fonte fraca.",
          "Teste com o mínimo de peças.",
        ],
        questions: [
          list("Nada acende. O que verificar primeiro?", [
            "Tomada e cabo de força",
            "Driver da placa de vídeo",
            "Ordem de boot no SETUP",
          ]),
          cards(
            "A tomada funciona e a chave atrás da fonte está em 0. O que fazer?",
            ["Mudar para I", "Trocar a fonte", "Tirar a RAM"],
          ),
          list(
            "A fonte liga no teste, mas o botão não funciona. O que suspeitar?",
            [
              "Botão ou conector PWR SW",
              "Cabo de dados do SSD",
              "Driver da placa-mãe",
            ],
          ),
          list("Liga e desliga em 2 segundos. O que pode ser?", [
            "Curto-circuito",
            "Falta de internet",
            "Disco cheio",
          ]),
          list("Liga, funciona 5 minutos e desliga. O que suspeitar?", [
            "Superaquecimento",
            "Teclado sujo",
            "Falta de driver de som",
          ]),
          cards(
            "As ventoinhas giram e a CPU não trabalha. Qual cabo conferir?",
            ["EPS da CPU", "HDMI", "USB"],
          ),
          cards("Um parafuso solto embaixo da placa-mãe pode causar o quê?", [
            "Curto-circuito",
            "Mais velocidade",
            "Perda de senha",
          ]),
          list("Fora do gabinete a placa liga, dentro não. O que suspeitar?", [
            "Contato com o metal",
            "Windows vencido",
            "Mouse ruim",
          ]),
          list("O PC desliga só ao abrir jogos. O que suspeitar?", [
            "Fonte fraca ou calor",
            "Bateria CR2032 fraca",
            "Falta de driver de som",
          ]),
          cards("Usar uma tomada de outro cômodo ajuda a testar o quê?", [
            "A rede elétrica",
            "A RAM",
            "O SSD",
          ]),
        ],
      },
      {
        title: "PC que liga sem imagem",
        summary: [
          "Verifique monitor, cabo e entrada escolhida.",
          "Depois RAM: tirar, limpar e testar um pente por vez.",
          "Depois placa de vídeo, energia dela e BIOS.",
        ],
        questions: [
          list("Liga, mas a tela fica preta. O que conferir primeiro?", [
            "Monitor e cabo de vídeo",
            "Licença e versão do Windows",
            "Espaço livre no disco",
          ]),
          list('O monitor mostra "sem sinal". O que isso indica?', [
            "O monitor funciona, falta sinal",
            "O monitor está queimado",
            "O Windows está sem licença",
          ]),
          list("O monitor está em HDMI e o cabo no DisplayPort. O que fazer?", [
            "Mudar a entrada do monitor",
            "Trocar a placa de vídeo",
            "Reinstalar o driver de vídeo",
          ]),
          cards("Sem imagem e com bipes. Qual peça testar logo?", [
            "RAM",
            "Impressora",
            "Webcam",
          ]),
          list("Como testar a RAM com 2 pentes?", [
            "Um pente por vez",
            "Os dois invertidos",
            "Sem nenhum e aceitar",
          ]),
          list("Há vídeo integrado e a placa dedicada falha. Como testar?", [
            "Tirar a placa e usar o integrado",
            "Colocar outra igual por cima",
            "Desligar a CPU",
          ]),
          cards(
            "A imagem aparece na BIOS e some no Windows. O que suspeitar?",
            ["Driver de vídeo", "Cabo de força", "Bateria"],
          ),
          list("A imagem tem riscos coloridos já na BIOS. O que suspeitar?", [
            "Placa de vídeo ou cabo",
            "Driver do Windows",
            "Vírus no sistema",
          ]),
          list(
            "A CPU não tem vídeo integrado e não há placa de vídeo. O que ocorre?",
            ["Não há imagem", "Imagem em preto e branco", "Imagem só no jogo"],
          ),
          cards("Mudou o clock na BIOS e perdeu a imagem. O que fazer?", [
            "Resetar a BIOS",
            "Trocar o SSD",
            "Trocar o monitor",
          ]),
        ],
      },
      {
        title: "Lentidão, travamento e tela azul",
        summary: [
          "Lento: disco cheio, pouca RAM, vírus ou calor.",
          "Tela azul (BSOD): driver, RAM ou disco. Anote o código.",
          "Compare antes e depois do conserto.",
        ],
        questions: [
          list("Tela azul depois de instalar um driver. O que fazer?", [
            "Voltar ao driver anterior",
            "Trocar o gabinete",
            "Comprar outro mouse",
          ]),
          cards("O que anotar na tela azul?", [
            "O código do erro",
            "A hora do almoço",
            "O tom de azul",
          ]),
          cards("Telas azuis com códigos variados. Qual peça testar?", [
            "RAM",
            "Teclado",
            "Caixa de som",
          ]),
          list("Qual ferramenta do Windows testa a RAM?", [
            "Diagnóstico de Memória",
            "Limpeza de Disco",
            "Desfragmentar Unidades",
          ]),
          cards(
            "O disco está em 100% e o PC é antigo com HD. O que ajuda mais?",
            ["Trocar por SSD", "Trocar o monitor", "Mudar o tema"],
          ),
          list("A CPU está a 98 graus. O que fazer?", [
            "Limpar e trocar a pasta térmica",
            "Aumentar o clock e a tensão da CPU",
            "Fechar as entradas de ar",
          ]),
          list("O PC só trava no jogo. O que medir?", [
            "Temperatura e uso da GPU",
            "Velocidade do mouse",
            "Tamanho do gabinete",
          ]),
          cards("Lento só na internet, rápido no resto. Onde olhar?", [
            "Na rede",
            "Na RAM",
            "Na pasta térmica",
          ]),
          list("No modo de segurança funciona bem. O que suspeitar?", [
            "Driver ou programa",
            "Memória RAM queimada",
            "Fonte sem potência",
          ]),
          cards("Reinicia sozinho sem aviso. O que não costuma ser a causa?", [
            "Papel de parede",
            "Calor",
            "Fonte",
          ]),
        ],
      },
      {
        title: "Simuladores: Intel e PC Building",
        summary: [
          "Simulador permite errar sem queimar nada.",
          "No simulador de montagem da Intel, a prática é colocar cada peça no lugar certo.",
          "No PC Building Simulator, há clientes, orçamento, defeitos e testes.",
        ],
        questions: [
          list("Qual é a maior vantagem do simulador?", [
            "Treinar sem risco para as peças",
            "Substituir toda a prática real",
            "Ganhar peças de verdade",
          ]),
          list("O que se treina no simulador de montagem?", [
            "O lugar e a ordem das peças",
            "A venda de peças pela internet",
            "A criação de programas",
          ]),
          list("O que o PC Building Simulator inclui?", [
            "Clientes com defeitos para resolver",
            "Aulas em vídeo com professores",
            "Peças reais enviadas para casa",
          ]),
          list(
            'O pedido do cliente diz "faz muito barulho e desliga". O que olhar?',
            ["Cooler e poeira", "Placa de rede", "Licença do Windows"],
          ),
          list(
            "O orçamento é de R$ 300 e o PC tem HD e 8 GB. Qual melhoria combina?",
            ["SSD", "Placa de vídeo de topo", "Water cooler"],
          ),
          list("No simulador, a peça não encaixa. O que isso ensina?", [
            "Verificar a compatibilidade",
            "Forçar até ouvir o clique",
            "Trocar o simulador",
          ]),
          list('Um pedido pede "rodar um jogo". O que consultar?', [
            "Os requisitos do jogo",
            "O horário da loja",
            "A cor das luzes",
          ]),
          list("Depois da troca, o simulador pede um teste. Por quê?", [
            "Para confirmar o conserto",
            "Para passar o tempo",
            "Para gastar energia",
          ]),
          list("O que o simulador não ensina bem?", [
            "A força certa com a mão",
            "Os nomes das peças",
            "A ordem da montagem",
          ]),
          list("Terminou no simulador. Qual é o próximo passo?", [
            "Praticar com supervisão",
            "Consertar servidores sozinho",
            "Abrir uma fonte",
          ]),
        ],
      },
    ],
  },
  {
    title: "Unidade 12 · Ferramentas e limpeza",
    description: "Aulas 36 a 39",
    goal: "Usar as ferramentas certas e limpar cada peça sem causar danos.",
    lessons: [
      {
        title: "Ferramentas do técnico",
        summary: [
          "Chave Phillips, pinça, pincel antiestático, multímetro, pasta térmica e pulseira antiestática.",
          "Para redes: alicate de crimpar e testador de cabos.",
          "Pen drive com o instalador do sistema e programas de teste.",
        ],
        questions: [
          cards("Qual chave é a mais usada em PCs?", [
            "Phillips",
            "Allen grande",
            "De boca",
          ]),
          list("O que o multímetro mede?", [
            "Tensão e continuidade",
            "Temperatura do ar",
            "Velocidade da internet",
          ]),
          list("Para que serve a pinça?", [
            "Pegar peças pequenas",
            "Cortar cabos grossos",
            "Passar pasta",
          ]),
          cards("Qual pincel usar nas placas?", [
            "Antiestático",
            "De pintar parede",
            "De metal",
          ]),
          list("Qual ferramenta é de redes?", [
            "Alicate de crimpar",
            "Pulseira antiestática",
            "Pasta térmica",
          ]),
          list("O que levar no pen drive do técnico?", [
            "Instalador e programas de teste",
            "Cópia dos arquivos de clientes",
            "Programas ativados com crack",
          ]),
          list("Por que guardar os parafusos separados?", [
            "Há tamanhos diferentes",
            "Para ficar bonito",
            "Para pesar menos",
          ]),
          list("Parafuso maior que o certo em um HD pode fazer o quê?", [
            "Danificar a placa ou o disco",
            "Deixar o disco mais firme e rápido",
            "Aumentar a tensão do disco",
          ]),
          list("Chave com ponta magnética ajuda em quê?", [
            "Não deixar o parafuso cair",
            "Medir se há energia na placa",
            "Tirar a estática do corpo",
          ]),
          list("Chave do tamanho errado causa o quê?", [
            "Estraga a cabeça do parafuso",
            "Aperta o parafuso com mais força",
            "Descarrega a estática",
          ]),
        ],
      },
      {
        title: "Segurança e eletricidade estática",
        summary: [
          "Desligue, tire da tomada e aperte o botão de ligar para gastar a energia que sobrou.",
          "O corpo acumula eletricidade estática, que pode queimar chips sem você sentir.",
          "Use pulseira ou toque no metal do gabinete. Segure as placas pelas bordas.",
        ],
        questions: [
          list("O que fazer antes de abrir o PC?", [
            "Desligar e tirar da tomada",
            "Só fechar o Windows",
            "Só desligar o monitor",
          ]),
          list("Por que apertar o botão de ligar com o PC fora da tomada?", [
            "Gastar a energia que sobrou",
            "Testar se o botão funciona",
            "Resetar a senha do Windows",
          ]),
          list("O que é eletricidade estática?", [
            "Carga acumulada no corpo",
            "Energia da bateria",
            "Luz do LED",
          ]),
          cards("O que a estática pode fazer?", [
            "Queimar um chip",
            "Limpar a placa",
            "Aumentar o clock",
          ]),
          list("Para que serve a pulseira antiestática?", [
            "Descarregar o corpo",
            "Marcar a hora",
            "Proteger do frio",
          ]),
          list("Sem pulseira, o que ajuda?", [
            "Tocar no metal do gabinete",
            "Pisar em um tapete de lã",
            "Usar luva de lã nas mãos",
          ]),
          cards("Como segurar uma placa?", [
            "Pelas bordas",
            "Pelos contatos",
            "Pelos chips",
          ]),
          list("Qual lugar é ruim para trabalhar?", [
            "Sobre um carpete",
            "Mesa limpa e seca",
            "Bancada iluminada",
          ]),
          list("O que tirar das mãos antes de mexer?", [
            "Anéis e pulseiras de metal",
            "Pulseira antiestática",
            "Luva antiestática",
          ]),
          list("Um componente estufado na placa indica o quê?", [
            "Capacitor com defeito",
            "Placa com bateria nova",
            "Placa com mais memória",
          ]),
        ],
      },
      {
        title: "Álcool isopropílico e limpa contato",
        summary: [
          "Álcool isopropílico seca rápido e tem pouca água. Serve para placas e contatos.",
          "Limpa contato é spray para conectores e slots.",
          "Os dois são inflamáveis: lugar arejado, longe de fogo, PC desligado. Espere secar antes de ligar.",
        ],
        questions: [
          list("Por que usar álcool isopropílico?", [
            "Seca rápido e tem pouca água",
            "É o mais cheiroso",
            "Deixa a peça molhada por horas",
          ]),
          list("Álcool comum de cozinha serve para placas?", [
            "Não, tem mais água",
            "Sim, é igual",
            "Sim, é até melhor",
          ]),
          list("Onde usar o limpa contato?", [
            "Em conectores e slots",
            "Na tela do monitor",
            "Dentro da fonte",
          ]),
          list("Qual cuidado ter com esses produtos?", [
            "Longe de fogo e em lugar arejado",
            "Usar com o PC ligado para secar",
            "Usar em sala fechada e sem vento",
          ]),
          list("Quando ligar o PC depois da limpeza?", [
            "Quando estiver bem seco",
            "Na mesma hora",
            "Ainda molhado, para secar",
          ]),
          list("O PC deve estar como na limpeza?", [
            "Desligado e fora da tomada",
            "Ligado, para secar melhor",
            "Em modo de espera",
          ]),
          cards("Pode usar água e sabão na placa-mãe?", [
            "Não",
            "Sim",
            "Só água morna",
          ]),
          list("Com o que passar o álcool isopropílico?", [
            "Pincel macio ou pano sem fiapos",
            "Esponja de aço bem fina",
            "Papel toalha áspero",
          ]),
          list("Qual destes é inflamável?", [
            "Álcool isopropílico",
            "Pasta térmica comum",
            "Água",
          ]),
          list("O spray caiu na pele e ardeu. O que fazer?", [
            "Lavar com água",
            "Passar mais spray",
            "Esperar secar perto do fogo",
          ]),
        ],
      },
      {
        title: "Limpar placa-mãe, CPU e RAM",
        summary: [
          "Placa-mãe: pincel e ar, depois isopropílico nos pontos sujos.",
          "RAM: limpar os contatos dourados com isopropílico. Muitos usam borracha branca macia, com leveza.",
          "CPU: tirar a pasta velha com pano e isopropílico. Nunca tocar nos pinos.",
        ],
        questions: [
          list("O que usar primeiro na placa-mãe?", [
            "Pincel antiestático e ar",
            "Pano molhado com água",
            "Esponja com sabão",
          ]),
          list("Qual parte da RAM se limpa?", [
            "Os contatos dourados",
            "Os chips, com lixa",
            "A etiqueta",
          ]),
          list(
            "O PC apita por falha de RAM. O que tentar antes de comprar outra?",
            [
              "Limpar os contatos e encaixar de novo",
              "Trocar a placa-mãe inteira por outra",
              "Formatar o disco e reinstalar o sistema",
            ],
          ),
          list("Como tirar a pasta térmica velha?", [
            "Pano e álcool isopropílico",
            "Raspar com chave de fenda",
            "Lavar a CPU com água",
          ]),
          cards("O que nunca tocar no socket LGA?", [
            "Os pinos",
            "A tampa plástica",
            "A borda",
          ]),
          list("Um pino do socket entortou. O que pode acontecer?", [
            "O PC não ligar",
            "O PC ficar mais rápido",
            "Nada, nunca",
          ]),
          list("Ao usar ar comprimido em lata, como segurar?", [
            "Em pé, com jatos curtos",
            "De cabeça para baixo",
            "Encostado no chip",
          ]),
          list("Por que não soprar com a boca?", [
            "A saliva leva umidade",
            "É forte demais",
            "Esquenta a placa",
          ]),
          cards("Usou borracha na RAM. O que fazer depois?", [
            "Tirar os restos",
            "Colocar direto",
            "Passar água",
          ]),
          list("Onde a poeira mais atrapalha na placa?", [
            "Slots e dissipadores",
            "Na etiqueta do modelo",
            "Na parte de trás",
          ]),
        ],
      },
      {
        title: "Limpar coolers e dissipadores",
        summary: [
          "Segure a ventoinha para ela não girar com o jato de ar: isso pode danificá-la.",
          "Tire o dissipador para limpar entre as aletas.",
          "Sempre que tirar o cooler da CPU, troque a pasta térmica.",
        ],
        questions: [
          list("Por que segurar a ventoinha ao usar ar?", [
            "Girar demais pode danificá-la",
            "Para a poeira não sair dela",
            "Para ela carregar a bateria",
          ]),
          cards("Onde a poeira se acumula no dissipador?", [
            "Entre as aletas",
            "Dentro do metal",
            "Na caixa",
          ]),
          cards("Tirou o cooler da CPU. O que é obrigatório trocar?", [
            "A pasta térmica",
            "A CPU",
            "O socket",
          ]),
          list("Pode lavar o dissipador de metal, sem a ventoinha?", [
            "Sim, e secar totalmente",
            "Sim, e montar molhado",
            "Só com refrigerante",
          ]),
          list("A ventoinha faz barulho mesmo limpa. O que fazer?", [
            "Trocar a ventoinha",
            "Colocar mais poeira",
            "Passar cola",
          ]),
          list("A ventoinha não gira. O que verificar primeiro?", [
            "O cabo e algo travando",
            "O sistema operacional",
            "O cabo de vídeo",
          ]),
          list("Cooler limpo e pasta nova. O que se espera?", [
            "Temperatura menor",
            "Mais espaço em disco",
            "Internet melhor",
          ]),
          list("Em casa com muita poeira, com que frequência limpar?", [
            "A cada poucos meses",
            "Só quando queimar",
            "Uma vez a cada 10 anos",
          ]),
          list("O cooler não sai da CPU. O que fazer?", [
            "Girar de leve, sem puxar com força",
            "Puxar de uma vez, com toda a força",
            "Usar um martelo",
          ]),
          list("Como medir se a limpeza ajudou?", [
            "Comparar a temperatura antes e depois",
            "Comparar o espaço em disco livre",
            "Comparar a velocidade da internet",
          ]),
        ],
      },
      {
        title: "Placa de vídeo e thermal pads",
        summary: [
          "Thermal pad é uma manta macia que leva o calor de chips a um dissipador, com espessura certa.",
          "A GPU usa pasta. Memórias e reguladores usam pads.",
          "Ao trocar, use a mesma espessura. Abrir a placa pode acabar com a garantia.",
        ],
        questions: [
          list("O que é um thermal pad?", [
            "Manta que conduz calor",
            "Adesivo de enfeite",
            "Tapete do mouse",
          ]),
          list("Onde ele é comum na placa de vídeo?", [
            "Nas memórias e reguladores",
            "Nos contatos do slot",
            "Nos parafusos da tampa",
          ]),
          cards("O que se usa no chip da GPU?", [
            "Pasta térmica",
            "Cola quente",
            "Fita isolante",
          ]),
          cards("O que conferir ao comprar o pad?", [
            "A espessura",
            "O cheiro",
            "A cor",
          ]),
          list("Pad grosso demais causa o quê?", [
            "O dissipador não encosta na GPU",
            "A GPU fica mais fria que o normal",
            "A placa ganha mais memória",
          ]),
          list("Pad fino demais causa o quê?", [
            "Falta contato e esquenta",
            "A placa fica mais leve e fria",
            "A memória fica maior",
          ]),
          list("Antes de abrir a placa de vídeo, o que verificar?", [
            "A garantia",
            "O papel de parede",
            "A hora",
          ]),
          list("A limpeza simples da placa de vídeo é feita como?", [
            "Ar e pincel nas ventoinhas",
            "Água corrente e sabão",
            "Lixa fina nos contatos",
          ]),
          list("O pad velho está seco e rasgado. O que fazer?", [
            "Trocar por um novo",
            "Molhar com água",
            "Colar com fita",
          ]),
          list("Pasta térmica no lugar do pad resolve?", [
            "Não, há um vão a preencher",
            "Sim, são a mesma coisa",
            "Sim, basta pôr bastante",
          ]),
        ],
      },
    ],
  },
  {
    title: "Unidade 13 · Desmontagem passo a passo",
    description: "Aulas 40 a 45",
    goal: "Desmontar um PC com ordem, sem perder peças nem causar danos.",
    lessons: [
      {
        title: "Preparar a desmontagem",
        summary: [
          "Faça backup, teste o PC antes e anote o estado das peças.",
          "Tire fotos dos cabos em cada etapa.",
          "Separe potes ou uma bandeja para os parafusos.",
        ],
        questions: [
          cards("O que fazer com os dados do cliente antes?", [
            "Backup",
            "Apagar tudo",
            "Nada",
          ]),
          list("Por que testar o PC antes de desmontar?", [
            "Saber o que já não funcionava",
            "Descobrir a senha do cliente",
            "Esquentar as peças antes",
          ]),
          list("Para que servem as fotos?", [
            "Lembrar como remontar",
            "Postar na rede social",
            "Medir o peso",
          ]),
          list("Como guardar os parafusos?", [
            "Separados por etapa",
            "Todos soltos na mesa",
            "No bolso",
          ]),
          cards("O que tirar primeiro?", [
            "Cabos externos",
            "Processador",
            "Placa-mãe",
          ]),
          list("O gabinete já chegou riscado. O que fazer?", [
            "Anotar e mostrar ao cliente",
            "Cobrar um conserto a mais",
            "Devolver sem comentar nada",
          ]),
          cards("O que evitar na mesa de trabalho?", [
            "Copo de água",
            "Luz forte",
            "Pano limpo",
          ]),
          list("O cliente pediu só limpeza. O que não fazer sem avisar?", [
            "Apagar arquivos",
            "Tirar a poeira",
            "Fechar o gabinete",
          ]),
          list("O que registrar na entrada do PC?", [
            "Peças, defeito e acessórios",
            "Senhas de banco e de e-mail",
            "Fotos pessoais do cliente",
          ]),
          list("Qual é a primeira medida de segurança?", [
            "Tirar o cabo da tomada",
            "Vestir casaco",
            "Ligar o ventilador",
          ]),
        ],
      },
      {
        title: "A ordem da desmontagem",
        summary: [
          "Cabos externos, tampa, cabos internos, placa de vídeo, discos, RAM, cooler, CPU, placa-mãe e fonte.",
          "Do mais solto e externo para o mais fixo.",
          "A ordem pode mudar um pouco conforme o gabinete.",
        ],
        questions: [
          list("Depois dos cabos externos, o que vem?", [
            "Abrir a tampa lateral",
            "Tirar o processador",
            "Soltar a placa-mãe",
          ]),
          cards("O que sai primeiro?", [
            "Placa de vídeo",
            "Placa-mãe",
            "Processador",
          ]),
          list("Por que tirar a placa de vídeo cedo?", [
            "Ela cobre outras peças",
            "Ela descarrega sozinha",
            "Ela segura a fonte",
          ]),
          cards("O que sai antes da CPU?", [
            "O cooler",
            "A placa-mãe",
            "A fonte",
          ]),
          list("Como soltar o pente de RAM?", [
            "Abrir as travas do slot",
            "Puxar pelo meio com força",
            "Tirar o parafuso do slot",
          ]),
          list("Como tirar um cabo SATA?", [
            "Pelo conector, na trava",
            "Puxando pelo meio do fio",
            "Girando o cabo",
          ]),
          list("Antes de tirar a placa-mãe, o que soltar?", [
            "Cabos e parafusos",
            "Só os parafusos",
            "Só a bateria",
          ]),
          list("O conector de 24 pinos está firme. O que fazer?", [
            "Apertar a trava e puxar",
            "Puxar pelos fios",
            "Usar alicate de corte",
          ]),
          list("Como tirar uma CPU do socket?", [
            "Levantar a alavanca e erguer",
            "Puxar junto com o cooler colado",
            "Empurrar pela lateral",
          ]),
          list("Onde guardar a RAM tirada?", [
            "Em saco antiestático",
            "Sobre o carpete",
            "No bolso da calça",
          ]),
        ],
      },
      {
        title: "Pasta térmica: trocar certo",
        summary: [
          "Limpe a velha dos dois lados: CPU e dissipador.",
          "Ponha um pouco no centro, do tamanho de um grão de ervilha. A pressão do cooler espalha.",
          "Excesso escorre. Falta deixa partes sem contato.",
        ],
        questions: [
          list("Quanta pasta usar em uma CPU comum?", [
            "Um grão de ervilha",
            "O tubo inteiro",
            "Uma colher",
          ]),
          cards("Onde colocar?", [
            "No centro da CPU",
            "No socket",
            "Embaixo da CPU",
          ]),
          list("Quem espalha a pasta?", [
            "A pressão do cooler",
            "O giro da ventoinha",
            "O calor da fonte",
          ]),
          list("O que fazer com a pasta velha?", [
            "Limpar toda",
            "Pôr a nova por cima",
            "Deixar secar",
          ]),
          list("Pasta demais causa o quê?", [
            "Escorre e suja o socket",
            "Aumenta o clock da CPU",
            "Deixa a CPU mais fria",
          ]),
          list("Pasta de menos causa o quê?", [
            "Partes sem contato",
            "Mais velocidade",
            "Curto na fonte",
          ]),
          list("Quais superfícies limpar?", [
            "CPU e base do dissipador",
            "Só a parte de baixo da CPU",
            "Só as aletas do dissipador",
          ]),
          list("Pasta com metal líquido exige cuidado por quê?", [
            "Conduz eletricidade",
            "Seca em um minuto",
            "Não conduz calor",
          ]),
          list("O cooler novo já vem com pasta aplicada. O que fazer?", [
            "Usar essa, sem pôr outra",
            "Colocar outra camada por cima",
            "Tirar e montar sem pasta",
          ]),
          list("Depois de trocar, a CPU esquentou mais. O que suspeitar?", [
            "Cooler mal fixado",
            "SSD cheio",
            "Falta de driver de som",
          ]),
        ],
      },
      {
        title: "Limpeza do gabinete",
        summary: [
          "Tire os filtros e lave com água; seque bem antes de colocar.",
          "Limpe por dentro com pincel e aspirador próprio para eletrônicos ou soprador.",
          "Por fora, pano levemente úmido. Aproveite para arrumar os cabos.",
        ],
        questions: [
          cards("Como limpar o filtro de poeira removível?", [
            "Água e secar bem",
            "Álcool e fogo",
            "Lixa",
          ]),
          list("Quando as peças podem voltar?", [
            "Com o gabinete seco",
            "Com ele molhado",
            "A qualquer hora",
          ]),
          list("O que usar por fora?", [
            "Pano levemente úmido",
            "Esponja de aço",
            "Removedor de tinta",
          ]),
          list("Onde a sujeira mais entra?", [
            "Nas entradas de ar",
            "Nas portas de vídeo",
            "Na chave da fonte",
          ]),
          list("O que aproveitar para fazer na limpeza?", [
            "Arrumar os cabos",
            "Trocar a CPU sem avisar",
            "Apagar o Windows",
          ]),
          list("Por que aspirador de casa é arriscado perto das placas?", [
            "Pode gerar estática",
            "Pode apagar a BIOS",
            "Pode resfriar demais",
          ]),
          list("O gabinete fica no chão. O que recomendar?", [
            "Colocar em um lugar mais alto",
            "Encostar bem na parede",
            "Cobrir com um pano",
          ]),
          list("As entradas de ar encostam na parede. O que recomendar?", [
            "Afastar da parede",
            "Encostar mais",
            "Pôr um pano",
          ]),
          list("Onde fazer a limpeza com soprador?", [
            "Em lugar aberto",
            "Na cozinha",
            "No quarto fechado",
          ]),
          list("Achou ferrugem e insetos dentro. O que fazer?", [
            "Limpar e registrar no laudo",
            "Fechar e não comentar",
            "Pintar por cima da ferrugem",
          ]),
        ],
      },
    ],
  },
  {
    title: "Unidade 14 · Montagem do computador",
    description: "Aulas 46 a 55",
    goal: "Montar um PC do zero, na ordem certa, e fazer a verificação final.",
    lessons: [
      {
        title: "Planejar a montagem",
        summary: [
          "Confira a lista: CPU, placa, RAM, fonte, gabinete, disco e cooler são compatíveis?",
          "Muitos técnicos montam CPU, cooler e RAM na placa ainda fora do gabinete.",
          "Tenha o manual da placa-mãe por perto.",
        ],
        questions: [
          list("O que conferir antes de abrir as caixas?", [
            "A compatibilidade das peças",
            "A velocidade da internet",
            "A versão do pacote Office",
          ]),
          list("O que é prático montar fora do gabinete?", [
            "CPU, cooler e RAM na placa",
            "Fonte e painel frontal",
            "HD e ventoinhas traseiras",
          ]),
          list("Qual documento deixar por perto?", [
            "Manual da placa-mãe",
            "Contrato da internet",
            "Manual do Windows",
          ]),
          list("Onde apoiar a placa-mãe fora do gabinete?", [
            "Sobre a caixa de papelão dela",
            "Sobre uma chapa de metal",
            "Sobre um tapete de lã",
          ]),
          list("Qual lista está incompatível?", [
            "CPU AM5 e placa AM4",
            "RAM DDR4 e placa DDR4",
            "SSD SATA e placa com SATA",
          ]),
          list("Fonte de 300 W e peças que gastam 450 W. O que fazer?", [
            "Trocar a fonte",
            "Montar assim mesmo",
            "Tirar a ventoinha",
          ]),
          list("Uma peça veio com pino torto. O que fazer?", [
            "Falar com a loja antes de usar",
            "Montar e ver se funciona",
            "Desentortar com alicate comum",
          ]),
          list(
            "O gabinete aceita cooler de 155 mm e o seu tem 165. O que ocorre?",
            ["A tampa não fecha", "Cabe com folga", "A CPU encolhe"],
          ),
          list("Qual cuidado vale em toda a montagem?", [
            "Descarregar a estática",
            "Usar as peças molhadas",
            "Trabalhar com tudo na tomada",
          ]),
          list("Por que não montar com pressa?", [
            "Um erro pode queimar peças",
            "O Windows pede calma",
            "As peças precisam dormir",
          ]),
        ],
      },
      {
        title: "Instalar o processador",
        summary: [
          "Abra a trava, alinhe o triângulo ou os cortes, solte a CPU sem força e feche a trava.",
          "Se não encaixar sozinha, o lado está errado.",
          "Não toque nos contatos nem nos pinos.",
        ],
        questions: [
          list("O que alinhar na CPU e no socket?", [
            "A marca do triângulo",
            "A cor da etiqueta",
            "O nome da loja",
          ]),
          list("Quanta força usar para a CPU descer?", [
            "Nenhuma",
            "Muita",
            "Média, com alicate",
          ]),
          list("A CPU não desceu. O que fazer?", [
            "Conferir a posição",
            "Pressionar com o dedo",
            "Bater de leve",
          ]),
          list("O que abrir antes de colocar a CPU?", [
            "A trava do socket",
            "A tampa do chipset",
            "A trava do slot x16",
          ]),
          cards("O que não tocar?", [
            "Pinos e contatos",
            "As bordas",
            "A trava",
          ]),
          list("Depois de colocar, o que fazer?", [
            "Fechar a trava",
            "Pôr a RAM em cima",
            "Ligar na hora",
          ]),
          list("Ao fechar a trava LGA, sente-se uma resistência. É normal?", [
            "Sim, alguma pressão é normal",
            "Não, está quebrando sempre",
            "Só em CPU usada",
          ]),
          list("A tampa plástica do socket LGA serve para quê?", [
            "Proteger os pinos",
            "Esfriar a CPU",
            "Guardar a pasta",
          ]),
          list("Instalou a CPU sem cooler. Pode ligar para testar?", [
            "Não, ela superaquece",
            "Sim, por uma hora",
            "Sim, se for nova",
          ]),
          cards(
            "Se a CPU entrou na posição errada e foi forçada, o que pode ocorrer?",
            ["Danificar pinos", "Aumentar o clock", "Nada"],
          ),
        ],
      },
      {
        title: "Cooler e memória RAM",
        summary: [
          "Pasta no centro, encaixe o cooler e aperte os parafusos em cruz, aos poucos.",
          "Ligue o cabo em CPU_FAN.",
          "RAM: abra as travas, alinhe o corte e pressione até o clique.",
        ],
        questions: [
          list("Como apertar os parafusos do cooler?", [
            "Em cruz, aos poucos",
            "Um até o fim, depois os outros",
            "Só dois deles",
          ]),
          list("Por que apertar em cruz?", [
            "Distribuir a pressão",
            "Ficar bonito",
            "Gastar menos parafuso",
          ]),
          cards("Onde ligar o cabo do cooler?", ["CPU_FAN", "SATA", "USB"]),
          list("O que indica que a RAM encaixou?", [
            "O clique das travas",
            "O bipe do Windows",
            "A luz do disco",
          ]),
          list("O que alinhar no pente de RAM?", [
            "O corte com o ressalto do slot",
            "A etiqueta com o lado da CPU",
            "O primeiro chip com a trava",
          ]),
          list("Dois pentes em placa com 4 slots. Onde colocar?", [
            "Nos slots do manual",
            "Nos dois mais bonitos",
            "Nos dois do meio sempre",
          ]),
          list("A RAM parece encaixada só de um lado. O que fazer?", [
            "Tirar e encaixar de novo",
            "Ligar para ver se funciona",
            "Prender com fita isolante",
          ]),
          cards("O que vem antes do cooler?", [
            "A pasta térmica",
            "A placa de vídeo",
            "O painel frontal",
          ]),
          list("Esqueceu o plástico na base do cooler. O que ocorre?", [
            "A CPU esquenta demais",
            "O cooler gira mais",
            "Nada",
          ]),
          list("O cooler tampa o primeiro slot de RAM. Qual ordem ajuda?", [
            "RAM antes do cooler",
            "Cooler antes da CPU",
            "Fonte antes do gabinete",
          ]),
        ],
      },
      {
        title: "Placa-mãe no gabinete",
        summary: [
          "Coloque o espelho primeiro. Ponha os espaçadores só onde há furos na placa.",
          "Os espaçadores evitam que a placa encoste no metal e dê curto.",
          "Aperte os parafusos sem exagero.",
        ],
        questions: [
          list("O que colocar antes da placa-mãe?", [
            "O espelho traseiro",
            "A placa de vídeo",
            "O painel de vidro",
          ]),
          list("Para que servem os espaçadores?", [
            "Afastar a placa do metal",
            "Prender o HD na baia",
            "Levar energia à placa",
          ]),
          cards("Placa encostada no metal causa o quê?", [
            "Curto-circuito",
            "Mais velocidade",
            "Economia",
          ]),
          list("Espaçador onde não há furo na placa. Qual é o risco?", [
            "Dar curto por baixo",
            "Nenhum",
            "A placa fica torta de propósito",
          ]),
          list("Como apertar os parafusos?", [
            "Firme, sem exagero",
            "Com toda a força",
            "Sem apertar",
          ]),
          list("As portas não alinham com o espelho. O que fazer?", [
            "Ajustar a posição da placa",
            "Cortar a chapa do espelho",
            "Parafusar só de um lado",
          ]),
          list("Placa Micro-ATX tem quais furos?", [
            "Os marcados para esse formato",
            "Os mesmos nove da placa ATX",
            "Só quatro, nos cantos da fonte",
          ]),
          list("Como carregar a placa até o gabinete?", [
            "Pelas bordas, com cuidado",
            "Pelo cooler, só com uma mão",
            "Pelos fios",
          ]),
          list("Sobrou um parafuso dentro do gabinete. O que fazer?", [
            "Achar e tirar antes de ligar",
            "Deixar, ele sai sozinho",
            "Ligar para fazer barulho",
          ]),
          list("Esqueceu o espelho e já parafusou a placa. O que fazer?", [
            "Soltar a placa e colocar",
            "Colar o espelho por fora",
            "Deixar a abertura sem nada",
          ]),
        ],
      },
      {
        title: "Fonte, energia e painel frontal",
        summary: [
          "Fixe a fonte com 4 parafusos, com a ventoinha para a entrada de ar.",
          "Ligue 24 pinos, CPU (4+4) e, se houver, placa de vídeo.",
          "Por fim, painel frontal, USB e áudio, olhando o manual.",
        ],
        questions: [
          cards("Quantos parafusos prendem a fonte ATX comum?", [
            "4",
            "1",
            "10",
          ]),
          list(
            "Gabinete com entrada de ar e filtro embaixo. Para onde vai a ventoinha da fonte?",
            ["Para baixo", "Para dentro, sempre", "Para a frente"],
          ),
          cards("Quais cabos são obrigatórios na placa-mãe?", [
            "24 pinos e CPU",
            "SATA e Molex",
            "HDMI e rede",
          ]),
          list("Onde consultar os pinos do botão?", [
            "No manual, em F_PANEL",
            "Na caixa da fonte",
            "No HD",
          ]),
          cards("O que significa F_AUDIO?", [
            "Áudio frontal",
            "Ventoinha",
            "Fonte auxiliar",
          ]),
          cards("O que significa F_USB?", [
            "USB frontal",
            "Fusível",
            "Fonte USB",
          ]),
          list("A fonte tem chave de tensão. O que conferir?", [
            "Se combina com a tomada",
            "Se combina com a CPU",
            "Se está solta",
          ]),
          list("Quando ligar a fonte na tomada?", [
            "No fim, com tudo conferido",
            "No começo",
            "Durante o encaixe da RAM",
          ]),
          list("Cabos soltos perto da ventoinha. O que fazer?", [
            "Prender com abraçadeira",
            "Cortar a sobra dos fios",
            "Tirar a ventoinha",
          ]),
          list("O conector USB 3.0 frontal é maior. Qual cuidado ter?", [
            "Alinhar para não entortar pinos",
            "Ligar no lugar do 24 pinos",
            "Encaixar com o PC já ligado",
          ]),
        ],
      },
      {
        title: "HD, SSD e placa de vídeo",
        summary: [
          "SSD M.2: encaixe inclinado, abaixe e parafuse. Tire o plástico do dissipador, se houver.",
          "SATA: parafuse na baia e ligue dados e energia.",
          "Placa de vídeo: slot x16, trava, parafuso e cabo de energia.",
        ],
        questions: [
          list("Como encaixar o SSD M.2?", [
            "Inclinado, depois abaixar e parafusar",
            "Reto, pressionando até o clique das travas",
            "Deitado, com o cabo de dados",
          ]),
          list("O SSD de 2,5 polegadas precisa de quê?", [
            "Cabo de dados e de energia",
            "Só do cabo de dados SATA",
            "Só do encaixe na placa",
          ]),
          list("Onde vai o cabo de dados SATA?", [
            "Do disco para a placa-mãe",
            "Do disco para a fonte",
            "Do disco para o monitor",
          ]),
          list("Onde vai o cabo de energia SATA?", [
            "Da fonte para o disco",
            "Da placa de vídeo para o disco",
            "Da RAM para o disco",
          ]),
          cards("Em qual slot vai a placa de vídeo?", [
            "PCI-Express x16",
            "PCI-Express x1",
            "M.2",
          ]),
          list("O que tirar do gabinete antes da placa de vídeo?", [
            "As tampinhas traseiras do slot",
            "Os espaçadores da placa-mãe",
            "O espelho da placa-mãe",
          ]),
          list("Como saber que a placa de vídeo encaixou?", [
            "A trava do slot fecha",
            "A luz da sala pisca",
            "O cooler para",
          ]),
          list(
            "Tem sistema em SSD e arquivos em HD. Qual instalar primeiro para evitar confusão?",
            ["Só o SSD", "Só o HD", "Um pen drive de música"],
          ),
          cards("O M.2 veio com película no dissipador. O que fazer?", [
            "Retirar",
            "Deixar",
            "Molhar",
          ]),
          cards("Vai ligar a placa de vídeo com 2 conectores. Quantos usar?", [
            "Os 2",
            "Só 1",
            "Nenhum",
          ]),
        ],
      },
      {
        title: "Verificação final",
        summary: [
          "Antes de ligar: cabos, travas, parafusos soltos, cooler e tensão.",
          "Ligue e entre no SETUP: veja CPU, RAM, disco e temperatura.",
          "Depois instale o sistema, os drivers e faça um teste de uso.",
        ],
        questions: [
          list("O que conferir antes de ligar?", [
            "Cabos, travas e parafusos soltos",
            "Licença, drivers e antivírus",
            "Senha do Wi-Fi e do e-mail",
          ]),
          cards("Ligou pela primeira vez. Onde entrar?", [
            "No SETUP",
            "No navegador",
            "No Paint",
          ]),
          list("O que ver no SETUP?", [
            "CPU, RAM, disco e temperatura",
            "Drivers, programas e licenças",
            "Documentos e fotos",
          ]),
          list("A RAM aparece com metade do tamanho. O que fazer?", [
            "Encaixar os pentes de novo",
            "Formatar o SSD de novo",
            "Atualizar o antivírus",
          ]),
          list("CPU a 95 graus parada no SETUP. O que fazer?", [
            "Desligar e rever o cooler",
            "Deixar esfriar ligada",
            "Instalar o Windows logo",
          ]),
          list("O disco não aparece. O que rever?", [
            "Os cabos do disco",
            "O cooler da CPU",
            "O driver de vídeo",
          ]),
          list("Quando fechar a tampa do gabinete?", [
            "Depois dos testes",
            "Antes de ligar os cabos",
            "Antes da CPU",
          ]),
          list("Depois do sistema, o que instalar?", [
            "Drivers e atualizações",
            "Um segundo sistema igual",
            "Só os jogos do cliente",
          ]),
          list("Para que serve o teste de estresse?", [
            "Ver se aguenta uso pesado",
            "Ver o espaço livre no disco",
            "Medir a rede sem fio",
          ]),
          list("O que entregar ao cliente?", [
            "PC testado e relatório do serviço",
            "Só as caixas",
            "Um PC sem senha e sem teste",
          ]),
        ],
      },
    ],
  },
  {
    title: "Unidade 15 · Testes de hardware",
    description: "Aulas 56 a 65",
    goal: "Fazer manutenção preventiva e corretiva e testar cada peça.",
    lessons: [
      {
        title: "Preventiva e corretiva",
        summary: [
          "Preventiva: antes do defeito. Exemplo: limpeza, atualização e backup.",
          "Corretiva: depois do defeito. Exemplo: trocar a fonte queimada.",
          "Preditiva: acompanha sinais, como a temperatura e a saúde do disco.",
        ],
        questions: [
          cards("Limpar o PC a cada 6 meses é qual manutenção?", [
            "Preventiva",
            "Corretiva",
            "Nenhuma",
          ]),
          cards("Trocar uma fonte queimada é qual manutenção?", [
            "Corretiva",
            "Preventiva",
            "Preditiva",
          ]),
          cards("Trocar o disco após um alerta de saúde é qual manutenção?", [
            "Preditiva",
            "Corretiva",
            "Estética",
          ]),
          cards("Qual costuma sair mais barata?", [
            "Preventiva",
            "Corretiva",
            "São iguais",
          ]),
          cards("Fazer backup toda semana é qual manutenção?", [
            "Preventiva",
            "Corretiva",
            "Preditiva",
          ]),
          list("O que a preventiva evita?", [
            "Parada inesperada",
            "Todo e qualquer defeito",
            "O uso do PC",
          ]),
          list("Um laboratório com 30 PCs precisa de quê?", [
            "Calendário de manutenção",
            "Esperar quebrar",
            "Um PC de cada vez, por sorteio",
          ]),
          list("O que anotar em cada manutenção?", [
            "Data, serviço e peças",
            "A previsão do tempo",
            "A senha do cliente",
          ]),
          cards("O PC parou no meio da aula. Qual manutenção começa?", [
            "Corretiva",
            "Preventiva",
            "Preditiva",
          ]),
          cards("Observar a temperatura todo mês é qual ideia?", [
            "Preditiva",
            "Corretiva",
            "Overclock",
          ]),
        ],
      },
      {
        title: "Cabos e encaixe da RAM",
        summary: [
          "Muitos defeitos são mau contato. Reencaixe antes de trocar.",
          "Teste um pente por vez, no mesmo slot. Depois, o mesmo pente em outro slot.",
          "Assim você descobre se o defeito é do pente ou do slot.",
        ],
        questions: [
          cards("O que tentar antes de trocar a peça?", [
            "Reencaixar",
            "Comprar duas",
            "Bater",
          ]),
          cards(
            "O pente A funciona no slot 1 e o B não. Onde está o defeito?",
            ["No pente B", "No slot 1", "Na fonte"],
          ),
          cards(
            "Nenhum pente funciona no slot 2, mas todos no slot 1. Onde está?",
            ["No slot 2", "Nos pentes", "No SSD"],
          ),
          cards("O HD aparece e some ao mexer no cabo. O que trocar?", [
            "O cabo SATA",
            "O HD",
            "A CPU",
          ]),
          cards("O PC foi transportado e não dá imagem. O que suspeitar?", [
            "Peça que soltou",
            "Licença vencida",
            "Vírus",
          ]),
          list("Contatos escuros na RAM. O que fazer?", [
            "Limpar com isopropílico",
            "Raspar com chave de fenda",
            "Lavar com água da torneira",
          ]),
          cards("Qual programa testa a RAM por horas?", [
            "MemTest86",
            "WinRAR",
            "VLC",
          ]),
          list("O teste de RAM mostrou erros. O que fazer?", [
            "Testar pente por pente",
            "Formatar e testar o disco",
            "Aumentar o clock da RAM",
          ]),
          list("Um cabo com fio aparente deve ser o quê?", [
            "Trocado",
            "Molhado",
            "Usado com cuidado",
          ]),
          list("O PC deve estar como para reencaixar a RAM?", [
            "Desligado e fora da tomada",
            "Ligado, na tela do SETUP",
            "Em modo de suspensão",
          ]),
        ],
      },
      {
        title: "Testar a fonte",
        summary: [
          "Multímetro em tensão contínua (DC). Preta no terra, vermelha no fio testado.",
          "Tolerância de 5%: +12 V de 11,4 a 12,6; +5 V de 4,75 a 5,25; +3,3 V de 3,14 a 3,47.",
          "Nunca abra a fonte. Peça ajuda do professor para medir.",
        ],
        questions: [
          cards("Em qual escala medir as saídas da fonte?", [
            "Tensão contínua",
            "Tensão alternada",
            "Resistência",
          ]),
          list("Onde vai a ponta preta?", [
            "No fio preto (terra)",
            "No fio amarelo (+12 V)",
            "No fio vermelho (+5 V)",
          ]),
          list("O +12 V mediu 11,9 V. Está bom?", [
            "Sim",
            "Não",
            "Só com o PC desligado",
          ]),
          cards("O +12 V mediu 10,8 V. Está bom?", ["Não", "Sim", "Tanto faz"]),
          cards("O +5 V mediu 5,1 V. Está bom?", ["Sim", "Não", "Só em 220 V"]),
          cards("O +5 V mediu 4,4 V. Está bom?", ["Não", "Sim", "É o ideal"]),
          cards("Qual é a tolerância comum das tensões positivas?", [
            "5%",
            "50%",
            "0%",
          ]),
          cards("A tensão está fora do limite. O que fazer com a fonte?", [
            "Trocar",
            "Abrir e ajustar",
            "Usar assim mesmo",
          ]),
          list("Por que a fonte guarda perigo mesmo desligada?", [
            "Capacitores guardam carga",
            "A ventoinha corta papel",
            "O cabo é preto",
          ]),
          list("Fonte com tensão instável causa o quê?", [
            "Travamentos e reinícios",
            "Falta de espaço em disco",
            "Internet sem sinal",
          ]),
        ],
      },
      {
        title: "Bateria da placa e reset da BIOS",
        summary: [
          "CR2032 de 3 V mantém data e hora, e as configurações em muitas placas. Abaixo de uns 2,7 V, troque.",
          "Reset (Clear CMOS): jumper ou botão da placa, ou tirar a bateria por alguns minutos, sem energia.",
          "Depois do reset, ajuste data, boot e o resto.",
        ],
        questions: [
          cards("Qual é o modelo comum da bateria?", ["CR2032", "AA", "18650"]),
          cards("Qual é a tensão da bateria nova?", ["3 V", "12 V", "1,5 V"]),
          list("Qual é o sinal de bateria fraca?", [
            "Data e hora erradas",
            "PC desliga nos jogos",
            "Som falhando no fone",
          ]),
          list("Mediu 2,3 V. O que fazer?", [
            "Trocar",
            "Recarregar na tomada",
            "Deixar",
          ]),
          list("O que o Clear CMOS faz?", [
            "Volta a BIOS ao padrão",
            "Apaga os arquivos do SSD",
            "Reinstala o Windows",
          ]),
          cards("O reset da BIOS apaga as fotos do disco?", [
            "Não",
            "Sim",
            "Só as novas",
          ]),
          list("Como resetar tirando a bateria?", [
            "Fora da tomada, por alguns minutos",
            "Com o PC ligado, por 1 segundo",
            "Na tomada, com o botão apertado",
          ]),
          list("Quando resetar a BIOS?", [
            "Após ajuste que impede ligar",
            "Uma vez por semana",
            "Sempre que limpar o PC",
          ]),
          list("O que fazer depois do reset?", [
            "Acertar data e ordem de boot",
            "Reinstalar todos os drivers",
            "Trocar a pasta térmica",
          ]),
          cards("Qual lado da bateria fica para cima, em geral?", [
            "O positivo (+)",
            "O negativo (-)",
            "Tanto faz",
          ]),
        ],
      },
      {
        title: "Testar HD e SSD",
        summary: [
          "Veja a saúde (S.M.A.R.T.) com o CrystalDiskInfo.",
          "chkdsk verifica erros no disco. Com /f, corrige.",
          "Disco ruim: primeiro copie os dados, depois faça outros testes.",
        ],
        questions: [
          cards("Qual programa mostra a saúde do disco?", [
            "CrystalDiskInfo",
            "Word",
            "VLC",
          ]),
          cards("Qual comando verifica erros no disco?", [
            "chkdsk",
            "ipconfig",
            "ping",
          ]),
          cards("O que faz o /f no chkdsk?", [
            "Corrige os erros",
            "Formata o disco",
            "Fecha a janela",
          ]),
          list('Saúde "Ruim" e o cliente tem fotos. O que fazer primeiro?', [
            "Copiar as fotos",
            "Rodar mais testes por horas",
            "Formatar",
          ]),
          list("O que são setores defeituosos?", [
            "Partes do disco que falham",
            "Pastas sem nenhum arquivo",
            "Partes livres do disco",
          ]),
          list(
            "O disco não aparece no Windows, mas aparece no SETUP. O que verificar?",
            [
              "O Gerenciamento de Disco",
              "O cabo de energia da CPU",
              "O cabo de dados SATA",
            ],
          ),
          list('Disco novo não aparece em "Este Computador". O que falta?', [
            "Criar e formatar a partição",
            "Comprar outro",
            "Trocar o cabo do monitor",
          ]),
          list(
            "O que este comando testou?\nC:\\> chkdsk C:\nNenhum problema encontrado",
            ["Os erros do disco", "A conexão da rede", "A memória RAM"],
          ),
          cards("Qual programa mede a velocidade do disco?", [
            "CrystalDiskMark",
            "Paint",
            "Calculadora",
          ]),
          list("O HD está quente e estalando. O que fazer?", [
            "Desligar e buscar recuperar os dados",
            "Desfragmentar para aliviar o disco",
            "Deixar ligado até copiar no outro mês",
          ]),
        ],
      },
      {
        title: "Teste do conjunto mínimo",
        summary: [
          "Deixe só fonte, placa-mãe, CPU com cooler, 1 pente de RAM e vídeo.",
          "Se ligar, acrescente uma peça por vez até o defeito voltar.",
          "A última peça colocada é a suspeita.",
        ],
        questions: [
          list("Quais peças ficam no conjunto mínimo?", [
            "Fonte, placa, CPU, 1 RAM e vídeo",
            "Fonte, HD, SSD e placa de som",
            "Placa, 4 pentes, HD e ventoinhas",
          ]),
          list("Para que serve o conjunto mínimo?", [
            "Isolar o defeito",
            "Economizar luz",
            "Aumentar o desempenho",
          ]),
          list("O mínimo funciona. O que fazer?", [
            "Colocar uma peça por vez",
            "Colocar tudo junto",
            "Trocar a CPU",
          ]),
          list("O defeito voltou ao ligar o HD. Quem é suspeito?", [
            "O HD ou o cabo dele",
            "A CPU ou o cooler dela",
            "O pente de RAM",
          ]),
          list("O mínimo não liga com fonte boa. O que testar depois?", [
            "Outro pente de RAM",
            "Outro cabo de rede",
            "Outro disco SATA",
          ]),
          cards("O disco é necessário para ver a tela da BIOS?", [
            "Não",
            "Sim",
            "Só o SSD",
          ]),
          list("Com tudo testado e trocado, restam placa e CPU. O que fazer?", [
            "Testar com outra placa ou CPU",
            "Formatar o disco e testar",
            "Trocar a pasta e entregar",
          ]),
          list("Por que testar a placa fora do gabinete?", [
            "Descartar curto com o metal",
            "Dar mais potência à fonte",
            "Aumentar o clock da CPU",
          ]),
          cards("O que nunca tirar no teste mínimo?", [
            "O cooler da CPU",
            "A placa de som",
            "O leitor de DVD",
          ]),
          list("O PC liga no mínimo e falha com 2 pentes. O que suspeitar?", [
            "O 2º pente ou o slot",
            "O monitor",
            "O cabo de força",
          ]),
        ],
      },
      {
        title: "Bipes e luzes de diagnóstico",
        summary: [
          "O buzzer apita códigos no POST. O significado muda conforme a BIOS (AMI, Award e outras).",
          "Um bipe curto costuma indicar tudo certo.",
          "Muitas placas atuais usam LEDs: CPU, DRAM, VGA e BOOT. O LED aceso mostra onde parou.",
        ],
        questions: [
          list("O que é o buzzer?", [
            "O pequeno alto-falante da placa",
            "A luz de erro da placa",
            "O chip que guarda a BIOS",
          ]),
          cards("Um bipe curto costuma indicar o quê?", [
            "Tudo certo",
            "Falta de RAM",
            "CPU queimada",
          ]),
          list("Os códigos de bipe são iguais em todas as placas?", [
            "Não, consulte o manual",
            "Sim, é um padrão mundial",
            "Sim, em todo desktop",
          ]),
          cards("Bipes longos e repetidos, em muitas BIOS, apontam para quê?", [
            "Memória RAM",
            "Impressora",
            "Rede",
          ]),
          cards("O LED DRAM ficou aceso. O que verificar?", [
            "Memória RAM",
            "Disco",
            "Teclado",
          ]),
          cards("O LED VGA ficou aceso. O que verificar?", [
            "Placa de vídeo",
            "Fonte de som",
            "Mouse",
          ]),
          list("O LED BOOT ficou aceso. O que verificar?", [
            "Disco e ordem de boot",
            "Pente de RAM e slot",
            "Cooler e pasta térmica",
          ]),
          list("O LED CPU ficou aceso. O que verificar?", [
            "Processador e cabo EPS",
            "Disco e cabo SATA",
            "Placa de vídeo e monitor",
          ]),
          list("O PC não apita nunca. O que pode ser?", [
            "Não há buzzer ligado",
            "O PC está perfeito sempre",
            "O volume do Windows está baixo",
          ]),
          list("O que anotar sobre os bipes?", [
            "Quantos e se são curtos ou longos",
            "A hora em que tocaram",
            "O volume em que tocaram",
          ]),
        ],
      },
      {
        title: "Praticar o diagnóstico",
        summary: [
          "Junte tudo: sintoma, hipótese, teste e conclusão.",
          "Confirme com peça boa antes de pedir a compra.",
          "Registre o que foi feito.",
        ],
        questions: [
          list(
            "PC liga, 3 bipes, sem imagem. Reencaixou a RAM e voltou. O que era?",
            [
              "Mau contato da RAM",
              "Driver de vídeo antigo",
              "Ordem de boot errada",
            ],
          ),
          cards("Relógio errado toda manhã. Qual é a troca?", [
            "Bateria CR2032",
            "Placa de vídeo",
            "Cooler",
          ]),
          list("Desliga no verão, à tarde. O que medir?", [
            "Temperatura",
            "Velocidade da rede",
            "Tamanho do disco",
          ]),
          list('"Reboot and select proper boot device". O que verificar?', [
            "Disco e ordem de boot",
            "Placa de vídeo e monitor",
            "Memória RAM e slot",
          ]),
          list("Cheiro de queimado na fonte. O que fazer?", [
            "Tirar da tomada e trocar",
            "Abrir e trocar o fusível",
            "Limpar e continuar usando",
          ]),
          cards(
            'Windows trava e o disco está "Em alerta". O que fazer primeiro?',
            ["Backup", "Formatar", "Trocar a RAM"],
          ),
          list(
            "O jogo fecha e a fonte é de 300 W com placa forte. O que indicar?",
            [
              "Fonte mais potente",
              "SSD com mais espaço",
              "Bateria CR2032 nova",
            ],
          ),
          list("O teclado não funciona em nenhuma porta. Como confirmar?", [
            "Testar em outro PC",
            "Trocar a placa",
            "Formatar",
          ]),
          list("Ventoinha da CPU parada e PC desligando. O que é?", [
            "Falta de resfriamento",
            "Falta de espaço",
            "Falta de licença",
          ]),
          list(
            "O cliente pede para trocar a placa-mãe sem teste. O que fazer?",
            [
              "Testar antes e explicar",
              "Trocar logo, ele que pediu",
              "Dizer que já testou",
            ],
          ),
        ],
      },
    ],
  },
  {
    title: "Unidade 16 · Limpeza e segurança do sistema",
    description: "Aulas 66 a 70",
    goal: "Deixar o Windows leve e seguro, com as ferramentas do próprio sistema.",
    lessons: [
      {
        title: "Limpeza do sistema",
        summary: [
          "Remova programas sem uso, arquivos temporários e esvazie a Lixeira.",
          "Menos programas iniciando junto deixam o PC mais ágil.",
          'Desconfie de programas que prometem "acelerar 300%".',
        ],
        questions: [
          list("O que remover para liberar espaço?", [
            "Programas sem uso",
            "A pasta Windows",
            "Os drivers",
          ]),
          list("O que são arquivos temporários?", [
            "Sobras de uso dos programas",
            "Cópias de segurança do cliente",
            "Arquivos do sistema em uso",
          ]),
          list("Apagou um arquivo grande e o espaço não voltou. O que fazer?", [
            "Esvaziar a Lixeira",
            "Trocar o disco",
            "Reiniciar a internet",
          ]),
          list("Como remover um programa direito?", [
            "Desinstalar em Aplicativos",
            "Apagar o ícone da área de trabalho",
            "Apagar a pasta do programa",
          ]),
          cards("Apagar o atalho da área de trabalho remove o programa?", [
            "Não",
            "Sim",
            "Só no Windows 11",
          ]),
          cards("O que não apagar?", [
            "A pasta System32",
            "Os temporários",
            "A Lixeira cheia",
          ]),
          list('Um site oferece "acelere seu PC 300%". O que pensar?', [
            "Pode ser golpe ou vírus",
            "É uma ferramenta do Windows",
            "É o melhor jeito de limpar",
          ]),
          cards("O que fazer antes de uma limpeza grande?", [
            "Backup",
            "Overclock",
            "Tirar a RAM",
          ]),
          list("O disco C está com 1 GB livre. O que pode ocorrer?", [
            "Lentidão e falha nas atualizações",
            "A memória RAM fica menor",
            "O disco passa a girar mais rápido",
          ]),
          list("Quem decide se um arquivo pessoal vai ser apagado?", [
            "O dono do computador",
            "O técnico, sozinho",
            "O antivírus",
          ]),
        ],
      },
      {
        title: "Ferramentas do Windows",
        summary: [
          "Limpeza de Disco (cleanmgr) e Sensor de Armazenamento removem sobras.",
          "sfc /scannow verifica e conserta arquivos do Windows.",
          "Restauração do Sistema volta configurações a um ponto anterior, sem apagar documentos.",
        ],
        questions: [
          cards("Qual ferramenta remove sobras do Windows?", [
            "Limpeza de Disco",
            "Paint",
            "Calculadora",
          ]),
          cards("Qual comando abre a Limpeza de Disco?", [
            "cleanmgr",
            "chkdsk",
            "ping",
          ]),
          list("O que o sfc /scannow faz?", [
            "Conserta arquivos do Windows",
            "Procura peças sem driver",
            "Desfragmenta o disco C",
          ]),
          list("Como abrir o Prompt para usar o sfc?", [
            "Como administrador",
            "Como visitante",
            "Sem teclado",
          ]),
          list("O que a Restauração do Sistema faz?", [
            "Volta a um ponto anterior",
            "Apaga tudo",
            "Compra outra licença",
          ]),
          cards("A Restauração do Sistema apaga suas fotos?", [
            "Não",
            "Sim",
            "Só as do mês",
          ]),
          list("O que é o Sensor de Armazenamento?", [
            "Limpeza automática de sobras",
            "Medidor de temperatura do SSD",
            "Alerta de queda do HD",
          ]),
          list(
            "O que este resultado indica?\nC:\\> sfc /scannow\nO Windows encontrou arquivos\ncorrompidos e os reparou.",
            [
              "Os arquivos foram consertados",
              "O disco tem setores ruins",
              "O Windows precisa ser formatado",
            ],
          ),
          list('Remover "instalações anteriores do Windows" impede o quê?', [
            "Voltar à versão antiga",
            "Receber atualizações novas",
            "Instalar programas",
          ]),
          list("O que criar antes de mudar algo importante?", [
            "Ponto de restauração",
            "Papel de parede",
            "Nova conta de e-mail",
          ]),
        ],
      },
      {
        title: "Desfragmentar e otimizar",
        summary: [
          "HD: desfragmentar junta os pedaços dos arquivos e reduz o vai e vem da cabeça.",
          "SSD: não desfragmentar. O Windows usa o TRIM no lugar.",
          'A ferramenta se chama "Desfragmentar e Otimizar Unidades".',
        ],
        questions: [
          list("O que a desfragmentação faz?", [
            "Junta pedaços dos arquivos",
            "Apaga arquivos repetidos",
            "Compacta os arquivos grandes",
          ]),
          cards("Em qual disco ela ajuda?", ["HD", "SSD", "Pen drive"]),
          list("Por que não desfragmentar o SSD?", [
            "Gasta gravações sem ganho",
            "Apaga os arquivos pessoais",
            "Deixa o disco em 100%",
          ]),
          cards("O que o SSD usa no lugar?", ["TRIM", "Turbo", "Jumper"]),
          list("Por que o HD fica fragmentado?", [
            "Arquivos ficam em pedaços separados",
            "O disco fica sem driver",
            "A cabeça de leitura se quebra",
          ]),
          list("Quem faz a otimização no Windows atual?", [
            "O sistema, de forma agendada",
            "O antivírus, a cada verificação",
            "O usuário, sempre à mão",
          ]),
          cards("O arquivo fragmentado está estragado?", [
            "Não, só dividido",
            "Sim, perdido",
            "Sim, com vírus",
          ]),
          list("Desfragmentar libera muito espaço?", [
            "Não, organiza",
            "Sim, metade do disco",
            "Sim, dobra",
          ]),
          list("Um HD com setores ruins. Desfragmentar é boa ideia?", [
            "Não, primeiro salve os dados",
            "Sim, isso conserta os setores",
            "Sim, ele fica mais novo",
          ]),
          list("O TRIM serve para quê?", [
            "Avisar quais blocos estão livres",
            "Juntar os pedaços dos arquivos",
            "Copiar o disco inteiro",
          ]),
        ],
      },
      {
        title: "Disco em 100% e processos",
        summary: [
          "O Gerenciador de Tarefas (Ctrl + Shift + Esc) mostra CPU, memória, disco e rede.",
          "Na guia de inicialização, desative o que não precisa abrir junto.",
          "Antes de encerrar um processo, veja o que ele é.",
        ],
        questions: [
          list("Qual atalho abre o Gerenciador de Tarefas?", [
            "Ctrl + Shift + Esc",
            "Ctrl + Shift + N",
            "Ctrl + Alt + Tab",
          ]),
          list("O disco está em 100%. O que ver primeiro?", [
            "Qual processo usa o disco",
            "Qual monitor está ligado",
            "Qual pente de RAM foi usado",
          ]),
          list("O que causa disco em 100% com frequência?", [
            "HD antigo e programas ao iniciar",
            "SSD novo com muito espaço livre",
            "Placa de vídeo sem driver",
          ]),
          list("Como deixar a inicialização mais rápida?", [
            "Desativar programas ao iniciar",
            "Desativar o antivírus",
            "Desativar as atualizações",
          ]),
          list("O que são serviços?", [
            "Programas que rodam ao fundo",
            "Programas abertos em janelas",
            "Sites que ficam salvos",
          ]),
          cards(
            "Encerrar um processo do sistema sem saber o que é pode causar o quê?",
            ["Travar o Windows", "Aumentar a RAM", "Limpar o cooler"],
          ),
          list("O navegador usa 6 GB de RAM. O que fazer?", [
            "Fechar abas e extensões",
            "Trocar a fonte",
            "Desligar o monitor",
          ]),
          cards("Processo desconhecido usa 90% da CPU. O que suspeitar?", [
            "Malware",
            "Teclado",
            "Bateria",
          ]),
          cards("O que este quadro mostra?\nCPU 12%\nMemória 94%\nDisco 20%", [
            "Falta de RAM",
            "Falta de CPU",
            "Disco lento",
          ]),
          list("O programa não responde. O que fazer?", [
            "Encerrar pelo Gerenciador",
            "Tirar da tomada na hora",
            "Formatar",
          ]),
        ],
      },
      {
        title: "Malware e verificação",
        summary: [
          "Vírus, ransomware, spyware e adware são tipos de malware.",
          "O Windows já traz o Microsoft Defender. Não use dois antivírus ativos juntos.",
          "Rotina: atualizar, verificar, remover e trocar as senhas depois.",
        ],
        questions: [
          list("O que é malware?", [
            "Programa que faz mal",
            "Peça com defeito",
            "Disco cheio",
          ]),
          cards("Qual tipo bloqueia arquivos e pede resgate?", [
            "Ransomware",
            "Adware",
            "Driver",
          ]),
          cards("Qual tipo espiona o usuário?", [
            "Spyware",
            "Firmware",
            "Shareware",
          ]),
          cards("Qual tipo enche a tela de anúncios?", [
            "Adware",
            "Hardware",
            "Firmware",
          ]),
          list("Qual antivírus já vem no Windows?", [
            "Microsoft Defender",
            "Avast Free Antivirus",
            "Kaspersky Standard",
          ]),
          list("Dois antivírus ativos juntos é bom?", [
            "Não, um atrapalha o outro",
            "Sim, dobra a proteção",
            "Sim, se forem grátis",
          ]),
          cards("Depois de remover um spyware, o que fazer?", [
            "Trocar as senhas",
            "Trocar o mouse",
            "Nada",
          ]),
          list("O que protege do ransomware?", [
            "Backup fora do PC",
            "Papel de parede",
            "Mais RAM",
          ]),
          list(
            "Verificação rápida não achou nada, mas o PC segue estranho. O que fazer?",
            [
              "Verificação completa ou off-line",
              "Instalar três antivírus juntos",
              "Desligar o antivírus e reiniciar",
            ],
          ),
          list("Qual é a origem comum de malware?", [
            "Programas piratas e anexos",
            "Atualizações do Windows",
            "Drivers do site oficial",
          ]),
        ],
      },
      {
        title: "Licenças de software",
        summary: [
          "Livre: código aberto, pode usar, estudar e mudar. Gratuito (freeware): não paga, mas é fechado.",
          "Shareware: teste por um tempo. Proprietário: segue a licença comprada.",
          "Assinatura: paga por mês ou ano.",
        ],
        questions: [
          cards("O LibreOffice é de qual tipo?", [
            "Software livre",
            "Shareware",
            "Pirata",
          ]),
          list("O que é shareware?", [
            "Teste antes de pagar",
            "Código aberto a todos",
            "Aluguel por mês",
          ]),
          list("O que é freeware?", [
            "Gratuito, sem código aberto",
            "Pago por mês",
            "Sempre livre para mudar",
          ]),
          list("O que o software livre permite?", [
            "Usar, estudar e mudar",
            "Só olhar",
            "Vender chaves falsas",
          ]),
          cards("Pagar todo mês para usar é o quê?", [
            "Assinatura",
            "Freeware",
            "Pirataria",
          ]),
          list("O que é licença OEM do Windows?", [
            "Vem com o PC, ligada a ele",
            "Pode ser usada em 100 PCs",
            "Vale só por 30 dias de teste",
          ]),
          list("O que é o EULA?", [
            "O contrato de uso do programa",
            "A chave que ativa o programa",
            "O instalador do programa",
          ]),
          cards("Uma licença para 1 PC instalada em 10. O que é?", [
            "Uso irregular",
            "Uso correto",
            "Software livre",
          ]),
          list("Freeware e software livre são iguais?", [
            "Não, o livre abre o código",
            "Sim, nos dois não se paga",
            "Sim, mudou só o nome",
          ]),
          list('"Grátis para uso pessoal" pode ser usado na empresa?', [
            "Não, é preciso licença",
            "Sim, grátis vale para todos",
            "Sim, se forem poucos PCs",
          ]),
        ],
      },
      {
        title: "Pirataria: crack, keygen e ativador",
        summary: [
          "Crack altera o programa. Keygen gera chaves falsas. Ativador engana a verificação.",
          "É ilegal no Brasil (Lei 9.609/1998) e porta de entrada de malware.",
          "O técnico não instala pirata: oferece opção livre, gratuita ou original.",
        ],
        questions: [
          list("O que é um crack?", [
            "Alteração que burla a proteção",
            "Atualização feita pelo fabricante",
            "Cópia de segurança do programa",
          ]),
          list("O que é um keygen?", [
            "Gerador de chaves falsas",
            "Gerenciador de senhas",
            "Leitor de chaves originais",
          ]),
          list("O que um ativador pirata costuma pedir?", [
            "Desligar o antivírus",
            "Comprar uma licença",
            "Atualizar o Windows",
          ]),
          list("Por que esse pedido é perigoso?", [
            "O PC fica sem defesa",
            "O PC fica lento por 1 minuto",
            "A tela escurece",
          ]),
          list("O cliente pede Office pirata. O que oferecer?", [
            "LibreOffice ou licença original",
            "Uma chave usada em outro PC",
            "Uma versão de teste com crack",
          ]),
          cards("A pirataria de software é crime no Brasil?", [
            "Sim",
            "Não",
            "Só para empresas",
          ]),
          list("Qual é outro problema do pirata?", [
            "Sem atualizações seguras",
            "Ocupa menos espaço",
            "Abre mais rápido",
          ]),
          list("Chave do Windows por R$ 10 em site estranho. O que pensar?", [
            "Pode ser irregular",
            "É a melhor compra",
            "É doação da Microsoft",
          ]),
          list("Quem responde pelo pirata instalado na empresa?", [
            "A empresa e quem instalou",
            "Só o fabricante do PC",
            "Só quem criou o crack",
          ]),
          list("Qual editor de imagem livre pode ser oferecido?", [
            "GIMP",
            "Photoshop com crack",
            "Word",
          ]),
        ],
      },
    ],
  },
  {
    title: "Unidade 17 · Drivers, clonagem e programas",
    description: "Aulas 71 a 75",
    goal: "Instalar drivers com segurança, clonar discos e preparar os programas essenciais.",
    lessons: [
      {
        title: "Drivers pelo Windows",
        summary: [
          "Driver é o programa que liga o sistema a uma peça.",
          "Gerenciador de Dispositivos: triângulo amarelo indica problema.",
          "O Windows Update baixa muitos drivers sozinho.",
        ],
        questions: [
          list("O que é um driver?", [
            "Programa que liga o sistema à peça",
            "Programa que apaga vírus da peça",
            "Peça que liga a placa à fonte",
          ]),
          list("Onde ver peças com problema de driver?", [
            "Gerenciador de Dispositivos",
            "Gerenciador de Tarefas",
            "Limpeza de Disco",
          ]),
          list("O que o triângulo amarelo indica?", [
            "Problema no dispositivo",
            "Dispositivo mais usado",
            "Dispositivo sem fio",
          ]),
          cards("Qual recurso baixa drivers automaticamente?", [
            "Windows Update",
            "Paint",
            "Bloco de Notas",
          ]),
          cards("Sem som depois de formatar. O que pode faltar?", [
            "Driver de áudio",
            "Pasta térmica",
            "RAM",
          ]),
          list('"Dispositivo desconhecido" significa o quê?', [
            "O Windows não sabe o que é a peça",
            "A peça foi comprada sem nota",
            "A peça queimou e deve ser trocada",
          ]),
          cards("Driver novo deu problema. O que usar?", [
            "Reverter driver",
            "Trocar a peça",
            "Formatar na hora",
          ]),
          cards("A imagem está grande e borrada após formatar. O que falta?", [
            "Driver de vídeo",
            "Driver de rede",
            "Antivírus",
          ]),
          list("Sem driver de rede, como baixar os outros?", [
            "Usar outro PC e um pen drive",
            "Usar o Windows Update do próprio PC",
            "Trocar o cabo de rede",
          ]),
          cards("Qual comando abre o Gerenciador de Dispositivos?", [
            "devmgmt.msc",
            "cleanmgr",
            "chkdsk",
          ]),
        ],
      },
      {
        title: "Drivers do fabricante e de terceiros",
        summary: [
          "O lugar mais seguro é o site do fabricante da peça ou do PC.",
          "Programas como Snappy Driver Installer e Driver Booster procuram drivers, mas exigem cuidado com extras.",
          "Crie um ponto de restauração antes.",
        ],
        questions: [
          list("Qual é a fonte mais segura?", [
            "O site do fabricante",
            "Um anúncio no site",
            "Um grupo de mensagens",
          ]),
          list("O que saber antes de baixar?", [
            "Modelo e versão do Windows",
            "Tamanho e cor do gabinete",
            "Potência real da fonte",
          ]),
          list("O que fazer antes de usar programa de terceiros?", [
            "Criar ponto de restauração",
            "Desligar o antivírus",
            "Apagar os drivers atuais",
          ]),
          list("Qual cuidado ter ao instalar esses programas?", [
            "Desmarcar os extras oferecidos",
            "Aceitar tudo",
            "Clicar em qualquer botão",
          ]),
          list("Qual é um programa que procura drivers?", [
            "Snappy Driver Installer",
            "VLC Media Player",
            "Adobe Acrobat Reader",
          ]),
          list("Onde achar o modelo da placa-mãe?", [
            "Na placa ou no CPU-Z",
            "Na conta de luz",
            "No mouse",
          ]),
          list('Um botão "Baixar" gigante e piscando. O que pode ser?', [
            "Propaganda enganosa",
            "O driver oficial",
            "Um ponto de restauração",
          ]),
          list("Qual driver vale baixar direto da NVIDIA, AMD ou Intel?", [
            "O de vídeo",
            "O do mouse comum",
            "O do teclado comum",
          ]),
          cards("Driver de 32 bits em Windows de 64 bits. Funciona?", [
            "Não",
            "Sim",
            "Só o de vídeo",
          ]),
          cards("Tudo funciona bem. Precisa trocar todos os drivers?", [
            "Não",
            "Sim, todo dia",
            "Sim, toda semana",
          ]),
        ],
      },
      {
        title: "Clonar HD ou SSD",
        summary: [
          "Clonar copia tudo: sistema, programas e arquivos. O PC inicia pelo disco novo como antes.",
          "O destino precisa ter espaço para os dados. O conteúdo dele é apagado.",
          "Confira duas vezes qual é a origem e qual é o destino.",
        ],
        questions: [
          list("O que a clonagem faz?", [
            "Copia o disco inteiro",
            "Copia só as fotos",
            "Apaga a origem",
          ]),
          list("Qual é a vantagem de clonar?", [
            "Não precisa reinstalar tudo",
            "Remove os vírus do sistema",
            "Aumenta a memória RAM",
          ]),
          cards("O que acontece com os dados do disco de destino?", [
            "São apagados",
            "São somados",
            "São protegidos",
          ]),
          list("Qual é o pior erro na clonagem?", [
            "Trocar origem e destino",
            "Usar um SSD mais novo",
            "Clonar à noite",
          ]),
          list(
            "HD de 1 TB com 200 GB usados. Dá para clonar em SSD de 480 GB?",
            [
              "Sim, com programa que ajuste",
              "Não, o SSD deve ter 1 TB",
              "Não, só de HD para HD",
            ],
          ),
          cards("Qual programa é usado para clonar?", [
            "Clonezilla",
            "Paint",
            "Excel",
          ]),
          list("Como ligar o SSD novo ao notebook para clonar?", [
            "Com adaptador USB para SATA",
            "Com cabo de rede cruzado",
            "Com cabo HDMI para SATA",
          ]),
          list("O sistema está cheio de vírus. Clonar resolve?", [
            "Não, copia os vírus também",
            "Sim, limpa tudo",
            "Sim, no SSD eles somem",
          ]),
          list("Depois de clonar, o que fazer?", [
            "Iniciar pelo disco novo e testar",
            "Apagar o disco antigo na hora",
            "Instalar o Windows de novo",
          ]),
          list("Qual é a diferença entre clone e backup de arquivos?", [
            "O clone leva o sistema junto",
            "O clone é só de fotos",
            "Não há diferença",
          ]),
        ],
      },
      {
        title: "Pacotes de escritório",
        summary: [
          "Microsoft 365 e Office: pagos. LibreOffice: livre e gratuito.",
          "Writer = Word. Calc = Excel. Impress = PowerPoint.",
          "O LibreOffice abre arquivos do Office, mas a aparência pode mudar um pouco.",
        ],
        questions: [
          cards("Qual pacote é livre e gratuito?", [
            "LibreOffice",
            "Microsoft 365",
            "Photoshop",
          ]),
          cards("O Writer equivale a qual?", ["Word", "Excel", "PowerPoint"]),
          cards("O Calc equivale a qual?", ["Excel", "Word", "Access"]),
          cards("O Impress equivale a qual?", [
            "PowerPoint",
            "Excel",
            "Outlook",
          ]),
          list("De onde baixar o LibreOffice?", [
            "Do site oficial",
            "De um link no chat",
            "De um site de cracks",
          ]),
          cards("O LibreOffice abre .docx?", ["Sim", "Não", "Só no Linux"]),
          cards(
            "O cliente não quer pagar e só escreve textos. O que instalar?",
            ["LibreOffice", "Office pirata", "Windows Server"],
          ),
          list("Arquivo feito no Word ficou desalinhado no Writer. Por quê?", [
            "Há diferenças entre os programas",
            "O arquivo veio com vírus",
            "O Writer apaga a formatação",
          ]),
          cards("Para enviar um texto sem mudar a aparência, qual formato?", [
            "PDF",
            "TXT",
            "EXE",
          ]),
          list("Office on-line gratuito precisa de quê?", [
            "Internet e uma conta",
            "Licença paga por mês",
            "Windows Pro ativado",
          ]),
        ],
      },
      {
        title: "Antivírus e compactadores",
        summary: [
          "Compactar junta arquivos e reduz o tamanho. Formatos: ZIP, RAR e 7Z.",
          "7-Zip é livre. WinRAR é shareware. O Windows abre ZIP sem instalar nada.",
          "Fotos JPG e vídeos quase não diminuem: já são compactados.",
        ],
        questions: [
          list("Para que serve um compactador?", [
            "Juntar e reduzir arquivos",
            "Remover vírus dos arquivos",
            "Desfragmentar o disco",
          ]),
          cards("Qual compactador é livre?", ["7-Zip", "WinRAR", "Word"]),
          cards("Qual formato o Windows abre sem programa extra?", [
            "ZIP",
            "EXE",
            "ISO de jogo",
          ]),
          list("Como enviar 30 fotos em um anexo só?", [
            "Compactando em ZIP",
            "Imprimindo",
            "Clonando o disco",
          ]),
          list("Por que um vídeo quase não diminui no ZIP?", [
            "Já está compactado",
            "É proibido",
            "O ZIP só aceita texto",
          ]),
          cards("Recebeu um ZIP com senha de desconhecido. O que fazer?", [
            "Não abrir",
            "Abrir e executar",
            "Repassar",
          ]),
          cards("Qual formato é do WinRAR?", ["RAR", "DOCX", "MP3"]),
          list("O antivírus pago é sempre obrigatório?", [
            "Não, o Defender já protege",
            "Sim, o Windows não tem",
            "Sim, a lei brasileira exige",
          ]),
          cards("Instalou outro antivírus. O que o Defender costuma fazer?", [
            "Se desativar",
            "Apagar o outro",
            "Formatar",
          ]),
          list("O que manter em dia no antivírus?", [
            "As atualizações",
            "O papel de parede",
            "A cor do ícone",
          ]),
        ],
      },
      {
        title: "Leitor de PDF e players",
        summary: [
          "PDF: o navegador já abre. Outras opções: Adobe Acrobat Reader e SumatraPDF.",
          "VLC é um player livre que abre quase todos os vídeos e músicas.",
          "Instale só o necessário e sempre do site oficial.",
        ],
        questions: [
          list("Qual programa abre PDF?", [
            "Adobe Acrobat Reader",
            "VLC Media Player",
            "LibreOffice Calc",
          ]),
          list("Dá para ler PDF sem instalar nada?", [
            "Sim, no navegador",
            "Não",
            "Só no celular",
          ]),
          cards("Qual player livre abre quase tudo?", ["VLC", "Paint", "Calc"]),
          cards("O vídeo abre com som e sem imagem. O que pode faltar?", [
            "Um codec",
            "Um cabo",
            "Mais papel",
          ]),
          list("O que é um codec?", [
            "Programa que decodifica vídeo ou som",
            "Programa que baixa vídeos da internet",
            "Cabo que liga o monitor",
          ]),
          cards("Qual formato é de áudio?", ["MP3", "PDF", "JPG"]),
          cards("Qual formato é de vídeo?", ["MP4", "DOCX", "PNG"]),
          list("De onde baixar o VLC?", [
            "Do site oficial, videolan.org",
            "Do primeiro anúncio da busca",
            "De um site de torrents",
          ]),
          cards(
            'O site pede "atualize seu player" para ver o vídeo. O que pensar?',
            ["Pode ser golpe", "É obrigatório", "É do Windows"],
          ),
          list("Qual kit serve para um PC recém-formatado?", [
            "Navegador, PDF, player e compactador",
            "Três antivírus e dois navegadores",
            "Só um jogo",
          ]),
        ],
      },
    ],
  },
  {
    title: "Unidade 18 · Formatação e laudo técnico",
    description: "Aulas 76 a 80",
    goal: "Formatar com segurança, escolher o sistema e escrever um laudo claro.",
    lessons: [
      {
        title: "O que é formatar",
        summary: [
          "Formatar prepara o disco e apaga o que há nele. Depois, instala-se o sistema.",
          "Antes: backup, licença, senhas e drivers anotados.",
          "Formatar resolve problemas de software, não de peça.",
        ],
        questions: [
          cards("O que a formatação faz com os arquivos?", [
            "Apaga",
            "Organiza",
            "Comprime",
          ]),
          list("O que fazer antes?", [
            "Backup",
            "Overclock",
            "Limpeza do monitor",
          ]),
          list("Qual problema a formatação resolve?", [
            "Sistema muito corrompido",
            "Cooler que não gira",
            "Pente de RAM queimado",
          ]),
          list("Qual problema ela não resolve?", [
            "HD com defeito físico",
            "Vírus no sistema",
            "Windows que não inicia",
          ]),
          cards("Formatou e continua desligando sozinho. O que suspeitar?", [
            "Hardware",
            "Falta de Office",
            "Papel de parede",
          ]),
          list("O que conferir no backup?", [
            "Se os arquivos abrem",
            "Se a pasta é azul",
            "Nada",
          ]),
          list("Quais pastas não esquecer?", [
            "Documentos, Imagens e Área de Trabalho",
            "Windows, System32 e Temp",
            "Arquivos de Programas e Drivers",
          ]),
          cards("Antes de formatar, quem precisa autorizar?", [
            "O dono do PC",
            "O vizinho",
            "Ninguém",
          ]),
          cards("Existe opção no Windows sem usar pen drive?", [
            "Restaurar o PC",
            "Limpeza de Disco",
            "Paint",
          ]),
          list("Formatar deve ser a primeira tentativa?", [
            "Não, tente soluções menores",
            "Sim, sempre",
            "Sim, resolve qualquer defeito",
          ]),
        ],
      },
      {
        title: "Formatação física e lógica",
        summary: [
          "Física (baixo nível): divide o disco em trilhas e setores. É feita na fábrica.",
          "Lógica (alto nível): cria o sistema de arquivos. É a que fazemos.",
          "Sistemas: NTFS (Windows), exFAT (pen drives grandes), FAT32 (arquivos até 4 GB), ext4 (Linux).",
        ],
        questions: [
          cards("Quem faz a formatação física?", [
            "A fábrica",
            "O usuário comum",
            "O navegador",
          ]),
          cards("Qual formatação fazemos ao instalar o Windows?", [
            "Lógica",
            "Física",
            "Nenhuma",
          ]),
          list("O que a formatação lógica cria?", [
            "O sistema de arquivos",
            "Novos pratos",
            "Mais setores de metal",
          ]),
          cards("Qual sistema de arquivos o Windows usa no disco C?", [
            "NTFS",
            "ext4",
            "FAT32",
          ]),
          cards("Qual sistema de arquivos é comum no Linux?", [
            "ext4",
            "NTFS",
            "exFAT",
          ]),
          list("Um filme de 6 GB não copia para o pen drive FAT32. Por quê?", [
            "O limite é 4 GB por arquivo",
            "O FAT32 não aceita vídeos",
            "O FAT32 só guarda 4 arquivos",
          ]),
          cards(
            "Qual usar no pen drive para arquivos grandes em vários sistemas?",
            ["exFAT", "FAT32", "ext4"],
          ),
          list("A formatação rápida apaga tudo de forma definitiva?", [
            "Não, dá para recuperar parte",
            "Sim, nada pode ser recuperado",
            "Sim, ela destrói os setores",
          ]),
          list("Vai vender o PC. O que fazer com o disco?", [
            "Apagar com segurança",
            "Só esvaziar a Lixeira",
            "Mudar o nome da pasta",
          ]),
          list("O que é uma partição?", [
            "Uma divisão do disco",
            "Um pedaço de RAM",
            "Um cabo",
          ]),
        ],
      },
      {
        title: "Escolher o sistema e a versão",
        summary: [
          "Windows Home: casa. Pro: empresa, com BitLocker e domínio. Education: escolas.",
          "Linux (Ubuntu, Mint): gratuito, bom também para PCs antigos.",
          "O suporte comum ao Windows 10 terminou em outubro de 2025. Confira se o PC aceita o 11.",
        ],
        questions: [
          cards("Para uso em casa, qual versão do Windows?", [
            "Home",
            "Server",
            "Pro para domínio",
          ]),
          cards("Para empresa com domínio, qual versão?", [
            "Pro",
            "Home",
            "Qualquer uma",
          ]),
          cards("Qual sistema é gratuito?", [
            "Linux Mint",
            "Windows Pro",
            "Windows Home",
          ]),
          cards(
            "Um PC de 2010, com 4 GB, para internet. O que pode servir bem?",
            ["Linux leve", "Windows Server", "Windows 11"],
          ),
          cards("Qual é o mínimo oficial de RAM do Windows 11?", [
            "4 GB",
            "1 GB",
            "32 GB",
          ]),
          list("Por que não ficar em um sistema sem suporte?", [
            "Não recebe correções de segurança",
            "Ele para de ligar no mesmo dia",
            "Ele apaga os arquivos antigos",
          ]),
          cards("Qual recurso do Pro cifra o disco?", [
            "BitLocker",
            "Paint",
            "Defrag",
          ]),
          cards("Para que serve o Windows Server?", [
            "Servidores",
            "Jogos em casa",
            "Celulares",
          ]),
          cards(
            "O cliente usa um programa que só existe para Windows. O que indicar?",
            ["Windows", "Linux sem testar", "Nenhum"],
          ),
          list("O que verificar antes de escolher?", [
            "Uso, programas e hardware",
            "Marca do monitor e da mesa",
            "Tamanho do cabo de rede",
          ]),
        ],
      },
      {
        title: "Instalar o sistema",
        summary: [
          "Crie o pen drive com a ferramenta oficial da Microsoft ou o Rufus (8 GB ou mais).",
          "Inicie pelo pen drive, escolha a partição certa, instale e siga a configuração.",
          "Depois: drivers, atualizações, programas e devolução do backup.",
        ],
        questions: [
          list("Qual ferramenta cria o pen drive de instalação?", [
            "Ferramenta oficial da Microsoft",
            "Desfragmentador de Discos",
            "Gerenciador de Tarefas",
          ]),
          cards("Qual tamanho mínimo de pen drive usar?", [
            "8 GB",
            "1 GB",
            "512 MB",
          ]),
          cards("O que acontece com os dados do pen drive?", [
            "São apagados",
            "Ficam iguais",
            "Vão para o SSD",
          ]),
          cards("O PC não inicia pelo pen drive. O que ajustar?", [
            "A ordem de boot",
            "O brilho",
            "O cooler",
          ]),
          list("Há dois discos na lista. Qual cuidado ter?", [
            "Escolher o disco certo",
            "Apagar os dois",
            "Escolher o maior sempre",
          ]),
          list("Como evitar erro com dois discos?", [
            "Desconectar o que não será usado",
            "Formatar os dois antes",
            "Escolher sempre o maior",
          ]),
          list("O que fazer logo depois de instalar?", [
            "Drivers e atualizações",
            "Formatar outra vez",
            "Desativar a proteção",
          ]),
          list("Onde baixar o Windows?", [
            "No site da Microsoft",
            "Em um torrent",
            "Em um site de jogos",
          ]),
          list("O PC reinicia e a instalação começa de novo. O que fazer?", [
            "Tirar o pen drive",
            "Trocar a RAM",
            "Instalar outra vez",
          ]),
          list("Qual é a última etapa?", [
            "Devolver o backup e testar",
            "Escolher a partição certa",
            "Criar o pen drive",
          ]),
        ],
      },
      {
        title: "Programas e ativação",
        summary: [
          "Escolha os programas pelo uso do cliente, não pelo gosto do técnico.",
          "Ativação confere se a licença é válida: chave ou licença digital ligada ao PC ou à conta.",
          "Veja em Configurações, Sistema, Ativação.",
        ],
        questions: [
          list("Como escolher os programas?", [
            "Pelo que o cliente faz",
            "Pelo gosto do técnico",
            "Todos os que existem",
          ]),
          list("Onde ver se o Windows está ativado?", [
            "Em Configurações, Ativação",
            "No SETUP, em Security",
            "No Gerenciador de Tarefas",
          ]),
          list("O que é licença digital?", [
            "Licença ligada ao PC ou à conta",
            "Chave gerada por um programa",
            "Foto da caixa do Windows",
          ]),
          list(
            "O PC já tinha Windows original e foi formatado na mesma edição. O que ocorre?",
            [
              "Costuma ativar sozinho",
              "Precisa comprar de novo",
              "Nunca mais ativa",
            ],
          ),
          list("Trocou a placa-mãe e o Windows desativou. Por quê?", [
            "A licença estava ligada à placa",
            "O SSD perdeu o sistema",
            "A placa nova não aceita Windows",
          ]),
          cards("Quantos caracteres tem a chave do Windows?", [
            "25",
            "8",
            "100",
          ]),
          cards("O cliente é contador. Qual programa é essencial?", [
            "Planilha",
            "Editor 3D",
            "Jogo",
          ]),
          list('Instalar 40 programas "por garantia" é bom?', [
            "Não, deixa o PC pesado",
            "Sim, sempre",
            "Sim, se forem grátis",
          ]),
          cards(
            "O instalador oferece uma barra de ferramentas extra. O que fazer?",
            ["Desmarcar", "Aceitar", "Reiniciar"],
          ),
          list("O que entregar junto com o PC?", [
            "Lista do que foi instalado",
            "Chaves de outros clientes",
            "Um keygen",
          ]),
        ],
      },
      {
        title: "Laudo técnico",
        summary: [
          "Partes: dados do cliente e do PC, problema relatado, testes, diagnóstico, solução, data e assinatura.",
          "Escreva fatos e resultados, sem culpar e sem inventar.",
          "Linguagem clara: quem lê pode não ser técnico.",
        ],
        questions: [
          list("O que é um laudo técnico?", [
            "Documento com testes e conclusão",
            "Lista de preços da oficina",
            "Manual com fotos da placa",
          ]),
          list("O que vem no início do laudo?", [
            "Dados do cliente e do equipamento",
            "A conclusão e o preço final",
            "As fotos dos testes finais",
          ]),
          list("Qual frase é boa para um laudo?", [
            "A fonte mediu 10,2 V na saída de 12 V",
            "A fonte parece meio ruim, melhor trocar",
            "O cliente deixou cair e estragou tudo",
          ]),
          list("Qual frase é ruim para um laudo?", [
            "Acho que é a placa, sei lá",
            "Disco com 40 setores defeituosos",
            "Pente 2 falhou no teste",
          ]),
          list("Problema relatado é o quê?", [
            "O que o cliente contou",
            "O que o técnico concluiu",
            "O valor pago",
          ]),
          list("Diagnóstico é o quê?", [
            "A causa encontrada nos testes",
            "A queixa feita pelo cliente",
            "O preço de cada peça",
          ]),
          list("O teste não foi feito. O que escrever?", [
            "Que não foi feito",
            "Que deu certo",
            "Um valor aproximado",
          ]),
          list("O que dá validade ao laudo?", [
            "Data, nome e assinatura",
            "Papel com a cor da loja",
            "Texto longo e difícil",
          ]),
          list("Não vale a pena consertar. Como registrar?", [
            "Explicar o motivo e o custo",
            "Jogar fora sem avisar",
            "Dizer que não há defeito",
          ]),
          list("O que anexar para reforçar?", [
            "Fotos e resultados dos testes",
            "Propagandas das peças novas",
            "Laudos de outros clientes",
          ]),
        ],
      },
      {
        title: "Checagem final e revisão",
        summary: [
          "Hardware: cabos, temperatura, disco e RAM. Software: drivers, ativação, antivírus e atualizações.",
          "Teste na frente do cliente e explique os cuidados.",
          "Errou alguma? Volte à unidade do assunto e pratique de novo.",
        ],
        questions: [
          list("O que testar antes da entrega?", [
            "Vídeo, som, rede e USB",
            "Só o botão de ligar",
            "Só o papel de parede",
          ]),
          cards("Qual peça guarda o que está em uso?", ["RAM", "SSD", "BIOS"]),
          cards("Qual unidade do processador faz contas?", [
            "ULA",
            "UC",
            "VRAM",
          ]),
          cards("Qual disco é o mais rápido?", ["SSD NVMe", "SSD SATA", "HD"]),
          list("Quais fios o jumper une no teste da fonte?", [
            "Verde e preto",
            "Amarelo e vermelho",
            "Laranja e verde",
          ]),
          cards("O que fazer antes de abrir o PC?", [
            "Tirar da tomada",
            "Ligar na tomada",
            "Abrir a fonte",
          ]),
          cards("Qual bateria mantém data e hora?", ["CR2032", "AAA", "9 V"]),
          cards("Em qual disco não se usa desfragmentação?", [
            "SSD",
            "HD de 7.200 RPM",
            "HD de 5.400 RPM",
          ]),
          list("Qual cuidado explicar ao cliente?", [
            "Backup e limpeza periódica",
            "Tapar as ventoinhas",
            "Desligar o antivírus",
          ]),
          cards("Qual documento registra o serviço?", [
            "Laudo técnico",
            "EULA",
            "Manual do mouse",
          ]),
        ],
      },
    ],
  },
];
