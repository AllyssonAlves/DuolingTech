import { cards, list, type Unit } from "./shared";

export const course = {
  title: "Gestão de Startups: Módulo 3",
  imageSrc: "/startups3/curso.svg",
};

// Follows the 40 classes of the subject plan
export const units: Unit[] = [
  {
    title: "Unidade 1 · Da ideia ao negócio",
    description: "Aulas 1 e 2",
    goal: "Ver o caminho do último módulo, montar a equipe e escolher o projeto.",
    lessons: [
      {
        title: "O que muda no Módulo 3",
        summary: [
          "Módulo 1: problema. Módulo 2: modelo e teste. Módulo 3: produto, marca, marketing e finanças.",
          "O final é o Demo Day de negócios: menos ideia, mais resultado.",
          "Caso da trilha: a RecreioJá, startup fictícia em que o aluno reserva o lanche e evita a fila.",
        ],
        questions: [
          list("Qual é o foco do Módulo 3?", [
            "Produto, marca, marketing e finanças",
            "Escolher um problema pela primeira vez",
            "Só decorar os 9 blocos do Canvas",
          ]),
          list("O que diferencia o Demo Day deste ano?", [
            "Mostra resultados do negócio, não só a ideia",
            "Mostra apenas o desenho do logotipo novo",
            "Não tem perguntas nem convidados",
          ]),
          list("O que a RecreioJá resolve?", [
            "A fila na hora do lanche",
            "A falta de professores",
            "O preço da internet",
          ]),
          list("A RecreioJá existe de verdade?", [
            "Não, é um exemplo da trilha",
            "Sim, tem loja em todo o Ceará",
            "Sim, é um programa do governo",
          ]),
          list("Qual pergunta é típica deste módulo?", [
            "Como vamos vender e ganhar dinheiro?",
            "Qual problema existe no mundo?",
            "O que é ter criatividade?",
          ]),
          list(
            "Uma equipe quer começar o semestre pelo logotipo. O que falta antes?",
            [
              "Confirmar cliente e proposta de valor",
              "Comprar o domínio e imprimir camisas",
              "Contratar uma agência",
            ],
          ),
          list("O que vem antes do marketing?", [
            "Ter algo que resolve um problema",
            "Ter um milhão de seguidores",
            "Ter um escritório próprio",
          ]),
          list("Qual documento do Módulo 2 ajuda mais agora?", [
            "O Business Model Canvas revisado",
            "A lista de chamada da turma",
            "O convite do Demo Day antigo",
          ]),
          cards("Produto ótimo sem ninguém saber dele. O que falta?", [
            "Marketing",
            "Mais funções",
            "Outra equipe",
          ]),
          cards("Muita venda e nenhum lucro. Qual parte rever?", [
            "As finanças",
            "O nome da marca",
            "A cor do botão",
          ]),
        ],
      },
      {
        title: "Equipes de um negócio",
        summary: [
          "Áreas: produto, marketing, marca e design, finanças e atendimento.",
          "Cada área tem um dono e uma meta simples.",
          "Reunião curta toda semana: o que fiz, o que vou fazer, o que me trava.",
        ],
        questions: [
          cards("Quem cuida de preço e fluxo de caixa?", [
            "Finanças",
            "Atendimento",
            "Design",
          ]),
          cards("Quem cuida de divulgar e atrair clientes?", [
            "Marketing",
            "Finanças",
            "Produto",
          ]),
          cards("Quem cuida do que o cliente usa?", [
            "Produto",
            "Marketing",
            "Finanças",
          ]),
          list("O que é ser dono de uma área?", [
            "Responder pelo resultado dela",
            "Ser o único que pode falar dela",
            "Ficar com o lucro dela",
          ]),
          list("Qual meta está clara?", [
            "Conseguir 30 reservas até dia 15",
            "Conseguir muito mais reservas logo",
            "Fazer o nosso melhor sempre",
          ]),
          list("Na reunião rápida, o que não pode faltar?", [
            "O que está travando o trabalho",
            "A história completa do projeto",
            "Quem chegou atrasado",
          ]),
          list("A equipe tem 4 pessoas e 5 áreas. O que fazer?", [
            "Uma pessoa cuida de duas",
            "Deixar uma área sem ninguém",
            "Desistir do projeto",
          ]),
          list("Alguém sabe editar vídeo. Onde ajuda mais?", [
            "No marketing da marca",
            "No cálculo dos custos",
            "No controle do estoque",
          ]),
          list("Decisão importante, e a equipe empatou. O que ajuda?", [
            "Ver o que os dados dos clientes dizem",
            "Fazer o que o mais velho quer",
            "Escolher na moeda",
          ]),
          list("Onde registrar o que foi decidido?", [
            "Em um documento que todos abrem",
            "Na memória de quem coordena",
            "Em um papel solto",
          ]),
        ],
      },
      {
        title: "Escolher o projeto do ano",
        summary: [
          "Pode continuar o do Módulo 2 ou começar outro.",
          "Critérios: dor comprovada, cliente ao alcance, dá para fazer em 40 aulas, pode gerar receita.",
          "Continuar com aprendizado vale mais que recomeçar do zero por enjoo.",
        ],
        questions: [
          list("Quando vale continuar o projeto do ano passado?", [
            "Quando os testes mostraram interesse",
            "Quando ninguém quer pensar em outro",
            "Quando o cartaz já está pronto",
          ]),
          list("Quando vale trocar?", [
            "Quando os testes mostraram que não há dor",
            "Quando a equipe enjoou do nome do projeto",
            "Quando outra equipe trocou",
          ]),
          list("Qual critério é novo em relação ao Módulo 1?", [
            "Pode gerar receita?",
            "Há pessoas envolvidas?",
            "Existe um problema real aqui?",
          ]),
          list("Projeto exige fabricar um carro. Qual critério falha?", [
            "Dá para fazer no tempo",
            "Tem um nome bonito",
            "Usa a criatividade",
          ]),
          cards(
            "Notas de dor, alcance, prazo e receita: 5, 4, 3 e 4. Qual é a soma?",
            ["16", "12", "20"],
          ),
          cards("Projeto X somou 16 e Y somou 13. Qual escolher?", [
            "X",
            "Y",
            "Nenhum",
          ]),
          list(
            "A RecreioJá testou com 20 alunos, e 13 voltaram. O que isso indica?",
            ["Vale continuar", "Vale trocar de tema", "Não diz nada"],
          ),
          list("O que levar do projeto antigo?", [
            "Entrevistas, testes e aprendizados",
            "Só o nome, o slogan e o cartaz antigo",
            "Só a nota da banca",
          ]),
          list("Um membro novo entrou. O que mostrar primeiro?", [
            "O problema, o cliente e o que já testamos",
            "Todas as mensagens antigas do grupo da equipe",
            "O histórico de notas",
          ]),
          list("Projeto depende de venda proibida na escola. O que fazer?", [
            "Escolher outro caminho ou outro tema",
            "Vender escondido no intervalo",
            "Esperar a regra ser esquecida",
          ]),
        ],
      },
    ],
  },
  {
    title: "Unidade 2 · Cliente: dores e empatia",
    description: "Aulas 3 e 4",
    goal: "Rever quem é o cliente e entrar no dia a dia dele.",
    lessons: [
      {
        title: "Cliente e dor, agora com dados",
        summary: [
          "Cliente é quem paga. Usuário é quem usa. Os dois importam.",
          "Dor com prova: quantos têm, com que frequência e quanto já gastam.",
          "Junte o que você sabe dos testes do ano passado.",
        ],
        questions: [
          list("Na RecreioJá, quem é o usuário?", [
            "O aluno que reserva o lanche",
            "A empresa que faz o pão",
            "O diretor da escola",
          ]),
          list("Se a cantina paga uma mensalidade, quem é o cliente?", [
            "A cantina",
            "O aluno",
            "O fornecedor de pão",
          ]),
          list("O aluno ganha tempo. O que a cantina ganha?", [
            "Vende mais e perde menos lanche",
            "Fica com menos clientes",
            "Trabalha sem receber",
          ]),
          list("Qual frase tem prova da dor?", [
            "28 de 40 alunos perdem 10 minutos na fila",
            "A fila da cantina é terrível para todos",
            "Todo mundo sabe que a fila é grande",
          ]),
          cards("28 de 40 alunos. Quanto é em porcentagem?", [
            "70%",
            "28%",
            "40%",
          ]),
          cards(
            "Recreio de 20 minutos e fila de 10. Que parte do recreio se perde?",
            ["Metade", "Um quarto", "Quase nada"],
          ),
          list("O que descobre a frequência da dor?", [
            "Quantas vezes por semana isso ocorre?",
            "Você acha que isso é ruim para os alunos?",
            "Qual é a sua série?",
          ]),
          list("O que descobre se a dor vale dinheiro?", [
            "O que você já fez ou pagou para evitar?",
            "Você gosta da cor que usamos no aplicativo?",
            "Você conhece a nossa equipe?",
          ]),
          list(
            "Alguns alunos compram lanche antes, na rua. O que isso mostra?",
            [
              "Já buscam uma saída para a fila",
              "Não gostam de lanchar na escola",
              "Não têm problema nenhum",
            ],
          ),
          list("Os dados têm um ano. O que fazer?", [
            "Confirmar com novas conversas",
            "Usar sem conferir, foi muito trabalho",
            "Jogar tudo fora",
          ]),
        ],
      },
      {
        title: "Necessidade, desejo e demanda na prática",
        summary: [
          "Necessidade: comer no recreio. Desejo: coxinha quente, sem fila. Demanda: quem pode e quer pagar.",
          "Marketing não cria a fome: mostra uma opção.",
          "Medir demanda evita produzir demais.",
        ],
        questions: [
          cards('"Comer algo no recreio." O que é?', [
            "Necessidade",
            "Desejo",
            "Demanda",
          ]),
          cards('"Coxinha quente e sem fila." O que é?', [
            "Desejo",
            "Necessidade",
            "Demanda",
          ]),
          cards('"60 alunos dispostos a pagar R$ 1 pela reserva." O que é?', [
            "Demanda",
            "Desejo",
            "Necessidade",
          ]),
          list("O que o marketing pode fazer?", [
            "Mostrar uma opção para a necessidade",
            "Criar a fome em quem não tem",
            "Obrigar a pessoa a comprar",
          ]),
          cards("Escola com 300 alunos, 40% lancham na cantina. Quantos são?", [
            "120",
            "40",
            "300",
          ]),
          cards(
            "De 120 que lancham, metade pagaria pela reserva. Qual é a demanda?",
            ["60", "120", "30"],
          ),
          cards(
            "Produziram 100 lanches para uma demanda de 60. O que ocorre?",
            ["Sobram 40", "Faltam 40", "Vende tudo"],
          ),
          cards(
            "Em semana de prova, os alunos saem mais cedo. O que ocorre com a demanda?",
            ["Cai", "Dobra", "Fica igual"],
          ),
          list(
            "O aluno quer, mas não tem dinheiro na segunda. O que pode ajudar?",
            [
              "Plano semanal pago na sexta",
              "Preço maior na segunda",
              "Mais propaganda",
            ],
          ),
          list("Demanda sem necessidade por trás costuma durar?", [
            "Pouco, passa como moda",
            "Para sempre, sem esforço",
            "Mais do que qualquer outra",
          ]),
        ],
      },
      {
        title: "Persona do negócio",
        summary: [
          "Persona do usuário e persona de quem paga: podem ser duas.",
          "Complete com: como decide a compra, o que o faz desistir e onde se informa.",
          "Exemplo: Davi, 16, integral. E Dona Célia, dona da cantina.",
        ],
        questions: [
          list("Quantas personas a RecreioJá precisa?", [
            "Duas: o aluno e a dona da cantina",
            "Uma só, juntando os dois em um",
            "Nenhuma, basta o aplicativo",
          ]),
          list("Davi desiste se o cadastro for longo. Que uso isso tem?", [
            "Fazer um cadastro curto",
            "Pedir ainda mais dados dele",
            "Trocar o Davi",
          ]),
          list("Dona Célia não confia em aplicativo. O que ajuda?", [
            "Mostrar o teste funcionando na cantina",
            "Mandar um manual de 50 páginas",
            "Falar só em inglês",
          ]),
          list("Onde o Davi se informa?", [
            "Vídeos curtos e colegas",
            "Jornal impresso de domingo",
            "Revista de economia",
          ]),
          list("Onde falar com a Dona Célia?", [
            "Na cantina, pessoalmente",
            "Em uma rede de jogos",
            "Em um congresso fora do estado",
          ]),
          list("O que faz a Dona Célia decidir?", [
            "Ver que perde menos lanche e vende mais",
            "Ver que o logotipo do aplicativo é bem moderno",
            "Ver que o app tem 20 telas",
          ]),
          cards('"Fila grande me faz desistir do lanche." Quem diria?', [
            "Davi",
            "Dona Célia",
            "O fornecedor",
          ]),
          cards('"Jogo fora 10 salgados por dia." Quem diria?', [
            "Dona Célia",
            "Davi",
            "A professora",
          ]),
          cards(
            "Dona Célia joga fora 10 salgados de R$ 5 por dia. Quanto perde em 5 dias?",
            ["R$ 250", "R$ 50", "R$ 500"],
          ),
          list("Qual informação dispensar na persona do Davi?", [
            "O número do sapato",
            "O que o faz desistir",
            "Como escolhe o lanche",
          ]),
        ],
      },
      {
        title: "Mapa de empatia passo a passo",
        summary: [
          "Seis partes: vê, ouve, pensa e sente, fala e faz, dores e ganhos.",
          "Preencha com frases reais das entrevistas.",
          "Repare quando o que a pessoa fala é diferente do que faz.",
        ],
        questions: [
          cards("Quantas partes tem esse mapa?", ["6", "9", "3"]),
          cards(
            '"Os colegas dizem que não vale a pena entrar na fila." Qual parte?',
            ["Ouve", "Vê", "Fala e faz"],
          ),
          cards('"A fila dobra o corredor." Qual parte?', [
            "Vê",
            "Ouve",
            "Pensa e sente",
          ]),
          cards('"Fico com medo de perder a aula." Qual parte?', [
            "Pensa e sente",
            "Fala e faz",
            "Vê",
          ]),
          cards('"Guarda biscoito na mochila." Qual parte?', [
            "Fala e faz",
            "Ouve",
            "Dores",
          ]),
          cards('"Ter tempo para jogar com os amigos." Qual parte?', [
            "Ganhos",
            "Dores",
            "Ouve",
          ]),
          cards('"Perder metade do recreio." Qual parte?', [
            "Dores",
            "Ganhos",
            "Vê",
          ]),
          list(
            "Davi diz que come saudável, mas compra salgado todo dia. Em que acreditar mais?",
            ["No que ele faz", "No que ele diz", "Em nenhum dos dois"],
          ),
          list("De onde tirar as frases do mapa?", [
            "Das entrevistas e da observação",
            "Da imaginação da equipe toda",
            "De um mapa pronto da internet",
          ]),
          list("O mapa ficou igual ao gosto da equipe. O que fazer?", [
            "Voltar a ouvir clientes",
            "Imprimir em tamanho maior",
            "Mudar a cor dos papéis",
          ]),
        ],
      },
    ],
  },
  {
    title: "Unidade 3 · Proposta de valor e Canvas",
    description: "Aulas 5 a 9",
    goal: "Refazer a proposta e o modelo com o que já foi aprendido.",
    lessons: [
      {
        title: "Rever a proposta de valor",
        summary: [
          "Proposta: para quem, qual ganho, como e por que você.",
          "Agora com prova: use o resultado do teste.",
          "Duas personas, duas frases.",
        ],
        questions: [
          list("Qual frase serve para o Davi?", [
            "Seu lanche pronto, sem perder o recreio",
            "Reduza as perdas da sua cozinha",
            "Sistema de pedidos com banco de dados",
          ]),
          list("Qual frase serve para a Dona Célia?", [
            "Produza só o que já está reservado",
            "Aproveite o recreio com os amigos",
            "Lanche sem fila e com desconto",
          ]),
          list("Qual prova dá força à proposta?", [
            "No teste, a espera caiu de 10 para 2 minutos",
            "Nossa equipe trabalhou muito no projeto",
            "O aplicativo foi feito com muito carinho",
          ]),
          cards("A espera caiu de 10 para 2 minutos. Quanto caiu?", [
            "80%",
            "20%",
            "8%",
          ]),
          list('"O melhor app de lanches." O que falta?', [
            "Dizer o ganho e provar",
            "Uma palavra em inglês",
            'Trocar "app" por "sistema"',
          ]),
          list(
            'Qual parte é o "como"?\nSem fila no recreio\ncom reserva pelo celular.',
            ["Com reserva pelo celular", "No recreio", "Sem fila"],
          ),
          cards("Quem deve entender a proposta sem ajuda?", [
            "O cliente",
            "O programador",
            "A banca",
          ]),
          list("Mudou o cliente que paga. O que rever?", [
            "A proposta para ele",
            "Só a foto do perfil",
            "Nada",
          ]),
          cards(
            "Duas frases testadas: A trouxe 6 cadastros, B trouxe 15, com o mesmo público. Qual usar?",
            ["B", "A", "As duas juntas"],
          ),
          list('Por que não prometer "lanche em 0 segundos"?', [
            "É promessa que não se cumpre",
            "É frase curta demais",
            "É mais caro de imprimir",
          ]),
        ],
      },
      {
        title: "Construir e corrigir em turma",
        summary: [
          "Escreva, troque com outra equipe e corrija.",
          "Perguntas de correção: dá para entender? é ganho do cliente? há prova?",
          "Quem corrige aponta o problema e sugere.",
        ],
        questions: [
          list("Qual pergunta de correção é útil?", [
            "Isso é ganho do cliente ou função do produto?",
            "Vocês gostaram da letra que escolheram?",
            "Quem teve a ideia primeiro?",
          ]),
          list("Achou um erro na proposta do outro grupo. O que fazer?", [
            "Apontar e sugerir uma saída",
            "Guardar para usar na hora da nota",
            "Rir e mostrar para os outros",
          ]),
          list('"Tem notificação, mapa e perfil." Qual é o erro?', [
            "Lista funções, não ganhos",
            "Tem funções de menos",
            "Faltou o preço",
          ]),
          list('"Ajuda pessoas a serem felizes." Qual é o erro?', [
            "É amplo demais",
            "É curto demais",
            "É específico demais",
          ]),
          list('"Reduz a fila em 100%." Sem teste. Qual é o erro?', [
            "Número sem prova",
            "Número pequeno",
            "Falta o nome da equipe",
          ]),
          list('Como corrigir "tem mapa"?', [
            "Você acha a cantina mais vazia",
            "Tem mapa colorido e em 3D",
            "Tem mapa e também bússola",
          ]),
          list("Recebeu a correção. O que fazer em seguida?", [
            "Reescrever e mostrar de novo",
            "Arquivar a folha",
            "Defender cada palavra",
          ]),
          list("Por que trocar entre equipes?", [
            "Quem está de fora vê o que falta",
            "Assim ninguém precisa corrigir",
            "Para copiar a melhor frase",
          ]),
          list("Quantas versões até ficar boa?", [
            "Quantas forem precisas",
            "Exatamente dez",
            "Só a primeira, sem mexer",
          ]),
          list("O que levar da correção para o Canvas?", [
            "A proposta revisada",
            "A folha rabiscada",
            "O nome de quem corrigiu",
          ]),
        ],
      },
      {
        title: "O Canvas com duas pontas",
        summary: [
          "A RecreioJá liga alunos e cantinas: um modelo de dois lados.",
          "Cada lado tem proposta, canal e relacionamento.",
          "Pode ser grátis para um lado e pago pelo outro.",
        ],
        questions: [
          cards("Que tipo de modelo é o da RecreioJá?", [
            "De dois lados",
            "De nicho único",
            "Sem clientes",
          ]),
          list("Quais são os dois lados?", [
            "Alunos e cantinas",
            "Pais e fornecedores de pão",
            "Professores e diretores",
          ]),
          list(
            "Grátis para o aluno, mensalidade da cantina. Quem gera a receita?",
            ["A cantina", "O aluno", "Os dois igualmente"],
          ),
          list("Há 200 alunos cadastrados e nenhuma cantina. O que ocorre?", [
            "O serviço não funciona",
            "A receita dobra",
            "Os alunos atendem sozinhos",
          ]),
          list("Por qual lado começar?", [
            "Por uma cantina, com poucos alunos",
            "Por mil alunos, sem nenhuma cantina",
            "Pela propaganda na televisão",
          ]),
          list("Canal para a cantina?", [
            "Visita da equipe",
            "Vídeo com dança",
            "Cartaz no banheiro",
          ]),
          list("Canal para os alunos?", [
            "Cartaz no pátio e grupo da turma",
            "Carta registrada para cada um",
            "Anúncio em rádio de outra cidade",
          ]),
          list("Recurso principal da RecreioJá?", [
            "O sistema de reservas",
            "Um forno industrial",
            "Uma frota de caminhões",
          ]),
          list("Atividade-chave da RecreioJá?", [
            "Manter as reservas funcionando",
            "Assar os salgados de todo dia",
            "Vender uniformes",
          ]),
          list("Parceria importante?", [
            "A direção da escola",
            "O time de futebol rival",
            "A loja de carros",
          ]),
        ],
      },
      {
        title: "Revisar o Canvas com os testes",
        summary: [
          "Troque suposição por fato onde houver teste.",
          "Marque a data da versão e o que mudou.",
          "Bloco que mais muda na RecreioJá: receita.",
        ],
        questions: [
          list("O que fazer com um bloco já testado?", [
            "Escrever o fato e o número",
            "Deixar como suposição",
            "Apagar do quadro",
          ]),
          list(
            "Alunos não pagam pela reserva, mas a cantina paga. Qual bloco muda?",
            ["Fontes de receita", "Recursos principais", "Canais"],
          ),
          cards(
            "Mensalidade de R$ 80 por cantina e 5 cantinas. Qual é a receita?",
            ["R$ 400", "R$ 85", "R$ 80"],
          ),
          cards("Comissão de 5% sobre R$ 2.000 em lanches. Qual é a receita?", [
            "R$ 100",
            "R$ 1.000",
            "R$ 50",
          ]),
          list(
            "Mensalidade rende R$ 80, e a comissão renderia R$ 100. O que mais comparar?",
            [
              "O que a cantina aceita e o risco",
              "Qual número é mais redondo",
              "A cor e o tamanho da letra do contrato",
            ],
          ),
          list("Por que pôr a data em cada versão?", [
            "Mostra a evolução do modelo",
            "Deixa o quadro mais cheio",
            "A lei obriga",
          ]),
          list(
            "O Canvas não mudou nada em um ano de testes. O que suspeitar?",
            [
              "Que a equipe não usou o que aprendeu",
              "Que o modelo já nasceu perfeito",
              "Que o papel é resistente",
            ],
          ),
          list('Qual bloco conversa direto com "Dona Célia perde salgados"?', [
            "Proposta de valor para a cantina",
            "Estrutura de custos da RecreioJá",
            "Recursos humanos",
          ]),
          list(
            "O que falta?\nCliente: cantina\nReceita: mensalidade\nRelacionamento: ?",
            [
              "Como manter a cantina satisfeita",
              "Quanto custa cada salgado da cantina",
              "O nome do aluno",
            ],
          ),
          list("Canvas revisado. Qual é o próximo passo da trilha?", [
            "Apresentar a ideia em formato de pitch",
            "Apagar o quadro e escolher outro problema",
            "Decorar os nove blocos do quadro",
          ]),
        ],
      },
    ],
  },
  {
    title: "Unidade 4 · Pitch de ideias",
    description: "Aula 10",
    goal: "Apresentar o projeto à turma e escolher o que melhorar.",
    lessons: [
      {
        title: "Pitch de ideia em 3 minutos",
        summary: [
          "Problema, solução, para quem, modelo e o que vamos fazer neste semestre.",
          "Ainda não é o Demo Day: é para receber sugestões.",
          "Leve uma dúvida real para a turma.",
        ],
        questions: [
          list("Qual é o objetivo deste pitch?", [
            "Receber sugestões cedo",
            "Fechar contratos com investidores",
            "Encerrar o projeto",
          ]),
          cards("Quanto tempo?", ["3 minutos", "30 minutos", "10 segundos"]),
          list("O que mostrar sobre o futuro?", [
            "O plano do semestre",
            "A previsão do tempo",
            "O discurso da formatura",
          ]),
          list("Qual dúvida vale levar à turma?", [
            "A cantina pagaria por mês ou por venda?",
            "Vocês gostam muito da gente?",
            "Qual é a melhor cor do mundo?",
          ]),
          list("O que mudou desde o Módulo 2? Por que contar?", [
            "Mostra que a equipe aprendeu",
            "Preenche o tempo que sobra",
            "Esconde os problemas",
          ]),
          list("Qual começo tem mais força?", [
            "Davi perde metade do recreio na fila",
            "Olá, somos o grupo quatro da sala",
            "Nosso aplicativo usa banco de dados",
          ]),
          list("3 minutos e 5 partes. O que fazer?", [
            "Dar mais tempo ao problema e à solução",
            "Dividir em 36 segundos exatos e parar",
            "Tirar o problema para sobrar tempo",
          ]),
          list("A turma riu do nome do produto. O que fazer?", [
            "Anotar, pode ser um sinal sobre o nome",
            "Brigar com a turma e encerrar a fala ali",
            "Rir junto e esquecer o assunto",
          ]),
          list("Quem faz perguntas ajuda em quê?", [
            "Mostra o que não ficou claro",
            "Atrasa a fala de todos os outros",
            "Tira pontos",
          ]),
          list("O que não precisa ainda?", [
            "Projeção de lucro de 10 anos",
            "O problema do cliente",
            "A solução proposta",
          ]),
        ],
      },
      {
        title: "Ouvir e priorizar sugestões",
        summary: [
          "Separe: elogio, dúvida, crítica e ideia.",
          "Priorize pelo que ajuda o cliente e cabe no prazo.",
          "Responda depois ao grupo: o que mudamos e por quê.",
        ],
        questions: [
          cards('"Não entendi quem paga." O que é?', [
            "Dúvida",
            "Elogio",
            "Ideia",
          ]),
          cards('"E se a reserva fosse por QR Code na mesa?" O que é?', [
            "Ideia",
            "Elogio",
            "Dúvida",
          ]),
          cards('"O preço parece alto para a cantina." O que é?', [
            "Crítica",
            "Elogio",
            "Ideia",
          ]),
          list("Dez pessoas tiveram a mesma dúvida. O que concluir?", [
            "Essa parte precisa mudar",
            "As dez estavam distraídas",
            "É coincidência",
          ]),
          list("Recebeu 25 sugestões. O que fazer?", [
            "Escolher as que mais ajudam o cliente",
            "Aplicar todas as 25 até sexta-feira",
            "Não aplicar nenhuma",
          ]),
          list("Uma ideia ótima levaria seis meses. O que fazer?", [
            "Anotar para o futuro",
            "Parar tudo e fazer agora",
            "Fingir que já existe",
          ]),
          list("Por que contar o que mudou depois?", [
            "Quem ajudou vê que foi ouvido",
            "A regra da escola manda sempre",
            "Para provar que estavam errados",
          ]),
          list('Elogio vago: "muito bom!". Como aproveitar?', [
            "Perguntar o que ficou bom",
            "Parar de melhorar o projeto",
            "Anotar como prova de mercado",
          ]),
          cards("Sugestão contra o que o cliente disse. O que pesa mais?", [
            "O cliente",
            "A sugestão",
            "O empate",
          ]),
          list("Onde guardar as ideias para depois?", [
            "Em uma lista de futuras melhorias",
            "Na conversa que ninguém relê",
            "Em lugar nenhum",
          ]),
        ],
      },
    ],
  },
  {
    title: "Unidade 5 · Protótipo e MVP",
    description: "Aula 11",
    goal: "Diferenciar protótipo, MVP e produto e escolher o tipo certo.",
    lessons: [
      {
        title: "Protótipo, MVP e produto",
        summary: [
          "Protótipo: mostra como seria. MVP: já funciona e entrega valor. Produto: completo e mantido.",
          "Protótipo testa a compreensão. MVP testa o uso e o pagamento.",
          "Um leva ao outro.",
        ],
        questions: [
          cards("Telas no Figma que se clicam. O que é?", [
            "Protótipo",
            "MVP",
            "Produto final",
          ]),
          cards("Formulário em que 20 alunos reservam de verdade. O que é?", [
            "MVP",
            "Protótipo",
            "Só um desenho",
          ]),
          cards("Sistema em 50 escolas, com suporte. O que é?", [
            "Produto",
            "Protótipo",
            "Rascunho",
          ]),
          cards("Quero saber se entendem a tela. O que usar?", [
            "Protótipo",
            "Produto completo",
            "Contrato",
          ]),
          cards("Quero saber se pagam. O que usar?", [
            "MVP",
            "Desenho no papel",
            "Mapa mental",
          ]),
          list("O protótipo entrega o lanche?", [
            "Não, só simula",
            "Sim, na mesma hora",
            "Sim, com atraso",
          ]),
          list("Por que não ir direto ao produto completo?", [
            "Gasta muito antes de saber se serve",
            "É proibido para estudantes",
            "O cliente prefere esperar",
          ]),
          list("Qual é a ordem comum?", [
            "Protótipo, MVP, produto",
            "Produto, protótipo, MVP",
            "MVP, produto, protótipo",
          ]),
          list("O MVP deu certo. O que muda no produto?", [
            "Fica mais completo e estável",
            "Volta a ser só um desenho no papel",
            "Perde as funções",
          ]),
          list("Um MVP precisa de aplicativo?", [
            "Não, pode ser formulário ou mensagem",
            "Sim, senão ninguém leva a sério",
            "Sim, e em três sistemas",
          ]),
        ],
      },
      {
        title: "Tipos de MVP: qual escolher?",
        summary: [
          "Concierge: à mão, às claras. Mágico de Oz: parece automático. Fumaça: mede interesse antes.",
          "Outros: página única, vídeo, uma só função, produto montado com peças prontas.",
          "Escolha pela dúvida que você tem.",
        ],
        questions: [
          cards('Dúvida: "alguém tem interesse?". Qual tipo?', [
            "Fumaça",
            "Produto completo",
            "Franquia",
          ]),
          cards('Dúvida: "como o cliente quer ser atendido?". Qual tipo?', [
            "Concierge",
            "Fumaça",
            "Vídeo viral",
          ]),
          cards('Dúvida: "usariam o sistema automático?". Qual tipo?', [
            "Mágico de Oz",
            "Cartaz",
            "Entrevista",
          ]),
          cards(
            "Anotar as reservas por mensagem e avisar a cantina à mão. Qual tipo?",
            ["Concierge", "Fumaça", "Produto"],
          ),
          cards(
            "O site confirma na hora, mas é um aluno que repassa o pedido. Qual tipo?",
            ["Mágico de Oz", "Fumaça", "Concierge"],
          ),
          cards('Página com "Avise-me quando lançar". Qual tipo?', [
            "Fumaça",
            "Concierge",
            "Mágico de Oz",
          ]),
          cards("Aplicativo que só faz a reserva, e mais nada. Qual tipo?", [
            "Uma só função",
            "Fumaça",
            "Franquia",
          ]),
          list("Usar formulário, planilha e mensagem juntos. Qual tipo?", [
            "Montado com peças prontas",
            "Produto feito do zero",
            "Protótipo de papel",
          ]),
          list("Atender 15 alunos à mão deu certo. E com 500?", [
            "À mão não dá conta, é hora de automatizar",
            "À mão fica até mais fácil do que antes",
            "Melhor voltar para 5",
          ]),
          list("Qual pergunta define o tipo de MVP?", [
            "O que mais precisamos aprender agora?",
            "Qual é o mais bonito de mostrar?",
            "Qual o outro grupo usou?",
          ]),
        ],
      },
      {
        title: "Planejar o MVP da RecreioJá",
        summary: [
          "Hipótese: alunos reservam até as 9h se ganharem tempo.",
          "Essencial: escolher o lanche, confirmar, retirar.",
          "Critério: 25 reservas em uma semana.",
        ],
        questions: [
          list("Qual função é essencial?", [
            "Escolher e confirmar o lanche",
            "Trocar a foto de fundo do perfil",
            "Conversar com outros alunos",
          ]),
          list("Qual função fica para depois?", [
            "Ranking de quem mais lancha",
            "Confirmar a reserva do aluno",
            "Avisar a cantina",
          ]),
          list("Por que o limite das 9h?", [
            "A cantina precisa preparar",
            "O celular descarrega",
            "O aluno acorda tarde",
          ]),
          list("Critério: 25 em uma semana. Fez 32. O que decidir?", [
            "Seguir e ampliar o teste",
            "Encerrar, foi demais",
            "Mudar o critério para 40",
          ]),
          list("Critério: 25. Fez 24. O que decidir?", [
            "Investigar e ajustar antes de seguir",
            "Escrever 25 e seguir em frente",
            "Abandonar no mesmo dia",
          ]),
          cards("32 reservas e 4 não retiradas. Quanto é a falta?", [
            "12,5%",
            "4%",
            "32%",
          ]),
          list("Aluno reserva e não aparece. O que testar?", [
            "Pagamento antecipado ou lembrete",
            "Proibir o aluno de lanchar",
            "Fazer dois lanches para cada um",
          ]),
          list("Quem precisa concordar antes do teste?", [
            "A cantina e a direção",
            "Só os amigos do grupo",
            "Ninguém, é só um teste",
          ]),
          list("O que medir além das reservas?", [
            "O tempo de espera",
            "A altura dos alunos",
            "O número de janelas",
          ]),
          list("O que não pode ser esquecido com comida?", [
            "Higiene, validade e alergias",
            "Embalagem com brilho e música no balcão",
            "Foto bonita do lanche",
          ]),
        ],
      },
    ],
  },
  {
    title: "Unidade 6 · No-code e low-code",
    description: "Aulas 12 e 13",
    goal: "Criar soluções digitais com pouco ou nenhum código.",
    lessons: [
      {
        title: "O que é no-code",
        summary: [
          "No-code: criar sites e aplicativos sem escrever código, arrastando blocos.",
          "Rápido e barato para testar. Tem limites de personalização.",
          "A lógica continua necessária: se isto, faça aquilo.",
        ],
        questions: [
          list("O que é no-code?", [
            "Criar sem escrever código",
            "Programa que não funciona",
            "Código escrito em segredo",
          ]),
          list("Como se monta algo no-code?", [
            "Arrastando blocos e configurando",
            "Escrevendo cada linha em Python",
            "Soldando peças",
          ]),
          list("Qual é a maior vantagem para um MVP?", [
            "Testar rápido e barato",
            "Não precisar de cliente",
            "Nunca ter limite",
          ]),
          list("Qual é um limite do no-code?", [
            "Só faz o que a ferramenta permite",
            "Só aceita textos em inglês",
            "Só funciona em computador sem internet",
          ]),
          list("No-code dispensa pensar na lógica?", [
            "Não, é preciso definir as regras",
            "Sim, basta arrastar qualquer coisa",
            "Sim, a ferramenta decide tudo por você",
          ]),
          list('"Se reservar, enviar aviso à cantina." O que é isso?', [
            "Uma regra de automação",
            "Um defeito do sistema",
            "Uma cor",
          ]),
          list("Quem pode usar no-code?", [
            "Quem não programa e quem programa",
            "Só engenheiros formados em software",
            "Só crianças",
          ]),
          list("A ferramenta fechou as portas. Qual é o risco?", [
            "Perder o que foi montado nela",
            "Ganhar o código de graça",
            "Nenhum risco",
          ]),
          list("Como se proteger se a ferramenta fechar?", [
            "Exportar os dados com frequência",
            "Não contar a ninguém",
            "Usar uma senha bem fácil de lembrar",
          ]),
          list("Quem faz curso técnico ganha o que com no-code?", [
            "Velocidade para testar ideias",
            "Motivo para parar de programar",
            "Nada",
          ]),
        ],
      },
      {
        title: "Ferramentas no-code",
        summary: [
          "Formulários e planilhas: Google Forms e Sheets. Aplicativos: Glide, AppSheet, Bubble.",
          "Sites: Google Sites, Wix, WordPress.com. Automação: Zapier e Make.",
          "Planos grátis servem para montar e testar, mas costumam limitar a publicação. Confira antes.",
        ],
        questions: [
          cards("Qual ferramenta cria formulários?", [
            "Google Forms",
            "Photoshop",
            "MariaDB",
          ]),
          cards("Qual transforma uma planilha em aplicativo?", [
            "Glide",
            "Paint",
            "VLC",
          ]),
          cards("Qual liga um aplicativo ao outro automaticamente?", [
            "Zapier",
            "Google Sites",
            "Canva",
          ]),
          cards("Qual cria um site simples sem código?", [
            "Google Sites",
            "Excel",
            "Zapier",
          ]),
          cards(
            "Qual permite criar aplicativos web mais complexos sem código?",
            ["Bubble", "Google Forms", "Bloco de Notas"],
          ),
          list("O que conferir no plano grátis?", [
            "Se permite publicar e para quantos usuários",
            "Se o logotipo da ferramenta é colorido",
            "Se tem versão em papel",
          ]),
          list("Para receber 20 reservas por dia, o que já resolve?", [
            "Formulário com planilha",
            "Sistema igual ao de um banco",
            "Satélite próprio",
          ]),
          cards(
            "Resposta do formulário vira mensagem para a cantina. O que faz isso?",
            ["Uma automação", "Uma impressora", "Um antivírus"],
          ),
          list("Qual cuidado ter com dados dos alunos nessas ferramentas?", [
            "Pedir pouco e controlar quem vê",
            "Deixar a planilha pública na internet",
            "Pedir RG e CPF de todos",
          ]),
          list("Como escolher a ferramenta?", [
            "Pela necessidade e pelo limite do plano",
            "Pela que aparece mais em propaganda na rua",
            "Pela primeira da lista",
          ]),
        ],
      },
      {
        title: "O que é low-code",
        summary: [
          "Low-code: monta visualmente e completa com um pouco de código.",
          "Mais liberdade que o no-code, e pede conhecimento técnico.",
          "Exemplos: Power Apps, Retool, Appsmith, OutSystems.",
        ],
        questions: [
          list("O que é low-code?", [
            "Visual com um pouco de código",
            "Código com letra pequena",
            "Sem nenhum recurso visual",
          ]),
          cards("Qual destas é low-code?", [
            "Power Apps",
            "Google Forms",
            "Google Sites",
          ]),
          cards("Qual destas também é low-code?", ["Retool", "Canva", "Wix"]),
          list("Quem aproveita melhor o low-code?", [
            "Quem já sabe um pouco de programação",
            "Quem nunca usou um computador",
            "Quem só trabalha no papel",
          ]),
          list("Qual é a vantagem sobre o no-code?", [
            "Personalizar além dos blocos prontos",
            "Nunca precisar pensar em como resolver",
            "Ser sempre gratuito",
          ]),
          list("Qual é a vantagem sobre programar tudo?", [
            "Ficar pronto mais depressa",
            "Ter mais controle de cada linha",
            "Não depender de ferramenta",
          ]),
          list(
            "Precisa de um cálculo que não existe nos blocos. O que o low-code permite?",
            [
              "Escrever esse trecho em código",
              "Desistir do cálculo",
              "Pedir ao cliente que calcule",
            ],
          ),
          list("Uma fórmula na planilha lembra qual ideia?", [
            "Um pouco de código em algo visual",
            "Programação de robôs em fábrica",
            "Desenho à mão livre",
          ]),
          list("Sua turma sabe SQL e Python. O que isso abre?", [
            "Uso de ferramentas low-code",
            "Proibição de usar no-code",
            "Nenhuma diferença",
          ]),
          list("Low-code elimina os testes?", [
            "Não, erros ainda podem ocorrer",
            "Sim, o visual não erra",
            "Sim, a empresa testa tudo",
          ]),
        ],
      },
      {
        title: "No-code, low-code ou código?",
        summary: [
          "Teste rápido: no-code. Precisa ajustar mais: low-code. Produto único e grande: código.",
          "Compare: tempo, custo, controle e quem vai manter.",
          "Dá para começar em um e mudar depois.",
        ],
        questions: [
          cards("MVP em uma semana, sem programador. O que usar?", [
            "No-code",
            "Código do zero",
            "Nenhum",
          ]),
          cards(
            "Sistema interno com regras próprias e um técnico na equipe. O que usar?",
            ["Low-code", "Só papel", "Só cartaz"],
          ),
          cards(
            "Produto com milhões de usuários e função única. O que tende a usar?",
            ["Código", "Só formulário", "Google Sites"],
          ),
          cards("Qual dá mais controle?", [
            "Código",
            "No-code",
            "Todos dão igual",
          ]),
          cards("Qual costuma ser o mais rápido para começar?", [
            "No-code",
            "Código",
            "Low-code",
          ]),
          list("O MVP no-code cresceu e ficou lento. O que fazer?", [
            "Planejar a mudança para outra solução",
            "Apagar os clientes que chegaram",
            "Fingir que não viu",
          ]),
          list("Quem vai cuidar depois da entrega? Por que perguntar?", [
            "A solução precisa de manutenção",
            "Para demorar menos na reunião",
            "Para já ter em quem pôr a culpa",
          ]),
          list(
            "A ferramenta custa R$ 150 por mês, e a receita é de R$ 100. O que há?",
            ["A conta não fecha", "Um ótimo negócio", "Lucro de R$ 50"],
          ),
          list(
            "Começar em no-code foi perda de tempo se depois virou código?",
            [
              "Não, serviu para aprender o que construir",
              "Sim, o certo é programar desde o começo",
              "Sim, tudo foi jogado fora",
            ],
          ),
          list("O que comparar antes de decidir?", [
            "Tempo, custo, controle e manutenção",
            "Moda, cor do site, fama e sotaque",
            "Só o preço",
          ]),
        ],
      },
      {
        title: "Montar a reserva com ferramentas prontas",
        summary: [
          "Formulário: nome, turma, lanche. Planilha: recebe e conta. Mensagem: confirma.",
          "Validação: não aceitar pedido depois das 9h.",
          "Teste como usuário antes de divulgar.",
        ],
        questions: [
          list("Qual é o primeiro passo?", [
            "Definir o que o aluno precisa informar",
            "Escolher as cores do formulário",
            "Divulgar o link",
          ]),
          list("Quais campos bastam?", [
            "Nome, turma e lanche",
            "Nome, CPF, renda e endereço",
            "Só a cor preferida",
          ]),
          cards("Lanche deve ser que tipo de campo?", [
            "Lista de opções",
            "Texto livre",
            "Envio de foto",
          ]),
          list("Por que usar lista em vez de texto?", [
            'Evita "coxina", "cochinha" e "coxinha"',
            "Deixa o aluno criar um lanche novo",
            "Gasta mais espaço",
          ]),
          cards("Para onde vão as respostas?", [
            "Para a planilha",
            "Para a lixeira",
            "Para o mural",
          ]),
          list("Na planilha, como saber quantas coxinhas fazer?", [
            "Contar por tipo de lanche",
            "Somar os nomes",
            "Olhar a cor da linha",
          ]),
          cards(
            "Pedidos do dia\ncoxinha: 12\nbolo: 7\nsuco: 9\nQuantos no total?",
            ["28", "12", "21"],
          ),
          list("Chegou pedido às 9h20. O que o sistema deve fazer?", [
            "Avisar que o prazo acabou",
            "Aceitar e não contar à cantina",
            "Apagar o aluno",
          ]),
          list("O que testar antes de divulgar?", [
            "Fazer pedidos como se fosse aluno",
            "Só abrir o link uma vez",
            "Nada, a ferramenta é famosa",
          ]),
          list("Dois pedidos iguais do mesmo aluno. O que prever?", [
            "Uma regra para pedido repetido",
            "Uma multa para o aluno distraído",
            "Um lanche de brinde",
          ]),
        ],
      },
    ],
  },
  {
    title: "Unidade 7 · Construir e refletir",
    description: "Aulas 14 e 15",
    goal: "Fazer o MVP em equipe e aprender com o resultado.",
    lessons: [
      {
        title: "Construir em etapas",
        summary: [
          "Divida: hoje funciona o pedido, amanhã a confirmação, depois o aviso.",
          "Quadro: a fazer, fazendo, feito.",
          "Pronto quer dizer: testado por outra pessoa.",
        ],
        questions: [
          list("Por que construir em etapas?", [
            "Sempre há algo funcionando para testar",
            "O trabalho fica com mais reuniões",
            "Ninguém percebe os erros",
          ]),
          list("O que construir primeiro?", [
            "O caminho principal do cliente",
            "A tela de configurações do perfil",
            "O botão de trocar tema",
          ]),
          list('O que quer dizer "pronto"?', [
            "Testado por outra pessoa",
            "Digitado até o fim, sem erro",
            "Quase funcionando",
          ]),
          list('O quadro tem 9 tarefas em "fazendo" e 3 pessoas. O que há?', [
            "Muita coisa começada e nada acabado",
            "Uma equipe muito produtiva e rápida",
            "Falta de tarefas",
          ]),
          list("Um erro impede o pedido. Qual é a prioridade?", [
            "Alta, corrigir já",
            "Baixa, fica para depois",
            "Nenhuma",
          ]),
          cards("O título está 2 px torto. Qual é a prioridade?", [
            "Baixa",
            "Altíssima",
            "Para tudo",
          ]),
          list("Dois colegas alteram a mesma planilha. O que combinar?", [
            "Quem mexe em cada parte",
            "Quem apaga mais rápido",
            "Nada, a planilha resolve",
          ]),
          list("Antes de uma mudança grande, o que fazer?", [
            "Uma cópia da versão que funciona",
            "Avisar a equipe só depois de já ter mudado",
            "Apagar a versão antiga",
          ]),
          list("O prazo apertou. O que cortar?", [
            "O que não testa a hipótese",
            "O teste com clientes",
            "O caminho principal",
          ]),
          list("No fim do dia, o que registrar?", [
            "O que ficou pronto e o que falta",
            "Quem falou menos na aula",
            "A temperatura da sala",
          ]),
        ],
      },
      {
        title: "Colocar na mão do cliente",
        summary: [
          "Comece com poucos: uma turma.",
          "Explique em uma frase e observe sem ajudar.",
          "Tenha alguém pronto para resolver problemas na hora.",
        ],
        questions: [
          list("Com quem começar?", [
            "Uma turma",
            "A escola inteira de uma vez",
            "Todas as escolas da cidade",
          ]),
          list("Por que começar pequeno?", [
            "Os erros atingem menos gente",
            "É mais fácil esconder o resultado",
            "Os outros não merecem",
          ]),
          list("O aluno não achou o botão. O que fazer?", [
            "Observar e anotar onde procurou",
            "Apontar o botão na mesma hora",
            "Dizer que estava fácil",
          ]),
          list("A internet da escola caiu no teste. O que ter?", [
            "Um plano em papel",
            "Uma desculpa ensaiada",
            "Outro aluno",
          ]),
          list("Pedido confirmado, mas o lanche não saiu. O que fazer?", [
            "Pedir desculpas, resolver e achar a causa",
            "Dizer que o sistema não erra nunca",
            "Culpar a cantina na frente do aluno",
          ]),
          list("O que perguntar logo após o uso?", [
            "O que foi mais difícil?",
            "Você amou, não foi?",
            "Quer nos dar nota 10?",
          ]),
          list("Dona Célia achou a lista confusa. O que isso é?", [
            "Retorno de quem também usa",
            "Falta de estudo dela",
            "Problema só dela",
          ]),
          cards(
            "Quem usou uma vez voltou no outro dia. O que medir com isso?",
            ["Retorno", "Alcance", "Desconto"],
          ),
          cards("30 usaram na segunda e 21 voltaram na terça. Quanto é?", [
            "70%",
            "21%",
            "9%",
          ]),
          list("O que não fazer com os dados do teste?", [
            "Mostrar nomes sem autorização",
            "Contar quantos alunos usaram",
            "Calcular a média",
          ]),
        ],
      },
      {
        title: "Refletir sobre o que foi construído",
        summary: [
          "Quatro perguntas: o que queríamos? o que ocorreu? por quê? o que faremos?",
          "Olhe o processo também, não só o produto.",
          "Uma melhoria por vez.",
        ],
        questions: [
          list("Qual é a primeira pergunta da reflexão?", [
            "O que queríamos que acontecesse?",
            "Quem foi o culpado dos erros?",
            "Qual será a nossa nota?",
          ]),
          list(
            '"Esperávamos 25 reservas e tivemos 32." Quais perguntas isso responde?',
            [
              "O que queríamos e o que ocorreu",
              "Por quê e o que faremos",
              "Nenhuma delas",
            ],
          ),
          list("A fila da retirada ficou grande. O que fazer?", [
            "Descobrir a causa antes de mudar",
            "Mudar três coisas de uma vez",
            "Esconder do relatório",
          ]),
          list("Causa: todos retiram no mesmo minuto. Qual saída testar?", [
            "Dois horários de retirada",
            "Mais propaganda do lanche",
            "Trocar o salgado",
          ]),
          list("O que é olhar o processo?", [
            "Ver como a equipe trabalhou",
            "Ver só o aplicativo",
            "Ler o processo judicial",
          ]),
          list("A equipe virou a noite para terminar. O que aprender?", [
            "Planejar e dividir melhor",
            "Repetir, deu certo assim",
            "Entrar em outra equipe",
          ]),
          list("Qual frase mostra boa reflexão?", [
            "Faltou combinar com a cantina, faremos antes",
            "Deu tudo certo, somos muito bons nisso",
            "Deu errado porque a turma não ajudou",
          ]),
          list("O teste foi bom, mas a cantina se cansou. O que considerar?", [
            "Os dois lados precisam ganhar",
            "Só o aluno importa neste modelo",
            "Trocar de escola",
          ]),
          list("Onde guardar o aprendizado?", [
            "No cartão de aprendizagem",
            "Na conversa apagada",
            "Em nenhum lugar",
          ]),
          list("O MVP foi validado. O que vem agora na trilha?", [
            "Levar o produto ao mercado: marketing",
            "Voltar à escolha do problema",
            "Parar de medir",
          ]),
        ],
      },
    ],
  },
  {
    title: "Unidade 8 · Marketing de produto",
    description: "Aula 16",
    goal: "Entender o que é marketing e como levar um produto ao mercado.",
    lessons: [
      {
        title: "O que é marketing",
        summary: [
          "Marketing: entender o cliente, criar valor e fazer a oferta chegar até ele.",
          "Não é só propaganda. Propaganda é uma parte.",
          "Philip Kotler é o autor mais conhecido da área.",
        ],
        questions: [
          list("O que é marketing?", [
            "Entender o cliente e levar valor até ele",
            "Fazer anúncios engraçados na televisão",
            "Convencer a pessoa a qualquer custo",
          ]),
          list("Marketing e propaganda são iguais?", [
            "Não, propaganda é só uma parte",
            "Sim, são dois nomes da mesma coisa",
            "Sim, desde a internet",
          ]),
          cards("Qual autor é referência na área?", [
            "Philip Kotler",
            "Edgar Codd",
            "Alan Turing",
          ]),
          list("Pesquisar o que o cliente quer é marketing?", [
            "Sim, é o começo dele",
            "Não, é só estatística",
            "Não, isso é do suporte",
          ]),
          list("Definir o preço faz parte do marketing?", [
            "Sim, influencia a escolha",
            "Não, só o dono opina",
            "Não, é só contabilidade",
          ]),
          list("Enganar o cliente para vender uma vez tem qual efeito?", [
            "Perde a confiança e as próximas vendas",
            "Aumenta a fidelidade de quem comprou",
            "Nenhum, a venda já foi feita",
          ]),
          list("Melhor momento para pensar em marketing?", [
            "Desde a criação do produto",
            "Só depois que tudo estiver pronto",
            "Só quando a venda cair",
          ]),
          list(
            "Cartaz lindo de um produto que ninguém precisa. O que falhou?",
            [
              "O entendimento do cliente",
              "A impressão do papel",
              "O tamanho do cartaz",
            ],
          ),
          list("O que o marketing da RecreioJá deve mostrar?", [
            "O tempo que o aluno ganha",
            "A linguagem usada no código",
            "A lista de integrantes",
          ]),
          list("Cliente satisfeito que indica para amigos. O que é isso?", [
            "Marketing boca a boca",
            "Concorrência desleal",
            "Fluxo de caixa",
          ]),
        ],
      },
      {
        title: "Os 4 Ps",
        summary: [
          "Produto, Preço, Praça (onde vende) e Promoção (como divulga).",
          "Os quatro precisam combinar.",
          "Mudou um, confira os outros.",
        ],
        questions: [
          list("Quais são os 4 Ps?", [
            "Produto, preço, praça e promoção",
            "Pessoa, prazo, plano e pagamento",
            "Pitch, persona, produto e prova",
          ]),
          list("O que é praça?", [
            "Onde e como o produto é vendido",
            "Lugar da cidade com bancos e árvores",
            "Preço de promoção",
          ]),
          list("No marketing, promoção quer dizer o quê?", [
            "Divulgação em geral",
            "Só desconto",
            "Aumento de cargo",
          ]),
          cards("Reservar pelo celular e retirar na cantina. Qual P?", [
            "Praça",
            "Preço",
            "Produto",
          ]),
          cards("Cartaz no pátio. Qual P?", ["Promoção", "Praça", "Preço"]),
          cards("R$ 1 por reserva. Qual P?", ["Preço", "Promoção", "Produto"]),
          cards("O serviço de reserva e o aviso. Qual P?", [
            "Produto",
            "Praça",
            "Promoção",
          ]),
          list(
            "Produto de luxo vendido em embalagem de baixa qualidade. O que há?",
            ["Um P que não combina", "Um bom equilíbrio", "Um quinto P"],
          ),
          list("O preço subiu. O que precisa acompanhar?", [
            "O valor que o cliente percebe",
            "O tamanho do cartaz na parede",
            "O nome da rua",
          ]),
          cards(
            "Divulgação ótima, e o cliente não acha onde comprar. Qual P falhou?",
            ["Praça", "Promoção", "Preço"],
          ),
        ],
      },
      {
        title: "Marketing de produto e lançamento",
        summary: [
          "Marketing de produto: liga quem faz, quem vende e quem usa.",
          "Go-to-market: plano para lançar. Para quem, com que mensagem, em que canal, a que preço, quando.",
          "Lance para poucos, ajuste e amplie.",
        ],
        questions: [
          list("O que faz o marketing de produto?", [
            "Liga o produto ao mercado",
            "Escreve o código do produto",
            "Cuida da limpeza da loja",
          ]),
          list("O que é go-to-market?", [
            "Plano de lançamento",
            "Ida ao supermercado",
            "Venda da empresa",
          ]),
          list("O que o plano de lançamento responde?", [
            "Para quem, o quê, onde, quanto e quando",
            "A data da festa, o bolo e a lista de convidados",
            "Quem vai ficar com o lucro da empresa",
          ]),
          list("Por que lançar para poucos primeiro?", [
            "Corrigir antes de ampliar",
            "Vender mais caro escondido",
            "Evitar que alguém compre",
          ]),
          list("Qual mensagem de lançamento é melhor?", [
            "Reserve até as 9h e pule a fila",
            "Chegou a revolução que você esperava",
            "Versão 1.0 com novas funcionalidades",
          ]),
          cards("Lançar o serviço de lanche nas férias. O que há?", [
            "Momento errado",
            "Boa surpresa",
            "Economia",
          ]),
          list("O que fazer na primeira semana?", [
            "Acompanhar uso e problemas todo dia",
            "Descansar, o pior já passou",
            "Mudar o nome",
          ]),
          list("Anunciou uma função que ainda não existe. Qual é o risco?", [
            "Frustrar e perder a confiança",
            "Ficar sem concorrente",
            "Vender duas vezes no mesmo dia",
          ]),
          list("Quem precisa saber do lançamento antes do público?", [
            "A equipe e a cantina",
            "O concorrente mais próximo",
            "Ninguém",
          ]),
          list("Uma atualização resolveu a maior reclamação. O que fazer?", [
            "Contar aos clientes",
            "Guardar segredo",
            "Cobrar pela correção",
          ]),
        ],
      },
      {
        title: "Exemplos e estratégias",
        summary: [
          "Demonstração, amostra, período grátis, indicação premiada, conteúdo útil.",
          "Escolha pela barreira do cliente: não conhece? não confia? acha caro?",
          "Teste e compare.",
        ],
        questions: [
          list("Cliente não confia. O que ajuda?", [
            "Teste grátis e depoimento verdadeiro",
            "Letras bem maiores e coloridas no anúncio",
            "Preço mais alto",
          ]),
          list("Cliente não conhece. O que ajuda?", [
            "Aparecer onde ele já está",
            "Aumentar o preço de lançamento",
            "Esperar que ele procure",
          ]),
          list("Cliente acha caro. O que ajuda?", [
            "Mostrar quanto ele economiza",
            "Dizer que o produto do rival é pior",
            "Repetir o preço mais alto",
          ]),
          list('"Indique um amigo e ganhe uma reserva." Qual estratégia?', [
            "Indicação premiada",
            "Franquia",
            "Amostra de um produto",
          ]),
          cards('Vídeo "3 lanches rápidos e saudáveis". Qual estratégia?', [
            "Conteúdo útil",
            "Período grátis",
            "Liquidação",
          ]),
          cards("Primeira semana sem cobrar da cantina. Qual estratégia?", [
            "Período grátis",
            "Conteúdo útil",
            "Indicação",
          ]),
          list("Por que o período grátis precisa de data de fim?", [
            "Para a pessoa decidir e não se surpreender",
            "Para cobrar sem avisar ninguém depois",
            "Para o serviço acabar",
          ]),
          list(
            "Cobrar sozinho depois do período grátis, sem avisar. O que é?",
            [
              "Prática que engana o cliente",
              "Boa estratégia de lançamento",
              "Desconto",
            ],
          ),
          list("Depoimento inventado no cartaz. O que é?", [
            "Propaganda enganosa",
            "Prova social do produto",
            "Conteúdo útil",
          ]),
          list(
            "Duas estratégias, mesmo público e gasto: A trouxe 8 clientes, B trouxe 20. O que fazer?",
            ["Investir mais na B", "Investir só na A", "Parar as duas"],
          ),
        ],
      },
      {
        title: "Funil e números do marketing",
        summary: [
          "Funil: conhecer, interessar, experimentar, comprar, voltar e indicar.",
          "CAC: gasto para conquistar ÷ novos clientes.",
          "Ache a etapa em que mais gente se perde.",
        ],
        questions: [
          cards("Qual é a primeira etapa do funil?", [
            "Conhecer",
            "Comprar",
            "Indicar",
          ]),
          list("Por que o desenho é um funil?", [
            "Sobra menos gente a cada etapa",
            "O marketing usa óleo e água",
            "O cliente entra por baixo",
          ]),
          list("O que é CAC?", [
            "Custo para conquistar um cliente",
            "Cadastro anual de clientes",
            "Cartão de compra",
          ]),
          cards("Gastou R$ 90 e ganhou 30 clientes. Qual é o CAC?", [
            "R$ 3",
            "R$ 30",
            "R$ 120",
          ]),
          cards("Gastou R$ 200 e ganhou 25 clientes. Qual é o CAC?", [
            "R$ 8",
            "R$ 25",
            "R$ 175",
          ]),
          list("CAC de R$ 8, e cada cliente deixa R$ 5 no total. O que há?", [
            "Prejuízo por cliente",
            "Lucro de R$ 3 por cliente",
            "Empate",
          ]),
          list(
            "Em que etapa mais gente se perde?\nViram: 200\nEntraram: 150\nPediram: 30\nVoltaram: 24",
            [
              "Entre entrar e pedir",
              "Entre ver e entrar",
              "Entre pedir e voltar",
            ],
          ),
          cards("No funil, 30 dos 150 que entraram pediram. Quanto é?", [
            "20%",
            "30%",
            "50%",
          ]),
          list("Muitos entram e poucos pedem. O que investigar?", [
            "O que faz a pessoa não pedir",
            "A cor do uniforme da equipe",
            "Quem viu e não entrou",
          ]),
          list("Muita gente entra e quase ninguém volta. Onde agir?", [
            "Na experiência do produto",
            "Em mais anúncios",
            "No tamanho do logotipo",
          ]),
        ],
      },
    ],
  },
  {
    title: "Unidade 9 · Público-alvo",
    description: "Aula 17",
    goal: "Definir para quem falar e como falar com cada grupo.",
    lessons: [
      {
        title: "Definir o público",
        summary: [
          "Segmentação: demográfica (idade, renda), geográfica (lugar), comportamento (hábitos) e estilo de vida (valores).",
          "Bom público: dá para medir, alcançar e atender, e compensa.",
          "Escolha um principal.",
        ],
        questions: [
          list("Idade e renda são qual segmentação?", [
            "Demográfica",
            "Geográfica",
            "De estilo de vida",
          ]),
          cards('"Mora a 1 km da escola." Qual segmentação?', [
            "Geográfica",
            "Demográfica",
            "De comportamento",
          ]),
          cards('"Compra lanche 4 vezes por semana." Qual segmentação?', [
            "De comportamento",
            "Demográfica",
            "Geográfica",
          ]),
          list('"Valoriza comida saudável." Qual segmentação?', [
            "De estilo de vida",
            "Demográfica",
            "De localização geográfica",
          ]),
          list("Qual é o público principal da RecreioJá no começo?", [
            "Alunos do integral de uma escola",
            "Todos os jovens do Brasil",
            "Pessoas que comem",
          ]),
          list("Por que o público precisa ser alcançável?", [
            "De que adianta, se não chego até ele?",
            "Porque ele deve morar comigo",
            "Para não ter que falar com ele",
          ]),
          cards(
            "Público de 6 pessoas que compram uma vez por ano. O que falha?",
            ["Não compensa", "Não se mede", "Não existe"],
          ),
          list('Anúncio para "18 a 65 anos, Brasil". O que há?', [
            "Público amplo demais",
            "Público bem definido",
            "Público pequeno",
          ]),
          cards(
            "O grupo A pede 3 vezes por semana e o B, 1 vez. Ambos têm 40 pessoas. Qual priorizar?",
            ["A", "B", "Tanto faz"],
          ),
          list(
            "Dados reais mostram mais meninas do 1º ano usando. O que fazer?",
            [
              "Rever o público e a comunicação",
              "Ignorar, não era o plano",
              "Bloquear as outras séries",
            ],
          ),
        ],
      },
      {
        title: "Pesquisar o público",
        summary: [
          "Dados primários: você coleta. Secundários: alguém já coletou, como o IBGE.",
          "Quantitativa: números. Qualitativa: motivos.",
          "As duas se completam.",
        ],
        questions: [
          cards("Entrevista feita pela equipe é qual dado?", [
            "Primário",
            "Secundário",
            "Inventado",
          ]),
          cards("Tabela do IBGE é qual dado?", [
            "Secundário",
            "Primário",
            "Sem valor",
          ]),
          cards('"Quantos lancham na cantina?" pede qual pesquisa?', [
            "Quantitativa",
            "Qualitativa",
            "Nenhuma",
          ]),
          cards('"Por que você desistiu da reserva?" pede qual pesquisa?', [
            "Qualitativa",
            "Quantitativa",
            "Nenhuma",
          ]),
          list("Por que usar as duas?", [
            "Uma diz quanto, a outra diz por quê",
            "Uma delas costuma estar errada",
            "Fica mais bonito no slide",
          ]),
          list("Antes de gastar com pesquisa própria, o que ver?", [
            "Se o dado já existe em fonte confiável",
            "Se o concorrente está dormindo",
            "Se o papel é barato",
          ]),
          list(
            "Planilha da própria reserva mostra o horário de mais pedidos. O que é?",
            [
              "Dado do uso, muito valioso",
              "Dado sem importância",
              "Dado secreto da cantina",
            ],
          ),
          cards("40 responderam: 26 preferem salgado. Quanto é?", [
            "65%",
            "26%",
            "40%",
          ]),
          list("Pesquisou só alunos que já usam. O que falta?", [
            "Ouvir quem não usa",
            "Perguntar aos mesmos de novo",
            "Mais gráficos",
          ]),
          list("O que fazer com os nomes de quem respondeu?", [
            "Guardar com cuidado ou nem pedir",
            "Publicar no perfil da marca",
            "Vender para lojas",
          ]),
        ],
      },
      {
        title: "Falar com cada público",
        summary: [
          "A mesma oferta, mensagens diferentes.",
          "Aluno: tempo. Cantina: menos perda. Pais: saber o que o filho come. Direção: recreio organizado.",
          "Use as palavras de quem ouve.",
        ],
        questions: [
          list("Qual mensagem é para a direção?", [
            "Recreio mais calmo, sem fila no corredor",
            "Lanche quente e tempo para jogar bola",
            "Venda mais e jogue menos fora",
          ]),
          list("Qual mensagem é para os pais?", [
            "Veja o que seu filho escolheu no recreio",
            "Reduza em 40% a sobra da cozinha",
            "Pule a fila com os amigos",
          ]),
          list("Qual mensagem é para a cantina?", [
            "Saiba às 9h quantos salgados fazer",
            "Aproveite o recreio inteiro",
            "Um corredor mais organizado",
          ]),
          list('Falar de "banco de dados" para a Dona Célia. O que há?', [
            "Palavra que não é dela",
            "Linguagem perfeita",
            "Excesso de carinho",
          ]),
          list("Onde falar com os pais?", [
            "Reunião e canal oficial da escola",
            "Vídeo de dança do momento",
            "Porta do banheiro",
          ]),
          list("Pais podem ver o pedido do filho? O que considerar?", [
            "A privacidade e o combinado com a família",
            "Só o que é mais fácil de programar",
            "Nada, pode publicar para todos",
          ]),
          list("Mensagem única para os quatro públicos. Qual é o problema?", [
            "Não toca ninguém de verdade",
            "Fica curta demais para o cartaz",
            "Gasta menos tempo",
          ]),
          list("Mudar a mensagem é mentir?", [
            "Não, é destacar o que importa a cada um",
            "Sim, só há uma frase verdadeira",
            "Sim, quando há dois públicos",
          ]),
          list(
            "Prometer uma coisa ao aluno e o contrário à cantina. O que é?",
            ["Falta de honestidade", "Boa segmentação", "Bom posicionamento"],
          ),
          list("O que não muda entre as mensagens?", [
            "O que o produto realmente faz",
            "As palavras e os exemplos usados",
            "O tamanho da frase",
          ]),
        ],
      },
    ],
  },
  {
    title: "Unidade 10 · Posicionamento",
    description: "Aula 18",
    goal: "Escolher o lugar que a marca quer ocupar na cabeça do cliente.",
    lessons: [
      {
        title: "O que é posicionamento",
        summary: [
          "Posicionamento: como você quer ser lembrado em comparação com os outros.",
          "Popularizado por Al Ries e Jack Trout.",
          "Não é o que você diz de si: é o que fica na cabeça do cliente.",
        ],
        questions: [
          list("O que é posicionamento de mercado?", [
            "O lugar que a marca ocupa na mente do cliente",
            "O endereço da loja no mapa da cidade",
            "A posição da equipe na sala",
          ]),
          list("Quem popularizou a ideia?", [
            "Al Ries e Jack Trout",
            "Bastien e Scapin",
            "Osterwalder e Pigneur",
          ]),
          cards('"O carro mais seguro." Que atributo a marca escolheu?', [
            "Segurança",
            "Preço",
            "Velocidade",
          ]),
          list("Onde o posicionamento acontece?", [
            "Na cabeça do cliente",
            "No contrato social",
            "No estoque",
          ]),
          list("A marca diz que é rápida, mas atrasa. Como será lembrada?", [
            "Como a que atrasa",
            "Como a mais rápida",
            "Como a mais barata",
          ]),
          list("Querer ser lembrada por dez coisas causa o quê?", [
            "Não ser lembrada por nenhuma",
            "Ser lembrada por todas",
            "Vender dez vezes mais",
          ]),
          list("Por que uma marca nova precisa de um foco?", [
            "Para ser lembrada por algo",
            "Para gastar todo o dinheiro",
            "Para ter poucas vendas",
          ]),
          list("Qual atributo combina com a RecreioJá?", [
            "Rapidez no recreio",
            "Luxo e exclusividade",
            "Tradição de cem anos",
          ]),
          cards("Mudar o posicionamento toda semana causa o quê?", [
            "Confusão",
            "Lembrança forte",
            "Economia",
          ]),
          list("O que sustenta o posicionamento?", [
            "Entregar o que promete, sempre",
            "Repetir a frase bem alto",
            "Ter o maior cartaz",
          ]),
        ],
      },
      {
        title: "Mapa de posicionamento",
        summary: [
          "Dois eixos que importam ao cliente, por exemplo preço e rapidez.",
          "Ponha você e os concorrentes. Procure o espaço vazio.",
          "Espaço vazio pode ser chance ou falta de interesse: teste.",
        ],
        questions: [
          list("Para que serve o mapa?", [
            "Ver onde cada marca está e o espaço livre",
            "Achar o caminho mais curto até a loja",
            "Calcular os impostos",
          ]),
          cards("Quantos eixos ele tem?", ["2", "7", "1"]),
          list("Que eixos escolher?", [
            "Os que pesam na escolha do cliente",
            "Os que nos deixam em primeiro lugar",
            "Quaisquer dois",
          ]),
          cards(
            "Quem é o mais rápido?\nOpção     | Preço | Espera\nCantina   | 5     | 10 min\nRua       | 7     | 15 min\nRecreioJá | 6     | 2 min",
            ["RecreioJá", "Cantina", "Rua"],
          ),
          cards(
            "Quem é o mais barato?\nOpção     | Preço | Espera\nCantina   | 5     | 10 min\nRua       | 7     | 15 min\nRecreioJá | 6     | 2 min",
            ["Cantina", "RecreioJá", "Rua"],
          ),
          list(
            "A RecreioJá é mais rápida e custa R$ 1 a mais. Qual posicionamento combina?",
            [
              "O mais rápido, por um pouco mais",
              "O mais barato de todos na escola",
              "O mais tradicional",
            ],
          ),
          list("Há um canto vazio: caro e lento. É oportunidade?", [
            "Não, ninguém quer isso",
            "Sim, está livre",
            "Sim, e sem rivais",
          ]),
          list("Trazer lanche de casa também entra no mapa?", [
            "Sim, é o que muitos já fazem",
            "Não, só entram empresas abertas",
            "Não, é de graça",
          ]),
          list("Um rival novo ficou no mesmo ponto que você. O que fazer?", [
            "Reforçar ou achar outro diferencial",
            "Fingir que ele não existe",
            "Copiar o cartaz e as cores que ele usa",
          ]),
          list("O mapa foi feito só com opinião da equipe. O que falta?", [
            "Saber como o cliente vê cada opção",
            "Mais cores para cada marca",
            "Um terceiro concorrente",
          ]),
        ],
      },
      {
        title: "Escrever o posicionamento",
        summary: [
          "Modelo: Para [público], [marca] é a [categoria] que [diferença], porque [prova].",
          "É um guia interno: orienta a propaganda, não é a propaganda.",
          "Confira: é verdade? importa? é diferente?",
        ],
        questions: [
          list(
            "Qual parte é o público?\nPara alunos do integral,\na RecreioJá é a reserva de\nlanche mais rápida, porque\nreduz a espera a 2 minutos.",
            ["Alunos do integral", "Reserva de lanche", "2 minutos"],
          ),
          list(
            "Qual parte é a prova?\nPara alunos do integral,\na RecreioJá é a reserva de\nlanche mais rápida, porque\nreduz a espera a 2 minutos.",
            [
              "Reduz a espera a 2 minutos",
              "Alunos do integral",
              "É a reserva de lanche mais rápida",
            ],
          ),
          list(
            "Qual parte é a categoria?\nPara alunos do integral,\na RecreioJá é a reserva de\nlanche mais rápida, porque\nreduz a espera a 2 minutos.",
            ["Reserva de lanche", "Alunos do integral", "A espera"],
          ),
          list("Para que serve a frase de posicionamento?", [
            "Para guiar a equipe",
            "Para o verso da camisa",
            "Para o rival",
          ]),
          list("Quais são as três conferências?", [
            "É verdade, importa e é diferente?",
            "É longa, é nova e é azul?",
            "É cara, é rara e é clara?",
          ]),
          list('"A melhor opção para todos." O que falha?', [
            "Não diz para quem nem por quê",
            "Diz coisas demais em pouco espaço",
            "Não tem verbo",
          ]),
          list('"Usamos o melhor servidor." Falha em qual conferência?', [
            "Importa ao cliente?",
            "É verdade ou mentira?",
            "Nenhuma",
          ]),
          cards('"Aceitamos dinheiro." Falha em qual conferência?', [
            "É diferente?",
            "É verdade?",
            "Nenhuma",
          ]),
          list("O posicionamento orienta o quê?", [
            "Nome, cores, voz e anúncios",
            "Só o horário de abrir",
            "Só o salário",
          ]),
          list("Quando rever a frase?", [
            "Quando o mercado ou o cliente mudar",
            "Toda segunda-feira de manhã",
            "Nunca, é para sempre",
          ]),
        ],
      },
    ],
  },
  {
    title: "Unidade 11 · Planejamento estratégico",
    description: "Aulas 19 e 20",
    goal: "Definir rumo, metas e ações com prazo e responsável.",
    lessons: [
      {
        title: "Missão, visão e valores",
        summary: [
          "Missão: por que existimos. Visão: aonde queremos chegar. Valores: como agimos.",
          "Servem para decidir, não para enfeitar a parede.",
          "Teste: isso nos ajuda a dizer não?",
        ],
        questions: [
          cards('"Devolver o recreio aos alunos." O que é?', [
            "Missão",
            "Visão",
            "Valor",
          ]),
          cards('"Estar em 50 escolas do Ceará até 2030." O que é?', [
            "Visão",
            "Missão",
            "Valor",
          ]),
          cards('"Cumprimos o que prometemos." O que é?', [
            "Valor",
            "Visão",
            "Missão",
          ]),
          list("Para que servem os valores?", [
            "Guiar atitudes nas decisões difíceis",
            "Preencher o espaço vazio no rodapé do site",
            "Calcular o preço",
          ]),
          list("Proposta: vender os dados dos alunos. O que ajuda a recusar?", [
            "Os valores da empresa",
            "O fluxo de caixa",
            "O nome da marca",
          ]),
          list("Qual visão está clara?", [
            "Atender 10 escolas até dezembro de 2028",
            "Ser a maior e a melhor de todas",
            "Crescer sempre mais e mais",
          ]),
          list("Missão copiada de outra empresa. Qual é o problema?", [
            "Não guia as nossas decisões",
            "Fica curta demais para a parede",
            "Não tem problema",
          ]),
          cards("Quem deve conhecer a missão?", [
            "Toda a equipe",
            "Só o fundador",
            "Só o cliente",
          ]),
          list("A visão pode mudar?", [
            "Sim, quando o cenário mudar",
            "Não, é lei",
            "Não, nem uma vírgula sequer",
          ]),
          list("Escreveu os valores e age ao contrário. O que ocorre?", [
            "Perde a confiança",
            "Fortalece a marca",
            "Nada",
          ]),
        ],
      },
      {
        title: "Metas SMART",
        summary: [
          "Específica, Mensurável, Alcançável, Relevante e com Tempo definido.",
          "Meta diz o que e quando. Ação diz como.",
          "Poucas metas: 2 ou 3 por período.",
        ],
        questions: [
          list("O que o M de SMART pede?", [
            "Que dê para medir",
            "Que seja máxima",
            "Que seja mensal",
          ]),
          cards("O que o T de SMART pede?", [
            "Um prazo",
            "Uma tecnologia",
            "Um teste",
          ]),
          list("Qual meta é SMART?", [
            "Ter 80 reservas por semana até 30 de junho",
            "Ter muitas reservas o mais rápido possível",
            "Ser referência em reservas de lanche",
          ]),
          list('"Melhorar o atendimento." O que falta?', [
            "Número e prazo",
            "Uma palavra bonita",
            "O nome do gerente",
          ]),
          cards(
            '"1 milhão de reservas em uma escola de 300." Qual letra falha?',
            ["A, de alcançável", "M, de mensurável", "T, de tempo"],
          ),
          cards(
            '"Ter 10 mil seguidores", mas o que falta é cantina. Qual letra falha?',
            ["R, de relevante", "T, de tempo", "M, de mensurável"],
          ),
          cards(
            "Hoje são 50 reservas por semana. A meta é subir 20%. Quantas?",
            ["60", "70", "52"],
          ),
          cards("A meta era 60, e fez 48. Quanto da meta alcançou?", [
            "80%",
            "48%",
            "12%",
          ]),
          cards('"Visitar 5 cantinas nesta semana." É meta ou ação?', [
            "Ação",
            "Visão",
            "Valor",
          ]),
          cards("Quantas metas ter por período?", ["2 ou 3", "25", "Nenhuma"]),
        ],
      },
      {
        title: "Fazer o plano",
        summary: [
          "1. Onde estamos (SWOT). 2. Aonde vamos (metas). 3. Como (ações). 4. Quem, quando, quanto. 5. Acompanhar.",
          "Uma página basta.",
          "Plano parado na gaveta não vale.",
        ],
        questions: [
          list("Qual é o primeiro passo do plano?", [
            "Ver onde estamos",
            "Comprar os equipamentos",
            "Escolher o slogan",
          ]),
          cards("Qual ferramenta mostra onde estamos?", [
            "SWOT",
            "Pitch",
            "Tipografia",
          ]),
          cards("O que vem depois das metas?", [
            "As ações",
            "O Demo Day",
            "O nome",
          ]),
          list("O que toda ação precisa ter?", [
            "Responsável, prazo e custo",
            "Título, subtítulo e foto",
            "Cor, forma e som",
          ]),
          cards(
            "O que falta?\nAção: visitar cantinas\nQuem: Bia\nQuanto: R$ 20",
            ["Quando", "Quem", "O quê"],
          ),
          cards(
            "O que falta?\nAção: gravar 3 vídeos\nQuando: até sexta\nQuanto: R$ 0",
            ["Quem", "Quando", "Quanto"],
          ),
          list("Meta: 5 cantinas. Qual ação leva a ela?", [
            "Fazer 15 visitas com demonstração",
            "Trocar a cor do perfil da marca",
            "Esperar que elas liguem",
          ]),
          cards(
            "De cada 3 visitas, 1 cantina aceita. Quantas visitas para fechar 5?",
            ["15", "5", "8"],
          ),
          cards("Tamanho bom para o plano da equipe?", [
            "Uma página",
            "120 páginas",
            "Uma palavra",
          ]),
          list("O que faz o plano funcionar?", [
            "Acompanhar e ajustar toda semana",
            "Imprimir em papel de qualidade",
            "Guardar em segredo",
          ]),
        ],
      },
      {
        title: "Acompanhar e ajustar",
        summary: [
          "Indicador: número que mostra se a meta anda. Escolha poucos.",
          "Métrica de vaidade parece boa e não ajuda a decidir: curtidas, visitas.",
          "Semáforo: verde, no rumo. Amarelo, atenção. Vermelho, agir.",
        ],
        questions: [
          list("O que é um indicador?", [
            "Número que mostra o andamento da meta",
            "Dedo que aponta para o quadro",
            "Pessoa que indica clientes",
          ]),
          list("O que é métrica de vaidade?", [
            "Parece boa, mas não ajuda a decidir",
            "Mede se o logotipo da empresa é bonito",
            "Conta os erros do sistema",
          ]),
          list("Qual destas costuma ser de vaidade?", [
            "Número de curtidas",
            "Reservas pagas",
            "Clientes que voltam",
          ]),
          list("Qual indicador serve para a meta de reservas?", [
            "Reservas por semana",
            "Número de reuniões",
            "Seguidores",
          ]),
          list(
            "Meta de 60 na semana 4. Na semana 2, estamos com 20. Qual sinal?",
            [
              "Amarelo ou vermelho, é preciso agir",
              "Verde, está tudo no rumo certo",
              "Não dá para saber nada",
            ],
          ),
          cards("Semanas: 20, 28, 35, 44. O que os números mostram?", [
            "Crescimento",
            "Queda",
            "Estabilidade",
          ]),
          list("A ação foi feita e a meta não andou. O que fazer?", [
            "Trocar a ação",
            "Trocar o número no relatório",
            "Repetir para sempre",
          ]),
          list("A meta foi batida na metade do prazo. O que fazer?", [
            "Rever para cima, com cuidado",
            "Parar de trabalhar até o fim",
            "Achar que o número está errado",
          ]),
          list("Com que frequência olhar os números?", [
            "Toda semana",
            "A cada cinco anos",
            "Só no Demo Day",
          ]),
          list("Relatório com 40 indicadores. O que fazer?", [
            "Ficar com os que ajudam a decidir",
            "Criar mais 10 para completar",
            "Não ler nenhum",
          ]),
        ],
      },
    ],
  },
  {
    title: "Unidade 12 · Branding",
    description: "Aula 21",
    goal: "Entender o que é marca e por que ela vale tanto.",
    lessons: [
      {
        title: "O que é branding",
        summary: [
          "Branding: construir e cuidar da marca em cada contato com o cliente.",
          "Marca é o que as pessoas sentem e lembram. Logotipo é só um sinal dela.",
          "Tudo comunica: atendimento, embalagem, atraso, mensagem.",
        ],
        questions: [
          list("O que é branding?", [
            "Construir e cuidar da marca",
            "Desenhar e imprimir o logotipo",
            "Imprimir cartões",
          ]),
          list("Marca e logotipo são iguais?", [
            "Não, o logotipo é só um sinal da marca",
            "Sim, a marca é o desenho no cartaz",
            "Sim, quando tem cor",
          ]),
          list("O que é a marca, na prática?", [
            "O que as pessoas sentem e lembram",
            "O carimbo que vem na embalagem",
            "O número do CNPJ",
          ]),
          list("Atendente grosseiro afeta a marca?", [
            "Sim, todo contato comunica",
            "Não, só o logo comunica",
            "Não, isso é com o RH",
          ]),
          list("Quem define a marca no final?", [
            "A percepção do cliente",
            "A vontade de quem desenhou",
            "A gráfica",
          ]),
          list("Trocar só o logotipo resolve uma fama ruim?", [
            "Não, é preciso mudar a experiência",
            "Sim, o cliente esquece na hora",
            "Sim, se for mais moderno",
          ]),
          list("Qual é um ponto de contato da RecreioJá?", [
            "A mensagem de confirmação",
            "O código do servidor",
            "A senha do roteador",
          ]),
          cards("O lanche atrasou e ninguém avisou. O que a marca comunicou?", [
            "Descuido",
            "Rapidez",
            "Luxo",
          ]),
          list("Branding é só para empresa grande?", [
            "Não, um negócio de bairro também tem marca",
            "Sim, os pequenos não têm clientes fiéis",
            "Sim, a lei define assim",
          ]),
          list("Quando começa o branding?", [
            "Desde o primeiro contato com o cliente",
            "Quando contrata uma agência famosa",
            "Depois que a empresa ganha o primeiro milhão",
          ]),
        ],
      },
      {
        title: "Por que a marca importa",
        summary: [
          "Marca forte: é lembrada, passa confiança, cobra melhor e é indicada.",
          "Constrói-se devagar e se perde depressa.",
          "Consistência: mesma promessa, mesmo jeito, sempre.",
        ],
        questions: [
          list("Qual é um benefício da marca forte?", [
            "O cliente confia antes de testar",
            "Não precisa mais cuidar da qualidade",
            "Fica livre de concorrentes",
          ]),
          list(
            "Dois cafés iguais, um de marca conhecida, mais caro. Por que alguém paga?",
            [
              "Confiança e significado",
              "Falta de opção na cidade",
              "Erro de conta",
            ],
          ),
          list("O que mais constrói uma marca?", [
            "Cumprir a promessa muitas vezes",
            "Um único anúncio muito caro",
            "Mudar tudo todo mês",
          ]),
          list("O que é consistência de marca?", [
            "Manter o mesmo jeito em todo contato",
            "Usar uma cola mais forte no cartaz",
            "Repetir o mesmo post todos os dias",
          ]),
          cards(
            "Perfil divertido, e-mail frio e cartaz confuso. O que falta?",
            ["Consistência", "Mais canais", "Outro logotipo"],
          ),
          list("Erro público da empresa. O que protege a marca?", [
            "Assumir, resolver e explicar",
            "Apagar os comentários",
            "Culpar o cliente",
          ]),
          list('"Marca se constrói devagar e se perde rápido." Por quê?', [
            "Confiança leva tempo e quebra fácil",
            "O registro vence toda semana",
            "O logotipo desbota",
          ]),
          list(
            "Cliente defende a marca nas redes sem ganhar nada. O que é isso?",
            ["Fã da marca", "Funcionário secreto", "Propaganda paga"],
          ),
          list("Marca conhecida por algo ruim é forte?", [
            "É lembrada, mas afasta clientes",
            "Sim, o que vale é aparecer",
            "Sim, vende mais",
          ]),
          list("Como medir a marca de forma simples?", [
            "Perguntar do que lembram quando ouvem o nome",
            "Contar as cores que há no logotipo novo",
            "Pesar a embalagem",
          ]),
        ],
      },
      {
        title: "Definir a essência da marca",
        summary: [
          "Propósito, promessa, personalidade e valores.",
          "Exercício: se a marca fosse uma pessoa, como seria?",
          "Escolha 3 palavras e use em tudo.",
        ],
        questions: [
          list("O que é a promessa da marca?", [
            "O que o cliente sempre pode esperar",
            "Um voto que a equipe faz no começo do ano",
            "O desconto do mês",
          ]),
          list("O que é a personalidade da marca?", [
            "O jeito de ser, como o de uma pessoa",
            "A pessoa que é a dona da empresa e aparece",
            "O documento de identidade",
          ]),
          list("Quais 3 palavras combinam com a RecreioJá?", [
            "Rápida, alegre e confiável",
            "Luxuosa, séria e distante",
            "Antiga, lenta e misteriosa",
          ]),
          list("Por que só 3 palavras?", [
            "Foco: fica fácil lembrar e usar",
            "O papel é muito pequeno",
            "A quarta palavra é paga",
          ]),
          list('"Inovadora, de qualidade e comprometida." Qual é o problema?', [
            "Serve para qualquer empresa",
            "São palavras compridas demais",
            "São curtas demais",
          ]),
          list('A marca é "alegre". Qual mensagem combina?', [
            "Bora! Seu lanche já está saindo",
            "Prezado, seu pedido foi processado",
            "Solicitação nº 482 deferida",
          ]),
          list('A marca é "confiável". Qual atitude combina?', [
            "Avisar antes se houver atraso",
            "Prometer e ver depois",
            "Sumir quando há problema",
          ]),
          list("Se a marca fosse uma pessoa: para que serve esse exercício?", [
            "Achar o jeito de falar e agir",
            "Escolher quem será o garoto-propaganda",
            "Dar um RG para a empresa",
          ]),
          list("O propósito vai além de quê?", [
            "De ganhar dinheiro",
            "De ajudar o cliente",
            "De existir",
          ]),
          list("Definida a essência, o que vem depois?", [
            "Nome, visual e voz",
            "Fechar a empresa",
            "Contar os clientes",
          ]),
        ],
      },
    ],
  },
  {
    title: "Unidade 13 · Naming",
    description: "Aula 22",
    goal: "Criar, escolher e proteger o nome do produto.",
    lessons: [
      {
        title: "O que é naming",
        summary: [
          "Naming: processo de criar o nome de uma marca ou produto.",
          "Bom nome: curto, fácil de falar, escrever e lembrar, e disponível.",
          "Nome não salva produto ruim, mas ajuda ou atrapalha.",
        ],
        questions: [
          list("O que é naming?", [
            "Processo de criar nomes de marca",
            "Lista com os nomes da turma toda",
            "Assinatura do contrato",
          ]),
          list("Qual é uma qualidade de um bom nome?", [
            "Fácil de falar e lembrar",
            "Difícil, para parecer importante",
            "Ter mais de cinco palavras",
          ]),
          list(
            "Teste do telefone: a pessoa ouve e escreve certo. O que ele testa?",
            ["Se o nome é fácil", "Se o celular funciona", "Se a linha é cara"],
          ),
          list('"Xptzlanchxs". Qual é o problema?', [
            "Ninguém sabe falar nem escrever",
            "É curto demais para uma marca",
            "Já está registrado",
          ]),
          list("Por que o nome precisa estar disponível?", [
            "Outro pode já ter o direito de usá-lo",
            "Porque nomes acabam em dezembro",
            "Para caber no cartaz",
          ]),
          list("O nome sozinho garante o sucesso?", [
            "Não, mas pode ajudar ou atrapalhar",
            "Sim, o nome é o que mais importa em tudo",
            "Sim, se for em inglês",
          ]),
          list('Nome que limita: "Só Coxinha". E se vender suco?', [
            "O nome atrapalha crescer",
            "O nome ajuda a vender suco",
            "Não muda nada",
          ]),
          list(
            "O nome significa um palavrão em outra língua. Quando isso pesa?",
            [
              "Se pretende atender quem fala essa língua",
              "Nunca, porque aqui só se fala português mesmo",
              "Só na segunda-feira",
            ],
          ),
          list("Quem deve testar o nome?", [
            "Pessoas do público",
            "Só quem inventou",
            "O concorrente",
          ]),
          list("Qual destes é mais fácil de lembrar?", [
            "RecreioJá",
            "Sistema Integrado de Lanches",
            "SRLEF 2.0",
          ]),
        ],
      },
      {
        title: "Tipos de nome",
        summary: [
          "Descritivo: diz o que faz. Sugestivo: dá uma ideia. Inventado: palavra nova. Fundador: nome de gente. Sigla.",
          "Descritivo explica rápido, mas é difícil de proteger.",
          "Inventado é único, mas precisa ser explicado.",
        ],
        questions: [
          cards('"Padaria Pão Quente." Qual tipo?', [
            "Descritivo",
            "Inventado",
            "Sigla",
          ]),
          cards('"Oficina do Seu Chico." Qual tipo?', [
            "De fundador",
            "Sigla",
            "Inventado",
          ]),
          cards('"Zumbra", para um app de música. Qual tipo?', [
            "Inventado",
            "Descritivo",
            "De fundador",
          ]),
          cards('"RecreioJá" dá a ideia de rapidez no recreio. Qual tipo?', [
            "Sugestivo",
            "De fundador",
            "Sigla",
          ]),
          cards('"CTB Lanches." Qual tipo?', [
            "Sigla",
            "Sugestivo",
            "De fundador",
          ]),
          list("Qual é a vantagem do descritivo?", [
            "O cliente entende na hora o que é",
            "É o mais fácil de proteger por lei",
            "Nunca é parecido com outro",
          ]),
          list("Qual é a dificuldade do inventado?", [
            "É preciso explicar o que é",
            "Já existe em todo dicionário",
            "É longo por natureza",
          ]),
          list("Qual é o problema das siglas para quem começa?", [
            "Ninguém sabe o que significam",
            "São proibidas para empresas novas",
            "São compridas demais",
          ]),
          list('"Lanchonete da Escola" como marca. Qual é a dificuldade?', [
            "É comum, difícil de proteger",
            "É muito original e ninguém entende",
            "É difícil de falar",
          ]),
          list("Nome do fundador e a empresa é vendida. O que pode ocorrer?", [
            "O nome segue com a marca",
            "A pessoa muda de nome",
            "A empresa fecha",
          ]),
        ],
      },
      {
        title: "Criar o nome passo a passo",
        summary: [
          "1. Essência em 3 palavras. 2. Brainstorming de 50 nomes. 3. Cortar para 5. 4. Testar. 5. Verificar. 6. Escolher.",
          "Técnicas: juntar palavras, cortar sílabas, usar outra língua, metáfora.",
          "Durma uma noite antes de decidir.",
        ],
        questions: [
          list("Na hora de criar o nome, de onde partir?", [
            "Da essência da marca",
            "Do nome do rival",
            "Do tamanho do cartaz",
          ]),
          cards("Quantos nomes gerar no começo?", ["Uns 50", "Só 1", "Nenhum"]),
          cards('"Recreio" + "Já". Qual técnica?', [
            "Juntar palavras",
            "Metáfora",
            "Cortar sílabas",
          ]),
          cards('"Informática" virou "Info". Qual técnica?', [
            "Cortar sílabas",
            "Juntar palavras",
            "Metáfora",
          ]),
          cards(
            '"Beija-Flor", para um serviço de entregas leves. Qual técnica?',
            ["Metáfora", "Sigla", "Fundador"],
          ),
          list("Como cortar de 50 para 5?", [
            "Usando critérios combinados antes",
            "Sorteando na frente da turma",
            "Pela ordem em que surgiram",
          ]),
          list("Como testar os 5?", [
            "Dizer, pedir que repitam e o que imaginam",
            "Perguntar só qual é o mais bonito",
            "Votar entre os três sócios",
          ]),
          cards(
            'Das 20 pessoas, 17 escreveram "RecreioJá" certo após ouvir. Quanto é?',
            ["85%", "17%", "20%"],
          ),
          list(
            "As pessoas acharam que o nome era de um parque. O que isso indica?",
            [
              "O nome passa a ideia errada",
              "O nome está aprovado por todos",
              "O teste foi inútil",
            ],
          ),
          list("Por que esperar um dia antes de decidir?", [
            "Ver se ainda parece bom de cabeça fria",
            "O cartório exige um dia inteiro de espera",
            "O nome muda sozinho",
          ]),
        ],
      },
      {
        title: "Verificar e registrar",
        summary: [
          "Veja: busca na internet, redes sociais, domínio (registro.br) e marcas no INPI.",
          "O registro no INPI vale 10 anos e pode ser renovado.",
          "Nome livre na rede social não quer dizer marca livre.",
        ],
        questions: [
          cards("Onde se registra uma marca no Brasil?", [
            "INPI",
            "Detran",
            "IBGE",
          ]),
          cards("Onde se registra um domínio .com.br?", [
            "registro.br",
            "INPI",
            "Correios",
          ]),
          list("Quanto tempo vale o registro da marca?", [
            "10 anos, renováveis",
            "1 ano, sem renovação",
            "Para sempre",
          ]),
          list("O perfil está livre na rede social. A marca está livre?", [
            "Não necessariamente, é preciso buscar no INPI",
            "Sim, uma coisa garante a outra na lei",
            "Sim, se tiver poucos seguidores",
          ]),
          list("O que fazer antes de imprimir 500 embalagens?", [
            "Verificar se o nome pode ser usado",
            "Imprimir logo, para garantir o nome",
            "Pedir desconto na gráfica",
          ]),
          cards("Marca só com palavras, sem desenho, é chamada de quê?", [
            "Nominativa",
            "Figurativa",
            "Tridimensional",
          ]),
          cards("Marca com nome e desenho juntos é chamada de quê?", [
            "Mista",
            "Nominativa",
            "Invisível",
          ]),
          list("Já existe uma marca quase igual, no mesmo ramo. O que fazer?", [
            "Escolher outro nome",
            "Trocar uma letra e seguir",
            "Usar e torcer",
          ]),
          list(
            "Uma empresa de tratores usa o mesmo nome. O que isso pode significar?",
            [
              "Ramos diferentes às vezes podem conviver",
              "É sempre permitido copiar qualquer nome",
              "O INPI errou",
            ],
          ),
          list("Dúvida séria sobre o registro. Quem procurar?", [
            "O INPI ou um profissional da área",
            "O comentário mais curtido de um vídeo sobre isso",
            "O dono da gráfica",
          ]),
        ],
      },
    ],
  },
  {
    title: "Unidade 14 · Identidade visual",
    description: "Aulas 23 a 25",
    goal: "Escolher cores, letras e elementos visuais que combinam com a marca.",
    lessons: [
      {
        title: "Cores da marca",
        summary: [
          "A cor ajuda a reconhecer e passa uma sensação, que varia com a cultura.",
          "Uma principal, uma de apoio e neutras. Anote o código HEX.",
          "Compare com os rivais: ser da mesma cor confunde.",
        ],
        questions: [
          list("Para que serve a cor na identidade?", [
            "Reconhecer a marca e passar uma sensação",
            "Deixar o arquivo do logotipo muito mais leve",
            "Aumentar o preço",
          ]),
          cards("Quantas cores principais?", ["1 ou 2", "9", "Nenhuma"]),
          list("Por que anotar o código da cor?", [
            "Para usar sempre a mesma",
            "Para esconder da concorrência",
            "Para a cor ficar forte",
          ]),
          list("Azulzinho no cartaz, roxo no perfil. O que faltou?", [
            "Definir o código da cor",
            "Usar mais papel",
            "Trocar de rede social",
          ]),
          list("A marca é alegre e rápida. Qual paleta combina?", [
            "Laranja com amarelo e branco",
            "Preto com cinza-escuro",
            "Bege com marrom",
          ]),
          list("Todos os rivais são vermelhos. O que considerar?", [
            "Outra cor, para se destacar",
            "O mesmo vermelho, para enganar",
            "Nenhuma cor",
          ]),
          list("A cor significa o mesmo em todo o mundo?", [
            "Não, muda com a cultura",
            "Sim, em todos os países",
            "Sim, na internet",
          ]),
          list("Texto amarelo-claro em fundo branco. Qual é o problema?", [
            "Pouco contraste, difícil de ler",
            "Contraste demais, dói nos olhos de quem lê",
            "Cor cara",
          ]),
          list("O que testar antes de decidir a paleta?", [
            "Como fica no celular, no papel e em preto e branco",
            "Só como fica no computador de quem desenhou",
            "Se o sócio gosta",
          ]),
          list("A cor favorita do líder é roxo. É um bom motivo?", [
            "Não, importa a marca e o público",
            "Sim, o líder sempre decide",
            "Sim, roxo é barato",
          ]),
        ],
      },
      {
        title: "Tipografia da marca",
        summary: [
          "Letra também fala: serifa parece tradicional, sem serifa parece moderna, manuscrita parece pessoal.",
          "Uma para títulos, uma para textos.",
          "Precisa ser legível, ter acentos e licença de uso.",
        ],
        questions: [
          list("O que é tipografia?", [
            "Escolha e uso das letras",
            "Máquina de xerox",
            "Tipo de papel usado no cartaz",
          ]),
          cards("Letra sem serifa costuma parecer o quê?", [
            "Moderna e limpa",
            "Antiga e formal",
            "Escrita à mão",
          ]),
          cards("Letra com serifa costuma parecer o quê?", [
            "Tradicional",
            "Infantil",
            "Digital",
          ]),
          list(
            "Doceria artesanal quer um ar pessoal no título. Qual letra testar?",
            [
              "Manuscrita legível",
              "Letra de placa de trânsito",
              "Letra de código",
            ],
          ),
          list("No texto longo da doceria, qual letra usar?", [
            "Uma letra simples de ler",
            "A mesma manuscrita",
            "Só maiúsculas",
          ]),
          cards("Quantas famílias usar?", ["2", "8", "Uma por palavra"]),
          list('A letra escolhida não tem "ç" nem "ã". O que fazer?', [
            "Escolher outra",
            "Escrever sem acento",
            "Desenhar à mão cada um",
          ]),
          list('Fonte "grátis só para uso pessoal". Pode usar na marca?', [
            "Não, é preciso licença comercial",
            "Sim, porque grátis vale para tudo",
            "Sim, se ninguém vir",
          ]),
          list("Onde achar fontes com licença aberta?", [
            "Google Fonts",
            "Sites de cópia pirata",
            "Bloco de Notas",
          ]),
          list("Como testar se é legível?", [
            "Ver pequena, de longe e no celular",
            "Ver só no tamanho máximo do computador",
            "Ver de olhos fechados",
          ]),
        ],
      },
      {
        title: "Logotipo e símbolo",
        summary: [
          "Bom logo: simples, legível, único, funciona pequeno e em uma cor.",
          "Tipos: só letras, só símbolo, ou os dois.",
          "Teste: no ícone de 32 pixels ainda dá para reconhecer?",
        ],
        questions: [
          list("Qual é a qualidade mais importante de um logo?", [
            "Ser simples e reconhecível",
            "Ter muitos detalhes e cores",
            "Usar todas as cores",
          ]),
          cards(
            "Um logo com 12 figuras e 5 cores. O que ocorre no ícone do celular?",
            ["Vira um borrão", "Fica mais claro", "Ganha destaque"],
          ),
          list("Por que testar em uma cor só?", [
            "Pode ser carimbo, bordado ou nota",
            "Porque a tinta colorida acabou",
            "Porque preto é obrigatório",
          ]),
          cards(
            "Logo da RecreioJá: relógio com mordida de lanche. O que comunica?",
            ["Tempo e comida", "Luxo e silêncio", "Esporte e música"],
          ),
          list("Copiar o logo famoso mudando a cor é aceitável?", [
            "Não, é cópia e confunde o cliente",
            "Sim, a cor já muda tudo",
            "Sim, no projeto da escola vai ao ar",
          ]),
          list("Símbolo sem o nome serve melhor para quem?", [
            "Marca já conhecida",
            "Marca que nasceu ontem",
            "Nenhuma",
          ]),
          list("Uma marca que nasceu agora deve usar o quê?", [
            "Símbolo com o nome",
            "Só o símbolo, sem nome",
            "Nada",
          ]),
          cards("Em que formato guardar o logo original?", [
            "Vetor, como SVG",
            "Foto da tela",
            "Arquivo de áudio",
          ]),
          list("Uma ferramenta de IA gerou o logo. O que conferir?", [
            "Se é parecido com outro e se pode usar",
            "Se foi feito em menos de um segundo",
            "Nada, é sempre original",
          ]),
          list("O logo fica esticado no cartaz. O que está errado?", [
            "A proporção foi alterada",
            "A cor foi alterada",
            "O cartaz é grande",
          ]),
        ],
      },
      {
        title: "Elementos visuais",
        summary: [
          "Ícones, fotos, ilustrações, formas, texturas e o jeito de usar cada um.",
          "Mesmo estilo em todos: traço, cor, tipo de foto.",
          "Moodboard: quadro de referências para combinar o estilo.",
        ],
        questions: [
          list("O que são elementos visuais?", [
            "Ícones, fotos, formas e ilustrações",
            "Os botões do teclado",
            "Só o logotipo e o texto do contrato",
          ]),
          list("O que faz os elementos parecerem da mesma marca?", [
            "Seguir o mesmo estilo",
            "Ter o mesmo peso em KB",
            "Ser do mesmo autor",
          ]),
          list("Ícone 3D, outro em linha e outro em aquarela. O que falta?", [
            "Unidade de estilo",
            "Mais um estilo",
            "Uma foto",
          ]),
          list("O que é um moodboard?", [
            "Quadro de referências de estilo",
            "Quadro com os horários da equipe",
            "Placa de som",
          ]),
          list("Fotos da RecreioJá: qual estilo combina?", [
            "Alunos reais sorrindo no recreio, com autorização",
            "Executivos de terno em uma sala de reunião",
            "Prato de restaurante de luxo",
          ]),
          list("Foto de colegas no perfil da marca. O que é preciso?", [
            "Autorização, e dos responsáveis se menor",
            "Só marcar o nome de cada um deles",
            "Nada, é foto da escola",
          ]),
          list("Uma forma arredondada repetida nas peças ajuda em quê?", [
            "Reconhecer a marca sem ver o logo",
            "Economizar papel na impressão",
            "Evitar o uso de texto",
          ]),
          list("Foto de banco de imagens. O que conferir?", [
            "A licença",
            "A idade da câmera",
            "O nome do fotógrafo rival",
          ]),
          list(
            "Todas as peças prontas, e uma parece de outra empresa. O que fazer?",
            ["Refazer essa peça", "Refazer as outras", "Publicar assim"],
          ),
          list(
            "O que ajuda pessoas diferentes a criarem peças iguais no estilo?",
            [
              "Um guia da marca com exemplos",
              "A memória de quem criou",
              "Uma votação por peça",
            ],
          ),
        ],
      },
      {
        title: "Guia da marca",
        summary: [
          "Uma ou duas páginas: logo, cores, letras, elementos, voz e exemplos de certo e errado.",
          "Serve para qualquer pessoa da equipe usar igual.",
          "Atualize quando a marca mudar.",
        ],
        questions: [
          list("O que é o guia da marca?", [
            "Documento com as regras de uso",
            "Contrato assinado com o cliente",
            "Lista de preços",
          ]),
          list("O que ele traz?", [
            "Logo, cores, letras, voz e exemplos",
            "Senhas, salários e contratos",
            "Só a história do fundador",
          ]),
          list("Por que mostrar o uso errado?", [
            "Evita repetir erros comuns",
            "Completa a página que sobrou",
            "Diverte quem está lendo o guia",
          ]),
          list("Qual regra é clara?", [
            "Laranja #F97316 só em botões e títulos",
            "Usar laranja quando ficar legal",
            "Usar cores alegres",
          ]),
          list("Qual é um uso errado do logo?", [
            "Esticar ou mudar as cores",
            "Usar no tamanho certo",
            "Deixar espaço em volta",
          ]),
          list("Tamanho mínimo do logo: por que definir?", [
            "Abaixo disso não dá para ler",
            "Para gastar mais tinta",
            "Para cobrar mais",
          ]),
          list("Um parceiro vai usar o seu logo. O que enviar?", [
            "O arquivo e o guia",
            "Uma foto do cartaz",
            "Só o nome por mensagem",
          ]),
          cards("Quantas páginas para um negócio pequeno?", [
            "1 ou 2",
            "200",
            "Nenhuma",
          ]),
          list("A marca mudou a cor principal. O que atualizar?", [
            "O guia e todas as peças",
            "Só a próxima postagem",
            "Só o guia, em segredo",
          ]),
          list("Quem deve seguir o guia?", [
            "Todos que criam algo da marca",
            "Só quem entrou agora",
            "Só o designer que criou o logo",
          ]),
        ],
      },
    ],
  },
  {
    title: "Unidade 15 · Voz da marca e brand persona",
    description: "Aulas 26 a 28",
    goal: "Definir como a marca fala e quem ela seria se fosse uma pessoa.",
    lessons: [
      {
        title: "Voz e tom",
        summary: [
          "Voz: o jeito de falar, sempre o mesmo. Tom: muda com a situação.",
          "Uma pessoa divertida fica séria em um velório: a voz é a mesma, o tom muda.",
          "Voz combina com o público e com a essência.",
        ],
        questions: [
          list("O que é a voz da marca?", [
            "O jeito constante de falar",
            "O locutor do rádio",
            "O volume do áudio nos vídeos",
          ]),
          list("O que é o tom?", [
            "A voz ajustada à situação",
            "A cor usada nas letras do texto",
            "O tom de pele",
          ]),
          list("O que não muda?", ["A voz", "O tom", "Os dois mudam sempre"]),
          list("Lanche atrasou. Qual tom usar?", [
            "Sério e prestativo",
            "Piada com o atraso",
            "Eufórico",
          ]),
          cards("O aluno fez a 10ª reserva. Qual tom usar?", [
            "Animado",
            "Fúnebre",
            "Jurídico",
          ]),
          list(
            "Marca de voz jovem fala com a Dona Célia sobre contrato. O que ajustar?",
            [
              "O tom, mais claro e direto",
              "O nome da empresa",
              "A idade da Dona Célia",
            ],
          ),
          cards(
            'A marca usa "tu" em um texto e "Vossa Senhoria" em outro. O que falta?',
            ["Uma voz definida", "Um dicionário", "Mais textos"],
          ),
          list("Por que a voz importa?", [
            "O cliente reconhece e cria confiança",
            "O texto fica mais comprido e formal",
            "O vídeo carrega rápido",
          ]),
          list("Hospital fazendo piada sobre doença. O que há?", [
            "Voz que não combina com o contexto",
            "Boa ideia para ganhar seguidores",
            "Tom acolhedor",
          ]),
          list("Como descobrir a voz ideal?", [
            "Ver como o público fala e quem somos",
            "Copiar a marca que tem mais curtidas",
            "Sortear entre três opções",
          ]),
        ],
      },
      {
        title: "Definir a voz da marca",
        summary: [
          'Escolha 3 traços e diga o limite: "divertida, mas não debochada".',
          "Faça uma lista: falamos assim, não falamos assim.",
          "Escreva a mesma mensagem até ficar com a cara da marca.",
        ],
        questions: [
          list('Para que serve "divertida, mas não debochada"?', [
            "Mostrar o limite do traço",
            "Confundir quem escreve os textos",
            "Encher o guia",
          ]),
          list('Qual mensagem é "direta, mas não grossa"?', [
            "Pedidos até as 9h, tá? Depois não dá tempo",
            "Já avisei mil vezes que é só até as 9h",
            "Talvez, se possível, tente pedir mais cedo",
          ]),
          list('Qual mensagem é "simples, mas não infantil"?', [
            "Reservou? É só retirar no balcão",
            "Oizinho, amiguinho, vem buscar o papá",
            "Proceda à retirada do item",
          ]),
          list(
            "Voz da RecreioJá: rápida, alegre, confiável. Qual confirmação combina?",
            [
              "Reserva feita! Retire às 9h40, sem fila",
              "Sua solicitação encontra-se em análise",
              "Ok",
            ],
          ),
          list("Qual aviso de erro combina com a RecreioJá?", [
            "Ops, acabou a coxinha. Quer bolo?",
            "Erro 404: item inexistente",
            "Você pediu errado",
          ]),
          list('O que põe na lista "não falamos assim"?', [
            "Palavras que não combinam com a marca",
            "Os nomes dos nossos concorrentes",
            "As dúvidas dos clientes",
          ]),
          list("Gíria que só dura um mês. Qual cuidado?", [
            "Envelhece rápido e pode soar forçada",
            "Precisa ser registrada em cartório",
            "Nenhum, quanto mais, melhor",
          ]),
          list("Usar emoji em toda palavra causa o quê?", [
            "Cansa e atrapalha a leitura",
            "Deixa mais claro para todos",
            "Aumenta a confiança",
          ]),
          list("Três pessoas respondem clientes. Como manter a mesma voz?", [
            "Exemplos prontos e revisão em grupo",
            "Cada um do seu jeito, é mais natural",
            "Só uma pode falar",
          ]),
          list("Como saber se a voz funcionou?", [
            "A pessoa reconhece a marca sem ver o logo",
            "O texto passa de mil letras e a equipe gosta",
            "Ninguém faz perguntas",
          ]),
        ],
      },
      {
        title: "O que é brand persona",
        summary: [
          "Brand persona: a marca como personagem, com nome, idade, jeito e valores.",
          "Persona do cliente: quem compra. Brand persona: quem fala.",
          "Pode aparecer (mascote) ou só orientar por dentro.",
        ],
        questions: [
          list("O que é brand persona?", [
            "A marca vista como um personagem",
            "O cliente que mais compra",
            "O dono fotografado",
          ]),
          list("Qual é a diferença para a persona do cliente?", [
            "Uma representa quem fala, a outra quem ouve",
            "Nenhuma, muda só o nome em inglês",
            "A brand persona é sempre uma mulher",
          ]),
          list("A brand persona precisa aparecer para o público?", [
            "Não, pode só guiar a equipe",
            "Sim, em todos os cartazes",
            "Sim, com voz e dança",
          ]),
          list("Mascote que responde no perfil. O que é?", [
            "Brand persona visível",
            "Persona do cliente",
            "Concorrente",
          ]),
          list("Davi, 16, quer tempo no recreio. O que ele é?", [
            "Persona do cliente",
            "Brand persona da RecreioJá",
            "Mascote",
          ]),
          list(
            '"Juca, 17, ágil, resolve tudo com bom humor e fala pela RecreioJá." O que é?',
            ["Brand persona", "Persona do cliente", "Funcionário real"],
          ),
          list("Por que ela ajuda nas empresas?", [
            "Dá unidade quando muitos falam pela marca",
            "Substitui todo o atendimento feito por gente",
            "Diminui os impostos",
          ]),
          list("O que a brand persona deve ter?", [
            "Jeito de falar, valores e limites",
            "CPF, RG e uma conta aberta no banco",
            "Só um rosto bonito",
          ]),
          list("A brand persona pode ser igual ao cliente?", [
            "Pode se parecer, mas o papel é outro",
            "Precisa ser igual a ele em absolutamente tudo",
            "É proibido parecer",
          ]),
          list(
            "O público pensa que o Juca é um atendente humano. O que fazer?",
            [
              "Deixar claro que é um personagem",
              "Confirmar que ele é humano",
              "Mudar o nome dele",
            ],
          ),
        ],
      },
      {
        title: "Construir a brand persona",
        summary: [
          "Ficha: nome, idade, profissão, 3 traços, frase típica, o que nunca diria, gostos.",
          "Parta da essência e do público.",
          "Teste com situações: elogio, reclamação, atraso.",
        ],
        questions: [
          list("Para criar a brand persona, de onde partir?", [
            "Da essência da marca e do público",
            "De um famoso da televisão",
            "Do sócio mais bonito",
          ]),
          list("O que é a frase típica?", [
            "Fala que resume o jeito dela",
            "Slogan que o rival mais usa hoje",
            "Lei da empresa",
          ]),
          list("Qual frase o Juca diria?", [
            "Partiu recreio? Seu lanche já te espera!",
            "Informamos que o pedido foi deferido",
            "Não é problema meu, fale com a cantina",
          ]),
          list("O que o Juca nunca diria?", [
            "A culpa é sua, devia ter lido",
            "Já estou vendo isso para você",
            "Boa escolha, saindo quentinho",
          ]),
          list("Um cliente reclama com raiva. Como o Juca responde?", [
            "Entendo. Vou resolver agora e já te aviso",
            "Kkkk calma, é só um lanche, relaxa aí",
            "Não foi comigo",
          ]),
          list('Por que incluir "o que nunca diria"?', [
            "Evita respostas que ferem a marca",
            "Diverte a equipe na reunião",
            "Aumenta o tamanho da ficha dela",
          ]),
          list(
            "Personagem baseado em estereótipo de sotaque ou origem. Qual é o problema?",
            [
              "Ofende e afasta pessoas",
              "Deixa a marca mais regional",
              "Nenhum, todos acham graça",
            ],
          ),
          list(
            "Usar uma pessoa famosa como a sua brand persona, sem pedir. Pode?",
            [
              "Não, é uso indevido da imagem",
              "Sim, porque ela já é uma figura pública",
              "Sim, em posts curtos",
            ],
          ),
          list("A ficha tem 6 páginas e ninguém usa. O que fazer?", [
            "Resumir em uma página com exemplos",
            "Escrever mais 6 páginas",
            "Decorar palavra por palavra",
          ]),
          list("O que faz a persona parecer viva?", [
            "Reagir do mesmo jeito em várias situações",
            "Mudar completamente de jeito a cada postagem nova",
            "Ter muitas roupas",
          ]),
        ],
      },
      {
        title: "Praticar: a marca responde",
        summary: [
          "Leia a situação e escolha a resposta que combina com a marca.",
          "RecreioJá: rápida, alegre e confiável.",
          "Primeiro resolver, depois ser engraçado.",
        ],
        questions: [
          list('Cliente: "Meu lanche veio trocado!" Qual resposta combina?', [
            "Puxa, desculpa! Já vamos trocar. Qual era?",
            "Haha, surpresa! Prove o novo sabor",
            "Verifique seu pedido antes de reclamar",
          ]),
          list('Cliente: "Vocês têm opção sem leite?" Qual resposta combina?', [
            'Temos! Veja os itens com o selo "sem leite"',
            "Não sei, pergunta lá na cantina mesmo",
            "Leite faz bem, experimente",
          ]),
          list(
            'Cliente: "Amei, nunca mais pego fila!" Qual resposta combina?',
            [
              "Que bom! Agora sobra recreio. Até amanhã!",
              "Mensagem recebida. Obrigado pelo contato",
              "Ok",
            ],
          ),
          list('Cliente: "Quanto custa?" Qual resposta combina?', [
            "R$ 1 por reserva, e o lanche é o preço da cantina",
            "Chama no privado que eu te conto o preço",
            "Depende de muitos fatores",
          ]),
          list(
            'Cliente: "Por que ninguém respondeu ontem?" Qual resposta combina?',
            [
              "Desculpa, falhamos. Hoje já resolvo com você",
              "Ontem foi domingo, leia o nosso horário",
              "Você mandou mensagem demais",
            ],
          ),
          list("Comentário com ofensa a outro cliente. O que fazer?", [
            "Seguir as regras: ocultar e avisar",
            "Responder com outra ofensa",
            "Fazer piada com os dois",
          ]),
          list('Um aluno pergunta: "o que o Leo comprou?" Qual resposta?', [
            "Não posso passar informações de outra pessoa",
            "Claro! Ele comprou duas coxinhas e um suco",
            "Pergunta para a irmã dele",
          ]),
          list("A marca errou um preço no cartaz. O que publicar?", [
            "Erramos o preço. O certo é R$ 1. Desculpe",
            "O cartaz está certo, você leu errado",
            "Nada, talvez ninguém note",
          ]),
          list(
            "Tragédia na cidade, e havia um post de piada marcado. O que fazer?",
            [
              "Suspender o post",
              "Publicar mesmo assim",
              "Fazer piada sobre o caso",
            ],
          ),
          list("O que todas as boas respostas têm em comum?", [
            "Resolvem e mantêm o jeito da marca",
            "São longas e cheias de termos",
            "Usam cinco emojis",
          ]),
        ],
      },
    ],
  },
  {
    title: "Unidade 16 · Redes sociais",
    description: "Aulas 29 e 30",
    goal: "Planejar, publicar e medir em Instagram, TikTok e X.",
    lessons: [
      {
        title: "O que é gestão de redes sociais",
        summary: [
          "Gerir: planejar, publicar, conversar, medir e ajustar.",
          "Escolha a rede pelo público, não pela moda.",
          "Regra 80/20: a maior parte ajuda ou diverte, a menor vende.",
        ],
        questions: [
          list("O que é gerir redes sociais?", [
            "Planejar, publicar, conversar e medir",
            "Postar só quando alguém da equipe lembrar",
            "Comprar seguidores",
          ]),
          list("Como escolher a rede?", [
            "Pelo lugar onde o público está",
            "Pela que tem o ícone mais bonito",
            "Pela mais nova",
          ]),
          list("Pequena equipe e cinco redes ao mesmo tempo. O que ocorre?", [
            "Nenhuma fica bem cuidada",
            "Todas crescem por igual",
            "Sobra tempo livre",
          ]),
          list("O que diz a regra 80/20?", [
            "Mais conteúdo útil, menos venda direta",
            "80 posts por dia e 20 por noite",
            "80% de desconto para 20 pessoas",
          ]),
          list('Perfil que só posta "compre já". O que tende a ocorrer?', [
            "As pessoas deixam de seguir",
            "As vendas dobram toda semana",
            "A rede dá um prêmio",
          ]),
          list("Cliente comentou uma dúvida. O que fazer?", [
            "Responder logo e com clareza",
            "Curtir e não responder",
            "Apagar o comentário",
          ]),
          list("Comprar seguidores falsos causa o quê?", [
            "Número alto e ninguém interessado",
            "Mais clientes de verdade comprando",
            "Mais confiança",
          ]),
          list("Qual objetivo está claro?", [
            "Levar 20 pessoas por semana à reserva",
            "Bombar na internet inteira neste semestre",
            "Ter um perfil bonito",
          ]),
          list("Quem deve ter a senha do perfil?", [
            "Poucas pessoas definidas, com proteção extra",
            "Todos da turma, para ajudar a postar",
            "Qualquer seguidor fiel",
          ]),
          list("O que é verificação em duas etapas?", [
            "Senha mais um código para entrar",
            "Postar duas vezes o mesmo vídeo",
            "Dois perfis iguais",
          ]),
        ],
      },
      {
        title: "Instagram",
        summary: [
          "Visual: foto, carrossel, Reels (vídeo) e Stories (somem em 24 horas).",
          "Bio: o que faz, para quem e o link.",
          "Destaques guardam Stories importantes.",
        ],
        questions: [
          cards("O que é o Reels?", [
            "Vídeo curto",
            "Foto que some",
            "Lista de amigos",
          ]),
          cards("Quanto tempo o Story fica no ar?", [
            "24 horas",
            "10 anos",
            "5 minutos",
          ]),
          cards("Onde guardar Stories importantes?", [
            "Nos Destaques",
            "Na lixeira",
            "Na senha",
          ]),
          list("O que é um carrossel?", [
            "Várias imagens na mesma postagem",
            "Vídeo que gira sem parar",
            "Perfil com muitas contas",
          ]),
          list("O que pôr na bio da RecreioJá?", [
            "Reserve seu lanche até as 9h e pule a fila + link",
            "Jovens sonhadores que amam muito tecnologia",
            "Perfil oficial",
          ]),
          cards("Explicar a reserva em 4 passos. Qual formato combina?", [
            "Carrossel",
            "Só uma palavra",
            "Foto escura",
          ]),
          cards("Mostrar os bastidores do dia. Qual formato combina?", [
            "Stories",
            "Contrato",
            "Planilha",
          ]),
          list("Para que serve a enquete no Story?", [
            "Ouvir o público de forma rápida",
            "Esconder a postagem de alguns seguidores",
            "Vender seguidores",
          ]),
          list(
            "A legenda começa com 5 linhas de hashtags. Qual é o problema?",
            [
              "A mensagem principal fica escondida",
              "A foto fica maior que o normal",
              "As pessoas leem demais",
            ],
          ),
          list("Descrever a imagem no texto alternativo ajuda quem?", [
            "Pessoas cegas que usam leitor de tela",
            "Quem tem internet mais rápida que a sua",
            "Só o dono do perfil",
          ]),
        ],
      },
      {
        title: "TikTok",
        summary: [
          "Vídeo vertical curto. Os primeiros segundos decidem se a pessoa fica.",
          "O vídeo chega a quem não segue, conforme o interesse.",
          "Naturalidade vale mais que superprodução.",
        ],
        questions: [
          list("Qual é o formato principal do TikTok?", [
            "Vídeo vertical curto",
            "Texto longo e ilustrado",
            "Planilha",
          ]),
          list("O que decide se a pessoa continua vendo?", [
            "Os primeiros segundos",
            "A última cena",
            "O nome do arquivo",
          ]),
          list("Qual começo prende mais?", [
            "Perdi 10 minutos na fila e fiz isto",
            "Olá, pessoal, tudo bem com vocês?",
            "Vídeo número 3 da nossa série",
          ]),
          list("Precisa ter muitos seguidores para um vídeo alcançar gente?", [
            "Não, ele pode chegar a quem não segue",
            "Sim, porque só os seguidores veem o vídeo",
            "Sim, no mínimo um milhão",
          ]),
          list("Que tipo de vídeo combina com a RecreioJá?", [
            "Comparar o recreio com e sem fila",
            "Ler os termos de uso do aplicativo",
            "Mostrar uma tela preta",
          ]),
          list("Gravar na vertical ou na horizontal?", [
            "Vertical",
            "Horizontal",
            "De cabeça para baixo",
          ]),
          list("Áudio ruim em vídeo com fala. O que ajuda?", [
            "Gravar perto e pôr legenda",
            "Aumentar a música por cima",
            "Falar mais rápido",
          ]),
          list("Por que pôr legenda no vídeo?", [
            "Muitos veem sem som ou não ouvem",
            "O TikTok só aceita texto",
            "O vídeo fica mais pesado",
          ]),
          list("Desafio perigoso está em alta. A marca deve participar?", [
            "Não, põe pessoas em risco",
            "Sim, tudo que está em alta vale",
            "Sim, com filtro bonito",
          ]),
          list(
            "Usar qualquer música famosa em conta de empresa. O que conferir?",
            [
              "Se há licença para uso comercial",
              "Se o cantor é da cidade",
              "Se a música é alegre e conhecida",
            ],
          ),
        ],
      },
      {
        title: "X (antigo Twitter)",
        summary: [
          "Texto curto e conversa em tempo real. O Twitter passou a se chamar X em 2023.",
          "Bom para notícias, avisos, atendimento e acompanhar assuntos.",
          "Fio (thread): vários posts em sequência.",
        ],
        questions: [
          cards("Como se chama hoje o Twitter?", ["X", "Threads", "Orkut"]),
          cards("Em que ano o Twitter virou X?", ["2023", "2010", "2015"]),
          list("Para que o X é mais usado pelas marcas?", [
            "Avisos, conversa e acompanhar assuntos",
            "Fazer planilhas de custos",
            "Vender móveis usados e guardar fotos antigas",
          ]),
          list("O que é um fio (thread)?", [
            "Vários posts em sequência",
            "Cabo que liga a internet na sala",
            "Lista de senhas",
          ]),
          list("Cardápio do dia em uma linha. O X serve?", [
            "Sim, texto curto combina",
            "Não, só aceita vídeo",
            "Não, só aceita fotos",
          ]),
          list("Os alunos da escola quase não usam o X. O que fazer?", [
            "Investir na rede em que eles estão",
            "Obrigar todos a criar conta",
            "Postar o dobro no X",
          ]),
          list(
            "Assunto do momento é uma tragédia. A marca deve pegar carona?",
            [
              "Não, soa oportunista e desrespeitoso",
              "Sim, está dando muita audiência",
              "Sim, com desconto",
            ],
          ),
          list("Publicou algo errado há 5 minutos. O que fazer?", [
            "Corrigir e assumir o erro",
            "Dizer que o perfil foi invadido",
            "Fingir que era teste",
          ]),
          list(
            "Viu uma notícia bombástica sem fonte. O que fazer antes de repostar?",
            [
              "Verificar em fonte confiável",
              "Repostar depressa, para ser o primeiro",
              "Pôr mais pontos de exclamação",
            ],
          ),
          list("Discussão agressiva com um rival no X. Qual é o efeito?", [
            "Prejudica a imagem da marca",
            "Fortalece as vendas da semana",
            "Ninguém vê",
          ]),
        ],
      },
      {
        title: "Calendário e métricas",
        summary: [
          "Calendário: dia, rede, tema, formato, quem faz, status.",
          "Alcance: quantos viram. Engajamento: quantos interagiram. Cliques e reservas: resultado.",
          "Compare posts e repita o que funciona.",
        ],
        questions: [
          list("Para que serve o calendário de conteúdo?", [
            "Organizar o que publicar e quando",
            "Contar os feriados do ano",
            "Marcar as provas da turma",
          ]),
          list("O que é alcance?", [
            "Quantas pessoas viram",
            "Quantas compraram",
            "A distância da loja",
          ]),
          list("O que é engajamento?", [
            "Quantos interagiram",
            "Quantos sócios há",
            "Quanto custou",
          ]),
          cards("Post com 400 de alcance e 32 interações. Qual é a taxa?", [
            "8%",
            "32%",
            "12,5%",
          ]),
          cards(
            "Post A: 1.000 viram, 5 reservaram. Post B: 200 viram, 14 reservaram. Qual deu mais resultado?",
            ["B", "A", "Os dois igual"],
          ),
          list(
            "Um post visto por menos gente deu mais reservas. O que isso ensina?",
            [
              "Alcance grande não garante resultado",
              "Quanto mais gente ver, melhor sempre",
              "O post A precisa ser apagado",
            ],
          ),
          cards("3 posts por semana, durante 4 semanas. Quantos planejar?", [
            "12",
            "7",
            "34",
          ]),
          list(
            "Vídeos rendem 3 vezes mais que fotos para o seu público. O que fazer?",
            [
              "Fazer mais vídeos e continuar medindo",
              "Nunca mais publicar nenhuma foto na vida",
              "Ignorar, foi sorte",
            ],
          ),
          list(
            "O que falta?\nSegunda | Reels | Bia\nQuarta  | Carrossel | Leo",
            [
              "O tema de cada post",
              "Quem faz a postagem",
              "O dia de cada postagem",
            ],
          ),
          list("Ficou duas semanas sem postar. O que ajuda?", [
            "Preparar e agendar com antecedência",
            "Postar 14 vezes em um dia só",
            "Criar outro perfil",
          ]),
        ],
      },
      {
        title: "Regras e cuidados nas redes",
        summary: [
          "Conta de até 16 anos: vinculada a um responsável (ECA Digital, desde março de 2026).",
          "Publicidade paga precisa ser identificada, com a ferramenta da rede ou #publi.",
          "Dado e imagem de outros: só com autorização.",
        ],
        questions: [
          list("Aluno de 15 anos quer criar uma conta. O que a lei pede?", [
            "Vínculo com a conta de um responsável",
            "Só escolher uma idade maior no cadastro",
            "Nada, basta ter celular",
          ]),
          list(
            "Qual lei exige vincular contas de até 16 anos a um responsável?",
            ["ECA Digital", "Marco das Startups", "Lei do MEI"],
          ),
          list("Quem deve cuidar do perfil da marca no projeto escolar?", [
            "A equipe, com um adulto responsável",
            "O aluno mais novo, sozinho",
            "Um desconhecido da internet",
          ]),
          list(
            "Influenciador recebeu para falar do produto. O que deve fazer?",
            [
              "Avisar que é publicidade",
              "Dizer que comprou por conta própria",
              "Só agradecer à marca",
            ],
          ),
          list("Onde pôr o aviso de publicidade?", [
            'À vista, sem precisar abrir "mais"',
            "Na última linha, bem escondido",
            "Só no perfil, uma vez por ano",
          ]),
          cards("Qual órgão cria o guia de publicidade com influenciadores?", [
            "Conar",
            "INPI",
            "IBGE",
          ]),
          list(
            "Colega de 14 anos aparece no vídeo da marca. O que é preciso?",
            [
              "Autorização dos responsáveis",
              "Nada, é divulgação",
              "Só ele sorrir e dizer que pode gravar",
            ],
          ),
          cards(
            'Mensagem: "seu perfil será apagado, digite a senha aqui". O que é?',
            ["Golpe", "Aviso oficial", "Pesquisa"],
          ),
          list("Sorteio na rede da marca. O que fazer antes?", [
            "Verificar se precisa de autorização",
            "Anunciar logo e ver depois",
            "Escolher um amigo para ganhar",
          ]),
          list(
            "Print com o nome e o pedido de um aluno, para provar que o app funciona. Pode?",
            [
              "Só com autorização ou sem os dados dele",
              "Sim, o print é nosso, então pode usar",
              "Sim, se for elogio",
            ],
          ),
        ],
      },
    ],
  },
  {
    title: "Unidade 17 · Modelagem financeira e preço",
    description: "Aulas 31 a 33",
    goal: "Traduzir o negócio em números e calcular preços.",
    lessons: [
      {
        title: "O que é modelagem financeira",
        summary: [
          "Modelo financeiro: planilha que mostra quanto entra, quanto sai e o que ocorre se algo mudar.",
          "Começa com premissas: clientes, preço, custos.",
          "Serve para decidir, não para adivinhar o futuro.",
        ],
        questions: [
          list("O que é modelagem financeira?", [
            "Simular o negócio em números",
            "Fazer maquete de moedas",
            "Desfile de contadores",
          ]),
          list("O que são premissas?", [
            "Suposições que alimentam as contas",
            "Prêmios dados aos clientes",
            "As primeiras parcelas",
          ]),
          list("Qual é uma premissa da RecreioJá?", [
            "40 reservas por dia",
            "O logotipo laranja",
            "O nome do Juca",
          ]),
          list("Para que serve o modelo?", [
            "Decidir com base em cenários",
            "Prever o futuro com certeza",
            "Enfeitar o pitch",
          ]),
          list("As premissas são chutes sem base. O que ocorre?", [
            "O resultado não vale nada",
            "O resultado fica melhor",
            "O modelo se corrige",
          ]),
          list("Como melhorar uma premissa?", [
            "Usar o dado do teste",
            "Aumentar o número",
            "Votar",
          ]),
          cards(
            "40 reservas por dia, 20 dias, a R$ 1. Qual é a receita do mês?",
            ["R$ 800", "R$ 60", "R$ 400"],
          ),
          cards("E se forem 30 reservas por dia?\n20 dias, R$ 1 cada", [
            "R$ 600",
            "R$ 800",
            "R$ 300",
          ]),
          cards("Onde montar o modelo?", [
            "Em uma planilha",
            "Em um cartaz",
            "Em um vídeo",
          ]),
          list("Por que separar as premissas das contas?", [
            "Mudar um número e ver o efeito em tudo",
            "Esconder os erros de quem confere",
            "Deixar a planilha maior",
          ]),
        ],
      },
      {
        title: "Cenários",
        summary: [
          "Pessimista, realista e otimista. Mude poucas premissas e compare.",
          "Pergunta: no pior caso, quanto tempo aguentamos?",
          "Leve o realista ao pitch e saiba explicar os outros.",
        ],
        questions: [
          cards("Quantos cenários são comuns?", ["3", "1", "50"]),
          cards("Qual cenário considera vendas abaixo do esperado?", [
            "Pessimista",
            "Otimista",
            "Realista",
          ]),
          cards("Reservas por dia: 20, 40 e 60. Qual é o otimista?", [
            "60",
            "20",
            "40",
          ]),
          list(
            "Custos do mês: R$ 500. No pessimista, 20 reservas x 20 dias x R$ 1. Resultado?",
            ["Prejuízo de R$ 100", "Lucro de R$ 100", "Lucro de R$ 400"],
          ),
          list(
            "Com os mesmos R$ 500 de custo, 40 reservas x 20 dias x R$ 1. Resultado?",
            ["Lucro de R$ 300", "Prejuízo de R$ 300", "Lucro de R$ 800"],
          ),
          list(
            "E no otimista, 60 reservas x 20 dias x R$ 1, com R$ 500 de custo?",
            ["Lucro de R$ 700", "Lucro de R$ 1.200", "Lucro de R$ 300"],
          ),
          cards(
            "No pessimista perdemos R$ 100 por mês e temos R$ 600. Quantos meses aguentamos?",
            ["6", "60", "1"],
          ),
          cards("Qual cenário levar ao pitch como principal?", [
            "O realista",
            "Só o otimista",
            "Nenhum",
          ]),
          list('A banca pergunta "e se vender metade?". O que mostrar?', [
            "O cenário pessimista",
            "O logotipo",
            "O cenário otimista de novo",
          ]),
          list("Só o cenário otimista fecha a conta. O que concluir?", [
            "O modelo é arriscado, é preciso ajustar",
            "Está ótimo, vamos torcer bastante",
            "Os outros cenários estão errados",
          ]),
        ],
      },
      {
        title: "O que é precificação",
        summary: [
          "Precificar: definir o preço que cobre custos, gera lucro e o cliente aceita.",
          "Três bases: custo, concorrência e valor percebido. Use as três.",
          "Preço também comunica: barato demais gera dúvida.",
        ],
        questions: [
          list("O que é precificar?", [
            "Definir o preço de forma pensada",
            "Dar desconto a todos",
            "Pôr etiqueta em todas as caixas",
          ]),
          list("Quais são as três bases?", [
            "Custo, concorrência e valor percebido",
            "Sorte, moda e o costume do dono da loja",
            "Cor, tamanho e peso",
          ]),
          cards("Custo R$ 4 e quero ganhar R$ 2. Qual base usei?", [
            "Custo",
            "Concorrência",
            "Valor",
          ]),
          cards("Todos cobram R$ 6, então cobro R$ 6. Qual base usei?", [
            "Concorrência",
            "Custo",
            "Valor",
          ]),
          cards(
            "A cantina deixa de perder R$ 250 por semana, então R$ 80 por mês é barato. Qual base?",
            ["Valor percebido", "Custo", "Concorrência"],
          ),
          list("O que define o preço mínimo?", [
            "O custo",
            "O humor",
            "O rival mais caro",
          ]),
          list("O que define o preço máximo?", [
            "O que o cliente aceita pagar",
            "O que o dono gostaria de ganhar",
            "O número da sorte",
          ]),
          list("Por que copiar o preço do rival é arriscado?", [
            "Os custos dele podem ser menores",
            "Ele pode mudar o nome da loja amanhã",
            "É sempre crime",
          ]),
          cards("Preço muito abaixo do normal pode gerar o quê?", [
            "Desconfiança",
            "Admiração",
            "Lucro certo",
          ]),
          list("Por que o preço é tão importante para a empresa?", [
            "Um erro pequeno pode acabar com o lucro",
            "É a única coisa que o cliente olha",
            "Ele nunca mais pode ser mudado",
          ]),
        ],
      },
      {
        title: "Calcular com margem",
        summary: [
          "Margem: quanto do preço é ganho. Preço = custo ÷ (1 - margem).",
          "Exemplo: custo R$ 6, margem de 40%: 6 ÷ 0,6 = R$ 10.",
          "Cuidado: somar 40% ao custo não dá margem de 40%.",
        ],
        questions: [
          cards("Custo R$ 6 e margem de 40%. Qual é o preço?", [
            "R$ 10",
            "R$ 8,40",
            "R$ 6,40",
          ]),
          cards("Custo R$ 5 e margem de 50%. Qual é o preço?", [
            "R$ 10",
            "R$ 7,50",
            "R$ 5,50",
          ]),
          cards("Custo R$ 8 e margem de 20%. Qual é o preço?", [
            "R$ 10",
            "R$ 9,60",
            "R$ 8,20",
          ]),
          cards("Custo R$ 21 e margem de 30%. Qual é o preço?", [
            "R$ 30",
            "R$ 27,30",
            "R$ 24",
          ]),
          cards("Preço R$ 10 e custo R$ 7. Qual é a margem?", [
            "30%",
            "43%",
            "70%",
          ]),
          cards("Preço R$ 20 e custo R$ 15. Qual é a margem?", [
            "25%",
            "33%",
            "75%",
          ]),
          cards("Custo R$ 10 mais 50% dá R$ 15. Qual é a margem nesse preço?", [
            "33%",
            "50%",
            "15%",
          ]),
          list("Por que somar 50% ao custo não dá margem de 50%?", [
            "A margem é calculada sobre o preço",
            "O custo muda depois da venda",
            "A calculadora arredonda",
          ]),
          list("A margem ficou em 5%. O que há de risco?", [
            "Qualquer imprevisto vira prejuízo",
            "O cliente reclama do lucro",
            "O preço fica alto demais",
          ]),
          list("Quais formas aumentam a margem?", [
            "Baixar o custo ou subir o preço",
            "Baixar o preço e subir o custo",
            "Vender com desconto",
          ]),
        ],
      },
      {
        title: "Taxas, impostos e descontos",
        summary: [
          "O preço também paga taxa do cartão, comissão, imposto e perdas.",
          "Some os percentuais e ponha na conta: preço = custo ÷ (1 - margem - taxas).",
          "Desconto sai do seu ganho, não do custo.",
        ],
        questions: [
          cards("Custo R$ 6, margem de 30% e taxas de 10%. Qual é o preço?", [
            "R$ 10",
            "R$ 8,40",
            "R$ 6,40",
          ]),
          cards("Custo R$ 7, margem de 20% e taxas de 10%. Qual é o preço?", [
            "R$ 10",
            "R$ 9,10",
            "R$ 7,30",
          ]),
          cards(
            "Venda de R$ 50 com taxa de 4%. Quanto fica com a máquina do cartão?",
            ["R$ 2", "R$ 4", "R$ 48"],
          ),
          cards("Venda de R$ 50 com taxa de 4%. Quanto você recebe?", [
            "R$ 48",
            "R$ 46",
            "R$ 50",
          ]),
          list("De quem sai o desconto?", [
            "Do ganho de quem vende",
            "Do fornecedor da empresa",
            "Do banco",
          ]),
          cards("Preço R$ 10, custo R$ 7. Desconto de 10%. Quanto sobra?", [
            "R$ 2",
            "R$ 3",
            "R$ 1",
          ]),
          cards("O ganho caiu de R$ 3 para R$ 2. Quanto caiu, mais ou menos?", [
            "33%",
            "10%",
            "50%",
          ]),
          list('"Desconto de 40%", com margem de 30%. O que ocorre?', [
            "Vende com prejuízo",
            "Lucra 10% em cada venda",
            "Empata",
          ]),
          list('Subir o preço antes para dar "desconto" depois. O que é?', [
            "Enganar o cliente",
            "Boa precificação",
            "Fidelização",
          ]),
          list(
            "Esqueceu a taxa do aplicativo de entrega. Onde aparece o erro?",
            [
              "No lucro, que fica menor",
              "No custo, que some",
              "No cliente, que paga menos",
            ],
          ),
        ],
      },
      {
        title: "Construir o preço da RecreioJá",
        summary: [
          "Veja o custo por cantina, o que o rival cobra e o quanto ela economiza.",
          "Teste dois preços e compare o total, não só quantos aceitam.",
          "Revise quando o custo mudar.",
        ],
        questions: [
          cards(
            "Custo mensal: R$ 240 para 6 cantinas. Quanto custa cada uma?",
            ["R$ 40", "R$ 240", "R$ 6"],
          ),
          cards("Custo de R$ 40 e margem de 50%. Qual mensalidade?", [
            "R$ 80",
            "R$ 60",
            "R$ 90",
          ]),
          list(
            "A R$ 80, 6 aceitam. A R$ 120, 3 aceitam. Qual receita é maior?",
            [
              "A R$ 80, com R$ 480",
              "A R$ 120, com R$ 360",
              "As duas são iguais",
            ],
          ),
          list("Além da receita, o que comparar entre os dois preços?", [
            "O custo de atender cada quantidade",
            "O nome e a cor que cada plano vai ter",
            "O dia do aniversário dela",
          ]),
          list("Plano básico R$ 60 e completo R$ 100. Para que ter dois?", [
            "Atender cantinas de tamanhos diferentes",
            "Confundir a Dona Célia na escolha",
            "Dobrar o trabalho",
          ]),
          cards(
            "Dona Célia economiza R$ 1.000 por mês. Mensalidade de R$ 80 é quanto disso?",
            ["8%", "80%", "20%"],
          ),
          list("Como apresentar o preço à Dona Célia?", [
            "São R$ 80 para deixar de perder R$ 1.000",
            "São R$ 80 e o preço não se discute",
            "É caro, mas é o que temos",
          ]),
          list(
            "A cantina pediu para pagar por reserva em vez de mensal. O que fazer?",
            [
              "Simular as duas formas na planilha",
              "Aceitar sem calcular",
              "Recusar na hora, sem fazer nenhuma conta",
            ],
          ),
          list("O servidor dobrou de preço. O que fazer?", [
            "Refazer a conta do preço",
            "Esperar o ano acabar",
            "Não contar ao grupo",
          ]),
          list("Vai aumentar a mensalidade. Como fazer?", [
            "Avisar antes e explicar o motivo",
            "Cobrar e esperar reclamarem",
            "Mudar o nome da cobrança",
          ]),
        ],
      },
    ],
  },
  {
    title: "Unidade 18 · Custos, despesas e caixa",
    description: "Aulas 34 e 35",
    goal: "Separar gastos, controlar o caixa e enxergar o futuro.",
    lessons: [
      {
        title: "Custos e despesas",
        summary: [
          "Custo: ligado a produzir ou entregar. Despesa: para administrar e vender.",
          "Farinha é custo do bolo. Anúncio é despesa.",
          "Investimento: compra que gera ganho por muito tempo, como o forno.",
        ],
        questions: [
          list("O que é custo?", [
            "Gasto para produzir ou entregar",
            "Gasto com festas da equipe",
            "Dinheiro que sobra",
          ]),
          list("O que é despesa?", [
            "Gasto para administrar e vender",
            "Gasto com o ingrediente",
            "Lucro que não veio",
          ]),
          cards("Farinha da padaria é o quê?", [
            "Custo",
            "Despesa",
            "Investimento",
          ]),
          cards("Anúncio na rede social é o quê?", [
            "Despesa",
            "Custo",
            "Receita",
          ]),
          cards("Forno novo é o quê?", ["Investimento", "Despesa", "Receita"]),
          cards("Embalagem do lanche é o quê?", [
            "Custo",
            "Despesa",
            "Investimento",
          ]),
          cards("Contador da empresa é o quê?", [
            "Despesa",
            "Custo",
            "Receita",
          ]),
          cards("Servidor que mantém as reservas no ar é o quê?", [
            "Custo do serviço",
            "Despesa de venda",
            "Receita",
          ]),
          list("Por que separar custo e despesa?", [
            "Saber onde agir para melhorar o lucro",
            "Impressionar o contador",
            "Pagar só um dos dois e esquecer o outro",
          ]),
          list("Cortar o custo usando ingrediente vencido é o quê?", [
            "Perigoso e ilegal",
            "Investimento",
            "Boa gestão do estoque",
          ]),
        ],
      },
      {
        title: "Fixos e variáveis",
        summary: [
          "Fixo: não muda com as vendas. Variável: cresce com elas.",
          "Pode haver custo fixo, custo variável, despesa fixa e despesa variável.",
          "No começo, prefira variável: só gasta se vender.",
        ],
        questions: [
          cards("Aluguel do escritório é o quê?", [
            "Despesa fixa",
            "Custo variável",
            "Receita fixa",
          ]),
          cards("Ingrediente de cada salgado é o quê?", [
            "Custo variável",
            "Despesa fixa",
            "Receita",
          ]),
          cards("Comissão por venda é o quê?", [
            "Despesa variável",
            "Custo fixo",
            "Investimento",
          ]),
          list("Por que preferir gasto variável no começo?", [
            "Só gasta se vender",
            "É sempre mais barato por unidade",
            "Não precisa anotar",
          ]),
          list("Alugar uma sala antes de ter cliente. Qual é o risco?", [
            "Pagar todo mês sem ter receita",
            "Ter clientes demais no primeiro dia",
            "A sala ficar cheia",
          ]),
          cards(
            "Gastos fixos de R$ 300 e variáveis de R$ 2 por unidade. Total para 100 unidades?",
            ["R$ 500", "R$ 302", "R$ 200"],
          ),
          cards("E para 200 unidades?\nFixos: R$ 300\nVariáveis: R$ 2 cada", [
            "R$ 700",
            "R$ 1.000",
            "R$ 500",
          ]),
          cards("Total de R$ 500 para 100 unidades. Quanto custa cada uma?", [
            "R$ 5",
            "R$ 2",
            "R$ 3",
          ]),
          cards("Total de R$ 700 para 200 unidades. Quanto custa cada uma?", [
            "R$ 3,50",
            "R$ 5",
            "R$ 2",
          ]),
          list("De R$ 5 para R$ 3,50 por unidade, vendendo mais. Por quê?", [
            "O fixo foi dividido por mais unidades",
            "O ingrediente ficou mais barato",
            "A conta está errada",
          ]),
        ],
      },
      {
        title: "Fluxo de caixa",
        summary: [
          "Registro de tudo que entra e sai, com data.",
          "Saldo final = saldo inicial + entradas - saídas.",
          "Lucro não é caixa: venda a prazo ainda não entrou.",
        ],
        questions: [
          list("O que é fluxo de caixa?", [
            "Registro de entradas e saídas com data",
            "Fila de clientes no caixa do mercado",
            "Lucro do ano todo",
          ]),
          cards(
            "Saldo inicial R$ 100, entradas R$ 400, saídas R$ 350. Saldo final?",
            ["R$ 150", "R$ 850", "R$ 50"],
          ),
          cards(
            "Saldo inicial R$ 80, entradas R$ 200, saídas R$ 310. Saldo final?",
            ["Faltam R$ 30", "Sobram R$ 30", "Sobram R$ 590"],
          ),
          cards("O saldo final de março vira o quê em abril?", [
            "Saldo inicial",
            "Despesa",
            "Imposto",
          ]),
          list(
            "Vendeu R$ 300 para receber em 30 dias. Entra no caixa quando?",
            [
              "Quando o dinheiro chegar",
              "No mesmo dia da venda, sempre",
              "Nunca",
            ],
          ),
          list("Dá para ter lucro e não conseguir pagar a conta?", [
            "Sim, se o dinheiro ainda não entrou",
            "Não, lucro é dinheiro na mão",
            "Não, a conta espera",
          ]),
          list("Anotar só as entradas causa o quê?", [
            "Achar que tem mais do que tem",
            "Economizar tempo com segurança",
            "Ver tudo certo",
          ]),
          list("Quando anotar?", [
            "No mesmo dia",
            "Uma vez por ano",
            "Quando faltar dinheiro",
          ]),
          list("Gasto pequeno, de R$ 3, precisa ser anotado?", [
            "Sim, muitos pequenos viram um grande",
            "Não, só vale anotar acima de cem reais",
            "Não, atrapalha a planilha",
          ]),
          cards("10 gastos de R$ 3 por semana, em 4 semanas. Quanto dá?", [
            "R$ 120",
            "R$ 30",
            "R$ 12",
          ]),
        ],
      },
      {
        title: "Projetar o caixa",
        summary: [
          "Projeção: o que deve entrar e sair nos próximos meses.",
          "Mostra o aperto antes de ele chegar.",
          "Saídas: negociar prazo, receber antes, cortar, guardar reserva.",
        ],
        questions: [
          list("Para que serve a projeção de caixa?", [
            "Ver o aperto antes que chegue",
            "Contar o dinheiro do passado",
            "Escolher a cor do cofre",
          ]),
          cards(
            "Em que mês falta dinheiro?\nMês   | Saldo final\nMarço | 200\nAbril | -50\nMaio  | 120",
            ["Abril", "Março", "Maio"],
          ),
          list("Viu em março que faltará em abril. O que fazer?", [
            "Negociar um prazo ou adiar uma compra",
            "Esperar abril chegar para decidir",
            "Apagar a linha de abril",
          ]),
          list("Receber antes: qual ideia ajuda?", [
            "Plano mensal pago no início",
            "Vender tudo a prazo no cartão",
            "Dar mais 60 dias",
          ]),
          cards("Ter R$ 300 guardados para imprevistos. O que é?", [
            "Reserva",
            "Dívida",
            "Taxa",
          ]),
          cards("Gastos fixos de R$ 200 por mês. Reserva para 3 meses?", [
            "R$ 600",
            "R$ 200",
            "R$ 203",
          ]),
          list(
            "O empréstimo cobre o buraco, com juros altos. O que calcular?",
            [
              "Se o caixa futuro paga as parcelas",
              "Se o banco tem uma fachada bonita",
              "Só o valor da primeira parcela",
            ],
          ),
          list("O dono tira dinheiro do caixa quando quer. O que fazer?", [
            "Definir uma retirada fixa e anotar",
            "Tirar à noite, sem ninguém ver",
            "Fechar o caixa para sempre",
          ]),
          list("Dezembro sem aulas. O que a RecreioJá deve prever?", [
            "Mês sem reservas e com custos",
            "Mês de venda recorde na cantina",
            "Mês igual aos outros",
          ]),
          list("A projeção errou por muito. O que fazer?", [
            "Ver qual premissa falhou e corrigir",
            "Abandonar as projeções de vez",
            "Culpar a planilha",
          ]),
        ],
      },
      {
        title: "Resultado do mês",
        summary: [
          "DRE simples: receita - custos = lucro bruto. Menos despesas = lucro líquido.",
          "Margem líquida = lucro ÷ receita.",
          "Compare meses e procure o motivo da mudança.",
        ],
        questions: [
          cards("Receita R$ 1.000 e custos R$ 600. Qual é o lucro bruto?", [
            "R$ 400",
            "R$ 1.600",
            "R$ 600",
          ]),
          cards(
            "Lucro bruto R$ 400 e despesas R$ 250. Qual é o lucro líquido?",
            ["R$ 150", "R$ 650", "R$ 250"],
          ),
          cards(
            "Lucro de R$ 150 em receita de R$ 1.000. Qual é a margem líquida?",
            ["15%", "150%", "85%"],
          ),
          cards("Qual vem primeiro na conta?", [
            "Receita",
            "Despesa",
            "Lucro líquido",
          ]),
          list("A receita subiu e o lucro caiu. O que procurar?", [
            "Custos ou despesas que cresceram mais",
            "Clientes que pagaram demais",
            "Um erro de digitação no nome da empresa",
          ]),
          cards(
            "Quanto foi o lucro líquido?\nReceita: 2.000\nCustos: 900\nDespesas: 700",
            ["R$ 400", "R$ 1.100", "R$ 1.300"],
          ),
          list(
            "Quanto foi o resultado?\nReceita: 800\nCustos: 500\nDespesas: 400",
            ["Prejuízo de R$ 100", "Lucro de R$ 100", "Lucro de R$ 300"],
          ),
          cards("Março: lucro de R$ 200. Abril: R$ 250. Quanto cresceu?", [
            "25%",
            "50%",
            "20%",
          ]),
          list("Prejuízo no primeiro mês de uma startup é o fim?", [
            "Não, se houver plano e caixa para seguir",
            "Sim, a empresa deve fechar as portas no mesmo dia",
            "Sim, é proibido por lei",
          ]),
          list("O que fazer com parte do lucro?", [
            "Guardar reserva e investir no negócio",
            "Gastar tudo na comemoração do mês",
            "Esconder da equipe",
          ]),
        ],
      },
      {
        title: "Números que a banca pergunta",
        summary: [
          "Quanto custa? Quanto cobra? Quanto sobra? Quando empata? Quanto precisa e para quê?",
          "LTV: quanto o cliente deixa durante o tempo em que fica. Compare com o CAC.",
          "Saiba os números de cor e de onde vieram.",
        ],
        questions: [
          cards(
            "Cantina deixa R$ 40 de ganho por mês e fica 10 meses. Qual é o LTV?",
            ["R$ 400", "R$ 50", "R$ 40"],
          ),
          list("LTV de R$ 400 e CAC de R$ 100. O que há?", [
            "Vale a pena conquistar o cliente",
            "Cada cliente dá prejuízo",
            "Não dá para comparar",
          ]),
          list("LTV de R$ 90 e CAC de R$ 120. O que há?", [
            "Cada cliente dá prejuízo",
            "Cada cliente dá lucro de R$ 30",
            "Empate",
          ]),
          cards(
            "Fixos de R$ 320 e ganho de R$ 40 por cantina. Quantas para empatar?",
            ["8", "40", "32"],
          ),
          cards("Temos 6 cantinas, e o empate é em 8. Quantas faltam?", [
            "2",
            "14",
            "6",
          ]),
          list("Qual resposta convence mais?", [
            "Empatamos com 8 cantinas, temos 6 e 3 em conversa",
            "Vamos crescer muito, o mercado é gigantesco",
            "Ainda não pensamos em números",
          ]),
          list("Pedimos R$ 1.000. Qual uso está claro?", [
            "R$ 600 em servidor e R$ 400 em visitas",
            "R$ 1.000 para ajudar o projeto a crescer",
            "Decidimos quando recebermos",
          ]),
          list("De onde veio o número de 40 reservas por dia?", [
            "Da média das duas semanas de teste",
            "De um número que achamos bom",
            "De outra empresa",
          ]),
          list("Você não lembra de um número na hora. O que dizer?", [
            "Vou conferir e envio hoje",
            "Um valor qualquer, com confiança",
            "Isso não é importante",
          ]),
          list("Quais números decorar?", [
            "Custo, preço, ganho, empate e pedido",
            "Todos os números que estão na planilha",
            "Só o do telefone",
          ]),
        ],
      },
    ],
  },
  {
    title: "Unidade 19 · Demo Day de negócios",
    description: "Aulas 36 a 40",
    goal: "Treinar, organizar e apresentar o negócio com resultados.",
    lessons: [
      {
        title: "Pitch de negócio",
        summary: [
          "Do pitch de ideia para o de negócio: agora entram produto, marca, clientes e números.",
          "Roteiro: problema, solução ao vivo, mercado e posicionamento, tração, modelo e números, equipe e pedido.",
          "Tração: prova de que o negócio anda.",
        ],
        questions: [
          list("O que entra agora que não havia no pitch de ideia?", [
            "Resultados e números do negócio",
            "O nome completo dos integrantes",
            "O problema do cliente",
          ]),
          list("O que é tração?", [
            "Prova de que o negócio avança",
            "Força do carro da entrega",
            "Atraso no projeto",
          ]),
          list("Qual destas é tração?", [
            "6 cantinas pagando e 70% de retorno",
            "Um logotipo muito elogiado na sala",
            "Uma ideia que ninguém teve antes",
          ]),
          list("Qual é a melhor forma de mostrar a solução?", [
            "Fazer uma reserva ao vivo",
            "Ler a lista de funções",
            "Mostrar o código-fonte",
          ]),
          list("Onde entra o posicionamento?", [
            "Ao falar de mercado e rivais",
            "No nome do arquivo",
            "No agradecimento, já no final",
          ]),
          list("Qual frase mostra o modelo?", [
            "A cantina paga R$ 80 por mês",
            "O app foi feito em três semanas",
            "O Juca é nosso mascote",
          ]),
          list("Como a marca aparece no pitch?", [
            "Nos slides, na voz e no jeito da equipe",
            "Só no último slide, bem pequena",
            "Não aparece",
          ]),
          list("A demonstração ao vivo pode falhar. O que ter?", [
            "Um vídeo gravado antes",
            "Um pedido de desculpas longo",
            "Nada, dará certo",
          ]),
          list("Sem tração ainda. O que dizer?", [
            "O que já testamos e o próximo passo",
            "Que temos milhares de clientes",
            "Que tração não importa",
          ]),
          list("Qual é a ordem mais clara?", [
            "Problema, solução, tração, números, pedido",
            "Pedido, números, equipe, problema, solução",
            "Equipe, pedido, tração, problema, números",
          ]),
        ],
      },
      {
        title: "Treino do pitch",
        summary: [
          "Treino I: conteúdo e tempo. Treino II: voz, passagem entre pessoas e perguntas.",
          "Filme, assista e escolha 2 pontos para melhorar.",
          "Ensaie o começo, as trocas e o fim.",
        ],
        questions: [
          cards("Qual é o foco do primeiro treino?", [
            "Conteúdo e tempo",
            "Roupa e perfume",
            "Só as piadas",
          ]),
          list("Qual é o foco do segundo treino?", [
            "Voz, passagens e perguntas",
            "Trocar o nome e o tema do projeto",
            "Escolher a roupa da equipe",
          ]),
          list("O que é a passagem?", [
            "Quando um passa a fala para o outro",
            "Bilhete do ônibus do evento",
            "Troca de slide sozinha",
          ]),
          list("Passagem com 10 segundos de silêncio. O que fazer?", [
            "Combinar a frase que chama o próximo",
            "Encurtar a apresentação pela metade",
            "Deixar, dá suspense",
          ]),
          list("5 minutos e 4 pessoas falando. Qual é o cuidado?", [
            "Poucas trocas, para não quebrar o ritmo",
            "Trocar de pessoa a cada frase",
            "Todos lerem juntos",
          ]),
          cards(
            "Roteiro: problema 1 min, solução 1,5, tração 1, números 1 e pedido 0,5. Total?",
            ["5 minutos", "4 minutos", "6 minutos"],
          ),
          list("Quem mais pode assistir ao treino?", [
            "Alguém que não conhece o projeto",
            "Só quem já sabe tudo de cor",
            "O rival",
          ]),
          list("A pessoa de fora não entendeu os números. O que fazer?", [
            "Simplificar e dar um exemplo",
            "Pôr mais uma tabela no slide",
            "Falar mais rápido",
          ]),
          list(
            "Dois dias antes, a equipe quer refazer todos os slides. O que lembrar?",
            [
              "Melhor ajustar pouco e ensaiar",
              "Mudança grande sempre melhora",
              "O ensaio é opcional",
            ],
          ),
          list("Que retorno registrar no treino?", [
            "O que manter e 2 pontos a melhorar",
            "Só os erros de cada pessoa",
            "Só o tempo",
          ]),
        ],
      },
      {
        title: "Organizar o Demo Day",
        summary: [
          "Funções: cerimônia, tempo, som e projeção, recepção, banca, registro.",
          "Mesa de cada equipe: produto, marca e alguém para explicar.",
          "Ficha da banca com os mesmos critérios para todos.",
        ],
        questions: [
          cards("Quem conduz a abertura e chama as equipes?", [
            "A cerimônia",
            "A recepção",
            "O som",
          ]),
          cards("Quem recebe os convidados?", [
            "A recepção",
            "O tempo",
            "A banca",
          ]),
          list("O que ter na mesa da equipe?", [
            "Produto para testar e a marca visível",
            "Só o caderno com as anotações da equipe",
            "A planilha com senhas",
          ]),
          list("Por que ter alguém fixo na mesa?", [
            "O visitante pode perguntar e testar",
            "Para guardar as mochilas de toda a equipe",
            "Para impedir visitas",
          ]),
          cards(
            "9 equipes, com 5 de pitch, 3 de perguntas e 2 de troca. Quanto tempo?",
            ["90 minutos", "45 minutos", "72 minutos"],
          ),
          cards("Começa às 13h30 e dura 90 minutos. A que horas termina?", [
            "15h",
            "14h30",
            "15h30",
          ]),
          cards(
            "Critérios com peso: tração 3, produto 2, pitch 1. Notas 8, 9 e 7. Total?",
            ["49", "24", "42"],
          ),
          list("O que combinar com a banca antes?", [
            "Critérios, tempo e tipo de pergunta",
            "O preço do lanche",
            "Qual equipe deve ganhar o prêmio",
          ]),
          list("Quem fotografa e filma: qual cuidado?", [
            "Ter autorização de quem aparece",
            "Filmar escondido, fica natural",
            "Publicar tudo na hora",
          ]),
          list("O que o plano B deve cobrir?", [
            "Queda de luz, internet e ausência de alguém",
            "A cor da toalha da mesa e o nome dos convidados",
            "O sabor do lanche servido",
          ]),
        ],
      },
      {
        title: "Apresentar e conversar",
        summary: [
          "No palco: clareza e calma. Na mesa: ouvir mais do que falar.",
          "Pergunte ao visitante o que ele faz antes de vender.",
          "Anote: nome, contato, interesse e próximo passo.",
        ],
        questions: [
          list("Um visitante chegou à mesa. Como começar?", [
            "Perguntar quem ele é e o que procura",
            "Recitar o pitch inteiro de novo",
            "Esperar que ele fale",
          ]),
          list("A visitante tem uma cantina em outra escola. O que oferecer?", [
            "Um teste grátis de uma semana",
            "A história do nome da marca",
            "O código do app",
          ]),
          list("Um investidor pede para ver os números. O que mostrar?", [
            "Resumo com receita, custos e empate",
            "Todas as abas da planilha bagunçada",
            "Só os seguidores",
          ]),
          list("O que anotar depois da conversa?", [
            "Interesse e próximo passo combinado",
            "Só se a pessoa era simpática",
            "Nada",
          ]),
          list("O visitante testou e achou um erro. O que fazer?", [
            "Agradecer, anotar e mostrar outro caminho",
            "Dizer que isso nunca acontece e mudar de assunto",
            "Fechar o aplicativo",
          ]),
          list("Prometeu enviar o material. Quando enviar?", [
            "Em até um ou dois dias",
            "Só se ele cobrar",
            "No próximo semestre, com calma",
          ]),
          list(
            "Alguém ofereceu comprar tudo na hora, sem explicar. O que fazer?",
            [
              "Não assinar nada e falar com os responsáveis",
              "Aceitar logo, antes que ele desista",
              "Passar a senha do sistema",
            ],
          ),
          list("A equipe ao lado está sem visitantes. Qual atitude ajuda?", [
            "Indicar visitantes para ela",
            "Rir da situação",
            "Ocupar também a mesa dela",
          ]),
          list("Pergunta sobre lucro garantido. O que responder?", [
            "Mostrar cenários, sem prometer",
            "Garantir o dobro em um mês",
            "Dizer que é segredo",
          ]),
          list("Terminou o evento. Qual é a primeira tarefa?", [
            "Organizar os contatos e agradecer",
            "Apagar os arquivos do projeto",
            "Marcar o próximo Demo Day",
          ]),
        ],
      },
      {
        title: "Depois do último Demo Day",
        summary: [
          "Caminhos: continuar o negócio, entrar em um programa, levar ao portfólio ou ao primeiro emprego.",
          "Continuar pede: acordo entre sócios, formalização e plano de 90 dias.",
          "O jeito de pensar fica: problema, teste, aprendizado.",
        ],
        questions: [
          list("Quer continuar o negócio. O que combinar primeiro?", [
            "Papéis, dedicação e divisão entre sócios",
            "A cor da nova camisa da equipe",
            "Quem fica com o cartaz",
          ]),
          list("Por que pôr o acordo por escrito?", [
            "Evita briga quando algo mudar",
            "Deixa a amizade mais fria",
            "É só enfeite",
          ]),
          list("Vai emitir nota e receber como empresa. O que é preciso?", [
            "Formalizar o negócio",
            "Mudar de escola",
            "Ter mil clientes",
          ]),
          list("Quem pode orientar de graça sobre abrir um negócio?", [
            "Sebrae",
            "Um anúncio que pede Pix",
            "O rival",
          ]),
          list("O que fazer nos próximos 90 dias?", [
            "Poucas metas, com dono e prazo",
            "Um plano detalhado para 30 anos",
            "Esperar um convite",
          ]),
          list(
            "Não vai continuar. O que aproveitar na entrevista de emprego?",
            [
              "Contar o problema, o que fez e o resultado",
              "Dizer que o projeto deu errado e pronto",
              "Não falar do projeto",
            ],
          ),
          list("Qual frase fica boa no currículo?", [
            "Criei MVP usado por 60 alunos em duas semanas",
            "Participei de um projeto muito legal da escola",
            "Sei tudo sobre startups",
          ]),
          list("Ao longo dos três módulos, o que veio sempre primeiro?", [
            "Entender o problema das pessoas",
            "Calcular o lucro",
            "Escolher o nome e a cor da marca",
          ]),
          list("Qual sequência resume os três módulos?", [
            "Problema, modelo e teste, produto e mercado",
            "Marca, problema, sorte e investimento",
            "Lucro, produto, ideia e cliente",
          ]),
          list("Qual atitude leva mais longe?", [
            "Testar, ouvir, aprender e ajustar",
            "Defender a primeira ideia para sempre",
            "Esperar a ideia perfeita",
          ]),
        ],
      },
    ],
  },
];
