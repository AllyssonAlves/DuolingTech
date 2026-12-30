import { cards, list, type Unit } from "./shared";

export const course = {
  title: "Gestão de Startups: Módulo 2",
  imageSrc: "/startups2/curso.svg",
};

// Follows the 40 classes of the subject plan
export const units: Unit[] = [
  {
    title: "Unidade 1 · Começo do módulo e equipes",
    description: "Aulas 1 e 2",
    goal: "Conhecer o caminho do semestre, montar a equipe e escolher o tema.",
    lessons: [
      {
        title: "O caminho até o Demo Day",
        summary: [
          "No Módulo 1 você achou um problema e conheceu o cliente. Agora vai montar e testar o negócio.",
          "Etapas: proposta de valor, modelo de negócios, validação, MVP, pitch e Demo Day.",
          "Cada etapa usa o que foi feito na anterior.",
        ],
        questions: [
          list("O que muda do Módulo 1 para o Módulo 2?", [
            "Agora vamos montar e testar o negócio",
            "Agora vamos escolher outra profissão",
            "Agora vamos só rever as provas",
          ]),
          list("Qual é a última etapa do módulo?", [
            "Demo Day",
            "Proposta de valor",
            "Matriz SWOT",
          ]),
          list("O que vem logo depois da revisão?", [
            "Proposta de valor",
            "Treino do pitch",
            "Demo Day",
          ]),
          list("Por que a ordem das etapas importa?", [
            "Uma usa o resultado da outra",
            "A sala só tem espaço para uma etapa",
            "Porque a nota é igual",
          ]),
          cards("Qual etapa verifica se a ideia funciona com clientes?", [
            "Validação",
            "Revisão",
            "Pitch",
          ]),
          cards("Em qual etapa se constrói uma versão simples do produto?", [
            "MVP",
            "SWOT",
            "Demo Day",
          ]),
          list(
            "Em qual etapa se aprende a contar o negócio em poucos minutos?",
            ["Pitch", "Modelo de negócios", "Persona"],
          ),
          list(
            "O grupo quer pular a validação para ganhar tempo. Qual é o risco?",
            [
              "Construir algo que ninguém quer",
              "Terminar antes de todos os outros",
              "Ter clientes demais na fila",
            ],
          ),
          list("O que trazer do Módulo 1 para esta fase?", [
            "Dor do cliente e persona",
            "Só o nome da equipe antiga",
            "Só a nota final",
          ]),
          list("O que se espera ao final?", [
            "Um negócio testado e bem apresentado",
            "Um negócio rico em um mês",
            "Um texto decorado sobre empresas",
          ]),
        ],
      },
      {
        title: "Montar a equipe",
        summary: [
          "De 4 a 6 pessoas, com habilidades diferentes.",
          "Papéis: quem coordena, quem fala com clientes, quem faz o produto, quem cuida das contas, quem desenha.",
          "Papel é responsabilidade, não é trabalhar sozinho.",
        ],
        questions: [
          list("Qual equipe tem mais chance de ir bem?", [
            "A que mistura habilidades",
            "A que só tem amigos íntimos",
            "A que só tem programadores",
          ]),
          list("O que faz quem coordena?", [
            "Organiza prazos e ajuda o grupo a decidir",
            "Faz todas as tarefas sozinho no fim do prazo",
            "Manda e não participa",
          ]),
          list("Bia gosta de conversar e ouvir. Qual papel combina?", [
            "Falar com os clientes",
            "Cuidar só das planilhas",
            "Ficar sem papel",
          ]),
          list("Leo gosta de números. Qual papel combina?", [
            "Custos e preços",
            "Fotos do evento",
            "Lista de presença",
          ]),
          list("Ter um papel quer dizer o quê?", [
            "Ser responsável por aquela parte",
            "Não poder ajudar nas tarefas dos outros",
            "Fazer tudo em segredo",
          ]),
          list("O grupo tem 10 pessoas. Qual é o risco?", [
            "Alguns ficarem sem tarefa",
            "Terminar antes de todos",
            "Faltar opinião",
          ]),
          list("Duas pessoas querem o mesmo papel. O que fazer?", [
            "Conversar e dividir ou revezar",
            "Disputar até uma delas sair do grupo",
            "Deixar o papel vazio",
          ]),
          list("O que deixar por escrito no começo?", [
            "Papéis, combinados e prazos",
            "Só as reclamações",
            "Só o nome de quem faltou",
          ]),
          list("Alguém não entregou a tarefa. Qual é o primeiro passo?", [
            "Perguntar o que houve e replanejar",
            "Expor a pessoa para a turma toda",
            "Fazer por ela e não falar nada",
          ]),
          list("Qual ferramenta simples ajuda a acompanhar as tarefas?", [
            "Quadro: a fazer, fazendo, feito",
            "A memória de cada um",
            "Um bilhete na mochila",
          ]),
        ],
      },
      {
        title: "Escolher o tema",
        summary: [
          "Bom tema: problema real, público que vocês alcançam e que o grupo se importa.",
          "Façam uma lista, deem notas e escolham.",
          "Tema pequeno e claro anda mais que tema enorme.",
        ],
        questions: [
          list("Qual tema é mais viável em um semestre?", [
            "Fila da cantina da escola",
            "Fome no mundo inteiro",
            "Trânsito de todas as capitais",
          ]),
          list("Por que escolher um público que vocês alcançam?", [
            "Dá para conversar e testar com ele",
            "Ele paga sem perguntar nada para ninguém",
            "Ele nunca reclama",
          ]),
          list("O grupo escolheu um tema que ninguém gosta. Qual é o risco?", [
            "Desanimar no meio",
            "Terminar rápido demais",
            "Ganhar o Demo Day",
          ]),
          list("Qual pergunta ajuda na escolha?", [
            "Conhecemos alguém que vive isso?",
            "O nome fica bonito no cartaz?",
            "É o mesmo tema do outro grupo?",
          ]),
          list('"Ajudar as pessoas." O que falta nesse tema?', [
            "Dizer quem e em quê",
            "Uma palavra em inglês",
            "Um ponto final",
          ]),
          cards(
            "Critérios: alcance 4, interesse 5, importância 5. Qual é a soma?",
            ["14", "100", "45"],
          ),
          cards("Tema A somou 11, B somou 14 e C somou 9. Qual segue?", [
            "B",
            "A",
            "C",
          ]),
          list("Duas equipes escolheram o mesmo tema. Isso é problema?", [
            "Não, podem achar soluções diferentes",
            "Sim, uma delas precisa ser punida por isso",
            "Sim, as duas perdem ponto",
          ]),
          list("O tema pode ser o mesmo do Módulo 1?", [
            "Sim, se o problema for bom",
            "Não, é proibido repetir",
            "Não, o cliente sumiu",
          ]),
          list("Quando trocar de tema?", [
            "Se as conversas mostrarem que não há dor",
            "Toda semana, para não ficar repetido",
            "Na véspera do Demo Day, por segurança",
          ]),
        ],
      },
    ],
  },
  {
    title: "Unidade 2 · Revisão do Módulo 1",
    description: "Aulas 3 a 5",
    goal: "Retomar necessidade, dores, ambiente, SWOT e persona no seu projeto.",
    lessons: [
      {
        title: "Necessidade, desejo e demanda no projeto",
        summary: [
          "Necessidade: falta básica. Desejo: a forma que ela toma. Demanda: desejo de quem pode pagar.",
          "Todo projeto precisa saber qual necessidade atende.",
          "Sem demanda, há interesse, mas não há venda.",
        ],
        questions: [
          list("App que avisa a hora do ônibus atende a qual necessidade?", [
            "Chegar no horário",
            "Ter um celular novo",
            "Ficar mais em casa",
          ]),
          cards('"Quero o tênis da marca X." O que é?', [
            "Desejo",
            "Necessidade",
            "Demanda",
          ]),
          cards(
            "120 alunos querem a marmita, e 45 podem pagar. Qual é a demanda?",
            ["45", "120", "75"],
          ),
          list('O grupo só ouviu "que legal!". O que ainda falta saber?', [
            "Se alguém pagaria",
            "Se o nome é curto",
            "Se há elevador",
          ]),
          list("Cliente quer, mas acha caro. O que pode aumentar a demanda?", [
            "Uma versão mais barata",
            "Um texto mais longo",
            "Um preço ainda maior",
          ]),
          cards("Protetor solar no Ceará atende a qual necessidade?", [
            "Proteger a saúde",
            "Ter status",
            "Decorar a casa",
          ]),
          list("Qual frase mostra demanda?", [
            "Pago R$ 10 por semana por isso",
            "Acho a ideia muito bonita",
            "Seria bom se existisse um dia",
          ]),
          list("Como o desejo ajuda a desenhar o produto?", [
            "Mostra o jeito que o cliente prefere",
            "Mostra quanto o concorrente lucra por mês",
            "Mostra a lei que se aplica",
          ]),
          list("Material escolar vende mais em janeiro. O que é isso?", [
            "Demanda sazonal",
            "Falta de demanda",
            "Desejo sem necessidade",
          ]),
          list("Primeira pergunta ao rever o seu projeto: qual é?", [
            "Qual necessidade ele atende?",
            "Qual será a cor do logotipo?",
            "Quem teve a ideia?",
          ]),
        ],
      },
      {
        title: "Rever as dores do cliente",
        summary: [
          "Dor boa para negócio: forte, frequente e de gente que vocês alcançam.",
          "Prova da dor: a pessoa já gasta tempo ou dinheiro tentando resolver.",
          "Escreva: [quem] tem dificuldade em [o quê] porque [causa].",
        ],
        questions: [
          list("Qual é a melhor prova de que a dor existe?", [
            "A pessoa já gasta para tentar resolver",
            "A pessoa disse que a ideia é bonita",
            "A equipe acha que ela existe",
          ]),
          list("Qual dor é mais frequente?", [
            "Fila todo dia no almoço",
            "Fila uma vez por ano",
            "Fila que ninguém viu",
          ]),
          list("Qual frase descreve bem uma dor?", [
            "Mães perdem horas para marcar consulta",
            "Mães precisam do nosso aplicativo",
            "Consultas são coisas muito importantes",
          ]),
          list(
            "Dona Rita anota pedidos em papel e perde alguns. Qual é a dor?",
            [
              "Perder pedidos e vendas",
              "Gostar de papel",
              "Ter muitos clientes",
            ],
          ),
          list(
            "Ela paga o sobrinho para passar os pedidos a limpo. O que isso mostra?",
            [
              "A dor vale dinheiro para ela",
              "O sobrinho cobra caro demais",
              "Não há mais problema",
            ],
          ),
          list("Entre duas dores, qual atacar?", [
            "A mais forte e frequente",
            "A mais fácil de escrever",
            "A que o líder prefere",
          ]),
          list("Como confirmar uma dor do semestre passado?", [
            "Conversar de novo com o cliente",
            "Confiar na memória do grupo",
            "Perguntar ao grupo vizinho",
          ]),
          cards('"Todo mundo tem esse problema." O que perguntar?', [
            "Quem sente mais?",
            "Desde que ano?",
            "Qual é a cor?",
          ]),
          list(
            "A dor é sentida pelo aluno, mas quem paga é o pai. O que fazer?",
            ["Ouvir os dois", "Ouvir só o aluno", "Ignorar quem paga"],
          ),
          list("Que verbo evitar na entrevista?", [
            '"Você usaria...?"',
            '"Como você fez...?"',
            '"Quando foi...?"',
          ]),
        ],
      },
      {
        title: "Rever ambiente e SWOT",
        summary: [
          "Fora da empresa: PESTEL e concorrentes. Dentro: o que temos e o que falta.",
          "SWOT: forças e fraquezas (dentro), oportunidades e ameaças (fora).",
          "Atualize: o cenário muda de um semestre para o outro.",
        ],
        questions: [
          list("Por que atualizar a SWOT do semestre passado?", [
            "O cenário pode ter mudado",
            "A letra ficou feia",
            "A equipe mudou de sala",
          ]),
          cards("Abriu um rival perto da escola. Onde entra?", [
            "Ameaças",
            "Fraquezas",
            "Forças",
          ]),
          cards("A equipe ganhou alguém que sabe programar. Onde entra?", [
            "Forças",
            "Oportunidades",
            "Ameaças",
          ]),
          cards("Ninguém do grupo sabe calcular custo. Onde entra?", [
            "Fraquezas",
            "Ameaças",
            "Oportunidades",
          ]),
          cards("A prefeitura abriu um edital para jovens. Onde entra?", [
            "Oportunidades",
            "Forças",
            "Fraquezas",
          ]),
          list("O que a PESTEL alimenta na SWOT?", [
            "Oportunidades e ameaças",
            "Forças e fraquezas",
            "Só as forças",
          ]),
          list("Fraqueza: ninguém calcula custo. Qual ação resolve?", [
            "Aprender e pedir ajuda a um professor",
            "Esconder isso da banca no dia do Demo Day",
            "Vender sem saber o custo",
          ]),
          list("Internet chegou ao bairro do cliente. Qual letra da PESTEL?", [
            "T, de tecnológico",
            "L, de legal",
            "P, de político",
          ]),
          list("Lei nova proíbe o seu produto na escola. Qual letra?", [
            "L, de legal",
            "S, de social",
            "T, de tecnológico",
          ]),
          list("Qual é o uso da SWOT neste módulo?", [
            "Ajudar nas escolhas do modelo de negócio",
            "Encher uma página do trabalho",
            "Substituir a conversa com clientes",
          ]),
        ],
      },
      {
        title: "Rever a persona",
        summary: [
          "Persona: personagem com nome, rotina, objetivos e dores, feito com base em pesquisa.",
          "Ela será usada na proposta de valor, no questionário e no pitch.",
          "Se o público mudou, a persona muda também.",
        ],
        questions: [
          list("Para que a persona serve agora?", [
            "Guiar a proposta de valor e o pitch",
            "Enfeitar a capa do trabalho impresso",
            "Substituir o cliente real",
          ]),
          list("Qual dado da persona ajuda a escolher onde divulgar?", [
            "Onde ela se informa",
            "Qual é a altura dela",
            "Quantos irmãos tem",
          ]),
          list(
            "Carla, 34, manicure, perde clientes que esquecem o horário. Qual é a dor?",
            [
              "Clientes que faltam",
              "Ter 34 anos de idade",
              "Trabalhar como manicure",
            ],
          ),
          list("E qual é o objetivo mais provável da Carla?", [
            "Ter a agenda cheia e em dia",
            "Mudar o próprio nome",
            "Mudar o próprio nome na agenda",
          ]),
          list("A persona foi feita sem entrevistas. O que fazer?", [
            "Conversar com pessoas e corrigir",
            "Usar assim mesmo, porque ficou bonita",
            "Pedir que o cliente mude",
          ]),
          list(
            "O público agora são donos de salão. O que fazer com a persona?",
            [
              "Refazer com base neles",
              "Manter a antiga",
              "Apagar sem pôr outra",
            ],
          ),
          list("Duas pessoas muito diferentes usam o produto. O que criar?", [
            "Duas personas",
            "Uma persona misturada",
            "Nenhuma",
          ]),
          list('"Carla entenderia este botão?" Que uso é esse?', [
            "Testar a decisão pelo olhar do cliente",
            "Fazer piada com o cliente na reunião",
            "Escolher o nome do produto",
          ]),
          list("Qual frase parece dita pela Carla?", [
            '"Hoje duas clientes não vieram."',
            '"Nosso CAC precisa cair."',
            '"Amo planilhas em inglês."',
          ]),
          cards("Persona e público-alvo: qual é um grupo?", [
            "Público-alvo",
            "Persona",
            "Os dois",
          ]),
        ],
      },
    ],
  },
  {
    title: "Unidade 3 · Proposta de valor",
    description: "Aulas 6 e 7",
    goal: "Dizer com clareza por que alguém escolheria você.",
    lessons: [
      {
        title: "O que é proposta de valor",
        summary: [
          "Proposta de valor: o benefício que o cliente recebe e o motivo para escolher você.",
          "Não é slogan nem lista de funções.",
          "Responde: para quem, que problema resolve e o que tem de diferente.",
        ],
        questions: [
          list("O que é proposta de valor?", [
            "O ganho do cliente e por que escolher você",
            "O valor em reais que aparece na etiqueta do produto",
            "A quantia que os sócios investiram",
          ]),
          list("O que ela não é?", [
            "Lista de funções do produto",
            "A resposta a uma dor",
            "O motivo da escolha",
          ]),
          list("Quais perguntas a proposta de valor responde?", [
            "Para quem, qual problema e o que é diferente",
            "Quanto custa, onde fica e quem é o dono",
            "Quando abriu, qual a cor e qual o nome",
          ]),
          list('"Aplicativo com 12 telas e login." O que há de errado?', [
            "Fala de funções, não do ganho",
            "Tem telas de menos para vender",
            "Faltou dizer a cor",
          ]),
          list("Qual é uma proposta de valor?", [
            "Suas clientes não esquecem mais o horário",
            "Sistema web com banco de dados na nuvem",
            "Empresa criada em 2027 por quatro amigos",
          ]),
          list("Slogan e proposta de valor são iguais?", [
            "Não, o slogan é só uma frase de propaganda",
            "Sim, são dois nomes para a mesma coisa",
            "Sim, desde que rimem",
          ]),
          list('O cliente leu e perguntou "e o que eu ganho?". O que faltou?', [
            "Dizer o benefício",
            "Aumentar o texto",
            "Usar mais termos técnicos",
          ]),
          list("Valor para o cliente pode ser o quê, além de preço?", [
            "Tempo, segurança e conforto",
            "Só desconto à vista",
            "Só brinde no final",
          ]),
          cards("Quem decide se a proposta tem valor?", [
            "O cliente",
            "O professor",
            "O sócio",
          ]),
          cards("Uma boa proposta precisa ser entendida em quanto tempo?", [
            "Poucos segundos",
            "Meia hora",
            "Uma aula inteira",
          ]),
        ],
      },
      {
        title: "Exemplos de proposta de valor",
        summary: [
          "Tipos de valor: preço, rapidez, praticidade, personalização, redução de risco, status, desempenho.",
          "Uma empresa costuma ser forte em um ou dois.",
          "Olhe empresas conhecidas e descubra o que elas prometem.",
        ],
        questions: [
          cards("Loja que promete entrega no mesmo dia. Qual valor?", [
            "Rapidez",
            "Status",
            "Preço",
          ]),
          cards(
            "Mercado que vende em grande quantidade por menos. Qual valor?",
            ["Preço", "Personalização", "Status"],
          ),
          cards("Caderno com o nome do aluno na capa. Qual valor?", [
            "Personalização",
            "Redução de risco",
            "Rapidez",
          ]),
          cards("Garantia de devolver o dinheiro. Qual valor?", [
            "Redução de risco",
            "Status",
            "Rapidez",
          ]),
          cards("Relógio de luxo. Qual valor pesa mais?", [
            "Status",
            "Preço baixo",
            "Praticidade",
          ]),
          cards("Pagar a conta pelo celular, sem fila. Qual valor?", [
            "Praticidade",
            "Status",
            "Personalização",
          ]),
          cards("Notebook que roda programas pesados sem travar. Qual valor?", [
            "Desempenho",
            "Status",
            "Preço baixo",
          ]),
          list(
            '"O mais barato, o mais rápido, o mais chique e o melhor." Qual é o problema?',
            [
              "Prometer tudo não convence",
              "Prometer tudo sai mais barato",
              "O texto está sem vírgulas",
            ],
          ),
          cards("Marmita saudável, pronta, na porta da escola. Qual valor?", [
            "Praticidade",
            "Status",
            "Desempenho",
          ]),
          list("Para descobrir a proposta de uma empresa, o que perguntar?", [
            "Por que os clientes voltam?",
            "Quem é o dono?",
            "Quantos andares tem o prédio?",
          ]),
        ],
      },
      {
        title: "Como identificar a sua",
        summary: [
          "Liste: dores do cliente, o que você oferece e o que os rivais não fazem.",
          "A proposta fica onde os três se encontram.",
          'Pergunte ao cliente que já usou: "o que mudou para você?".',
        ],
        questions: [
          list("Quais três coisas cruzar?", [
            "Dor, nossa oferta e falha dos rivais",
            "Preço, cor e nome da nossa empresa",
            "Sócio, lucro e aluguel",
          ]),
          cards(
            "O cliente quer, você faz bem, e o rival também faz. O que falta?",
            ["O diferencial", "O cliente", "A dor"],
          ),
          list(
            "Você faz bem, o rival não faz, mas o cliente não liga. O que falta?",
            [
              "Importância para o cliente",
              "Uma propaganda muito maior na rua",
              "Um preço mais alto",
            ],
          ),
          list("Qual pergunta ao cliente revela o valor?", [
            "O que mudou depois que usou?",
            "Você gostou da nossa cor?",
            "Quer nos ajudar?",
          ]),
          list(
            "Rivais demoram 3 dias. Você entrega em 1, e o cliente tem pressa. Qual é o destaque?",
            ["O prazo de 1 dia", "A caixa colorida", "O nome do entregador"],
          ),
          list('O cliente repetiu 5 vezes "é fácil de usar". O que fazer?', [
            "Usar isso na proposta",
            "Trocar por termos técnicos",
            "Ignorar, é só opinião",
          ]),
          cards(
            "O grupo acha que o forte é o preço, e os clientes falam do atendimento. Em quem confiar?",
            ["Nos clientes", "No grupo", "No rival"],
          ),
          list("Onde descobrir o que os rivais não fazem?", [
            "Nas reclamações dos clientes deles",
            "No cardápio da cantina da escola",
            "Na lista telefônica da cidade",
          ]),
          list("Diferencial que só a equipe percebe vale quanto?", [
            "Pouco, o cliente precisa perceber",
            "Muito, a equipe entende do assunto",
            "Muito, se for caro",
          ]),
          list("Depois de achar a proposta, o que fazer?", [
            "Escrever e testar com clientes",
            "Registrar e nunca mais mexer",
            "Guardar em segredo",
          ]),
        ],
      },
      {
        title: "Escrever a proposta",
        summary: [
          "Modelo: Ajudamos [quem] a [resultado] por meio de [como], sem [incômodo].",
          "Use palavras do cliente e números quando houver prova.",
          "Teste: leia para alguém de fora e peça que repita.",
        ],
        questions: [
          list(
            "Complete: ajudamos manicures a ______ com lembretes no celular.",
            [
              "perder menos clientes",
              "usar tecnologia de ponta",
              "serem um aplicativo",
            ],
          ),
          cards('Na frase do modelo, o que vem depois de "Ajudamos"?', [
            "Quem é o cliente",
            "O nome do sócio",
            "O preço",
          ]),
          list("Qual frase está mais clara?", [
            "Lanche pronto em 5 minutos, sem fila",
            "Soluções alimentares integradas e ágeis",
            "O futuro da comida chegou para você",
          ]),
          list('"Revolucionamos paradigmas." Como melhorar?', [
            "Dizer o que o cliente ganha",
            "Pôr em letras maiúsculas",
            "Traduzir para o inglês",
          ]),
          list("Quando usar um número?", [
            "Quando há prova dele",
            "Sempre, mesmo inventado",
            "Nunca, assusta o cliente",
          ]),
          list('"Reduzimos as faltas em 40%", sem ter medido. O que é?', [
            "Informação enganosa",
            "Boa hierarquia de texto",
            "Hipótese já validada",
          ]),
          list(
            "Pediu para um colega repetir a proposta e ele errou. O que fazer?",
            [
              "Simplificar a frase",
              "Explicar por 20 minutos",
              "Trocar de colega",
            ],
          ),
          cards(
            "Qual parte é o incômodo evitado?\nAjudamos alunos a almoçar\nem 5 minutos, sem fila.",
            ["Sem fila", "Alunos", "Em 5 minutos"],
          ),
          cards(
            "Qual parte é o cliente?\nAjudamos alunos a almoçar\nem 5 minutos, sem fila.",
            ["Alunos", "Almoçar", "Fila"],
          ),
          cards("Quantas versões da frase vale testar?", [
            "Duas ou três",
            "Nenhuma",
            "Cinquenta",
          ]),
        ],
      },
    ],
  },
  {
    title: "Unidade 4 · Canvas da proposta de valor",
    description: "Aulas 8 a 10",
    goal: "Encaixar o que o cliente precisa no que você oferece.",
    lessons: [
      {
        title: "A estrutura do canvas",
        summary: [
          "Canvas da proposta de valor: criado por Alexander Osterwalder e equipe.",
          "Lado direito, o círculo: o cliente. Tarefas, dores e ganhos.",
          "Lado esquerdo, o quadrado: a oferta. Produtos, analgésicos e criadores de ganho.",
        ],
        questions: [
          list("Quem criou o canvas da proposta de valor?", [
            "Alexander Osterwalder e equipe",
            "Austin Kleon e equipe",
            "Muhammad Yunus e equipe",
          ]),
          list("O que fica no círculo?", [
            "O perfil do cliente",
            "A lista de sócios",
            "Os custos",
          ]),
          cards("O que fica no quadrado?", [
            "A nossa oferta",
            "A dor do cliente",
            "O concorrente",
          ]),
          list("Quais são as três partes do cliente?", [
            "Tarefas, dores e ganhos",
            "Nome, idade e renda",
            "Preço, prazo e lugar",
          ]),
          list("Quais são as três partes da oferta?", [
            "Produtos, analgésicos e criadores de ganho",
            "Receitas, custos e parcerias da empresa",
            "Forças, fraquezas e ameaças do negócio",
          ]),
          cards("Por qual lado começar a preencher?", [
            "Pelo cliente",
            "Pela oferta",
            "Tanto faz",
          ]),
          list("Por que começar pelo cliente?", [
            "A oferta deve responder a ele",
            "O círculo é mais bonito que o quadrado",
            "O quadrado é opcional",
          ]),
          list('O que é um "analgésico" no canvas?', [
            "O que alivia uma dor do cliente",
            "Remédio para dor vendido na loja",
            "Desconto para idosos",
          ]),
          cards("Quantos segmentos de cliente cabem em um canvas desses?", [
            "Um por canvas",
            "Todos juntos",
            "No mínimo dez",
          ]),
          list('O que quer dizer "canvas"?', [
            "Quadro que se preenche e se vê inteiro",
            "Contrato assinado pelos sócios em cartório",
            "Planilha de impostos",
          ]),
        ],
      },
      {
        title: "O lado do cliente",
        summary: [
          "Tarefas: o que ele tenta fazer (funcionais, sociais e emocionais).",
          "Dores: o que atrapalha, dá medo ou custa caro.",
          "Ganhos: o que ele espera ou adoraria ter.",
        ],
        questions: [
          list("O que são as tarefas do cliente?", [
            "O que ele tenta fazer na vida ou no trabalho",
            "O que a empresa precisa entregar no prazo",
            "A lição de casa dos filhos",
          ]),
          cards('"Marcar clientes na agenda." É tarefa, dor ou ganho?', [
            "Tarefa",
            "Dor",
            "Ganho",
          ]),
          cards('"Cliente falta sem avisar." É tarefa, dor ou ganho?', [
            "Dor",
            "Tarefa",
            "Ganho",
          ]),
          cards('"Ter a semana toda cheia." É tarefa, dor ou ganho?', [
            "Ganho",
            "Dor",
            "Tarefa",
          ]),
          cards(
            '"Parecer profissional para as clientes." Que tipo de tarefa é?',
            ["Social", "Funcional", "Financeira"],
          ),
          cards('"Sentir-se tranquila no fim do dia." Que tipo de tarefa é?', [
            "Emocional",
            "Funcional",
            "Social",
          ]),
          cards('"Levar o filho à escola." Que tipo de tarefa é?', [
            "Funcional",
            "Social",
            "Emocional",
          ]),
          list("De onde vêm as tarefas, dores e ganhos?", [
            "Das conversas com clientes",
            "Da vontade da própria equipe",
            "Do logotipo da empresa",
          ]),
          list("Listou 20 dores. O que fazer depois?", [
            "Ordenar da mais forte à mais fraca",
            "Tentar resolver todas de uma vez",
            "Pôr em ordem alfabética",
          ]),
          list("Ganho e dor são só opostos?", [
            "Não, ganho pode ir além de tirar a dor",
            "Sim, basta trocar o sinal",
            "Sim, basta trocar o sinal de um pelo outro",
          ]),
        ],
      },
      {
        title: "O lado da oferta",
        summary: [
          "Produtos e serviços: o que você entrega.",
          "Analgésicos: como alivia cada dor. Criadores de ganho: como gera cada ganho.",
          "Ligue cada item da oferta a um item do cliente.",
        ],
        questions: [
          list('"Aplicativo de agenda." Em que parte entra?', [
            "Produtos e serviços",
            "Analgésicos do cliente",
            "Dores do cliente",
          ]),
          cards(
            '"Lembrete automático um dia antes." Para a dor da falta, o que é?',
            ["Analgésico", "Tarefa", "Dor"],
          ),
          cards(
            '"Mostra os horários livres para encaixe." Para encher a agenda, o que é?',
            ["Criador de ganho", "Dor", "Tarefa"],
          ),
          list(
            "A oferta tem um item que não se liga a nada do cliente. O que fazer?",
            [
              "Repensar ou tirar",
              "Destacar mais que os outros",
              "Cobrar à parte",
            ],
          ),
          list("Há uma dor forte sem nenhum analgésico. O que isso mostra?", [
            "Falta algo importante na oferta",
            "A dor não existe de verdade",
            "O canvas está pronto",
          ]),
          list("A oferta precisa aliviar todas as dores?", [
            "Não, as mais importantes",
            "Sim, todas, sem exceção",
            "Sim, e mais dez novas",
          ]),
          list('Dor: "pago caro no conserto". Qual analgésico combina?', [
            "Plano com preço fixo por mês",
            "Logotipo mais moderno na fachada",
            "Loja com música",
          ]),
          list('Ganho: "ser elogiada". Qual criador combina?', [
            "Página com fotos dos trabalhos",
            "Relatório mensal de impostos",
            "Senha de acesso mais longa",
          ]),
          list("Um serviço, sem produto físico, pode entrar no canvas?", [
            "Sim, como consertos e aulas",
            "Não, só entram objetos físicos",
            "Não, só entram aplicativos",
          ]),
          list("Qual pergunta testa cada item da oferta?", [
            "Isso alivia ou melhora o quê?",
            "Isso é moderno o bastante?",
            "Isso cabe em um slide?",
          ]),
        ],
      },
      {
        title: "O encaixe",
        summary: [
          "Encaixe (fit): a oferta responde às dores e ganhos que mais importam.",
          "1º no papel. 2º com clientes. 3º no mercado, com vendas que se repetem.",
          "No papel é só hipótese.",
        ],
        questions: [
          list("O que é o encaixe?", [
            "A oferta responde ao que o cliente valoriza",
            "O canvas inteiro cabe direito em uma folha A4",
            "A equipe concorda com tudo",
          ]),
          list("Encaixe no papel é prova?", [
            "Não, ainda é hipótese",
            "Sim, se estiver bonito",
            "Sim, se todos assinarem",
          ]),
          cards("Clientes testaram e disseram que ajudou. Qual nível?", [
            "Com clientes",
            "No papel",
            "Nenhum",
          ]),
          cards("Clientes compram e voltam todo mês. Qual nível?", [
            "No mercado",
            "No papel",
            "Nenhum",
          ]),
          list(
            'Liga a dor certa ao analgésico certo: "esqueço de tomar o remédio".',
            [
              "Alarme com foto do remédio",
              "Entrega de flores em casa",
              "Desconto no cinema",
            ],
          ),
          list('"Não sei se a fruta vai vender." Qual analgésico encaixa?', [
            "Previsão de venda por dia",
            "Sacola bem mais bonita",
            "Aula de inglês básico",
          ]),
          cards(
            "Oferta com 10 funções, e o cliente só liga para 2. O que fazer?",
            ["Focar nas 2", "Criar mais 10", "Esconder as 2"],
          ),
          list("O encaixe não apareceu. O que mudar primeiro?", [
            "Voltar ao perfil do cliente",
            "Trocar o nome da empresa",
            "Mudar a cor do canvas",
          ]),
          list("Qual sinal é mais forte de encaixe?", [
            "Cliente indica para outros",
            "Cliente elogia por educação",
            "Cliente curte a foto",
          ]),
          list("O que levar do canvas ao modelo de negócio?", [
            "A proposta de valor pronta",
            "Só o desenho do círculo",
            "A lista de presença",
          ]),
        ],
      },
      {
        title: "Apresentar e avaliar as propostas",
        summary: [
          "Mostre: cliente, dor principal, proposta e como resolve. Em 3 minutos.",
          "Quem avalia diz o que entendeu, o que gostou e uma dúvida.",
          "Crítica ao trabalho, nunca à pessoa.",
        ],
        questions: [
          list("O que mostrar primeiro?", [
            "Quem é o cliente e a dor",
            "O nome dos integrantes",
            "A lista de funções",
          ]),
          list("Qual comentário ajuda mais?", [
            "Não entendi como o lembrete chega",
            "Achei meio estranho, mas não sei dizer",
            "Ficou horrível, refaçam",
          ]),
          list("Qual comentário é sobre a pessoa e deve ser evitado?", [
            "Você é desorganizado",
            "A frase ficou longa",
            "Faltou o cliente",
          ]),
          list("Recebeu uma crítica dura e justa. O que fazer?", [
            "Agradecer e anotar",
            "Responder com outra crítica",
            "Parar de ouvir",
          ]),
          list("A turma entendeu outra coisa. De quem é o problema?", [
            "Da nossa explicação",
            "Da turma, que não prestou atenção",
            "Do projetor",
          ]),
          list("Qual critério de avaliação faz sentido?", [
            "A dor é real e está clara",
            "A equipe é popular",
            "A equipe é a mais popular da sala",
          ]),
          list("O que fazer com três sugestões que se contradizem?", [
            "Ver qual combina com os dados do cliente",
            "Aceitar todas as três ao mesmo tempo",
            "Escolher a que veio do melhor amigo",
          ]),
          list("Para avaliar outra equipe, o que fazer antes?", [
            "Ouvir até o fim",
            "Preparar a crítica de casa",
            "Comparar com a sua",
          ]),
          list("Um elogio útil é qual?", [
            "O exemplo da Carla deixou tudo claro",
            "Muito bom, parabéns, gostei",
            "Legal",
          ]),
          list("Depois da rodada, qual é o próximo passo?", [
            "Ajustar a proposta",
            "Começar outro tema",
            "Esperar a nota",
          ]),
        ],
      },
    ],
  },
  {
    title: "Unidade 5 · Modelo de negócios",
    description: "Aulas 11 e 12",
    goal: "Entender como uma empresa cria, entrega e captura valor.",
    lessons: [
      {
        title: "O que é modelo de negócios",
        summary: [
          "Modelo de negócios: como a empresa cria, entrega e captura valor.",
          "Criar: resolver algo. Entregar: fazer chegar. Capturar: receber por isso.",
          "Uma boa ideia com modelo ruim não se sustenta.",
        ],
        questions: [
          list("O que é modelo de negócios?", [
            "Como a empresa cria, entrega e captura valor",
            "Foto da fachada e dos produtos da empresa",
            "Documento que cria o CNPJ",
          ]),
          list("O que é criar valor?", [
            "Resolver um problema de alguém",
            "Aumentar o preço do produto",
            "Imprimir mais dinheiro",
          ]),
          list("O que é entregar valor?", [
            "Fazer a solução chegar ao cliente",
            "Pagar os fornecedores em dia",
            "Abrir uma conta no banco",
          ]),
          list("O que é capturar valor?", [
            "Receber por aquilo que resolve",
            "Prender o cliente por contrato",
            "Copiar o rival",
          ]),
          cards(
            "App com 1 milhão de usuários e nenhuma receita. O que falta?",
            ["Capturar valor", "Criar valor", "Ter usuários"],
          ),
          cards("Produto ótimo que ninguém consegue comprar. O que falta?", [
            "Entregar valor",
            "Criar valor",
            "Ter sócios",
          ]),
          list("Modelo de negócios e plano de negócios são iguais?", [
            "Não, o plano é bem mais detalhado",
            "Sim, mudou só o nome",
            "Sim, só mudou o nome com o tempo",
          ]),
          list(
            "Dois restaurantes vendem pizza: um por rodízio, outro só entrega. O que muda?",
            ["O modelo de negócios", "A necessidade: fome", "O planeta"],
          ),
          list("Para que serve pensar no modelo antes?", [
            "Ver se o negócio para em pé",
            "Adiar o começo do projeto",
            "Impressionar os parentes",
          ]),
          list("O modelo pode mudar depois?", [
            "Sim, conforme se aprende",
            "Não, vale para sempre",
            "Não, a lei proíbe",
          ]),
        ],
      },
      {
        title: "Tipos de modelo",
        summary: [
          "Assinatura: paga todo mês. Freemium: básico grátis, completo pago. Marketplace: liga quem vende a quem compra.",
          "Aluguel, publicidade, venda direta e franquia são outros.",
          "Dá para combinar mais de um.",
        ],
        questions: [
          cards("Filmes por um valor mensal. Qual modelo?", [
            "Assinatura",
            "Marketplace",
            "Franquia",
          ]),
          cards("Aplicativo grátis, com versão completa paga. Qual modelo?", [
            "Freemium",
            "Aluguel",
            "Franquia",
          ]),
          cards(
            "Site que junta vendedores e compradores e fica com uma parte. Qual?",
            ["Marketplace", "Assinatura", "Freemium"],
          ),
          cards("Site de notícias grátis, cheio de anúncios. Quem paga?", [
            "O anunciante",
            "O leitor",
            "Ninguém",
          ]),
          cards(
            "Abrir uma loja usando marca e método de outra empresa. Qual?",
            ["Franquia", "Freemium", "Assinatura"],
          ),
          cards("Bicicleta paga por hora de uso. Qual modelo?", [
            "Aluguel",
            "Venda direta",
            "Franquia",
          ]),
          cards("Confeiteira que vende bolo ao cliente final. Qual modelo?", [
            "Venda direta",
            "Marketplace",
            "Publicidade",
          ]),
          list("Qual é um risco do freemium?", [
            "Poucos passarem para o plano pago",
            "O plano básico ser pago por todos",
            "Não haver nenhum usuário grátis",
          ]),
          list("Qual é uma vantagem da assinatura?", [
            "Receita mais previsível",
            "Vender uma vez só",
            "Não precisar de cliente",
          ]),
          list(
            "Marketplace novo: há vendedores, mas nenhum comprador. Qual é o desafio?",
            ["Atrair os dois lados", "Aumentar a taxa", "Fechar o site"],
          ),
        ],
      },
      {
        title: "O Business Model Canvas",
        summary: [
          "BMC: quadro de uma página com 9 blocos. Criado por Alexander Osterwalder, com Yves Pigneur.",
          "Lado direito: cliente e valor. Lado esquerdo: como fazer. Embaixo: dinheiro.",
          "Usa papéis adesivos: fácil de mudar.",
        ],
        questions: [
          cards("Quantos blocos tem o BMC?", ["9", "5", "12"]),
          list("Quem criou o BMC?", [
            "Alexander Osterwalder, com Yves Pigneur",
            "Eric Ries, com Steve Blank",
            "Philip Kotler, com Peter Drucker e Eric Ries",
          ]),
          list("O que fica no centro?", [
            "Proposta de valor",
            "Estrutura de custos",
            "Parcerias-chave",
          ]),
          list("O que fica embaixo?", [
            "Custos e receitas",
            "Clientes e canais",
            "Parcerias e recursos",
          ]),
          list("O que fica do lado direito?", [
            "Tudo que envolve o cliente",
            "Tudo que envolve fornecedor",
            "Só o lucro",
          ]),
          list("O que fica do lado esquerdo?", [
            "O que é preciso para fazer",
            "O que o cliente sente ao comprar",
            "O preço",
          ]),
          list("Por que usar papel adesivo?", [
            "Para mudar com facilidade",
            "Para o quadro ficar pesado",
            "Porque caneta é proibida",
          ]),
          cards("Quantas páginas ele ocupa?", ["1", "30", "100"]),
          list("Qual bloco não existe no BMC?", [
            "Decoração da loja",
            "Canais",
            "Atividades-chave",
          ]),
          list("O BMC serve para empresa que já existe?", [
            "Sim, para rever e inovar",
            "Não, só para startup nova",
            "Não, só para escola",
          ]),
        ],
      },
      {
        title: "Ler um BMC pronto",
        summary: [
          "Leia nesta ordem: clientes, proposta, canais, relacionamento, receitas, recursos, atividades, parcerias, custos.",
          "Veja se um bloco conversa com o outro.",
          "Mudou o cliente? Muitos blocos mudam junto.",
        ],
        questions: [
          list("Por qual bloco começar a leitura?", [
            "Segmentos de clientes",
            "Estrutura de custos",
            "Parcerias",
          ]),
          list("Cliente: idosos sem celular. Canal: só aplicativo. O que há?", [
            "Blocos que não conversam",
            "Um modelo perfeito",
            "Falta de sócios",
          ]),
          cards("Proposta: entrega em 30 minutos. Qual recurso é necessário?", [
            "Entregadores",
            "Salão de festas",
            "Torno mecânico",
          ]),
          list(
            "Proposta: preço muito baixo. Custo: loja no ponto mais caro. O que há?",
            ["Contradição", "Boa combinação", "Excesso de clientes"],
          ),
          list("Mudamos de alunos para empresas. O que precisa ser revisto?", [
            "Vários blocos do quadro",
            "Só o nome do grupo",
            "Nada, o quadro serve",
          ]),
          list(
            "Qual bloco é este?\nAlunos do turno integral\nProfessores da escola",
            ["Segmentos de clientes", "Canais de venda", "Recursos principais"],
          ),
          list("Qual bloco é este?\nVenda por unidade\nPlano semanal", [
            "Fontes de receita",
            "Atividades-chave",
            "Canais de venda",
          ]),
          cards("Qual bloco é este?\nMensagem no celular\nBarraca no pátio", [
            "Canais",
            "Custos",
            "Recursos",
          ]),
          list("Qual bloco é este?\nIngredientes\nGás\nEmbalagem", [
            "Estrutura de custos",
            "Fontes de receita",
            "Parcerias-chave",
          ]),
          list("Qual é a vantagem de ver tudo em uma página?", [
            "Enxergar as ligações entre as partes",
            "Economizar o papel e a tinta da impressora",
            "Esconder os problemas",
          ]),
        ],
      },
    ],
  },
  {
    title: "Unidade 6 · BMC: clientes e proposta de valor",
    description: "Aulas 13 e 14",
    goal: "Preencher os dois blocos que orientam todos os outros.",
    lessons: [
      {
        title: "Segmentos de clientes",
        summary: [
          "Segmento: grupo com necessidades parecidas.",
          "Tipos: massa, nicho, segmentado e plataforma com dois lados.",
          "Comece por um segmento principal.",
        ],
        questions: [
          list("O que é um segmento de clientes?", [
            "Grupo com necessidades parecidas",
            "Parte de um contrato assinado",
            "Lista com os fornecedores",
          ]),
          cards("Produto para quase todo mundo, como sal. Que mercado é?", [
            "Massa",
            "Nicho",
            "Dois lados",
          ]),
          cards("Ração para pássaros raros. Que mercado é?", [
            "Nicho",
            "Massa",
            "Dois lados",
          ]),
          cards(
            "Aplicativo que liga passageiros e motoristas. Que mercado é?",
            ["Dois lados", "Nicho", "Massa"],
          ),
          list("Quando dois grupos são segmentos diferentes?", [
            "Quando precisam de ofertas diferentes",
            "Quando moram na mesma rua do bairro",
            "Quando têm sobrenomes diferentes",
          ]),
          cards(
            "Alunos compram lanche avulso, professores querem almoço. Quantos segmentos?",
            ["2", "1", "0"],
          ),
          list("Por que começar por um segmento?", [
            "Dá para atender bem com pouco recurso",
            "Porque os outros não têm dinheiro",
            "Porque o canvas só tem um espaço",
          ]),
          list("Qual descrição serve para o bloco?", [
            "Alunos do integral que não levam almoço",
            "Pessoas legais que gostam de comer bem",
            "Todos os brasileiros de qualquer idade",
          ]),
          list("Quem é o cliente mais importante para começar?", [
            "O que tem a dor mais forte",
            "O que mora mais longe",
            "O que nunca comprou nada",
          ]),
          list("O que levar da persona para este bloco?", [
            "O grupo que ela representa",
            "A foto usada no cartaz",
            "O sobrenome inventado",
          ]),
        ],
      },
      {
        title: "Cliente, usuário e quem decide",
        summary: [
          "Usuário: usa. Cliente: paga. Decisor: escolhe. Às vezes são pessoas diferentes.",
          "Em escola: aluno usa, pai paga, direção autoriza.",
          "Fale com todos os papéis.",
        ],
        questions: [
          cards("Quem é o usuário?", ["Quem usa", "Quem paga", "Quem vende"]),
          cards("Quem é o cliente, nesse sentido?", [
            "Quem paga",
            "Quem usa",
            "Quem produz",
          ]),
          cards("Brinquedo para bebê: quem é o usuário?", [
            "O bebê",
            "A avó que compra",
            "A loja",
          ]),
          list("Brinquedo para bebê: quem é o cliente?", [
            "Quem compra o presente",
            "O bebê que vai brincar",
            "A fábrica do brinquedo",
          ]),
          list("Sistema para a escola. Quem costuma decidir a compra?", [
            "A direção",
            "Um aluno do 1º ano",
            "O vizinho",
          ]),
          list("O usuário ama, mas quem paga não vê vantagem. O que falta?", [
            "Mostrar valor também a quem paga",
            "Fazer o usuário insistir todo dia",
            "Tirar o preço do site",
          ]),
          list("Nas entrevistas, quem ouvir?", [
            "Quem usa, quem paga e quem decide",
            "Só quem usa, porque é o principal",
            "Só quem elogia, para animar",
          ]),
          list("Coleira com localizador para cachorro. Quem é o cliente?", [
            "O dono do cachorro",
            "O próprio cachorro",
            "O veterinário do bairro",
          ]),
          cards(
            "Merenda: o aluno reclama, a empresa vende para a prefeitura. Quem paga?",
            ["A prefeitura", "O aluno", "O porteiro"],
          ),
          list("Anotar os papéis no bloco de clientes ajuda em quê?", [
            "Saber que mensagem dar a cada um",
            "Aumentar o número de papéis no quadro",
            "Dispensar as entrevistas",
          ]),
        ],
      },
      {
        title: "O bloco da proposta de valor",
        summary: [
          "Fica no centro: liga o cliente ao que a empresa faz.",
          "Traga a frase do canvas da proposta de valor.",
          "Um segmento, uma proposta. Dois segmentos podem ter duas.",
        ],
        questions: [
          list("De onde vem o conteúdo deste bloco?", [
            "Do canvas da proposta de valor",
            "Da tabela de custos do primeiro mês",
            "Do contrato social da empresa",
          ]),
          list("Por que ele fica no centro?", [
            "Liga o cliente à operação",
            "É o que tem mais cor",
            "Foi o último a ser criado",
          ]),
          list("Qual texto serve para o bloco?", [
            "Almoço quente em 5 minutos, sem fila",
            "Fogão, panela e geladeira",
            "Empresa fundada por quatro amigos",
          ]),
          list('"Freezer novo." Está no bloco certo?', [
            "Não, é um recurso",
            "Sim, é o maior valor",
            "Sim, custou caro",
          ]),
          list(
            "Alunos querem rapidez, professores querem conforto. O que fazer?",
            [
              "Uma proposta para cada segmento",
              "Uma frase bonita que não diz nada",
              "Ignorar os professores",
            ],
          ),
          list("A proposta precisa conversar mais com qual bloco?", [
            "Segmentos de clientes",
            "Estrutura de custos",
            "Parcerias",
          ]),
          list("Qual pergunta confere o bloco?", [
            "O cliente pagaria por isso?",
            "A frase tem dez palavras?",
            "O sócio achou bonito?",
          ]),
          list("Mudou a dor principal do cliente. O que muda no centro?", [
            "A proposta de valor",
            "Nada",
            "Só o tamanho do papel",
          ]),
          list('"Qualidade." Por que é fraco para o bloco?', [
            "É vago: não diz qual ganho",
            "É comprido demais",
            "É uma palavra comprida demais",
          ]),
          cards("Quantas frases bastam?", ["Uma ou duas", "Vinte", "Nenhuma"]),
        ],
      },
      {
        title: "Praticar os dois blocos",
        summary: [
          "Leia o caso e separe: quem é o cliente e o que ele ganha.",
          "Confira se um responde ao outro.",
          "Marque com um ponto o que ainda é suposição.",
        ],
        questions: [
          list(
            "Quem é o segmento?\nLavamos fardas de alunos\ndo integral e devolvemos\npassadas no dia seguinte.",
            [
              "Alunos do integral",
              "Donas de lavanderia",
              "Fabricantes de farda",
            ],
          ),
          list(
            "Qual é a proposta?\nLavamos fardas de alunos\ndo integral e devolvemos\npassadas no dia seguinte.",
            [
              "Farda limpa e passada em um dia",
              "Máquina de lavar potente",
              "Alunos do integral",
            ],
          ),
          list(
            "Quem é o segmento?\nMudas de plantas para quem\nmora em apartamento, com\nguia de cuidado.",
            [
              "Moradores de apartamento",
              "Donos de fazenda grande",
              "Floriculturas da cidade",
            ],
          ),
          list(
            "Qual é a proposta?\nMudas de plantas para quem\nmora em apartamento, com\nguia de cuidado.",
            [
              "Ter plantas sem errar no cuidado",
              "Vender terra em grande quantidade",
              "Morar em apartamento",
            ],
          ),
          cards('Cliente: turistas. Proposta: "aulas de reforço". O que há?', [
            "Não combinam",
            "Combinam bem",
            "Falta o canal",
          ]),
          cards(
            'Cliente: feirantes. Proposta: "saber quanto levar para vender". O que há?',
            ["Combinam", "Não combinam", "Falta cliente"],
          ),
          list('"Achamos que os pais pagariam." Como marcar?', [
            "Como suposição a testar",
            "Como certeza já provada",
            "Como custo fixo do mês",
          ]),
          list(
            "Conserto de bicicleta na casa do cliente. Qual é o maior ganho?",
            [
              "Não precisar levar a bicicleta",
              "Ver as ferramentas de perto",
              "Conhecer a oficina nova",
            ],
          ),
          list("Depois de preencher, quem deve ler?", [
            "Alguém de fora da equipe",
            "Só quem escreveu os papéis",
            "Ninguém, até o Demo Day",
          ]),
          list("Os dois blocos prontos permitem pensar em quê?", [
            "Como chegar até o cliente",
            "Como decorar o escritório",
            "Como dividir o lucro final",
          ]),
        ],
      },
    ],
  },
  {
    title: "Unidade 7 · BMC: canais e relacionamento",
    description: "Aula 15",
    goal: "Definir como o cliente conhece, compra, recebe e continua com você.",
    lessons: [
      {
        title: "Canais",
        summary: [
          "Canal: caminho para divulgar, vender e entregar.",
          "Fases: conhecer, avaliar, comprar, receber e pós-venda.",
          "Próprios (loja, site) ou de parceiros (revenda, marketplace).",
        ],
        questions: [
          list("O que é um canal no BMC?", [
            "Caminho até o cliente",
            "Programa de televisão",
            "Tubo de água",
          ]),
          list("Para que servem os canais?", [
            "Divulgar, vender e entregar",
            "Calcular os impostos do mês",
            "Contratar novas pessoas",
          ]),
          list("Qual é a primeira fase?", [
            "O cliente conhecer",
            "O cliente pagar",
            "O cliente reclamar",
          ]),
          cards("Loja da própria empresa é qual tipo de canal?", [
            "Próprio",
            "De parceiro",
            "Nenhum",
          ]),
          cards("Vender em um grande site de vendas é qual tipo?", [
            "De parceiro",
            "Próprio",
            "Nenhum",
          ]),
          cards("Tirar dúvida depois da compra é qual fase?", [
            "Pós-venda",
            "Conhecer",
            "Avaliar",
          ]),
          cards(
            "O cliente adora, mas ninguém sabe que existe. Qual fase falhou?",
            ["Conhecer", "Receber", "Pós-venda"],
          ),
          cards("Comprou e o produto não chegou. Qual fase falhou?", [
            "Receber",
            "Conhecer",
            "Avaliar",
          ]),
          list("Qual é uma vantagem do canal de parceiro?", [
            "Alcançar mais gente depressa",
            "Ficar com todo o lucro da venda",
            "Controlar tudo",
          ]),
          list("Qual é um custo do canal de parceiro?", [
            "Dividir parte da receita",
            "Perder o nome do produto",
            "Não poder vender",
          ]),
        ],
      },
      {
        title: "Escolher o canal certo",
        summary: [
          "Use o canal onde a persona já está.",
          "Compare: alcance, custo e se o cliente confia.",
          "Comece com um ou dois e meça.",
        ],
        questions: [
          list("Onde divulgar para alunos da própria escola?", [
            "Pátio, grêmio e redes da turma",
            "Outdoor na estrada principal",
            "Revista sobre economia",
          ]),
          list("Onde divulgar para feirantes?", [
            "Na própria feira, conversando",
            "Em um site todo em inglês",
            "Em anúncios de jogos on-line",
          ]),
          cards(
            "Panfleto: 500 entregues e 5 clientes. Mensagem: 100 enviadas e 8 clientes. Qual rendeu mais por contato?",
            ["Mensagem", "Panfleto", "Deram igual"],
          ),
          cards(
            "Panfleto custou R$ 100 e trouxe 5 clientes. Quanto custou cada um?",
            ["R$ 20", "R$ 500", "R$ 5"],
          ),
          cards(
            "Anúncio custou R$ 60 e trouxe 12 clientes. Quanto custou cada um?",
            ["R$ 5", "R$ 12", "R$ 72"],
          ),
          list("Por que não usar dez canais de uma vez?", [
            "Não dá para fazer bem nem medir",
            "É proibido por lei usar mais de dois",
            "O cliente só lê um",
          ]),
          list("Mandar mensagem para números que nunca pediram é o quê?", [
            "Spam, afasta o cliente",
            "Pós-venda bem feita",
            "Parceria com o cliente",
          ]),
          list("Qual canal transmite mais confiança a idosos do bairro?", [
            "Indicação de conhecidos",
            "Anúncio que pula na tela",
            "Mensagem de número estranho",
          ]),
          list("O que medir em um canal?", [
            "Quantos viram e quantos compraram",
            "Quantas cores e letras tem o cartaz",
            "Quantas letras tem o texto",
          ]),
          list("O canal escolhido não trouxe ninguém em um mês. O que fazer?", [
            "Mudar a mensagem ou o canal",
            "Repetir igual por um ano",
            "Culpar o cliente",
          ]),
        ],
      },
      {
        title: "Relacionamento com o cliente",
        summary: [
          "Como conquistar, manter e fazer o cliente voltar.",
          "Tipos: pessoal, autosserviço, automático, comunidade.",
          "Manter costuma custar menos que conquistar um novo.",
        ],
        questions: [
          list("O que este bloco define?", [
            "Como conquistar e manter o cliente",
            "Quem são os sócios da empresa",
            "Quanto custa o aluguel da sala",
          ]),
          cards("Vendedor que atende cada pessoa. Qual tipo?", [
            "Pessoal",
            "Autosserviço",
            "Comunidade",
          ]),
          cards("Totem em que o cliente faz o pedido sozinho. Qual tipo?", [
            "Autosserviço",
            "Pessoal",
            "Comunidade",
          ]),
          cards("Lembrete enviado pelo sistema. Qual tipo?", [
            "Automático",
            "Pessoal",
            "Comunidade",
          ]),
          cards("Grupo em que clientes trocam dicas. Qual tipo?", [
            "Comunidade",
            "Autosserviço",
            "Automático",
          ]),
          list("Por que cuidar de quem já comprou?", [
            "Voltar custa menos que achar um novo",
            "Quem já comprou não pode mais reclamar",
            "Quem já comprou sempre paga em dobro",
          ]),
          list('Cartão "compre 9, ganhe 1" serve para quê?', [
            "Fidelizar",
            "Divulgar para o mundo",
            "Reduzir o cardápio",
          ]),
          list("Cliente reclamou em público. O que fazer?", [
            "Responder com respeito e resolver",
            "Apagar o comentário e bloquear",
            "Discutir até ele desistir",
          ]),
          cards("De 40 clientes, 30 voltaram. Qual é a taxa de retorno?", [
            "75%",
            "30%",
            "10%",
          ]),
          list("Relacionamento automático para tudo tem qual risco?", [
            "Ficar frio quando há um problema",
            "Resolver tudo depressa demais para todos",
            "Agradar todos",
          ]),
        ],
      },
      {
        title: "Montar os dois blocos",
        summary: [
          "Conte a história: como a Carla descobre, compra, recebe e volta.",
          "Cada passo mostra um canal ou um relacionamento.",
          "Ache o passo em que ela pode desistir.",
        ],
        questions: [
          list("O que é a jornada do cliente?", [
            "Os passos dele, de conhecer a voltar",
            "O caminho feito pelo entregador",
            "A viagem de férias do cliente",
          ]),
          cards("Em qual passo entra o canal de divulgação?", [
            "Descobrir",
            "Voltar",
            "Reclamar",
          ]),
          cards("Em qual passo entra o programa de fidelidade?", [
            "Voltar",
            "Descobrir",
            "Receber",
          ]),
          list("O cadastro pede 15 dados, e metade desiste. O que fazer?", [
            "Pedir só o necessário",
            "Pedir mais 5",
            "Aumentar a letra",
          ]),
          list("Cliente: alunos. Canal: carta pelo correio. O que há?", [
            "Canal que não combina",
            "Boa escolha de canal",
            "Bom relacionamento",
          ]),
          list(
            "Proposta: rapidez. Atendimento: responde em 3 dias. O que há?",
            [
              "Contradição com a proposta",
              "Um reforço da proposta",
              "Um segmento novo",
            ],
          ),
          cards(
            "Qual bloco é este?\nGrupo de dúvidas\nDesconto de aniversário",
            ["Relacionamento", "Canais", "Recursos"],
          ),
          cards("Qual bloco é este?\nPerfil na rede social\nBanca na feira", [
            "Canais",
            "Relacionamento",
            "Custos",
          ]),
          list("Entrega própria ou aplicativo de entrega: o que comparar?", [
            "Custo, prazo e alcance",
            "A cor da moto",
            "O nome do aplicativo",
          ]),
          list("Depois de montar, qual é o teste rápido?", [
            "Percorrer o caminho como se fosse o cliente",
            "Contar quantos papéis ficaram em cada parte",
            "Perguntar se ficou bonito",
          ]),
        ],
      },
    ],
  },
  {
    title: "Unidade 8 · BMC: receitas e custos",
    description: "Aula 16",
    goal: "Saber de onde vem o dinheiro, para onde vai e se a conta fecha.",
    lessons: [
      {
        title: "Fontes de receita",
        summary: [
          "Receita: dinheiro que entra das vendas. Não é lucro.",
          "Formas: venda, assinatura, aluguel, comissão, licença, anúncio.",
          "Pergunta-chave: pelo que o cliente realmente paga?",
        ],
        questions: [
          list("O que é receita?", [
            "Dinheiro que entra das vendas",
            "O que sobra depois dos custos",
            "Dinheiro emprestado do banco",
          ]),
          list("Receita e lucro são iguais?", [
            "Não, lucro é o que sobra",
            "Sim, são sempre iguais",
            "Sim, quando é startup",
          ]),
          cards("Vendeu 40 lanches a R$ 6. Qual é a receita?", [
            "R$ 240",
            "R$ 46",
            "R$ 640",
          ]),
          cards("25 assinantes pagam R$ 12 por mês. Qual é a receita mensal?", [
            "R$ 300",
            "R$ 37",
            "R$ 120",
          ]),
          cards(
            "Site fica com 10% de cada venda. Vendas de R$ 800. Qual é a receita dele?",
            ["R$ 80", "R$ 800", "R$ 720"],
          ),
          cards("Alugar a quadra por hora é qual fonte?", [
            "Aluguel",
            "Licença",
            "Anúncio",
          ]),
          cards("Cobrar pelo uso de uma música é qual fonte?", [
            "Licença",
            "Assinatura",
            "Venda de bem",
          ]),
          list("Depender de uma só fonte e de um só cliente tem qual risco?", [
            "Parar se ele sair",
            "Vender demais",
            "Pagar menos impostos",
          ]),
          list("Qual é receita que se repete?", [
            "Mensalidade",
            "Venda única de um móvel",
            "Prêmio de concurso",
          ]),
          list("O que perguntar para definir a receita?", [
            "Pelo que o cliente paga hoje?",
            "Quanto queremos ficar ricos?",
            "Qual número é bonito?",
          ]),
        ],
      },
      {
        title: "Estrutura de custos",
        summary: [
          "Fixo: existe mesmo sem vender, como aluguel. Variável: cresce com a venda, como ingredientes.",
          "Inclua o seu trabalho e as perdas.",
          "Custo esquecido vira prejuízo.",
        ],
        questions: [
          list("O que é custo fixo?", [
            "Existe mesmo sem vender nada",
            "Aumenta a cada unidade feita",
            "Aparece só em dezembro",
          ]),
          list("O que é custo variável?", [
            "Aumenta quando vendo mais",
            "É igual em todos os meses",
            "Só aparece no fim do ano",
          ]),
          cards("Aluguel é qual custo?", ["Fixo", "Variável", "Nenhum"]),
          cards("Embalagem de cada lanche é qual custo?", [
            "Variável",
            "Fixo",
            "Nenhum",
          ]),
          cards("Internet mensal da loja é qual custo?", [
            "Fixo",
            "Variável",
            "Nenhum",
          ]),
          cards("Comissão por venda é qual custo?", [
            "Variável",
            "Fixo",
            "Nenhum",
          ]),
          cards(
            "Custo de cada lanche: pão R$ 1, recheio R$ 2 e embalagem R$ 0,50. Total?",
            ["R$ 3,50", "R$ 3,00", "R$ 4,50"],
          ),
          cards(
            "Fixo de R$ 200 e 50 lanches a R$ 3 de custo. Qual é o custo total?",
            ["R$ 350", "R$ 203", "R$ 250"],
          ),
          list("O grupo não contou o próprio trabalho. Qual é o problema?", [
            "O custo real fica escondido",
            "O lucro fica menor no papel",
            "O preço fica alto demais",
          ]),
          list("De cada 20 bolos, 2 estragam. O que fazer?", [
            "Contar a perda no custo",
            "Fingir que foram vendidos",
            "Vender os estragados mais barato",
          ]),
        ],
      },
      {
        title: "Preço e margem",
        summary: [
          "Lucro por unidade = preço - custo variável.",
          "Olhe três coisas: custo, preço dos rivais e valor para o cliente.",
          "Vender abaixo do custo só aumenta o prejuízo.",
        ],
        questions: [
          cards("Preço R$ 8 e custo variável R$ 5. Quanto sobra por unidade?", [
            "R$ 3",
            "R$ 13",
            "R$ 8",
          ]),
          cards(
            "Preço R$ 20 e custo variável R$ 12. Quanto sobra por unidade?",
            ["R$ 8", "R$ 32", "R$ 12"],
          ),
          cards("Sobram R$ 4 em um preço de R$ 10. Qual é a margem?", [
            "40%",
            "4%",
            "60%",
          ]),
          list("Custo R$ 6 e preço R$ 5. O que ocorre ao vender muito?", [
            "O prejuízo cresce",
            "O lucro cresce",
            "Tudo se equilibra",
          ]),
          list("O que olhar para definir o preço?", [
            "Custo, rivais e valor percebido",
            "Só o preço do rival",
            "Só o que o dono quer ganhar",
          ]),
          list(
            "O preço ficou bem abaixo de todos. O que o cliente pode pensar?",
            [
              "Será que é bom?",
              "Deve ser o mais luxuoso",
              "Não preciso comparar",
            ],
          ),
          list("O preço ficou acima dos rivais. O que é preciso mostrar?", [
            "O que você entrega a mais",
            "Que o aluguel é caro",
            "Que o dono quer mais",
          ]),
          cards("Desconto de 10% em R$ 30. Qual é o novo preço?", [
            "R$ 27",
            "R$ 20",
            "R$ 29",
          ]),
          cards(
            "Preço R$ 10, custo R$ 6. Com desconto de R$ 2, quanto sobra?",
            ["R$ 2", "R$ 4", "R$ 8"],
          ),
          list("Dobrar o preço dobra o lucro sempre?", [
            "Não, pode vender bem menos",
            "Sim, é uma conta exata",
            "Sim, o cliente não nota",
          ]),
        ],
      },
      {
        title: "Ponto de equilíbrio",
        summary: [
          "É a quantidade que paga todos os custos: lucro zero.",
          "Conta: custo fixo ÷ sobra por unidade.",
          "Abaixo dele, prejuízo. Acima, lucro.",
        ],
        questions: [
          list("O que é o ponto de equilíbrio?", [
            "Quando as vendas pagam todos os custos",
            "Quando o lucro é o maior de todo o ano",
            "Quando o caixa fecha",
          ]),
          cards(
            "Fixo de R$ 300 e sobra de R$ 3 por unidade. Quantas vender para empatar?",
            ["100", "300", "900"],
          ),
          cards(
            "Fixo de R$ 480 e sobra de R$ 8 por unidade. Quantas vender para empatar?",
            ["60", "480", "40"],
          ),
          cards(
            "Fixo de R$ 200, preço R$ 9 e custo R$ 5. Quantas para empatar?",
            ["50", "40", "22"],
          ),
          cards("O empate é em 100 e vendemos 80. O que há?", [
            "Prejuízo",
            "Lucro",
            "Empate",
          ]),
          cards(
            "O empate é em 100 e vendemos 130. Com sobra de R$ 3, qual é o lucro?",
            ["R$ 90", "R$ 390", "R$ 30"],
          ),
          list("O que reduz o ponto de equilíbrio?", [
            "Diminuir o custo fixo",
            "Diminuir o preço",
            "Aumentar o aluguel",
          ]),
          list("E o que aumenta a sobra por unidade?", [
            "Comprar ingrediente mais barato e bom",
            "Dar desconto em todos os produtos",
            "Pagar mais comissão por venda",
          ]),
          list(
            "O empate exige 500 vendas, e a escola tem 300 alunos. O que concluir?",
            [
              "O modelo precisa mudar",
              "Vai dar certo com esforço",
              "Os alunos comprarão em dobro",
            ],
          ),
          list("Por que levar esse número ao pitch?", [
            "Mostra que o grupo sabe fazer a conta",
            "Deixa o slide com mais números e tabelas",
            "Substitui a proposta de valor",
          ]),
        ],
      },
      {
        title: "Montar os blocos do dinheiro",
        summary: [
          "Liste as receitas e os custos do primeiro mês.",
          "Marque o que é fato e o que é estimativa.",
          "Resultado = receitas - custos.",
        ],
        questions: [
          list("Receitas de R$ 900 e custos de R$ 650. Qual é o resultado?", [
            "Lucro de R$ 250",
            "Prejuízo de R$ 250",
            "Lucro de R$ 1.550",
          ]),
          list("Receitas de R$ 400 e custos de R$ 520. Qual é o resultado?", [
            "Prejuízo de R$ 120",
            "Lucro de R$ 120",
            "Lucro de R$ 920",
          ]),
          cards(
            "Qual conta falta?\nReceitas: 100 x R$ 5\nCustos: ingredientes\ne embalagem",
            ["O custo fixo", "A receita", "O preço"],
          ),
          cards(
            "Vendas de R$ 1.000, com R$ 300 que só entram no mês que vem. Quanto há no caixa?",
            ["R$ 700", "R$ 1.000", "R$ 1.300"],
          ),
          list("Dá para ter lucro no papel e faltar dinheiro no caixa?", [
            "Sim, se o cliente paga depois",
            "Não, os dois são sempre iguais",
            "Não, a conta não deixa isso ocorrer",
          ]),
          cards(
            "Estimativa de vendas: 1.000 por dia, no primeiro dia. O que falta?",
            ["Uma base real", "Um zero a mais", "Uma cor"],
          ),
          list("Como estimar melhor?", [
            "Pelo que os testes e rivais mostram",
            "Pelo maior número que der para imaginar",
            "Pelo palpite do líder",
          ]),
          list("Qual bloco é este?\nAnúncios no aplicativo\nPlano mensal", [
            "Fontes de receita",
            "Atividades-chave",
            "Canais de venda",
          ]),
          list("Qual bloco é este?\nHospedagem do site\nTaxa do cartão", [
            "Estrutura de custos",
            "Fontes de receita",
            "Parcerias-chave",
          ]),
          list("O resultado deu negativo no primeiro mês. O que fazer?", [
            "Ver o que cortar ou mudar",
            "Esconder o número da equipe",
            "Fechar tudo sem pensar",
          ]),
        ],
      },
    ],
  },
  {
    title: "Unidade 9 · BMC: recursos, atividades e parcerias",
    description: "Aulas 17 e 18",
    goal: "Definir o que é preciso ter, fazer e pedir a outros.",
    lessons: [
      {
        title: "Recursos principais",
        summary: [
          "O que é indispensável para o negócio funcionar.",
          "Físicos, intelectuais, humanos e financeiros.",
          "Diferencie o essencial do que seria bom ter.",
        ],
        questions: [
          list("O que são recursos principais?", [
            "O que não pode faltar para funcionar",
            "Tudo o que a equipe gostaria de ter",
            "O lucro do mês",
          ]),
          cards("Forno de uma confeitaria é qual recurso?", [
            "Físico",
            "Humano",
            "Intelectual",
          ]),
          cards("Marca e receita secreta são qual recurso?", [
            "Intelectual",
            "Físico",
            "Financeiro",
          ]),
          cards("Programadores de um aplicativo são qual recurso?", [
            "Humano",
            "Físico",
            "Intelectual",
          ]),
          cards("Dinheiro para os três primeiros meses é qual recurso?", [
            "Financeiro",
            "Humano",
            "Físico",
          ]),
          list(
            "Proposta: aulas de reforço ao vivo. Qual recurso é essencial?",
            ["Bons professores", "Frota de caminhões", "Forno industrial"],
          ),
          list("Escritório bonito para um app que se faz de casa. O que é?", [
            "Dispensável no começo",
            "Essencial para começar",
            "Recurso humano",
          ]),
          list("Não temos o equipamento caro. Qual saída é boa?", [
            "Alugar ou usar emprestado",
            "Desistir do projeto",
            "Comprar sem poder pagar",
          ]),
          list("De onde sai a lista de recursos?", [
            "Da proposta de valor e dos canais",
            "Da vontade do líder da equipe",
            "Da loja que fica mais perto",
          ]),
          list("A cozinha da escola pode ser usada?", [
            "Com autorização da direção",
            "Sim, a qualquer hora e sem avisar",
            "Sim, desde que seja à noite",
          ]),
        ],
      },
      {
        title: "Atividades-chave",
        summary: [
          "O que a empresa precisa fazer muito bem.",
          "Produzir, resolver problemas ou manter uma plataforma.",
          "Se parar essa atividade, o negócio para.",
        ],
        questions: [
          list("O que são atividades-chave?", [
            "O que é preciso fazer muito bem",
            "Os passatempos preferidos da equipe",
            "As chaves da loja",
          ]),
          list("Atividade-chave de uma marmitaria?", [
            "Cozinhar e entregar",
            "Trocar o logotipo",
            "Criar jogos",
          ]),
          list("Atividade-chave de um marketplace?", [
            "Manter a plataforma e os dois lados",
            "Fabricar todos os produtos que são vendidos",
            "Alugar carros",
          ]),
          list("Atividade-chave de uma assistência de celular?", [
            "Diagnosticar e consertar",
            "Fabricar celulares",
            "Vender roupas",
          ]),
          cards('Recurso ou atividade: "entregar em 30 minutos"?', [
            "Atividade",
            "Recurso",
            "Parceria",
          ]),
          cards('Recurso ou atividade: "moto"?', [
            "Recurso",
            "Atividade",
            "Canal",
          ]),
          list("Como achar a atividade-chave?", [
            "Perguntar: se parar, o negócio para?",
            "Escolher: qual delas é a mais divertida?",
            "Ver qual custa menos",
          ]),
          list("A equipe gasta o dia mexendo no logotipo. O que lembrar?", [
            "Foco na atividade que gera valor",
            "O logotipo vende o produto sozinho",
            "Falta uma segunda cor",
          ]),
          list("Uma atividade que não é o seu forte pode ser feita por quem?", [
            "Por um parceiro",
            "Por ninguém",
            "Pelo cliente, sempre",
          ]),
          list("Quantas atividades-chave listar?", [
            "Poucas, as essenciais",
            "Todas as tarefas do dia",
            "Mais de quarenta",
          ]),
        ],
      },
      {
        title: "Parcerias-chave",
        summary: [
          "Quem ajuda o negócio a funcionar: fornecedores, apoiadores e outras empresas.",
          "Motivos: gastar menos, reduzir risco, ter o que falta.",
          "Boa parceria: os dois ganham, e está combinado por escrito.",
        ],
        questions: [
          list("O que é parceria-chave?", [
            "Quem ajuda o negócio a funcionar",
            "Amigo que elogia",
            "Amigo que só elogia o nosso negócio",
          ]),
          list("Qual é um motivo para ter parceiros?", [
            "Ter algo que nos falta",
            "Dividir a culpa",
            "Não precisar trabalhar",
          ]),
          cards("Fornecedor de embalagens é o quê no BMC?", [
            "Parceria",
            "Segmento",
            "Canal",
          ]),
          list("O que faz uma parceria durar?", [
            "Os dois lados ganham",
            "Só um lado ganha",
            "Ninguém fala de regras",
          ]),
          list("O que combinar por escrito?", [
            "Papéis, prazos e valores",
            "Só o aperto de mão",
            "Só o nome",
          ]),
          list(
            "A padaria fornece o pão e aparece no nosso cartaz. O que ela ganha?",
            [
              "Divulgação e vendas",
              "Só mais trabalho no dia",
              "Nada, é um favor",
            ],
          ),
          list("Depender de um só fornecedor tem qual risco?", [
            "Parar se ele falhar",
            "Receber cedo demais",
            "Pagar menos",
          ]),
          list("Quem pode ser parceiro de um projeto escolar?", [
            "Comércio do bairro e a própria escola",
            "Só empresas grandes de outro país",
            "Ninguém, é proibido pela escola",
          ]),
          list("Como pedir uma parceria?", [
            "Mostrar o que os dois ganham",
            "Dizer que é obrigação ajudar",
            "Mandar corrente de mensagem",
          ]),
          list(
            "O parceiro pediu para usar os dados dos clientes. O que fazer?",
            [
              "Negar sem autorização deles",
              "Enviar a lista completa",
              "Vender os dados",
            ],
          ),
        ],
      },
      {
        title: "Montar o lado esquerdo",
        summary: [
          "Recursos: o que tenho. Atividades: o que faço. Parcerias: quem me ajuda.",
          "Tudo aqui gera custo: confira com o bloco de custos.",
          "Se um item não ajuda a proposta, tire.",
        ],
        questions: [
          cards('"Farinha, açúcar e forno" vão em qual bloco?', [
            "Recursos",
            "Atividades",
            "Relacionamento",
          ]),
          cards('"Assar e decorar" vai em qual bloco?', [
            "Atividades",
            "Recursos",
            "Canais",
          ]),
          cards('"Mercado que fornece com desconto" vai em qual bloco?', [
            "Parcerias",
            "Atividades",
            "Segmentos",
          ]),
          cards("O que o lado esquerdo gera?", [
            "Custos",
            "Receitas",
            "Clientes",
          ]),
          list('Pusemos "motoboy" nos recursos. O que conferir?', [
            "Se está também nos custos",
            "Se está no bloco de clientes",
            "Se está na proposta",
          ]),
          cards('"Drone de entrega" sem relação com a proposta. O que fazer?', [
            "Tirar",
            "Pôr no centro",
            "Pedir dois",
          ]),
          cards("Falta um recurso, mas uma loja tem. Qual bloco resolve?", [
            "Parcerias",
            "Receitas",
            "Relacionamento",
          ]),
          list(
            "Proposta: conserto em 24 horas. Qual atividade não pode falhar?",
            ["Consertar no prazo", "Fazer postagens", "Pintar a loja"],
          ),
          list("Qual pergunta confere os três blocos?", [
            "Isso é preciso para entregar a proposta?",
            "Isso fica bonito no nosso quadro?",
            "O nosso concorrente também tem isso?",
          ]),
          cards("Qual lado do BMC o cliente mais vê?", [
            "O direito",
            "O esquerdo",
            "Nenhum",
          ]),
        ],
      },
    ],
  },
  {
    title: "Unidade 10 · Revisar e apresentar o BMC",
    description: "Aulas 19 e 20",
    goal: "Conferir se os blocos conversam e explicar o modelo.",
    lessons: [
      {
        title: "Revisar o canvas",
        summary: [
          "Confira: há bloco vazio? algo se contradiz? há item sem ligação?",
          "Conte o negócio em uma frase passando pelos 9 blocos.",
          "Separe fato de suposição: as suposições vão para o teste.",
        ],
        questions: [
          list("Qual é o primeiro sinal de problema?", [
            "Bloco vazio ou vago",
            "Papel de cor azul",
            "Letra bem bonita",
          ]),
          list("Como testar se os blocos conversam?", [
            "Contar o negócio passando por todos",
            "Ler o quadro inteiro em voz bem baixa",
            "Contar quantas palavras há",
          ]),
          list('Receita: assinatura. Relacionamento: "nenhum". O que há?', [
            "Risco de o cliente cancelar",
            "Boa economia de tempo",
            "Um segmento novo",
          ]),
          list("Canal: site. Recurso: nada sobre site. O que falta?", [
            "Quem faz e mantém o site",
            "Um segundo site igual",
            "Mais um cliente",
          ]),
          list("O quadro tem 70 papéis. O que fazer?", [
            "Ficar com o essencial",
            "Comprar um quadro maior",
            "Pôr mais 30",
          ]),
          list("O que fazer com as suposições?", [
            "Marcar e levar para o teste",
            "Apagar todas do quadro",
            "Tratar todas como fato",
          ]),
          list("Qual suposição testar primeiro?", [
            "A que mais derruba o negócio",
            "A que já sabemos",
            "A mais barata de escrever",
          ]),
          list("O professor achou uma contradição. O que é isso?", [
            "Ajuda para melhorar",
            "Motivo para brigar",
            "Fim do projeto",
          ]),
          list("De quanto em quanto tempo rever o BMC?", [
            "A cada aprendizado importante",
            "Nunca, para não confundir",
            "A cada dez anos de empresa",
          ]),
          list("Versão antiga do canvas: o que fazer?", [
            "Guardar foto para mostrar a evolução",
            "Jogar fora, para ninguém ver o erro",
            "Vender para outra equipe da turma",
          ]),
        ],
      },
      {
        title: "Apresentar o BMC",
        summary: [
          "Comece pelo cliente e pela proposta, não pelos custos.",
          "Mostre um exemplo real de compra do início ao fim.",
          "Em 5 minutos: fale o que importa em cada bloco.",
        ],
        questions: [
          list("Por onde começar?", [
            "Cliente e proposta de valor",
            "Estrutura de custos",
            "Nome dos fornecedores",
          ]),
          list("O que deixa a apresentação mais clara?", [
            "Um exemplo de compra, passo a passo",
            "A leitura de todos os papéis do quadro",
            "Termos em inglês",
          ]),
          list("5 minutos e 9 blocos: o que fazer?", [
            "Destacar os mais importantes",
            "Falar bem depressa de tudo",
            "Falar só de um",
          ]),
          list('"De onde vem o dinheiro?" Qual bloco responde?', [
            "Fontes de receita",
            "Canais de venda",
            "Parcerias-chave",
          ]),
          cards('"Como o cliente fica sabendo?" Qual bloco responde?', [
            "Canais",
            "Custos",
            "Recursos",
          ]),
          list('"O que impede alguém de copiar?" O que mostrar?', [
            "O diferencial da proposta",
            "O preço da impressora",
            "A data da reunião",
          ]),
          list('"Vocês já testaram?" Ainda não. O que responder?', [
            "Ainda não, e este é o plano de teste",
            "Sim, testamos com muita gente por aí",
            "Não precisa testar, a ideia é boa",
          ]),
          list("Um membro só leu o quadro de costas. O que melhorar?", [
            "Olhar para a turma",
            "Ler mais alto",
            "Virar o quadro",
          ]),
          list("O que pedir à turma no fim?", [
            "Dúvidas e pontos fracos",
            "Só aplausos bem altos",
            "Dinheiro para o grupo",
          ]),
          cards("Quem deve saber explicar o modelo?", [
            "Todos da equipe",
            "Só o líder",
            "Só quem escreveu",
          ]),
        ],
      },
      {
        title: "Casos: achar o erro no modelo",
        summary: [
          "Leia o caso e procure o bloco que não combina.",
          "Pergunte: isso faz sentido para este cliente?",
          "Proponha a troca.",
        ],
        questions: [
          cards(
            "O que não combina?\nCliente: crianças de 6 anos\nCanal: e-mail\nProposta: jogo educativo",
            ["O canal", "O cliente", "A proposta"],
          ),
          list(
            "O que não combina?\nProposta: o menor preço\nRelacionamento: consultor\nparticular para cada um",
            [
              "O relacionamento caro",
              "O preço baixo demais",
              "Nada, tudo combina",
            ],
          ),
          cards(
            "O que não combina?\nCliente: moradores do sítio\nCanal: loja no shopping\nProposta: ração barata",
            ["O canal", "O cliente", "A proposta"],
          ),
          list(
            "O que falta?\nClientes: 200 usuários\nProposta: carona segura\nReceita: ?",
            [
              "Como vai ganhar dinheiro",
              "Mais usuários no aplicativo",
              "Um logotipo novo",
            ],
          ),
          cards(
            "O que não combina?\nProposta: comida fresca\nAtividade: congelar\npor 6 meses",
            ["A atividade", "A proposta", "Nada"],
          ),
          list("Qual troca resolve?\nCliente: idosos\nCanal: só aplicativo", [
            "Incluir telefone e visita",
            "Fazer dois aplicativos",
            "Trocar os idosos de casa",
          ]),
          list(
            "O que falta?\nRecursos: 3 motos\nAtividades: entregar\nCustos: embalagem",
            [
              "Combustível e manutenção nos custos",
              "Mais uma moto nos recursos",
              "Um cliente",
            ],
          ),
          list("Qual é o risco?\nReceita: 1 cliente\npaga 95% de tudo", [
            "Depender de um só",
            "Vender demais",
            "Ter muitos canais",
          ]),
          list(
            "O que não combina?\nProposta: exclusividade\nCliente: todo mundo\nPreço: R$ 1",
            ["O preço e o público", "A palavra exclusividade", "Nada"],
          ),
          list("Todos os blocos combinam, mas nada foi testado. O que é?", [
            "Um bom conjunto de hipóteses",
            "Um negócio pronto para crescer",
            "Um erro grave de modelo",
          ]),
        ],
      },
    ],
  },
  {
    title: "Unidade 11 · Validação e cartão de teste",
    description: "Aulas 21 e 22",
    goal: "Transformar suposições em testes com critério de sucesso.",
    lessons: [
      {
        title: "O que é validação",
        summary: [
          "Validar: buscar provas, com clientes, de que a ideia funciona.",
          "Evita gastar meses em algo que ninguém quer.",
          "O que a pessoa faz vale mais do que ela diz.",
        ],
        questions: [
          list("O que é validar?", [
            "Buscar provas com clientes reais",
            "Pedir a opinião da própria família",
            "Carimbar o projeto",
          ]),
          list("Por que validar cedo?", [
            "Errar barato, antes de construir",
            "Terminar o trabalho mais depressa",
            "Impressionar o banco",
          ]),
          list("O que vale mais como prova?", [
            "Pagou uma reserva",
            "Disse que pagaria",
            "Curtiu a postagem",
          ]),
          list('"Minha mãe adorou." Vale como validação?', [
            "Pouco, ela gosta de você",
            "Muito, mãe não mente",
            "Muito, basta uma",
          ]),
          list("O teste mostrou que ninguém quer. Isso foi ruim?", [
            "Não, evitou um gasto maior",
            "Sim, o projeto acabou",
            "Sim, o teste estava errado",
          ]),
          list("O que é uma hipótese?", [
            "Afirmação que ainda precisa de prova",
            "Fato que já foi comprovado por todos",
            "Regra da escola",
          ]),
          list('Transforme em hipótese: "vai vender muito".', [
            "30 alunos vão comprar na 1ª semana",
            "Vai vender mais do que imaginamos",
            "O produto é bom demais",
          ]),
          cards("Quem popularizou o ciclo construir, medir e aprender?", [
            "Eric Ries",
            "Alex Osborn",
            "Tony Buzan",
          ]),
          list("Qual é a ordem do ciclo?", [
            "Construir, medir, aprender",
            "Medir, vender, construir",
            "Aprender, parar, medir",
          ]),
          list("Depois de aprender, quais são as opções?", [
            "Seguir, ajustar ou mudar de rumo",
            "Só seguir em frente, sem mudar nada",
            "Só desistir",
          ]),
        ],
      },
      {
        title: "A ideia é viável no mercado?",
        summary: [
          "Três perguntas: querem? (desejável) conseguimos fazer? (possível) a conta fecha? (viável)",
          'Comece pelo "querem?".',
          "Procure sinais: buscas, filas, gambiarras e dinheiro já gasto.",
        ],
        questions: [
          list("Qual das três perguntas vem primeiro?", [
            "As pessoas querem?",
            "Sabemos programar?",
            "Qual é o lucro?",
          ]),
          list("Por que não começar pela construção?", [
            "Pode ser algo que ninguém quer",
            "Construir é a parte mais fácil",
            "O cliente gosta de esperar",
          ]),
          list(
            "Clientes usam caderno e três aplicativos para se organizar. Que sinal é esse?",
            [
              "Há uma dor sem boa solução",
              "Eles gostam de complicar",
              "O mercado está fechado",
            ],
          ),
          list("Muita procura e poucos fornecedores. O que há?", [
            "Uma oportunidade",
            "Um mercado sem interesse",
            "Uma lei contra",
          ]),
          list(
            "A equipe não sabe fazer a parte técnica. Qual pergunta falhou?",
            ["Conseguimos fazer?", "As pessoas querem?", "A conta fecha?"],
          ),
          list("Cada venda dá prejuízo. Qual pergunta falhou?", [
            "A conta fecha?",
            "As pessoas querem?",
            "Conseguimos fazer?",
          ]),
          cards("Entre 20 pessoas, 16 têm o problema. Quanto é isso?", [
            "80%",
            "16%",
            "20%",
          ]),
          cards("Entre 50 visitantes, 4 deixaram contato. Quanto é isso?", [
            "8%",
            "4%",
            "46%",
          ]),
          list("Ninguém vende isso na cidade. O que pode ser?", [
            "Chance nova ou falta de procura",
            "Certeza de sucesso",
            "Certeza de sucesso para quem abrir",
          ]),
          list(
            "Ninguém vende na cidade. Como saber se é chance ou falta de procura?",
            [
              "Testar com clientes",
              "Abrir a loja e esperar",
              "Perguntar ao primo",
            ],
          ),
        ],
      },
      {
        title: "O cartão de teste",
        summary: [
          "Quatro partes: acreditamos que..., para verificar vamos..., mediremos..., estaremos certos se...",
          "É da Strategyzer, a empresa de Osterwalder.",
          "Um cartão, uma hipótese.",
        ],
        questions: [
          cards("Quantas partes tem o cartão de teste?", ["4", "2", "9"]),
          cards('O que vai em "Acreditamos que"?', [
            "A hipótese",
            "O resultado",
            "O preço do papel",
          ]),
          list('O que vai em "Para verificar, vamos"?', [
            "O teste que faremos",
            "O que já sabemos",
            "A nossa opinião",
          ]),
          list('O que vai em "Mediremos"?', [
            "O número que vamos observar",
            "A altura e a idade do cliente",
            "O nome de todos os sócios",
          ]),
          list('O que vai em "Estaremos certos se"?', [
            "O critério de sucesso",
            "A festa de comemoração",
            "O próximo tema",
          ]),
          list("Quando preencher o cartão?", [
            "Antes do teste",
            "Depois do teste",
            "Durante o Demo Day",
          ]),
          list("Por que definir o critério antes?", [
            "Para não mudar a régua depois",
            "Para o cartão ficar cheio",
            "Porque o cliente exige",
          ]),
          cards("Quantas hipóteses por cartão?", ["1", "5", "Todas"]),
          list("Qual parte é esta?\n20 de 50 pessoas\ndeixam o telefone", [
            "Estaremos certos se",
            "Acreditamos que",
            "Para verificar",
          ]),
          list("Qual parte é esta?\nAlunos pagam para não\nenfrentar fila", [
            "Acreditamos que",
            "Mediremos",
            "Estaremos certos se",
          ]),
        ],
      },
      {
        title: "Construir bons cartões",
        summary: [
          "Hipótese específica: quem, o quê, quanto.",
          "Teste barato e rápido, que cabe em dias.",
          "Comece pela hipótese mais importante e com menos prova.",
        ],
        questions: [
          list("Qual hipótese está bem escrita?", [
            "Alunos do integral pagam R$ 2 para pular a fila",
            "As pessoas vão gostar muito do nosso serviço",
            "O mercado de alimentação é enorme",
          ]),
          list("Qual teste é barato e rápido?", [
            "Vender fichas por um dia no pátio",
            "Construir o aplicativo completo",
            "Abrir uma filial",
          ]),
          list('Qual medida combina com "pagam R$ 2"?', [
            "Número de fichas vendidas",
            "Número de elogios recebidos",
            "Número de curtidas na foto",
          ]),
          list("Qual critério é claro?", [
            "Vender 15 fichas em um intervalo",
            "Vender bastante",
            "As pessoas parecerem felizes",
          ]),
          list("Hipótese muito importante e sem prova. O que fazer?", [
            "Testar primeiro",
            "Deixar para o fim",
            "Escrever em letras pequenas",
          ]),
          list("Hipótese pouco importante e já provada. O que fazer?", [
            "Não gastar tempo com ela",
            "Testar cinco vezes",
            "Pôr no topo da lista",
          ]),
          list(
            "O que falta?\nAcreditamos: pais pagam\nVamos: conversar com 20\nMediremos: quantos aceitam",
            ["O critério de sucesso", "A hipótese do grupo", "O teste a fazer"],
          ),
          list("O critério era 15, e vendeu 9. O que concluir?", [
            "A hipótese não se confirmou",
            "Quase, então vale como sim",
            "O critério vira 9",
          ]),
          list("O teste depende de tecnologia que não temos. O que fazer?", [
            "Simular à mão",
            "Esperar um ano",
            "Cancelar a validação",
          ]),
          list("Quem assina a responsabilidade pelo teste?", [
            "Alguém da equipe, com data",
            "O primeiro cliente",
            "Ninguém precisa",
          ]),
        ],
      },
    ],
  },
  {
    title: "Unidade 12 · Questionários de validação",
    description: "Aulas 23 e 24",
    goal: "Escrever boas perguntas, aplicar e ler os resultados.",
    lessons: [
      {
        title: "Criar o questionário",
        summary: [
          "Defina antes: o que quero descobrir e o que farei com a resposta.",
          "Curto: de 5 a 10 perguntas. Do geral para o específico.",
          "Comece com uma pergunta que filtra se a pessoa é do público.",
        ],
        questions: [
          list("O que definir antes de escrever as perguntas?", [
            "O que queremos descobrir",
            "A cor do formulário",
            "O brinde",
          ]),
          cards("Quantas perguntas são um bom tamanho?", [
            "De 5 a 10",
            "De 60 a 80",
            "1",
          ]),
          list("O que é a pergunta de filtro?", [
            "Confere se a pessoa é do público",
            "Tira as respostas ruins do final",
            "Pede a senha",
          ]),
          list("Público: quem almoça na escola. Qual pergunta filtra?", [
            "Você almoça na escola?",
            "Você gosta de comida?",
            "Qual é a sua altura?",
          ]),
          list("Em que ordem pôr?", [
            "Do geral para o específico",
            "Do mais difícil ao mais fácil",
            "Por ordem alfabética",
          ]),
          cards(
            "A resposta não vai mudar nada no projeto. O que fazer com a pergunta?",
            ["Tirar", "Pôr em primeiro", "Repetir"],
          ),
          list("Onde pôr perguntas pessoais, se forem precisas?", [
            "No fim, e só o necessário",
            "Logo no começo",
            "Em todas as páginas",
          ]),
          list("O que dizer na abertura?", [
            "Quem somos, para que é e quanto demora",
            "Que é obrigatório responder a todas elas",
            "O resultado esperado",
          ]),
          list("Precisa pedir CPF para saber sobre lanche?", [
            "Não, peça só o necessário",
            "Sim, para conferir depois",
            "Sim, por educação",
          ]),
          list("O que fazer antes de enviar a todos?", [
            "Testar com 2 ou 3 pessoas",
            "Traduzir para o inglês",
            "Imprimir 500 cópias",
          ]),
        ],
      },
      {
        title: "Escrever boas perguntas",
        summary: [
          "Neutra, clara e uma coisa por vez.",
          "Pergunte sobre fatos: quando, quanto, quantas vezes.",
          "Evite sim ou não para tudo: use opções e uma aberta.",
        ],
        questions: [
          list("Qual pergunta é neutra?", [
            "Como você avalia a fila da cantina?",
            "A fila da cantina é horrível, né?",
            "Você também odeia a fila?",
          ]),
          list("Qual pergunta trata de um fato?", [
            "Quantas vezes comprou lanche esta semana?",
            "Você acha que compraria muito lanche?",
            "Lanche é uma coisa boa?",
          ]),
          list('"O lanche é gostoso e barato?" Qual é o defeito?', [
            "Pergunta duas coisas",
            "É uma pergunta longa",
            "Não tem nenhum número",
          ]),
          list('"Você é esperto e usa agenda?" Qual é o defeito?', [
            "Pressiona a resposta",
            "Falta uma opção",
            "É muito técnica",
          ]),
          list(
            '"Com que frequência: sempre, às vezes, nunca?" O que melhorar?',
            [
              "Trocar por vezes por semana",
              'Tirar a opção "nunca"',
              "Pôr mais adjetivos nela",
            ],
          ),
          list("Faixas: 10 a 15, 15 a 20 anos. Qual é o problema?", [
            "O 15 está em duas",
            "Faltam idosos só",
            "Está em ordem",
          ]),
          cards("Opções: ônibus, bicicleta, a pé. O que incluir?", [
            "Outro",
            "Nenhuma pergunta",
            "Mais três ônibus",
          ]),
          list("Para que serve uma pergunta aberta?", [
            "Ouvir algo que não previmos",
            "Facilitar a conta do gráfico",
            "Encher o final da página",
          ]),
          list('"Quanto você pagaria?" Por que tomar cuidado?', [
            "Dizer é mais fácil que pagar",
            "É uma pergunta proibida por lei",
            "Ninguém sabe falar de números",
          ]),
          list('No lugar de "quanto você pagaria?", o que perguntar?', [
            "Quanto gastou da última vez?",
            "Você tem muito dinheiro?",
            "O nosso preço é bom?",
          ]),
        ],
      },
      {
        title: "Divulgar e aplicar",
        summary: [
          "Vá onde o público está e convide com respeito.",
          'Diga o tempo: "leva 2 minutos".',
          "Ouça gente diferente, não só amigos. Menor de idade: combine com a escola.",
        ],
        questions: [
          list("Onde aplicar para alcançar quem usa o ônibus?", [
            "No ponto de ônibus",
            "No estacionamento",
            "No aeroporto",
          ]),
          list("Qual convite funciona melhor?", [
            "São 2 minutos e nos ajuda a melhorar a fila",
            "Responda agora, é obrigatório para todos",
            "Pesquisa.",
          ]),
          list("Só os amigos responderam. Qual é o problema?", [
            "A amostra não representa o público",
            "Há respostas demais para contar",
            "Os amigos sempre mentem para nós",
          ]),
          list("Como variar quem responde?", [
            "Ouvir turmas, idades e horários diferentes",
            "Repetir a pesquisa com as mesmas pessoas",
            "Responder no lugar de quem não quis",
          ]),
          list("Alguém não quis responder. O que fazer?", [
            "Agradecer e seguir",
            "Insistir até aceitar",
            "Responder por ele",
          ]),
          cards("Um colega preencheu 20 respostas falsas. O que isso causa?", [
            "Decisões erradas",
            "Mais certeza",
            "Economia",
          ]),
          cards(
            "Enviado para 80, respondido por 20. Qual é a taxa de resposta?",
            ["25%", "20%", "60%"],
          ),
          list("Poucas respostas em dois dias. O que tentar?", [
            "Lembrar uma vez e ir pessoalmente",
            "Mandar 30 mensagens por hora a todos",
            "Inventar o resto",
          ]),
          list("Vamos gravar a conversa. O que é preciso?", [
            "Pedir permissão antes",
            "Avisar depois",
            "Esconder o celular",
          ]),
          list("Onde guardar os contatos de quem respondeu?", [
            "Em lugar protegido, só para o projeto",
            "No mural de avisos da escola",
            "Em um grupo aberto da internet",
          ]),
        ],
      },
      {
        title: "Ler os resultados",
        summary: [
          "Conte, calcule a porcentagem e compare com o critério do cartão.",
          "Leia as respostas abertas e agrupe por tema.",
          "Número mostra quanto. Conversa mostra por quê.",
        ],
        questions: [
          cards(
            "De 40 respostas, 28 dizem perder mais de 10 minutos na fila. Quanto é?",
            ["70%", "28%", "12%"],
          ),
          cards("De 60 respostas, 15 pagariam por entrega. Quanto é?", [
            "25%",
            "15%",
            "45%",
          ]),
          cards("O critério era 50%, e deu 35%. O que concluir?", [
            "Não se confirmou",
            "Confirmou",
            "Falta arredondar",
          ]),
          cards("O que as respostas abertas mostram?", [
            "O porquê",
            "O percentual",
            "O preço do papel",
          ]),
          list('12 comentários falam de "troco". O que fazer?', [
            "Criar um grupo com esse tema",
            "Apagar por ser repetido",
            "Contar como 1 só",
          ]),
          list("Só 6 pessoas responderam. O que lembrar?", [
            "É pouco para ter certeza",
            "Já basta para decidir tudo",
            "Seis é número par",
          ]),
          list(
            "O gráfico favorece a nossa ideia porque cortamos o eixo. O que é?",
            [
              "Enganoso, deve ser corrigido",
              "Boa estratégia para vender a ideia",
              "Validação",
            ],
          ),
          list(
            "Os números dizem uma coisa e as conversas, outra. O que fazer?",
            ["Investigar mais", "Escolher a que agrada", "Somar as duas"],
          ),
          cards(
            "Qual turma tem mais o problema?\n1º ano: 12 de 20\n2º ano: 15 de 20\n3º ano: 8 de 20",
            ["2º ano", "1º ano", "3º ano"],
          ),
          list("O que comparar com o resultado?", [
            "O critério definido no cartão",
            "A nota da turma do ano passado",
            "O número que o vizinho achou",
          ]),
        ],
      },
    ],
  },
  {
    title: "Unidade 13 · Cartão de aprendizagem",
    description: "Aula 25",
    goal: "Registrar o que o teste ensinou e decidir o próximo passo.",
    lessons: [
      {
        title: "O que é o cartão de aprendizagem",
        summary: [
          "Quatro partes: acreditávamos que..., observamos..., aprendemos que..., por isso vamos...",
          "É o par do cartão de teste.",
          "Sem registro, a equipe repete o erro.",
        ],
        questions: [
          cards("Quando preencher o cartão de aprendizagem?", [
            "Depois do teste",
            "Antes do teste",
            "Antes da ideia",
          ]),
          list('O que vai em "Acreditávamos que"?', [
            "A hipótese testada",
            "O lucro do mês",
            "O novo plano",
          ]),
          list('O que vai em "Observamos"?', [
            "Os fatos e números",
            "A nossa opinião",
            "O que queríamos ver",
          ]),
          list('O que vai em "Aprendemos que"?', [
            "A conclusão sobre os fatos",
            "A lista de quem participou",
            "O nome dado ao teste",
          ]),
          list('O que vai em "Por isso, vamos"?', [
            "A decisão",
            "A desculpa",
            "A hipótese antiga",
          ]),
          list("Qual é a diferença entre observar e aprender?", [
            "Fato é o que vimos, aprender é o que concluímos",
            "Observar é opinião, aprender é adivinhar",
            "Nenhuma, são iguais",
          ]),
          list("Qual parte é esta?\n9 de 50 pessoas\ncompraram a ficha", [
            "Observamos",
            "Acreditávamos que",
            "Por isso, vamos",
          ]),
          cards("Qual parte é esta?\nTestar com preço\nde R$ 1 na sexta", [
            "Por isso, vamos",
            "Observamos",
            "Aprendemos que",
          ]),
          list("Por que o cartão de aprendizagem é importante?", [
            "Guarda o motivo das decisões",
            "Serve de capa para o trabalho",
            "Substitui o produto final",
          ]),
          cards("Cartão de teste sem o de aprendizagem deixa faltar o quê?", [
            "A conclusão",
            "A hipótese",
            "O teste",
          ]),
        ],
      },
      {
        title: "Aprender de verdade",
        summary: [
          "Aceite o resultado, mesmo que não goste.",
          "Procure o motivo: a dor? o preço? o jeito de oferecer?",
          "Um teste responde a uma pergunta. Outras virão.",
        ],
        questions: [
          list("Vendeu pouco. Qual pergunta ajuda?", [
            "O que impediu quem não comprou?",
            "Quem da equipe é o culpado disso?",
            "Como esconder esse resultado?",
          ]),
          list("Pessoas gostaram, mas acharam caro. O que aprendemos?", [
            "O preço é a barreira",
            "Não há dor",
            "O teste não valeu",
          ]),
          list("Pessoas nem pararam para ouvir. O que rever primeiro?", [
            "O convite e o lugar",
            "O preço do produto",
            "A cor da embalagem",
          ]),
          list(
            'Escreveu "aprendemos que o público não entende nada". O que há de errado?',
            [
              "Culpa o cliente em vez de aprender",
              "Deixou a frase sem nenhum número",
              "Escreveu um texto curto demais",
            ],
          ),
          list("Qual aprendizado está bem escrito?", [
            "Alunos compram se o preço for até R$ 1",
            "O teste foi muito legal e divertido",
            "Precisamos melhorar as coisas em geral",
          ]),
          list("O resultado foi melhor que o esperado. O que fazer?", [
            "Confirmar com outro grupo",
            "Parar de testar para sempre",
            "Dobrar o preço no mesmo dia",
          ]),
          list("Choveu no dia do teste e ninguém passou. O que concluir?", [
            "O teste precisa ser repetido",
            "Ninguém quer o produto",
            "A chuva é cliente",
          ]),
          list("O que é viés de confirmação?", [
            "Só ver o que confirma a nossa ideia",
            "Confirmar a presença de todos na reunião",
            "Conferir a conta duas vezes",
          ]),
          list("Como evitar o viés de confirmação?", [
            "Procurar também o que nos contradiz",
            "Perguntar só a quem já gosta",
            "Fazer menos testes por mês",
          ]),
          list("Um teste negativo ensina algo?", [
            "Sim, mostra o que não funciona",
            "Não, é só tempo perdido",
            "Só se a nota for boa",
          ]),
        ],
      },
      {
        title: "Decidir: seguir, ajustar ou pivotar",
        summary: [
          "Seguir: a hipótese se confirmou. Ajustar: quase, muda um detalhe. Pivotar: muda algo grande.",
          "Pivô pode ser de cliente, problema, solução, canal ou receita.",
          "Atualize o BMC depois.",
        ],
        questions: [
          cards("Critério 15, resultado 22. Qual decisão?", [
            "Seguir",
            "Pivotar",
            "Desistir",
          ]),
          list("Quase deu certo e o problema foi o horário. Qual decisão?", [
            "Ajustar o horário",
            "Pivotar tudo de uma vez",
            "Fechar o negócio",
          ]),
          cards("Alunos não querem, mas professores pedem muito. Qual pivô?", [
            "De cliente",
            "De receita",
            "De canal",
          ]),
          cards("Venda avulsa não paga, mas aceitam mensalidade. Qual pivô?", [
            "De receita",
            "De cliente",
            "De problema",
          ]),
          cards("O site não vende, e na feira vende bem. Qual pivô?", [
            "De canal",
            "De cliente",
            "De receita",
          ]),
          list("Pivotar é fracassar?", [
            "Não, é usar o que aprendeu",
            "Sim, é começar do zero sem nada",
            "Sim, é sinal de derrota",
          ]),
          list("Pivotou três vezes na mesma semana, sem testar. O que falta?", [
            "Dar tempo a cada teste",
            "Fazer mais uma mudança",
            "Criar um logotipo",
          ]),
          list("Depois da decisão, o que atualizar?", [
            "O BMC e a proposta de valor",
            "A foto oficial da equipe",
            "O horário da próxima aula",
          ]),
          list("Hipótese confirmada. O que vem agora?", [
            "Testar a próxima mais importante",
            "Repetir o mesmo teste outras dez vezes",
            "Parar de ouvir clientes",
          ]),
          list("O que a banca gosta de ver?", [
            "O que mudou por causa dos testes",
            "Que a ideia nunca precisou mudar",
            "Que a equipe nunca errou",
          ]),
        ],
      },
    ],
  },
  {
    title: "Unidade 14 · Design Thinking",
    description: "Aula 26",
    goal: "Usar a abordagem centrada nas pessoas no seu negócio.",
    lessons: [
      {
        title: "O que é Design Thinking",
        summary: [
          "Jeito de resolver problemas a partir das pessoas, com colaboração e testes.",
          "Não é só para designers nem só para beleza.",
          "Pilares: empatia, colaboração e experimentação.",
        ],
        questions: [
          list("O que é Design Thinking?", [
            "Resolver problemas partindo das pessoas",
            "Programa de computador para desenhar logotipos",
            "Curso de pintura",
          ]),
          list("Quais são os três pilares?", [
            "Empatia, colaboração e experimentação",
            "Lucro, rapidez e muita propaganda",
            "Cor, forma e tamanho do produto",
          ]),
          list("Quem pode usar?", [
            "Qualquer equipe",
            "Só designers formados",
            "Só artistas",
          ]),
          list("Por que ele importa para startups?", [
            "Cria soluções que as pessoas querem",
            "Garante investimento no primeiro mês",
            "Dispensa a conta de custos",
          ]),
          list("O que é experimentação aqui?", [
            "Testar ideias simples cedo",
            "Fazer química na cozinha",
            "Provar comida",
          ]),
          list("O que é colaboração aqui?", [
            "Pessoas diferentes criando juntas",
            "Uma pessoa decide e as outras copiam",
            "Pedir dinheiro",
          ]),
          list(
            "Um hospital infantil pintou a sala de exame como um navio. O que ele fez?",
            [
              "Pensou no medo da criança",
              "Gastou tinta sem motivo",
              "Trocou o tipo de exame",
            ],
          ),
          list("O contrário do Design Thinking é qual atitude?", [
            "Criar sem falar com ninguém",
            "Testar várias vezes com clientes",
            "Ouvir todos da equipe",
          ]),
          list("Qual pergunta tem esse espírito?", [
            "O que a pessoa sente nesse momento?",
            "O que é mais barato para nós?",
            "O que o rival fez?",
          ]),
          list("O processo é uma linha reta?", [
            "Não, dá para voltar às etapas",
            "Sim, nunca se volta atrás",
            "Sim, e dura só um dia",
          ]),
        ],
      },
      {
        title: "As cinco etapas",
        summary: [
          "Empatia, definição, ideação, prototipação e teste. Modelo da d.school, de Stanford.",
          "Você já fez parte disso no Módulo 1.",
          "Teste pode levar de volta a qualquer etapa.",
        ],
        questions: [
          cards("Quantas etapas tem esse modelo?", ["5", "9", "2"]),
          list("De onde é o modelo das cinco etapas?", [
            "d.school, de Stanford",
            "Porto Digital, do Recife",
            "Partec, da UFC",
          ]),
          cards("Qual é a primeira?", ["Empatia", "Prototipação", "Teste"]),
          list("Qual é a ordem certa?", [
            "Empatia, definição, ideação, protótipo, teste",
            "Ideação, teste, empatia, protótipo, definição",
            "Protótipo, empatia, teste, definição, ideação",
          ]),
          cards("Entrevistar clientes é qual etapa?", [
            "Empatia",
            "Ideação",
            "Teste",
          ]),
          cards("Escrever o problema em uma frase é qual etapa?", [
            "Definição",
            "Empatia",
            "Prototipação",
          ]),
          cards("Brainstorming é qual etapa?", [
            "Ideação",
            "Definição",
            "Teste",
          ]),
          cards("Maquete de papelão é qual etapa?", [
            "Prototipação",
            "Empatia",
            "Definição",
          ]),
          cards("Ver o cliente usar a maquete é qual etapa?", [
            "Teste",
            "Ideação",
            "Definição",
          ]),
          list("O teste mostrou que o problema era outro. Para onde voltar?", [
            "Empatia e definição",
            "Encerrar o projeto",
            "Ir ao Demo Day",
          ]),
        ],
      },
      {
        title: "Aplicar ao seu negócio",
        summary: [
          "Olhe o momento em que o cliente mais sofre e redesenhe.",
          'Use "Como poderíamos...?" com o cliente no centro.',
          "Um pequeno detalhe pode mudar a experiência.",
        ],
        questions: [
          list("Qual desafio está bem formulado?", [
            "Como poderíamos tornar a espera mais leve?",
            "Como poderíamos vender mais do que todo mundo?",
            "Como fazer um aplicativo azul?",
          ]),
          list("Idosos erram o caixa eletrônico. O que fazer primeiro?", [
            "Observar onde travam",
            "Aumentar a fila",
            "Trocar os idosos",
          ]),
          list("Qual solução nasce da empatia?", [
            "Letra grande e passo a passo",
            "Mais vinte botões na tela",
            "Senha com trinta letras",
          ]),
          list('"Como poderíamos fazer um app?" Qual é o problema?', [
            "Já traz a solução pronta",
            "É curto demais",
            "Falta o ponto final",
          ]),
          list("Crianças têm medo do dentista. Qual ideia tem o olhar delas?", [
            "Contar uma história durante a consulta",
            "Fechar a porta bem mais depressa",
            "Dar bronca em quem chorar",
          ]),
          list("O que olhar no dia do cliente?", [
            "Os momentos de irritação",
            "A marca do relógio",
            "O sobrenome",
          ]),
          cards("A equipe só discute e não testa nada. Qual pilar falta?", [
            "Experimentação",
            "Empatia",
            "Colaboração",
          ]),
          cards("Uma pessoa decide tudo sozinha. Qual pilar falta?", [
            "Colaboração",
            "Experimentação",
            "Nenhum",
          ]),
          cards("Fizeram o produto sem falar com ninguém. Qual pilar falta?", [
            "Empatia",
            "Colaboração",
            "Nenhum",
          ]),
          list("Como medir se a experiência melhorou?", [
            "Comparar antes e depois com o cliente",
            "Perguntar só para a própria equipe",
            "Contar quantas reuniões houve",
          ]),
        ],
      },
      {
        title: "Prototipar para aprender",
        summary: [
          "Protótipo: algo simples para a pessoa ver, tocar ou usar.",
          "Papel, massinha, encenação, telas ligadas.",
          "Quanto mais cedo, mais simples.",
        ],
        questions: [
          list("Para que serve o protótipo?", [
            "Aprender com a reação das pessoas",
            "Vender no mesmo dia ao cliente",
            "Ficar guardado no armário",
          ]),
          list("Como prototipar um serviço de recepção?", [
            "Encenando o atendimento",
            "Imprimindo o cartão do CNPJ",
            "Comprando a mesa da recepção",
          ]),
          list("Como prototipar um aplicativo sem programar?", [
            "Telas em papel ou no Figma",
            "Escrevendo o código todo",
            "Desenhando o servidor",
          ]),
          list("Protótipo feio atrapalha?", [
            "Não, se der para entender e testar",
            "Sim, ele precisa parecer um produto pronto",
            "Sim, ninguém olha",
          ]),
          list("Por que não caprichar demais no primeiro?", [
            "Dá pena de jogar fora e custa mais",
            "Porque o cliente prefere tudo malfeito",
            "Porque é proibido",
          ]),
          list('O cliente usou o protótipo "errado". O que anotar?', [
            "O que ele esperava que acontecesse",
            "Que ele não leu as regras do teste",
            "Nada, porque foi erro dele",
          ]),
          cards("Quantas versões é normal fazer?", [
            "Várias",
            "Uma só",
            "Nenhuma",
          ]),
          list("Durante o teste, a equipe explica tudo. Qual é o problema?", [
            "Não se vê a dúvida real",
            "O teste demora menos",
            "O cliente aprende demais",
          ]),
          list("Qual é a diferença entre protótipo e MVP?", [
            "O MVP já entrega valor a clientes reais",
            "O protótipo é sempre mais caro que o MVP",
            "O MVP é feito de papelão",
          ]),
          list("Embalagem nova: qual protótipo é simples?", [
            "Uma caixa de papel com o rótulo desenhado",
            "Dez mil caixas já impressas na gráfica",
            "Um texto longo explicando a caixa",
          ]),
        ],
      },
    ],
  },
  {
    title: "Unidade 15 · MVP",
    description: "Aulas 27 a 30",
    goal: "Escolher, montar e testar a versão mínima do negócio.",
    lessons: [
      {
        title: "O que é MVP",
        summary: [
          "MVP (Minimum Viable Product): produto mínimo viável.",
          "A versão mais simples que já entrega valor e traz aprendizado.",
          "Mínimo não é malfeito: precisa resolver algo de verdade.",
        ],
        questions: [
          list("O que significa MVP?", [
            "Produto Mínimo Viável",
            "Projeto Mais Valioso Possível",
            "Plano de Marketing e Vendas",
          ]),
          list("Qual é o objetivo principal do MVP?", [
            "Aprender com clientes reais",
            "Ter todas as funções",
            "Ganhar prêmio de beleza",
          ]),
          list('O que é "mínimo"?', [
            "Só o essencial para testar",
            "O mais malfeito possível",
            "O menor tamanho em centímetros",
          ]),
          list('O que é "viável"?', [
            "Funciona e entrega valor",
            "É barato e não serve",
            "É vendido em viagem",
          ]),
          list("Quem tornou o termo popular?", [
            "Eric Ries, em A Startup Enxuta",
            "Austin Kleon, em Roube como um artista",
            "Alex Osborn, no brainstorming",
          ]),
          list('Para testar "ir de um lugar a outro", qual é um bom MVP?', [
            "Um skate",
            "Uma roda solta",
            "Metade de um carro",
          ]),
          list('Por que "uma roda solta" não serve?', [
            "Sozinha não resolve nada",
            "É barata demais para vender",
            "É redonda e escorrega",
          ]),
          list("Aplicativo com 30 funções para o primeiro teste. O que é?", [
            "Demais para um MVP",
            "O MVP ideal",
            "Um protótipo de papel",
          ]),
          list("Mínimo sem qualidade causa o quê?", [
            "Resultado que não prova nada",
            "Mais vendas na semana",
            "Um cliente bem fiel",
          ]),
          list("Depois do MVP, o que se faz?", [
            "Mede, aprende e melhora",
            "Encerra o negócio",
            "Esquece os clientes",
          ]),
        ],
      },
      {
        title: "Concierge e Mágico de Oz",
        summary: [
          "Concierge: você faz tudo à mão, e o cliente sabe disso.",
          "Mágico de Oz: parece automático, mas há gente por trás.",
          "Os dois testam o valor antes de programar.",
        ],
        questions: [
          list("O que é o MVP concierge?", [
            "Serviço feito à mão, de forma aberta",
            "Robô que atende hóspedes do hotel",
            "Vídeo de propaganda do serviço",
          ]),
          list("O que é o MVP Mágico de Oz?", [
            "Parece automático, mas pessoas fazem",
            "Mostra um filme antigo ao cliente",
            "É só um cartaz",
          ]),
          list("Qual é a diferença entre os dois?", [
            "No concierge, o cliente sabe que há uma pessoa",
            "No Mágico de Oz, não há ninguém trabalhando",
            "No concierge, tudo é automático",
          ]),
          cards(
            "Você monta o cardápio da semana conversando com cada família. Qual tipo?",
            ["Concierge", "Mágico de Oz", "Fumaça"],
          ),
          cards(
            'O site "sugere" roupas, mas é a Bia que escolhe e envia. Qual tipo?',
            ["Mágico de Oz", "Concierge", "Fumaça"],
          ),
          list("Qual é a maior vantagem do concierge?", [
            "Aprender de perto com o cliente",
            "Atender mil pessoas por dia",
            "Não ter trabalho",
          ]),
          list("Qual é o limite dos dois?", [
            "Não dá para atender muita gente",
            "Não dá para aprender nada",
            "Precisam de fábrica",
          ]),
          list(
            "No começo, uma loja de sapatos on-line comprava em lojas comuns após o pedido. O que testava?",
            [
              "Se as pessoas comprariam sapato pela internet",
              "Se o sapato era feito de couro mesmo",
              "Se a loja da esquina ficava longe",
            ],
          ),
          list("No Mágico de Oz, o que ainda deve ser verdadeiro?", [
            "O que se promete entregar ao cliente",
            "Que existe um robô trabalhando ali",
            "Que ninguém precisa trabalhar",
          ]),
          list("Cliente pergunta se há uma pessoa por trás. O que responder?", [
            "A verdade",
            "Que é tudo robô",
            "Que é segredo de Estado",
          ]),
        ],
      },
      {
        title: "MVP de fumaça e outros",
        summary: [
          "Fumaça: mostra a oferta antes de existir e mede o interesse. Página, cartaz ou vídeo.",
          "O Dropbox usou um vídeo para medir o interesse.",
          "Seja honesto: diga que está em lista de espera e não cobre sem entregar.",
        ],
        questions: [
          list("O que é o MVP de fumaça?", [
            "Oferta mostrada antes para medir interesse",
            "Produto que solta fumaça quando alguém o liga",
            "Serviço feito à mão",
          ]),
          cards('Página com botão "Quero ser avisado". Qual tipo?', [
            "Fumaça",
            "Concierge",
            "Mágico de Oz",
          ]),
          cards("Qual empresa mediu o interesse com um vídeo?", [
            "Dropbox",
            "Banco Palmas",
            "Porto Digital",
          ]),
          list("O que medir em uma página de fumaça?", [
            "Quantos deixam o contato",
            "Quantos acham a página bonita",
            "Quantas cores ela tem",
          ]),
          cards("300 visitas e 24 cadastros. Qual é a taxa?", [
            "8%",
            "24%",
            "12%",
          ]),
          list("Cobrar por algo que não existe e não avisar é o quê?", [
            "Enganar o cliente",
            "Boa validação",
            "Concierge",
          ]),
          list(
            'O que dizer a quem clicou em "Comprar" e ainda não há produto?',
            [
              "Está em preparação, avisamos você",
              "Compra aprovada, é só aguardar",
              "Erro 500, tente outro dia",
            ],
          ),
          list("O que é a pré-venda?", [
            "Vender antes, com prazo e regra claros",
            "Vender escondido, sem contar nada ao cliente",
            "Dar o produto de graça",
          ]),
          list("Se a pré-venda não atingir a meta, o que fazer?", [
            "Devolver o dinheiro",
            "Ficar com o dinheiro",
            "Mudar de telefone",
          ]),
          list('Cartaz no pátio: "Lanche sem fila, inscreva-se". Qual tipo?', [
            "Fumaça",
            "Concierge",
            "Protótipo de papel",
          ]),
        ],
      },
      {
        title: "Construir o MVP do seu negócio",
        summary: [
          "1. Hipótese. 2. Tipo de MVP. 3. O mínimo para testar. 4. Prazo curto. 5. Medida.",
          "Corte tudo que não ajuda a responder à hipótese.",
          "Use ferramentas prontas: formulário, mensagem, planilha.",
        ],
        questions: [
          list("Qual é o ponto de partida do MVP?", [
            "A hipótese a testar",
            "O nome do aplicativo",
            "A foto da equipe",
          ]),
          list("Hipótese: querem lanche sem fila. Qual função é essencial?", [
            "Reservar antes",
            "Mudar a cor do fundo",
            "Jogar enquanto espera",
          ]),
          list("Qual função cortar do primeiro MVP?", [
            "Perfil com foto e medalhas",
            "Fazer o pedido",
            "Avisar que está pronto",
          ]),
          list("O que usar no lugar de um sistema próprio?", [
            "Formulário e mensagem",
            "Servidor em outro país",
            "Nada, é impossível",
          ]),
          cards("Qual prazo combina com um MVP escolar?", [
            "1 a 2 semanas",
            "2 anos",
            "1 hora",
          ]),
          cards("Quantos clientes no primeiro teste?", [
            "10 a 20",
            "1 milhão",
            "0",
          ]),
          list("Dúvida entre duas funções. Qual entra?", [
            "A que ajuda a responder à hipótese",
            "A que é mais divertida de programar",
            "A que o concorrente já tem pronta",
          ]),
          list("Hipótese: pais pagam por aviso de falta. Qual MVP é simples?", [
            "Mandar as mensagens à mão por uma semana",
            "Criar um satélite que mostra onde o filho está",
            "Fazer um site em cinco idiomas",
          ]),
          list(
            "O MVP ficou pronto, mas ninguém definiu o que medir. O que falta?",
            [
              "O critério de sucesso",
              "Mais cores na embalagem",
              "Outra equipe",
            ],
          ),
          list("Alimento para vender: qual cuidado não se corta?", [
            "Higiene e validade",
            "Embalagem de luxo",
            "Música ambiente",
          ]),
        ],
      },
      {
        title: "Concluir e medir o MVP",
        summary: [
          "Registre: quantos usaram, voltaram, pagaram e o que disseram.",
          "Compare com o critério e preencha o cartão de aprendizagem.",
          "Escolha uma melhoria por vez.",
        ],
        questions: [
          cards("De 20 clientes, 13 usaram de novo. Quanto é?", [
            "65%",
            "13%",
            "35%",
          ]),
          cards("De 25 clientes, 5 desistiram. Quanto é?", [
            "20%",
            "5%",
            "80%",
          ]),
          list(
            "Vendeu 18 unidades a R$ 5, com custo total de R$ 60. Qual é o resultado?",
            ["Lucro de R$ 30", "Prejuízo de R$ 30", "Lucro de R$ 90"],
          ),
          list("Todos elogiaram e ninguém voltou. O que isso sugere?", [
            "O valor não foi tão forte",
            "O produto está perfeito",
            "Faltou um elogio",
          ]),
          list(
            "Mudou preço, horário e receita no mesmo dia. Qual é o problema?",
            [
              "Não se sabe o que fez efeito",
              "Vai dar muito trabalho para anotar",
              "O cliente percebe",
            ],
          ),
          list("Qual melhoria vem primeiro?", [
            "A que mais clientes pediram e resolve a dor",
            "A que a equipe acha mais legal de fazer",
            "A que ninguém pediu, para surpreender",
          ]),
          list("Qual registro ajuda no pitch?", [
            "Fotos, números e uma fala de cliente",
            "Só o rascunho do primeiro logotipo",
            "Só a lista de presença do grupo",
          ]),
          list("Vai usar a fala de um cliente. O que fazer antes?", [
            "Pedir autorização",
            "Mudar a fala para ficar melhor",
            "Pôr o telefone dele",
          ]),
          list("O MVP falhou por um problema da entrega. O que rever no BMC?", [
            "Canais e atividades",
            "Segmento, sem pensar",
            "O nome",
          ]),
          list("Resultado do MVP: onde anotar a decisão?", [
            "No cartão de aprendizagem",
            "No verso da última prova",
            "Em lugar nenhum",
          ]),
        ],
      },
    ],
  },
  {
    title: "Unidade 16 · Apresentação de impacto e pitch",
    description: "Aulas 31 a 33",
    goal: "Contar o negócio de um jeito claro, curto e que convence.",
    lessons: [
      {
        title: "Apresentação de impacto",
        summary: [
          "Impacto: a pessoa entende, sente e lembra.",
          "História + dado + pedido.",
          "Pense em quem ouve: o que interessa a ele?",
        ],
        questions: [
          list("O que é uma apresentação de impacto?", [
            "A que faz entender, sentir e lembrar",
            "A que usa mais efeitos, cores e sons",
            "A mais longa de todas",
          ]),
          list("Qual combinação costuma funcionar?", [
            "História, dado e pedido",
            "Piada, piada e piada",
            "Número, número e número",
          ]),
          list("O que pensar antes de montar?", [
            "Quem vai ouvir e o que interessa a ele",
            "Qual é a fonte de letra que está na moda",
            "Quantos slides o programa permite criar",
          ]),
          list("Por que contar uma história?", [
            "As pessoas lembram mais",
            "Gasta mais tempo",
            "Esconde a falta de dados",
          ]),
          list("Qual começo prende mais?", [
            "Ontem a Carla perdeu três clientes",
            "Bom dia, meu nome é Ana e hoje...",
            "Nosso trabalho é sobre agenda",
          ]),
          list("Para um investidor, o que mais interessa?", [
            "Mercado, tração e equipe",
            "A cor do uniforme",
            "O lanche servido",
          ]),
          list("Para um cliente, o que mais interessa?", [
            "O que ele ganha",
            "O CNPJ da empresa",
            "O nome do banco",
          ]),
          list("Que dado ajuda a convencer?", [
            "28 de 40 perdem mais de 10 minutos",
            "Muita gente perde bastante tempo",
            "A fila é realmente muito grande",
          ]),
          list("Exagerar um número para impressionar é o quê?", [
            "Desonesto e perigoso",
            "Técnica de impacto",
            "Boa história",
          ]),
          list("O que a plateia deve lembrar no dia seguinte?", [
            "Uma ideia principal",
            "Todos os slides",
            "O nome do arquivo",
          ]),
        ],
      },
      {
        title: "O que é pitch",
        summary: [
          "Pitch: apresentação curta para despertar interesse.",
          "Elevador: 30 segundos a 1 minuto. Curto: 3 a 5 minutos.",
          "O objetivo é conseguir a próxima conversa, não contar tudo.",
        ],
        questions: [
          list("O que é um pitch?", [
            "Apresentação curta para gerar interesse",
            "Relatório completo do negócio, com 40 páginas",
            "Contrato de venda",
          ]),
          list("O que é o pitch de elevador?", [
            "Fala de até 1 minuto",
            "Discurso de 1 hora",
            "Aviso de manutenção",
          ]),
          list("Qual é o objetivo do pitch?", [
            "Conseguir a próxima conversa",
            "Contar todos os detalhes",
            "Encerrar o assunto",
          ]),
          list("Por que o pitch é importante?", [
            "O tempo de quem ouve é curto",
            "A lei exige de toda empresa",
            "O slide é caro",
          ]),
          list("Qual frase resume bem o negócio?", [
            "Lembramos as clientes do salão para ninguém faltar",
            "Somos uma plataforma disruptiva de sinergia e inovação",
            "Temos um aplicativo com vários recursos",
          ]),
          list("Em 1 minuto, o que não pode faltar?", [
            "Problema, solução e pedido",
            "História da empresa desde o início",
            "Todos os custos",
          ]),
          list("Passou do tempo e foi interrompido. O que faltou?", [
            "Ensaiar com relógio",
            "Falar mais alto",
            "Mais slides",
          ]),
          list("O mesmo pitch serve para todo público?", [
            "Não, adapte ao interesse de cada um",
            "Sim, repetido palavra por palavra",
            "Sim, desde que seja engraçado",
          ]),
          list('Quem ouviu perguntou "como faço para testar?". O que é isso?', [
            "Sinal de interesse",
            "Sinal de confusão",
            "Uma ofensa",
          ]),
          list("O que evitar no pitch?", [
            "Siglas que ninguém conhece",
            "Exemplo real",
            "Olhar para as pessoas",
          ]),
        ],
      },
      {
        title: "Os 5 passos do pitch",
        summary: [
          "1. Problema. 2. Solução. 3. Mercado e diferencial. 4. Modelo e resultados. 5. Equipe e pedido.",
          "Há outras divisões, mas a lógica é a mesma.",
          "Cada passo responde a uma dúvida de quem ouve.",
        ],
        questions: [
          cards("Qual é o primeiro passo?", ["Problema", "Pedido", "Equipe"]),
          cards("Qual é o último passo?", [
            "Equipe e pedido",
            "Problema",
            "Solução",
          ]),
          list('"E quem mais faz isso?" Qual passo responde?', [
            "Mercado e diferencial",
            "Problema e público",
            "Pedido e contato",
          ]),
          list('"Como ganham dinheiro?" Qual passo responde?', [
            "Modelo e resultados",
            "Problema e história",
            "Equipe e pedido",
          ]),
          cards('"O que vocês querem de mim?" Qual passo responde?', [
            "Pedido",
            "Solução",
            "Mercado",
          ]),
          cards('"Isso dói em quem?" Qual passo responde?', [
            "Problema",
            "Modelo",
            "Equipe",
          ]),
          cards(
            "Qual passo é este?\nMandamos lembrete um dia\nantes e as faltas caem.",
            ["Solução", "Problema", "Pedido"],
          ),
          cards(
            "Qual passo é este?\nBuscamos 5 salões para\ntestar por um mês.",
            ["Pedido", "Problema", "Mercado"],
          ),
          cards(
            "Qual passo é este?\nEm duas semanas, 13 de 20\nclientes usaram de novo.",
            ["Resultados", "Equipe", "Problema"],
          ),
          list("Por que falar da equipe?", [
            "Mostra por que vocês conseguem",
            "Ajuda a gastar o tempo que sobrou",
            "Permite citar as notas da turma",
          ]),
        ],
      },
      {
        title: "Montar o material",
        summary: [
          "Um assunto por slide, pouco texto, letra grande, imagem que ajuda.",
          "Regra prática: quem está no fundo consegue ler?",
          "Padrão de cores e fontes. Fonte das imagens e dos dados.",
        ],
        questions: [
          cards("Quanto texto por slide?", [
            "Poucas palavras",
            "A fala inteira",
            "200 palavras",
          ]),
          cards("Quantas ideias por slide?", ["1", "5", "10"]),
          list("Como testar o tamanho da letra?", [
            "Ver se dá para ler do fundo da sala",
            "Ver se ainda cabe mais texto nele",
            "Medir cada letra com uma régua",
          ]),
          list("Um gráfico com 14 cores e 30 números. O que fazer?", [
            "Destacar só o que importa",
            "Diminuir a letra de tudo",
            "Transformar em 3D",
          ]),
          list("Qual imagem escolher?", [
            "A que ajuda a entender",
            "A que é mais engraçada",
            "A que tem mais cores",
          ]),
          cards("Texto amarelo em fundo branco. O que há?", [
            "Pouco contraste",
            "Bom destaque",
            "Fonte errada",
          ]),
          cards("De onde veio aquele dado? O que pôr no slide?", [
            "A fonte",
            '"Eu acho"',
            "Nada",
          ]),
          cards("Quantos slides para 5 minutos?", [
            "De 5 a 8",
            "60",
            "Nenhum pode",
          ]),
          list("Animação em cada palavra causa o quê?", [
            "Distrai de quem fala",
            "Explica melhor",
            "Economiza tempo",
          ]),
          list("O computador do local não abriu a fonte. O que evita isso?", [
            "Levar também em PDF",
            "Falar mais alto",
            "Comprar outro",
          ]),
        ],
      },
      {
        title: "Pedido e história",
        summary: [
          "Pedido claro: o quê, quanto e para quê.",
          "História: personagem, dificuldade, virada e resultado.",
          "Termine com uma frase que fica.",
        ],
        questions: [
          list("Qual pedido está claro?", [
            "Precisamos de R$ 200 para 400 embalagens",
            "Qualquer ajuda de vocês é bem-vinda",
            "Invistam na gente, vale a pena",
          ]),
          list("O que falta?\nPedimos R$ 200.", [
            "Para que será usado",
            "O valor pedido",
            "Um elogio à banca",
          ]),
          list("Quais são as partes da história?", [
            "Personagem, dificuldade, virada, resultado",
            "Título, tabela, gráfico e anexo final",
            "Nome, idade, cidade e telefone dela",
          ]),
          list("Quem é o herói da história?", [
            "O cliente",
            "O dono da empresa",
            "O aplicativo",
          ]),
          list("Em que momento entra a sua solução?", [
            "Na virada",
            "Antes do personagem",
            "Nunca",
          ]),
          list("Qual final fica na memória?", [
            "Com a Carla, nenhuma cadeira fica vazia",
            "É isso, acabou, obrigado a todos",
            "Este foi o último slide, pessoal",
          ]),
          list("Pode inventar que a Carla é uma cliente real?", [
            "Não, diga que é uma persona",
            "Sim, ninguém vai conferir",
            "Sim, se a história for bonita",
          ]),
          list("O pedido deve combinar com quem?", [
            "Com quem está ouvindo",
            "Com o concorrente",
            "Com ninguém",
          ]),
          list("A uma professora de Biologia, qual pedido combina?", [
            "Orientar sobre higiene dos alimentos",
            "Investir cem mil reais no negócio",
            "Trocar o servidor do site",
          ]),
          cards("Quantos pedidos fazer?", ["1 principal", "8", "Nenhum"]),
        ],
      },
    ],
  },
  {
    title: "Unidade 17 · Treinar o pitch",
    description: "Aulas 34 e 35",
    goal: "Ensaiar voz, tempo e respostas, e usar o retorno para melhorar.",
    lessons: [
      {
        title: "Voz, corpo e tempo",
        summary: [
          "Fale devagar, com pausas, e olhe para as pessoas.",
          "Nervosismo é normal: respire, saiba bem o começo e o fim.",
          "Ensaie em pé, com relógio.",
        ],
        questions: [
          list("O que ajuda a controlar o nervosismo?", [
            "Respirar e saber bem o começo",
            "Tomar muito café antes de subir",
            "Não ensaiar",
          ]),
          list("Para onde olhar?", [
            "Para as pessoas",
            "Para o chão",
            "Para o slide, o tempo todo",
          ]),
          list("Falou 5 minutos em 2. O que ocorreu?", [
            "Acelerou demais",
            "Foi muito claro",
            "Fez pausas longas",
          ]),
          list("Para que serve a pausa?", [
            "Dar tempo de entender",
            "Mostrar que esqueceu",
            "Gastar o tempo",
          ]),
          list("Decorar palavra por palavra tem qual risco?", [
            "Travar se esquecer uma",
            "Falar com naturalidade",
            "Responder melhor",
          ]),
          list("O que vale a pena decorar?", [
            "O começo, o fim e os números",
            "Cada vírgula do texto todo",
            "Nada, melhor improvisar",
          ]),
          list("Como ensaiar melhor?", [
            "Em pé, em voz alta e com relógio",
            "Lendo o texto em silêncio, deitado na cama",
            "Pensando no ônibus",
          ]),
          list("Mãos no bolso e costas para a turma. O que melhorar?", [
            "Postura e contato",
            "O logotipo do slide",
            "O preço do produto",
          ]),
          list("Tempo: 5 minutos. No ensaio deu 7. O que fazer?", [
            "Cortar o que é menos importante",
            "Falar bem mais depressa",
            "Pedir dois minutos a mais",
          ]),
          list("A voz não chega ao fundo. O que fazer?", [
            "Projetar a voz ou usar microfone",
            "Diminuir a letra que está no slide",
            "Falar mais rápido",
          ]),
        ],
      },
      {
        title: "Dar e receber retorno",
        summary: [
          "Bom retorno: específico, gentil e útil. Diga o que manter e o que mudar.",
          "Quem recebe ouve, anota e agradece. Depois decide.",
          "Grave o ensaio para se ver.",
        ],
        questions: [
          list("Qual retorno é mais útil?", [
            "O problema ficou claro, mas faltou o preço",
            "Foi muito bom, gostei bastante mesmo",
            "Não gostei muito, achei meio ruim",
          ]),
          list("O que dizer além do que mudar?", [
            "O que deve ser mantido",
            "O que o outro grupo fez",
            "A nota",
          ]),
          list("Recebeu retorno. Qual é a primeira atitude?", [
            "Ouvir até o fim",
            "Explicar por que está certo",
            "Reclamar",
          ]),
          list("Cinco pessoas não entenderam a solução. O que fazer?", [
            "Refazer essa parte",
            "Explicar de novo a cada uma",
            "Ignorar as cinco",
          ]),
          list("Uma pessoa não gostou da cor. O que fazer?", [
            "Anotar e ver se outros dizem o mesmo",
            "Refazer todos os slides na hora",
            "Discutir até ela concordar",
          ]),
          list("Para que gravar o ensaio?", [
            "Ver o que não percebemos ao falar",
            "Publicar na internet sem avisar",
            "Ocupar a memória do celular",
          ]),
          list("Vai gravar os colegas. O que combinar?", [
            "Autorização e uso só no treino",
            "Nada, é da escola",
            "O vídeo vai para a internet",
          ]),
          list("\"Vocês falam 'né' 40 vezes.\" O que é isso?", [
            "Retorno específico",
            "Uma ofensa pessoal",
            "Um elogio ao grupo",
          ]),
          cards("Quantas mudanças tentar por ensaio?", [
            "Uma ou duas",
            "Todas as 20",
            "Nenhuma",
          ]),
          list("O que comparar no segundo ensaio?", [
            "Se o ponto apontado melhorou",
            "Quem falou mais alto",
            "Quem falou mais alto que os outros",
          ]),
        ],
      },
      {
        title: "Perguntas difíceis",
        summary: [
          "Liste as 10 perguntas prováveis e treine respostas de 30 segundos.",
          "Não sabe? Diga que vai verificar. Não invente.",
          "Responda ao que foi perguntado.",
        ],
        questions: [
          list("Como se preparar para as perguntas?", [
            "Listar as prováveis e treinar",
            "Torcer para não haver nenhuma",
            "Sair logo depois da fala",
          ]),
          list('"E se uma empresa grande copiar?" Qual resposta é melhor?', [
            "Nossa força é conhecer os salões do bairro",
            "Isso nunca vai acontecer com a gente",
            "Aí a gente desiste e faz outra coisa",
          ]),
          list('"Quanto custa cada unidade?" Você sabe. Como responder?', [
            "R$ 3,50, com ingredientes e embalagem",
            "É bem baratinho, pode confiar na gente",
            "Depende de muita coisa, é difícil dizer",
          ]),
          list('"Quantos clientes testaram?" Foram 20. Como responder?', [
            "Foram 20, em duas semanas",
            "Uns 200, mais ou menos",
            "Vários",
          ]),
          list("Você não sabe a resposta. O que dizer?", [
            "Vou verificar e retorno para você",
            "Qualquer número, falado com muita firmeza",
            "Essa pergunta é ruim",
          ]),
          list("A pergunta foi confusa. O que fazer?", [
            "Pedir que repita ou confirmar o que entendeu",
            "Responder outra coisa que você já ensaiou",
            "Ficar em silêncio até a pessoa desistir",
          ]),
          list("Quem da equipe responde?", [
            "Quem cuida daquele assunto",
            "Sempre o mesmo",
            "Todos ao mesmo tempo",
          ]),
          list("A pessoa discorda de você. O que fazer?", [
            "Ouvir e responder com dados",
            "Falar mais alto que ela",
            "Encerrar a apresentação",
          ]),
          list(
            "Resposta de 4 minutos para uma pergunta simples. Qual é o problema?",
            [
              "Cansa e toma o tempo de outras",
              "Mostra domínio do assunto",
              "Não há nenhum problema",
            ],
          ),
          list("Anotar as perguntas recebidas serve para quê?", [
            "Melhorar o pitch e o negócio",
            "Reclamar delas mais tarde",
            "Decorar o nome de quem fez",
          ]),
        ],
      },
    ],
  },
  {
    title: "Unidade 18 · Demo Day",
    description: "Aulas 36 a 40",
    goal: "Organizar, apresentar e aproveitar o dia de mostrar o negócio.",
    lessons: [
      {
        title: "O que é o Demo Day",
        summary: [
          "Dia de demonstração: equipes apresentam seus negócios a convidados e a uma banca.",
          "Comum em programas de startups, com investidores e parceiros.",
          "Na escola: trocar ideias, receber retorno e celebrar.",
        ],
        questions: [
          list("O que é o Demo Day?", [
            "Dia de apresentar os negócios a convidados",
            "Dia de fazer a prova final escrita da disciplina",
            "Dia de demitir pessoas",
          ]),
          list("Quem costuma assistir em programas de startups?", [
            "Investidores e parceiros",
            "Só a família",
            "Só os concorrentes",
          ]),
          list("Qual é o objetivo na escola?", [
            "Compartilhar e receber retorno",
            "Mostrar quem errou mais vezes",
            "Vender ingressos para a festa",
          ]),
          list("O que se demonstra?", [
            "O problema, a solução e o que foi testado",
            "Só o logotipo e o nome da equipe",
            "Só a nota tirada no semestre",
          ]),
          list("Só vale a pena se ganhar prêmio?", [
            "Não, contatos e retorno valem muito",
            "Sim, sem prêmio tudo foi perda de tempo",
            "Sim, o prêmio é tudo",
          ]),
          list("Quem convidar além dos professores?", [
            "Comerciantes e quem ajudou nos testes",
            "Só pessoas que ninguém conhece",
            "Ninguém, é evento fechado",
          ]),
          list("Por que convidar quem participou do MVP?", [
            "Mostra o resultado e agradece",
            "Para cobrar o que ele deve",
            "Para encher as cadeiras",
          ]),
          cards('"Demo" vem de qual palavra?', [
            "Demonstração",
            "Demolição",
            "Demora",
          ]),
          list("O que levar para mostrar na mesa?", [
            "O MVP ou protótipo",
            "O caderno de outra matéria",
            "Nada",
          ]),
          list("O que fazer com os contatos feitos?", [
            "Retomar em poucos dias",
            "Esquecer",
            "Publicar os telefones",
          ]),
        ],
      },
      {
        title: "A banca avaliadora",
        summary: [
          "Banca: de 3 a 5 pessoas com olhares diferentes.",
          "Critérios conhecidos antes: problema, solução, validação, modelo e apresentação.",
          "A mesma régua para todas as equipes.",
        ],
        questions: [
          list("Quem é a banca?", [
            "Pessoas que avaliam os projetos",
            "Mesa de lanches",
            "Lugar onde se senta a plateia",
          ]),
          list("Qual banca é mais equilibrada?", [
            "Professor, empreendedor e alguém de fora",
            "Três amigos da mesma equipe",
            "Só os parentes do líder",
          ]),
          cards("Quando divulgar os critérios?", [
            "Antes do evento",
            "Depois da nota",
            "Nunca",
          ]),
          list("Um jurado é pai de um aluno da equipe. O que fazer?", [
            "Não avaliar aquela equipe",
            "Dar nota dobrada para a equipe",
            "Fingir que não é parente",
          ]),
          list("Qual critério é justo?", [
            "Testou com clientes e aprendeu",
            "A equipe é a mais simpática",
            "A roupa de todos combina",
          ]),
          cards("Notas: 8, 9 e 7. Qual é a média?", ["8", "24", "9"]),
          cards("Validação vale peso 2 e a nota foi 9. Quantos pontos dá?", [
            "18",
            "11",
            "9",
          ]),
          cards(
            "Equipe A: 8 no problema e 6 na solução. Equipe B: 7 e 9. Quem soma mais?",
            ["B", "A", "Empate"],
          ),
          list("O que entregar à banca antes?", [
            "Critérios e uma ficha de avaliação",
            "As notas que a equipe quer receber",
            "Um presente de cada equipe",
          ]),
          list("A nota foi menor que o esperado. O que fazer?", [
            "Pedir o retorno e aprender",
            "Acusar a banca de injusta",
            "Rasgar a ficha na frente deles",
          ]),
        ],
      },
      {
        title: "Organizar o evento",
        summary: [
          "Defina: data, horário, local, ordem e tempo de cada um.",
          "Conta: equipes x (pitch + perguntas + troca).",
          "Lista de checagem: projetor, som, água, cronômetro e plano B.",
        ],
        questions: [
          cards(
            "8 equipes, com 5 minutos de pitch e 3 de perguntas. Quanto tempo?",
            ["64 minutos", "40 minutos", "16 minutos"],
          ),
          cards(
            "6 equipes, com 5 de pitch, 4 de perguntas e 1 de troca. Quanto tempo?",
            ["60 minutos", "30 minutos", "54 minutos"],
          ),
          cards("Começa às 9h e dura 64 minutos. A que horas termina?", [
            "10h04",
            "9h64",
            "10h40",
          ]),
          list("Como definir a ordem de forma justa?", [
            "Sorteio",
            "Os preferidos primeiro",
            "Quem gritar antes",
          ]),
          list("O que testar na véspera?", [
            "Projetor, som e arquivos",
            "A cor e a posição das cadeiras",
            "O humor da banca",
          ]),
          list("O que é plano B?", [
            "O que fazer se algo falhar",
            "O projeto que ficou em segundo",
            "A letra que vem depois do A",
          ]),
          list("A internet caiu. Qual plano B funciona?", [
            "Arquivos salvos no computador",
            "Esperar até o dia seguinte",
            "Ler o roteador",
          ]),
          list("Quem controla o tempo?", [
            "Uma pessoa com cronômetro e placas",
            "Cada equipe, do jeito que quiser",
            "Ninguém, o tempo é livre",
          ]),
          list("Todas as equipes devem ter o mesmo tempo?", [
            "Sim, é o justo",
            "Não, a melhor tem mais",
            "Não, por ordem de idade",
          ]),
          list("O que mandar no convite?", [
            "Dia, hora, local e o que vai acontecer",
            'Só a palavra "venha" e um desenho',
            "A lista de custos do evento",
          ]),
        ],
      },
      {
        title: "No dia",
        summary: [
          "Chegue cedo, teste tudo e combine quem fala o quê.",
          "Respeite o tempo e assista às outras equipes.",
          "Se algo falhar, siga com calma: o público quer que dê certo.",
        ],
        questions: [
          list("O que fazer ao chegar?", [
            "Testar o arquivo e o som",
            "Mudar o projeto inteiro",
            "Esperar ser chamado, sem conferir",
          ]),
          list("O slide não abriu. O que fazer?", [
            "Continuar falando e mostrar o MVP",
            "Sair da sala sem explicar",
            "Culpar o técnico em voz alta",
          ]),
          list("Esqueceu uma frase. O que fazer?", [
            "Seguir para a próxima ideia",
            "Pedir desculpas dez vezes",
            "Recomeçar do zero",
          ]),
          list('A placa mostra "1 minuto". O que fazer?', [
            "Ir para o pedido final",
            "Abrir um assunto novo",
            "Ignorar",
          ]),
          list("Enquanto outra equipe apresenta, o que fazer?", [
            "Assistir e respeitar",
            "Ensaiar em voz alta",
            "Mexer no projetor",
          ]),
          list("Alguém demonstrou interesse. O que anotar?", [
            "Nome, contato e o que combinaram",
            "Só a cor da camisa da pessoa",
            "Nada, dá para lembrar depois",
          ]),
          list("Um convidado criticou a ideia. O que dizer?", [
            "Obrigado, pode explicar melhor?",
            "Você não entendeu nada mesmo",
            "Então faça você melhor",
          ]),
          list("Como dividir a fala?", [
            "Cada um com uma parte ensaiada",
            "Fala quem lembrar na hora",
            "Todos falam juntos",
          ]),
          list("O colega errou um número no palco. O que fazer?", [
            "Corrigir com calma e respeito",
            "Rir bem alto na frente de todos",
            "Parar a apresentação",
          ]),
          list("O que fazer ao terminar?", [
            "Agradecer e ouvir as perguntas",
            "Sair correndo do palco",
            "Continuar falando mais um pouco",
          ]),
        ],
      },
      {
        title: "Depois do Demo Day e revisão",
        summary: [
          "Faça a retrospectiva: o que foi bem, o que melhorar, o que vamos fazer.",
          "Próximos passos: continuar, buscar um programa ou guardar no portfólio.",
          "No Ceará, veja os editais do Corredores Digitais.",
        ],
        questions: [
          list("O que é a retrospectiva?", [
            "Conversa sobre o que foi bem e o que melhorar",
            "Vídeo antigo com as fotos da turma do ano passado",
            "Lista de culpados",
          ]),
          list("Quais perguntas a retrospectiva responde?", [
            "O que manter, o que mudar e o que fazer",
            "Quem errou, quem faltou e quem riu na hora",
            "Quanto, onde e quando comer",
          ]),
          list("Quer continuar o negócio. O que procurar no Ceará?", [
            "Editais como os do Corredores Digitais",
            "Um sorteio de prêmios na internet",
            "Um curso que promete fortuna rápida",
          ]),
          list("Não vai continuar. O que ainda vale guardar?", [
            "O projeto no portfólio",
            "Nada, foi só um trabalho",
            "Só o cartaz",
          ]),
          list("Qual ferramenta mostra os 9 blocos do negócio?", [
            "Business Model Canvas",
            "Cartão de aprendizagem",
            "Mapa de empatia",
          ]),
          list("Qual ferramenta liga dores a analgésicos?", [
            "Canvas da proposta de valor",
            "Análise SWOT do negócio",
            "Pitch de elevador",
          ]),
          list("Qual ferramenta define o critério antes do teste?", [
            "Cartão de teste",
            "Cartão de aprendizagem",
            "BMC",
          ]),
          cards("Qual MVP parece automático, mas tem gente por trás?", [
            "Mágico de Oz",
            "Concierge",
            "Fumaça",
          ]),
          cards(
            "Fixo de R$ 240 e sobra de R$ 4 por unidade. Quantas para empatar?",
            ["60", "240", "96"],
          ),
          list("O que mais define um bom empreendedor neste módulo?", [
            "Testar, aprender e ajustar",
            "Nunca mudar de ideia",
            "Falar difícil",
          ]),
        ],
      },
    ],
  },
];
