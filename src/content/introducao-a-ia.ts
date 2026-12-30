import { cards, list, type Unit } from "./shared";

export const course = {
  title: "Introdução à Inteligência Artificial",
  imageSrc: "/ia/curso.svg",
};

// Follows the 40 classes of the subject plan
export const units: Unit[] = [
  {
    title: "Unidade 1 · Fundamentos da Inteligência Artificial",
    description: "Aulas 1 a 4",
    goal: "Entender o que é IA, separar IA de automação e reconhecer onde ela aparece no dia a dia.",
    lessons: [
      {
        title: "O que é Inteligência Artificial",
        summary: [
          "IA é a área que cria sistemas capazes de fazer tarefas que pedem inteligência, como reconhecer, prever e decidir.",
          "A maioria das IAs atuais aprende padrões a partir de exemplos.",
          "A IA não pensa nem sente como uma pessoa: ela calcula.",
        ],
        questions: [
          list("O que é Inteligência Artificial?", [
            "Sistemas que fazem tarefas que pedem inteligência",
            "Robôs com sentimentos parecidos com os nossos",
            "Qualquer aparelho que funciona com eletricidade",
          ]),
          list("De onde a maioria das IAs atuais aprende?", [
            "De muitos exemplos",
            "De conversas com robôs",
            "Da própria imaginação",
          ]),
          list("Qual tarefa é típica de uma IA?", [
            "Reconhecer um rosto na foto",
            "Acender ao apertar um botão",
            "Guardar um arquivo na pasta",
          ]),
          list("A IA entende uma piada como você entende?", [
            "Não, ela calcula padrões",
            "Sim, ela acha graça de verdade",
            "Sim, se for uma IA paga",
          ]),
          list("Toda IA é um robô?", [
            "Não, muitas são só programas",
            "Sim, toda IA tem um corpo",
            "Sim, mas alguns são invisíveis",
          ]),
          list("O que o celular faz ao sugerir a próxima palavra?", [
            "Prevê pelo padrão de uso",
            "Lê o seu pensamento",
            "Sorteia uma palavra",
          ]),
          list("Quais verbos combinam mais com IA?", [
            "Reconhecer, prever e sugerir",
            "Sentir, sonhar e desejar",
            "Pesar, pintar e lavar",
          ]),
          list("Qual frase está correta?", [
            "A IA é uma ferramenta criada por pessoas",
            "A IA surgiu sozinha na internet",
            "A IA é um tipo de ser vivo",
          ]),
          list("Um programa que ganha no xadrez sabe dirigir?", [
            "Não, foi feito para o xadrez",
            "Sim, quem joga bem faz tudo",
            "Sim, basta trocar o cabo",
          ]),
          list("Por que estudar IA no curso técnico?", [
            "Para usar e criar com consciência",
            "Para não precisar mais estudar",
            "Para substituir o professor",
          ]),
        ],
      },
      {
        title: "IA ou automação?",
        summary: [
          "Automação segue regras fixas: faz sempre o que foi programado.",
          "IA aprende com dados e pode lidar com situações novas.",
          "Pergunta que ajuda: o sistema muda o comportamento com base em exemplos?",
        ],
        questions: [
          list("O que é automação?", [
            "Seguir regras fixas sem ajuda humana",
            "Aprender com exemplos novos",
            "Conversar como uma pessoa",
          ]),
          list("O que diferencia a IA da automação simples?", [
            "Aprender com dados",
            "Usar energia elétrica",
            "Ter um botão de ligar",
          ]),
          cards("Semáforo com tempo fixo é o quê?", [
            "Automação",
            "IA",
            "Nenhum dos dois",
          ]),
          list("Calculadora comum é o quê?", [
            "Automação",
            "IA",
            "Aprendizado de máquina",
          ]),
          list("Planilha que soma sozinha com uma fórmula é o quê?", [
            "Automação",
            "IA",
            "Reconhecimento de padrão",
          ]),
          list("Recomendação de vídeos pelo seu gosto é o quê?", [
            "IA",
            "Automação de regra fixa",
            "Um sorteio",
          ]),
          list("Desbloquear o celular pelo rosto é o quê?", [
            "IA",
            "Automação de regra fixa",
            "Uma senha digitada",
          ]),
          cards("Despertador que toca às 6h todo dia é o quê?", [
            "Automação",
            "IA",
            "Aprendizado",
          ]),
          cards("Portão que abre quando o sensor detecta algo é o quê?", [
            "Automação",
            "IA",
            "Previsão",
          ]),
          list(
            "Portão que abre só para placas de carro que reconhece pela câmera usa o quê?",
            ["IA", "Só um temporizador", "Só uma mola"],
          ),
        ],
      },
      {
        title: "Regras fixas e aprendizado",
        summary: [
          'Sistema automatizado: "se acontecer isso, faça aquilo".',
          "Sistema inteligente: recebe exemplos, encontra padrões e decide em casos que nunca viu.",
          "Muitos produtos misturam os dois.",
        ],
        questions: [
          list(
            '"Se a temperatura passar de 25 graus, ligue o ventilador." O que é isso?',
            ["Uma regra fixa", "Um modelo treinado", "Uma conversa"],
          ),
          list(
            "Um filtro que aprende com e-mails marcados como spam é o quê?",
            [
              "Sistema inteligente",
              "Sistema de regra fixa",
              "Agenda de contatos",
            ],
          ),
          list('Um filtro que bloqueia só a palavra "grátis" é o quê?', [
            "Regra fixa",
            "Sistema inteligente",
            "Aprendizado de máquina",
          ]),
          list("O que o sistema de regras faz em um caso não previsto?", [
            "Não sabe o que fazer",
            "Inventa uma regra nova",
            "Pede exemplos à internet",
          ]),
          list("Quando a regra fixa é melhor que a IA?", [
            "Quando a tarefa é simples e exata",
            "Quando há milhões de fotos",
            "Quando o gosto varia muito",
          ]),
          list("Quando a IA é melhor que a regra fixa?", [
            "Quando é difícil escrever todas as regras",
            "Quando a conta é simples e exata",
            "Quando o horário nunca muda, como um alarme",
          ]),
          list("Por que é difícil escrever regras para reconhecer um gato?", [
            "Há gatos de muitas formas e posições",
            "Gatos não aparecem em fotos",
            "O computador não aceita animais",
          ]),
          list(
            "Um aspirador robô anda batendo e virando sempre igual. O que usa?",
            ["Regras simples", "Aprendizado com dados", "IA generativa"],
          ),
          list(
            "Um aspirador que mapeia a casa e desvia de objetos que reconhece usa o quê?",
            ["IA junto com regras", "Só um timer", "Só o controle remoto"],
          ),
          list("Usar IA para somar duas notas é boa ideia?", [
            "Não, uma fórmula resolve melhor",
            "Sim, sempre é mais exato",
            "Sim, a fórmula não soma",
          ]),
        ],
      },
      {
        title: "IA no cotidiano",
        summary: [
          "Redes sociais e streaming: recomendam. Mapas: preveem o trânsito. Banco: detecta fraude.",
          "Teclado: sugere palavras. Câmera: reconhece rostos. Assistente: entende a voz.",
          "Muitas vezes ela está lá e ninguém percebe.",
        ],
        questions: [
          list("O que a IA faz em um app de vídeos?", [
            "Recomenda o próximo vídeo",
            "Grava os vídeos do canal",
            "Aumenta a internet da casa",
          ]),
          list("O que a IA faz em um app de mapas?", [
            "Prevê o trânsito e sugere rotas",
            "Controla os semáforos da rua",
            "Dirige o carro no seu lugar",
          ]),
          list("O banco avisa sobre uma compra estranha. O que a IA fez?", [
            "Notou algo fora do padrão",
            "Leu a mente do ladrão",
            "Fez a compra por você",
          ]),
          list(
            'A assistente de voz entende "toque uma música". Qual função é essa?',
            [
              "Reconhecimento de fala",
              "Reconhecimento de rosto",
              "Previsão do tempo",
            ],
          ),
          list(
            "A galeria junta as fotos da mesma pessoa. Qual função é essa?",
            ["Reconhecimento de imagem", "Tradução", "Cópia de segurança"],
          ),
          list("O tradutor do celular lê uma placa em inglês. O que ele usa?", [
            "Leitura de imagem e tradução",
            "Localização e bússola",
            "Lanterna e gravador de voz",
          ]),
          list("Por que duas pessoas veem vídeos diferentes no mesmo app?", [
            "A IA usa o histórico de cada uma",
            "O app sorteia todo dia",
            "O celular escolhe pela cor",
          ]),
          list("O que alimenta a recomendação de uma loja?", [
            "O que você viu e comprou",
            "O preço do seu celular",
            "O tamanho da tela",
          ]),
          list("Qual destes provavelmente não usa IA?", [
            "Relógio de parede",
            "Tradutor on-line",
            "App de rotas",
          ]),
          list("Por que é bom saber onde há IA?", [
            "Para escolher melhor o que aceitar",
            "Para nunca mais usar o celular",
            "Para aceitar tudo sem ler",
          ]),
        ],
      },
      {
        title: "Áreas de aplicação",
        summary: [
          "Saúde: ajuda a ler exames. Educação: exercícios no nível do aluno. Agricultura: acha pragas por imagem.",
          "Comércio: previsão de vendas. Transporte: rotas. Segurança: detecção de fraude.",
          "A IA apoia a decisão. Em casos sérios, um profissional confere.",
        ],
        questions: [
          list("Na saúde, qual é um uso da IA?", [
            "Ajudar a ler exames de imagem",
            "Dispensar o médico da consulta",
            "Curar doenças sem remédio",
          ]),
          list("Na agricultura, qual é um uso da IA?", [
            "Achar pragas em fotos da plantação",
            "Fazer chover na hora certa",
            "Trocar o solo",
          ]),
          list("Na educação, qual é um uso da IA?", [
            "Adaptar exercícios ao aluno",
            "Fazer a prova no lugar dele",
            "Acabar com as aulas",
          ]),
          list("No comércio, qual é um uso da IA?", [
            "Prever quanto vai vender",
            "Cobrar preço errado",
            "Fechar a loja",
          ]),
          list("Em entregas, qual é um uso da IA?", [
            "Escolher a melhor rota",
            "Pintar o caminhão",
            "Imprimir dinheiro",
          ]),
          list("Para pessoas cegas, como a IA pode ajudar?", [
            "Descrevendo imagens em voz",
            "Aumentando o brilho da tela",
            "Deixando as cores mais fortes",
          ]),
          list("A IA indicou uma doença no exame. Qual é o próximo passo?", [
            "O médico avalia e decide",
            "Tomar o remédio logo",
            "Apagar o exame",
          ]),
          list(
            "Uma fábrica quer achar peças com defeito por câmera. Qual função usar?",
            [
              "Reconhecimento de imagem",
              "Geração de música",
              "Tradução de textos",
            ],
          ),
          list("Uma padaria quer saber quantos pães fazer. Qual função usar?", [
            "Previsão com dados de vendas",
            "Reconhecimento de voz",
            "Criação de imagens",
          ]),
          list("O que quase todas as áreas precisam para usar IA?", [
            "Dados de boa qualidade",
            "Robôs com braços e pernas",
            "Uma sala cheia de servidores",
          ]),
        ],
      },
      {
        title: "Mitos e verdades",
        summary: [
          "Mito: a IA pensa como gente. Verdade: ela encontra padrões.",
          "Mito: a IA nunca erra. Verdade: ela erra, e pode errar com confiança.",
          "Mito: a IA vai fazer tudo sozinha. Verdade: depende de pessoas, dados e regras.",
        ],
        questions: [
          list('"A IA pensa como um ser humano." É o quê?', [
            "Mito",
            "Verdade",
            "Opinião de cientista",
          ]),
          cards('"Sistemas de recomendação usam IA." É o quê?', [
            "Verdade",
            "Mito",
            "Impossível",
          ]),
          list('"A IA nunca erra." É o quê?', [
            "Mito",
            "Verdade",
            "Verdade só nas pagas",
          ]),
          list('"Toda tecnologia aprende sozinha." É o quê?', [
            "Mito",
            "Verdade",
            "Verdade desde 1950",
          ]),
          list('"A IA pode repetir preconceitos dos dados." É o quê?', [
            "Verdade",
            "Mito",
            "Mito em português",
          ]),
          list('"A IA vai substituir todo o trabalho humano." Como avaliar?', [
            "É exagero, ela muda muitas tarefas",
            "É certeza, com data marcada",
            "É falso, ela não muda nada",
          ]),
          list(
            "A IA respondeu com muita segurança. Isso prova que está certo?",
            [
              "Não, é preciso conferir",
              "Sim, segurança é prova",
              "Sim, se o texto for longo",
            ],
          ),
          list('"A IA sabe tudo porque leu a internet." O que há de errado?', [
            "Há erros e falta informação nos dados",
            "A IA só pode ler livros impressos em papel",
            "A internet só tem informação verdadeira",
          ]),
          list("Um filme mostra um robô com emoções. Isso existe hoje?", [
            "Não, é ficção",
            "Sim, em toda loja",
            "Sim, só no Japão",
          ]),
          list("Como fugir dos mitos sobre IA?", [
            "Buscar fontes e testar",
            "Acreditar no vídeo mais visto",
            "Perguntar só para a IA",
          ]),
        ],
      },
    ],
  },
  {
    title: "Unidade 2 · História e tipos de IA",
    description: "Aulas 5 a 8",
    goal: "Conhecer os marcos da IA, ver o que ela mudou e diferenciar IA fraca de IA forte.",
    lessons: [
      {
        title: "A origem da IA",
        summary: [
          "1950: Alan Turing pergunta se as máquinas podem pensar e propõe um teste.",
          "1956: o encontro de Dartmouth, nos Estados Unidos, marca o nascimento da área.",
          "John McCarthy criou o nome Inteligência Artificial.",
        ],
        questions: [
          cards("Em que ano aconteceu o encontro de Dartmouth?", [
            "1956",
            "1822",
            "2010",
          ]),
          cards("Quem criou o nome Inteligência Artificial?", [
            "John McCarthy",
            "Steve Jobs",
            "Ada Lovelace",
          ]),
          list("Qual pergunta Alan Turing fez em 1950?", [
            "As máquinas podem pensar?",
            "Quanto custa um robô?",
            "Quem inventou o rádio?",
          ]),
          list("O que o Teste de Turing avalia?", [
            "Se a máquina se passa por humano na conversa",
            "Se a máquina faz contas mais rápido",
            "Se a máquina consegue andar sozinha",
          ]),
          list("No Teste de Turing, como é a conversa?", [
            "Por texto, sem ver quem responde",
            "Cara a cara, com aperto de mão",
            "Por telepatia",
          ]),
          list("A IA é uma invenção dos últimos 5 anos?", [
            "Não, tem décadas de pesquisa",
            "Sim, nasceu com o ChatGPT",
            "Sim, nasceu com o celular",
          ]),
          list(
            "Passar no Teste de Turing prova que a máquina tem consciência?",
            [
              "Não, prova que ela imita bem",
              "Sim, prova que ela sente",
              "Sim, prova que ela é viva",
            ],
          ),
          list("Qual veio primeiro?", [
            "A pergunta de Turing",
            "O encontro de Dartmouth",
            "O ChatGPT",
          ]),
          list("O que os primeiros pesquisadores esperavam?", [
            "Resultados rápidos, o que não ocorreu",
            "Que ninguém usasse computadores",
            "Que a IA fosse proibida",
          ]),
          list("Por que o avanço foi lento no começo?", [
            "Faltavam dados e computadores potentes",
            "Faltavam pessoas com interesse no tema",
            "A IA era proibida por lei",
          ]),
        ],
      },
      {
        title: "Marcos da IA",
        summary: [
          "1966: ELIZA, um dos primeiros programas de conversa. 1997: Deep Blue vence o campeão de xadrez Kasparov.",
          "2012: redes neurais dão um salto em reconhecer imagens. 2016: AlphaGo vence Lee Sedol no jogo Go.",
          "2022: o ChatGPT populariza a IA que gera textos.",
        ],
        questions: [
          list("O que era a ELIZA?", [
            "Um programa de conversa",
            "Um robô de cozinha",
            "Um jogo de corrida",
          ]),
          cards("Quem o Deep Blue venceu em 1997?", [
            "Garry Kasparov",
            "Lee Sedol",
            "Alan Turing",
          ]),
          cards("Qual jogo o AlphaGo venceu em 2016?", [
            "Go",
            "Damas",
            "Dominó",
          ]),
          cards("O que se popularizou no fim de 2022?", [
            "O ChatGPT",
            "A televisão",
            "O disquete",
          ]),
          list("O que aconteceu com o reconhecimento de imagens em 2012?", [
            "Melhorou muito com redes neurais",
            "Parou de funcionar por falta de fotos",
            "Passou a ser feito à mão",
          ]),
          list("O que foram os invernos da IA?", [
            "Épocas com menos verba e interesse",
            "Testes com robôs na neve",
            "Falhas por causa do frio",
          ]),
          list("Coloque em ordem.", [
            "ELIZA, Deep Blue, ChatGPT",
            "ChatGPT, ELIZA, Deep Blue",
            "Deep Blue, ChatGPT, ELIZA",
          ]),
          list("O Deep Blue sabia conversar sobre a partida?", [
            "Não, só jogava xadrez",
            "Sim, dava entrevistas",
            "Sim, em várias línguas",
          ]),
          list("A ELIZA entendia os problemas das pessoas?", [
            "Não, trocava palavras por regras",
            "Sim, foi treinada por psicólogos",
            "Sim, tinha emoções simples",
          ]),
          list("O que as vitórias em jogos mostraram?", [
            "A IA pode ser ótima em uma tarefa",
            "A IA já é igual a uma pessoa",
            "A IA gosta de competir",
          ]),
        ],
      },
      {
        title: "O que fez a IA crescer",
        summary: [
          "Três motores: muitos dados, computadores mais potentes e algoritmos melhores.",
          "A internet e os celulares geram dados o tempo todo.",
          "As placas de vídeo (GPUs) aceleraram o treino.",
        ],
        questions: [
          list("Quais foram os três motores da IA atual?", [
            "Dados, computação e algoritmos",
            "Robôs, sensores e baterias",
            "Livros, rádio e televisão",
          ]),
          list("De onde veio boa parte dos dados?", [
            "Da internet e dos celulares",
            "Dos arquivos de papel dos museus",
            "Dos robôs das fábricas",
          ]),
          cards("Qual peça acelerou o treino das IAs?", [
            "GPU",
            "Mouse",
            "Impressora",
          ]),
          list("Por que mais dados costumam ajudar?", [
            "Há mais exemplos para achar padrões",
            "O arquivo fica mais bonito",
            "O computador esfria",
          ]),
          list("Muitos dados ruins garantem uma IA boa?", [
            "Não, a qualidade importa",
            "Sim, quantidade basta",
            "Sim, se forem de graça",
          ]),
          list("O que é IA generativa?", [
            "A que cria textos, imagens e sons",
            "A que só separa itens em grupos",
            "A que gera energia elétrica",
          ]),
          list("Qual destes é um exemplo de IA generativa?", [
            "Programa que cria imagens por descrição",
            "Planilha que soma as notas da turma",
            "Detector de fumaça da escola",
          ]),
          list("O que é uma rede neural artificial?", [
            "Modelo inspirado no cérebro, feito de cálculos",
            "Cérebro humano ligado a um computador",
            "Rede de cabos entre os computadores",
          ]),
          list("Treinar uma IA grande gasta o quê?", [
            "Muita energia e computação",
            "Só alguns minutos de um PC comum",
            "Só papel e tinta de impressora",
          ]),
          list("O que o celular trouxe para a IA?", [
            "Câmera, voz e localização como dados",
            "Menos dados, por ser um aparelho pequeno",
            "O fim da necessidade de internet",
          ]),
        ],
      },
      {
        title: "Antes e depois da IA",
        summary: [
          "Mapa de papel virou app que muda a rota na hora. Câmera simples virou câmera que reconhece.",
          "Atendimento por telefone ganhou chatbots.",
          "Há ganhos e perdas: compare os dois lados.",
        ],
        questions: [
          list("O que mudou do mapa de papel para o app?", [
            "A rota muda com o trânsito",
            "O mapa ficou mais pesado",
            "As ruas sumiram",
          ]),
          list("O que o app de rotas precisa coletar?", [
            "A sua localização",
            "A sua lista de amigos",
            "As suas fotos",
          ]),
          list("O que a câmera do celular ganhou com a IA?", [
            "Foco em rostos e ajuste automático",
            "Filme que precisa ser revelado",
            "Zoom que atravessa paredes",
          ]),
          list("Qual é uma vantagem do chatbot?", [
            "Atende a qualquer hora",
            "Entende tudo sempre",
            "Tem carinho por você",
          ]),
          list("Qual é uma limitação do chatbot?", [
            "Não resolve casos fora do comum",
            "Não consegue atender à noite",
            "Não consegue usar texto escrito",
          ]),
          list("O chatbot não resolveu. O que a empresa deve oferecer?", [
            "Atendimento com uma pessoa",
            "O mesmo chatbot com outro nome",
            "Um aviso para desistir",
          ]),
          list("Depender só do GPS pode causar o quê?", [
            "Perder o senso de direção",
            "Aprender mais caminhos",
            "Ganhar bateria",
          ]),
          list("Antes, quem escolhia a música seguinte?", [
            "A pessoa ou a rádio",
            "Um algoritmo de recomendação",
            "O fabricante do rádio",
          ]),
          list("Agora, o que o streaming usa para escolher?", [
            "O que você ouve e pula",
            "O dia do seu aniversário",
            "A cor do fone",
          ]),
          list("Como comparar bem o antes e o depois?", [
            "Listando ganhos e perdas",
            "Dizendo que tudo piorou",
            "Dizendo que tudo melhorou",
          ]),
        ],
      },
      {
        title: "IA fraca e IA forte",
        summary: [
          "IA fraca (ou estreita): feita para tarefas específicas. É toda a IA que existe hoje.",
          "IA forte: teria inteligência geral, como a humana. É teórica.",
          "Um chatbot faz muitas coisas com texto, mas ainda é considerado IA fraca.",
        ],
        questions: [
          list("O que é IA fraca?", [
            "A que faz tarefas específicas",
            "A que tem pouca bateria",
            "A que sempre erra",
          ]),
          list("O que é IA forte?", [
            "Uma inteligência geral, ainda teórica",
            "Um computador com muita memória RAM",
            "Um robô que levanta muito peso",
          ]),
          list("A IA forte existe hoje?", [
            "Não",
            "Sim, em bancos",
            "Sim, em celulares",
          ]),
          cards("Recomendação de filmes é qual tipo?", [
            "Fraca",
            "Forte",
            "Nenhum",
          ]),
          list("Um robô de filme que ama e sonha seria qual tipo?", [
            "Forte, na ficção",
            "Fraca, na vida real",
            "Automação simples",
          ]),
          cards("Assistente de voz do celular é qual tipo?", [
            "Fraca",
            "Forte",
            "Nenhum",
          ]),
          list('"Fraca" quer dizer que é ruim?', [
            "Não, quer dizer que é específica",
            "Sim, quer dizer que erra em tudo",
            "Sim, quer dizer que é antiga",
          ]),
          list("Um chatbot escreve poemas e códigos. Isso o torna IA forte?", [
            "Não, falta inteligência geral",
            "Sim, escrever poemas exige consciência",
            "Sim, ele já sabe fazer de tudo",
          ]),
          list("O que a IA forte precisaria ter?", [
            "Capacidade de aprender qualquer tarefa",
            "Um corpo parecido com o de uma pessoa",
            "Mais placas de vídeo do que hoje",
          ]),
          list("Por que saber essa diferença?", [
            "Para não esperar demais da IA",
            "Para saber qual IA comprar",
            "Para ter certeza de que ela sente",
          ]),
        ],
      },
      {
        title: "Pesquisar aplicações atuais",
        summary: [
          "Para analisar uma aplicação, pergunte: qual problema? quais dados? o que a IA faz? quem ganha? quem pode perder?",
          "Use mais de uma fonte e veja a data.",
          "Notícia de IA envelhece rápido.",
        ],
        questions: [
          list("Qual é a primeira pergunta ao analisar uma IA?", [
            "Qual problema ela resolve?",
            "Qual é a cor do site?",
            "Quem é o mais famoso que usa?",
          ]),
          list("Por que olhar a data da notícia?", [
            "A área muda muito rápido",
            "A data deixa o texto maior",
            "Notícia velha é proibida",
          ]),
          list("Qual fonte é melhor para um relatório?", [
            "Universidade ou órgão oficial",
            "Vídeo com muitas curtidas",
            "Mensagem de grupo da família",
          ]),
          list("A empresa diz que sua IA é 100% certa. O que pensar?", [
            "Desconfiar e buscar testes",
            "Acreditar, ela conhece o produto",
            "Compartilhar logo",
          ]),
          list('"Sugere filmes a partir do histórico" descreve o quê?', [
            "O que a IA faz e com quais dados",
            "Quanto o serviço custa e para quem",
            "Quem criou o serviço e quando",
          ]),
          list("Qual é um limite comum das aplicações?", [
            "Funcionar pior para quem tem poucos dados",
            "Funcionar só com computador novo e caro",
            "Funcionar apenas durante o dia",
          ]),
          list("Um relatório curto precisa ter o quê?", [
            "Área, uso, benefício e limite",
            "Opinião do grupo e elogios",
            "Nome da empresa e preço",
          ]),
          list("Dois sites dizem coisas opostas. O que fazer?", [
            "Procurar uma terceira fonte",
            "Escolher o mais bonito",
            "Juntar os dois",
          ]),
          list("Pediu à IA uma lista de fontes. O que fazer depois?", [
            "Abrir e conferir cada uma",
            "Copiar para o trabalho",
            "Trocar a ordem",
          ]),
          list("Qual destes é um bom exemplo local para pesquisar?", [
            "IA na agricultura do Ceará",
            "Robôs em Marte daqui a mil anos",
            "Magia com computadores",
          ]),
        ],
      },
    ],
  },
  {
    title: "Unidade 3 · Como a IA funciona",
    description: "Aulas 9 a 12",
    goal: "Entender dados, algoritmos e modelos e os dois tipos principais de aprendizado.",
    lessons: [
      {
        title: "Como a IA aprende",
        summary: [
          "Ciclo: coletar dados, achar padrões, decidir e avaliar o resultado.",
          "É parecido com aprender por repetição e correção.",
          "Treinar é ajustar o sistema até ele errar menos.",
        ],
        questions: [
          list("Qual é a ordem do ciclo?", [
            "Coletar, achar padrões, decidir, avaliar",
            "Decidir, coletar, avaliar, achar padrões",
            "Avaliar, decidir, coletar, achar padrões",
          ]),
          list("O que é treinar uma IA?", [
            "Ajustar com exemplos até errar menos",
            "Escrever todas as respostas à mão",
            "Ligar o sistema e esperar um dia",
          ]),
          list("A IA aprende como?", [
            "Com exemplos e correções",
            "Com sentimentos e sonhos",
            "Com descanso e silêncio",
          ]),
          list("O que é um padrão?", [
            "Algo que se repete nos dados",
            "Algo que nunca se repete",
            "Um dado que foi apagado",
          ]),
          list("Depois de decidir, por que avaliar?", [
            "Para saber onde melhorar",
            "Para dar nota ao aluno",
            "Para desligar o sistema",
          ]),
          list(
            "Aprender a andar de bicicleta caindo e corrigindo lembra o quê?",
            [
              "O treino por tentativa e correção",
              "A automação de regra fixa",
              "A memória ROM",
            ],
          ),
          list(
            "Só há exemplos de cães marrons. O que pode ocorrer com um cão branco?",
            [
              "A IA pode não reconhecer",
              "A IA acerta sempre",
              "A IA pinta o cão",
            ],
          ),
          list("A IA continua aprendendo sozinha com tudo que vê?", [
            "Nem sempre, depende de novo treino",
            "Sim, aprende a cada segundo de uso",
            "Sim, mesmo quando está desligada",
          ]),
          cards("O que a IA usa no lugar de pensamento?", [
            "Cálculos",
            "Emoções",
            "Intuição",
          ]),
          list("O resultado saiu ruim. O que revisar primeiro?", [
            "Os exemplos usados",
            "A cor da tela",
            "O nome do projeto",
          ]),
        ],
      },
      {
        title: "Dados: a matéria-prima",
        summary: [
          "Dado é um registro: número, texto, foto, som, clique.",
          "Dado bom é correto, variado, suficiente e obtido com permissão.",
          "Dado ruim gera decisão ruim.",
        ],
        questions: [
          list("O que é um dado?", [
            "Um registro que pode ser analisado",
            "Uma opinião que ninguém registrou",
            "Só um número com vírgula",
          ]),
          list("Qual destes também é dado para a IA?", [
            "Um áudio de voz",
            "Uma vontade não dita",
            "Um lugar vazio",
          ]),
          list("O que é um dado de boa qualidade?", [
            "Correto, variado e suficiente",
            "Antigo, raro e secreto",
            "Colorido, grande e pesado",
          ]),
          list('"Dado ruim entra, resultado ruim sai." O que isso ensina?', [
            "Cuidar da qualidade dos dados",
            "Usar menos computadores",
            "Trocar o algoritmo todo dia",
          ]),
          cards("Lista de idades: 15, 16, 160, 17. Qual valor é suspeito?", [
            "160",
            "15",
            "17",
          ]),
          list("A pesquisa ouviu só o time de futsal. O que falta?", [
            "Variedade de alunos",
            "Perguntas mais difíceis",
            "Mais jogadores do time",
          ]),
          list("Quer prever o lanche preferido da escola. Quem ouvir?", [
            "Alunos de todas as turmas",
            "Só os alunos da sua turma",
            "Só quem gosta de pizza",
          ]),
          list("Faltam respostas em metade da tabela. O que isso causa?", [
            "Conclusão pouco confiável",
            "Conclusão mais rápida e exata",
            "Nenhum efeito no resultado",
          ]),
          list("O que é preciso para usar fotos dos colegas?", [
            "Autorização deles e dos responsáveis",
            "Nada, se forem amigos seus",
            "Só tirar as fotos na escola",
          ]),
          list("Quem dá sentido aos dados?", [
            "As pessoas que analisam",
            "A planilha, sem ninguém",
            "O programa que coletou",
          ]),
        ],
      },
      {
        title: "Algoritmo e modelo",
        summary: [
          "Algoritmo: a receita, os passos do aprendizado.",
          "Modelo: o resultado do treino, pronto para responder.",
          "Fluxo: dados + algoritmo = modelo. Modelo + caso novo = resposta.",
        ],
        questions: [
          list("O que é um algoritmo?", [
            "Uma sequência de passos",
            "Um conjunto de fotos",
            "Uma peça do computador",
          ]),
          list("O que é um modelo de IA?", [
            "O resultado do treino, que responde",
            "A pessoa que marca os exemplos",
            "A lista de fotos usada no teste",
          ]),
          cards("O que dados e algoritmo produzem juntos?", [
            "Um modelo",
            "Um cabo",
            "Uma senha",
          ]),
          cards("Na cozinha, o que seria o algoritmo?", [
            "A receita",
            "O bolo pronto",
            "O forno",
          ]),
          cards("Na cozinha, o que seriam os dados?", [
            "Os ingredientes",
            "A receita",
            "O prato",
          ]),
          cards("Na cozinha, o que seria o modelo?", [
            "O bolo pronto",
            "O ingrediente",
            "A colher",
          ]),
          cards("Complete: caso novo → modelo → ______", [
            "Resposta",
            "Treino",
            "Dado antigo",
          ]),
          list("Mesmo algoritmo, dados diferentes. O que acontece?", [
            "O modelo muda",
            "O modelo fica igual",
            "Nada funciona",
          ]),
          cards("Quem escolhe os dados e o algoritmo?", [
            "Pessoas",
            "O próprio modelo",
            "A internet",
          ]),
          list("O que é entrada em um modelo de previsão de chuva?", [
            "Temperatura e umidade",
            "O guarda-chuva",
            'A resposta "vai chover"',
          ]),
        ],
      },
      {
        title: "Aprendizado supervisionado",
        summary: [
          "A IA recebe exemplos com a resposta certa: o rótulo.",
          'Foto + "gato", foto + "cão". Depois, ela classifica fotos novas.',
          "Serve para classificar (qual grupo?) e prever números (quanto?).",
        ],
        questions: [
          list("O que é um rótulo?", [
            "A resposta certa do exemplo",
            "O nome do programador",
            "O preço do sistema",
          ]),
          list("O que o aprendizado supervisionado usa?", [
            "Exemplos com resposta",
            "Exemplos sem resposta",
            "Nenhum exemplo",
          ]),
          cards('Fotos marcadas como "gato" ou "cão" são o quê?', [
            "Dados rotulados",
            "Dados sem rótulo",
            "Senhas",
          ]),
          list('E-mails marcados como "spam" ensinam a IA a fazer o quê?', [
            "Classificar novos e-mails",
            "Escrever e-mails de vendas",
            "Responder os seus e-mails",
          ]),
          list("Prever o preço de uma casa é qual tarefa?", [
            "Prever um número",
            "Agrupar sem resposta",
            "Traduzir",
          ]),
          cards("Dizer se a fruta está boa ou estragada é qual tarefa?", [
            "Classificar",
            "Prever um número",
            "Compor",
          ]),
          list('Alguém marcou 30 fotos de gato como "cão". O que ocorre?', [
            "A IA aprende errado",
            "A IA corrige sozinha sempre",
            "Nada",
          ]),
          cards("Quem costuma colocar os rótulos?", [
            "Pessoas",
            "O teclado",
            "O monitor",
          ]),
          list("Por que o nome é supervisionado?", [
            "Há respostas certas para guiar",
            "Há um chefe olhando a tela",
            "Só funciona na escola",
          ]),
          list("Quer separar lixo reciclável por foto. O que preparar?", [
            "Fotos com o tipo de cada lixo",
            "Fotos sem nenhuma informação",
            "Só o nome do projeto",
          ]),
        ],
      },
      {
        title: "Aprendizado não supervisionado",
        summary: [
          "A IA recebe dados sem resposta e procura semelhanças.",
          "Agrupamento: junta o que é parecido. Exemplo: grupos de clientes.",
          "A IA forma os grupos, mas quem dá nome e sentido é a pessoa.",
        ],
        questions: [
          cards("O que falta nos dados do não supervisionado?", [
            "Rótulos",
            "Números",
            "Arquivos",
          ]),
          list("O que a IA procura nesse caso?", [
            "Semelhanças entre os dados",
            "A resposta certa já marcada",
            "O nome de quem coletou",
          ]),
          list("Juntar clientes com compras parecidas é o quê?", [
            "Agrupamento",
            "Tradução",
            "Previsão com rótulo",
          ]),
          list("Separar botões por cor sem ninguém ensinar lembra qual tipo?", [
            "Não supervisionado",
            "Supervisionado",
            "Regra fixa",
          ]),
          list("Os mesmos botões podem ser agrupados por tamanho?", [
            "Sim, o critério muda o grupo",
            "Não, só existe um jeito certo",
            "Não, só dá para usar cor",
          ]),
          list("A IA achou 3 grupos de alunos. Quem interpreta?", [
            "As pessoas",
            "A própria IA, sempre",
            "Ninguém",
          ]),
          list("Um app de música cria grupos de ouvintes. Para quê?", [
            "Sugerir músicas de gostos parecidos",
            "Descobrir a senha dos usuários",
            "Fazer todos ouvirem o mesmo",
          ]),
          list("Notar uma compra muito diferente das outras é o quê?", [
            "Achar algo fora do padrão",
            "Criar um rótulo",
            "Desenhar um gráfico",
          ]),
          list("Qual é um cuidado com grupos de pessoas?", [
            "Não criar estereótipos",
            "Usar muitas cores",
            "Fazer só dois",
          ]),
          list(
            "Tem 5.000 fotos sem nenhuma marcação. Qual tipo dá para usar logo?",
            ["Não supervisionado", "Supervisionado", "Nenhum"],
          ),
        ],
      },
      {
        title: "Supervisionado ou não?",
        summary: [
          "Tem resposta certa nos exemplos? Supervisionado.",
          "Quer descobrir grupos? Não supervisionado.",
          "Existe também o aprendizado por reforço: aprende com recompensas, como em jogos.",
        ],
        questions: [
          list("Exemplos com a resposta certa. Qual tipo?", [
            "Supervisionado",
            "Não supervisionado",
            "Por reforço",
          ]),
          list("Descobrir grupos em dados sem resposta. Qual tipo?", [
            "Não supervisionado",
            "Supervisionado",
            "Por reforço",
          ]),
          list("Um robô ganha pontos quando acerta o caminho. Qual tipo?", [
            "Por reforço",
            "Supervisionado",
            "Não supervisionado",
          ]),
          list(
            "Reconhecer dígitos escritos à mão, com exemplos marcados. Qual tipo?",
            ["Supervisionado", "Não supervisionado", "Regra fixa"],
          ),
          list("Separar notícias parecidas sem temas definidos. Qual tipo?", [
            "Não supervisionado",
            "Supervisionado",
            "Por reforço",
          ]),
          list("Prever a nota final com notas de anos anteriores. Qual tipo?", [
            "Supervisionado",
            "Não supervisionado",
            "Por reforço",
          ]),
          list("Uma IA joga milhares de partidas contra si mesma. Qual tipo?", [
            "Por reforço",
            "Não supervisionado",
            "Regra fixa",
          ]),
          list("Qual tipo exige mais trabalho para marcar exemplos?", [
            "Supervisionado",
            "Não supervisionado",
            "Nenhum",
          ]),
          list("Qual tipo o Teachable Machine usa, com classes nomeadas?", [
            "Supervisionado",
            "Não supervisionado",
            "Por reforço",
          ]),
          cards(
            "Qual tabela serve para o supervisionado?\nA: foto1 = gato, foto2 = cão\nB: foto1, foto2, foto3",
            ["A", "B", "Nenhuma"],
          ),
        ],
      },
    ],
  },
  {
    title: "Unidade 4 · IA, ética e sociedade",
    description: "Aulas 13 a 16",
    goal: "Reconhecer vieses, proteger dados, identificar deepfakes e assumir a responsabilidade pelo uso.",
    lessons: [
      {
        title: "Ética na IA",
        summary: [
          "Ética é pensar no que é certo e em quem pode ser afetado.",
          "Princípios: justiça, transparência, privacidade, segurança e responsabilidade humana.",
          "Nem tudo o que dá para fazer deve ser feito.",
        ],
        questions: [
          list("O que é agir com ética?", [
            "Pensar em quem pode ser afetado",
            "Fazer tudo o que a lei não proíbe",
            "Seguir o que dá mais curtidas",
          ]),
          list("O que é transparência na IA?", [
            "Explicar que há IA e como ela decide",
            "Publicar os dados pessoais de todos",
            "Usar uma tela que dá para ver através",
          ]),
          list("O que é justiça na IA?", [
            "Não prejudicar grupos de pessoas",
            "Dar a mesma nota a todos",
            "Ter um juiz robô",
          ]),
          list('"Dá para fazer, então pode." O que há de errado?', [
            "Falta pensar nas consequências",
            "Falta um computador melhor",
            "Nada, a frase está correta",
          ]),
          list("Uma loja usa IA para falar com clientes. O que é honesto?", [
            "Avisar que é uma IA",
            "Fingir que é uma pessoa",
            "Esconder se perguntarem",
          ]),
          list("Fez um trabalho com ajuda de IA. O que é ético?", [
            "Dizer como usou",
            "Assinar como se fosse só seu",
            "Culpar a IA pelos erros",
          ]),
          list("Uma IA decide quem ganha bolsa. O que é essencial?", [
            "Uma pessoa revisar e explicar",
            "Decidir em segredo",
            "Escolher pelo sobrenome",
          ]),
          list(
            "O app influencia crianças a gastar. Qual princípio foi ferido?",
            [
              "Proteção das pessoas",
              "Rapidez do sistema",
              "Beleza do aplicativo",
            ],
          ),
          list("Quem deve ser ouvido ao criar uma IA para a escola?", [
            "Quem vai usar e ser afetado",
            "Só quem programa o sistema",
            "Só quem vende o sistema",
          ]),
          list("Dilema ético é o quê?", [
            "Situação sem resposta fácil",
            "Situação com uma só resposta certa",
            "Erro em uma conta de matemática",
          ]),
        ],
      },
      {
        title: "Viés algorítmico",
        summary: [
          "Viés é uma tendência que favorece ou prejudica um grupo.",
          "A IA aprende com dados do passado, que podem ter desigualdade.",
          "Um estudo de 2018 achou erro de até 34,7% para mulheres negras e de até 0,8% para homens brancos em sistemas de análise facial.",
        ],
        questions: [
          list("O que é viés algorítmico?", [
            "Resultado que prejudica um grupo",
            "Defeito na placa de vídeo",
            "Resultado que sai muito rápido",
          ]),
          list("De onde vem boa parte do viés?", [
            "Dos dados usados no treino",
            "Da vontade da máquina",
            "Da cor do computador",
          ]),
          cards("No estudo de 2018, qual grupo teve mais erros?", [
            "Mulheres negras",
            "Homens brancos",
            "Homens negros",
          ]),
          list(
            "Uma empresa só contratou homens no passado e treinou a IA com isso. O que pode ocorrer?",
            [
              "A IA preferir homens",
              "A IA preferir quem estuda",
              "A IA contratar todos",
            ],
          ),
          list("Como diminuir o viés?", [
            "Usar dados variados e testar por grupo",
            "Usar só dados de um grupo parecido",
            "Esconder os testes que deram errado",
          ]),
          list('Pediu "um médico" e só saem homens brancos. O que é isso?', [
            "Estereótipo na geração",
            "Acaso sem importância",
            "Erro da internet",
          ]),
          list(
            "O reconhecimento facial apontou a pessoa errada. Qual é o risco?",
            ["Acusar um inocente", "Gastar bateria", "Perder a foto"],
          ),
          list("A IA é neutra por ser máquina?", [
            "Não, carrega escolhas e dados humanos",
            "Sim, máquina não tem lado nenhum",
            "Sim, os números nunca enganam",
          ]),
          list("Quem ajuda a perceber vieses em uma equipe?", [
            "Pessoas com experiências diferentes",
            "Pessoas que pensam todas igual",
            "Só a pessoa que programou",
          ]),
          list("Achou viés no seu projeto. O que fazer?", [
            "Registrar, corrigir e avisar",
            "Esconder e apresentar assim",
            "Dizer que a culpa é da IA",
          ]),
        ],
      },
      {
        title: "Privacidade e LGPD",
        summary: [
          "Dado pessoal identifica alguém: nome, CPF, foto, localização.",
          "Dado sensível: saúde, religião, origem racial, biometria. Exige mais cuidado.",
          "A LGPD (Lei 13.709/2018) dá direitos: saber, corrigir e pedir a exclusão.",
        ],
        questions: [
          list("O que é um dado pessoal?", [
            "Informação que identifica alguém",
            "Qualquer número da internet",
            "O nome de uma cidade",
          ]),
          list("Qual destes é dado sensível?", [
            "Informação de saúde",
            "Time do coração",
            "Cor preferida do aluno",
          ]),
          cards("Qual lei brasileira protege dados pessoais?", [
            "LGPD",
            "CLT",
            "CNH",
          ]),
          list("Um app de lanterna pede acesso aos contatos. O que fazer?", [
            "Negar, não faz sentido",
            "Aceitar, é normal",
            "Aceitar e apagar os contatos",
          ]),
          list("O que não escrever em um chatbot?", [
            "CPF, senha e endereço",
            "Dúvida de matemática",
            "Tema da redação",
          ]),
          list("Qual direito a LGPD dá?", [
            "Pedir a exclusão dos seus dados",
            "Ver os dados do vizinho",
            "Usar fotos de todos",
          ]),
          list(
            "O app coletou dados para um fim e usou em outro. O que é isso?",
            ["Uso indevido", "Bônus para o usuário", "Regra comum"],
          ),
          list("Quer enviar foto da turma para uma IA. O que precisa?", [
            "Autorização de cada um e dos responsáveis",
            "Só a sua vontade, a foto é sua",
            "Só o aviso de que já enviou",
          ]),
          list("Impressão digital é qual tipo de dado?", [
            "Biométrico e sensível",
            "Público e sem risco",
            "Anônimo e sem dono",
          ]),
          list("Como usar IA no trabalho escolar sem expor ninguém?", [
            "Trocar nomes reais por fictícios",
            "Escrever os nomes completos",
            "Escrever só o CPF de cada um",
          ]),
        ],
      },
      {
        title: "Limites, riscos e regras de uso",
        summary: [
          "O ECA Digital (Lei 15.211/2025) protege menores de 18 anos em apps e jogos. Vale desde março de 2026.",
          "Muitas ferramentas exigem 13 anos ou mais e autorização dos responsáveis até os 18. Leia as regras.",
          "IA não substitui médico, psicólogo nem um adulto de confiança.",
        ],
        questions: [
          list("Quem o ECA Digital protege?", [
            "Crianças e adolescentes",
            "Empresas de tecnologia",
            "Influenciadores adultos",
          ]),
          cards("Qual idade mínima é comum em chatbots?", [
            "13 anos",
            "5 anos",
            "30 anos",
          ]),
          list("Tem 15 anos e o site pede autorização. O que fazer?", [
            "Falar com os responsáveis",
            "Mentir a idade",
            "Usar a conta de outro",
          ]),
          list("Está muito triste e conversa só com a IA. O que é melhor?", [
            "Procurar um adulto de confiança",
            "Ficar só com a IA",
            "Parar de falar com todos",
          ]),
          list("A IA indicou um remédio. O que fazer?", [
            "Falar com um profissional de saúde",
            "Tomar só metade da dose indicada",
            "Perguntar de novo à IA e tomar",
          ]),
          list("Usar IA por horas sem parar pode causar o quê?", [
            "Dependência e menos aprendizado",
            "Notas melhores garantidas",
            "Aumento da memória do celular",
          ]),
          list("Nas regras do MEC, quem decide sobre a sua aprovação?", [
            "Pessoas, não só a IA",
            "Só a IA",
            "O fabricante do app",
          ]),
          list(
            'Um site de IA desconhecido pede cartão "só para testar". O que fazer?',
            [
              "Não informar e sair",
              "Informar e cancelar depois",
              "Usar o cartão da mãe",
            ],
          ),
          list("Por que ler as regras de uma ferramenta?", [
            "Para saber idade, dados e limites",
            "Para poder usar sem pensar",
            "Para ganhar créditos grátis",
          ]),
          list("Quem deve conferir uma decisão importante da IA?", [
            "Uma pessoa preparada",
            "Outra IA, sem ninguém ver",
            "Ninguém",
          ]),
        ],
      },
      {
        title: "Deepfakes e desinformação",
        summary: [
          "Deepfake é vídeo, foto ou áudio falso feito com IA, que imita alguém real.",
          "Antes de compartilhar: quem publicou? há outra fonte? o que a pessoa diz faz sentido?",
          "Criar deepfake para humilhar alguém causa dano grave e pode ser crime.",
        ],
        questions: [
          list("O que é deepfake?", [
            "Conteúdo falso que imita alguém real",
            "Vídeo antigo com pouca qualidade",
            "Filme feito com atores famosos",
          ]),
          list("Recebeu um vídeo chocante de uma pessoa famosa. O que fazer?", [
            "Procurar em fontes confiáveis",
            "Compartilhar antes que apaguem",
            "Acreditar, já que há imagem",
          ]),
          list("Áudio com a voz da sua mãe pede dinheiro. O que fazer?", [
            "Ligar para ela e confirmar",
            "Mandar logo, a voz é dela",
            "Mandar só uma parte",
          ]),
          list("Qual combinação ajuda a evitar o golpe da voz?", [
            "Palavra-chave combinada em família",
            "A mesma senha para toda a família",
            "Atender só números desconhecidos",
          ]),
          list("Parecer real prova que o vídeo é real?", [
            "Não",
            "Sim",
            "Sim, se tiver som",
          ]),
          list("Fizeram uma montagem de uma colega com IA. O que fazer?", [
            "Não repassar, apoiar e avisar um adulto",
            "Repassar só para os amigos mais próximos",
            "Rir, mas pedir para apagarem depois",
          ]),
          list("Você é vítima de uma montagem. O que ajuda?", [
            "Guardar provas e pedir ajuda",
            "Apagar tudo e se calar",
            "Revidar com outra",
          ]),
          cards(
            "No Brasil, usar IA em violência psicológica contra a mulher faz o quê?",
            ["Aumenta a pena", "Diminui a pena", "Não muda nada"],
          ),
          list("Qual sinal pode indicar conteúdo falso?", [
            "Boca e som que não combinam",
            "Vídeo com título e legenda",
            "Vídeo gravado durante o dia",
          ]),
          list("Você compartilhou algo falso sem saber. O que fazer?", [
            "Apagar e avisar quem recebeu",
            "Fingir que não foi você",
            "Deixar, já que passou",
          ]),
        ],
      },
      {
        title: "Responsabilidade humana",
        summary: [
          "A IA não responde por nada: as pessoas respondem.",
          "Criador, empresa e usuário dividem a responsabilidade.",
          "O Brasil discute uma lei geral de IA (PL 2338/2023). Em dezembro de 2026, ainda não era lei.",
        ],
        questions: [
          list("Quem responde pelos erros da IA?", [
            "As pessoas e empresas envolvidas",
            "A própria IA, sozinha",
            "Ninguém, foi um acidente",
          ]),
          list(
            "Você entregou um texto da IA com erro. De quem é a responsabilidade?",
            ["Sua, que entregou", "Da ferramenta usada", "Do professor"],
          ),
          list('"Foi o sistema que decidiu." O que falta nessa frase?', [
            "Uma pessoa que explique e revise",
            "O nome do sistema e a versão",
            "Um pedido para tentar de novo",
          ]),
          list("O que é supervisão humana?", [
            "Uma pessoa acompanha e pode corrigir",
            "A IA acompanha o trabalho das pessoas",
            "Uma câmera grava todos na sala",
          ]),
          list(
            "A IA recusou um currículo bom. O que a empresa deve permitir?",
            [
              "Pedir revisão por uma pessoa",
              "Enviar o mesmo currículo mil vezes",
              "Pagar para passar na frente",
            ],
          ),
          list("Quem define os objetivos de uma IA?", [
            "Quem a cria e usa",
            "A própria IA",
            "Os dados sozinhos",
          ]),
          list("PL 2338/2023 é o quê?", [
            "Projeto de lei sobre IA",
            "Nome de um robô",
            "Modelo de computador",
          ]),
          list("Um projeto de lei já vale como lei?", [
            "Não, precisa ser aprovado e sancionado",
            "Sim, desde o dia em que foi escrito",
            "Sim, quando sai no jornal",
          ]),
          list("Como saber se a lei de IA já foi aprovada?", [
            "Ver no site da Câmara ou do Senado",
            "Ver um vídeo do ano passado",
            "Perguntar em um grupo de mensagens",
          ]),
          list("Qual atitude mostra responsabilidade?", [
            "Conferir antes de publicar",
            "Publicar e ver no que dá",
            "Culpar a ferramenta",
          ]),
        ],
      },
    ],
  },
  {
    title: "Unidade 5 · IA e mundo do trabalho",
    description: "Aulas 17 a 20",
    goal: "Entender como a IA muda as profissões e planejar o próprio caminho na área de TI.",
    lessons: [
      {
        title: "O que muda nas profissões",
        summary: [
          "A IA muda tarefas mais do que profissões inteiras.",
          "Tarefas repetitivas são as primeiras a mudar.",
          "Um relatório de 2025 do Fórum Econômico Mundial prevê, até 2030, 170 milhões de vagas novas e 92 milhões extintas, por várias causas.",
        ],
        questions: [
          list("O que a IA muda com mais frequência?", [
            "Tarefas dentro das profissões",
            "O número de horas do dia",
            "A idade dos trabalhadores",
          ]),
          list("Qual tarefa é mais fácil de automatizar?", [
            "Copiar dados de fichas",
            "Consolar um paciente",
            "Negociar um acordo",
          ]),
          list("Qual tarefa é mais difícil de automatizar?", [
            "Cuidar de uma pessoa",
            "Somar notas",
            "Separar e-mails",
          ]),
          list("No relatório, qual é o saldo até 2030?", [
            "78 milhões de vagas a mais",
            "92 milhões de vagas a menos",
            "Nenhuma mudança",
          ]),
          list("Esse relatório é uma certeza?", [
            "Não, é uma previsão",
            "Sim, já aconteceu",
            "Sim, é uma lei",
          ]),
          list(
            "Um caixa passa a orientar clientes no autoatendimento. O que houve?",
            [
              "A função se transformou",
              "A profissão foi proibida",
              "A função ficou igual",
            ],
          ),
          list("O que pesa mais em um mercado que muda?", [
            "Continuar aprendendo",
            "Decorar um programa só",
            "Evitar tecnologia",
          ]),
          list("Quem pode ser mais prejudicado?", [
            "Quem não tem acesso à formação",
            "Quem sempre se atualiza",
            "Quem já trabalha com IA",
          ]),
          list("Um designer usa IA para rascunhos. O que continua dele?", [
            "A escolha e o acabamento",
            "Nada",
            "Só o nome do arquivo",
          ]),
          list("Qual pergunta ajuda a analisar uma profissão?", [
            "Quais tarefas podem mudar?",
            "Qual roupa se usa?",
            "Quem é o mais velho?",
          ]),
        ],
      },
      {
        title: "Impactos sociais da IA",
        summary: [
          "Benefícios: acesso, saúde, acessibilidade, produtividade.",
          "Riscos: desemprego em algumas áreas, desigualdade, vigilância e gasto de energia.",
          "O efeito depende de escolhas: leis, educação e acesso para todos.",
        ],
        questions: [
          list("Qual é um benefício social da IA?", [
            "Legenda automática para surdos",
            "Menos privacidade nas ruas",
            "Mais notícias falsas",
          ]),
          list("Qual é um risco social da IA?", [
            "Aumentar a desigualdade",
            "Melhorar a acessibilidade",
            "Traduzir textos",
          ]),
          list("O que é exclusão digital?", [
            "Ficar sem acesso ou preparo para usar",
            "Sair de uma rede social por vontade própria",
            "Apagar um arquivo do computador",
          ]),
          list("Uma cidade só atende por chatbot. Quem pode ficar de fora?", [
            "Quem não tem internet ou prática",
            "Quem tem celular novo e internet",
            "Quem trabalha com tecnologia",
          ]),
          cards("Câmeras com IA em todo lugar levantam qual questão?", [
            "Privacidade",
            "Moda",
            "Culinária",
          ]),
          list("Grandes IAs têm qual custo ambiental?", [
            "Consumo de energia e água",
            "Nenhum, tudo é virtual",
            "Só o papel dos manuais",
          ]),
          list("O que ajuda a espalhar os benefícios?", [
            "Acesso e formação para todos",
            "Vender só para ricos",
            "Proibir a escola de ensinar",
          ]),
          cards(
            "A legenda automática errou um termo. O que ela ainda precisa?",
            ["Revisão humana", "Mais brilho", "Ser desligada"],
          ),
          list("Quem deve participar do debate sobre IA?", [
            "Toda a sociedade",
            "Só os programadores",
            "Só as empresas",
          ]),
          list("O efeito da IA na sociedade já está decidido?", [
            "Não, depende de escolhas",
            "Sim, será só positivo",
            "Sim, será só negativo",
          ]),
        ],
      },
      {
        title: "Novas carreiras",
        summary: [
          "Analista de dados: transforma dados em respostas. Engenheiro de aprendizado de máquina: cria modelos.",
          "Ética e governança de IA: cuida de regras e riscos. Designer de interação: cuida da conversa com o usuário.",
          "Suporte a sistemas automatizados: uma porta de entrada para o técnico.",
        ],
        questions: [
          list("Quem transforma dados em respostas para a empresa?", [
            "Analista de dados",
            "Editor de vídeo",
            "Técnico de som",
          ]),
          list("Quem cria e ajusta modelos de IA?", [
            "Engenheiro de aprendizado de máquina",
            "Técnico em manutenção de impressoras",
            "Editor de fotos e vídeos",
          ]),
          list("Quem cuida de regras e riscos da IA?", [
            "Profissional de ética e governança",
            "Desenvolvedor de jogos digitais",
            "Vendedor de computadores",
          ]),
          list("Quem planeja como o usuário conversa com o sistema?", [
            "Designer de interação",
            "Analista de estoque",
            "Eletricista",
          ]),
          list("Qual área combina com o técnico em Informática no começo?", [
            "Suporte a sistemas automatizados",
            "Direção de hospitais",
            "Cirurgia com robôs",
          ]),
          list("Qual conhecimento ajuda quase todas essas carreiras?", [
            "Lógica de programação",
            "Edição de vídeos curtos",
            "Montagem de móveis",
          ]),
          cards("Qual linguagem é muito usada em IA?", [
            "Python",
            "HTML",
            "Braille",
          ]),
          list("Qual habilidade humana é valorizada?", [
            "Comunicação",
            "Digitar sem ler",
            "Trabalhar calado sempre",
          ]),
          list("Um colega gosta de leis e tecnologia. Qual área sugerir?", [
            "Ética e governança de IA",
            "Montagem de móveis",
            "Edição de som",
          ]),
          list("Precisa ser gênio em matemática para trabalhar com IA?", [
            "Não, há funções variadas",
            "Sim, em todas",
            "Sim, desde criança",
          ]),
        ],
      },
      {
        title: "IA na área de Informática",
        summary: [
          "Programação: sugere código. Suporte: classifica chamados. Segurança: nota acessos estranhos.",
          "Logs: a IA acha o erro no meio de milhares de linhas.",
          "O técnico confere: código sugerido pode ter erro ou falha de segurança.",
        ],
        questions: [
          list("Como a IA ajuda na programação?", [
            "Sugerindo e explicando código",
            "Digitando sem ninguém pedir",
            "Trocando o teclado",
          ]),
          list("O código da IA funcionou. O que falta?", [
            "Entender, testar e revisar",
            "Nada, já está pronto",
            "Trocar o nome das variáveis",
          ]),
          list("Como a IA ajuda no suporte técnico?", [
            "Separando chamados por assunto",
            "Trocando a fonte queimada",
            "Limpando a placa",
          ]),
          list("Como a IA ajuda na segurança?", [
            "Notando acessos fora do padrão",
            "Criando senhas fáceis de lembrar",
            "Liberando todos os acessos",
          ]),
          list("O que são logs?", [
            "Registros do que o sistema fez",
            "Programas que apagam vírus",
            "Senhas dos administradores",
          ]),
          list("Pode colar a senha do servidor no chatbot para pedir ajuda?", [
            "Não, nunca",
            "Sim, se for rápido",
            "Sim, se apagar depois",
          ]),
          list("A IA sugeriu um comando que você não conhece. O que fazer?", [
            "Pesquisar antes de executar",
            "Executar no servidor real",
            "Mandar para a turma",
          ]),
          list("Qual é o melhor lugar para testar código da IA?", [
            "Um ambiente de testes",
            "O sistema da escola em uso",
            "O PC do cliente",
          ]),
          list("O alerta automático avisou uma falha às 3h. Qual é o ganho?", [
            "Agir antes de o problema crescer",
            "Esperar todos reclamarem",
            "Não precisar mais de técnico",
          ]),
          list("Quem usa só código pronto sem entender perde o quê?", [
            "A chance de aprender e corrigir",
            "O direito de usar o computador",
            "Espaço no disco do computador",
          ]),
        ],
      },
      {
        title: "Competências para o futuro",
        summary: [
          "Técnicas: lógica, dados, redes e segurança.",
          "Humanas: pensamento crítico, criatividade, comunicação e trabalho em equipe.",
          "Saber perguntar e saber conferir são habilidades de quem usa IA.",
        ],
        questions: [
          list("Qual é uma competência humana?", [
            "Pensamento crítico",
            "Fazer cópia de arquivo",
            "Somar rápido",
          ]),
          list("Qual é uma competência técnica?", [
            "Lógica de programação",
            "Empatia com o cliente",
            "Paciência em grupo",
          ]),
          list("O que é pensamento crítico?", [
            "Analisar antes de aceitar",
            "Criticar as pessoas",
            "Discordar de tudo",
          ]),
          list("Por que saber perguntar é importante com IA?", [
            "Pergunta clara gera resposta melhor",
            "Pergunta curta sempre gera acerto",
            "A IA cobra por pergunta errada",
          ]),
          list("O que é aprender a aprender?", [
            "Buscar e testar por conta própria",
            "Decorar tudo na véspera",
            "Esperar alguém ensinar cada passo",
          ]),
          list("A IA dá 10 ideias. Qual habilidade escolhe a melhor?", [
            "Julgamento humano",
            "Velocidade do PC",
            "Sorte",
          ]),
          list("Quem trabalha em equipe usa bem a IA como?", [
            "Combinando como usar e revisar",
            "Escondendo dos colegas que usou",
            "Deixando uma pessoa fazer tudo",
          ]),
          list("O que mostrar em um portfólio?", [
            "Projetos com explicação do seu papel",
            "Textos da IA sem dizer de onde vieram",
            "Trabalhos feitos por outros colegas",
          ]),
          list("Usou IA no projeto do portfólio. O que escrever?", [
            "O que você fez e o que a IA fez",
            "Que fez tudo sozinho, sem ajuda",
            "Que não lembra como foi feito",
          ]),
          list("Qual hábito mantém a pessoa atualizada?", [
            "Estudar um pouco toda semana",
            "Estudar uma vez na vida",
            "Esperar um curso perfeito",
          ]),
        ],
      },
      {
        title: "IA e projeto de vida",
        summary: [
          "Projeto de vida: quem sou, o que quero e quais passos vou dar.",
          "A tecnologia muda, então o plano também pode mudar.",
          "Comece pelo que você gosta, pelo que sabe e pelo que precisa aprender.",
        ],
        questions: [
          list("O que é projeto de vida?", [
            "Plano com interesses, metas e passos",
            "Contrato que não pode ser mudado",
            "Lista de empregos da cidade",
          ]),
          list("O plano pode mudar?", [
            "Sim, conforme a vida e o mercado",
            "Não, mudar mostra fraqueza",
            "Não, depois de escrito vale sempre",
          ]),
          list("Qual é uma boa meta?", [
            "Fazer um curso de Python até junho",
            "Ser o melhor do mundo em tudo",
            "Aprender alguma coisa algum dia",
          ]),
          list("Qual é um bom primeiro passo?", [
            "Conversar com quem trabalha na área",
            "Esperar alguém oferecer uma vaga",
            "Escolher a carreira do melhor amigo",
          ]),
          list("A IA pode ajudar no projeto de vida como?", [
            "Dando ideias para você avaliar",
            "Escolhendo a carreira por você",
            "Garantindo a vaga de emprego",
          ]),
          list("Gosta de arte e tecnologia. Qual caminho combina?", [
            "Design digital com IA",
            "Só contabilidade",
            "Nenhum",
          ]),
          list("O que o curso técnico oferece?", [
            "Base prática para começar",
            "Emprego garantido no fim",
            "Dispensa de estudar mais",
          ]),
          list("Tem medo de a IA tirar vagas. O que ajuda?", [
            "Desenvolver habilidades e se informar",
            "Evitar qualquer contato com tecnologia",
            "Desistir da área de informática",
          ]),
          list("A quem pedir ajuda no planejamento?", [
            "Professor e família",
            "A um site qualquer",
            "A ninguém",
          ]),
          list("O que revisar todo semestre?", [
            "Metas e próximos passos",
            "A cor do caderno",
            "O horário do lanche",
          ]),
        ],
      },
    ],
  },
  {
    title: "Unidade 6 · Ferramentas de IA",
    description: "Aulas 21 a 24",
    goal: "Usar ferramentas de texto, imagem, som e vídeo com bons comandos e olhar crítico.",
    lessons: [
      {
        title: "Conhecer as ferramentas",
        summary: [
          "Texto e conversa: ChatGPT, Gemini e Copilot. Imagem: Canva, Firefly e Leonardo.",
          "Som e vídeo: Suno, Runway, Pika e D-ID. Aprendizado de máquina: Teachable Machine.",
          "Planos gratuitos têm limites e mudam. Confira idade mínima, custo e regras antes.",
        ],
        questions: [
          list("Qual ferramenta é de conversa e texto?", [
            "Gemini",
            "Suno",
            "Teachable Machine",
          ]),
          cards("Qual ferramenta cria músicas?", ["Suno", "Copilot", "Canva"]),
          list("Qual ferramenta treina modelos simples sem código?", [
            "Teachable Machine",
            "Microsoft Copilot",
            "Google Tradutor",
          ]),
          cards("Qual ferramenta cria vídeos?", [
            "Runway",
            "Notion",
            "Copilot",
          ]),
          cards("Qual ferramenta ajuda em cartazes e imagens?", [
            "Canva",
            "Suno",
            "Padlet",
          ]),
          list("O que conferir antes de criar uma conta?", [
            "Idade mínima, custo e uso dos dados",
            "Cores, logotipo e nome do site",
            "Quantos famosos usam a ferramenta",
          ]),
          cards('"Gratuito" costuma significar o quê?', [
            "Uso com limites",
            "Uso sem fim",
            "Uso sem regras",
          ]),
          list(
            "Ferramenta nova e desconhecida pede sua senha do e-mail. O que fazer?",
            ["Não informar", "Informar uma vez", "Informar e trocar"],
          ),
          list("O que anotar na lista comentada?", [
            "Nome, uso, exemplo e cuidados",
            "Só o nome e o endereço",
            "Só o que os outros acharam",
          ]),
          list("Qual tipo de conta usar na escola?", [
            "A que o professor orientar",
            "A de um colega mais velho",
            "Uma com idade inventada",
          ]),
        ],
      },
      {
        title: "Escrever bons comandos (prompts)",
        summary: [
          "Prompt é o pedido feito à IA.",
          "Um bom prompt diz: tarefa, contexto, público, formato e limites.",
          "Não ficou bom? Ajuste e peça de novo.",
        ],
        questions: [
          list("O que é um prompt?", [
            "O pedido escrito para a IA",
            "A resposta que a IA escreve",
            "O nome da empresa da IA",
          ]),
          list("Qual prompt é melhor?", [
            "Explique o que é rede LAN para o 1º ano, em 5 linhas",
            "Me fale tudo o que existe sobre redes de computadores",
            "Rede LAN, por favor, bem explicado e bonito",
          ]),
          list('O que falta em "faça um texto"?', [
            "Tema, público e tamanho",
            "Por favor e obrigado",
            "Nome da ferramenta usada",
          ]),
          cards('"Em uma tabela com 3 colunas" define o quê?', [
            "O formato",
            "O público",
            "O autor",
          ]),
          cards('"Para alunos de 15 anos" define o quê?', [
            "O público",
            "O tamanho",
            "A fonte",
          ]),
          list("A resposta veio longa demais. O que fazer?", [
            "Pedir uma versão com limite de linhas",
            "Copiar tudo assim mesmo no trabalho",
            "Trocar de ferramenta sem ler",
          ]),
          list("Dar um exemplo do que você quer ajuda?", [
            "Sim, mostra o estilo esperado",
            "Não, a IA só copia o exemplo",
            "Não, exemplos confundem a IA",
          ]),
          list(
            "Qual parte está faltando?\nTarefa: criar 5 perguntas\nTema: segurança na internet\nPúblico: ______",
            [
              "Para quem são as perguntas",
              "Quem criou a ferramenta de IA",
              "Qual computador será usado",
            ],
          ),
          cards("O que não colocar no prompt?", [
            "Dados pessoais",
            "O tema",
            "O objetivo",
          ]),
          list("A IA entendeu errado. Qual é a melhor atitude?", [
            "Explicar melhor e tentar de novo",
            "Repetir igual, em maiúsculas",
            "Trocar de computador",
          ]),
        ],
      },
      {
        title: "IA na produção de textos",
        summary: [
          "A IA ajuda a ter ideias, organizar, revisar e adaptar.",
          "O texto final é seu: leia, corrija, complete e dê a sua opinião.",
          "Registre o que a IA fez e o que você fez.",
        ],
        questions: [
          list("Qual é um bom uso da IA em textos?", [
            "Pedir ideias para começar",
            "Entregar sem ler",
            "Inventar entrevistas",
          ]),
          list("O que fazer com o texto gerado?", [
            "Ler, conferir e reescrever",
            "Entregar igual, sem mudar",
            "Trocar só o título e entregar",
          ]),
          cards("Entregar texto da IA como se fosse só seu é o quê?", [
            "Desonesto",
            "Criativo",
            "Obrigatório",
          ]),
          list("O texto da IA ficou genérico. O que acrescentar?", [
            "Exemplos da sua realidade",
            "Mais palavras difíceis",
            "Mais espaço entre as linhas",
          ]),
          list("A IA citou um livro. O que fazer?", [
            "Verificar se ele existe",
            "Citar, a IA já conferiu",
            "Mudar o nome do autor",
          ]),
          list("Qual pedido ajuda você a aprender?", [
            "Aponte meus erros e explique",
            "Faça tudo por mim",
            "Escreva sem erros e pronto",
          ]),
          list("O que registrar no trabalho?", [
            "Prompt, texto inicial e mudanças",
            "Só a versão final pronta",
            "Só o nome da ferramenta",
          ]),
          list("Pediu um resumo de um texto. Qual é o risco?", [
            "Faltar algo importante",
            "O texto original sumir",
            "Aprender demais",
          ]),
          list("O professor proibiu IA nesta atividade. O que fazer?", [
            "Respeitar a regra",
            "Usar escondido",
            "Usar só um pouco",
          ]),
          list("Quem é o autor do texto final revisado?", [
            "O estudante, que indica a ajuda da IA",
            "A IA, porque escreveu a primeira versão",
            "A empresa que criou a ferramenta",
          ]),
        ],
      },
      {
        title: "IA na criação de imagens",
        summary: [
          "Descreva: o que aparece, onde, estilo, cores e enquadramento.",
          "A mesma descrição pode gerar imagens diferentes.",
          "Cuidados: não copiar o estilo ou personagem de alguém sem direito, e não usar rosto de pessoas reais sem permissão.",
        ],
        questions: [
          list("O que não pode faltar no pedido de imagem?", [
            "O que deve aparecer",
            "O seu CPF",
            "A marca do celular",
          ]),
          list("Qual descrição é mais completa?", [
            "Jangada no mar ao pôr do sol, pintura em aquarela",
            "Uma imagem bem bonita, moderna e com muita qualidade",
            "Um barco no mar",
          ]),
          cards('"Em aquarela" define o quê?', [
            "O estilo",
            "O lugar",
            "O tamanho",
          ]),
          cards('"Vista de cima" define o quê?', [
            "O enquadramento",
            "A cor",
            "O tema",
          ]),
          list("Mesmo pedido, duas imagens diferentes. É normal?", [
            "Sim, a geração varia",
            "Não, indica um defeito",
            "Não, a conta foi invadida",
          ]),
          list("Que erro é comum em imagens de IA?", [
            "Detalhes estranhos e textos errados",
            "Imagem que sempre sai em preto e branco",
            "Imagem igual à de todo mundo",
          ]),
          list("Quer usar um personagem famoso no cartaz. O que lembrar?", [
            "Ele tem direitos de autor",
            "É livre na internet",
            "Basta mudar a cor",
          ]),
          cards("Quer gerar a imagem de um colega. O que precisa?", [
            "Permissão dele",
            "Só o nome",
            "Uma piada",
          ]),
          cards(
            "Pela lei brasileira de direitos autorais, quem pode ser autor?",
            ["Uma pessoa", "A IA", "O computador"],
          ),
          list("Como apresentar a imagem criada?", [
            "Com o prompt e o aviso de IA",
            "Como se fosse uma foto real",
            "Sem dizer como foi feita",
          ]),
        ],
      },
      {
        title: "IA na geração de sons e vídeos",
        summary: [
          "Som: música, voz e efeitos. Vídeo: cenas curtas a partir de texto ou foto.",
          "Planos gratuitos costumam ter poucos segundos, poucos créditos ou marca d'água.",
          "Imitar a voz de alguém sem permissão não pode.",
        ],
        questions: [
          list("O que uma IA de música precisa receber?", [
            "Tema, estilo e clima",
            "A partitura de um famoso",
            "O CPF do cantor",
          ]),
          list("O que é marca d'água no vídeo?", [
            "Um sinal da ferramenta usada",
            "Um defeito na tela do celular",
            "O nome do ator do vídeo",
          ]),
          list("Por que o vídeo de IA costuma ser curto?", [
            "Gerar vídeo exige muito cálculo",
            "A lei proíbe vídeo longo",
            "O celular não aguenta ver",
          ]),
          list("Quer clonar a voz do diretor para brincar. O que fazer?", [
            "Não fazer sem autorização",
            "Fazer e postar",
            "Fazer só para a turma",
          ]),
          list("Qual é um bom uso de voz de IA?", [
            "Narrar um texto para quem não enxerga",
            "Imitar um colega sem ele saber",
            "Fingir ser o professor em um áudio",
          ]),
          list("O vídeo será mostrado na feira. O que incluir?", [
            "Aviso de que foi feito com IA",
            "O nome de um ator famoso",
            "Nada",
          ]),
          list("Antes de gerar o vídeo, o que ajuda?", [
            "Um roteiro com as cenas",
            "Uma câmera profissional",
            "Um ator já contratado",
          ]),
          list("A mão do personagem aparece com 6 dedos. O que é?", [
            "Erro comum de geração",
            "Efeito obrigatório",
            "Vírus",
          ]),
          list("Tem poucos créditos gratuitos. O que fazer?", [
            "Planejar bem cada pedido",
            "Gerar sem pensar",
            "Criar várias contas falsas",
          ]),
          list("A música ficou parecida com uma famosa. O que fazer?", [
            "Não publicar e gerar outra",
            "Publicar e ver se alguém nota",
            "Trocar o título e publicar",
          ]),
        ],
      },
      {
        title: "Limites e alucinações",
        summary: [
          "Alucinação: a IA inventa algo falso com aparência de verdade.",
          "Ela pode estar desatualizada, errar contas e não conhecer a sua escola.",
          "Compare com fontes e com o que uma pessoa faria.",
        ],
        questions: [
          list("O que é alucinação da IA?", [
            "Informação inventada que parece certa",
            "Resposta curta demais para a pergunta",
            "Falha de energia no servidor",
          ]),
          list("Por que ela inventa?", [
            "Gera o texto mais provável, não o verdadeiro",
            "Quer enganar a pessoa para ganhar tempo",
            "Tem preguiça de procurar na internet",
          ]),
          list("Qual pergunta tem mais risco de erro?", [
            "O nome da diretora da sua escola",
            "O nome da capital do Brasil",
            "O número de dias da semana",
          ]),
          list("Como conferir um dado?", [
            "Em uma fonte confiável",
            "Perguntando de novo à mesma IA",
            "Pelo tamanho do texto",
          ]),
          list(
            'A IA mudou a resposta quando você disse "tem certeza?". O que isso mostra?',
            [
              "Que é preciso conferir fora dela",
              "Que ela ficou com medo",
              "Que a segunda está sempre certa",
            ],
          ),
          list("No que o ser humano leva vantagem?", [
            "Vivência e senso do que importa",
            "Velocidade de digitação",
            "Memória de textos",
          ]),
          list("No que a IA leva vantagem?", [
            "Rapidez para gerar rascunhos",
            "Sentir empatia",
            "Conhecer a sua história",
          ]),
          list("Comparou seu texto com o da IA. O que observar?", [
            "Clareza, erros e exemplos reais",
            "Só qual ficou mais comprido",
            "Só qual tem palavras difíceis",
          ]),
          list("A IA não sabe algo recente. Por quê?", [
            "O treino terminou antes",
            "Ela esqueceu",
            "Ela não gosta do tema",
          ]),
          list("Qual é a melhor forma de usar IA?", [
            "Como apoio, com revisão",
            "Como dona da verdade",
            "Como substituta do estudo",
          ]),
        ],
      },
    ],
  },
  {
    title: "Unidade 7 · Aprendizado de Máquina na prática",
    description: "Aulas 25 a 28",
    goal: "Treinar, testar e melhorar um modelo simples com o Teachable Machine.",
    lessons: [
      {
        title: "As etapas do projeto de ML",
        summary: [
          "Machine Learning (ML) é o mesmo que Aprendizado de Máquina.",
          "Etapas: definir o problema, juntar dados, treinar, testar, melhorar e usar.",
          "Classe é cada categoria que o modelo vai reconhecer.",
        ],
        questions: [
          list("O que é Machine Learning?", [
            "Aprendizado de Máquina",
            "Limpeza de máquina",
            "Máquina de escrever",
          ]),
          list("Qual é a primeira etapa?", [
            "Definir o problema",
            "Treinar o modelo",
            "Testar o modelo",
          ]),
          list("O que vem depois de juntar os dados?", [
            "Treinar",
            "Definir o problema",
            "Desistir",
          ]),
          cards("O que vem depois de treinar?", [
            "Testar",
            "Juntar o time",
            "Escolher o nome",
          ]),
          list("O que é uma classe no modelo?", [
            "Uma categoria a reconhecer",
            "Um erro encontrado no teste",
            "Uma foto enviada",
          ]),
          cards(
            'Reconhecer "polegar para cima" e "para baixo". Quantas classes?',
            ["2", "1", "10"],
          ),
          cards(
            "Modelo que separa papel, plástico, vidro e metal. Quantas classes?",
            ["4", "3", "2"],
          ),
          list("Por que não programar uma regra para cada foto?", [
            "Há variações demais",
            "Fotos não abrem no PC",
            "É proibido",
          ]),
          list("O teste foi ruim. Para onde voltar?", [
            "Para os dados e o treino",
            "Para o fim",
            "Para o nome do projeto",
          ]),
          cards("O modelo pronto recebe o quê?", [
            "Exemplos novos",
            "Só os antigos",
            "Elogios",
          ]),
        ],
      },
      {
        title: "Conhecer o Teachable Machine",
        summary: [
          "Ferramenta gratuita do Google, no navegador, sem programar.",
          "Reconhece imagens, sons e poses do corpo.",
          "Passos: criar as classes, gravar exemplos, clicar em treinar e ver o resultado.",
        ],
        questions: [
          cards("Onde o Teachable Machine funciona?", [
            "No navegador",
            "Só em servidor",
            "Só no videogame",
          ]),
          cards("Precisa saber programar para usar?", [
            "Não",
            "Sim, em Python",
            "Sim, em Java",
          ]),
          list("O que ele reconhece?", [
            "Imagens, sons e poses",
            "Cheiros e sabores",
            "Só textos longos",
          ]),
          list("Qual é o primeiro passo no projeto?", [
            "Criar e nomear as classes",
            "Exportar o modelo pronto",
            "Testar com fotos novas",
          ]),
          list("Como dar exemplos de imagem?", [
            "Pela webcam ou enviando arquivos",
            "Escrevendo o nome do objeto",
            "Descrevendo a cor em voz alta",
          ]),
          list("Qual botão vem depois dos exemplos?", [
            "Treinar o modelo",
            "Apagar as classes",
            "Fechar a aba",
          ]),
          list("O que as barras de porcentagem mostram?", [
            "A confiança em cada classe",
            "A quantidade de fotos enviadas",
            "O tempo que falta do treino",
          ]),
          list("Por que não fechar a aba durante o treino?", [
            "O treino acontece no navegador",
            "O computador pode queimar",
            "As fotos vão para outro site",
          ]),
          cards("Quer reconhecer palmas e assobio. Qual projeto escolher?", [
            "Som",
            "Imagem",
            "Pose",
          ]),
          cards("Quer reconhecer braços levantados. Qual projeto escolher?", [
            "Pose",
            "Som",
            "Texto",
          ]),
        ],
      },
      {
        title: "Preparar bons exemplos",
        summary: [
          "Varie: ângulo, distância, luz, fundo e pessoas.",
          "Quantidade parecida em cada classe.",
          'Crie uma classe "nada" para quando não houver objeto.',
        ],
        questions: [
          list("Como melhorar as fotos do treino?", [
            "Variar ângulo, luz e fundo",
            "Tirar todas do mesmo ângulo",
            "Usar uma foto repetida",
          ]),
          list("Classe A tem 200 fotos e a B tem 10. Qual é o problema?", [
            "Desequilíbrio entre as classes",
            "Excesso de fotos na classe B",
            "Falta de uma terceira classe",
          ]),
          list(
            "Todas as fotos da caneta foram na mesa azul. O que a IA pode aprender?",
            [
              "A mesa azul no lugar da caneta",
              "A marca e o preço da caneta",
              "O nome de quem tirou a foto",
            ],
          ),
          list('Para que serve a classe "nada"?', [
            "Para quando não há objeto",
            "Para apagar o modelo",
            "Para guardar erros",
          ]),
          list("Só um aluno fez os gestos. O que pode ocorrer?", [
            "Falhar com outras pessoas",
            "Acertar com todos",
            "Aprender o nome dele",
          ]),
          list("Fotos borradas ajudam?", [
            "Pouco, e podem atrapalhar",
            "Sim, são as melhores",
            "Sim, se forem muitas",
          ]),
          list("Vai usar o rosto de colegas. O que fazer antes?", [
            "Pedir autorização",
            "Fotografar escondido",
            "Usar e contar depois",
          ]),
          list("Duas classes muito parecidas: lápis e caneta. O que ajuda?", [
            "Mais exemplos e detalhes de perto",
            "Menos exemplos, para não confundir",
            "Dar o mesmo nome para as duas",
          ]),
          list("O projeto é sobre lixo. Onde conseguir exemplos?", [
            "Fotografando materiais da escola",
            "Usando desenhos feitos de memória",
            "Copiando cenas de um filme",
          ]),
          cards(
            "Qual conjunto é melhor?\nA: 50 fotos iguais\nB: 50 fotos variadas",
            ["B", "A", "Tanto faz"],
          ),
        ],
      },
      {
        title: "Testar e medir acertos",
        summary: [
          "Teste com exemplos que não entraram no treino.",
          "Acurácia = acertos dividido pelo total de testes. 8 de 10 = 80%.",
          "Anote em uma tabela: exemplo, resposta e se acertou.",
        ],
        questions: [
          list("Por que testar com exemplos novos?", [
            "Para ver se aprendeu de verdade",
            "Para gastar menos tempo",
            "Para confundir",
          ]),
          cards("O modelo acertou 8 de 10. Qual é a acurácia?", [
            "80%",
            "8%",
            "18%",
          ]),
          cards("O modelo acertou 18 de 20. Qual é a acurácia?", [
            "90%",
            "18%",
            "80%",
          ]),
          cards("O modelo acertou 15 de 20. Qual é a acurácia?", [
            "75%",
            "15%",
            "85%",
          ]),
          cards("O modelo acertou 10 de 40. Qual é a acurácia?", [
            "25%",
            "40%",
            "10%",
          ]),
          cards("Quantos erros há em 50 testes com 90% de acerto?", [
            "5",
            "9",
            "45",
          ]),
          list("O que a tabela de testes deve ter?", [
            "Exemplo, resposta e acerto",
            "Nome e idade do grupo",
            "Só os testes que deram certo",
          ]),
          cards(
            "Qual é a acurácia deste teste?\nlata -> metal   (certo)\ncopo -> vidro   (errado)\nfolha -> papel  (certo)\njornal -> papel (certo)",
            ["75%", "50%", "100%"],
          ),
          list(
            "90% de acerto geral, mas erra sempre o vidro. O que concluir?",
            ["Falta olhar cada classe", "Está perfeito", "O vidro não existe"],
          ),
          list("A confiança foi 55% e 45%. O que isso mostra?", [
            "O modelo está em dúvida",
            "O modelo tem certeza",
            "O modelo travou",
          ]),
        ],
      },
      {
        title: "Entender os erros",
        summary: [
          "Causas comuns: poucos exemplos, pouca variedade, rótulo errado ou classes parecidas.",
          "Sobreajuste (overfitting): decora o treino e falha no novo.",
          "Erro é pista: mostra o que melhorar.",
        ],
        questions: [
          list("O que é sobreajuste?", [
            "Decorar o treino e falhar no novo",
            "Acertar tanto no treino quanto no teste",
            "Treinar com exemplos demais e variados",
          ]),
          cards("Acerta 100% no treino e 50% no teste. O que é?", [
            "Sobreajuste",
            "Sucesso total",
            "Falta de energia",
          ]),
          list("Qual comparação explica o sobreajuste?", [
            "Decorar respostas e errar na prova nova",
            "Entender o assunto e acertar questões novas",
            "Chegar atrasado no dia da prova",
          ]),
          list("O modelo falha à noite. O que faltou?", [
            "Exemplos com pouca luz",
            "Exemplos tirados de dia",
            "Um nome melhor para a classe",
          ]),
          list("Confunde copo e garrafa. O que fazer?", [
            "Dar mais exemplos variados dos dois",
            "Tirar as fotos difíceis e fingir que acertou",
            "Diminuir os exemplos das duas",
          ]),
          list("Achou 5 fotos na classe errada. O que fazer?", [
            "Corrigir e treinar de novo",
            "Deixar, a IA percebe sozinha",
            "Pôr mais 5 erradas na outra",
          ]),
          list("Depois de mudar os dados, o que fazer?", [
            "Treinar e testar de novo",
            "Só apresentar o resultado antigo",
            "Só trocar o nome do projeto",
          ]),
          list("O erro no projeto deve ser escondido?", [
            "Não, mostra o que foi aprendido",
            "Sim, erro sempre tira nota",
            "Sim, para não assustar o público",
          ]),
          list("Um modelo que erra pode ser usado para decidir algo grave?", [
            "Não sem supervisão humana",
            "Sim, se errar pouco",
            "Sim, se for rápido",
          ]),
          list("Qual é o ciclo de melhoria?", [
            "Testar, achar a causa, ajustar, repetir",
            "Testar uma vez, publicar e nunca mais mexer",
            "Ajustar tudo, sem testar nada",
          ]),
        ],
      },
      {
        title: "Aplicações reais do ML",
        summary: [
          "O mesmo princípio do modelo simples aparece em produtos reais.",
          "Foto: doença em folha. Som: máquina com defeito. Pose: exercício correto.",
          "Pense: qual entrada, quais classes e qual ação.",
        ],
        questions: [
          cards("Separar frutas maduras por câmera usa qual entrada?", [
            "Imagem",
            "Som",
            "Pose",
          ]),
          cards("Ouvir se um motor está com defeito usa qual entrada?", [
            "Som",
            "Imagem",
            "Texto",
          ]),
          cards("Corrigir a postura no agachamento usa qual entrada?", [
            "Pose",
            "Som",
            "Texto",
          ]),
          list("No app que reconhece folha doente, quais são as classes?", [
            "Folha saudável e folha doente",
            "Agricultor e engenheiro",
            "Celular e câmera fotográfica",
          ]),
          list(
            'O modelo reconheceu "vidro". Qual é a ação em uma lixeira inteligente?',
            [
              "Abrir o lado do vidro",
              "Abrir todas as tampas",
              "Pedir outra foto sempre",
            ],
          ),
          list("Um modelo da turma pode virar produto na hora?", [
            "Não, precisa de mais testes",
            "Sim, todo modelo já sai pronto",
            "Sim, se a turma gostar",
          ]),
          list("Qual ideia serve para acessibilidade?", [
            "Gesto que vira fala no computador",
            "Jogo com letras minúsculas",
            "Vídeo sem legenda",
          ]),
          list("O que a recomendação de músicas tem em comum com seu modelo?", [
            "Aprende com exemplos",
            "Usa webcam",
            "Tem duas classes",
          ]),
          list("Qual problema da escola um modelo de imagem pode ajudar?", [
            "Separar o lixo",
            "Marcar a data da prova",
            "Escolher o diretor",
          ]),
          list("O que definir ao imaginar uma aplicação?", [
            "Entrada, classes e ação",
            "Logotipo, cor e slogan",
            "Preço, loja e entrega",
          ]),
        ],
      },
    ],
  },
  {
    title: "Unidade 8 · Projeto integrador: do problema ao protótipo",
    description: "Aulas 29 a 32",
    goal: "Escolher um problema real, planejar no canvas e criar uma solução simples com IA.",
    lessons: [
      {
        title: "Encontrar um problema real",
        summary: [
          "Comece pelo problema, não pela ferramenta.",
          "Observe a escola, o bairro e a rotina. Pergunte a quem vive o problema.",
          "Um bom problema tem dono: alguém é afetado.",
        ],
        questions: [
          list("Por onde começar o projeto?", [
            "Pelo problema",
            "Pela ferramenta mais famosa",
            "Pelo nome",
          ]),
          list("Onde procurar problemas?", [
            "Na escola e na comunidade",
            "Em filmes de ficção científica",
            "Em listas prontas da internet",
          ]),
          list("Como saber se o problema é real?", [
            "Ouvindo quem é afetado",
            "Imaginando em casa",
            "Perguntando à IA",
          ]),
          list("Qual destes é um problema bem descrito?", [
            "Alunos novos se perdem para achar as salas",
            "A escola precisa ser mais moderna e legal",
            "Falta usar inteligência artificial em tudo",
          ]),
          list("Qual pergunta ajuda a entender o problema?", [
            "Quem sofre com isso e quando?",
            "Quem é o culpado?",
            "Qual é a cor preferida?",
          ]),
          list('"Vamos usar IA em alguma coisa." O que falta?', [
            "Um problema para resolver",
            "Um computador melhor",
            "Um slogan",
          ]),
          list("Em uma chuva de ideias, o que fazer primeiro?", [
            "Anotar todas, sem julgar",
            "Escolher logo uma",
            "Criticar as dos outros",
          ]),
          list("A biblioteca tem fila para achar livros. Quem ouvir?", [
            "Alunos e bibliotecária",
            "Só o líder do grupo",
            "Só quem nunca foi lá",
          ]),
          list("Qual problema é grande demais para 4 aulas?", [
            "Acabar com a fome no mundo",
            "Separar o lixo da sala",
            "Tirar dúvidas do uniforme",
          ]),
          list("O que registrar de cada ideia?", [
            "Problema, quem é afetado e uso da IA",
            "Nome do líder e cor do cartaz do grupo",
            "Só quantas pessoas gostaram",
          ]),
        ],
      },
      {
        title: "Escolher a ideia",
        summary: [
          "Critérios: é útil? dá tempo? há dados? é seguro? precisa mesmo de IA?",
          "Às vezes um cartaz ou uma planilha resolve melhor.",
          "Ideia simples e pronta vale mais que ideia enorme e parada.",
        ],
        questions: [
          list("Qual é um bom critério de escolha?", [
            "Dá para fazer no tempo que temos",
            "Parece com um filme famoso",
            "É a mais difícil de todas",
          ]),
          list("Uma lista resolve o problema. Precisa de IA?", [
            "Não, use o mais simples",
            "Sim, sempre",
            "Sim, para ficar bonito",
          ]),
          list("A ideia precisa de dados médicos dos alunos. O que fazer?", [
            "Trocar, há risco à privacidade",
            "Coletar sem contar para ninguém",
            "Pedir só aos amigos próximos",
          ]),
          list("O grupo tem 3 ideias. Como escolher?", [
            "Comparar pelos critérios",
            "Vence quem grita",
            "Sortear sem pensar",
          ]),
          list("Qual ideia é viável para a turma?", [
            "Chatbot com dúvidas sobre a biblioteca",
            "Carro que dirige sozinho até a escola",
            "Robô que substitui os professores",
          ]),
          list("Qual ideia usa imagem?", [
            "Reconhecer materiais recicláveis",
            "Resumir as notícias da escola",
            "Criar o hino da turma",
          ]),
          list("Qual ideia usa texto?", [
            "Criar guia do aluno novo com apoio da IA",
            "Contar palmas com o microfone da sala",
            "Reconhecer gestos com a webcam",
          ]),
          list("O que é viabilidade?", [
            "Ser possível com o que se tem",
            "Ser a ideia mais cara do grupo",
            "Ser algo que ninguém tentou",
          ]),
          list("Duas ideias empataram. O que perguntar?", [
            "Qual ajuda mais gente de verdade?",
            "Qual delas é a do líder do grupo?",
            "Qual parece mais complicada?",
          ]),
          list("Escolheram e descobriram que não dá. O que fazer?", [
            "Ajustar ou trocar cedo",
            "Fingir que deu certo",
            "Parar o projeto",
          ]),
        ],
      },
      {
        title: "O canvas do projeto",
        summary: [
          "Uma página com: problema, objetivo, público, ferramenta de IA, produto e cuidados éticos.",
          "Objetivo claro: ação + para quem + resultado.",
          "O canvas pode ser atualizado.",
        ],
        questions: [
          list("O que é o canvas?", [
            "O plano do projeto em uma página",
            "O relatório final com 20 páginas",
            "O cartaz pintado para a mostra",
          ]),
          cards("Qual parte diz quem vai usar?", [
            "Público-alvo",
            "Produto",
            "Ferramenta",
          ]),
          cards("Qual parte diz o que será entregue?", [
            "Produto",
            "Problema",
            "Público-alvo",
          ]),
          list("Qual objetivo é mais claro?", [
            "Criar um guia para os alunos do 1º ano acharem as salas",
            "Usar a tecnologia para melhorar a vida de todas as pessoas",
            "Fazer um projeto muito inovador",
          ]),
          cards('"Não usar fotos sem autorização" vai em qual parte?', [
            "Cuidados éticos",
            "Produto",
            "Público-alvo",
          ]),
          cards('"Teachable Machine" vai em qual parte?', [
            "Ferramenta de IA",
            "Problema",
            "Objetivo",
          ]),
          cards('"Alunos jogam plástico no lixo comum" vai em qual parte?', [
            "Problema",
            "Produto",
            "Ferramenta de IA",
          ]),
          list("O canvas pode mudar durante o projeto?", [
            "Sim, com registro",
            "Não, nunca",
            "Só no último dia",
          ]),
          list("Por que definir o produto cedo?", [
            "Todos sabem o que construir",
            "Para acabar antes de começar",
            "Para não testar",
          ]),
          list(
            "Qual parte está faltando neste canvas?\nProblema: fila na cantina\nObjetivo: prever a demanda\nFerramenta: planilha e IA\nProduto: gráfico semanal",
            [
              "Público e cuidados éticos",
              "Problema e objetivo",
              "Nome da cantina",
            ],
          ),
        ],
      },
      {
        title: "Desenvolver o protótipo",
        summary: [
          "Protótipo é uma primeira versão simples para testar.",
          "Dividam as tarefas e salvem tudo em uma pasta organizada.",
          "Façam a parte principal primeiro.",
        ],
        questions: [
          list("O que é um protótipo?", [
            "Primeira versão para testar",
            "Produto final à venda",
            "Desenho sem uso",
          ]),
          list("O que fazer primeiro?", [
            "A parte principal",
            "O enfeite",
            "Os agradecimentos",
          ]),
          list("Como dividir o trabalho?", [
            "Tarefas claras, com responsável e prazo",
            "Quem sabe mais faz tudo sozinho",
            "Cada um faz o que quiser, sem avisar",
          ]),
          list("Como nomear os arquivos?", [
            "projeto-lixo-versao2",
            "aaa final final 3",
            "sem título",
          ]),
          list("Por que salvar versões?", [
            "Para voltar se algo der errado",
            "Para ocupar o espaço do disco",
            "Para cada um ter um projeto",
          ]),
          list("A ferramenta escolhida saiu do ar. O que fazer?", [
            "Usar outra e registrar a troca",
            "Esperar até o dia da mostra",
            "Desistir do projeto todo",
          ]),
          list("A IA gerou o texto do guia. O que falta?", [
            "Conferir com a realidade da escola",
            "Imprimir logo, já está pronto",
            "Traduzir para o inglês",
          ]),
          list("Um colega está sem tarefa. O que fazer?", [
            "Combinar algo que ele possa fazer",
            "Tirar o nome dele do trabalho",
            "Reclamar com ele no grupo",
          ]),
          list("O que registrar no fim de cada aula?", [
            "O que foi feito e o que falta",
            "Só quem faltou naquele dia",
            "Só as partes que deram certo",
          ]),
          list("O protótipo está feio, mas funciona. Pode testar?", [
            "Sim, teste cedo",
            "Não, só quando ficar lindo",
            "Não, nunca",
          ]),
        ],
      },
      {
        title: "Testar e melhorar",
        summary: [
          "Deixe alguém de fora usar, sem explicar demais, e observe.",
          "Anote: o que funcionou, o que confundiu e o que falta.",
          "Escolha as melhorias mais importantes para o tempo que resta.",
        ],
        questions: [
          list("Quem deve testar o protótipo?", [
            "Alguém do público-alvo",
            "Só quem fez o projeto",
            "Só o professor",
          ]),
          list("O que fazer enquanto a pessoa testa?", [
            "Observar e anotar",
            "Fazer por ela",
            "Reclamar",
          ]),
          list("A pessoa não achou o botão. De quem é o problema?", [
            "Do protótipo, que pode melhorar",
            "Da pessoa, que não prestou atenção",
            "Do computador, que é antigo",
          ]),
          list("Muitas melhorias e pouco tempo. O que fazer?", [
            "Escolher as mais importantes",
            "Fazer todas pela metade",
            "Não fazer nenhuma",
          ]),
          list("Qual pergunta é boa depois do teste?", [
            "O que foi difícil para você?",
            "Você gostou muito, não foi?",
            "Você daria nota 10 para nós?",
          ]),
          list("O chatbot respondeu errado o horário. O que fazer?", [
            "Corrigir a informação e testar de novo",
            "Pedir que ninguém pergunte o horário",
            "Dizer que a IA nunca erra",
          ]),
          list("Depois do ajuste, o que fazer?", [
            "Testar outra vez",
            "Entregar sem ver",
            "Apagar os registros",
          ]),
          list("Crítica construtiva é o quê?", [
            "Aponta o problema e sugere melhora",
            "Diz só o que está ruim, sem explicar",
            "Elogia tudo para não magoar",
          ]),
          list("O que significa trabalhar em ciclos?", [
            "Criar, testar e melhorar várias vezes",
            "Fazer tudo de uma vez no último dia",
            "Repetir sempre a mesma versão",
          ]),
          list("O que registrar das melhorias?", [
            "O antes, o depois e o motivo",
            "Só o depois",
            "Só o nome de quem errou",
          ]),
        ],
      },
      {
        title: "Ética e registro do projeto",
        summary: [
          "Diga onde usou IA, com qual ferramenta e para quê.",
          "Peça autorização para fotos, vozes e dados.",
          "Cite as fontes e guarde os prompts principais.",
        ],
        questions: [
          list("O que declarar no projeto?", [
            "Onde e como a IA foi usada",
            "Só o que o grupo fez à mão",
            "Só o nome da escola",
          ]),
          list("Gravou a voz de um funcionário. O que é preciso?", [
            "Autorização dele",
            "Só a boa intenção",
            "Um microfone caro",
          ]),
          list("Por que guardar os prompts?", [
            "Mostram como o resultado foi feito",
            "São exigidos por lei federal",
            "Fazem a IA responder mais rápido",
          ]),
          list("Usou uma imagem da internet. O que fazer?", [
            "Ver se pode usar e citar a fonte",
            "Cortar a parte com o nome do autor",
            "Dizer que foi o grupo que fez",
          ]),
          list("O projeto pode prejudicar alguém. O que fazer?", [
            "Mudar antes de apresentar",
            "Apresentar e pedir desculpas",
            "Torcer para ninguém notar",
          ]),
          list(
            "O modelo funciona mal para quem usa cadeira de rodas. O que fazer?",
            [
              "Incluir exemplos e testar com eles",
              "Avisar que o projeto não é para todos",
              "Tirar essa parte da tabela",
            ],
          ),
          list("Os dados coletados não são mais precisos. O que fazer?", [
            "Apagar com segurança",
            "Guardar para sempre, por garantia",
            "Repassar para outro grupo",
          ]),
          list("Qual frase é uma boa declaração?", [
            "Usamos o Gemini para ideias e revisamos o texto",
            "A IA fez uma parte, mas não lembramos qual foi",
            "Fizemos tudo sozinhos, sem nenhuma ajuda",
          ]),
          cards("O formulário da pesquisa deve pedir o quê?", [
            "Só o necessário",
            "CPF e endereço",
            "Senha do celular",
          ]),
          cards("Quem responde pelo projeto?", [
            "O grupo",
            "A ferramenta",
            "A escola vizinha",
          ]),
        ],
      },
    ],
  },
  {
    title: "Unidade 9 · Projeto integrador: finalizar e comunicar",
    description: "Aulas 33 a 36",
    goal: "Organizar o projeto, montar os slides, ensaiar e usar o retorno dos colegas.",
    lessons: [
      {
        title: "O roteiro da apresentação",
        summary: [
          "Ordem: título, problema, objetivo, como a IA foi usada, etapas, resultado, cuidados éticos.",
          "Conte uma história: antes, durante e depois.",
          "Quem ouve não conhece o projeto: explique o básico.",
        ],
        questions: [
          cards("O que vem logo depois do título?", [
            "O problema",
            "O agradecimento",
            "O resultado",
          ]),
          list("O que não pode faltar no roteiro?", [
            "Como a IA foi usada",
            "A lista de presença",
            "A vida do inventor",
          ]),
          list("Qual ordem faz sentido?", [
            "Problema, solução, resultado",
            "Resultado, título, problema",
            "Agradecimento, problema, título",
          ]),
          list("Como começar de forma interessante?", [
            "Com uma situação real do problema",
            "Com um pedido de desculpas ao público",
            "Com a leitura das referências",
          ]),
          list("Qual título é melhor?", [
            "Lixo Certo: IA que ajuda a separar materiais",
            "Trabalho final da disciplina de Introdução à IA",
            "Projeto do nosso grupo",
          ]),
          list("O público não sabe o que é modelo. O que fazer?", [
            "Explicar com um exemplo simples",
            "Pular essa parte",
            "Usar palavras mais difíceis",
          ]),
          list("Em que momento falar dos limites?", [
            "Junto com os resultados",
            "Só se alguém reclamar",
            "Nunca, isso tira nota",
          ]),
          list("Qual formato pode ser usado?", [
            "Slides, cartaz ou demonstração",
            "Só um texto de 20 páginas",
            "Só uma mensagem de áudio",
          ]),
          list("O tempo é de 5 minutos. O que fazer?", [
            "Escolher o essencial",
            "Falar bem rápido",
            "Ignorar o tempo",
          ]),
          list("Qual frase fecha bem?", [
            "O que aprendemos e o próximo passo",
            "Foi só isso mesmo, desculpem",
            "Não deu tempo de fazer o resto",
          ]),
        ],
      },
      {
        title: "Finalizar o produto",
        summary: [
          "Lista de conferência: funciona? está claro? está completo? os créditos estão lá?",
          "Teste no computador que será usado no dia.",
          "Tenha um plano B: vídeo ou imagens da demonstração.",
        ],
        questions: [
          list("O que é a lista de conferência?", [
            "Itens a verificar antes de entregar",
            "Nomes das pessoas convidadas",
            "Perguntas que o público pode fazer",
          ]),
          list("Onde testar antes do dia?", [
            "No computador da apresentação",
            "Só no celular de um colega",
            "Só na casa do líder",
          ]),
          list("A internet pode cair. Qual é o plano B?", [
            "Vídeo da demonstração gravado",
            "Contar com a sorte no dia",
            "Pedir para trocar o dia",
          ]),
          list("O que revisar no texto?", [
            "Erros, clareza e fatos",
            "Só o tamanho da letra",
            "Só o número de páginas",
          ]),
          list("O produto resolve o problema do canvas? Quando perguntar?", [
            "Antes de entregar",
            "Depois da nota",
            "Nunca",
          ]),
          list("Falta uma parte pequena e há pouco tempo. O que fazer?", [
            "Dizer que é próxima etapa",
            "Fingir que a parte existe",
            "Trocar o tema do projeto",
          ]),
          list("Onde guardar a versão final?", [
            "Em dois lugares",
            "Só no pen drive de um colega",
            "Na Lixeira",
          ]),
          list("O que incluir nos créditos?", [
            "Integrantes, fontes e ferramentas de IA",
            "Só o nome de quem mais trabalhou",
            "Nomes de pessoas famosas da área",
          ]),
          list("Quem deve abrir o arquivo final para conferir?", [
            "Mais de uma pessoa do grupo",
            "Só quem fez a capa",
            "Só o professor, no dia",
          ]),
          list("Na véspera, é bom mudar tudo?", [
            "Não, só pequenos ajustes",
            "Sim, começar de novo",
            "Sim, trocar a ferramenta",
          ]),
        ],
      },
      {
        title: "Slides claros",
        summary: [
          "Uma ideia por slide. Pouco texto e letra grande.",
          "Imagem deve ajudar a entender, não só enfeitar.",
          "Contraste: letra escura em fundo claro, ou o contrário.",
        ],
        questions: [
          cards("Quantas ideias por slide?", ["Uma", "Cinco", "Todas"]),
          list("Quanto texto usar?", [
            "Frases curtas",
            "O texto inteiro da fala",
            "Nenhuma palavra",
          ]),
          list("Qual combinação dá para ler de longe?", [
            "Preto no branco",
            "Amarelo no branco",
            "Cinza-claro no branco",
          ]),
          list("Para que serve a imagem?", [
            "Ajudar a entender",
            "Ocupar o vazio",
            "Cobrir o texto",
          ]),
          list("A IA criou os slides. O que fazer?", [
            "Revisar conteúdo e deixar com a cara do grupo",
            "Apresentar sem ler, para não perder tempo",
            "Aumentar o número de slides e animações",
          ]),
          list("Qual slide mostra bem o resultado?", [
            "Gráfico simples com os acertos",
            "Tabela com todos os 200 testes",
            "Texto longo contando cada teste",
          ]),
          list("A letra está em tamanho 10. O que fazer?", [
            "Aumentar e cortar texto",
            "Pedir que cheguem perto",
            "Ler em voz baixa",
          ]),
          list("Muitas animações ajudam?", [
            "Não, distraem",
            "Sim, sempre",
            "Sim, em todo texto",
          ]),
          list("Onde pôr as fontes?", [
            "No último slide ou no rodapé",
            "Na capa, em letra grande",
            "Só na memória do grupo",
          ]),
          list("O slide tem um erro de português. Quando corrigir?", [
            "Assim que perceber",
            "Depois da apresentação",
            "Nunca",
          ]),
        ],
      },
      {
        title: "Falar em público",
        summary: [
          "Fale devagar, olhe para as pessoas e não leia o slide.",
          "Respire. Um pouco de nervosismo é normal.",
          "Decore a primeira frase: o começo fica mais fácil.",
        ],
        questions: [
          cards("Para onde olhar?", [
            "Para as pessoas",
            "Para o chão",
            "Só para o slide",
          ]),
          list("O que fazer com o slide?", [
            "Usar como apoio",
            "Ler palavra por palavra",
            "Ignorar que existe",
          ]),
          list("Deu branco. O que fazer?", [
            "Respirar e olhar o tópico",
            "Sair da sala sem falar",
            "Começar tudo do início",
          ]),
          list("O que ajuda no nervosismo?", [
            "Ensaiar várias vezes",
            "Não pensar nisso",
            "Falar o mais rápido possível",
          ]),
          cards("O que vale decorar?", [
            "A primeira frase",
            "O texto todo",
            "Nada",
          ]),
          list("Um colega travou. O que o grupo faz?", [
            "Ajuda com naturalidade",
            "Espera ele se virar",
            "Avisa o público do erro",
          ]),
          list("Que tom usar?", [
            "Claro e em volume bom",
            "Baixo, para não errar",
            "Muito alto, quase gritando",
          ]),
          list("Falou uma palavra errada. O que fazer?", [
            "Corrigir e seguir",
            "Começar tudo de novo",
            "Parar de falar",
          ]),
          list("Explicar IA para a avó exige o quê?", [
            "Exemplos do dia a dia",
            "Termos em inglês",
            "Fórmulas",
          ]),
          list("A IA pode ajudar no treino como?", [
            "Fazendo perguntas que o público faria",
            "Falando no seu lugar no dia da mostra",
            "Garantindo que você não erre",
          ]),
        ],
      },
      {
        title: "Ensaio",
        summary: [
          "Ensaie com tempo marcado, slides e demonstração.",
          "Defina quem fala o quê e como passar a vez.",
          "Grave o ensaio: ver a si mesmo mostra o que melhorar.",
        ],
        questions: [
          list("O que controlar no ensaio?", [
            "O tempo",
            "O lanche",
            "A internet do bairro",
          ]),
          list("Como dividir as falas?", [
            "De forma equilibrada",
            "Um fala tudo",
            "Sorteio na hora",
          ]),
          list("Por que ensaiar com a demonstração?", [
            "Para saber se funciona no tempo",
            "Para gastar os créditos gratuitos",
            "Para não precisar falar",
          ]),
          list("O ensaio deu 9 minutos e o limite é 5. O que fazer?", [
            "Cortar o que não é essencial",
            "Falar em dobro da velocidade",
            "Pedir mais 10 minutos",
          ]),
          list("Para que gravar o ensaio?", [
            "Ver o que melhorar",
            "Postar sem avisar",
            "Guardar segredo",
          ]),
          list("Quem faltou ao ensaio. O que fazer?", [
            "Combinar a fala antes do dia",
            "Tirar do grupo na hora",
            "Deixar para lá",
          ]),
          list("O que treinar além da fala?", [
            "Respostas para perguntas",
            "A entrada em cena com fumaça",
            "A roupa",
          ]),
          cards("Quantas vezes ensaiar?", [
            "Mais de uma",
            "Nenhuma",
            "Só no dia",
          ]),
          cards("O que anotar depois?", [
            "Ajustes a fazer",
            "Só os elogios",
            "Quem errou mais",
          ]),
          list("Trocar de pessoa a cada frase é bom?", [
            "Não, confunde quem ouve",
            "Sim, prende a atenção",
            "Sim, é regra em mostras",
          ]),
        ],
      },
      {
        title: "Receber e dar retorno",
        summary: [
          "Retorno (feedback) bom é específico, respeitoso e útil.",
          "Quem recebe escuta, anota e agradece. Depois decide.",
          "Nem toda sugestão precisa ser aceita.",
        ],
        questions: [
          list("Qual retorno é mais útil?", [
            "O gráfico ficou claro, mas a letra está pequena",
            "Achei tudo muito bom, parabéns para todos",
            "Achei fraco, dava para ser melhor",
          ]),
          list("Como receber uma crítica?", [
            "Escutar e anotar",
            "Interromper e brigar",
            "Ignorar",
          ]),
          list("Precisa aceitar todas as sugestões?", [
            "Não, avalie cada uma",
            "Sim, sempre",
            "Sim, se for amigo",
          ]),
          list("Três pessoas não entenderam o objetivo. O que fazer?", [
            "Explicar melhor o objetivo",
            "Pedir que prestem mais atenção",
            "Tirar o objetivo dos slides",
          ]),
          list("Como começar um retorno?", [
            "Dizendo algo que funcionou",
            "Com uma piada sobre o grupo",
            "Pela nota",
          ]),
          list("O que evitar?", [
            "Falar da pessoa em vez do trabalho",
            "Dar um exemplo do que viu",
            "Falar primeiro de um ponto bom",
          ]),
          list("Você não entendeu a sugestão. O que fazer?", [
            "Pedir um exemplo",
            "Fingir que entendeu",
            "Discutir",
          ]),
          list("Sobrou uma aula antes da mostra. O que priorizar?", [
            "O que mais atrapalha entender",
            "O que deixa os slides coloridos",
            "Começar um projeto novo",
          ]),
          list("O que fazer com as anotações?", [
            "Transformar em lista de ajustes",
            "Guardar só os elogios",
            "Mostrar só para o líder",
          ]),
          list("Para que serve a apresentação parcial?", [
            "Melhorar antes da final",
            "Escolher o pior grupo",
            "Substituir a final",
          ]),
        ],
      },
    ],
  },
  {
    title: "Unidade 10 · Mostra de IA e encerramento",
    description: "Aulas 37 a 40",
    goal: "Apresentar os projetos, avaliar com critérios e refletir sobre o que foi aprendido.",
    lessons: [
      {
        title: "Organizar a mostra",
        summary: [
          "Planeje: espaço, mesas, tomadas, internet, ordem e horários.",
          "Cada grupo precisa de título visível e material pronto.",
          "Faça uma lista com o responsável de cada item.",
        ],
        questions: [
          list("O que verificar primeiro no espaço?", [
            "Tomadas, mesas e internet",
            "Cor das paredes e do piso",
            "Nome de quem vai visitar",
          ]),
          list("O que deixar visível na mesa do grupo?", [
            "Título e problema do projeto",
            "Mochilas e casacos",
            "A nota que o grupo espera",
          ]),
          list("Quem cuida de cada item?", [
            "Um responsável definido",
            "Quem chegar por último",
            "Todos, sem combinar nada",
          ]),
          list("Fios no caminho das pessoas. O que fazer?", [
            "Prender ou mudar de lugar",
            "Deixar",
            "Avisar depois da queda",
          ]),
          list("Como os visitantes sabem para onde ir?", [
            "Com placas e mapa da mostra",
            "Perguntando para outro visitante",
            "Seguindo a fila maior",
          ]),
          cards("Quando testar os equipamentos?", [
            "Antes de abrir",
            "Durante a visita",
            "Depois",
          ]),
          list("Um visitante usa cadeira de rodas. O que garantir?", [
            "Espaço para passar e ver",
            "Uma foto do projeto depois",
            "Que ele volte outro dia",
          ]),
          list("Quer fotografar os visitantes. O que fazer?", [
            "Pedir autorização",
            "Fotografar de longe",
            "Postar logo",
          ]),
          list("Grupo sem computador. O que pode levar?", [
            "Cartaz e imagens impressas",
            "Nada, só avisar que faltou",
            "Um computador desligado",
          ]),
          list("O que fazer no fim da mostra?", [
            "Deixar o espaço organizado",
            "Ir embora e deixar para depois",
            "Levar as placas para casa",
          ]),
        ],
      },
      {
        title: "Apresentar o projeto final",
        summary: [
          "Diga em uma frase: o problema, para quem e o que a IA faz.",
          "Mostre funcionando. Deixe a pessoa experimentar.",
          "Não sabe responder? Diga que não sabe e que vai pesquisar.",
        ],
        questions: [
          list("Qual frase resume bem?", [
            "Ajudamos a turma a separar o lixo com uma IA que vê fotos",
            "Nosso projeto é sobre inteligência artificial e o futuro",
            "Fizemos um trabalho que ficou muito legal e bonito",
          ]),
          list("O que chama mais atenção?", [
            "Mostrar funcionando",
            "Ler um texto longo",
            "Ficar sentado",
          ]),
          list("Perguntaram algo que você não sabe. O que dizer?", [
            "Não sei, vou pesquisar",
            "Inventar com confiança",
            "Fingir que não ouviu",
          ]),
          list("A demonstração falhou. O que fazer?", [
            "Mostrar o vídeo e explicar",
            "Dizer que a culpa é da internet",
            "Pedir para o visitante sair",
          ]),
          list('"A IA acerta sempre?" Qual é a boa resposta?', [
            "Não, acertou 85% nos testes",
            "Sim, sempre",
            "Não sei nem quero saber",
          ]),
          list('"Vocês fizeram ou foi a IA?" Qual é a boa resposta?', [
            "Explicar o papel de cada um",
            "Dizer que foi tudo do grupo",
            "Ficar bravo",
          ]),
          list("Uma criança visita a mesa. Como explicar?", [
            "Com exemplo simples e curto",
            "Com os termos técnicos em inglês",
            "Pedindo que volte com um adulto",
          ]),
          list("O que dizer sobre os cuidados?", [
            "Como os dados foram protegidos",
            "Que não houve tempo para pensar nisso",
            "O nome de todos que deram dados",
          ]),
          list(
            "Chegaram duas pessoas juntas com o tempo acabando. O que fazer?",
            ["Dar a versão curta", "Repetir tudo devagar", "Ignorar as duas"],
          ),
          list("O que fazer quando o colega apresenta?", [
            "Apoiar e prestar atenção",
            "Conversar com os visitantes",
            "Olhar as mensagens no celular",
          ]),
        ],
      },
      {
        title: "Avaliar com critérios",
        summary: [
          "Critério é o que será observado: problema, uso da IA, resultado, ética e comunicação.",
          "Avaliar o trabalho, não a amizade.",
          "Justifique com um exemplo do que viu.",
        ],
        questions: [
          list("O que é um critério de avaliação?", [
            "O que será observado",
            "Quem vai dar a nota",
            "O número de slides",
          ]),
          list("Qual avaliação é justa?", [
            "Usa os mesmos critérios para todos",
            "Dá nota maior a quem é mais simpático",
            "Muda os critérios para cada grupo",
          ]),
          list("Qual comentário justifica a nota?", [
            "Testou com 20 pessoas e mostrou a tabela",
            "São pessoas legais e esforçadas durante o ano",
            "Achei que merecia, só por isso",
          ]),
          list("Um projeto simples resolveu o problema. Merece boa nota?", [
            "Sim, cumpriu o objetivo",
            "Não, faltou ser difícil",
            "Não, faltou robô",
          ]),
          cards(
            "Um projeto muito bonito não funciona. Qual critério ficou fraco?",
            ["Resultado", "Comunicação", "Título"],
          ),
          cards("O grupo não disse que usou IA. Qual critério ficou fraco?", [
            "Ética",
            "Cor",
            "Tempo",
          ]),
          list("O que comparar no resultado?", [
            "O que prometeu e o que entregou",
            "O tamanho deste grupo e dos outros",
            "O preço dos equipamentos usados",
          ]),
          cards("Avaliar o próprio trabalho exige o quê?", [
            "Sinceridade",
            "Modéstia falsa",
            "Nota máxima",
          ]),
          list("Para que serve a avaliação dos colegas?", [
            "Trazer outro olhar",
            "Vingança",
            "Diminuir a nota",
          ]),
          list("O que fazer com a avaliação recebida?", [
            "Usar no próximo projeto",
            "Discutir com quem avaliou",
            "Guardar sem ler",
          ]),
        ],
      },
      {
        title: "Reflexão crítica sobre a IA",
        summary: [
          'A pergunta não é só "o que a IA faz?", mas "devo usar aqui?".',
          "Use quando ajuda a aprender e a criar. Evite quando pula o aprendizado ou expõe alguém.",
          "Você decide, com informação.",
        ],
        questions: [
          list("Qual é uma boa pergunta antes de usar IA?", [
            "Isso me ajuda ou me substitui?",
            "Será que alguém vai descobrir?",
            "Qual IA é a mais famosa?",
          ]),
          list("Qual uso ajuda a aprender?", [
            "Pedir outra explicação de um tema",
            "Copiar a resposta da prova",
            "Deixar de ler",
          ]),
          list("Qual uso atrapalha a aprendizagem?", [
            "Pedir a resposta sem tentar",
            "Pedir exercícios",
            "Pedir correção explicada",
          ]),
          list("Quando é melhor não usar IA?", [
            "Quando expõe dados de alguém",
            "Quando quer ideias para começar",
            "Quando quer revisar um texto",
          ]),
          list("Um amigo acredita em tudo que a IA diz. O que mostrar?", [
            "Um erro dela e como conferir",
            "Uma IA mais cara, que não erra",
            "Que toda IA é inútil",
          ]),
          list("Qual atitude é equilibrada?", [
            "Usar com cuidado e senso crítico",
            "Usar para tudo, sem conferir",
            "Proibir para todos, para sempre",
          ]),
          list("O que você faz melhor que a IA?", [
            "Decidir com base em valores e vivência",
            "Ler milhões de páginas em um minuto",
            "Gerar cem versões de um texto na hora",
          ]),
          list("Como a turma pode combinar o uso de IA?", [
            "Com regras escritas por todos",
            "Com cada um usando escondido",
            "Com a IA decidindo as regras",
          ]),
          cards("Quem é responsável por um futuro melhor com IA?", [
            "As pessoas",
            "As máquinas",
            "Ninguém",
          ]),
          list("O que mudou se você agora confere as respostas?", [
            "Desenvolveu pensamento crítico",
            "Perdeu tempo",
            "Ficou contra a tecnologia",
          ]),
        ],
      },
      {
        title: "Autoavaliação",
        summary: [
          "Pense: o que aprendi? o que foi difícil? como participei? o que vou usar?",
          "Seja específico: dê exemplos.",
          "Termine com um próximo passo.",
        ],
        questions: [
          list("Para que serve a autoavaliação?", [
            "Perceber o que aprendeu e o que falta",
            "Comparar a sua nota com a dos colegas",
            "Mostrar que não teve dificuldade",
          ]),
          list("Qual frase é mais útil?", [
            "Aprendi a testar com dados novos",
            "Foi legal, gostei de tudo mesmo",
            "Aprendi muita coisa boa",
          ]),
          list("Como falar de uma dificuldade?", [
            "Dizer qual foi e o que tentou",
            "Dizer que não teve nenhuma",
            "Dizer que o grupo atrapalhou",
          ]),
          list("O que avaliar na participação?", [
            "O que fez pelo grupo",
            "Quantas vezes faltou o colega",
            "A sua popularidade",
          ]),
          list("Qual é um bom próximo passo?", [
            "Treinar um modelo novo nas férias",
            "Saber tudo sobre IA em uma semana",
            "Esperar a próxima disciplina",
          ]),
          cards("Onde guardar o projeto?", [
            "No portfólio",
            "Na Lixeira",
            "Só na memória",
          ]),
          list("Mudou de opinião sobre a IA. O que escrever?", [
            "O que pensava antes e o que mudou",
            "Que sempre pensou do mesmo jeito",
            "A opinião de quem tirou nota maior",
          ]),
          list("Pedir à IA que escreva a sua autoavaliação faz sentido?", [
            "Não, só você viveu isso",
            "Sim, ela lembra melhor",
            "Sim, fica mais longa",
          ]),
          list("O que aprendeu com um erro do projeto?", [
            "Um jeito melhor de fazer",
            "Que não serve para isso",
            "Nada",
          ]),
          list("Como usar o que aprendeu em outras disciplinas?", [
            "Pesquisar e conferir melhor",
            "Entregar respostas prontas",
            "Trocar o livro pela IA",
          ]),
        ],
      },
      {
        title: "Revisão final",
        summary: [
          "IA aprende com dados. Automação segue regras.",
          "Rótulo, treino, teste, viés, privacidade e responsabilidade: as palavras-chave do curso.",
          "Errou alguma? Volte à unidade do assunto e pratique de novo.",
        ],
        questions: [
          list("Qual é a diferença central entre IA e automação?", [
            "IA aprende com dados",
            "IA usa tomada",
            "Automação é mais nova",
          ]),
          list("Exemplos com a resposta certa são de qual aprendizado?", [
            "Supervisionado",
            "Não supervisionado",
            "Nenhum",
          ]),
          cards("Em que ano foi o encontro de Dartmouth?", [
            "1956",
            "1997",
            "2022",
          ]),
          cards("Toda a IA de hoje é de qual tipo?", [
            "Fraca",
            "Forte",
            "Nenhum",
          ]),
          cards(
            "Resultado que prejudica um grupo por causa dos dados é o quê?",
            ["Viés", "Prompt", "Classe"],
          ),
          cards("Informação inventada pela IA é o quê?", [
            "Alucinação",
            "Rótulo",
            "Agrupamento",
          ]),
          cards("Vídeo falso que imita uma pessoa é o quê?", [
            "Deepfake",
            "Protótipo",
            "Canvas",
          ]),
          cards("O modelo acertou 9 de 10. Qual é a acurácia?", [
            "90%",
            "9%",
            "19%",
          ]),
          cards("Qual lei protege os dados pessoais?", [
            "LGPD",
            "ELIZA",
            "CNH",
          ]),
          cards("Quem responde pelo uso da IA?", [
            "As pessoas",
            "O modelo",
            "O algoritmo",
          ]),
        ],
      },
    ],
  },
];
