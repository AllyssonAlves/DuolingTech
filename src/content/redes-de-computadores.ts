import { cards, list, type Unit } from "./shared";

export const course = {
  title: "Redes de Computadores",
  imageSrc: "/redes/curso.svg",
};

// Follows the 16 weeks of the subject plan
export const units: Unit[] = [
  {
    title: "Unidade 1 · Introdução às redes",
    description: "Aulas 1 a 5",
    goal: "Entender o que é uma rede, reconhecer seus componentes e equipamentos e saber como os dados circulam.",
    lessons: [
      {
        title: "O que são redes de computadores",
        summary: [
          "Rede é um conjunto de aparelhos ligados entre si para trocar dados e dividir recursos.",
          "Computador, celular, impressora, TV e câmera podem fazer parte de uma rede.",
          "A internet é a maior de todas: uma rede formada por milhões de redes menores.",
        ],
        questions: [
          list("O que é uma rede de computadores?", [
            "Aparelhos ligados que trocam dados",
            "Vários computadores na mesma sala",
            "Um computador com muitos programas",
          ]),
          cards(
            "Qual é a menor quantidade de aparelhos para formar uma rede?",
            ["2", "1", "10"],
          ),
          list("Qual destes é um uso de rede na escola?", [
            "Várias salas usando uma impressora",
            "Um aluno digitando sem internet",
            "Um computador salvando no próprio disco",
          ]),
          list("O que é a internet?", [
            "Uma rede que liga redes do mundo todo",
            "Um programa para abrir páginas",
            "Um computador central muito grande",
          ]),
          list("Qual aparelho também pode fazer parte de uma rede?", [
            "Televisão smart",
            "Régua",
            "Calculadora de bolso",
          ]),
          list(
            "Dez computadores ligados na tomada, sem cabo de rede nem Wi-Fi. Formam uma rede?",
            [
              "Não, eles não trocam dados",
              "Sim, dividem a mesma energia",
              "Sim, estão na mesma sala",
            ],
          ),
          list("Qual é uma vantagem de dividir recursos na rede?", [
            "Comprar menos equipamentos",
            "Gastar mais papel",
            "Nunca precisar de manutenção",
          ]),
          list("Qual é um risco de estar em rede?", [
            "Um vírus passar para outras máquinas",
            "O computador gastar mais memória RAM",
            "O arquivo salvo mudar de formato",
          ]),
          list(
            "O Wi-Fi da casa funciona, mas a internet caiu. O que ainda dá para fazer?",
            [
              "Imprimir na impressora da rede",
              "Assistir a um vídeo no YouTube",
              "Mandar mensagem no WhatsApp",
            ],
          ),
          list("Wi-Fi e internet são a mesma coisa?", [
            "Não, Wi-Fi é só a ligação sem fio",
            "Sim, são dois nomes para o mesmo",
            "Sim, mas o Wi-Fi é mais lento",
          ]),
        ],
      },
      {
        title: "Componentes básicos de uma rede",
        summary: [
          "Toda rede tem: aparelhos (hosts), meio de transmissão, equipamentos de ligação e protocolos.",
          "Meio de transmissão é o caminho dos dados: cabo ou ar.",
          "Protocolo é o conjunto de regras que permite que aparelhos diferentes se entendam.",
        ],
        questions: [
          list("O que é um host?", [
            "Um aparelho conectado à rede",
            "O cabo que sai da parede",
            "A senha do Wi-Fi",
          ]),
          list("O que é o meio de transmissão?", [
            "O caminho por onde os dados passam",
            "O metro quadrado da sala",
            "O programa que abre as páginas",
          ]),
          list("Qual destes é um meio de transmissão?", [
            "Cabo de par trançado",
            "Mouse",
            "Memória RAM",
          ]),
          list("Na rede Wi-Fi, qual é o meio de transmissão?", [
            "O ar, com ondas de rádio",
            "A fibra dentro da parede",
            "A bateria do celular",
          ]),
          list("O que é um protocolo de rede?", [
            "Um conjunto de regras de comunicação",
            "Um tipo de cabo mais rápido",
            "Um documento da escola",
          ]),
          list("Qual comparação explica bem um protocolo?", [
            "Duas pessoas falando a mesma língua",
            "Duas pessoas com a mesma idade",
            "Duas pessoas na mesma rua",
          ]),
          cards("Qual peça permite ligar o computador à rede?", [
            "Placa de rede",
            "Placa de vídeo",
            "Cooler",
          ]),
          cards("Quem pede um serviço na rede é chamado de quê?", [
            "Cliente",
            "Servidor",
            "Repetidor",
          ]),
          cards("Quem oferece um serviço na rede é chamado de quê?", [
            "Servidor",
            "Cliente",
            "Conector",
          ]),
          cards(
            "Em uma rede com computador, cabo e switch, o que ainda falta para a conversa?",
            ["Os protocolos", "Uma impressora", "Um monitor maior"],
          ),
        ],
      },
      {
        title: "Hub, switch, ponte e repetidor",
        summary: [
          "Hub repete o que recebe para todas as portas. Switch entrega só para a porta do destino.",
          "Repetidor reforça o sinal para ele ir mais longe.",
          "Ponte (bridge) liga dois trechos de rede e filtra o que passa de um para o outro.",
        ],
        questions: [
          list("O que o hub faz com os dados que recebe?", [
            "Envia para todas as portas",
            "Envia só para o destino",
            "Guarda para enviar depois",
          ]),
          list("O que o switch faz com os dados que recebe?", [
            "Entrega na porta do destino",
            "Entrega sempre em todas as portas",
            "Transforma em sinal de telefone",
          ]),
          list("Por que o switch substituiu o hub?", [
            "Evita tráfego desnecessário",
            "Funciona sem energia",
            "Dispensa o uso de cabos",
          ]),
          cards("Qual aparelho reforça um sinal que ficou fraco?", [
            "Repetidor",
            "Ponte",
            "Servidor",
          ]),
          list("O que a ponte (bridge) faz?", [
            "Liga dois trechos de rede",
            "Imprime em duas salas",
            "Protege contra raios",
          ]),
          list("Como o switch sabe em qual porta está cada aparelho?", [
            "Pelo endereço MAC",
            "Pela cor do cabo",
            "Pelo nome do usuário",
          ]),
          cards(
            "Em um hub de 8 portas, 1 computador envia dados. Quantos outros recebem o sinal?",
            ["7", "1", "8"],
          ),
          list("O Wi-Fi não chega ao quarto do fundo. Qual aparelho ajuda?", [
            "Repetidor",
            "Hub",
            "Ponte de impressora",
          ]),
          cards(
            "Uma sala nova terá 20 computadores com cabo. Qual aparelho usar para ligá-los?",
            ["Switch", "Modem", "Repetidor"],
          ),
          list("Por que o hub é menos seguro?", [
            "Todos recebem os dados de todos",
            "Ele aceita qualquer senha",
            "Ele apaga os dados à noite",
          ]),
        ],
      },
      {
        title: "Roteador, gateway e modem",
        summary: [
          "Modem conversa com a operadora: converte o sinal da rua em dados para a sua rede.",
          "Roteador liga redes diferentes e escolhe o caminho dos dados.",
          "Gateway é a porta de saída da rede. Em casa, quem faz esse papel é o roteador.",
        ],
        questions: [
          list("O que o roteador faz?", [
            "Liga redes diferentes",
            "Aumenta a memória do computador",
            "Limpa os vírus dos arquivos",
          ]),
          list("O que o modem faz?", [
            "Converte o sinal da operadora",
            "Divide a tela em duas",
            "Guarda os arquivos da casa",
          ]),
          list("O que é o gateway?", [
            "A porta de saída da rede",
            "O cabo mais longo da rede",
            "O último computador ligado",
          ]),
          cards("Em casa, qual aparelho costuma ser o gateway?", [
            "O roteador",
            "A impressora",
            "A televisão",
          ]),
          cards("Qual aparelho liga a rede da escola à internet?", [
            "Roteador",
            "Hub",
            "Placa de vídeo",
          ]),
          cards("Qual aparelho liga computadores dentro da mesma rede?", [
            "Switch",
            "Modem",
            "Gateway",
          ]),
          cards(
            "O aparelho da operadora faz Wi-Fi e recebe o sinal da rua. Ele junta quais funções?",
            ["Modem e roteador", "Hub e impressora", "Ponte e servidor"],
          ),
          cards(
            "Na internet por fibra, qual aparelho recebe o cabo de fibra em casa?",
            ["ONU ou ONT", "Hub", "Placa de som"],
          ),
          cards(
            "Uma carta passa por várias cidades até chegar. Qual aparelho faz o papel de escolher o caminho?",
            ["Roteador", "Repetidor", "Hub"],
          ),
          list("Sem gateway configurado, o que deixa de funcionar?", [
            "O acesso a outras redes",
            "O acesso à impressora ao lado",
            "O teclado e o mouse",
          ]),
        ],
      },
      {
        title: "Unicast, multicast, broadcast e anycast",
        summary: [
          "Unicast: de um para um. Broadcast: de um para todos da rede.",
          "Multicast: de um para um grupo que quer receber.",
          "Anycast: de um para o mais próximo entre vários que oferecem o mesmo serviço.",
        ],
        questions: [
          cards(
            "Mensagem de um aparelho para outro, só para ele. Qual é o tipo?",
            ["Unicast", "Broadcast", "Multicast"],
          ),
          cards("Mensagem de um aparelho para todos da rede. Qual é o tipo?", [
            "Broadcast",
            "Unicast",
            "Anycast",
          ]),
          cards(
            "Mensagem de um aparelho para um grupo inscrito. Qual é o tipo?",
            ["Multicast", "Unicast", "Broadcast"],
          ),
          cards(
            "Mensagem que vai para o servidor mais próximo entre vários iguais. Qual é o tipo?",
            ["Anycast", "Broadcast", "Multicast"],
          ),
          cards(
            "O diretor fala no alto-falante para a escola inteira. Parece com qual tipo?",
            ["Broadcast", "Unicast", "Anycast"],
          ),
          cards(
            "Você cochicha um recado para um colega. Parece com qual tipo?",
            ["Unicast", "Broadcast", "Multicast"],
          ),
          cards(
            "A mensagem vai só para quem entrou no grupo do futsal. Parece com qual tipo?",
            ["Multicast", "Broadcast", "Anycast"],
          ),
          cards(
            "Você liga para uma central e atende a unidade mais perto. Parece com qual tipo?",
            ["Anycast", "Broadcast", "Multicast"],
          ),
          cards("Abrir um site no navegador usa qual tipo?", [
            "Unicast",
            "Broadcast",
            "Multicast",
          ]),
          list("Por que broadcast demais é ruim?", [
            "Todos param para ler a mensagem",
            "A mensagem volta para quem enviou",
            "Só o roteador consegue receber",
          ]),
        ],
      },
      {
        title: "Simplex, half-duplex e full-duplex",
        summary: [
          "Simplex: os dados vão em um só sentido, sempre.",
          "Half-duplex: vão nos dois sentidos, mas um de cada vez.",
          "Full-duplex: vão nos dois sentidos ao mesmo tempo.",
        ],
        questions: [
          list("O que é simplex?", [
            "Dados em um só sentido",
            "Dados nos dois sentidos juntos",
            "Dados que não saem do lugar",
          ]),
          list("O que é half-duplex?", [
            "Dois sentidos, um de cada vez",
            "Dois sentidos ao mesmo tempo",
            "Metade dos dados é perdida",
          ]),
          list("O que é full-duplex?", [
            "Dois sentidos ao mesmo tempo",
            "Um sentido com o dobro da força",
            "Dois cabos com defeito",
          ]),
          cards(
            "O rádio do carro recebe a estação e não responde. Qual é o modo?",
            ["Simplex", "Half-duplex", "Full-duplex"],
          ),
          cards("No walkie-talkie, um fala e o outro espera. Qual é o modo?", [
            "Half-duplex",
            "Simplex",
            "Full-duplex",
          ]),
          cards(
            "Na ligação telefônica, os dois podem falar juntos. Qual é o modo?",
            ["Full-duplex", "Simplex", "Half-duplex"],
          ),
          cards(
            "O teclado envia letras para o computador. Qual modo representa melhor?",
            ["Simplex", "Full-duplex", "Half-duplex"],
          ),
          cards(
            "Computador ligado em um switch moderno. Qual é o modo comum?",
            ["Full-duplex", "Simplex", "Half-duplex"],
          ),
          cards(
            "Uma ponte estreita passa um carro por vez, nos dois sentidos. Qual é o modo?",
            ["Half-duplex", "Full-duplex", "Simplex"],
          ),
          cards("Qual modo aproveita melhor o cabo?", [
            "Full-duplex",
            "Half-duplex",
            "Simplex",
          ]),
        ],
      },
    ],
  },
  {
    title: "Unidade 2 · Cabos, conectores e crimpagem",
    description: "Aulas 6 a 10",
    goal: "Conhecer os cabos de rede e seus conectores, montar um cabo de par trançado e testar o resultado.",
    lessons: [
      {
        title: "Cabo coaxial e placa de rede",
        summary: [
          "O cabo coaxial tem um fio central, isolante, malha metálica e capa. Hoje é comum na TV e em internet a cabo.",
          "A placa de rede liga o aparelho à rede. Pode ser com fio (porta RJ-45) ou sem fio.",
          "A maioria dos computadores já traz a placa de rede na placa-mãe.",
        ],
        questions: [
          list("O que fica no centro do cabo coaxial?", [
            "Um fio de cobre",
            "Um fio de vidro",
            "Quatro pares de fios",
          ]),
          list("Para que serve a malha metálica do coaxial?", [
            "Reduzir a interferência",
            "Deixar o cabo mais bonito",
            "Conduzir água da chuva",
          ]),
          list("Onde o cabo coaxial ainda é muito usado?", [
            "TV por assinatura",
            "Fone de ouvido",
            "Carregador de celular",
          ]),
          cards("Qual conector era usado nas redes antigas com coaxial?", [
            "BNC",
            "RJ-45",
            "USB",
          ]),
          list("O que a placa de rede faz?", [
            "Liga o aparelho à rede",
            "Mostra a imagem na tela",
            "Guarda os arquivos",
          ]),
          cards("Qual é o nome da porta de rede do computador?", [
            "RJ-45",
            "HDMI",
            "P2",
          ]),
          list("O que significa placa de rede onboard?", [
            "Já vem na placa-mãe",
            "Fica fora do gabinete",
            "Só funciona em navios",
          ]),
          list("O notebook não tem porta de rede. Como ligar o cabo?", [
            "Com um adaptador USB para rede",
            "Com um adaptador HDMI para rede",
            "Com um cabo USB comum",
          ]),
          list("A luz da porta de rede não acende. O que verificar primeiro?", [
            "Se o cabo está bem encaixado",
            "Se o papel da impressora acabou",
            "Se o monitor está limpo",
          ]),
          cards("Quantos endereços MAC de fábrica tem cada placa de rede?", [
            "1",
            "4",
            "10",
          ]),
        ],
      },
      {
        title: "Cabo de par trançado",
        summary: [
          "Tem 8 fios em 4 pares. Cada par é trançado para reduzir a interferência.",
          "UTP não tem blindagem e é o mais comum. STP e FTP têm blindagem contra ruído elétrico.",
          "O comprimento máximo recomendado é de 100 metros.",
        ],
        questions: [
          cards("Quantos fios tem o cabo de par trançado de rede?", [
            "8",
            "4",
            "6",
          ]),
          cards("Quantos pares tem o cabo de par trançado de rede?", [
            "4",
            "8",
            "2",
          ]),
          list("Por que os fios são trançados?", [
            "Para reduzir a interferência",
            "Para o cabo ficar mais curto",
            "Para gastar mais cobre",
          ]),
          cards("Qual é o comprimento máximo recomendado?", [
            "100 metros",
            "10 metros",
            "1 quilômetro",
          ]),
          cards("Qual cabo não tem blindagem?", ["UTP", "STP", "Coaxial"]),
          list("Qual cabo escolher para uma fábrica com muitos motores?", [
            "STP, com blindagem",
            "UTP comum",
            "Cabo de telefone",
          ]),
          cards("Em uma sala de aula comum, qual cabo basta?", [
            "UTP",
            "Coaxial",
            "Cabo de energia",
          ]),
          list("A distância entre os prédios é de 300 metros. O que usar?", [
            "Fibra óptica",
            "Um único cabo UTP",
            "Cabo USB",
          ]),
          list("Por que não passar o cabo de rede junto do fio de energia?", [
            "Causa interferência",
            "Aumenta a conta de luz",
            "Muda a cor do cabo",
          ]),
          cards("De que material são os fios do par trançado?", [
            "Cobre",
            "Vidro",
            "Plástico",
          ]),
        ],
      },
      {
        title: "Categorias de cabos",
        summary: [
          "A categoria (Cat) indica a velocidade que o cabo aguenta. Número maior, desempenho maior.",
          "Cat5e: até 1 Gbps. Cat6: 1 Gbps em 100 m e 10 Gbps em trechos curtos. Cat6a: 10 Gbps em 100 m.",
          "A rede anda na velocidade da parte mais lenta: cabo, placa ou switch.",
        ],
        questions: [
          list("O que a categoria do cabo indica?", [
            "O desempenho que ele suporta",
            "O comprimento total do rolo",
            "O padrão de cores usado",
          ]),
          cards("Qual velocidade o Cat5e suporta em 100 metros?", [
            "1 Gbps",
            "10 Gbps",
            "100 Gbps",
          ]),
          cards("Qual cabo suporta 10 Gbps em 100 metros?", [
            "Cat6a",
            "Cat5e",
            "Cat5",
          ]),
          cards("Qual destes tem melhor desempenho?", [
            "Cat6",
            "Cat5e",
            "Cat3",
          ]),
          list("Onde aparece a categoria do cabo?", [
            "Escrita na capa do cabo",
            "Dentro do conector",
            "Na tela do computador",
          ]),
          cards(
            "Computador e switch de 1 Gbps, cabo Cat5 antigo de 100 Mbps. Qual é a velocidade?",
            ["100 Mbps", "1 Gbps", "1,1 Gbps"],
          ),
          cards("O que é maior: 1 Gbps ou 100 Mbps?", [
            "1 Gbps",
            "100 Mbps",
            "São iguais",
          ]),
          cards("1 Gbps equivale a quantos Mbps?", ["1.000", "100", "10"]),
          cards(
            "Uma instalação nova, com pouca diferença de preço. Qual cabo escolher?",
            ["Cat6", "Cat5", "Cat3"],
          ),
          list(
            "Trocar Cat5e por Cat6 deixa um plano de 300 Mbps mais rápido?",
            [
              "Não, o limite é o plano",
              "Sim, dobra a velocidade",
              "Sim, chega a 10 Gbps",
            ],
          ),
        ],
      },
      {
        title: "Conectores e padrões T568A e T568B",
        summary: [
          "O conector do par trançado é o RJ-45, com 8 contatos.",
          "T568A começa com branco-verde e verde. T568B começa com branco-laranja e laranja.",
          "De um padrão para o outro, trocam de lugar os pares verde e laranja.",
        ],
        questions: [
          cards("Qual conector é usado no par trançado de rede?", [
            "RJ-45",
            "RJ-11",
            "BNC",
          ]),
          cards("Para que serve o conector RJ-11?", [
            "Telefone",
            "Rede de 1 Gbps",
            "Televisão",
          ]),
          cards("Quantos contatos tem o RJ-45?", ["8", "4", "6"]),
          cards("Qual par vem primeiro no T568A?", [
            "Verde",
            "Laranja",
            "Marrom",
          ]),
          cards("Qual par vem primeiro no T568B?", [
            "Laranja",
            "Verde",
            "Azul",
          ]),
          cards("Quais pares trocam de lugar entre os dois padrões?", [
            "Verde e laranja",
            "Azul e marrom",
            "Azul e verde",
          ]),
          cards("Qual par fica nas posições 7 e 8 nos dois padrões?", [
            "Marrom",
            "Azul",
            "Verde",
          ]),
          cards("Qual par fica nas posições 4 e 5 nos dois padrões?", [
            "Azul",
            "Marrom",
            "Laranja",
          ]),
          cards("As duas pontas em T568B formam qual cabo?", [
            "Direto",
            "Cruzado",
            "Coaxial",
          ]),
          list("Uma ponta em T568A e outra em T568B formam qual cabo?", [
            "Cruzado (crossover)",
            "Direto",
            "De fibra",
          ]),
        ],
      },
      {
        title: "Crimpagem passo a passo",
        summary: [
          "Desencapar, separar os fios, ordenar as cores, alinhar e cortar, encaixar no RJ-45, crimpar e testar.",
          "Os fios devem chegar até o fundo do conector.",
          "A capa do cabo também entra no conector, para ficar presa e não soltar.",
        ],
        questions: [
          list("O que é crimpar?", [
            "Prender o conector no cabo",
            "Medir a velocidade da rede",
            "Pintar os fios",
          ]),
          list("Qual ferramenta prende o RJ-45?", [
            "Alicate de crimpar",
            "Chave Phillips",
            "Ferro de solda",
          ]),
          list("Qual é o primeiro passo?", [
            "Desencapar a ponta do cabo",
            "Encaixar os fios no conector",
            "Conferir no testador",
          ]),
          list("O que fazer depois de separar os fios?", [
            "Colocar na ordem do padrão",
            "Encaixar em qualquer ordem",
            "Ligar no computador",
          ]),
          list("Por que cortar as pontas alinhadas?", [
            "Para todos tocarem os contatos",
            "Para o cabo ficar mais leve",
            "Para economizar conector",
          ]),
          list("O que conferir antes de apertar o alicate?", [
            "A ordem das cores e o encaixe",
            "A velocidade do plano contratado",
            "O endereço IP do computador",
          ]),
          list("Por que a capa deve entrar no conector?", [
            "Para o cabo não soltar",
            "Para aumentar a velocidade",
            "Para mudar a cor",
          ]),
          list("Um fio não chegou ao fundo do conector. O que acontece?", [
            "Falha de contato",
            "Sinal mais forte",
            "Nada, funciona igual",
          ]),
          list("Crimpou errado. O que fazer com o conector?", [
            "Cortar e usar um novo",
            "Abrir e usar de novo",
            "Colar com fita",
          ]),
          list("Qual é o último passo?", [
            "Testar o cabo",
            "Desencapar o cabo",
            "Escolher o padrão",
          ]),
        ],
      },
      {
        title: "Teste e defeitos em cabos",
        summary: [
          "O testador acende de 1 a 8 nas duas pontas. No cabo direto, a ordem é igual dos dois lados.",
          "Luz que não acende é fio sem contato. Luz fora de ordem é fio trocado.",
          "Cabo direto liga aparelhos diferentes; o cruzado ligava iguais. Hoje quase todo aparelho se ajusta sozinho.",
        ],
        questions: [
          list("Para que serve o testador de cabos?", [
            "Conferir os 8 fios",
            "Medir o comprimento da sala",
            "Dar energia ao computador",
          ]),
          list("No teste, a luz 3 não acendeu. O que houve?", [
            "O fio 3 está sem contato",
            "O cabo está perfeito",
            "O switch está cheio",
          ]),
          list(
            "De um lado acende 1 e do outro acende 3. O cabo deveria ser direto. O que houve?",
            ["Fios na ordem errada", "Cabo curto demais", "Falta de internet"],
          ),
          list(
            "As luzes acendem de 1 a 8, iguais nos dois lados. O que concluir?",
            [
              "O cabo direto está bom",
              "O cabo está cruzado",
              "O cabo está partido",
            ],
          ),
          cards("Qual cabo liga computador e switch?", [
            "Direto",
            "Cruzado",
            "Coaxial",
          ]),
          cards(
            "Qual cabo era usado para ligar dois computadores sem switch?",
            ["Cruzado", "Direto", "De telefone"],
          ),
          list("O que faz o recurso Auto MDI-X?", [
            "Ajusta a ligação sozinho",
            "Aumenta o tamanho do cabo",
            "Bloqueia sites",
          ]),
          list(
            "A conexão cai quando alguém mexe no cabo. Qual é a causa provável?",
            ["Conector mal crimpado", "Senha errada", "Navegador antigo"],
          ),
          list("Dobrar demais o cabo pode causar o quê?", [
            "Dano aos fios",
            "Mais velocidade",
            "Troca de endereço",
          ]),
          list(
            "O computador está sem rede. Como saber rápido se o defeito é o cabo?",
            [
              "Trocar por um cabo que funciona",
              "Trocar o IP do computador",
              "Reinstalar o navegador",
            ],
          ),
        ],
      },
    ],
  },
  {
    title: "Unidade 3 · Fibra, sem fio e tipos de rede",
    description: "Aulas 11 a 13",
    goal: "Comparar fibra óptica e conexões sem fio e classificar as redes pelo tamanho e pelo uso.",
    lessons: [
      {
        title: "Fibra óptica",
        summary: [
          "A fibra transmite dados por luz, dentro de um fio de vidro muito fino.",
          "Alcança longas distâncias e não sofre interferência elétrica.",
          "Monomodo: núcleo fino, longas distâncias. Multimodo: núcleo maior, distâncias curtas.",
        ],
        questions: [
          cards("O que passa dentro da fibra óptica?", [
            "Luz",
            "Eletricidade",
            "Som",
          ]),
          cards("De que é feito o núcleo da fibra?", [
            "Vidro",
            "Cobre",
            "Ferro",
          ]),
          list("Por que a fibra não sofre interferência elétrica?", [
            "Ela transmite luz",
            "Ela é muito pesada",
            "Ela fica sempre no chão",
          ]),
          cards("Qual fibra é indicada para longas distâncias?", [
            "Monomodo",
            "Multimodo",
            "Coaxial",
          ]),
          list("Qual fibra tem o núcleo maior?", [
            "Multimodo",
            "Monomodo",
            "As duas são iguais",
          ]),
          cards("Qual fibra as operadoras usam entre cidades?", [
            "Monomodo",
            "Multimodo",
            "UTP",
          ]),
          cards(
            "Ligar aparelhos na mesma sala de servidores. Qual fibra é comum?",
            ["Multimodo", "Submarina", "Par trançado"],
          ),
          list("Como boa parte dos dados cruza os oceanos?", [
            "Por cabos submarinos de fibra",
            "Por antenas de Wi-Fi em navios",
            "Por cabos coaxiais de TV",
          ]),
          list("Qual é uma desvantagem da fibra?", [
            "O reparo exige equipamento próprio",
            "Alcança só 10 metros",
            "Pega interferência de motores",
          ]),
          list("Por que não olhar para a ponta de uma fibra ligada?", [
            "O laser pode ferir os olhos",
            "A luz apaga a memória",
            "A fibra solta fumaça",
          ]),
        ],
      },
      {
        title: "Conectores de fibra",
        summary: [
          "SC: quadrado, de encaixar. LC: parecido, porém menor. ST: redondo, de girar.",
          "Polimento: UPC (em geral azul) e APC (em geral verde, com a ponta em ângulo).",
          "Fusão é a emenda que solda duas fibras com calor.",
        ],
        questions: [
          cards("Qual conector de fibra é quadrado e de encaixar?", [
            "SC",
            "ST",
            "RJ-45",
          ]),
          cards("Qual conector de fibra é menor e economiza espaço?", [
            "LC",
            "SC",
            "BNC",
          ]),
          cards("Qual conector de fibra é redondo e de girar?", [
            "ST",
            "LC",
            "RJ-11",
          ]),
          cards("Qual destes não é conector de fibra?", ["RJ-45", "SC", "LC"]),
          cards("Qual é a cor comum do conector APC?", [
            "Verde",
            "Azul",
            "Vermelho",
          ]),
          cards("Qual é a cor comum do conector UPC?", [
            "Azul",
            "Verde",
            "Amarelo",
          ]),
          list("O que muda na ponta do APC?", [
            "Ela é cortada em ângulo",
            "Ela é feita de cobre",
            "Ela tem 8 contatos",
          ]),
          list("Pode encaixar um APC em um UPC?", [
            "Não, causa perda de sinal",
            "Sim, fica mais rápido",
            "Sim, são iguais",
          ]),
          list("O que é a fusão de fibra?", [
            "Emenda feita com calor",
            "Mistura de fibra e cobre",
            "Troca de operadora",
          ]),
          list("Qual sujeira atrapalha a fibra?", [
            "Poeira na ponta do conector",
            "Poeira na capa do cabo",
            "Marca de caneta na parede",
          ]),
        ],
      },
      {
        title: "Wi-Fi, Bluetooth e infravermelho",
        summary: [
          "Wi-Fi liga aparelhos à rede local, em geral por dezenas de metros.",
          "Bluetooth liga acessórios próximos, com pouco gasto de energia.",
          "Infravermelho usa luz invisível: exige apontar e não atravessa parede.",
        ],
        questions: [
          cards("Qual tecnologia liga o notebook à rede da escola sem cabo?", [
            "Wi-Fi",
            "Infravermelho",
            "NFC",
          ]),
          cards("Qual tecnologia liga o fone sem fio ao celular?", [
            "Bluetooth",
            "Wi-Fi",
            "RFID",
          ]),
          cards("Qual tecnologia usa o controle remoto comum da TV?", [
            "Infravermelho",
            "Bluetooth",
            "Fibra óptica",
          ]),
          list("Por que o controle da TV não funciona através da parede?", [
            "A luz não atravessa a parede",
            "O alcance é de um centímetro",
            "A TV só aceita um controle",
          ]),
          cards("O que o Wi-Fi usa para transmitir?", [
            "Ondas de rádio",
            "Luz visível",
            "Ondas sonoras",
          ]),
          list("O que é parear no Bluetooth?", [
            "Autorizar a ligação entre dois aparelhos",
            "Aumentar o alcance dos dois aparelhos",
            "Ligar os dois aparelhos por cabo",
          ]),
          list("Qual costuma alcançar mais longe?", [
            "Wi-Fi",
            "Bluetooth do fone",
            "NFC",
          ]),
          cards("O que pode atrapalhar o Wi-Fi?", [
            "Paredes grossas",
            "Papel na mesa",
            "A cor do celular",
          ]),
          list("Qual é uma vantagem do sem fio?", [
            "Mobilidade",
            "Nunca ter interferência",
            "Dispensar senha",
          ]),
          cards(
            "Um jogo on-line trava no Wi-Fi. O que tende a ser mais estável?",
            ["Cabo de rede", "Bluetooth", "Infravermelho"],
          ),
        ],
      },
      {
        title: "NFC e RFID",
        summary: [
          "RFID identifica objetos por rádio, com uma etiqueta (tag) e um leitor.",
          "A etiqueta passiva não tem bateria: usa a energia do leitor.",
          "NFC é um tipo de RFID para poucos centímetros, usado em pagamentos por aproximação.",
        ],
        questions: [
          cards("Qual tecnologia o celular usa para pagar por aproximação?", [
            "NFC",
            "Wi-Fi",
            "Infravermelho",
          ]),
          list("Qual é o alcance do NFC?", [
            "Poucos centímetros",
            "Dez metros",
            "Um quilômetro",
          ]),
          list("O que é uma tag RFID?", [
            "Uma etiqueta que o leitor identifica",
            "Um leitor que lê o código de barras",
            "Um cabo com nome escrito",
          ]),
          cards("O que a etiqueta passiva não tem?", [
            "Bateria",
            "Antena",
            "Código",
          ]),
          list("Qual é um uso de RFID?", [
            "Etiqueta antifurto em loja",
            "Fone de ouvido sem fio",
            "Internet no notebook",
          ]),
          cards(
            "A cancela do pedágio abre sozinha com uma tag no vidro. Qual tecnologia é essa?",
            ["RFID", "Infravermelho", "Bluetooth"],
          ),
          list("Por que o alcance curto do NFC ajuda na segurança?", [
            "Dificulta a leitura de longe",
            "Deixa a compra mais barata",
            "Dispensa o banco",
          ]),
          list("O cartão de ônibus que se aproxima do leitor usa o quê?", [
            "Rádio de curta distância",
            "Fibra óptica",
            "Cabo coaxial",
          ]),
          list("O NFC serve para baixar um filme grande?", [
            "Não, ele é lento e de perto",
            "Sim, é o mais rápido",
            "Sim, se tiver internet",
          ]),
          list("Ordene do menor para o maior alcance.", [
            "NFC, Bluetooth, Wi-Fi",
            "Wi-Fi, Bluetooth, NFC",
            "Bluetooth, NFC, Wi-Fi",
          ]),
        ],
      },
      {
        title: "PAN, LAN, MAN e WAN",
        summary: [
          "PAN: ao redor de uma pessoa. LAN: casa, sala ou prédio.",
          "MAN: uma cidade. WAN: estados, países ou o mundo.",
          "A letra N é de network, que significa rede.",
        ],
        questions: [
          cards("Relógio, fone e celular de uma pessoa formam qual rede?", [
            "PAN",
            "LAN",
            "WAN",
          ]),
          cards("Os computadores do laboratório formam qual rede?", [
            "LAN",
            "MAN",
            "WAN",
          ]),
          cards("Uma rede que liga prédios da prefeitura pela cidade é qual?", [
            "MAN",
            "PAN",
            "LAN",
          ]),
          cards("Uma rede que liga filiais em vários estados é qual?", [
            "WAN",
            "LAN",
            "PAN",
          ]),
          cards("A internet é um exemplo de qual rede?", ["WAN", "LAN", "PAN"]),
          cards("O que significa o N das siglas?", [
            "Rede (network)",
            "Norte",
            "Número",
          ]),
          cards("O que significa o L de LAN?", ["Local", "Longa", "Lenta"]),
          list("Ordene da menor para a maior.", [
            "PAN, LAN, MAN, WAN",
            "LAN, PAN, WAN, MAN",
            "WAN, MAN, LAN, PAN",
          ]),
          list("O que é usado para classificar essas redes?", [
            "A área que elas cobrem",
            "A marca dos aparelhos",
            "O preço do cabo",
          ]),
          cards("A rede da sua casa é qual?", ["LAN", "MAN", "WAN"]),
        ],
      },
      {
        title: "SAN, CAN, WLAN e WWAN",
        summary: [
          "WLAN é uma LAN sem fio. WWAN é uma WAN sem fio, como a rede 4G e 5G.",
          "CAN liga prédios de um campus, como uma universidade.",
          "SAN é uma rede só para armazenamento, entre servidores e discos.",
        ],
        questions: [
          list("O que é uma WLAN?", [
            "Uma rede local sem fio",
            "Uma rede mundial com fio",
            "Uma rede só de discos",
          ]),
          list("O que é uma WWAN?", [
            "Uma rede ampla sem fio",
            "Uma rede de uma sala",
            "Uma rede só de impressoras",
          ]),
          cards("A internet 4G e 5G do celular é um exemplo de qual?", [
            "WWAN",
            "PAN",
            "SAN",
          ]),
          cards("O Wi-Fi da escola é um exemplo de qual?", [
            "WLAN",
            "WWAN",
            "SAN",
          ]),
          cards("Uma universidade liga seus blocos em uma rede só. Qual é?", [
            "CAN",
            "PAN",
            "SAN",
          ]),
          cards("Qual rede liga servidores a discos de armazenamento?", [
            "SAN",
            "WLAN",
            "CAN",
          ]),
          list("O que o W no começo de WLAN indica?", [
            "Sem fio (wireless)",
            "Mundial",
            "Windows",
          ]),
          list("O que o S de SAN indica?", [
            "Armazenamento (storage)",
            "Sem fio",
            "Segurança",
          ]),
          list("Quem mais precisa de uma SAN?", [
            "Um grande centro de dados",
            "Uma casa com dois celulares",
            "Uma pessoa com fone",
          ]),
          list(
            "Você sai do Wi-Fi de casa e usa os dados móveis. Qual foi a troca?",
            ["De WLAN para WWAN", "De WWAN para SAN", "De PAN para CAN"],
          ),
        ],
      },
    ],
  },
  {
    title: "Unidade 4 · Topologias e modelos de referência",
    description: "Aulas 13 a 15",
    goal: "Reconhecer os desenhos de rede, comparar vantagens e entender por que a rede é dividida em camadas.",
    lessons: [
      {
        title: "Barramento e anel",
        summary: [
          "Topologia é o desenho da rede: como os aparelhos se ligam.",
          "Barramento: todos em um único cabo principal. Se ele rompe, a rede para.",
          "Anel: cada um liga ao próximo, em círculo. Uma falha pode parar o anel simples.",
        ],
        questions: [
          list("O que é topologia de rede?", [
            "O desenho das ligações",
            "O tipo de internet contratada",
            "A lista de senhas",
          ]),
          cards(
            "Todos os aparelhos ligados a um único cabo principal. Qual topologia?",
            ["Barramento", "Estrela", "Malha"],
          ),
          cards(
            "Cada aparelho ligado ao próximo, em círculo. Qual topologia?",
            ["Anel", "Árvore", "Barramento"],
          ),
          list("O cabo principal do barramento se rompe. O que acontece?", [
            "A rede para",
            "Só um aparelho para",
            "Nada muda",
          ]),
          list("Por que o barramento tem muitas colisões?", [
            "Todos dividem o mesmo cabo",
            "O cabo é colorido",
            "Há um cabo por aparelho",
          ]),
          cards("O que ficava nas pontas do cabo em barramento?", [
            "Terminadores",
            "Roteadores",
            "Impressoras",
          ]),
          list("Como os dados circulam no anel?", [
            "De um aparelho para o próximo",
            "Todos direto ao centro",
            "Só por ondas de rádio",
          ]),
          list("Uma falha no anel simples pode causar o quê?", [
            "A parada da rede",
            "O aumento da velocidade",
            "A troca de senha",
          ]),
          list("Qual era uma vantagem do barramento?", [
            "Usar pouco cabo",
            "Nunca falhar",
            "Ser fácil de consertar",
          ]),
          list("O barramento é comum em redes novas de escritório?", [
            "Não, caiu em desuso",
            "Sim, é o mais usado",
            "Sim, por ser sem fio",
          ]),
        ],
      },
      {
        title: "Estrela e árvore",
        summary: [
          "Estrela: todos ligados a um aparelho central, em geral um switch. É a mais usada.",
          "Se um cabo falha, só aquele aparelho sai. Se o centro falha, todos param.",
          "Árvore: várias estrelas ligadas em níveis, como em um prédio com um switch por andar.",
        ],
        questions: [
          cards(
            "Todos os aparelhos ligados a um switch central. Qual topologia?",
            ["Estrela", "Anel", "Barramento"],
          ),
          list(
            "Na estrela, o cabo de um computador se rompe. O que acontece?",
            ["Só ele perde a rede", "Todos perdem a rede", "O switch queima"],
          ),
          list("Na estrela, o switch central para. O que acontece?", [
            "Todos perdem a rede",
            "Só um perde a rede",
            "A rede vira um anel",
          ]),
          cards("Qual topologia é a mais usada em redes locais?", [
            "Estrela",
            "Anel",
            "Barramento",
          ]),
          cards(
            "O laboratório da escola tem um switch e 20 computadores. Qual topologia?",
            ["Estrela", "Malha", "Anel"],
          ),
          cards("Várias estrelas ligadas em níveis. Qual topologia?", [
            "Árvore",
            "Barramento",
            "Anel",
          ]),
          cards(
            "Um prédio tem um switch por andar, todos ligados ao principal. Qual topologia?",
            ["Árvore", "Anel", "Barramento"],
          ),
          list("Qual é uma vantagem da estrela?", [
            "Achar o defeito é fácil",
            "Não precisa de aparelho central",
            "Usa um cabo só",
          ]),
          list("Qual é uma desvantagem da estrela?", [
            "Depende do aparelho central",
            "Só aceita 2 computadores",
            "Não aceita cabo",
          ]),
          list("Na árvore, o switch do 2º andar falha. Quem perde a rede?", [
            "Quem depende desse switch",
            "O prédio inteiro, sempre",
            "Ninguém",
          ]),
        ],
      },
      {
        title: "Malha e híbrida",
        summary: [
          "Malha: os aparelhos têm vários caminhos entre si. Se um falha, os dados usam outro.",
          "Na malha completa, cada um liga a todos. Ligações = n x (n - 1) / 2.",
          "Híbrida: mistura duas ou mais topologias. É o que acontece na maioria das redes grandes.",
        ],
        questions: [
          cards("Qual topologia tem vários caminhos entre os aparelhos?", [
            "Malha",
            "Barramento",
            "Estrela",
          ]),
          list("Qual é a maior vantagem da malha?", [
            "Continua se um caminho falhar",
            "Usa menos cabo que as outras",
            "É a mais simples de montar",
          ]),
          list("Qual é a maior desvantagem da malha com fio?", [
            "Custo alto de ligações",
            "Só tem um caminho",
            "Não aceita roteador",
          ]),
          cards("Quantas ligações há em uma malha completa com 4 aparelhos?", [
            "6",
            "4",
            "12",
          ]),
          cards("Quantas ligações há em uma malha completa com 5 aparelhos?", [
            "10",
            "5",
            "20",
          ]),
          cards("Quantas ligações há em uma malha completa com 3 aparelhos?", [
            "3",
            "6",
            "9",
          ]),
          list("O que é uma topologia híbrida?", [
            "A mistura de topologias",
            "Uma rede sem fio e sem energia",
            "Uma rede com um aparelho só",
          ]),
          cards("Um setor em estrela ligado a outro em anel. Qual topologia?", [
            "Híbrida",
            "Barramento",
            "Malha completa",
          ]),
          cards("A internet se parece mais com qual topologia?", [
            "Malha",
            "Barramento",
            "Anel simples",
          ]),
          list("Um hospital não pode ficar sem rede. O que ajuda?", [
            "Ter mais de um caminho",
            "Ter um cabo só",
            "Desligar o switch à noite",
          ]),
        ],
      },
      {
        title: "Por que usar camadas",
        summary: [
          "Um modelo de referência divide a comunicação em camadas. Cada uma cuida de uma parte.",
          "Assim, fabricantes diferentes criam produtos que funcionam juntos.",
          "O modelo OSI tem 7 camadas e foi criado pela ISO. O TCP/IP é o usado na internet.",
        ],
        questions: [
          list("O que é um modelo de referência?", [
            "Um guia para organizar a comunicação",
            "Um modelo de roteador famoso",
            "Uma foto da rede",
          ]),
          cards("Quantas camadas tem o modelo OSI?", ["7", "4", "5"]),
          cards("Qual organização criou o modelo OSI?", [
            "ISO",
            "Google",
            "Microsoft",
          ]),
          cards("Qual modelo é usado na internet na prática?", [
            "TCP/IP",
            "OSI",
            "HTML",
          ]),
          list("Por que dividir em camadas?", [
            "Cada parte cuida de uma tarefa",
            "A rede fica mais pesada",
            "Para usar mais cabos",
          ]),
          list("Trocar o cabo por Wi-Fi obriga a trocar o navegador?", [
            "Não, são camadas diferentes",
            "Sim, o navegador é da camada física",
            "Sim, cada meio tem seu navegador",
          ]),
          list("Por que aparelhos de marcas diferentes conversam?", [
            "Seguem os mesmos padrões",
            "São feitos na mesma fábrica",
            "Têm a mesma cor",
          ]),
          list(
            "Enviar uma encomenda passa por balcão, caminhão e carteiro. Isso lembra o quê?",
            ["O trabalho em camadas", "Uma rede em anel", "Um cabo cruzado"],
          ),
          list("Quem usa mais o modelo OSI hoje?", [
            "Quem estuda e resolve problemas de rede",
            "Quem cria páginas com fotos e vídeos",
            "Quem vende planos de internet",
          ]),
          list("Como as camadas ajudam a achar defeitos?", [
            "Dá para testar uma por vez",
            "Elas consertam sozinhas",
            "Elas avisam por e-mail",
          ]),
        ],
      },
      {
        title: "As 7 camadas em ordem",
        summary: [
          "De cima para baixo: 7 aplicação, 6 apresentação, 5 sessão, 4 transporte, 3 rede, 2 enlace, 1 física.",
          "As de cima ficam perto do usuário. As de baixo ficam perto do cabo.",
          "Quem envia desce da 7 até a 1. Quem recebe sobe da 1 até a 7.",
        ],
        questions: [
          cards("Qual é a camada 1?", ["Física", "Aplicação", "Rede"]),
          cards("Qual é a camada 2?", ["Enlace", "Transporte", "Sessão"]),
          cards("Qual é a camada 3?", ["Rede", "Física", "Apresentação"]),
          cards("Qual é a camada 4?", ["Transporte", "Enlace", "Aplicação"]),
          cards("Qual é a camada 5?", ["Sessão", "Rede", "Física"]),
          cards("Qual é a camada 6?", ["Apresentação", "Enlace", "Transporte"]),
          cards("Qual é a camada 7?", ["Aplicação", "Física", "Sessão"]),
          cards("Qual camada fica mais perto do usuário?", [
            "Aplicação",
            "Física",
            "Enlace",
          ]),
          cards("Quem envia os dados percorre as camadas como?", [
            "Da 7 para a 1",
            "Da 1 para a 7",
            "Só a camada 4",
          ]),
          cards("Quem recebe os dados percorre as camadas como?", [
            "Da 1 para a 7",
            "Da 7 para a 1",
            "Só a camada 7",
          ]),
        ],
      },
    ],
  },
  {
    title: "Unidade 5 · As camadas do modelo OSI",
    description: "Aulas 16 a 22",
    goal: "Saber o que cada camada faz e em qual delas está um problema.",
    lessons: [
      {
        title: "Camada de aplicação",
        summary: [
          "É a camada 7, a mais perto do usuário. Oferece os serviços de rede para os programas.",
          "Exemplos: HTTP (páginas), SMTP (e-mail), FTP (arquivos) e DNS (nomes).",
          "O navegador é um programa que usa essa camada. Ele não é a camada.",
        ],
        questions: [
          list("O que a camada de aplicação faz?", [
            "Oferece serviços de rede aos programas",
            "Transforma os bits em sinais elétricos",
            "Escolhe o melhor caminho até o destino",
          ]),
          cards("Qual protocolo é da camada de aplicação?", [
            "HTTP",
            "IP",
            "TCP",
          ]),
          cards("Qual destes não é da camada de aplicação?", [
            "IP",
            "DNS",
            "SMTP",
          ]),
          cards("Abrir uma página usa qual protocolo?", [
            "HTTPS",
            "FTP",
            "SMTP",
          ]),
          cards("Enviar um e-mail usa qual protocolo?", [
            "SMTP",
            "DNS",
            "HTTP",
          ]),
          list("O navegador é a camada de aplicação?", [
            "Não, ele usa os serviços dela",
            "Sim, é a própria camada",
            "Sim, com o teclado",
          ]),
          list("Qual programa usa a camada de aplicação?", [
            "WhatsApp",
            "Bloco de Notas sem internet",
            "Calculadora",
          ]),
          cards("Qual é o número da camada de aplicação?", ["7", "1", "4"]),
          list("O que o usuário percebe primeiro na rede?", [
            "A camada de aplicação",
            "A camada física",
            "A camada de enlace",
          ]),
          cards(
            "A rede funciona, mas só um site dá erro 404. Em qual camada procurar?",
            ["Aplicação", "Física", "Enlace"],
          ),
        ],
      },
      {
        title: "Camada de apresentação",
        summary: [
          "É a camada 6. Cuida do formato dos dados: tradução, compressão e criptografia.",
          "Garante que o texto ou a imagem de um lado seja entendido do outro.",
          "Exemplos ligados a ela: codificação de texto (UTF-8), JPEG e criptografia TLS.",
        ],
        questions: [
          list("O que a camada de apresentação faz?", [
            "Cuida do formato dos dados",
            "Apresenta slides na tela",
            "Escolhe o melhor caminho",
          ]),
          list("Quais são três tarefas dessa camada?", [
            "Traduzir, comprimir e criptografar",
            "Ligar, desligar e reiniciar",
            "Crimpar, testar e medir",
          ]),
          list("O que é criptografar?", [
            "Embaralhar para só o destino ler",
            "Diminuir o tamanho para enviar",
            "Dividir em pedaços numerados",
          ]),
          list("O que é comprimir?", [
            "Diminuir o tamanho dos dados",
            "Embaralhar os dados com senha",
            "Copiar os dados para outro lugar",
          ]),
          list('O texto chegou com "Ã§" no lugar de "ç". O que falhou?', [
            "A codificação do texto",
            "O cabo de rede",
            "O endereço IP",
          ]),
          cards("Qual destes é um formato de imagem?", [
            "JPEG",
            "UTF-8",
            "TCP",
          ]),
          list("Para que serve o UTF-8?", [
            "Representar letras e símbolos",
            "Criptografar as mensagens",
            "Comprimir fotos e vídeos",
          ]),
          cards("Qual é o número da camada de apresentação?", ["6", "3", "1"]),
          list("O cadeado do navegador indica o quê?", [
            "Dados criptografados",
            "Site sem erros de texto",
            "Internet mais rápida",
          ]),
          list("Por que comprimir um vídeo antes de enviar?", [
            "Ele chega mais rápido",
            "Ele fica mais longo",
            "Ele ganha cores",
          ]),
        ],
      },
      {
        title: "Camada de sessão",
        summary: [
          "É a camada 5. Abre, mantém e encerra a conversa entre dois programas.",
          "Pode marcar pontos de controle para retomar de onde parou.",
          "Lembra uma ligação: discar, conversar e desligar.",
        ],
        questions: [
          list("O que a camada de sessão faz?", [
            "Controla o início e o fim da conversa",
            "Entrega os dados entre MACs vizinhos",
            "Escolhe a rota entre os roteadores",
          ]),
          list("Quais são as três fases de uma sessão?", [
            "Abrir, manter e encerrar",
            "Ligar, imprimir e salvar",
            "Cortar, crimpar e testar",
          ]),
          list("Para que servem os pontos de controle?", [
            "Retomar de onde parou",
            "Contar os usuários",
            "Bloquear vírus",
          ]),
          list("Qual situação lembra uma sessão?", [
            "Uma ligação telefônica",
            "Uma placa na rua",
            "Um livro fechado",
          ]),
          list(
            "O download caiu em 80% e continuou de 80%. Qual ideia aparece aqui?",
            ["Ponto de controle", "Broadcast", "Cabo cruzado"],
          ),
          cards("Qual é o número da camada de sessão?", ["5", "2", "7"]),
          cards("Qual camada fica logo acima da sessão?", [
            "Apresentação",
            "Transporte",
            "Física",
          ]),
          cards("Qual camada fica logo abaixo da sessão?", [
            "Transporte",
            "Aplicação",
            "Apresentação",
          ]),
          list("Uma videochamada precisa manter o quê entre os dois lados?", [
            "A sessão aberta",
            "O mesmo modelo de celular",
            "A mesma foto",
          ]),
          list("O que acontece ao encerrar a sessão?", [
            "A conversa termina de forma organizada",
            "O endereço IP é apagado do computador",
            "Os dados são enviados todos de novo",
          ]),
        ],
      },
      {
        title: "Camada de transporte",
        summary: [
          "É a camada 4. Divide os dados em segmentos e entrega ao programa certo.",
          "Usa números de porta para saber qual programa recebe.",
          "TCP confere a entrega. UDP envia sem conferir, mas é mais rápido.",
        ],
        questions: [
          list("O que a camada de transporte faz?", [
            "Entrega os dados ao programa certo",
            "Move os computadores de sala",
            "Define o endereço MAC",
          ]),
          list("O que identifica cada programa na camada de transporte?", [
            "O número da porta",
            "O nome do aluno",
            "A cor do cabo",
          ]),
          cards("Quais são os dois principais protocolos dessa camada?", [
            "TCP e UDP",
            "HTTP e FTP",
            "IP e ARP",
          ]),
          cards("Qual protocolo confere se tudo chegou?", ["TCP", "UDP", "IP"]),
          cards("Qual protocolo envia sem conferir?", ["UDP", "TCP", "HTTP"]),
          cards("Como se chama o pedaço de dados do TCP?", [
            "Segmento",
            "Quadro",
            "Bit",
          ]),
          cards("Qual é o número da camada de transporte?", ["4", "2", "6"]),
          list(
            "Navegador e WhatsApp abertos juntos. Como os dados não se misturam?",
            [
              "Cada um usa sua porta",
              "Cada um usa um cabo",
              "Um espera o outro fechar",
            ],
          ),
          list("Um pedaço do arquivo se perdeu no TCP. O que acontece?", [
            "O pedaço é enviado de novo",
            "O arquivo fica incompleto",
            "O computador reinicia",
          ]),
          list("O que é uma porta nessa camada?", [
            "Um número que identifica o serviço",
            "Um buraco no gabinete",
            "A entrada da sala",
          ]),
        ],
      },
      {
        title: "Camada de rede",
        summary: [
          "É a camada 3. Usa o endereço IP e escolhe o caminho até o destino (roteamento).",
          "O roteador trabalha nessa camada.",
          "O pedaço de dados dela se chama pacote.",
        ],
        questions: [
          list("O que a camada de rede faz?", [
            "Escolhe o caminho até o destino",
            "Mostra a página ao usuário",
            "Prende o conector",
          ]),
          cards("Qual endereço é usado na camada de rede?", [
            "IP",
            "MAC",
            "E-mail",
          ]),
          cards("Qual equipamento trabalha na camada de rede?", [
            "Roteador",
            "Hub",
            "Repetidor",
          ]),
          cards("Como se chama o pedaço de dados da camada 3?", [
            "Pacote",
            "Quadro",
            "Bit",
          ]),
          list("O que é roteamento?", [
            "Escolher o caminho dos pacotes",
            "Trocar a senha do Wi-Fi",
            "Cortar o cabo",
          ]),
          cards("Qual é o número da camada de rede?", ["3", "1", "5"]),
          list("Dois computadores com o mesmo IP na rede. O que ocorre?", [
            "Conflito de endereço",
            "Dobro de velocidade",
            "Nada",
          ]),
          list("Um caminho da internet caiu. O que os roteadores fazem?", [
            "Procuram outro caminho",
            "Desligam a internet",
            "Apagam o site",
          ]),
          cards("Qual protocolo é da camada de rede?", ["IP", "HTTP", "TCP"]),
          cards(
            "Um pacote passa por 5 roteadores. Como se chama cada passagem?",
            ["Salto (hop)", "Porta", "Sessão"],
          ),
        ],
      },
      {
        title: "Camada de enlace",
        summary: [
          "É a camada 2. Entrega os dados entre aparelhos da mesma rede, usando o endereço MAC.",
          "Organiza os bits em quadros e detecta erros.",
          "O switch comum e a ponte trabalham nessa camada.",
        ],
        questions: [
          list("O que a camada de enlace faz?", [
            "Entrega dentro da mesma rede",
            "Escolhe a rota pelo mundo",
            "Abre o navegador",
          ]),
          cards("Qual endereço é usado na camada de enlace?", [
            "MAC",
            "IP",
            "Site",
          ]),
          cards("Qual equipamento trabalha na camada de enlace?", [
            "Switch",
            "Hub",
            "Roteador",
          ]),
          cards("Como se chama o pedaço de dados da camada 2?", [
            "Quadro (frame)",
            "Pacote",
            "Segmento",
          ]),
          cards("Qual é o número da camada de enlace?", ["2", "4", "7"]),
          list("O que ela consegue perceber em um quadro?", [
            "Se houve erro no caminho",
            "Se a foto está bonita",
            "Se o texto tem acento",
          ]),
          cards("Qual destes também trabalha na camada 2?", [
            "Ponte (bridge)",
            "Repetidor",
            "Navegador",
          ]),
          cards("Qual tecnologia é da camada de enlace?", [
            "Ethernet",
            "HTTP",
            "DNS",
          ]),
          list("O quadro chegou com erro. O que o switch faz com ele?", [
            "Descarta",
            "Corrige o texto",
            "Manda para a impressora",
          ]),
          list("O que a camada 2 entrega para a camada 1?", [
            "Bits para transmitir",
            "Páginas prontas",
            "Senhas",
          ]),
        ],
      },
      {
        title: "Camada física",
        summary: [
          "É a camada 1. Transforma os bits em sinal: elétrico, de luz ou de rádio.",
          "Define cabos, conectores, tensões e frequências.",
          "Hub e repetidor trabalham nela. Boa parte dos defeitos começa aqui.",
        ],
        questions: [
          list("O que a camada física faz?", [
            "Transmite os bits como sinal",
            "Traduz os nomes dos sites",
            "Confere a senha",
          ]),
          list("Quais tipos de sinal ela usa?", [
            "Elétrico, luz e rádio",
            "Só elétrico",
            "Papel e tinta",
          ]),
          cards("Qual destes é da camada física?", [
            "Conector RJ-45",
            "Endereço IP",
            "Navegador",
          ]),
          cards("Qual equipamento trabalha na camada física?", [
            "Hub",
            "Roteador",
            "Switch",
          ]),
          cards("Qual é a unidade de dados da camada física?", [
            "Bit",
            "Pacote",
            "Segmento",
          ]),
          cards("Na fibra, o bit vira qual sinal?", ["Luz", "Som", "Calor"]),
          cards("Qual é o número da camada física?", ["1", "3", "7"]),
          cards(
            "O cabo está desligado da parede. Em qual camada é o problema?",
            ["Física", "Apresentação", "Aplicação"],
          ),
          list("Sem rede no computador. Por qual camada começar o teste?", [
            "Física, olhando os cabos",
            "Aplicação, trocando o site",
            "Sessão, mudando a senha",
          ]),
          cards("Qual destes não é da camada física?", [
            "A página do site",
            "O cabo",
            "A antena",
          ]),
        ],
      },
      {
        title: "Encapsulamento e revisão",
        summary: [
          "Ao descer, cada camada coloca seu cabeçalho nos dados. Isso é o encapsulamento.",
          "Ao subir, cada camada retira o seu cabeçalho.",
          "Ordem dos nomes: dados, segmento (4), pacote (3), quadro (2), bits (1).",
        ],
        questions: [
          list("O que é encapsular?", [
            "Acrescentar o cabeçalho da camada",
            "Retirar o cabeçalho da camada",
            "Trocar o endereço de origem",
          ]),
          list("Qual comparação explica o encapsulamento?", [
            "Colocar a carta em envelopes",
            "Rasgar uma carta",
            "Ler a carta em voz alta",
          ]),
          list("Qual é a ordem ao enviar?", [
            "Segmento, pacote, quadro, bits",
            "Bits, quadro, pacote, segmento",
            "Pacote, bits, segmento, quadro",
          ]),
          cards("O que quem recebe faz com os cabeçalhos?", [
            "Retira um a um",
            "Soma todos",
            "Imprime",
          ]),
          cards("Em qual camada entram os endereços IP?", [
            "Rede",
            "Transporte",
            "Física",
          ]),
          cards("Em qual camada entram os endereços MAC?", [
            "Enlace",
            "Rede",
            "Aplicação",
          ]),
          cards("Em qual camada entram os números de porta?", [
            "Transporte",
            "Enlace",
            "Física",
          ]),
          cards("Hub, switch e roteador ficam em quais camadas?", [
            "1, 2 e 3",
            "3, 2 e 1",
            "7, 6 e 5",
          ]),
          cards("O IP responde, mas o site não abre. Qual camada investigar?", [
            "Aplicação",
            "Física",
            "Enlace",
          ]),
          list("O que vem dentro do pacote IP em uma página web?", [
            "Um segmento TCP",
            "Um cabo",
            "Um quadro Ethernet",
          ]),
        ],
      },
    ],
  },
  {
    title: "Unidade 6 · TCP/IP e protocolos de aplicação",
    description: "Aulas 23 a 25",
    goal: "Comparar OSI e TCP/IP e saber qual protocolo cuida de páginas, e-mails, arquivos e nomes.",
    lessons: [
      {
        title: "OSI e TCP/IP lado a lado",
        summary: [
          "O TCP/IP tem 4 camadas: aplicação, transporte, internet e acesso à rede.",
          "A aplicação do TCP/IP junta as camadas 5, 6 e 7 do OSI. O acesso à rede junta a 1 e a 2.",
          "OSI é usado para estudar e explicar. TCP/IP é o que funciona na internet.",
        ],
        questions: [
          cards("Quantas camadas tem o modelo TCP/IP desta aula?", [
            "4",
            "7",
            "3",
          ]),
          cards("Quais camadas do OSI formam a aplicação do TCP/IP?", [
            "5, 6 e 7",
            "1 e 2",
            "3 e 4",
          ]),
          cards("Quais camadas do OSI formam o acesso à rede do TCP/IP?", [
            "1 e 2",
            "6 e 7",
            "3 e 4",
          ]),
          cards("A camada de rede do OSI equivale a qual no TCP/IP?", [
            "Internet",
            "Aplicação",
            "Acesso à rede",
          ]),
          cards("Qual camada tem o mesmo nome nos dois modelos?", [
            "Transporte",
            "Sessão",
            "Física",
          ]),
          cards("Qual destas camadas não existe separada no TCP/IP?", [
            "Apresentação",
            "Transporte",
            "Aplicação",
          ]),
          cards("Qual modelo serve mais para estudo?", [
            "OSI",
            "TCP/IP",
            "Wi-Fi",
          ]),
          list("De onde vem o nome TCP/IP?", [
            "De dois protocolos",
            "De dois inventores",
            "De duas empresas",
          ]),
          cards("Qual é a camada mais alta do TCP/IP?", [
            "Aplicação",
            "Internet",
            "Transporte",
          ]),
          cards("O IP fica em qual camada do TCP/IP?", [
            "Internet",
            "Transporte",
            "Aplicação",
          ]),
        ],
      },
      {
        title: "HTTP e HTTPS",
        summary: [
          "HTTP é o protocolo das páginas: o navegador pede e o servidor responde.",
          "HTTPS é o HTTP com criptografia. Portas: HTTP 80 e HTTPS 443.",
          "Códigos de resposta: 200 deu certo, 404 não encontrado, 500 erro no servidor.",
        ],
        questions: [
          list("Para que serve o HTTP?", [
            "Pedir e receber páginas",
            "Enviar e receber e-mails",
            "Entregar endereços IP",
          ]),
          list("O que o S de HTTPS acrescenta?", [
            "Criptografia",
            "Velocidade dobrada",
            "Som nas páginas",
          ]),
          cards("Qual é a porta padrão do HTTP?", ["80", "443", "25"]),
          cards("Qual é a porta padrão do HTTPS?", ["443", "80", "21"]),
          list("Apareceu o código 404. O que significa?", [
            "Página não encontrada",
            "Servidor com erro interno",
            "Página entregue com sucesso",
          ]),
          cards("Apareceu o código 500. Onde está o problema?", [
            "No servidor",
            "No seu teclado",
            "No cabo da TV",
          ]),
          list("O que significa o código 200?", [
            "Deu certo",
            "Página não encontrada",
            "Acesso proibido",
          ]),
          list(
            "Vai digitar a senha em um site com http:// apenas. O que fazer?",
            [
              "Não digitar, falta criptografia",
              "Digitar, o site é mais rápido",
              "Digitar, o HTTP protege a senha",
            ],
          ),
          list("Um site tem HTTPS. Isso garante que ele é honesto?", [
            "Não, só que a conexão é cifrada",
            "Sim, golpistas não usam HTTPS",
            "Sim, o governo conferiu",
          ]),
          cards("Quem inicia a conversa no HTTP?", [
            "O navegador",
            "O servidor",
            "O roteador",
          ]),
        ],
      },
      {
        title: "Protocolos de e-mail",
        summary: [
          "SMTP envia o e-mail.",
          "POP3 baixa as mensagens para o aparelho. IMAP mantém no servidor e sincroniza tudo.",
          "Dica: SMTP sai, POP3 puxa.",
        ],
        questions: [
          cards("Qual protocolo envia e-mails?", ["SMTP", "POP3", "IMAP"]),
          cards("Qual protocolo baixa os e-mails para o aparelho?", [
            "POP3",
            "SMTP",
            "DNS",
          ]),
          cards(
            "Qual protocolo mantém tudo igual no celular e no computador?",
            ["IMAP", "POP3", "SMTP"],
          ),
          cards(
            "Maria lê no celular e quer ver como lido no computador. Qual usar?",
            ["IMAP", "POP3", "FTP"],
          ),
          list(
            "Com POP3 comum, o que pode acontecer ao trocar de computador?",
            [
              "As mensagens ficam no antigo",
              "O endereço de e-mail muda",
              "A internet fica lenta",
            ],
          ),
          cards("Qual destes não é protocolo de e-mail?", [
            "DHCP",
            "SMTP",
            "IMAP",
          ]),
          cards(
            "O e-mail chega, mas não consigo enviar. Qual configuração conferir?",
            ["SMTP", "POP3", "IMAP"],
          ),
          cards(
            "O e-mail sai, mas não chega nada. Qual configuração conferir?",
            ["POP3 ou IMAP", "SMTP", "HTTP"],
          ),
          cards("Qual é a porta clássica do SMTP?", ["25", "80", "53"]),
          cards("O que vem depois do @ em um e-mail?", [
            "O domínio",
            "A senha",
            "O IP do celular",
          ]),
        ],
      },
      {
        title: "FTP e SSH",
        summary: [
          "FTP transfere arquivos entre computadores. Porta de controle: 21.",
          "O FTP comum não protege a senha. SFTP e FTPS são versões seguras.",
          "SSH controla um computador a distância, com criptografia. Porta 22.",
        ],
        questions: [
          list("Para que serve o FTP?", [
            "Transferir arquivos",
            "Enviar e-mails",
            "Descobrir o IP de um site",
          ]),
          cards("Qual é a porta de controle do FTP?", ["21", "22", "80"]),
          list("Para que serve o SSH?", [
            "Controlar outro computador com segurança",
            "Descobrir o endereço IP de um site",
            "Acompanhar o tráfego dos roteadores",
          ]),
          cards("Qual é a porta padrão do SSH?", ["22", "21", "443"]),
          list("Qual é o problema do FTP comum?", [
            "A senha viaja sem proteção",
            "Só envia fotos",
            "Só funciona com cabo",
          ]),
          cards("Qual é uma opção segura para enviar arquivos?", [
            "SFTP",
            "FTP comum",
            "HTTP",
          ]),
          list("Upload é o quê?", [
            "Enviar para o servidor",
            "Baixar do servidor",
            "Apagar do servidor",
          ]),
          list("Download é o quê?", [
            "Baixar do servidor",
            "Enviar para o servidor",
            "Mudar o nome do arquivo",
          ]),
          cards(
            "O técnico está em casa e precisa configurar o servidor Linux da escola. O que usar?",
            ["SSH", "POP3", "DHCP"],
          ),
          list("O Telnet faz algo parecido com o SSH. Por que foi trocado?", [
            "Não tem criptografia",
            "É mais novo que o SSH",
            "Só funciona no celular",
          ]),
        ],
      },
      {
        title: "DNS: a agenda da internet",
        summary: [
          "DNS traduz o nome do site para o endereço IP.",
          "Sem DNS, seria preciso decorar números para abrir cada página. Porta 53.",
          "Se o IP responde e o nome não, o suspeito é o DNS.",
        ],
        questions: [
          list("O que o DNS faz?", [
            "Traduz nomes em endereços IP",
            "Protege contra vírus",
            "Envia arquivos grandes",
          ]),
          list("Qual comparação explica o DNS?", [
            "A agenda de contatos do celular",
            "O despertador do celular",
            "A lanterna do celular",
          ]),
          cards("Qual é a porta do DNS?", ["53", "80", "21"]),
          cards("O IP do site abre, mas o nome não. O que pode ter falhado?", [
            "O DNS",
            "O monitor",
            "O teclado",
          ]),
          cards("Em www.escola.com.br, o que o .br indica?", [
            "Brasil",
            "Site de compras",
            "Site seguro",
          ]),
          list("Qual destes é um nome de domínio?", [
            "escola.com.br",
            "192.168.0.1",
            "00:1A:2B:3C:4D:5E",
          ]),
          list("O que é o cache de DNS?", [
            "Respostas guardadas por um tempo",
            "Lista de sites bloqueados",
            "Cópia das páginas visitadas",
          ]),
          list(
            "O site mudou de IP e o computador abre o antigo. O que ajuda?",
            ["Limpar o cache de DNS", "Trocar o mouse", "Aumentar o brilho"],
          ),
          list("Qual comando limpa o cache de DNS no Windows?", [
            "ipconfig /flushdns",
            "ping /limpar",
            "dns delete",
          ]),
          list("O endereço 8.8.8.8 é conhecido por ser o quê?", [
            "Um DNS público do Google",
            "O IP de toda impressora",
            "O IP da sua casa",
          ]),
        ],
      },
      {
        title: "DHCP, SNMP e portas",
        summary: [
          "DHCP entrega endereço IP automaticamente a quem entra na rede.",
          "SNMP permite acompanhar equipamentos: tráfego, falhas e estado.",
          "A porta indica o serviço: 21 FTP, 22 SSH, 25 SMTP, 53 DNS, 80 HTTP, 443 HTTPS.",
        ],
        questions: [
          list("O que o DHCP faz?", [
            "Entrega IP automaticamente",
            "Traduz o nome do site",
            "Criptografa a senha",
          ]),
          cards("O celular entrou no Wi-Fi e já funcionou. Quem deu o IP?", [
            "O DHCP",
            "O SMTP",
            "O SNMP",
          ]),
          list("Para que serve o SNMP?", [
            "Acompanhar os equipamentos da rede",
            "Enviar mensagens de e-mail",
            "Entregar endereços aos celulares",
          ]),
          list("Quem usa mais o SNMP?", [
            "O administrador da rede",
            "O jogador on-line",
            "O leitor de e-mails",
          ]),
          list("O que é a porta de um serviço?", [
            "Um número que identifica o serviço",
            "Um conector que recebe o cabo",
            "Um endereço gravado na placa",
          ]),
          cards("A porta 443 é de qual serviço?", ["HTTPS", "FTP", "DNS"]),
          cards("A porta 22 é de qual serviço?", ["SSH", "SMTP", "HTTP"]),
          cards("A porta 53 é de qual serviço?", ["DNS", "HTTPS", "FTP"]),
          cards("Um firewall fechou a porta 21. O que para de funcionar?", [
            "FTP",
            "Páginas HTTPS",
            "DNS",
          ]),
          list("Sem DHCP na rede, o que o técnico precisa fazer?", [
            "Configurar o IP em cada aparelho",
            "Digitar o MAC em cada aparelho",
            "Usar somente cabos cruzados",
          ]),
        ],
      },
    ],
  },
  {
    title: "Unidade 7 · Transporte, internet e Ethernet",
    description: "Aulas 26 a 29",
    goal: "Comparar TCP e UDP e entender como IP e Ethernet levam os dados até o destino.",
    lessons: [
      {
        title: "TCP: entrega garantida",
        summary: [
          "TCP abre uma conexão, numera os pedaços, confere a chegada e reenvia o que se perdeu.",
          "A conexão começa com 3 mensagens: SYN, SYN-ACK e ACK.",
          "É usado onde não pode faltar nada: páginas, e-mails e arquivos.",
        ],
        questions: [
          list("Qual é a principal qualidade do TCP?", [
            "Conferir a entrega",
            "Ser o mais simples",
            "Enviar para todos",
          ]),
          cards("Quantas mensagens abrem uma conexão TCP?", ["3", "1", "7"]),
          list("Qual é a ordem da abertura?", [
            "SYN, SYN-ACK, ACK",
            "ACK, SYN, SYN-ACK",
            "SYN, ACK, FIN",
          ]),
          list("O que significa o ACK?", [
            "Confirmação de recebimento",
            "Pedido de abertura da conexão",
            "Aviso de fim da conexão",
          ]),
          list("Um pedaço se perdeu. O que o TCP faz?", [
            "Envia de novo",
            "Segue sem ele",
            "Cancela a internet",
          ]),
          list("Por que o TCP numera os pedaços?", [
            "Para montar na ordem certa",
            "Para cobrar por pedaço",
            "Para esconder os dados",
          ]),
          list("Qual uso combina com TCP?", [
            "Baixar um arquivo",
            "Transmitir voz ao vivo",
            "Descobrir quem está na rede",
          ]),
          list("Qual comparação explica o TCP?", [
            "Carta com aviso de recebimento",
            "Panfleto deixado em cada porta",
            "Recado dado no alto-falante",
          ]),
          list("O receptor está ficando cheio de dados. O que o TCP faz?", [
            "Diminui o ritmo",
            "Apaga tudo",
            "Troca de protocolo",
          ]),
          list("Qual é o preço da garantia do TCP?", [
            "Mais mensagens de controle",
            "Perda de dados",
            "Falta de segurança no cabo",
          ]),
        ],
      },
      {
        title: "UDP: entrega rápida",
        summary: [
          "UDP envia sem abrir conexão e sem conferir a chegada. Por isso é leve e rápido.",
          "É usado em voz, vídeo ao vivo, jogos e consultas de DNS.",
          "Nesses usos, chegar atrasado é pior do que perder um pedacinho.",
        ],
        questions: [
          list("Qual é a principal qualidade do UDP?", [
            "Ser leve e rápido",
            "Garantir a entrega",
            "Guardar os dados",
          ]),
          cards("O UDP confirma se os dados chegaram?", [
            "Não",
            "Sim, sempre",
            "Só à noite",
          ]),
          list("Qual uso combina com UDP?", [
            "Chamada de voz",
            "Baixar um contrato em PDF",
            "Enviar um e-mail",
          ]),
          list(
            "Na chamada, um pedaço de som se perdeu. Por que não reenviar?",
            [
              "Chegaria tarde demais",
              "O som é proibido",
              "O UDP acaba com a bateria",
            ],
          ),
          cards("Uma consulta comum de DNS usa qual protocolo?", [
            "UDP",
            "SMTP",
            "FTP",
          ]),
          list("Qual comparação explica o UDP?", [
            "Falar no alto-falante e seguir",
            "Carta com assinatura na entrega",
            "Contrato com três vias",
          ]),
          cards(
            "Um arquivo de prova não pode ter falhas. Qual protocolo escolher?",
            ["TCP", "UDP", "Tanto faz"],
          ),
          cards("Um jogo on-line rápido costuma preferir qual?", [
            "UDP",
            "TCP",
            "FTP",
          ]),
          list("O que o UDP não faz?", [
            "Abrir conexão antes",
            "Usar números de porta",
            "Enviar dados",
          ]),
          cards("TCP e UDP ficam em qual camada?", [
            "Transporte",
            "Enlace",
            "Física",
          ]),
        ],
      },
      {
        title: "Protocolos da camada de internet",
        summary: [
          "IP endereça e encaminha os pacotes. Ele não garante a entrega: quem confere é o TCP.",
          "ICMP avisa sobre erros e testa a conexão. O ping usa o ICMP.",
          "TTL é o número máximo de saltos. Chega a zero, o pacote é descartado.",
        ],
        questions: [
          list("O que o IP faz?", [
            "Endereça e encaminha pacotes",
            "Confere a entrega",
            "Mostra a página",
          ]),
          list("O IP garante que o pacote chegou?", [
            "Não, isso é com o TCP",
            "Sim, sempre",
            "Sim, se for IPv4",
          ]),
          cards("Qual protocolo avisa sobre erros de rede?", [
            "ICMP",
            "FTP",
            "SMTP",
          ]),
          cards("O comando ping usa qual protocolo?", ["ICMP", "HTTP", "SSH"]),
          list("O que é o TTL?", [
            "O limite de saltos do pacote",
            "O tamanho do cabo",
            "O tempo de carga da bateria",
          ]),
          list("O TTL chegou a zero. O que acontece?", [
            "O pacote é descartado",
            "O pacote volta mais rápido",
            "O roteador desliga",
          ]),
          cards(
            "Um pacote sai com TTL 64 e passa por 4 roteadores. Com quanto chega?",
            ["60", "64", "68"],
          ),
          list("Para que existe o TTL?", [
            "Evitar pacotes rodando para sempre",
            "Garantir que os pacotes cheguem",
            "Esconder o endereço de origem",
          ]),
          list("Quais endereços vão no pacote IP?", [
            "Origem e destino",
            "Só o destino",
            "Só o da operadora",
          ]),
          cards("Pacotes da mesma página podem seguir caminhos diferentes?", [
            "Sim",
            "Não, é proibido",
            "Só com fibra",
          ]),
        ],
      },
      {
        title: "Protocolos de acesso à rede",
        summary: [
          "A camada de acesso à rede leva os dados pelo meio: cabo, fibra ou ar.",
          "Exemplos: Ethernet (cabo), Wi-Fi (sem fio) e PPP (ligação ponto a ponto).",
          "Ela muda a cada trecho do caminho, mas o pacote IP segue até o destino.",
        ],
        questions: [
          list("Qual é a função dessa camada?", [
            "Levar os dados pelo meio físico",
            "Traduzir nomes de sites",
            "Conferir a senha do e-mail",
          ]),
          cards("Qual tecnologia de acesso usa cabo de par trançado?", [
            "Ethernet",
            "Wi-Fi",
            "Bluetooth",
          ]),
          cards("Qual tecnologia de acesso é sem fio?", [
            "Wi-Fi",
            "Ethernet",
            "PPP",
          ]),
          list("Para que serve o PPP?", [
            "Ligar dois pontos diretamente",
            "Ligar vários PCs ao switch",
            "Traduzir nomes de sites",
          ]),
          list(
            "O notebook usa Wi-Fi e o servidor usa cabo. Eles podem conversar?",
            [
              "Sim, o IP é comum aos dois",
              "Não, precisam ser iguais",
              "Só com Bluetooth",
            ],
          ),
          list("Essa camada equivale a quais do OSI?", [
            "Física e enlace",
            "Rede e transporte",
            "Sessão e aplicação",
          ]),
          cards("Qual endereço essa camada usa?", ["MAC", "IP", "Porta"]),
          list("Ao passar por um roteador, o que muda?", [
            "O quadro de cada trecho",
            "O conteúdo da página",
            "O nome do site",
          ]),
          cards("Qual padrão define o Wi-Fi?", [
            "IEEE 802.11",
            "IEEE 802.3",
            "ISO 9001",
          ]),
          cards("Qual padrão define a Ethernet?", [
            "IEEE 802.3",
            "IEEE 802.11",
            "T568A",
          ]),
        ],
      },
      {
        title: "Ethernet",
        summary: [
          "Ethernet é o padrão das redes locais com cabo (IEEE 802.3).",
          "Velocidades: Fast 100 Mbps, Gigabit 1 Gbps, 10 Gigabit 10 Gbps.",
          "CSMA/CD: escutar antes de falar e, se houver colisão, esperar e tentar de novo. Com switch, quase não se usa mais.",
        ],
        questions: [
          list("O que é Ethernet?", [
            "O padrão da rede local com cabo",
            "Um navegador de internet",
            "Uma marca de roteador",
          ]),
          cards("Qual é a velocidade da Fast Ethernet?", [
            "100 Mbps",
            "10 Mbps",
            "1 Gbps",
          ]),
          cards("Qual é a velocidade da Gigabit Ethernet?", [
            "1 Gbps",
            "100 Mbps",
            "10 Gbps",
          ]),
          list("O que é uma colisão?", [
            "Dois sinais ao mesmo tempo no meio",
            "Dois aparelhos com o mesmo IP",
            "Dois cabos ligados no mesmo switch",
          ]),
          list("O que o CSMA/CD manda fazer antes de enviar?", [
            "Escutar se o meio está livre",
            "Pedir a senha ao switch",
            "Avisar o roteador por e-mail",
          ]),
          list("Houve colisão. O que o aparelho faz?", [
            "Espera e tenta de novo",
            "Desiste de enviar",
            "Apaga o arquivo",
          ]),
          list("Por que quase não há colisão com switch?", [
            "Cada porta tem seu caminho",
            "O switch apaga os dados",
            "O cabo é mais grosso",
          ]),
          list("O que vai no quadro Ethernet?", [
            "MAC de origem e de destino",
            "Nome do usuário e senha",
            "Só o endereço do site",
          ]),
          cards("Um switch Fast Ethernet limita a rede a quanto por porta?", [
            "100 Mbps",
            "1 Gbps",
            "10 Gbps",
          ]),
          list("Para que serve a verificação no fim do quadro (FCS)?", [
            "Descobrir erros",
            "Dar boas-vindas",
            "Aumentar o alcance",
          ]),
        ],
      },
    ],
  },
  {
    title: "Unidade 8 · Números binários",
    description: "Aulas 30 e 31",
    goal: "Converter números entre decimal, binário e hexadecimal, a base do endereço IP.",
    lessons: [
      {
        title: "Bits e bytes",
        summary: [
          "O computador usa só 0 e 1. Cada um é um bit. Oito bits formam um byte.",
          "Com n bits há 2 elevado a n combinações: 1 bit 2, 2 bits 4, 3 bits 8, 8 bits 256.",
          "Velocidade usa bits (Mbps). Arquivo usa bytes (MB). Divida por 8 para comparar.",
        ],
        questions: [
          cards("Quais dígitos existem no binário?", [
            "0 e 1",
            "1 e 2",
            "0 a 9",
          ]),
          cards("Quantos bits tem um byte?", ["8", "4", "10"]),
          cards("Quantas combinações há com 2 bits?", ["4", "2", "8"]),
          cards("Quantas combinações há com 3 bits?", ["8", "6", "9"]),
          cards("Quantas combinações há com 4 bits?", ["16", "8", "32"]),
          cards("Quantas combinações há com 8 bits?", ["256", "255", "128"]),
          cards("Qual é o maior número com 8 bits?", ["255", "256", "128"]),
          cards("Em Mbps, o b minúsculo é o quê?", ["Bit", "Byte", "Banda"]),
          cards(
            "Uma internet de 80 Mbps baixa, no máximo, quantos MB por segundo?",
            ["10", "80", "640"],
          ),
          list("Por que o computador usa binário?", [
            "Dois estados são fáceis de separar",
            "Os números ficam mais curtos",
            "O teclado só envia 0 e 1",
          ]),
        ],
      },
      {
        title: "De binário para decimal",
        summary: [
          "Valores das posições: 128, 64, 32, 16, 8, 4, 2, 1.",
          "Some os valores onde há 1. Exemplo: 1010 = 8 + 2 = 10.",
          "Zeros à esquerda não mudam o valor.",
        ],
        questions: [
          cards("Quanto vale 101 em decimal?", ["5", "3", "6"]),
          cards("Quanto vale 110 em decimal?", ["6", "5", "3"]),
          cards("Quanto vale 1010 em decimal?", ["10", "12", "5"]),
          cards("Quanto vale 1111 em decimal?", ["15", "16", "14"]),
          cards("Quanto vale 10000 em decimal?", ["16", "8", "32"]),
          cards("Quanto vale 1101 em decimal?", ["13", "11", "14"]),
          cards("Quanto vale 11000 em decimal?", ["24", "20", "48"]),
          cards("Quanto vale 00000111 em decimal?", ["7", "111", "14"]),
          cards("Quanto vale 10000001 em decimal?", ["129", "127", "130"]),
          cards("Quanto vale 11000000 em decimal?", ["192", "196", "224"]),
        ],
      },
      {
        title: "De decimal para binário",
        summary: [
          "Comece pelo maior valor que cabe e vá completando: 128, 64, 32, 16, 8, 4, 2, 1.",
          "Exemplo: 13 = 8 + 4 + 1, então 1101.",
          "Número ímpar sempre termina em 1. Número par termina em 0.",
        ],
        questions: [
          cards("Como se escreve 3 em binário?", ["11", "10", "101"]),
          cards("Como se escreve 8 em binário?", ["1000", "100", "1001"]),
          cards("Como se escreve 9 em binário?", ["1001", "1010", "1100"]),
          cards("Como se escreve 13 em binário?", ["1101", "1011", "1110"]),
          cards("Como se escreve 20 em binário?", ["10100", "10010", "11000"]),
          cards("Como se escreve 32 em binário?", [
            "100000",
            "10000",
            "110000",
          ]),
          cards("Como se escreve 50 em binário?", [
            "110010",
            "110100",
            "101010",
          ]),
          cards("Como se escreve 255 em binário?", [
            "11111111",
            "10000000",
            "11111110",
          ]),
          cards("O número 37 em binário termina em quê?", ["1", "0", "00"]),
          cards("O número 100 é a soma de quais valores?", [
            "64 + 32 + 4",
            "64 + 16 + 20",
            "128 - 32 + 4",
          ]),
        ],
      },
      {
        title: "Octetos do endereço IP",
        summary: [
          "O IPv4 tem 32 bits, em 4 grupos de 8 (octetos).",
          "Cada octeto vai de 0 a 255.",
          "Valores que aparecem em máscaras: 128, 192, 224, 240, 248, 252, 254, 255.",
        ],
        questions: [
          cards("Quantos bits tem um endereço IPv4?", ["32", "64", "128"]),
          cards("Quantos octetos tem um endereço IPv4?", ["4", "8", "6"]),
          cards("Qual é o menor valor de um octeto?", ["0", "1", "10"]),
          cards("Qual é o maior valor de um octeto?", ["255", "256", "999"]),
          cards("Qual destes é um IPv4 possível?", [
            "10.0.0.25",
            "10.0.0.256",
            "10.0.25",
          ]),
          cards("Por que 192.168.1.300 está errado?", [
            "300 passa de 255",
            "Faltam pontos",
            "Começa com 192",
          ]),
          cards("Quanto vale 10101000 em decimal?", ["168", "160", "172"]),
          cards("Quanto vale 11111111 em decimal?", ["255", "256", "254"]),
          cards("Quanto vale 11100000 em decimal?", ["224", "240", "192"]),
          cards("Quanto vale 11110000 em decimal?", ["240", "224", "248"]),
        ],
      },
      {
        title: "Hexadecimal",
        summary: [
          "O hexadecimal tem 16 símbolos: 0 a 9 e A a F (A=10, B=11, C=12, D=13, E=14, F=15).",
          "Cada símbolo representa 4 bits.",
          "É usado no endereço MAC e no IPv6.",
        ],
        questions: [
          cards("Quantos símbolos tem o hexadecimal?", ["16", "10", "8"]),
          cards("Quanto vale A em decimal?", ["10", "11", "1"]),
          cards("Quanto vale F em decimal?", ["15", "16", "14"]),
          cards("Quanto vale C em decimal?", ["12", "13", "11"]),
          cards("Cada símbolo hexadecimal representa quantos bits?", [
            "4",
            "8",
            "2",
          ]),
          cards("Quanto vale 10 hexadecimal em decimal?", ["16", "10", "2"]),
          cards("Quanto vale 1F hexadecimal em decimal?", ["31", "25", "115"]),
          cards("Quanto vale FF hexadecimal em decimal?", [
            "255",
            "256",
            "150",
          ]),
          cards("Como se escreve 1010 binário em hexadecimal?", [
            "A",
            "B",
            "10",
          ]),
          cards("Qual destes não é um símbolo hexadecimal?", ["G", "D", "7"]),
        ],
      },
    ],
  },
  {
    title: "Unidade 9 · Endereço MAC, ARP e ICMP",
    description: "Aulas 31 a 34",
    goal: "Entender como os aparelhos se encontram na rede local e usar ping e tracert para testar.",
    lessons: [
      {
        title: "Endereço MAC",
        summary: [
          "MAC é o endereço físico da placa de rede, gravado na fábrica.",
          "Tem 48 bits, escritos em 6 pares hexadecimais. Exemplo: 00:1A:2B:3C:4D:5E.",
          "Os 3 primeiros pares indicam o fabricante.",
        ],
        questions: [
          list("O que é o endereço MAC?", [
            "O endereço físico da placa de rede",
            "O endereço dado pela operadora",
            "O endereço do site visitado",
          ]),
          cards("Quantos bits tem um endereço MAC?", ["48", "32", "128"]),
          cards("Quantos pares hexadecimais tem um MAC?", ["6", "4", "8"]),
          cards("O que os 3 primeiros pares indicam?", [
            "O fabricante",
            "O dono",
            "O país",
          ]),
          list("Qual destes é um endereço MAC?", [
            "00:1A:2B:3C:4D:5E",
            "192.168.0.10",
            "www.site.com",
          ]),
          list("Por que 00:1A:2B:3C:4D:5G está errado?", [
            "G não é hexadecimal",
            "Tem pares demais",
            "Começa com zero",
          ]),
          cards(
            "Um notebook tem Wi-Fi e porta de rede. Quantos MACs de fábrica, só nessas placas?",
            ["2", "1", "6"],
          ),
          cards("O notebook foi para outra rede. O que costuma mudar?", [
            "O IP",
            "O MAC de fábrica",
            "O fabricante",
          ]),
          cards("Qual comando mostra o MAC no Windows?", [
            "ipconfig /all",
            "ping",
            "cls",
          ]),
          list("Por que o celular pode mostrar um MAC aleatório?", [
            "Para proteger a privacidade",
            "Por defeito na tela",
            "Para gastar menos dados",
          ]),
        ],
      },
      {
        title: "Como o switch usa o MAC",
        summary: [
          "O switch anota em uma tabela qual MAC está em cada porta.",
          "Ele aprende olhando o MAC de origem dos quadros que chegam.",
          "Se não conhece o destino, envia para todas as outras portas. O MAC de broadcast é FF:FF:FF:FF:FF:FF.",
        ],
        questions: [
          list("O que há na tabela do switch?", [
            "MACs e suas portas",
            "Nomes e senhas",
            "Sites visitados",
          ]),
          list("Como o switch aprende a posição de um aparelho?", [
            "Pelo MAC de origem do quadro",
            "Pelo nome do computador",
            "Pela cor do cabo",
          ]),
          list("O destino não está na tabela. O que o switch faz?", [
            "Envia para todas as outras portas",
            "Devolve o quadro para a origem",
            "Pergunta o endereço ao DNS",
          ]),
          list("Qual é o MAC de broadcast?", [
            "FF:FF:FF:FF:FF:FF",
            "00:00:00:00:00:00",
            "AA:BB:CC:DD:EE:FF",
          ]),
          list("Um quadro vai para o MAC de broadcast. Quem recebe?", [
            "Todos da rede local",
            "Só o roteador",
            "Só a impressora",
          ]),
          list("O computador mudou de porta no switch. E a tabela?", [
            "É atualizada sozinha",
            "Precisa ser digitada",
            "Fica errada para sempre",
          ]),
          cards(
            "Tabela: MAC A na porta 1, MAC B na porta 5. A envia para B. Por onde sai?",
            ["Porta 5", "Porta 1", "Todas as portas"],
          ),
          list("O que é filtro por MAC no Wi-Fi?", [
            "Lista de aparelhos aceitos",
            "Lista de sites proibidos",
            "Limpeza do roteador",
          ]),
          list("O filtro por MAC basta para proteger o Wi-Fi?", [
            "Não, o MAC pode ser copiado",
            "Sim, é impossível burlar",
            "Sim, dispensa senha",
          ]),
          list("O MAC de destino passa pelos roteadores até outro país?", [
            "Não, vale só no trecho local",
            "Sim, ele acompanha o IP até o fim",
            "Sim, mas só quando se usa fibra",
          ]),
        ],
      },
      {
        title: "ARP e RARP",
        summary: [
          "ARP descobre o MAC de quem tem certo IP na rede local. A pergunta vai em broadcast.",
          "A resposta fica guardada na tabela ARP. O comando arp -a mostra essa tabela.",
          "RARP fazia o contrário: do MAC para o IP. Foi substituído pelo DHCP.",
        ],
        questions: [
          list("O que o ARP descobre?", [
            "O MAC a partir do IP",
            "O IP a partir do site",
            "A senha do Wi-Fi",
          ]),
          list("O que o RARP descobria?", [
            "O IP a partir do MAC",
            "O MAC a partir do IP",
            "O nome do dono",
          ]),
          cards('"Quem tem o IP 192.168.0.5?" é pergunta de qual protocolo?', [
            "ARP",
            "DNS",
            "SMTP",
          ]),
          cards("A pergunta do ARP é enviada como?", [
            "Broadcast",
            "Unicast",
            "Anycast",
          ]),
          cards("Quem responde à pergunta do ARP?", [
            "Só o dono do IP",
            "Todos da rede",
            "A operadora",
          ]),
          list("Para que serve a tabela ARP?", [
            "Guardar as respostas por um tempo",
            "Guardar os nomes dos sites",
            "Guardar as rotas da internet",
          ]),
          cards("Qual comando mostra a tabela ARP?", [
            "arp -a",
            "ping -a",
            "dns -a",
          ]),
          cards("O que substituiu o RARP?", ["DHCP", "FTP", "HTTP"]),
          cards("O destino está em outra rede. O ARP procura o MAC de quem?", [
            "Do gateway",
            "Do site",
            "Do DNS do Google",
          ]),
          list(
            "Um invasor responde ao ARP no lugar do roteador. O que ele quer?",
            [
              "Ler o tráfego dos outros",
              "Aumentar o sinal",
              "Economizar energia",
            ],
          ),
        ],
      },
      {
        title: "ICMP e mensagens de erro",
        summary: [
          "O ICMP leva avisos: destino inacessível, tempo esgotado e resposta de eco.",
          "Ele informa o erro, mas não corrige.",
          "Alguns aparelhos bloqueiam o ICMP: não responder ao ping nem sempre é defeito.",
        ],
        questions: [
          list("Para que serve o ICMP?", [
            "Avisar sobre erros e testar",
            "Garantir a entrega dos dados",
            "Entregar endereços IP",
          ]),
          cards("O ICMP corrige o erro?", [
            "Não, só informa",
            "Sim, na hora",
            "Sim, com o UDP",
          ]),
          list("O que é o pedido de eco?", [
            "A pergunta feita pelo ping",
            "Um som no computador",
            "Uma cópia do arquivo",
          ]),
          list('"Host de destino inacessível" indica o quê?', [
            "Não há caminho até o aparelho",
            "O aparelho respondeu devagar",
            "O nome do site está errado",
          ]),
          list('"Esgotado o tempo limite" indica o quê?', [
            "A resposta não chegou a tempo",
            "O computador está atrasado",
            "O cabo é novo",
          ]),
          list(
            "O servidor não responde ao ping, mas o site abre. O que concluir?",
            ["O ping foi bloqueado", "O site está fora do ar", "O cabo rompeu"],
          ),
          list("Por que bloquear o ping em um servidor?", [
            "Para chamar menos atenção",
            "Para gastar menos tinta",
            "Para abrir mais rápido",
          ]),
          cards("Em qual camada fica o ICMP?", ["Rede", "Aplicação", "Física"]),
          list("O TTL de um pacote acabou. Quem avisa a origem?", [
            "O roteador, com ICMP",
            "O site, com HTTP",
            "O usuário, por e-mail",
          ]),
          cards("Qual ferramenta usa ICMP?", [
            "ping",
            "Navegador",
            "Editor de texto",
          ]),
        ],
      },
      {
        title: "Ping e tracert na prática",
        summary: [
          "ping testa se o destino responde e em quanto tempo (ms). Menor é melhor.",
          "tracert mostra os roteadores do caminho.",
          "Ordem do teste: 127.0.0.1, seu IP, gateway, 8.8.8.8 e, por fim, um nome de site.",
        ],
        questions: [
          list("O que o ping mede?", [
            "Se responde e em quanto tempo",
            "Quantos MB por segundo o plano dá",
            "Quantos roteadores há no caminho",
          ]),
          list("O que o tracert mostra?", [
            "Os roteadores do caminho",
            "Os arquivos do site",
            "Os usuários ligados",
          ]),
          list(
            "O que este resultado mostra?\nping 192.168.0.1\nResposta de 192.168.0.1:\n  bytes=32 tempo=2ms TTL=64",
            [
              "O aparelho respondeu rápido",
              "O aparelho está desligado",
              "O site foi bloqueado",
            ],
          ),
          list(
            "O que este resultado mostra?\nping 192.168.0.50\nEsgotado o tempo limite\ndo pedido.",
            [
              "O aparelho não respondeu",
              "A resposta veio em 50 ms",
              "A rede está perfeita",
            ],
          ),
          cards("Qual ping é melhor para jogar?", [
            "15 ms",
            "150 ms",
            "900 ms",
          ]),
          list("O que o endereço 127.0.0.1 testa?", [
            "O próprio computador",
            "O roteador",
            "O site do Google",
          ]),
          cards("O ping no gateway falha. Onde está o problema?", [
            "Na rede local",
            "No site visitado",
            "No DNS público",
          ]),
          list("Gateway responde e 8.8.8.8 não. Onde está o problema?", [
            "Na saída para a internet",
            "No cabo do computador",
            "No IP do computador",
          ]),
          cards("8.8.8.8 responde e o nome do site não. Qual é o suspeito?", [
            "DNS",
            "Cabo",
            "Switch",
          ]),
          list(
            "O que significa este resumo?\nEnviados = 4, Recebidos = 2,\nPerdidos = 2 (50% de perda)",
            ["Conexão instável", "Conexão perfeita", "Conexão desligada"],
          ),
        ],
      },
    ],
  },
  {
    title: "Unidade 10 · VPN, VLAN, firewall e NAT",
    description: "Aulas 35 a 38",
    goal: "Conhecer os recursos que protegem, separam e ligam redes.",
    lessons: [
      {
        title: "VPN: túnel seguro",
        summary: [
          "VPN cria um túnel criptografado pela internet até outra rede.",
          "Uso no trabalho: acessar os arquivos da empresa estando em casa.",
          "Ela protege o caminho, mas não livra de vírus nem de golpes.",
        ],
        questions: [
          list("O que é uma VPN?", [
            "Um túnel cifrado pela internet",
            "Um filtro que bloqueia sites",
            "Uma rede separada no switch",
          ]),
          cards("O que significa o P de VPN?", ["Privada", "Pública", "Paga"]),
          cards(
            "Um funcionário precisa acessar a rede da empresa de casa. O que usar?",
            ["VPN", "Hub", "RARP"],
          ),
          list("O que a criptografia da VPN faz?", [
            "Impede que outros leiam os dados",
            "Deixa o arquivo mais leve",
            "Apaga o histórico do navegador",
          ]),
          list("Onde a VPN ajuda muito?", [
            "No Wi-Fi público",
            "No computador desligado",
            "Na calculadora",
          ]),
          cards("A VPN remove vírus do computador?", [
            "Não",
            "Sim, todos",
            "Só os novos",
          ]),
          list("O que é VPN site a site?", [
            "Liga duas redes inteiras",
            "Liga dois sites de compras",
            "Liga dois monitores",
          ]),
          list("O que é VPN de acesso remoto?", [
            "Liga uma pessoa à rede da empresa",
            "Liga duas filiais inteiras",
            "Liga dois switches da mesma sala",
          ]),
          list("Qual é o risco de uma VPN grátis desconhecida?", [
            "O dono pode ver seus dados",
            "Ela gasta papel",
            "Ela muda seu MAC de fábrica",
          ]),
          list("A internet ficou mais lenta com a VPN ligada. Por quê?", [
            "Há um caminho extra e cifragem",
            "A VPN troca fibra por cobre",
            "A VPN desliga o roteador",
          ]),
        ],
      },
      {
        title: "VLAN: redes separadas no mesmo switch",
        summary: [
          "VLAN divide um switch em redes separadas, sem comprar outro.",
          "Quem está em uma VLAN não fala direto com outra: precisa de roteador ou switch de camada 3.",
          "A porta de acesso leva uma VLAN. A porta tronco (trunk) leva várias, com etiqueta 802.1Q.",
        ],
        questions: [
          list("O que é uma VLAN?", [
            "Uma rede separada por configuração",
            "Uma rede sem fio para visitantes",
            "Uma rede cifrada pela internet",
          ]),
          cards("O que significa o V de VLAN?", [
            "Virtual",
            "Veloz",
            "Visível",
          ]),
          list("Qual é um uso de VLAN na escola?", [
            "Separar alunos e secretaria",
            "Ligar o projetor",
            "Imprimir em cores",
          ]),
          list("O que é preciso para duas VLANs conversarem?", [
            "Roteamento entre elas",
            "Um hub entre elas",
            "O mesmo cabo nas duas",
          ]),
          list("Como a VLAN reduz o broadcast?", [
            "Ele fica dentro da VLAN",
            "Ele é proibido no switch",
            "Ele vira e-mail",
          ]),
          list("O que faz a porta tronco (trunk)?", [
            "Leva várias VLANs",
            "Leva só energia",
            "Leva uma VLAN só",
          ]),
          list("O que faz a porta de acesso?", [
            "Atende uma VLAN",
            "Atende todas com etiqueta",
            "Atende só telefones",
          ]),
          cards(
            "O switch A e o B têm as VLANs 10 e 20. Qual porta usar entre eles?",
            ["Tronco", "Acesso", "Console"],
          ),
          list(
            "Portas 1 a 10 na VLAN 10 e 11 a 20 na VLAN 20. As portas 3 e 15 se falam direto?",
            ["Não", "Sim", "Só se o cabo for Cat6"],
          ),
          list("Qual equipamento é necessário para criar VLANs?", [
            "Switch gerenciável",
            "Hub de 8 portas",
            "Repetidor de sinal",
          ]),
        ],
      },
      {
        title: "Firewall",
        summary: [
          "Firewall controla o que entra e sai da rede, seguindo regras.",
          "A regra pode olhar o IP, a porta e o programa.",
          "Boa prática: bloquear tudo e liberar só o necessário.",
        ],
        questions: [
          list("O que o firewall faz?", [
            "Controla o que entra e sai",
            "Apaga incêndios na sala",
            "Acelera os downloads",
          ]),
          list("O que uma regra de firewall pode observar?", [
            "IP e porta",
            "Cor e tamanho do cabo",
            "Idade do usuário",
          ]),
          list("Qual é a política mais segura?", [
            "Bloquear tudo e liberar o necessário",
            "Liberar tudo e bloquear o que der erro",
            "Liberar tudo durante o horário de aula",
          ]),
          cards("O Windows tem firewall próprio?", [
            "Sim",
            "Não, só o Linux",
            "Só em servidores",
          ]),
          cards(
            "Leia as regras. Quem consegue passar?\nLiberar porta 443\nBloquear todo o resto",
            ["Páginas HTTPS", "FTP na porta 21", "SSH na porta 22"],
          ),
          cards("A regra bloqueia a porta 80. O que deixa de abrir?", [
            "Sites em HTTP",
            "E-mail por SMTP",
            "Consultas de DNS",
          ]),
          list("O firewall substitui o antivírus?", [
            "Não, eles se completam",
            "Sim, é a mesma coisa",
            "Sim, se for pago",
          ]),
          list("Um jogo não conecta depois de instalado. O que verificar?", [
            "Se o firewall bloqueou o jogo",
            "Se o MAC do PC é igual ao IP",
            "Se a impressora está na rede",
          ]),
          list("Onde fica o firewall de rede?", [
            "Entre a rede e a internet",
            "Dentro do teclado",
            "Na ponta do cabo HDMI",
          ]),
          list("Desligar o firewall para um programa funcionar é boa ideia?", [
            "Não, crie uma regra para ele",
            "Sim, deixe sempre assim",
            "Sim, se tiver senha",
          ]),
        ],
      },
      {
        title: "NAT",
        summary: [
          "NAT troca o IP privado pelo IP público na saída para a internet.",
          "Assim, vários aparelhos usam um único IP público. O roteador anota quem pediu o quê.",
          "Redirecionar porta (port forwarding) leva uma conexão de fora até um aparelho de dentro.",
        ],
        questions: [
          list("O que o NAT faz?", [
            "Troca IP privado por público",
            "Traduz nomes em IP",
            "Troca letras por números",
          ]),
          cards(
            "Uma casa tem 10 aparelhos na internet. Quantos IPv4 públicos bastam, com NAT?",
            ["1", "10", "254"],
          ),
          cards("Qual aparelho faz o NAT em casa?", [
            "Roteador",
            "Switch",
            "Impressora",
          ]),
          list("Por que o NAT foi importante para o IPv4?", [
            "Economizou endereços públicos",
            "Criptografou os endereços",
            "Aumentou o tamanho do endereço",
          ]),
          list("Como o roteador sabe para quem entregar a resposta?", [
            "Pela tabela com as portas",
            "Pela ordem alfabética",
            "Pelo tamanho da tela",
          ]),
          list("Dois celulares da casa acessam um site. Qual IP o site vê?", [
            "O mesmo IP público",
            "Dois IPs privados",
            "Nenhum",
          ]),
          list(
            "Para ver a câmera de casa pelo lado de fora, o que se configurava no roteador?",
            [
              "Redirecionamento de porta",
              "Rede de visitantes",
              "Canal do Wi-Fi",
            ],
          ),
          list("Qual cuidado ter ao abrir uma porta no roteador?", [
            "Usar senha forte no aparelho",
            "Deixar a senha de fábrica",
            "Contar para os vizinhos",
          ]),
          list("O que é CGNAT?", [
            "NAT feito pela operadora",
            "NAT dentro da impressora",
            "Um cabo de fibra",
          ]),
          list(
            "Com IPv6, o NAT continua necessário para economizar endereços?",
            [
              "Não, há endereços de sobra",
              "Sim, o IPv6 tem menos endereços",
              "Sim, sem NAT o IPv6 não funciona",
            ],
          ),
        ],
      },
      {
        title: "Qual recurso resolve?",
        summary: [
          "VPN liga de longe com segurança. VLAN separa por dentro.",
          "Firewall filtra o que passa. NAT divide um IP público.",
          "Em uma rede real, os quatro trabalham juntos.",
        ],
        questions: [
          cards(
            "Separar a rede dos visitantes da rede da secretaria. O que usar?",
            ["VLAN", "NAT", "VPN"],
          ),
          cards("Bloquear o acesso externo ao servidor. O que usar?", [
            "Firewall",
            "NAT",
            "DHCP",
          ]),
          cards("Acessar a escola de casa, com segurança. O que usar?", [
            "VPN",
            "VLAN",
            "Hub",
          ]),
          cards(
            "Colocar 30 computadores na internet com um IP público. O que usar?",
            ["NAT", "VPN", "Firewall"],
          ),
          cards(
            "Ligar a matriz e a filial pela internet, com sigilo. O que usar?",
            ["VPN", "VLAN", "NAT"],
          ),
          cards(
            "Impedir que os alunos vejam os computadores da direção. O que usar?",
            ["VLAN e firewall", "Só NAT", "Só DNS"],
          ),
          cards("Liberar apenas páginas e e-mail na empresa. O que usar?", [
            "Firewall",
            "VPN",
            "NAT",
          ]),
          cards("Um switch, três setores isolados. O que usar?", [
            "VLAN",
            "VPN",
            "ICMP",
          ]),
          cards(
            "O site vê o IP público, e não o do notebook. Quem fez a troca?",
            ["NAT", "Firewall", "VLAN"],
          ),
          cards(
            "No hotel, com Wi-Fi aberto, você vai abrir arquivos do trabalho. O que ligar?",
            ["VPN", "NAT", "Broadcast"],
          ),
        ],
      },
    ],
  },
  {
    title: "Unidade 11 · IPv4, IPv6 e tipos de IP",
    description: "Aulas 39 e 40",
    goal: "Comparar IPv4 e IPv6 e diferenciar endereços públicos, privados e especiais.",
    lessons: [
      {
        title: "IPv4 e IPv6",
        summary: [
          "IPv4: 32 bits, em decimal com pontos. Cerca de 4,3 bilhões de endereços.",
          "IPv6: 128 bits, em hexadecimal com dois-pontos. Quantidade quase sem fim.",
          "O IPv6 existe porque os endereços IPv4 livres acabaram. Hoje os dois convivem.",
        ],
        questions: [
          cards("Quantos bits tem o IPv6?", ["128", "32", "64"]),
          list("Por que o IPv6 foi criado?", [
            "Faltaram endereços IPv4",
            "O IPv4 era colorido",
            "O Wi-Fi exigiu",
          ]),
          list("Qual destes é um endereço IPv6?", [
            "2001:db8::10",
            "192.168.0.10",
            "00:1A:2B:3C:4D:5E",
          ]),
          cards("Qual destes é um endereço IPv4?", [
            "172.16.5.4",
            "fe80::1",
            "2001:db8::5",
          ]),
          cards("O IPv6 é escrito em qual sistema?", [
            "Hexadecimal",
            "Decimal",
            "Binário",
          ]),
          cards("O IPv4 usa qual separador?", [
            "Ponto",
            "Dois-pontos",
            "Barra",
          ]),
          cards("O IPv6 usa qual separador?", [
            "Dois-pontos",
            "Ponto",
            "Vírgula",
          ]),
          list("IPv4 e IPv6 podem funcionar no mesmo computador?", [
            "Sim, isso é pilha dupla",
            "Não, um apaga o outro",
            "Só no celular",
          ]),
          list("O IPv6 tem broadcast?", [
            "Não, usa multicast",
            "Sim, como o IPv4",
            "Sim, duas vezes mais",
          ]),
          cards("Quantos endereços IPv4 existem, mais ou menos?", [
            "4,3 bilhões",
            "4,3 mil",
            "Infinitos",
          ]),
        ],
      },
      {
        title: "Escrever e abreviar IPv6",
        summary: [
          "São 8 grupos de 4 símbolos hexadecimais.",
          "Regra 1: tirar os zeros à esquerda de cada grupo. 0db8 vira db8.",
          "Regra 2: trocar uma sequência de grupos zero por ::, uma única vez.",
        ],
        questions: [
          cards("Quantos grupos tem um IPv6 completo?", ["8", "4", "6"]),
          cards("Quantos símbolos tem cada grupo completo?", ["4", "2", "8"]),
          cards("Como fica o grupo 0db8 abreviado?", ["db8", "db", "0db"]),
          cards("Como fica o grupo 0000 abreviado, sozinho?", ["0", "x", "1"]),
          list("O que o :: representa?", [
            "Grupos seguidos de zeros",
            "Uma senha escondida",
            "O fim do endereço",
          ]),
          cards("Quantas vezes o :: pode aparecer?", ["1", "2", "8"]),
          list("Por que o :: só pode aparecer uma vez?", [
            "Não daria para saber quantos zeros",
            "O endereço passaria de 128 bits",
            "O segundo :: indica a porta",
          ]),
          cards(
            "Como abreviar este endereço?\n2001:0db8:0000:0000:\n0000:0000:0000:0001",
            ["2001:db8::1", "2001:db8:1", "2001::db8::1"],
          ),
          cards(
            "Como abreviar este endereço?\nfe80:0000:0000:0000:\n0000:0000:0000:00a5",
            ["fe80::a5", "fe80:a5", "fe8::a5"],
          ),
          cards("Qual destes está escrito errado?", [
            "2001::5::1",
            "2001:db8::1",
            "fe80::1",
          ]),
        ],
      },
      {
        title: "IP público e IP privado",
        summary: [
          "IP público vale na internet inteira. IP privado vale só dentro da rede local.",
          "Faixas privadas: 10.x.x.x, 172.16.x.x a 172.31.x.x e 192.168.x.x.",
          "O IP privado se repete em casas diferentes. O público, não.",
        ],
        questions: [
          list("Onde vale o IP privado?", [
            "Só na rede local",
            "Na internet inteira",
            "Só no exterior",
          ]),
          list("Onde vale o IP público?", [
            "Na internet inteira",
            "Só na rede local",
            "Só no próprio PC",
          ]),
          cards("Qual destes é um IP privado?", [
            "192.168.1.20",
            "8.8.8.8",
            "200.150.10.5",
          ]),
          cards(
            "Qual destes é um IP privado?\nA = 10.5.6.7\nB = 11.5.6.7\nC = 192.169.0.1",
            ["A", "B", "C"],
          ),
          cards("Qual destes é um IP público?", [
            "200.150.10.5",
            "10.0.0.1",
            "172.20.1.1",
          ]),
          list("O IP 172.32.0.1 é privado?", [
            "Não, passa de 172.31",
            "Sim, começa com 172",
            "Sim, termina com 1",
          ]),
          list("Duas casas usam 192.168.0.10. Isso dá conflito?", [
            "Não, são redes separadas",
            "Sim, uma delas para",
            "Sim, na operadora",
          ]),
          list("Quem fornece o IP público da sua casa?", [
            "A operadora",
            "O switch",
            "O fabricante do celular",
          ]),
          list("Quem costuma fornecer o IP privado em casa?", [
            "O roteador, por DHCP",
            "O site visitado",
            "O antivírus",
          ]),
          cards("O que permite ao IP privado chegar à internet?", [
            "NAT",
            "ARP",
            "Telnet",
          ]),
        ],
      },
      {
        title: "IPs públicos e privados no IPv6",
        summary: [
          "Endereço global (começa em geral com 2 ou 3): vale na internet, como o público.",
          "Endereço ULA (fd...): uso interno, parecido com o privado.",
          "Endereço link-local (fe80...): vale só no trecho local e é criado sozinho.",
        ],
        questions: [
          cards("Qual IPv6 funciona como o IP público?", [
            "Global",
            "Link-local",
            "ULA",
          ]),
          cards("Qual IPv6 é parecido com o IP privado?", [
            "ULA",
            "Global",
            "Anycast",
          ]),
          cards("Todo aparelho com IPv6 cria sozinho qual endereço?", [
            "Link-local",
            "Global fixo",
            "IPv4",
          ]),
          cards("Como começa o endereço link-local?", ["fe80", "2001", "192"]),
          list("O endereço fd12:3456::1 é de qual tipo?", [
            "ULA, uso interno",
            "Global, da internet",
            "Link-local",
          ]),
          cards("O endereço 2804:14c::1 é de qual tipo?", [
            "Global",
            "Link-local",
            "ULA",
          ]),
          list("Um endereço fe80 abre um site da internet?", [
            "Não, vale só no trecho local",
            "Sim, ele é um endereço global",
            "Sim, desde que tenha DNS",
          ]),
          list("Com IPv6 global em cada aparelho, o que protege a rede?", [
            "O firewall",
            "O endereço comprido",
            "O cabo Cat6",
          ]),
          cards("Qual é o loopback do IPv6?", ["::1", "fe80::1", "127::1"]),
          cards("O ::1 equivale a qual IPv4?", [
            "127.0.0.1",
            "192.168.0.1",
            "0.0.0.0",
          ]),
        ],
      },
      {
        title: "Endereços especiais",
        summary: [
          "127.0.0.1 é o próprio computador (loopback, localhost).",
          "169.254.x.x (APIPA) aparece quando o DHCP não respondeu.",
          "O primeiro endereço da rede identifica a rede. O último é o broadcast. Nenhum dos dois vai em aparelho.",
        ],
        questions: [
          list("O que é 127.0.0.1?", [
            "O próprio computador",
            "O roteador da escola",
            "O servidor do Google",
          ]),
          cards("Qual nome equivale a 127.0.0.1?", [
            "localhost",
            "gateway",
            "broadcast",
          ]),
          list("O computador está com IP 169.254.10.8. O que houve?", [
            "O DHCP não respondeu",
            "A internet está ótima",
            "O MAC foi trocado",
          ]),
          cards("Como se chama a faixa 169.254.x.x?", [
            "APIPA",
            "CGNAT",
            "VLAN",
          ]),
          list("O que fazer primeiro ao ver um IP 169.254?", [
            "Conferir o cabo ou o Wi-Fi",
            "Comprar um IP público",
            "Limpar o cache de DNS",
          ]),
          cards("Na rede 192.168.0.0/24, para que serve o 192.168.0.255?", [
            "Broadcast",
            "Gateway",
            "DNS",
          ]),
          list("Na rede 192.168.0.0/24, o que é o 192.168.0.0?", [
            "O endereço da rede",
            "Um computador comum",
            "O broadcast",
          ]),
          cards("Na rede 192.168.0.0/24, qual pode ir em um computador?", [
            "192.168.0.77",
            "192.168.0.0",
            "192.168.0.255",
          ]),
          list(
            "O que este resultado indica?\nipconfig\nEndereço IPv4: 169.254.3.7\nGateway Padrão:",
            ["Falta de IP do DHCP", "IP público", "Rede funcionando bem"],
          ),
          list("Um site em teste roda no seu computador. Qual endereço abre?", [
            "http://localhost",
            "http://gateway",
            "http://169.254.0.0",
          ]),
        ],
      },
    ],
  },
  {
    title: "Unidade 12 · Máscara, gateway e endereçamento",
    description: "Aulas 41 a 45",
    goal: "Configurar o IP de um computador e descobrir por que ele está sem rede.",
    lessons: [
      {
        title: "Máscara de sub-rede",
        summary: [
          "A máscara separa o IP em duas partes: rede e host.",
          "255.255.255.0: os 3 primeiros números são a rede; o último é o host.",
          "A forma curta /24 indica 24 bits de rede.",
        ],
        questions: [
          list("O que a máscara de sub-rede faz?", [
            "Separa a rede do host",
            "Esconde o IP na internet",
            "Protege contra vírus",
          ]),
          cards("Qual é a máscara de /24?", [
            "255.255.255.0",
            "255.255.0.0",
            "255.0.0.0",
          ]),
          cards("Qual é a máscara de /16?", [
            "255.255.0.0",
            "255.255.255.0",
            "255.0.0.0",
          ]),
          cards("Qual é a máscara de /8?", [
            "255.0.0.0",
            "255.255.0.0",
            "255.255.255.0",
          ]),
          cards(
            "IP 192.168.5.20 e máscara 255.255.255.0. Qual parte é a rede?",
            ["192.168.5", "192.168", "20"],
          ),
          cards(
            "IP 192.168.5.20 e máscara 255.255.255.0. Qual parte é o host?",
            ["20", "5.20", "192"],
          ),
          cards("IP 10.2.3.4 e máscara 255.0.0.0. Qual parte é a rede?", [
            "10",
            "10.2",
            "10.2.3",
          ]),
          cards("192.168.1.10 e 192.168.1.90 usam /24. Estão na mesma rede?", [
            "Sim",
            "Não",
            "Só com roteador",
          ]),
          list("192.168.1.10 e 192.168.2.10 usam /24. Estão na mesma rede?", [
            "Não",
            "Sim",
            "Só se tiverem Wi-Fi",
          ]),
          cards("172.16.1.5 e 172.16.9.5 usam /16. Estão na mesma rede?", [
            "Sim",
            "Não",
            "Só com firewall",
          ]),
        ],
      },
      {
        title: "Classes de endereços",
        summary: [
          "Classe A: 1 a 126 no primeiro número, máscara /8. Classe B: 128 a 191, /16. Classe C: 192 a 223, /24.",
          "Classe D (224 a 239) é para multicast. Classe E (240 a 255) é reservada.",
          "Hoje se usa o CIDR, com qualquer tamanho de máscara, mas as classes ainda aparecem em provas.",
        ],
        questions: [
          cards("O IP 10.1.1.1 é de qual classe?", ["A", "B", "C"]),
          cards("O IP 172.16.0.5 é de qual classe?", ["B", "A", "C"]),
          cards("O IP 192.168.0.5 é de qual classe?", ["C", "B", "D"]),
          cards("O IP 130.10.0.1 é de qual classe?", ["B", "C", "A"]),
          cards("O IP 200.10.10.10 é de qual classe?", ["C", "A", "E"]),
          cards("O IP 224.0.0.5 é de qual classe?", ["D", "C", "B"]),
          cards("Qual é a máscara padrão da classe C?", ["/24", "/16", "/8"]),
          cards("Qual é a máscara padrão da classe A?", ["/8", "/24", "/16"]),
          list("Para que serve a classe D?", [
            "Multicast",
            "Computadores comuns",
            "Impressoras",
          ]),
          list("O que o CIDR permitiu?", [
            "Máscaras de vários tamanhos",
            "Endereços de 128 bits",
            "Somente máscaras /8, /16 e /24",
          ]),
        ],
      },
      {
        title: "Gateway padrão",
        summary: [
          "O gateway é o endereço do roteador na sua rede.",
          "Destino na mesma rede: entrega direta. Destino fora: manda para o gateway.",
          "O gateway precisa estar na mesma rede do computador.",
        ],
        questions: [
          list("O que é o gateway padrão?", [
            "O IP do roteador na rede local",
            "O IP do site visitado",
            "A máscara do computador",
          ]),
          list("Quando o computador usa o gateway?", [
            "Quando o destino é de outra rede",
            "Quando o destino está ao lado",
            "Quando está desligado",
          ]),
          cards("O destino está na mesma rede. Precisa de gateway?", [
            "Não",
            "Sim, sempre",
            "Só à noite",
          ]),
          cards("IP 192.168.0.20/24. Qual gateway é possível?", [
            "192.168.0.1",
            "192.168.1.1",
            "10.0.0.1",
          ]),
          list(
            "O que está errado nesta configuração?\nIP: 192.168.0.20\nMáscara: 255.255.255.0\nGateway: 192.168.1.1",
            [
              "O gateway é de outra rede",
              "O IP é público",
              "A máscara não existe",
            ],
          ),
          list("Sem gateway, o que ainda funciona?", [
            "A pasta na rede local",
            "O site de notícias",
            "O vídeo da internet",
          ]),
          list("O gateway costuma usar qual endereço?", [
            "O primeiro ou o último livre",
            "O endereço da rede",
            "O broadcast",
          ]),
          cards("Qual comando mostra o gateway no Windows?", [
            "ipconfig",
            "arp -d",
            "cls",
          ]),
          list("O gateway pode ser 192.168.0.255 em uma rede /24?", [
            "Não, é o broadcast",
            "Sim, é o melhor",
            "Sim, se tiver senha",
          ]),
          list(
            "Toda a sala perdeu a internet, mas ainda imprime. O que verificar?",
            ["O roteador", "Cada teclado", "O papel da impressora"],
          ),
        ],
      },
      {
        title: "IP fixo e IP automático",
        summary: [
          "Automático (DHCP): bom para celulares e computadores comuns.",
          "Fixo: bom para servidor, impressora e roteador, que precisam ser achados sempre no mesmo lugar.",
          "No Windows, os quatro dados são: IP, máscara, gateway e DNS.",
        ],
        questions: [
          list("Qual aparelho deve ter IP fixo?", [
            "Servidor",
            "Celular de visita",
            "Notebook de aluno",
          ]),
          list("Por que a impressora de rede precisa de IP fixo?", [
            "Para os computadores acharem sempre",
            "Para ela ser vista na internet inteira",
            "Para ela imprimir mais rápido",
          ]),
          list("Para celulares de visitantes, o que usar?", [
            "DHCP",
            "IP fixo anotado no papel",
            "IP público",
          ]),
          list("Quais são os quatro dados da configuração?", [
            "IP, máscara, gateway e DNS",
            "Nome, senha, cor e cabo",
            "MAC, porta, site e e-mail",
          ]),
          list("Dois computadores com o mesmo IP fixo. O que ocorre?", [
            "Conflito de IP",
            "Soma de velocidade",
            "Nada",
          ]),
          list("Como evitar conflito entre IP fixo e DHCP?", [
            "Deixar o fixo fora da faixa do DHCP",
            "Usar no fixo o mesmo IP do gateway",
            "Usar o endereço de broadcast",
          ]),
          cards("O DHCP entrega de 100 a 200. Qual IP fixo é seguro?", [
            "192.168.0.10",
            "192.168.0.150",
            "192.168.0.100",
          ]),
          list("O que é reserva de DHCP?", [
            "O mesmo IP sempre para um MAC",
            "IP guardado para vender",
            "Um segundo roteador",
          ]),
          cards("Qual comando pede um novo IP ao DHCP no Windows?", [
            "ipconfig /renew",
            "ping /novo",
            "arp -a",
          ]),
          list("Qual dado, se errado, impede abrir sites pelo nome?", [
            "DNS",
            "Nome do computador",
            "Endereço MAC",
          ]),
        ],
      },
      {
        title: "Achar o erro na configuração",
        summary: [
          "Confira nesta ordem: cabo ou Wi-Fi, IP, máscara, gateway e DNS.",
          "Compare com um computador que funciona.",
          "Mude uma coisa por vez e teste.",
        ],
        questions: [
          list(
            "O que está errado?\nPC1: 192.168.0.10/24\nPC2: 192.168.5.11/24",
            [
              "Estão em redes diferentes",
              "A máscara é inválida",
              "Têm o mesmo IP",
            ],
          ),
          list(
            "O que está errado?\nPC1: 192.168.0.10/24\nPC2: 192.168.0.10/24",
            ["IP repetido", "Máscara diferente", "IP público"],
          ),
          list("O que está errado?\nIP: 192.168.0.0\nMáscara: 255.255.255.0", [
            "É o endereço da rede",
            "É um IP público",
            "Falta um número",
          ]),
          list(
            "O que está errado?\nIP: 192.168.0.260\nMáscara: 255.255.255.0",
            [
              "260 passa de 255",
              "A máscara é da classe A",
              "O IP é de broadcast",
            ],
          ),
          list(
            "O que está errado?\nIP: 192.168.0.15\nMáscara: 255.255.255.0\nGateway: vazio",
            [
              "Não sai para a internet",
              "Não liga o monitor",
              "O IP é repetido",
            ],
          ),
          list("Um computador não navega e os outros sim. Onde procurar?", [
            "Naquele computador",
            "Na operadora de internet",
            "No roteador da escola",
          ]),
          list("Nenhum computador da sala navega. Onde procurar primeiro?", [
            "No switch ou roteador",
            "No mouse de um deles",
            "Em um só navegador",
          ]),
          list("Por que mudar uma coisa por vez?", [
            "Para saber o que resolveu",
            "Para demorar mais",
            "Para gastar menos energia",
          ]),
          cards("Funciona pelo IP e não pelo nome. O que corrigir?", [
            "DNS",
            "Gateway",
            "Máscara",
          ]),
          list(
            "Está tudo certo?\nIP: 10.0.0.7\nMáscara: 255.255.255.0\nGateway: 10.0.0.1\nDNS: 8.8.8.8",
            [
              "Sim, pode funcionar",
              "Não, o gateway é de outra rede",
              "Não, o IP é inválido",
            ],
          ),
        ],
      },
    ],
  },
  {
    title: "Unidade 13 · Compartilhamento e armazenamento",
    description: "Aulas 46 a 51",
    goal: "Compartilhar pastas e impressoras com segurança e escolher onde guardar os dados.",
    lessons: [
      {
        title: "Compartilhar arquivos na rede",
        summary: [
          "Compartilhar uma pasta permite que outros computadores da rede abram os arquivos dela.",
          "No Windows, o caminho é \\\\nome-do-computador\\pasta. O protocolo usado é o SMB.",
          "O computador que compartilha precisa estar ligado e na mesma rede.",
        ],
        questions: [
          list("O que é compartilhar uma pasta?", [
            "Deixar outros da rede acessarem",
            "Enviar a pasta por e-mail",
            "Copiar a pasta para o pen drive",
          ]),
          cards("Qual protocolo o Windows usa para compartilhar pastas?", [
            "SMB",
            "SMTP",
            "SNMP",
          ]),
          list("Qual destes é um caminho de rede no Windows?", [
            "\\\\PC05\\Trabalhos",
            "C:\\Trabalhos",
            "www.trabalhos.com",
          ]),
          list("No caminho \\\\PC05\\Trabalhos, o que é PC05?", [
            "O nome do computador",
            "O nome da pasta",
            "A senha",
          ]),
          list("O PC que compartilha a pasta foi desligado. O que acontece?", [
            "Ninguém acessa a pasta",
            "Tudo segue igual",
            "A pasta muda de PC",
          ]),
          list("Em \\\\PC05 dá erro, mas \\\\192.168.0.5 abre. O que falhou?", [
            "A busca pelo nome",
            "O cabo de rede",
            "A permissão da pasta",
          ]),
          cards("Qual perfil de rede usar para compartilhar em casa?", [
            "Rede privada",
            "Rede pública",
            "Modo avião",
          ]),
          list("Por que não compartilhar no Wi-Fi do shopping?", [
            "Desconhecidos podem acessar",
            "A pasta fica pesada",
            "O arquivo muda de nome",
          ]),
          list("O que é mapear uma unidade de rede?", [
            "Dar uma letra à pasta da rede",
            "Desenhar a planta da sala",
            "Medir o tamanho do disco",
          ]),
          list("Qual vantagem há em uma pasta única da turma?", [
            "Todos usam a mesma versão",
            "Cada um tem uma cópia diferente",
            "Não precisa de rede",
          ]),
        ],
      },
      {
        title: "Permissões de acesso",
        summary: [
          "Leitura: só abrir e copiar. Alteração: também mudar e apagar. Controle total: ainda muda as permissões.",
          "Dê só o necessário para cada pessoa.",
          "No Windows valem as duas permissões, a do compartilhamento e a da pasta: fica a mais restrita.",
        ],
        questions: [
          cards(
            "O aluno pode abrir, mas não mudar o arquivo. Qual permissão ele tem?",
            ["Leitura", "Alteração", "Controle total"],
          ),
          cards(
            "O colega precisa editar o trabalho em grupo. Qual permissão dar?",
            ["Alteração", "Leitura", "Nenhuma"],
          ),
          list("Quem pode mudar as permissões da pasta?", [
            "Quem tem controle total",
            "Quem tem leitura",
            "Qualquer visitante",
          ]),
          cards(
            "Compartilhamento: leitura. Pasta: controle total. O que vale pela rede?",
            ["Leitura", "Controle total", "Alteração"],
          ),
          list("Qual é a regra de ouro das permissões?", [
            "Dar só o necessário",
            "Dar tudo a todos",
            "Não dar a ninguém",
          ]),
          list('O que há de errado em "Todos: controle total"?', [
            "Qualquer um pode apagar tudo",
            "Ninguém consegue abrir",
            "A pasta fica invisível",
          ]),
          cards("O professor publica a apostila. Qual permissão dar à turma?", [
            "Leitura",
            "Controle total",
            "Alteração",
          ]),
          list('Aparece "Acesso negado". O que verificar?', [
            "A permissão do usuário",
            "O endereço do gateway",
            "O canal do Wi-Fi",
          ]),
          list("Por que usar contas com senha no compartilhamento?", [
            "Para saber quem acessa",
            "Para deixar mais lento",
            "Para gastar menos espaço",
          ]),
          list(
            "Um funcionário saiu da empresa. O que fazer com o acesso dele?",
            ["Remover", "Deixar como está", "Passar a senha a outro"],
          ),
        ],
      },
      {
        title: "Compartilhar impressora",
        summary: [
          "A impressora pode ser ligada por USB a um PC que a compartilha, ou direto na rede.",
          "Pelo PC: ele precisa estar ligado. Direto na rede: ela tem seu próprio IP.",
          "A fila guarda os documentos na ordem de chegada. O driver ensina o PC a usar a impressora.",
        ],
        questions: [
          list(
            "Impressora USB em um PC compartilhado. O que precisa estar ligado?",
            [
              "A impressora e esse PC",
              "Só a impressora",
              "Todos os PCs da sala",
            ],
          ),
          list("Qual é a vantagem da impressora ligada direto na rede?", [
            "Não depende de um PC",
            "Não usa papel",
            "Não precisa de energia",
          ]),
          list("O que é o driver da impressora?", [
            "Programa que ensina o PC a usá-la",
            "Fila com os documentos em espera",
            "Cabo que liga a impressora ao PC",
          ]),
          list("O que é a fila de impressão?", [
            "Documentos esperando a vez",
            "Pessoas na copiadora",
            "Folhas na bandeja",
          ]),
          list("A fila travou com um documento. O que tentar?", [
            "Cancelar esse documento",
            "Comprar outra impressora",
            "Trocar o monitor",
          ]),
          list("O que é a impressora padrão?", [
            "A escolhida automaticamente",
            "A mais barata",
            "A que só imprime em preto",
          ]),
          list("A impressora de rede mudou de IP. O que acontece?", [
            "O PC deixa de encontrá-la",
            "Ela imprime colorido",
            "O papel acaba",
          ]),
          list("Como evitar que o IP da impressora mude?", [
            "IP fixo ou reserva no DHCP",
            "Desligar e ligar todo dia",
            "Trocar o nome da impressora",
          ]),
          list("Três salas usam uma impressora. Qual é o ganho?", [
            "Economia de equipamento",
            "Mais cabos soltos",
            "Mais ruído na rede",
          ]),
          list("Só um PC não imprime e os outros sim. Onde procurar?", [
            "No driver desse PC",
            "No cartucho de tinta",
            "No IP da impressora",
          ]),
        ],
      },
      {
        title: "DAS, NAS e SAN",
        summary: [
          "DAS: disco ligado direto em um computador. Exemplo: HD externo.",
          "NAS: aparelho de armazenamento ligado na rede, que compartilha pastas.",
          "SAN: rede própria e rápida só para discos, usada em grandes empresas.",
        ],
        questions: [
          cards("O HD externo ligado no USB é qual tipo?", [
            "DAS",
            "NAS",
            "SAN",
          ]),
          cards(
            "Um aparelho com discos ligado ao roteador, com pastas da família. Qual tipo?",
            ["NAS", "DAS", "SAN"],
          ),
          cards(
            "Um banco tem uma rede só de discos para seus servidores. Qual tipo?",
            ["SAN", "DAS", "NAS"],
          ),
          cards("O que significa o N no começo de NAS?", [
            "Rede (network)",
            "Novo",
            "Nuvem",
          ]),
          cards("O que significa o D de DAS?", ["Direto", "Digital", "Disco"]),
          cards("Qual é o mais caro e complexo?", ["SAN", "NAS", "DAS"]),
          cards(
            "Um escritório com 8 pessoas quer uma pasta comum sempre ligada. O que usar?",
            ["NAS", "DAS", "SAN"],
          ),
          cards("Qual entrega arquivos e pastas pela rede?", [
            "NAS",
            "DAS",
            "SAN",
          ]),
          cards(
            "Qual entrega blocos de disco, como se fosse um disco local do servidor?",
            ["SAN", "NAS", "FTP"],
          ),
          list("O RAID 1 do NAS copia tudo em dois discos. Para que serve?", [
            "Continuar se um disco falhar",
            "Dobrar a velocidade da internet",
            "Apagar arquivos velhos",
          ]),
        ],
      },
      {
        title: "Armazenamento em nuvem",
        summary: [
          "Na nuvem, os arquivos ficam em servidores de uma empresa e são acessados pela internet.",
          "Exemplos: Google Drive, Dropbox, iCloud Drive e OneDrive.",
          "O Amazon Cloud Drive foi encerrado no fim de 2023. O Amazon Photos continua.",
        ],
        questions: [
          list("O que é armazenar na nuvem?", [
            "Guardar em servidores pela internet",
            "Guardar em um HD externo por USB",
            "Guardar em um NAS dentro de casa",
          ]),
          cards("Qual serviço de nuvem é da Apple?", [
            "iCloud Drive",
            "Google Drive",
            "OneDrive",
          ]),
          cards("Qual serviço já vem com a conta do Gmail?", [
            "Google Drive",
            "Dropbox",
            "iCloud Drive",
          ]),
          list("O que aconteceu com o Amazon Cloud Drive?", [
            "Foi encerrado",
            "Virou o Dropbox",
            "Foi vendido à Apple",
          ]),
          list("Qual é uma vantagem da nuvem?", [
            "Acessar de vários aparelhos",
            "Funcionar sem conta",
            "Nunca precisar de senha",
          ]),
          list("Qual é um ponto fraco da nuvem?", [
            "Depende da internet",
            "Só guarda textos",
            "Ocupa a mesa toda",
          ]),
          list("O que é sincronizar?", [
            "Manter os arquivos iguais nos aparelhos",
            "Apagar os arquivos antigos sozinho",
            "Compactar os arquivos para caber mais",
          ]),
          list(
            "Você apagou um arquivo de uma pasta sincronizada. E na nuvem?",
            ["Ele também é apagado", "Ele fica para sempre", "Ele vira foto"],
          ),
          list("O que protege a conta mesmo se a senha vazar?", [
            "Verificação em duas etapas",
            "Usar a mesma senha em tudo",
            "Compartilhar por link",
          ]),
          list(
            'Compartilhar "com qualquer pessoa que tenha o link" é arriscado para quê?',
            ["Documentos pessoais", "Cartaz da festa", "Cardápio público"],
          ),
        ],
      },
    ],
  },
  {
    title: "Unidade 14 · Servidor web, FTP e banco de dados",
    description: "Aulas 52 a 60",
    goal: "Entender o que é um servidor e praticar com páginas, arquivos e bancos de dados.",
    lessons: [
      {
        title: "O que é um servidor",
        summary: [
          "Servidor é o computador ou programa que oferece um serviço. Cliente é quem pede.",
          "Um mesmo computador pode ter vários serviços, cada um em sua porta.",
          "Costuma ficar ligado sempre, com cópia de segurança e nobreak.",
        ],
        questions: [
          list("O que é um servidor?", [
            "Quem oferece um serviço na rede",
            "Quem pede um serviço na rede",
            "Quem liga duas redes diferentes",
          ]),
          list("O que é um cliente?", [
            "Quem pede um serviço",
            "Quem guarda os dados de todos",
            "Quem fabrica a rede",
          ]),
          cards("Ao abrir um site no celular, quem é o cliente?", [
            "O celular",
            "O site",
            "O roteador",
          ]),
          list("Um PC comum pode ser servidor?", [
            "Sim, com o programa certo",
            "Não, só máquinas enormes",
            "Só se for da Apple",
          ]),
          list("Um computador pode oferecer página e FTP juntos?", [
            "Sim, em portas diferentes",
            "Não, só um serviço",
            "Só em dias alternados",
          ]),
          list("Por que um servidor fica ligado sempre?", [
            "O serviço é pedido a qualquer hora",
            "Ele perde os dados se desligar",
            "Ele troca de IP ao ser desligado",
          ]),
          list("Para que serve o nobreak?", [
            "Manter ligado na falta de energia",
            "Fazer cópia dos arquivos",
            "Resfriar o servidor",
          ]),
          cards("O que não pode faltar em um servidor importante?", [
            "Backup",
            "Caixa de som",
            "Papel de parede",
          ]),
          list("Por que o servidor deve ter IP fixo?", [
            "Para ser achado sempre",
            "Para ser mais bonito",
            "Para não ter senha",
          ]),
          list("O que é virtualização?", [
            "Vários servidores em uma máquina",
            "Uma cópia de segurança na nuvem",
            "Uma rede separada no switch",
          ]),
        ],
      },
      {
        title: "Servidor web",
        summary: [
          "Guarda o site e entrega as páginas ao navegador, por HTTP ou HTTPS.",
          "Programas conhecidos: Apache, Nginx e IIS.",
          "Portas: 80 e 443.",
        ],
        questions: [
          list("O que o servidor web faz?", [
            "Entrega páginas ao navegador",
            "Traduz nomes em endereços",
            "Guarda e envia e-mails",
          ]),
          cards("Qual destes é um programa de servidor web?", [
            "Apache",
            "Excel",
            "Chrome",
          ]),
          cards("Qual destes também é um servidor web?", [
            "Nginx",
            "Outlook",
            "Paint",
          ]),
          cards("Qual servidor web é da Microsoft?", [
            "IIS",
            "Apache",
            "Nginx",
          ]),
          cards("Quais portas o servidor web usa?", [
            "80 e 443",
            "21 e 22",
            "25 e 110",
          ]),
          list("Como o navegador pede a página?", [
            "Com uma requisição HTTP",
            "Com uma mensagem SMTP",
            "Com um pedido de eco ICMP",
          ]),
          list("O que é um site estático?", [
            "A página já está pronta em arquivo",
            "A página muda a cada usuário",
            "A página não abre",
          ]),
          list("O que é um site dinâmico?", [
            "O servidor monta a página na hora",
            "A página já está pronta em arquivo",
            "A página só abre no computador",
          ]),
          list("O que o certificado digital permite?", [
            "Usar HTTPS",
            "Usar cabo Cat6",
            "Usar FTP sem senha",
          ]),
          list(
            "Muita gente acessa o site e ele cai. Qual é a causa provável?",
            ["Servidor sobrecarregado", "Navegador colorido", "Falta de papel"],
          ),
        ],
      },
      {
        title: "Servidor web na prática",
        summary: [
          "Pacotes como o XAMPP instalam o Apache pronto para estudo.",
          "No XAMPP, o site fica na pasta htdocs. O arquivo inicial é o index.",
          "Teste em http://localhost. Outro PC da rede usa o IP do servidor.",
        ],
        questions: [
          cards("O que o XAMPP instala para o servidor web?", [
            "Apache",
            "Word",
            "Photoshop",
          ]),
          cards("Em qual pasta do XAMPP ficam os sites?", [
            "htdocs",
            "Downloads",
            "Imagens",
          ]),
          cards("Qual arquivo abre primeiro em um site?", [
            "index.html",
            "final.html",
            "foto.png",
          ]),
          cards("Qual endereço testa o site no próprio computador?", [
            "http://localhost",
            "http://8.8.8.8",
            "http://gateway",
          ]),
          list("O servidor tem IP 192.168.0.30. O que o colega digita?", [
            "http://192.168.0.30",
            "http://localhost",
            "http://127.0.0.1",
          ]),
          list("Por que o colega não usa localhost?", [
            "Abriria o PC dele mesmo",
            "É proibido na escola",
            "Só funciona no celular",
          ]),
          list("O Apache não inicia: a porta 80 está ocupada. O que houve?", [
            "Outro programa usa a porta 80",
            "O cabo está solto",
            "O site tem muitas fotos",
          ]),
          list(
            "O arquivo está em htdocs/turma/index.html. Qual é o endereço?",
            [
              "http://localhost/turma",
              "http://localhost/htdocs",
              "http://turma/localhost",
            ],
          ),
          list("Abre no servidor, mas não nos outros PCs. O que verificar?", [
            "O firewall do servidor",
            "A cor da página",
            "O mouse do servidor",
          ]),
          list("O endereço dá erro 404. O que conferir?", [
            "O nome e a pasta do arquivo",
            "A energia do prédio",
            "O papel da impressora",
          ]),
        ],
      },
      {
        title: "Servidor FTP",
        summary: [
          "Guarda arquivos para envio (upload) e retirada (download).",
          "Cada usuário tem senha, pasta e permissões. O modo anônimo dispensa conta própria.",
          "FileZilla tem versão servidor e versão cliente. Prefira conexão segura.",
        ],
        questions: [
          list("Para que serve um servidor FTP?", [
            "Enviar e retirar arquivos",
            "Traduzir nomes de sites",
            "Entregar IPs",
          ]),
          cards("Qual programa é muito usado com FTP?", [
            "FileZilla",
            "Paint",
            "PowerPoint",
          ]),
          list("Quais dados o cliente FTP pede para conectar?", [
            "Servidor, usuário, senha e porta",
            "Máscara, gateway, MAC e canal",
            "SSID, senha do Wi-Fi e canal",
          ]),
          cards("Qual é a porta padrão de controle?", ["21", "80", "53"]),
          list("O que é FTP anônimo?", [
            "Acesso sem conta própria",
            "Acesso com nome falso no crachá",
            "Acesso só à noite",
          ]),
          cards("Enviar o site do seu PC para a hospedagem é o quê?", [
            "Upload",
            "Download",
            "Backup",
          ]),
          cards("O usuário só pode baixar. Qual permissão ele tem?", [
            "Leitura",
            "Escrita",
            "Exclusão",
          ]),
          list(
            "Ao instalar o servidor FTP, o que criar primeiro para testar?",
            [
              "Um usuário com senha e pasta",
              "Uma tabela no banco de dados",
              "Uma página index.html",
            ],
          ),
          list('"Falha de autenticação" indica o quê?', [
            "Usuário ou senha errados",
            "Pasta sem espaço livre",
            "Servidor desligado",
          ]),
          list("Como proteger a senha no FTP?", [
            "Usar FTPS ou SFTP",
            "Usar senha curta",
            "Usar porta 21 duas vezes",
          ]),
        ],
      },
      {
        title: "Servidor de banco de dados",
        summary: [
          "Guarda dados organizados em tabelas e responde a muitos programas ao mesmo tempo.",
          "Exemplos: MySQL, PostgreSQL, SQL Server e Oracle.",
          "A linguagem das consultas é o SQL. Porta padrão do MySQL: 3306.",
        ],
        questions: [
          list("O que o servidor de banco de dados faz?", [
            "Guarda e entrega dados organizados",
            "Entrega endereços IP",
            "Imprime relatórios sozinho",
          ]),
          cards("Qual destes é um banco de dados?", [
            "MySQL",
            "Apache",
            "FileZilla",
          ]),
          cards("Qual destes também é um banco de dados?", [
            "PostgreSQL",
            "Nginx",
            "Firefox",
          ]),
          cards("Qual linguagem consulta o banco?", ["SQL", "HTML", "HTTP"]),
          cards("Como os dados ficam no banco relacional?", [
            "Em tabelas",
            "Em fotos",
            "Em cabos",
          ]),
          cards("Qual é a porta padrão do MySQL?", ["3306", "80", "22"]),
          cards("No XAMPP, qual página ajuda a usar o banco?", [
            "phpMyAdmin",
            "index.html",
            "htdocs",
          ]),
          list("Quem deve falar direto com o banco em um site?", [
            "O servidor do site",
            "Qualquer visitante",
            "O roteador da rua",
          ]),
          list("O que este comando faz?\nSELECT nome FROM alunos;", [
            "Mostra os nomes dos alunos",
            "Apaga os alunos",
            "Cria um aluno",
          ]),
          list("Por que não deixar o banco aberto para a internet?", [
            "Invasores podem tentar entrar",
            "O banco para de aceitar SQL",
            "As tabelas viram páginas",
          ]),
        ],
      },
    ],
  },
  {
    title: "Unidade 15 · Outros tipos de servidores",
    description: "Aulas 61 a 63",
    goal: "Saber para que serve cada servidor e escolher o certo para cada situação.",
    lessons: [
      {
        title: "Servidor DHCP",
        summary: [
          "Entrega IP, máscara, gateway e DNS a quem entra na rede.",
          "São 4 mensagens (DORA): descobrir, oferecer, pedir e confirmar.",
          "Escopo é a faixa de IPs que ele pode entregar. Cada IP é emprestado por um tempo.",
        ],
        questions: [
          list("O que o servidor DHCP entrega?", [
            "IP, máscara, gateway e DNS",
            "Usuário, senha e pasta",
            "Páginas, fotos e vídeos",
          ]),
          cards("Quantas mensagens tem a conversa do DHCP?", ["4", "2", "7"]),
          list("Qual é a primeira mensagem do DHCP?", [
            "Descobrir (Discover)",
            "Confirmar (Ack)",
            "Oferecer (Offer)",
          ]),
          list("Qual é a última mensagem do DHCP?", [
            "Confirmar (Ack)",
            "Pedir (Request)",
            "Descobrir (Discover)",
          ]),
          list("O que é o escopo do DHCP?", [
            "A faixa de IPs disponível",
            "O prazo de uso de cada IP",
            "A lista de sites liberados",
          ]),
          list("O que é o tempo de concessão (lease)?", [
            "Prazo do IP emprestado",
            "Tempo para ligar o PC",
            "Horário da aula",
          ]),
          cards(
            "O escopo vai de 192.168.0.100 a 192.168.0.149. Quantos IPs há?",
            ["50", "49", "149"],
          ),
          list("O escopo tem 50 IPs e chegaram 60 celulares. O que ocorre?", [
            "10 ficam sem IP",
            "Todos dividem o mesmo IP",
            "A internet dobra",
          ]),
          list(
            "Há dois servidores DHCP sem controle na rede. Qual é o risco?",
            ["IPs e gateways errados", "Dobro de velocidade", "Mais segurança"],
          ),
          cards("Em casa, qual aparelho faz o papel de DHCP?", [
            "Roteador",
            "Impressora",
            "Televisão",
          ]),
        ],
      },
      {
        title: "Servidor de arquivos e de impressão",
        summary: [
          "Servidor de arquivos: guarda os documentos em um só lugar, com permissões.",
          "Servidor de impressão: recebe os pedidos, organiza a fila e controla o uso.",
          "Exemplos: Windows Server e Samba (no Linux).",
        ],
        questions: [
          list("O que o servidor de arquivos faz?", [
            "Guarda os documentos da equipe",
            "Filtra os sites que a equipe visita",
            "Entrega IP para a equipe",
          ]),
          list("O que o servidor de impressão faz?", [
            "Organiza a fila de impressão",
            "Guarda os e-mails da equipe",
            "Copia os dados todo dia",
          ]),
          cards("Qual programa compartilha pastas do Linux com o Windows?", [
            "Samba",
            "Apache",
            "MySQL",
          ]),
          list("Qual é a vantagem de centralizar os arquivos?", [
            "Fazer o backup em um lugar só",
            "Ter várias versões soltas",
            "Dispensar senhas",
          ]),
          list("A direção quer limitar as páginas por setor. O que usar?", [
            "Servidor de impressão",
            "Servidor DNS",
            "Servidor DHCP",
          ]),
          cards("Cada setor deve ver só a própria pasta. O que configurar?", [
            "Permissões",
            "Porta 80",
            "Cabo cruzado",
          ]),
          list("O que é cota de disco?", [
            "Limite de espaço por usuário",
            "Número de discos do servidor",
            "Tempo de uso do computador",
          ]),
          cards(
            "O servidor de arquivos queimou e não havia cópia. O que faltou?",
            ["Backup", "Mais usuários", "Um hub"],
          ),
          list("Quem mandou imprimir 200 folhas? Onde ver?", [
            "No registro do servidor de impressão",
            "Na tabela de nomes do servidor DNS",
            "Na lista de IPs do servidor DHCP",
          ]),
          cards("O NAS do escritório faz papel de qual servidor?", [
            "Arquivos",
            "E-mail",
            "Proxy",
          ]),
        ],
      },
      {
        title: "Servidor DNS e servidor de e-mail",
        summary: [
          "Servidor DNS guarda registros: A (IPv4), AAAA (IPv6), MX (e-mail) e CNAME (apelido).",
          "Servidor de e-mail envia por SMTP e entrega por IMAP ou POP3.",
          "Exemplos de e-mail: Postfix e Exchange.",
        ],
        questions: [
          list("O que o servidor DNS responde?", [
            "O IP de um nome",
            "A senha de um usuário",
            "O tamanho de um arquivo",
          ]),
          cards("Qual registro liga o nome ao IPv4?", ["A", "MX", "CNAME"]),
          cards("Qual registro liga o nome ao IPv6?", ["AAAA", "A", "MX"]),
          cards("Qual registro indica o servidor de e-mail?", [
            "MX",
            "AAAA",
            "CNAME",
          ]),
          cards("Qual registro cria um apelido para outro nome?", [
            "CNAME",
            "A",
            "MX",
          ]),
          cards("Qual destes é um servidor de e-mail?", [
            "Postfix",
            "MySQL",
            "Nginx",
          ]),
          cards("Um servidor manda o e-mail para outro usando o quê?", [
            "SMTP",
            "POP3",
            "FTP",
          ]),
          list("Como fica o caminho do e-mail?", [
            "SMTP na ida, IMAP na leitura",
            "IMAP na ida, SMTP na leitura",
            "FTP na ida e na volta",
          ]),
          cards(
            "Todos perderam o acesso por nome, mas o IP funciona. Qual servidor parou?",
            ["DNS", "Impressão", "E-mail"],
          ),
          list("O que o filtro antispam faz?", [
            "Separa mensagens indesejadas",
            "Aumenta o espaço do disco",
            "Traduz os e-mails",
          ]),
        ],
      },
      {
        title: "Servidor de backup e servidor proxy",
        summary: [
          "Backup: copia os dados para recuperar depois. Regra 3-2-1: 3 cópias, 2 mídias, 1 fora do local.",
          "Completo copia tudo. Incremental copia só o que mudou desde a última cópia.",
          "Proxy fica no meio do caminho: filtra sites, registra acessos e guarda cópias (cache).",
        ],
        questions: [
          list("Para que serve o backup?", [
            "Recuperar dados perdidos",
            "Acelerar a internet",
            "Dividir a tela",
          ]),
          list("Na regra 3-2-1, o que é o 1?", [
            "Uma cópia fora do local",
            "Uma senha",
            "Um computador",
          ]),
          list("Na regra 3-2-1, o que é o 3?", [
            "Três cópias dos dados",
            "Três usuários",
            "Três senhas",
          ]),
          cards("Qual backup copia só o que mudou desde a última cópia?", [
            "Incremental",
            "Completo",
            "Nenhum",
          ]),
          list("Como saber se o backup funciona?", [
            "Testando a recuperação",
            "Olhando o tamanho da caixa",
            "Esperando dar problema",
          ]),
          list("O backup fica no mesmo HD dos dados. Qual é o erro?", [
            "Se o HD falhar, perde tudo",
            "O backup fica muito lento",
            "Não há erro, é o certo",
          ]),
          list("O que o servidor proxy faz?", [
            "Fica entre o usuário e a internet",
            "Entrega IPs aos celulares",
            "Guarda e-mails",
          ]),
          cards(
            "A escola quer bloquear redes sociais e ver os acessos. O que usar?",
            ["Proxy", "DHCP", "Impressão"],
          ),
          list("Por que o cache do proxy economiza internet?", [
            "Guarda o que já foi baixado",
            "Desliga os computadores",
            "Diminui as fotos",
          ]),
          cards("Qual programa é um proxy conhecido?", [
            "Squid",
            "Samba",
            "Postfix",
          ]),
        ],
      },
      {
        title: "Servidor em nuvem e revisão",
        summary: [
          "Servidor em nuvem: alugado pela internet, sem comprar a máquina.",
          "Paga-se pelo uso e aumenta quando precisa. Exemplos: AWS, Azure e Google Cloud.",
          "IaaS: máquina. PaaS: ambiente pronto para programar. SaaS: programa pronto.",
        ],
        questions: [
          list("O que é um servidor em nuvem?", [
            "Um servidor alugado pela internet",
            "Um servidor comprado e guardado na sala",
            "Um disco externo da empresa",
          ]),
          list("Qual é uma vantagem do servidor em nuvem?", [
            "Aumentar a capacidade rápido",
            "Funcionar sem internet",
            "Não ter custo nunca",
          ]),
          cards("Qual destes oferece servidores em nuvem?", [
            "AWS",
            "Paint",
            "Bluetooth",
          ]),
          cards("O Gmail usado no navegador é exemplo de quê?", [
            "SaaS",
            "IaaS",
            "DAS",
          ]),
          cards("Alugar uma máquina virtual vazia é exemplo de quê?", [
            "IaaS",
            "SaaS",
            "NFC",
          ]),
          list("O que a nuvem cobra em geral?", [
            "O que foi usado",
            "O peso do servidor",
            "A cor do site",
          ]),
          cards("Os celulares não recebem IP. Qual servidor verificar?", [
            "DHCP",
            "FTP",
            "E-mail",
          ]),
          cards("A equipe precisa de uma pasta comum. Qual servidor?", [
            "Arquivos",
            "DNS",
            "Proxy",
          ]),
          cards("O site da escola precisa ficar no ar. Qual servidor?", [
            "Web",
            "Impressão",
            "DHCP",
          ]),
          cards(
            "O arquivo foi apagado ontem por engano. Qual servidor ajuda?",
            ["Backup", "Proxy", "DNS"],
          ),
        ],
      },
    ],
  },
  {
    title: "Unidade 16 · Cálculo de sub-redes",
    description: "Aulas 64 a 67",
    goal: "Dividir uma rede em partes menores e calcular máscara, hosts, rede e broadcast.",
    lessons: [
      {
        title: "Por que dividir a rede",
        summary: [
          "Sub-rede é um pedaço de uma rede maior.",
          "Dividir organiza os setores, reduz o broadcast e melhora a segurança.",
          "Para dividir, pega-se bits emprestados da parte de host.",
        ],
        questions: [
          list("O que é uma sub-rede?", [
            "Uma parte de uma rede maior",
            "Uma rede debaixo da terra",
            "Uma rede sem endereço",
          ]),
          list("Qual é uma vantagem de dividir a rede?", [
            "Menos broadcast por parte",
            "Mais IPs do que antes",
            "Dispensar o roteador",
          ]),
          cards("De onde vêm os bits da sub-rede?", [
            "Da parte de host",
            "Do endereço MAC",
            "Do gateway",
          ]),
          cards(
            "Ao criar mais sub-redes, o que acontece com os hosts de cada uma?",
            ["Diminuem", "Aumentam", "Não mudam"],
          ),
          cards(
            "Cada bit emprestado multiplica o número de sub-redes por quanto?",
            ["2", "8", "10"],
          ),
          cards("Com 1 bit emprestado, quantas sub-redes há?", ["2", "1", "4"]),
          cards("Com 2 bits emprestados, quantas sub-redes há?", [
            "4",
            "2",
            "3",
          ]),
          cards("Com 3 bits emprestados, quantas sub-redes há?", [
            "8",
            "6",
            "3",
          ]),
          cards("O que é preciso para duas sub-redes conversarem?", [
            "Um roteador",
            "Um hub",
            "Um cabo USB",
          ]),
          list(
            "A escola quer separar direção, professores e alunos. O que fazer?",
            [
              "Uma sub-rede para cada",
              "Um computador para todos",
              "Um mesmo IP para todos",
            ],
          ),
        ],
      },
      {
        title: "Prefixo e máscara",
        summary: [
          "A barra mostra quantos bits são de rede. /24 = 255.255.255.0.",
          "/25 = 128, /26 = 192, /27 = 224, /28 = 240, /29 = 248, /30 = 252 no último número.",
          "Bits de host = 32 - prefixo.",
        ],
        questions: [
          cards("Qual é a máscara de /25?", [
            "255.255.255.128",
            "255.255.255.192",
            "255.255.255.0",
          ]),
          cards("Qual é a máscara de /26?", [
            "255.255.255.192",
            "255.255.255.128",
            "255.255.255.224",
          ]),
          cards("Qual é a máscara de /27?", [
            "255.255.255.224",
            "255.255.255.240",
            "255.255.255.192",
          ]),
          cards("Qual é a máscara de /28?", [
            "255.255.255.240",
            "255.255.255.224",
            "255.255.255.248",
          ]),
          cards("Qual é a máscara de /30?", [
            "255.255.255.252",
            "255.255.255.248",
            "255.255.255.254",
          ]),
          cards("Qual é o prefixo de 255.255.255.248?", ["/29", "/28", "/30"]),
          cards("Qual é o prefixo de 255.255.255.224?", ["/27", "/26", "/28"]),
          cards("Quantos bits de host tem um /24?", ["8", "24", "16"]),
          cards("Quantos bits de host tem um /27?", ["5", "27", "3"]),
          cards("Quantos bits de host tem um /30?", ["2", "30", "4"]),
        ],
      },
      {
        title: "Quantos hosts cabem",
        summary: [
          "Hosts válidos = 2 elevado aos bits de host, menos 2.",
          "Tiramos 2 porque o primeiro é a rede e o último é o broadcast.",
          "/24: 254. /25: 126. /26: 62. /27: 30. /28: 14. /29: 6. /30: 2.",
        ],
        questions: [
          cards("Quantos hosts válidos cabem em um /24?", [
            "254",
            "256",
            "255",
          ]),
          cards("Quantos hosts válidos cabem em um /25?", ["126", "128", "62"]),
          cards("Quantos hosts válidos cabem em um /26?", ["62", "64", "30"]),
          cards("Quantos hosts válidos cabem em um /27?", ["30", "32", "14"]),
          cards("Quantos hosts válidos cabem em um /28?", ["14", "16", "30"]),
          cards("Quantos hosts válidos cabem em um /29?", ["6", "8", "14"]),
          cards("Quantos hosts válidos cabem em um /30?", ["2", "4", "6"]),
          list("Por que se tira 2 da conta?", [
            "Rede e broadcast não vão em aparelhos",
            "Dois hosts são reserva da escola",
            "O roteador usa os dois",
          ]),
          cards(
            "Um setor tem 25 computadores. Qual é a menor sub-rede que serve?",
            ["/27", "/28", "/26"],
          ),
          cards(
            "Um setor tem 40 computadores. Qual é a menor sub-rede que serve?",
            ["/26", "/27", "/25"],
          ),
        ],
      },
      {
        title: "O tamanho do bloco",
        summary: [
          "Bloco = 256 menos o último número da máscara.",
          "/26: 256 - 192 = 64. As redes começam em 0, 64, 128 e 192.",
          "/27 anda de 32 em 32. /28 anda de 16 em 16.",
        ],
        questions: [
          cards("Qual é o tamanho do bloco de um /25?", ["128", "64", "32"]),
          cards("Qual é o tamanho do bloco de um /26?", ["64", "32", "62"]),
          cards("Qual é o tamanho do bloco de um /27?", ["32", "16", "30"]),
          cards("Qual é o tamanho do bloco de um /28?", ["16", "14", "8"]),
          cards("Qual é o tamanho do bloco de um /29?", ["8", "6", "16"]),
          cards("A máscara termina em 224. Qual conta dá o bloco?", [
            "256 - 224",
            "224 - 2",
            "255 - 224",
          ]),
          cards("Em /26, quais são os inícios das redes?", [
            "0, 64, 128 e 192",
            "0, 62, 124 e 186",
            "1, 65, 129 e 193",
          ]),
          cards("Em /25, quais são os inícios das redes?", [
            "0 e 128",
            "0 e 64",
            "1 e 129",
          ]),
          cards("Em /27, qual rede vem depois da que começa em 64?", [
            "96",
            "80",
            "128",
          ]),
          cards("Em /28, qual rede vem depois da que começa em 32?", [
            "48",
            "40",
            "64",
          ]),
        ],
      },
      {
        title: "Achar rede e broadcast",
        summary: [
          "Rede: o maior início de bloco que não passa do IP.",
          "Broadcast: um antes do início da próxima rede.",
          "Exemplo: .70/26 está no bloco 64 a 127. Rede .64, broadcast .127, hosts .65 a .126.",
        ],
        questions: [
          cards("Qual é o endereço de rede de 192.168.1.70/26?", [
            "192.168.1.64",
            "192.168.1.0",
            "192.168.1.65",
          ]),
          cards("Qual é o broadcast de 192.168.1.70/26?", [
            "192.168.1.127",
            "192.168.1.128",
            "192.168.1.255",
          ]),
          cards("Qual é o endereço de rede de 192.168.1.200/25?", [
            "192.168.1.128",
            "192.168.1.192",
            "192.168.1.0",
          ]),
          cards("Qual é o broadcast de 192.168.1.20/25?", [
            "192.168.1.127",
            "192.168.1.255",
            "192.168.1.128",
          ]),
          cards("Qual é o endereço de rede de 192.168.0.50/27?", [
            "192.168.0.32",
            "192.168.0.48",
            "192.168.0.0",
          ]),
          cards("Qual é o broadcast de 192.168.0.50/27?", [
            "192.168.0.63",
            "192.168.0.64",
            "192.168.0.95",
          ]),
          cards("Qual é o endereço de rede de 10.0.0.37/28?", [
            "10.0.0.32",
            "10.0.0.36",
            "10.0.0.16",
          ]),
          cards("Qual é o broadcast de 10.0.0.37/28?", [
            "10.0.0.47",
            "10.0.0.48",
            "10.0.0.63",
          ]),
          cards("Qual é o primeiro host válido de 192.168.1.64/26?", [
            "192.168.1.65",
            "192.168.1.64",
            "192.168.1.1",
          ]),
          cards("Qual é o último host válido de 192.168.1.64/26?", [
            "192.168.1.126",
            "192.168.1.127",
            "192.168.1.128",
          ]),
        ],
      },
      {
        title: "Mesma rede ou não",
        summary: [
          "Ache o bloco de cada IP. Se for o mesmo, estão na mesma sub-rede.",
          "Na mesma sub-rede, falam direto. Em sub-redes diferentes, precisam de roteador.",
          "O gateway tem de estar no mesmo bloco do computador.",
        ],
        questions: [
          cards("192.168.1.10 e 192.168.1.50 usam /26. Estão na mesma rede?", [
            "Sim",
            "Não",
            "Só com roteador",
          ]),
          list("192.168.1.10 e 192.168.1.70 usam /26. Estão na mesma rede?", [
            "Não",
            "Sim",
            "Só se tiverem o mesmo MAC",
          ]),
          cards("192.168.1.10 e 192.168.1.70 usam /25. Estão na mesma rede?", [
            "Sim",
            "Não",
            "Só com VLAN",
          ]),
          list("192.168.1.100 e 192.168.1.130 usam /25. Estão na mesma rede?", [
            "Não",
            "Sim",
            "Só com cabo cruzado",
          ]),
          cards("10.0.0.33 e 10.0.0.62 usam /27. Estão na mesma rede?", [
            "Sim",
            "Não",
            "Só com firewall",
          ]),
          cards("10.0.0.30 e 10.0.0.33 usam /27. Estão na mesma rede?", [
            "Não",
            "Sim",
            "Só com DHCP",
          ]),
          cards("Um PC usa 192.168.1.70/26. Qual gateway serve?", [
            "192.168.1.65",
            "192.168.1.1",
            "192.168.1.129",
          ]),
          cards("Qual IP pode ir em um PC da rede 192.168.1.128/26?", [
            "192.168.1.150",
            "192.168.1.191",
            "192.168.1.200",
          ]),
          cards("Qual destes não pode ir em um PC, usando /26?", [
            "192.168.1.63",
            "192.168.1.62",
            "192.168.1.66",
          ]),
          cards(
            "Dois PCs no mesmo switch, em sub-redes diferentes, sem roteador. Eles se falam?",
            ["Não", "Sim", "Só pelo nome"],
          ),
        ],
      },
      {
        title: "Dividir na prática",
        summary: [
          "1. Veja quantas sub-redes ou hosts precisa. 2. Escolha o prefixo. 3. Ache o bloco. 4. Liste as redes.",
          "Em um /24: /25 dá 2 redes, /26 dá 4, /27 dá 8, /28 dá 16.",
          "Deixe folga para crescer.",
        ],
        questions: [
          cards("Quantas sub-redes /25 cabem em um /24?", ["2", "4", "1"]),
          cards("Quantas sub-redes /26 cabem em um /24?", ["4", "2", "8"]),
          cards("Quantas sub-redes /27 cabem em um /24?", ["8", "4", "16"]),
          cards("Quantas sub-redes /28 cabem em um /24?", ["16", "8", "14"]),
          cards("Quantas sub-redes /30 cabem em um /24?", ["64", "32", "62"]),
          cards(
            "Preciso de 4 sub-redes iguais a partir de um /24. Qual prefixo usar?",
            ["/26", "/25", "/28"],
          ),
          cards(
            "Preciso de 6 sub-redes iguais a partir de um /24. Qual prefixo usar?",
            ["/27", "/26", "/25"],
          ),
          cards(
            "Ligar dois roteadores entre si, só 2 IPs. Qual prefixo costuma ser usado?",
            ["/30", "/24", "/26"],
          ),
          cards(
            "Qual é a terceira sub-rede ao dividir assim?\n192.168.10.0/24 em blocos /26",
            ["192.168.10.128", "192.168.10.64", "192.168.10.192"],
          ),
          cards(
            "Qual divisão atende 4 setores com 50 PCs cada?\nRede: 192.168.10.0/24",
            ["4 redes /26", "8 redes /27", "2 redes /25"],
          ),
        ],
      },
    ],
  },
  {
    title: "Unidade 17 · Redes sem fio",
    description: "Aulas 68 a 75",
    goal: "Escolher padrão e canal, proteger o Wi-Fi e configurar roteador e access point.",
    lessons: [
      {
        title: "Padrões do Wi-Fi",
        summary: [
          "O Wi-Fi segue o padrão IEEE 802.11. Cada letra é uma geração.",
          "802.11n = Wi-Fi 4. 802.11ac = Wi-Fi 5. 802.11ax = Wi-Fi 6. 802.11be = Wi-Fi 7.",
          "Aparelhos novos e antigos conversam, mas na velocidade que os dois suportam.",
        ],
        questions: [
          cards("Qual é o padrão do Wi-Fi?", [
            "IEEE 802.11",
            "IEEE 802.3",
            "IEEE 802.1Q",
          ]),
          cards("O 802.11n é qual geração?", ["Wi-Fi 4", "Wi-Fi 5", "Wi-Fi 6"]),
          cards("O 802.11ac é qual geração?", [
            "Wi-Fi 5",
            "Wi-Fi 4",
            "Wi-Fi 7",
          ]),
          cards("O 802.11ax é qual geração?", [
            "Wi-Fi 6",
            "Wi-Fi 5",
            "Wi-Fi 4",
          ]),
          cards("Qual destes é o mais novo?", [
            "Wi-Fi 7",
            "Wi-Fi 6",
            "Wi-Fi 5",
          ]),
          list("Roteador Wi-Fi 6 e celular Wi-Fi 5. O que acontece?", [
            "Conectam no padrão do celular",
            "Não conectam",
            "O celular vira Wi-Fi 6",
          ]),
          list("Qual foi uma melhoria do Wi-Fi 6?", [
            "Atender muitos aparelhos juntos",
            "Alcançar quilômetros sem repetidor",
            "Dispensar o uso de senha",
          ]),
          list("O que é MIMO?", [
            "Usar várias antenas ao mesmo tempo",
            "Usar dois nomes para a mesma rede",
            "Usar a rede sem criptografia",
          ]),
          cards(
            "A internet é de 100 Mbps e o Wi-Fi suporta 1.000. Quanto chega da internet?",
            ["Até 100 Mbps", "1.000 Mbps", "1.100 Mbps"],
          ),
          list("O que é o SSID?", [
            "O nome da rede Wi-Fi",
            "A senha da rede",
            "O IP do roteador",
          ]),
        ],
      },
      {
        title: "Frequências: 2,4 GHz e 5 GHz",
        summary: [
          "2,4 GHz: vai mais longe e atravessa melhor a parede, mas é mais lenta e cheia.",
          "5 GHz: mais rápida e com mais canais, porém alcança menos.",
          "6 GHz: usada pelo Wi-Fi 6E e pelo Wi-Fi 7, com ainda menos alcance.",
        ],
        questions: [
          cards("Qual frequência alcança mais longe?", [
            "2,4 GHz",
            "5 GHz",
            "6 GHz",
          ]),
          cards("Entre 2,4 e 5 GHz, qual costuma ser mais rápida?", [
            "5 GHz",
            "2,4 GHz",
            "São iguais",
          ]),
          cards("O notebook está ao lado do roteador. Qual escolher?", [
            "5 GHz",
            "2,4 GHz",
            "Bluetooth",
          ]),
          cards(
            "A TV está longe, com duas paredes no meio. Qual tende a chegar melhor?",
            ["2,4 GHz", "5 GHz", "6 GHz"],
          ),
          list("Qual aparelho pode atrapalhar o 2,4 GHz?", [
            "Forno de micro-ondas",
            "Geladeira desligada",
            "Relógio de parede",
          ]),
          list("O que é um roteador dual band?", [
            "Trabalha em 2,4 e 5 GHz",
            "Tem duas senhas",
            "Usa dois cabos de força",
          ]),
          cards("Muitas lâmpadas e tomadas inteligentes só usam qual?", [
            "2,4 GHz",
            "5 GHz",
            "6 GHz",
          ]),
          list("A tomada inteligente não acha a rede de 5 GHz. O que fazer?", [
            "Usar a rede de 2,4 GHz",
            "Usar a rede de 6 GHz",
            "Mudar o DNS do roteador",
          ]),
          list("Quem usa a faixa de 6 GHz?", [
            "Wi-Fi 6E e Wi-Fi 7",
            "Wi-Fi 4",
            "Bluetooth do fone",
          ]),
          cards("Frequência maior costuma significar o quê?", [
            "Menos alcance",
            "Mais alcance",
            "Mesma área",
          ]),
        ],
      },
      {
        title: "Canais do Wi-Fi",
        summary: [
          "O canal é uma faixa dentro da frequência, como uma pista da estrada.",
          "Em 2,4 GHz, os canais que não se misturam são 1, 6 e 11.",
          "Canal mais largo dá mais velocidade, mas pega mais interferência.",
        ],
        questions: [
          list("O que é um canal de Wi-Fi?", [
            "Uma faixa dentro da frequência",
            "Um programa de TV",
            "Um cabo do roteador",
          ]),
          cards("Quais canais de 2,4 GHz não se misturam?", [
            "1, 6 e 11",
            "1, 2 e 3",
            "5, 6 e 7",
          ]),
          cards("O vizinho usa o canal 1 e outro usa o 6. Qual escolher?", [
            "11",
            "3",
            "6",
          ]),
          cards("Seu canal é o 3 e o do vizinho é o 1. O que ocorre?", [
            "Interferência",
            "Senha igual",
            "Mais alcance",
          ]),
          list("Por que o Wi-Fi fica lento em prédios?", [
            "Muitas redes no mesmo canal",
            "O elevador usa a senha",
            "O teto é alto",
          ]),
          list("Como descobrir o canal mais livre?", [
            "Com um app analisador de Wi-Fi",
            "Com o testador de cabos",
            "Com a calculadora",
          ]),
          list("O que faz o canal automático?", [
            "O roteador escolhe sozinho",
            "O canal muda a cada clique",
            "O Wi-Fi desliga",
          ]),
          cards("Em 2,4 GHz com muitos vizinhos, qual largura é melhor?", [
            "20 MHz",
            "40 MHz",
            "160 MHz",
          ]),
          cards(
            "Três access points na mesma escola, em 2,4 GHz. Quais canais usar?",
            ["1, 6 e 11", "6, 6 e 6", "1, 2 e 3"],
          ),
          cards("Qual frequência tem mais canais livres?", [
            "5 GHz",
            "2,4 GHz",
            "As duas têm 3",
          ]),
        ],
      },
      {
        title: "Segurança e criptografia no Wi-Fi",
        summary: [
          "WEP e WPA são antigos e fracos. Use WPA2 com AES ou, melhor, WPA3.",
          "Senha longa, diferente da de fábrica, e WPS desligado.",
          "Rede de visitantes separa os convidados dos seus aparelhos.",
        ],
        questions: [
          cards("Qual é a opção mais segura?", ["WPA3", "WEP", "WPA"]),
          cards("Qual padrão é antigo e fácil de quebrar?", [
            "WEP",
            "WPA2",
            "WPA3",
          ]),
          cards("O roteador não tem WPA3. O que escolher?", [
            "WPA2 com AES",
            "WEP",
            "Rede aberta",
          ]),
          cards("Qual criptografia o WPA2 deve usar?", ["AES", "TKIP", "WEP"]),
          list("Qual senha é mais forte?", [
            "Cajueiro-7-Azul-Lento",
            "12345678901234567890",
            "escolaescolaescola2027",
          ]),
          list("Por que desligar o WPS?", [
            "O PIN pode ser descoberto",
            "Ele gasta muita tinta",
            "Ele diminui o sinal",
          ]),
          list("Para que serve a rede de visitantes?", [
            "Isolar os convidados",
            "Dar mais velocidade a eles",
            "Dispensar o roteador",
          ]),
          list("Esconder o nome da rede (SSID) basta para proteger?", [
            "Não, ele ainda é descoberto",
            "Sim, ninguém acha",
            "Sim, vale mais que senha",
          ]),
          list("Trocar a senha do Wi-Fi não basta. Qual outra senha trocar?", [
            "A de administrador do roteador",
            "A da conta de e-mail da operadora",
            "A de bloqueio do celular",
          ]),
          list(
            'Uma rede "Wi-Fi Grátis" pede seu CPF e senha do e-mail. O que fazer?',
            [
              "Sair e não informar",
              "Informar só a senha",
              "Informar e trocar depois",
            ],
          ),
        ],
      },
      {
        title: "Configurar roteador e access point",
        summary: [
          "Entre no endereço do roteador pelo navegador, troque a senha de administrador, defina SSID, WPA2 ou WPA3 e canal.",
          "Access point (AP) leva o Wi-Fi de uma rede com cabo a outro lugar. Em geral, não faz NAT nem DHCP.",
          "Coloque no alto, no centro e longe de metal.",
        ],
        questions: [
          list("Como se entra na tela do roteador?", [
            "Pelo IP dele, no navegador",
            "Pelo Explorador de Arquivos",
            "Pelo cabo HDMI",
          ]),
          cards("Qual destes costuma ser o endereço do roteador?", [
            "192.168.0.1",
            "8.8.8.8",
            "255.255.255.0",
          ]),
          list("O que mudar primeiro no roteador novo?", [
            "A senha de administrador",
            "O endereço MAC da porta WAN",
            "O número de antenas",
          ]),
          list("Para que serve o access point?", [
            "Levar Wi-Fi a outro lugar da rede",
            "Trocar IP privado por público",
            "Traduzir nomes",
          ]),
          cards("Em qual porta entra o cabo da internet no roteador?", [
            "WAN",
            "LAN",
            "USB",
          ]),
          cards("Em qual porta se liga um computador ao roteador?", [
            "LAN",
            "WAN",
            "Energia",
          ]),
          cards("Roteador antigo vai virar AP. O que desligar nele?", [
            "O servidor DHCP",
            "O Wi-Fi",
            "A antena",
          ]),
          list("Qual é o melhor lugar para o roteador?", [
            "No alto e no centro da casa",
            "Dentro do armário de metal",
            "No chão, atrás da TV",
          ]),
          list(
            "Dois APs para andar pela escola sem reconectar. O que manter igual?",
            [
              "Nome da rede e senha",
              "O mesmo canal e o mesmo IP",
              "O mesmo endereço MAC",
            ],
          ),
          list("Esqueceu a senha de administrador. O que fazer?", [
            "Restaurar a configuração de fábrica",
            "Conectar pelo cabo na porta WAN",
            "Trocar o nome da rede Wi-Fi",
          ]),
        ],
      },
    ],
  },
  {
    title: "Unidade 18 · Internet das Coisas",
    description: "Aulas 76 a 80",
    goal: "Conhecer a IoT e seus usos na cidade, no governo, no transporte, na natureza e em casa.",
    lessons: [
      {
        title: "O que é Internet das Coisas",
        summary: [
          "IoT são objetos com sensores e conexão, que coletam dados e podem agir.",
          "Caminho: sensor coleta, rede envia, nuvem analisa, aparelho age ou avisa.",
          "Sensor mede. Atuador faz algo: liga, abre, gira.",
        ],
        questions: [
          list("O que é IoT?", [
            "Objetos conectados que trocam dados",
            "Um site de compras de objetos",
            "Um tipo de cabo",
          ]),
          list("Qual destes é um exemplo de IoT?", [
            "Relógio que envia os batimentos",
            "Caderno de capa dura",
            "Lâmpada comum",
          ]),
          list("O que o sensor faz?", [
            "Mede algo do ambiente",
            "Liga e desliga aparelhos",
            "Guarda dados na nuvem",
          ]),
          list("O que o atuador faz?", [
            "Executa uma ação",
            "Mede a temperatura",
            "Escreve relatórios",
          ]),
          cards("O sensor vê o solo seco e a bomba liga. Quem é o atuador?", [
            "A bomba",
            "O sensor",
            "O solo",
          ]),
          list("Qual é a ordem do caminho dos dados?", [
            "Coletar, enviar, analisar e agir",
            "Agir, analisar, enviar e coletar",
            "Enviar, agir, coletar e apagar",
          ]),
          cards("Qual protocolo leve é muito usado em IoT?", [
            "MQTT",
            "FTP",
            "POP3",
          ]),
          cards("Muitos objetos precisam de IP. Qual versão ajuda mais?", [
            "IPv6",
            "IPv4",
            "Classe C",
          ]),
          list("Qual é um risco da IoT?", [
            "Aparelho com senha de fábrica",
            "Aparelho com IPv6",
            "Sensor com bateria",
          ]),
          list("Qual placa é muito usada para aprender IoT?", [
            "ESP32",
            "Placa de vídeo",
            "Placa de trânsito",
          ]),
        ],
      },
      {
        title: "Cidades e economia inteligentes",
        summary: [
          "Cidade inteligente usa dados para melhorar os serviços: luz, trânsito, lixo e segurança.",
          "Economia inteligente usa tecnologia para produzir melhor e criar negócios.",
          "O objetivo é a vida das pessoas, não a tecnologia em si.",
        ],
        questions: [
          list("O que é uma cidade inteligente?", [
            "Usa dados para melhorar serviços",
            "Tem só prédios altos",
            "Tem uma rede Wi-Fi e nada mais",
          ]),
          list(
            "Um poste acende mais forte quando alguém passa. Qual é o ganho?",
            ["Economia de energia", "Mais lixo na rua", "Mais trânsito"],
          ),
          list("A lixeira avisa quando está cheia. O que melhora?", [
            "A rota do caminhão",
            "O sabor da comida",
            "A velocidade do Wi-Fi",
          ]),
          list("Qual é a meta principal de uma cidade inteligente?", [
            "Qualidade de vida",
            "Vender aparelhos",
            "Trocar os moradores",
          ]),
          list(
            "Uma fábrica com sensores percebe a falha antes da parada. Como se chama?",
            [
              "Manutenção preditiva",
              "Manutenção depois da quebra",
              "Broadcast",
            ],
          ),
          cards(
            "Um agricultor irriga só onde o solo está seco. O que ele economiza?",
            ["Água", "Sol", "Vento"],
          ),
          list("Qual é um exemplo de economia inteligente?", [
            "Loja que controla o estoque por sensores",
            "Loja que anota o fiado no caderno",
            "Loja que conta o estoque uma vez por ano",
          ]),
          cards(
            "O estoque avisa que o produto está acabando. Qual tecnologia pode ajudar?",
            ["RFID", "Cabo coaxial", "RARP"],
          ),
          list("Qual cuidado ter com câmeras espalhadas pela cidade?", [
            "Privacidade das pessoas",
            "Cor e modelo das câmeras",
            "Som alto durante a gravação",
          ]),
          list(
            "Um sensor detecta vazamento de água na rua. Qual é o resultado?",
            ["Conserto mais rápido", "Conta mais alta", "Mais buracos"],
          ),
        ],
      },
      {
        title: "População e governança inteligentes",
        summary: [
          "População inteligente: pessoas que sabem usar a tecnologia, aprendem e participam.",
          "Governança inteligente: serviços digitais, dados abertos e participação.",
          "Sem inclusão digital, parte da população fica de fora.",
        ],
        questions: [
          list("O que é uma população inteligente?", [
            "Usa a tecnologia para aprender e participar",
            "Compra sempre o celular mais novo da loja",
            "Deixa todas as decisões para os aplicativos",
          ]),
          list("O que é governança inteligente?", [
            "Governo com serviços digitais e transparência",
            "Governo que troca servidores por robôs",
            "Governo que guarda os dados em segredo",
          ]),
          list("Marcar consulta do posto pelo celular é exemplo de quê?", [
            "Serviço público digital",
            "Rede PAN",
            "Servidor FTP",
          ]),
          list("O que são dados abertos?", [
            "Dados públicos que todos podem consultar",
            "Dados pessoais que vazaram na internet",
            "Dados sem senha no celular",
          ]),
          list("Para que serve um portal da transparência?", [
            "Ver como o dinheiro público é usado",
            "Consultar as notas dos alunos",
            "Pagar as contas de água e luz",
          ]),
          list(
            "Um app permite avisar sobre um buraco na rua. O que ele promove?",
            ["Participação do cidadão", "Mais buracos", "Venda de asfalto"],
          ),
          list("O que é inclusão digital?", [
            "Acesso e preparo para usar a tecnologia",
            "Obrigar todos a usar a mesma rede social",
            "Trocar os livros por celulares",
          ]),
          list("Um idoso não consegue usar o app da prefeitura. O que ajuda?", [
            "Cursos e atendimento presencial",
            "Tirar o telefone da prefeitura",
            "Criar mais senhas",
          ]),
          cards("Qual lei protege os dados pessoais no Brasil?", [
            "LGPD",
            "CLT",
            "IEEE 802.3",
          ]),
          list("A prefeitura guarda dados de saúde. Qual é o dever dela?", [
            "Proteger e usar só para o fim certo",
            "Publicar tudo para ser transparente",
            "Repassar às farmácias da cidade",
          ]),
        ],
      },
      {
        title: "Mobilidade e meio ambiente inteligentes",
        summary: [
          "Mobilidade: semáforos que se ajustam, ônibus com GPS e vagas com sensores.",
          "Meio ambiente: sensores de ar, água, chuva e energia.",
          "Os dados permitem agir antes do problema crescer.",
        ],
        questions: [
          cards("O app mostra onde está o ônibus. O que o ônibus tem?", [
            "GPS e internet",
            "Cabo de rede",
            "Impressora",
          ]),
          list(
            "O semáforo muda o tempo conforme o movimento. Qual é o ganho?",
            [
              "Menos congestionamento",
              "Mais carros parados",
              "Mais poluição no ar",
            ],
          ),
          list("A vaga avisa que está livre. O que há nela?", [
            "Um sensor",
            "Um servidor de e-mail",
            "Um hub",
          ]),
          list("Um sensor mede o nível do rio. Para que serve?", [
            "Avisar sobre enchentes",
            "Medir a poluição do ar",
            "Controlar o trânsito",
          ]),
          list("Um sensor de fumaça e calor na mata serve para quê?", [
            "Descobrir incêndios cedo",
            "Medir a velocidade do vento no mar",
            "Ligar a TV",
          ]),
          list("O que um sensor de qualidade do ar mede?", [
            "A poluição",
            "O volume do som",
            "O peso dos carros",
          ]),
          list(
            "Bicicletas compartilhadas são liberadas pelo celular. É exemplo de quê?",
            ["Mobilidade inteligente", "Servidor de impressão", "Governança"],
          ),
          list("Painéis solares com medidor inteligente ajudam em quê?", [
            "Acompanhar a energia gerada",
            "Aumentar o sinal do Wi-Fi",
            "Limpar o ar da sala",
          ]),
          list(
            "Sensor no campo, longe, com pilha para anos. Qual rede combina?",
            [
              "LoRa, de longo alcance e baixo consumo",
              "Wi-Fi de 5 GHz, rápido e de curto alcance",
              "NFC, de poucos centímetros",
            ],
          ),
          list("O que pode ocorrer com o lixo eletrônico da IoT?", [
            "Poluir, se for descartado errado",
            "Virar adubo, se for enterrado",
            "Nada, ele não tem material tóxico",
          ]),
        ],
      },
      {
        title: "Vida e casa inteligentes",
        summary: [
          "Casa inteligente: luz, tomada, câmera e fechadura controladas pelo celular ou pela voz.",
          "Vida inteligente: saúde e segurança com relógios e sensores.",
          "Proteja: senha forte, atualização em dia e rede separada para os aparelhos.",
        ],
        questions: [
          list("Qual destes é um item de casa inteligente?", [
            "Lâmpada controlada pelo celular",
            "Lâmpada com interruptor comum",
            "Lanterna a pilha",
          ]),
          list("Para que serve uma assistente de voz na casa?", [
            "Dar comandos falando",
            "Limpar o chão sozinha",
            "Crimpar cabos",
          ]),
          list(
            "O relógio percebe uma queda e avisa a família. Qual área é essa?",
            ["Saúde e segurança", "Impressão", "Mobilidade"],
          ),
          list("Como proteger a câmera de casa?", [
            "Trocar a senha de fábrica",
            "Deixar a senha admin",
            "Publicar o endereço",
          ]),
          list("Por que atualizar os aparelhos inteligentes?", [
            "Corrige falhas de segurança",
            "Muda a cor deles",
            "Aumenta a conta de luz",
          ]),
          list("Por que pôr a IoT em uma rede separada?", [
            "Se um for invadido, o resto fica protegido",
            "Os aparelhos deixam de precisar de senha",
            "Os aparelhos passam a usar IP público",
          ]),
          list(
            "A internet caiu. O que pode acontecer com a lâmpada inteligente?",
            [
              "O controle de fora de casa para",
              "Ela perde a cor para sempre",
              "Ela passa a usar o Wi-Fi do vizinho",
            ],
          ),
          list('"Se escurecer, acenda a luz". O que é isso?', [
            "Uma automação",
            "Um backup",
            "Um protocolo de e-mail",
          ]),
          list("Antes de comprar uma câmera inteligente, o que conferir?", [
            "Se a marca oferece atualizações",
            "Se ela dispensa a troca de senha",
            "Se ela tem conector coaxial",
          ]),
          list(
            "O aplicativo da lâmpada pede acesso aos contatos. O que pensar?",
            [
              "Ele não precisa disso",
              "É obrigatório por lei",
              "Isso aumenta o brilho",
            ],
          ),
        ],
      },
      {
        title: "Revisão final de redes",
        summary: [
          "Você percorreu o caminho completo: cabos, camadas, protocolos, endereços, servidores, sub-redes, Wi-Fi e IoT.",
          "Para resolver problemas, comece de baixo: cabo, IP, gateway, DNS e serviço.",
          "Errou alguma? Volte à unidade do assunto e pratique de novo.",
        ],
        questions: [
          cards("Qual equipamento liga redes diferentes?", [
            "Roteador",
            "Switch",
            "Hub",
          ]),
          cards("Qual camada do OSI cuida do endereço IP?", [
            "Rede",
            "Enlace",
            "Física",
          ]),
          cards("Qual protocolo garante a entrega?", ["TCP", "UDP", "IP"]),
          cards("Quanto vale 11000000 em decimal?", ["192", "128", "224"]),
          cards("Qual serviço entrega IP automaticamente?", [
            "DHCP",
            "DNS",
            "FTP",
          ]),
          cards("Quantos hosts válidos cabem em um /27?", ["30", "32", "62"]),
          cards("Qual é o broadcast de 192.168.1.10/26?", [
            "192.168.1.63",
            "192.168.1.64",
            "192.168.1.255",
          ]),
          cards("Qual recurso separa setores no mesmo switch?", [
            "VLAN",
            "VPN",
            "NAT",
          ]),
          cards("Qual é a melhor segurança para o Wi-Fi?", [
            "WPA3",
            "WEP",
            "Rede aberta",
          ]),
          cards(
            "O que este teste indica?\nping 192.168.0.1  -> responde\nping 8.8.8.8      -> responde\nping site.com.br  -> falha",
            ["Problema de DNS", "Cabo solto", "Gateway errado"],
          ),
        ],
      },
    ],
  },
];
