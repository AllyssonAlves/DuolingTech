import { cards, list, type Unit } from "./shared";

export const course = {
  title: "Qualidade e Teste de Software",
  imageSrc: "/qualidade/curso.svg",
};

// Follows the 40 classes of the subject plan
export const units: Unit[] = [
  {
    title: "Unidade 1 · Começo: o que é qualidade",
    description: "Aula 1",
    goal: "Conhecer a disciplina e as palavras básicas: erro, defeito e falha.",
    lessons: [
      {
        title: "O que é qualidade de software",
        summary: [
          "Qualidade: o software faz o que deve, do jeito que o usuário precisa.",
          'Não é só "não travar": inclui ser rápido, fácil, seguro e simples de manter.',
          "Caso da trilha: o BiblioTech, sistema fictício de empréstimo de livros da escola.",
        ],
        questions: [
          list("O que é qualidade de software?", [
            "Atender ao que foi pedido e a quem usa",
            "Ter o maior número de telas possível",
            "Usar a linguagem mais nova do mercado",
          ]),
          list(
            "O BiblioTech nunca trava, mas demora 40 segundos por busca. Tem qualidade?",
            [
              "Não, qualidade inclui desempenho",
              "Sim, o que importa é não travar nunca",
              "Sim, busca lenta é mais precisa",
            ],
          ),
          list("Quem percebe primeiro a falta de qualidade?", [
            "A pessoa que usa o sistema",
            "A empresa que vendeu o computador",
            "O fabricante do teclado",
          ]),
          list("O que o BiblioTech controla?", [
            "Empréstimos de livros da escola",
            "As notas de todos os professores",
            "O estoque da cantina",
          ]),
          list(
            '"O sistema está bonito, mas empresta livro que não existe." O que falta?',
            [
              "Funcionar corretamente",
              "Uma cor mais forte no menu",
              "Mais animações",
            ],
          ),
          list("Qualidade é opinião ou pode ser medida?", [
            "Pode ser medida com critérios",
            "É só gosto de quem programa",
            "Depende da sorte do dia",
          ]),
          list("Qual frase permite medir a qualidade da busca?", [
            "A busca responde em até 2 segundos",
            "A busca precisa ser muito boa e rápida",
            "A busca deve agradar a todos",
          ]),
          list("Quando pensar em qualidade?", [
            "Do começo ao fim do projeto",
            "Só na véspera da entrega",
            "Quando o cliente reclamar",
          ]),
          list("Código que só o autor entende. Que lado da qualidade falha?", [
            "A facilidade de manter",
            "A velocidade da internet",
            "A quantidade de telas",
          ]),
          list("Nesta disciplina, o que você vai aprender a fazer?", [
            "Prevenir, encontrar e relatar defeitos",
            "Consertar monitores e impressoras",
            "Criar vídeos para as redes sociais",
          ]),
        ],
      },
      {
        title: "Erro, defeito e falha",
        summary: [
          "Erro: engano da pessoa. Defeito (bug): o problema que fica no código.",
          "Falha: o que o usuário vê quando o defeito é executado.",
          "Um defeito pode ficar escondido por anos sem causar falha.",
        ],
        questions: [
          cards("O programador confundiu dias com meses. O que é isso?", [
            "Erro",
            "Defeito",
            "Falha",
          ]),
          cards("A linha do código com a conta errada é o quê?", [
            "Defeito",
            "Erro",
            "Falha",
          ]),
          cards("A tela mostrou multa de R$ 900 por um dia. O que é isso?", [
            "Falha",
            "Erro",
            "Defeito",
          ]),
          list("Qual é a ordem comum dos problemas?", [
            "Erro, defeito, falha",
            "Falha, erro, defeito",
            "Defeito, falha, erro",
          ]),
          cards("Bug é outro nome para quê?", [
            "Defeito",
            "Usuário",
            "Requisito",
          ]),
          list("Pode existir defeito sem falha?", [
            "Sim, se aquele trecho nunca for executado",
            "Não, todo defeito aparece no primeiro dia",
            "Não, o computador corrige sozinho",
          ]),
          list(
            "Uma função com defeito só roda em ano bissexto. Quando surge a falha?",
            [
              "Quando o ano for bissexto",
              "Todos os dias, a cada empréstimo feito",
              "Nunca, ano bissexto não conta",
            ],
          ),
          list("Requisito escrito errado também gera defeito?", [
            "Sim, o código sai certo para a coisa errada",
            "Não, só o código pode ter algum defeito",
            "Não, requisito é só papel",
          ]),
          list("O teste encontra principalmente o quê?", [
            "Falhas, que levam aos defeitos",
            "O nome de quem errou o código",
            "As férias da equipe",
          ]),
          list("O que é depurar (debug)?", [
            "Localizar e corrigir a causa da falha",
            "Apagar o sistema e começar de novo",
            "Avisar o cliente que está tudo bem",
          ]),
        ],
      },
      {
        title: "Garantia, controle e teste",
        summary: [
          "Garantia da qualidade (QA): cuida do processo, para prevenir.",
          "Controle da qualidade (QC): examina o produto, para encontrar problemas.",
          "Teste é uma parte do controle. Qualidade é tarefa de toda a equipe.",
        ],
        questions: [
          list("Qual cuida do processo e previne?", [
            "Garantia da qualidade",
            "Controle da qualidade",
            "Suporte ao cliente",
          ]),
          list("Qual examina o produto pronto?", [
            "Controle da qualidade",
            "Garantia da qualidade",
            "Gestão de pessoas",
          ]),
          list("Definir que todo código passa por revisão é o quê?", [
            "Garantia, porque muda o processo",
            "Controle, porque olha o produto pronto",
            "Marketing do sistema",
          ]),
          list("Executar o sistema em busca de falhas é o quê?", [
            "Controle da qualidade",
            "Garantia da qualidade",
            "Levantamento de requisitos",
          ]),
          list("QA é a sigla de quê?", [
            "Quality Assurance",
            "Quick Answer",
            "Query Access",
          ]),
          list("De quem é a responsabilidade pela qualidade?", [
            "De toda a equipe",
            "Só de quem testa no final",
            "Só do cliente que paga",
          ]),
          list('"Deixa que o testador acha." Qual é o problema dessa frase?', [
            "Quem programa também previne defeitos",
            "O testador vai ganhar um salário maior",
            "Nenhum, a divisão é essa",
          ]),
          list("Corrigir um defeito fica mais caro quando ele é achado onde?", [
            "Depois da entrega, com o usuário",
            "No papel, ao ler os requisitos",
            "Na revisão do código",
          ]),
          list("Por que fica mais caro depois?", [
            "É preciso refazer, testar e reinstalar",
            "O programador cobra o dobro por raiva",
            "O computador do cliente é mais lento",
          ]),
          list("Achar o defeito cedo ajuda em quê?", [
            "Economiza tempo e dinheiro",
            "Deixa o sistema com menos testes",
            "Evita conversar com o cliente",
          ]),
        ],
      },
    ],
  },
  {
    title: "Unidade 2 · História da qualidade",
    description: "Aulas 2 e 3",
    goal: "Ver como a ideia de qualidade nasceu na indústria e chegou ao software.",
    lessons: [
      {
        title: "Do artesão à inspeção",
        summary: [
          "O artesão fazia tudo e conferia a própria peça.",
          "Com as fábricas, a produção cresceu e surgiram os inspetores no fim da linha.",
          "Inspecionar no fim acha o defeito, mas não evita que ele nasça.",
        ],
        questions: [
          list("Quem conferia a qualidade na época do artesão?", [
            "O próprio artesão",
            "Um inspetor contratado",
            "Um computador",
          ]),
          list("O que mudou com as fábricas?", [
            "Muitas peças e pessoas só para conferir",
            "As peças passaram a ser feitas uma a uma",
            "Ninguém mais conferia",
          ]),
          list("Onde ficava o inspetor?", [
            "No fim da linha de produção",
            "Na casa de cada cliente da fábrica",
            "Na sala do dono",
          ]),
          list("Qual é o limite da inspeção no fim?", [
            "Separa a peça ruim, mas não evita o defeito",
            "Deixa a peça boa mais fraca do que a ruim",
            "Só funciona com madeira",
          ]),
          list("Peça ruim jogada fora no fim da linha representa o quê?", [
            "Desperdício de tempo e material",
            "Economia para a fábrica",
            "Lucro extra do inspetor",
          ]),
          list("Qual prática de software lembra a inspeção no fim?", [
            "Testar só na véspera da entrega",
            "Revisar o requisito no primeiro dia",
            "Conversar com o usuário toda semana",
          ]),
          list("Conferir 100% das peças à mão sempre funciona?", [
            "Não, a pessoa cansa e deixa passar",
            "Sim, o ser humano nunca erra ao conferir",
            "Sim, se a peça for grande",
          ]),
          list("Qual ideia veio depois da inspeção?", [
            "Controlar o processo, não só a peça",
            "Parar de fabricar em quantidade",
            "Vender a peça ruim mais cara",
          ]),
          list("Peças trocáveis entre si exigiram o quê?", [
            "Medidas padronizadas",
            "Preços muito diferentes",
            "Uma cor para cada peça",
          ]),
          list("O que a história ensina para o software?", [
            "Prevenir vale mais que só conferir no fim",
            "O melhor é voltar a trabalhar sozinho",
            "Quanto menos conferir, melhor",
          ]),
        ],
      },
      {
        title: "Shewhart, Deming e o PDCA",
        summary: [
          "Walter Shewhart (anos 1920): gráficos de controle, com estatística.",
          "W. Edwards Deming levou essas ideias ao Japão, a partir de 1950.",
          "PDCA: planejar, fazer, checar e agir. Depois recomeça.",
        ],
        questions: [
          cards("Quem criou o gráfico de controle?", [
            "Walter Shewhart",
            "Steve Jobs",
            "Ada Lovelace",
          ]),
          list("O que Shewhart usou para controlar a produção?", [
            "Estatística",
            "Propaganda na rádio",
            "Sorteio entre operários",
          ]),
          cards("Para que país Deming levou suas ideias em 1950?", [
            "Japão",
            "Brasil",
            "Portugal",
          ]),
          list("O que significa PDCA?", [
            "Planejar, fazer, checar e agir",
            "Programar, depurar, compilar e apagar",
            "Produzir, distribuir, cobrar e arquivar",
          ]),
          cards("Em que etapa do PDCA se compara o resultado com o plano?", [
            "Checar",
            "Fazer",
            "Planejar",
          ]),
          cards("Em que etapa se corrige e se padroniza o que deu certo?", [
            "Agir",
            "Fazer",
            "Planejar",
          ]),
          list("O que vem depois da última etapa do PDCA?", [
            "O ciclo recomeça",
            "O projeto é cancelado",
            "Nada, terminou para sempre",
          ]),
          cards(
            "Meta: reduzir falhas do BiblioTech de 10 para 4 por mês. Qual etapa?",
            ["Planejar", "Checar", "Agir"],
          ),
          cards("A equipe contou as falhas do mês: foram 6. Qual etapa?", [
            "Checar",
            "Fazer",
            "Planejar",
          ]),
          list(
            "O gráfico mostrou um ponto muito fora do normal. O que fazer?",
            [
              "Investigar a causa daquele ponto",
              "Apagar o ponto para o gráfico ficar bonito",
              "Trocar toda a equipe no mesmo dia",
            ],
          ),
        ],
      },
      {
        title: "Juran, Crosby e Ishikawa",
        summary: [
          "Joseph Juran: qualidade é adequação ao uso. Planejar, controlar e melhorar.",
          "Philip Crosby: fazer certo da primeira vez, zero defeito, seguir os requisitos.",
          'Kaoru Ishikawa: diagrama de causa e efeito, a "espinha de peixe".',
        ],
        questions: [
          cards("Quem definiu qualidade como adequação ao uso?", [
            "Juran",
            "Crosby",
            "Ishikawa",
          ]),
          cards("Quem defendeu fazer certo da primeira vez?", [
            "Crosby",
            "Juran",
            "Shewhart",
          ]),
          cards("Quem criou o diagrama em espinha de peixe?", [
            "Ishikawa",
            "Deming",
            "Crosby",
          ]),
          list("Para Crosby, qualidade é seguir o quê?", [
            "Os requisitos",
            "A moda do momento",
            "A vontade do vendedor",
          ]),
          list("As três partes da trilogia de Juran são quais?", [
            "Planejar, controlar e melhorar",
            "Comprar, vender e guardar",
            "Entrada, processamento e saída",
          ]),
          list(
            "O sistema segue o documento, mas ninguém consegue usar. O que Juran diria?",
            [
              "Não é adequado ao uso",
              "Tem qualidade, seguiu o documento inteiro",
              "Falta mais documento",
            ],
          ),
          list("Para que serve o diagrama de Ishikawa?", [
            "Organizar as causas de um problema",
            "Desenhar o banco de dados do sistema",
            "Calcular o salário da equipe",
          ]),
          list("Na espinha de peixe, o que fica na cabeça?", [
            "O problema",
            "A solução já pronta",
            "O nome do chefe",
          ]),
          list('"Zero defeito" quer dizer o quê?', [
            "Buscar fazer certo, não aceitar o erro normal",
            "Esconder do cliente os defeitos encontrados",
            "Proibir que alguém teste",
          ]),
          list("Problema: multas erradas. O que entra nas espinhas?", [
            "Causas possíveis: regra, código, dados",
            "Os nomes dos alunos com multa atrasada",
            "Elogios ao sistema",
          ]),
        ],
      },
      {
        title: "Ferramentas para achar a causa",
        summary: [
          "Pareto: poucas causas geram a maior parte dos problemas (80/20).",
          '5 porquês: pergunte "por quê?" até chegar à causa raiz.',
          "Folha de verificação: conta quantas vezes cada problema ocorre.",
        ],
        questions: [
          list("O que diz a ideia de Pareto?", [
            "Poucas causas geram a maioria dos problemas",
            "Todas as causas têm sempre o mesmo peso",
            "Os problemas somem sozinhos",
          ]),
          cards(
            "O que resolver primeiro?\nCausa        | Falhas\nMulta errada | 40\nBusca lenta  | 6\nTexto torto  | 4",
            ["Multa errada", "Texto torto", "Busca lenta"],
          ),
          cards("Multa errada tem 40 de 50 falhas. Quanto é?", [
            "80%",
            "40%",
            "50%",
          ]),
          list("Para que servem os 5 porquês?", [
            "Chegar à causa raiz",
            "Achar cinco culpados na equipe",
            "Fazer cinco testes iguais",
          ]),
          list("É obrigatório perguntar exatamente 5 vezes?", [
            "Não, pare quando chegar à causa raiz",
            "Sim, com 4 ou 6 o método é inválido",
            "Sim, uma para cada dia útil",
          ]),
          list(
            "Qual é a causa raiz?\nMulta errada. Por quê?\nContou domingo. Por quê?\nA regra não dizia nada.",
            [
              "A regra incompleta",
              "O domingo ter 24 horas",
              "A multa ser cobrada",
            ],
          ),
          list(
            "Corrigir só o valor na tela, sem achar a causa. O que tende a ocorrer?",
            [
              "O problema volta",
              "O sistema fica mais rápido",
              "O defeito some de vez",
            ],
          ),
          list("O que uma folha de verificação registra?", [
            "Quantas vezes cada problema ocorreu",
            "A assinatura do cliente no contrato",
            "As senhas dos usuários",
          ]),
          cards(
            "50 falhas: 30 de dados, 15 de código e 5 de tela. Qual é a porcentagem de dados?",
            ["60%", "30%", "15%"],
          ),
          list("Por que usar dados em vez de palpite?", [
            "Mostram onde o esforço rende mais",
            "Deixam a reunião mais demorada",
            "Agradam a quem gosta de gráfico",
          ]),
        ],
      },
      {
        title: "A qualidade chega ao software",
        summary: [
          'Em 1968, uma conferência da OTAN discutiu a "crise do software": atrasos, custos e falhas.',
          "Dela ganhou força o nome Engenharia de Software.",
          "Casos famosos: Ariane 5 (1996), Mars Climate Orbiter (1999) e Therac-25.",
        ],
        questions: [
          list("O que foi a crise do software?", [
            "Projetos atrasados, caros e com falhas",
            "Falta de energia elétrica nas empresas",
            "Proibição de vender computadores",
          ]),
          list("Que área ganhou força após a conferência de 1968?", [
            "Engenharia de Software",
            "Design de moda digital",
            "Edição de vídeos e fotos",
          ]),
          list(
            "O foguete Ariane 5 se perdeu em 1996. Qual foi a causa ligada ao software?",
            [
              "Um número grande demais para o tipo usado",
              "Um vírus que veio em um e-mail da equipe",
              "Falta de combustível",
            ],
          ),
          list(
            "O código do Ariane 5 veio do Ariane 4 e não foi testado para o novo voo. Qual é a lição?",
            [
              "Código reaproveitado precisa de novo teste",
              "Nunca se deve reaproveitar nenhum código",
              "Foguete não precisa de teste",
            ],
          ),
          list("A sonda Mars Climate Orbiter se perdeu em 1999. Por quê?", [
            "Duas equipes usaram unidades diferentes",
            "A sonda foi pintada com a cor errada",
            "O teclado da base quebrou",
          ]),
          list(
            "Que teste ajudaria a evitar o caso da sonda Mars Climate Orbiter?",
            [
              "Teste de integração entre as partes",
              "Teste de cor e brilho de cada tela",
              "Teste de digitação do operador",
            ],
          ),
          list("O que era o Therac-25?", [
            "Aparelho de radioterapia com falhas graves",
            "Primeiro celular com tela sensível ao toque",
            "Um jogo dos anos 1980",
          ]),
          list("O que o caso Therac-25 mostra?", [
            "Falha de software pode ferir e matar pessoas",
            "Software de hospital não pode ter defeito visual",
            "Máquina antiga é sempre melhor",
          ]),
          list(
            "Em julho de 2024, uma atualização da CrowdStrike travou milhões de PCs. O que faltou?",
            [
              "Validar melhor e liberar aos poucos",
              "Avisar que a atualização era colorida",
              "Usar um computador maior",
            ],
          ),
          list("Que sistemas pedem mais rigor nos testes?", [
            "Os que põem vidas ou dinheiro em risco",
            "Os que têm o menor número de telas",
            "Os que são feitos em grupo",
          ]),
        ],
      },
    ],
  },
  {
    title: "Unidade 3 · Padrões de qualidade de software",
    description: "Aulas 4 e 5",
    goal: "Saber para que servem as normas e quais são as principais.",
    lessons: [
      {
        title: "O que é uma norma",
        summary: [
          "Norma: acordo escrito sobre como fazer ou avaliar algo.",
          "ISO: organização internacional. ABNT: representa o Brasil. IEC: área elétrica e eletrônica.",
          "NBR ISO: norma internacional adotada no Brasil.",
        ],
        questions: [
          list("Para que serve uma norma?", [
            "Dar um padrão comum para fazer e avaliar",
            "Impedir que empresas pequenas funcionem",
            "Decidir o preço do software",
          ]),
          list("O que é a ISO?", [
            "Organização internacional de normas",
            "Marca de computadores portáteis",
            "Lei brasileira de trânsito",
          ]),
          cards("Que entidade cuida das normas técnicas no Brasil?", [
            "ABNT",
            "CBF",
            "FGTS",
          ]),
          list('O que indica "NBR ISO" no nome?', [
            "Norma internacional adotada no Brasil",
            "Norma que só vale fora do Brasil",
            "Norma que foi cancelada",
          ]),
          cards("Tomadas com o mesmo formato são exemplo de quê?", [
            "Padronização",
            "Concorrência",
            "Coincidência",
          ]),
          list("Seguir norma é sempre obrigatório por lei?", [
            "Não, mas lei ou contrato pode exigir",
            "Sim, toda norma técnica é uma lei federal",
            "Não, norma é proibida em contrato",
          ]),
          list(
            "Qual é a vantagem para quem compra um software que segue norma?",
            [
              "Tem um critério conhecido para avaliar",
              "Recebe o software sempre de graça",
              "Não precisa testar nada",
            ],
          ),
          list("O que é certificação?", [
            "Confirmação de que os requisitos são atendidos",
            "Elogio que a empresa escreve sobre si mesma",
            "Curso obrigatório de inglês",
          ]),
          list("Quem deve fazer a certificação?", [
            "Um organismo independente",
            "O dono da empresa avaliada",
            "O cliente mais antigo",
          ]),
          list(
            "A empresa segue a norma no papel e ignora no dia a dia. O que há?",
            [
              "Aparência de qualidade, sem resultado",
              "Qualidade garantida pelo documento",
              "Economia bem feita",
            ],
          ),
        ],
      },
      {
        title: "ISO 9001: gestão da qualidade",
        summary: [
          "ISO 9001: requisitos para o sistema de gestão da qualidade de qualquer empresa.",
          "Princípios: foco no cliente, liderança, melhoria contínua, decisão com evidência.",
          "Certifica o processo da empresa, não cada produto.",
        ],
        questions: [
          list("A ISO 9001 serve para qual tipo de empresa?", [
            "Qualquer uma, de qualquer área",
            "Só fábricas de automóveis",
            "Só empresas de software",
          ]),
          list("O que a ISO 9001 certifica?", [
            "O sistema de gestão da empresa",
            "Cada linha do código do programa",
            "A beleza do produto",
          ]),
          list("Qual é um princípio da ISO 9001?", [
            "Foco no cliente",
            "Foco no concorrente",
            "Segredo entre setores",
          ]),
          list('"Decisão com evidência" quer dizer o quê?', [
            "Decidir com base em dados",
            "Decidir pelo cargo mais alto",
            "Decidir por votação secreta",
          ]),
          cards(
            "Registrar uma reclamação, achar a causa e evitar que volte. O que é?",
            ["Ação corretiva", "Propaganda", "Ação judicial"],
          ),
          list("O que é uma auditoria?", [
            "Verificação organizada do que é praticado",
            "Festa de encerramento do projeto",
            "Backup mensal dos arquivos",
          ]),
          list("Empresa com ISO 9001 nunca entrega software com defeito?", [
            "Entrega, mas tem processo para tratar",
            "Verdade, a norma impede qualquer defeito",
            "Verdade, por isso não testa",
          ]),
          list("O que é melhoria contínua?", [
            "Melhorar sempre, em pequenos passos",
            "Trocar tudo de uma vez a cada dez anos",
            "Manter o que existe para sempre",
          ]),
          list("Procedimento escrito ajuda em quê?", [
            "Todos fazem do mesmo jeito",
            "Ninguém precisa mais pensar",
            "O chefe pode sair de férias para sempre",
          ]),
          list("Qual destas é evidência em uma auditoria?", [
            "Registro das revisões feitas",
            "A promessa de fazer amanhã",
            "A lembrança do gerente",
          ]),
        ],
      },
      {
        title: "Da ISO 9126 à ISO 25010",
        summary: [
          "ISO/IEC 9126: modelo antigo de qualidade de software, com 6 características.",
          "ISO/IEC 25010: substituiu a 9126 em 2011 e foi atualizada em 2023, com 9 características.",
          "Livros mais antigos citam a 9126: a ideia é a mesma, os nomes mudaram.",
        ],
        questions: [
          cards("Qual norma substituiu a ISO 9126?", [
            "ISO/IEC 25010",
            "ISO 9001",
            "ISO 14001",
          ]),
          cards("Quantas características tem a ISO 25010 de 2023?", [
            "9",
            "6",
            "2",
          ]),
          cards("Quantas tinha a ISO 9126?", ["6", "9", "15"]),
          list("Seu livro de 2006 cita a ISO 9126. O que fazer?", [
            "Aprender a ideia e conferir a norma atual",
            "Jogar o livro fora, está tudo errado",
            "Usar só a 9126 nos projetos novos",
          ]),
          list("A que família pertence a ISO 25010?", [
            "SQuaRE, a série 25000",
            "Bluetooth, a série 5000",
            "Office, a série 365",
          ]),
          list("O que a ISO 25010 descreve?", [
            "Características da qualidade do produto",
            "O passo a passo para formatar um PC",
            "O salário de quem testa",
          ]),
          cards('Em 2023, qual foi o novo nome de "portabilidade"?', [
            "Flexibilidade",
            "Velocidade",
            "Leveza",
          ]),
          list('Em 2023, qual foi o novo nome de "usabilidade"?', [
            "Capacidade de interação",
            "Beleza geral da tela",
            "Tempo total de uso",
          ]),
          list(
            "Que característica entrou em 2023, ligada a não ferir pessoas?",
            [
              "Segurança contra danos (safety)",
              "Tamanho do arquivo instalado",
              "Quantidade de idiomas",
            ],
          ),
          list("Por que as normas mudam?", [
            "A tecnologia e o uso mudam",
            "O papel antigo perde a cor",
            "Para confundir os estudantes",
          ]),
        ],
      },
      {
        title: "Outras normas e padrões da equipe",
        summary: [
          "ISO/IEC/IEEE 12207: processos do ciclo de vida. 29119: testes. 27001: segurança da informação.",
          "Padrão interno: regras da própria equipe, como nomes e revisão.",
          "Escolha o que resolve um problema real. Norma demais também atrapalha.",
        ],
        questions: [
          cards("Qual norma trata de processos do ciclo de vida do software?", [
            "12207",
            "27001",
            "9126",
          ]),
          cards("Qual norma trata de testes de software?", [
            "29119",
            "14001",
            "12207",
          ]),
          cards("Qual norma trata de segurança da informação?", [
            "27001",
            "29119",
            "9001",
          ]),
          list("O que é um padrão interno?", [
            "Regra combinada pela própria equipe",
            "Lei votada pelo Congresso",
            "Peça que fica dentro do gabinete",
          ]),
          list('"Todo nome de função começa com verbo." O que é isso?', [
            "Padrão interno de código",
            "Norma internacional ISO",
            "Requisito do usuário",
          ]),
          list(
            "Equipe de 3 alunos quer adotar 12 normas de uma vez. O que sugerir?",
            [
              "Começar por poucas regras úteis",
              "Adotar todas, mesmo sem ler nenhuma",
              "Desistir de ter qualquer regra",
            ],
          ),
          list("O que é um checklist de qualidade?", [
            "Lista do que conferir antes de entregar",
            "Lista de compras do laboratório",
            "Lista de quem faltou",
          ]),
          list("Qual item cabe no checklist do BiblioTech?", [
            "Todas as telas mostram mensagem de erro clara",
            "O programador estava de bom humor no dia",
            "O teclado é novo",
          ]),
          list(
            "Um hospital vai comprar um sistema. Que norma pesa mais nos dados dos pacientes?",
            [
              "27001, de segurança da informação",
              "A norma do tamanho das folhas de papel",
              "Nenhuma, dado de saúde é público",
            ],
          ),
          list("Padrão que ninguém consegue seguir. O que fazer?", [
            "Rever e simplificar",
            "Manter e punir quem não segue",
            "Escrever outro mais longo",
          ]),
        ],
      },
    ],
  },
  {
    title: "Unidade 4 · Requisitos de qualidade",
    description: "Aulas 6 e 7",
    goal: "Entender funcionalidade, desempenho, robustez, reusabilidade e portabilidade.",
    lessons: [
      {
        title: "Funcionalidade",
        summary: [
          "Funcionalidade: o sistema faz o que foi pedido, completo e correto.",
          "Três perguntas: tem tudo? o resultado está certo? serve para a tarefa?",
          "Regra do BiblioTech: até 3 livros por aluno, por 7 dias.",
        ],
        questions: [
          list("O que é funcionalidade?", [
            "Fazer o que foi pedido, corretamente",
            "Funcionar mesmo sem energia elétrica",
            "Ter muitos botões na tela",
          ]),
          list(
            "Pediram emprestar, devolver e renovar. Falta renovar. O que falhou?",
            [
              "A função não está completa",
              "O resultado saiu errado",
              "O sistema ficou lento",
            ],
          ),
          list(
            "Emprestou no dia 3 por 7 dias e mostrou devolução no dia 12. O que falhou?",
            [
              "O resultado não está correto",
              "Faltou uma função no menu",
              "A tela está sem cor",
            ],
          ),
          cards("Emprestado no dia 3, por 7 dias. Quando devolver?", [
            "Dia 10",
            "Dia 9",
            "Dia 12",
          ]),
          list(
            "O aluno já tem 3 livros e pede outro. O que o sistema deve fazer?",
            [
              "Recusar e explicar o limite",
              "Aceitar, pois ele gosta de ler",
              "Fechar o programa",
            ],
          ),
          cards(
            "O que aparece na tela?\ndef pode(qtd):\n    return qtd < 3\n\nprint(pode(2), pode(3))",
            ["True False", "True True", "False True"],
          ),
          cards(
            "O que aparece na tela?\ndef multa(dias):\n    return dias * 0.5\n\nprint(multa(4))",
            ["2.0", "4.5", "0.5"],
          ),
          list("Sistema com 50 funções e só 5 usadas. O que isso indica?", [
            "Mais função não é mais qualidade",
            "Quanto mais funções, melhor o sistema",
            "Os usuários estão errados",
          ]),
          list(
            "Relatório certo, mas o usuário precisa refazer tudo à mão. O que falta?",
            [
              "Servir para a tarefa dele",
              "Mais números no relatório",
              "Uma senha maior",
            ],
          ),
          list("De onde sai a lista do que o sistema deve fazer?", [
            "Dos requisitos combinados com o cliente",
            "Da imaginação de quem vai programar",
            "Do manual do sistema operacional",
          ]),
        ],
      },
      {
        title: "Desempenho",
        summary: [
          "Desempenho: tempo de resposta, uso de memória e quantos usuários aguenta.",
          "Teste de carga: uso esperado. Teste de estresse: além do limite.",
          'Requisito bom tem número: "95% das buscas em até 2 segundos".',
        ],
        questions: [
          list("O que é tempo de resposta?", [
            "Tempo entre o pedido e o resultado",
            "Horário em que o suporte atende",
            "Idade do computador",
          ]),
          cards("Qual teste usa a quantidade esperada de usuários?", [
            "Carga",
            "Estresse",
            "Digitação",
          ]),
          cards("Qual teste passa do limite para ver o que acontece?", [
            "Estresse",
            "Carga",
            "Ortografia",
          ]),
          list("Qual requisito de desempenho dá para testar?", [
            "Aceitar 200 alunos ao mesmo tempo",
            "Aguentar bastante gente sem problema",
            "Ser rápido como os melhores",
          ]),
          cards("Tempos de 1, 2, 2, 3 e 2 segundos. Qual é a média?", [
            "2 s",
            "3 s",
            "10 s",
          ]),
          cards("De 200 buscas, 190 ficaram em até 2 s. Quanto é?", [
            "95%",
            "90%",
            "19%",
          ]),
          list("A meta era 95% em até 2 s, e deu 190 de 200. Passou?", [
            "Sim, atingiu a meta exata",
            "Não, faltaram 10 buscas",
            "Não dá para calcular",
          ]),
          list(
            "Rápido com 10 livros e lento com 50 mil. O que faltou testar?",
            [
              "Volume de dados real",
              "A cor do botão de busca",
              "O nome do arquivo",
            ],
          ),
          cards(
            "O que aparece na tela?\nt = [1, 2, 9]\nprint(sum(t) / len(t))",
            ["4.0", "9.0", "12.0"],
          ),
          list(
            "Um só pedido demorou 9 s e puxou a média. O que olhar também?",
            [
              "A distribuição, não só a média",
              "Só o pedido mais rápido de todos",
              "Só o nome do usuário",
            ],
          ),
        ],
      },
      {
        title: "Robustez",
        summary: [
          "Robustez: aguentar entrada errada e situação inesperada sem quebrar.",
          "O sistema avisa, protege os dados e continua.",
          "Teste: vazio, texto no lugar de número, negativo, sem internet.",
        ],
        questions: [
          list("O que é robustez?", [
            "Aguentar situações inesperadas",
            "Pesar mais que os concorrentes",
            "Ter uma senha muito longa",
          ]),
          list(
            'O usuário digita "abc" na quantidade. O que um sistema robusto faz?',
            [
              "Avisa e pede um número",
              "Fecha sem salvar nada",
              "Aceita e calcula errado",
            ],
          ),
          cards('Qual erro aparece?\nidade = int("abc")', [
            "ValueError",
            "TypeError",
            "NameError",
          ]),
          cards(
            'O que aparece na tela?\ntry:\n    n = int("abc")\nexcept ValueError:\n    print("Digite um número")',
            ["Digite um número", "abc", "ValueError"],
          ),
          list("A internet cai no meio do empréstimo. O que esperar?", [
            "Não perder nem duplicar o registro",
            "Registrar duas vezes, por garantia",
            "Apagar o cadastro do aluno",
          ]),
          cards('Qual entrada testa a robustez do campo "dias"?', [
            "-5",
            "7",
            "3",
          ]),
          list(
            'Mensagem "Erro 0x8F: exceção não tratada". Qual é o problema?',
            [
              "O usuário não sabe o que fazer",
              "A mensagem é curta demais para o programador",
              "O número devia ser maior",
            ],
          ),
          list(
            "O que aparece na tela?\ndef media(n):\n    if not n:\n        return 0\n    return sum(n) / len(n)\n\nprint(media([]))",
            ["0", "ZeroDivisionError", "[]"],
          ),
          list(
            "Qual erro aparece?\nnotas = []\nprint(sum(notas) / len(notas))",
            ["ZeroDivisionError", "IndexError", "ValueError"],
          ),
          list('Esconder o erro com "except: pass" é boa ideia?', [
            "Não, o problema fica escondido",
            "Sim, o usuário nunca vai notar nada",
            "Sim, o defeito some do código",
          ]),
        ],
      },
      {
        title: "Reusabilidade",
        summary: [
          "Reusabilidade: usar a mesma parte em outro lugar, sem copiar e colar.",
          "Ajuda: função pequena, com uma tarefa, sem depender da tela.",
          "Corrigiu em um lugar, corrigiu em todos.",
        ],
        questions: [
          list("O que é reusabilidade?", [
            "Aproveitar a mesma parte em outros lugares",
            "Usar o computador antigo por mais tempo",
            "Reciclar o papel dos relatórios",
          ]),
          list("Qual função é mais fácil de reusar?", [
            "Recebe valores e devolve o resultado",
            "Lê o teclado, calcula e imprime tudo junto",
            "Só funciona às segundas",
          ]),
          list(
            "O mesmo cálculo foi copiado em 5 telas. A regra mudou. O que ocorre?",
            [
              "É preciso mudar nos 5 lugares",
              "A regra muda sozinha em todos",
              "Nada, cópia não precisa mudar",
            ],
          ),
          list(
            "O mesmo cálculo está copiado em 5 telas. Qual é a melhor saída?",
            [
              "Uma função usada pelas 5 telas",
              "Mais uma cópia, de reserva",
              "Um comentário em cada tela",
            ],
          ),
          cards(
            "O que aparece na tela?\ndef multa(dias, valor=0.5):\n    return dias * valor\n\nprint(multa(2), multa(2, 1))",
            ["1.0 2", "2.0 1", "1.0 1.0"],
          ),
          list(
            "No código multa(dias, valor=0.5), o que o parâmetro valor permite?",
            [
              "Usar a função com outro preço",
              "Deixar a função mais lenta",
              "Impedir o uso sem valor",
            ],
          ),
          list("Biblioteca pronta é um exemplo de quê?", [
            "Reuso de código",
            "Falta de trabalho",
            "Portabilidade física",
          ]),
          list("Antes de usar uma biblioteca de terceiros, o que conferir?", [
            "Licença, atualizações e segurança",
            "Se o logotipo dela é bonito",
            "O tamanho do nome",
          ]),
          list("Código reaproveitado dispensa teste?", [
            "Não, o novo contexto pode ser diferente",
            "Sim, se já funcionou, funciona sempre",
            "Sim, menos aos sábados",
          ]),
          list("Uma função faz 6 tarefas. Por que é difícil reusar?", [
            "Quem precisa de uma leva as outras cinco",
            "O nome dela fica curto demais para achar",
            "O Python só aceita até três tarefas",
          ]),
        ],
      },
      {
        title: "Portabilidade",
        summary: [
          "Portabilidade: funcionar em outro sistema, navegador ou aparelho com pouco esforço.",
          "Cuidados: caminhos de arquivo, tamanho de tela, versão, acentuação.",
          "Teste nos ambientes que o usuário realmente tem.",
        ],
        questions: [
          list("O que é portabilidade?", [
            "Funcionar em outros ambientes com pouco ajuste",
            "Caber dentro do bolso da calça do usuário",
            "Ter uma porta de entrada USB",
          ]),
          cards(
            "O sistema só abre no computador do programador. O que falta?",
            ["Portabilidade", "Reusabilidade", "Mais comentários"],
          ),
          list("Qual caminho atrapalha a portabilidade?", [
            "C:\\Users\\Ana\\dados.txt",
            "dados/livros.txt",
            "livros.txt",
          ]),
          list("Por que um caminho com C:\\Users\\Ana atrapalha?", [
            "Só existe naquele computador",
            "É curto demais para o Python ler",
            "Tem letras maiúsculas",
          ]),
          list("O site funciona no Chrome e quebra no Firefox. O que testar?", [
            "Os navegadores que os usuários usam",
            "Só o navegador preferido do programador",
            "A velocidade do mouse",
          ]),
          cards("70% dos alunos usam celular. Onde testar primeiro?", [
            "No celular",
            "No projetor",
            "Na impressora",
          ]),
          list('"Na minha máquina funciona." O que essa frase indica?', [
            "O ambiente do usuário é diferente",
            "O usuário não sabe ligar o computador",
            "O sistema está aprovado",
          ]),
          list("O que ajuda a repetir o mesmo ambiente em outro PC?", [
            "Listar versões e dependências do projeto",
            "Tirar uma foto da tela do programador",
            "Usar um cabo mais curto",
          ]),
          list(
            "Acentos viram símbolos estranhos em outro PC. O que conferir?",
            [
              "A codificação, como UTF-8",
              "A altura do monitor",
              "O idioma do usuário",
            ],
          ),
          cards(
            'O que aparece na tela?\nfrom pathlib import PurePosixPath\np = PurePosixPath("dados") / "a.txt"\nprint(p)',
            ["dados/a.txt", "dadosa.txt", "dados + a.txt"],
          ),
        ],
      },
    ],
  },
  {
    title: "Unidade 5 · Qualidade de produto",
    description: "Aulas 8 a 10",
    goal: "Avaliar um produto com as características da ISO 25010 e com números.",
    lessons: [
      {
        title: "Qualidade interna, externa e em uso",
        summary: [
          "Interna: o código e a estrutura. Externa: o comportamento ao executar.",
          "Em uso: o resultado para a pessoa, no ambiente dela.",
          "Uma influencia a outra: código ruim acaba aparecendo para o usuário.",
        ],
        questions: [
          cards("Código organizado e fácil de ler é qual qualidade?", [
            "Interna",
            "Externa",
            "Em uso",
          ]),
          cards("O sistema responde certo quando executado. Qual qualidade?", [
            "Externa",
            "Interna",
            "Em uso",
          ]),
          cards(
            "A bibliotecária termina o trabalho na metade do tempo. Qual qualidade?",
            ["Em uso", "Interna", "Externa"],
          ),
          list("Quem avalia a qualidade interna?", [
            "Quem lê o código",
            "Quem compra o celular",
            "Quem entrega o livro",
          ]),
          list("Dá para medir a qualidade em uso só lendo o código?", [
            "Não, é preciso observar o uso real",
            "Sim, o código mostra o que a pessoa sente",
            "Sim, contando as linhas",
          ]),
          list("Código muito confuso hoje. O que tende a ocorrer depois?", [
            "Mais defeitos a cada mudança",
            "O usuário passa a gostar mais",
            "O sistema fica menor sozinho",
          ]),
          list(
            "Tudo funciona no teste, mas os usuários voltaram ao caderno. O que investigar?",
            ["A qualidade em uso", "A marca do teclado", "O tamanho do código"],
          ),
          cards(
            "Número de funções com mais de 50 linhas mede qual qualidade?",
            ["Interna", "Em uso", "Nenhuma delas"],
          ),
          cards('"8 de 10 alunos renovaram sem ajuda." Qual qualidade?', [
            "Em uso",
            "Interna",
            "De papel",
          ]),
          list("Por que olhar as três?", [
            "Cada uma mostra um lado do produto",
            "A norma cobra por quantidade lida",
            "Duas delas são sempre iguais",
          ]),
        ],
      },
      {
        title: "ISO 25010: primeira parte",
        summary: [
          "Adequação funcional: faz o que deve. Eficiência de desempenho: rápido, sem gastar demais.",
          "Compatibilidade: convive e troca dados com outros sistemas.",
          "Capacidade de interação: fácil de aprender, usar e acessível a todos.",
        ],
        questions: [
          list('"O cálculo da multa está certo." Qual característica?', [
            "Adequação funcional",
            "Compatibilidade",
            "Eficiência de desempenho",
          ]),
          list('"A busca usa pouca memória." Qual característica?', [
            "Eficiência de desempenho",
            "Adequação funcional",
            "Capacidade de interação",
          ]),
          list(
            '"O BiblioTech recebe a lista de alunos do sistema da escola." Qual característica?',
            [
              "Compatibilidade",
              "Eficiência de desempenho",
              "Adequação funcional",
            ],
          ),
          list(
            '"Uma pessoa cega usa com leitor de tela." Qual característica?',
            [
              "Capacidade de interação",
              "Compatibilidade",
              "Eficiência de desempenho",
            ],
          ),
          list('"Falta a função de renovar." Qual característica falha?', [
            "Adequação funcional",
            "Capacidade de interação",
            "Compatibilidade",
          ]),
          list('"O aluno aprende a usar em 2 minutos." Qual característica?', [
            "Capacidade de interação",
            "Adequação funcional",
            "Compatibilidade",
          ]),
          list(
            '"Ao abrir o BiblioTech, o antivírus trava." Qual característica falha?',
            [
              "Compatibilidade",
              "Adequação funcional",
              "Capacidade de interação",
            ],
          ),
          list(
            '"O relatório leva 5 minutos para abrir." Qual característica falha?',
            [
              "Eficiência de desempenho",
              "Compatibilidade",
              "Adequação funcional",
            ],
          ),
          list(
            '"O botão Excluir fica colado no botão Salvar." Qual característica falha?',
            [
              "Capacidade de interação",
              "Compatibilidade",
              "Eficiência de desempenho",
            ],
          ),
          list(
            "Trocar dados com outro sistema e entender o que chegou tem qual nome?",
            ["Interoperabilidade", "Obsolescência", "Criptografia"],
          ),
        ],
      },
      {
        title: "ISO 25010: segunda parte",
        summary: [
          "Confiabilidade: funciona sem falhar e se recupera. Segurança: protege os dados.",
          "Manutenibilidade: fácil de mudar e testar. Flexibilidade: adapta-se a outro ambiente.",
          "Segurança contra danos (safety): não põe pessoas nem bens em risco.",
        ],
        questions: [
          cards(
            '"Depois da queda de luz, volta sem perder dados." Qual característica?',
            ["Confiabilidade", "Flexibilidade", "Manutenibilidade"],
          ),
          cards(
            '"Só a bibliotecária vê o telefone dos alunos." Qual característica?',
            ["Segurança", "Confiabilidade", "Flexibilidade"],
          ),
          cards(
            '"Mudar o valor da multa leva 5 minutos." Qual característica?',
            ["Manutenibilidade", "Segurança", "Confiabilidade"],
          ),
          cards('"Funciona no Windows e no Linux." Qual característica?', [
            "Flexibilidade",
            "Segurança",
            "Manutenibilidade",
          ]),
          list(
            '"O portão automático para se houver alguém." Qual característica?',
            ["Segurança contra danos", "Manutenibilidade", "Flexibilidade"],
          ),
          cards(
            '"O sistema caiu 6 vezes na semana." Qual característica falha?',
            ["Confiabilidade", "Segurança", "Flexibilidade"],
          ),
          cards(
            '"Qualquer um entra trocando o número no endereço." Qual característica falha?',
            ["Segurança", "Confiabilidade", "Flexibilidade"],
          ),
          cards(
            '"Mexer em uma tela quebra outras três." Qual característica falha?',
            ["Manutenibilidade", "Segurança", "Flexibilidade"],
          ),
          list('Quais são as duas "seguranças" da norma?', [
            "Proteger dados e não causar danos",
            "Proteger o teclado e a tela do PC",
            "Proteger o autor e o vendedor",
          ]),
          list(
            'Um aplicativo de receitas e um freio de carro. Onde "safety" pesa mais?',
            [
              "No freio do carro",
              "No aplicativo de receitas",
              "Nos dois pesa igual",
            ],
          ),
        ],
      },
      {
        title: "Medir o produto",
        summary: [
          "Densidade de defeitos = defeitos ÷ tamanho (por mil linhas, KLOC).",
          "Disponibilidade = tempo no ar ÷ tempo total. MTBF: tempo médio entre falhas.",
          "Número só ajuda se levar a uma decisão.",
        ],
        questions: [
          cards(
            "12 defeitos em 4 mil linhas. Qual é a densidade por mil linhas?",
            ["3", "48", "8"],
          ),
          list(
            "Sistema A: 10 defeitos em 5 KLOC. Sistema B: 9 em 3 KLOC. Qual tem maior densidade?",
            [
              "B, com 3 por KLOC",
              "A, com 10 defeitos no total",
              "Os dois são iguais",
            ],
          ),
          cards("No ar por 190 de 200 horas. Qual é a disponibilidade?", [
            "95%",
            "90%",
            "19%",
          ]),
          cards("500 horas de uso e 5 falhas. Qual é o MTBF?", [
            "100 h",
            "2.500 h",
            "5 h",
          ]),
          list("O MTBF subiu de 50 para 120 horas. O que isso significa?", [
            "Falha com menos frequência",
            "Falha muito mais vezes por dia",
            "Demora mais para ligar",
          ]),
          cards(
            "O que aparece na tela?\ndefeitos = 18\nlinhas = 6000\nprint(defeitos / (linhas / 1000))",
            ["3.0", "0.003", "18.0"],
          ),
          list(
            "Uma equipe acha poucos defeitos porque testa pouco. O que o número esconde?",
            [
              "Os defeitos que ninguém procurou",
              "A boa qualidade do código deles",
              "O nome de quem testou",
            ],
          ),
          list("Medir produtividade pelas linhas escritas é boa ideia?", [
            "Não, estimula código inchado",
            "Sim, quanto mais linhas, melhor o sistema",
            "Sim, linhas não têm defeitos",
          ]),
          list(
            "Tempo médio de correção caiu de 8 para 2 horas. O que melhorou?",
            [
              "A rapidez para resolver defeitos",
              "O número de alunos na escola",
              "A quantidade de livros",
            ],
          ),
          list("Qual medida mostra o ponto de vista do usuário?", [
            "Tarefas concluídas sem ajuda",
            "Número de arquivos no projeto",
            "Linhas de comentário",
          ]),
        ],
      },
      {
        title: "Avaliar o BiblioTech",
        summary: [
          "Passos: escolher características, definir meta, medir, comparar e recomendar.",
          "Pese o que importa mais para quem usa.",
          "Relatório: o que foi avaliado, como, resultado e sugestão.",
        ],
        questions: [
          list("Qual é o primeiro passo da avaliação de um produto?", [
            "Escolher o que avaliar e por quê",
            "Escrever a conclusão do relatório",
            "Escolher a cor da capa",
          ]),
          list("Por que definir a meta antes de medir?", [
            "Para não adaptar a meta ao resultado",
            "Para terminar o relatório mais tarde",
            "Para gastar mais papel",
          ]),
          cards(
            "Notas de 0 a 10 com peso: função 8 (peso 3) e interação 6 (peso 2). Qual é o total?",
            ["36", "14", "28"],
          ),
          cards("Total de 36 com pesos que somam 5. Qual é a média?", [
            "7,2",
            "36",
            "5",
          ]),
          list("Meta: 90% das buscas certas. Resultado: 46 de 50. Passou?", [
            "Sim, 92%",
            "Não, 46%",
            "Não, faltou um acerto",
          ]),
          list("Meta: disponibilidade de 99%. Medido: 97%. O que escrever?", [
            "Abaixo da meta, com causa e sugestão",
            "Dentro da meta, 97 é quase igual a 99",
            "Não escrever nada",
          ]),
          list("Qual recomendação é útil?", [
            "Criar índice na busca por título, hoje em 9 s",
            "Melhorar bastante o sistema em geral",
            "O sistema é ruim, comprem outro",
          ]),
          list("O que não pode faltar no relatório?", [
            "Como cada medida foi feita",
            "O apelido dos programadores",
            "Uma piada na abertura",
          ]),
          list(
            "Você ajudou a criar o sistema que vai avaliar. O que considerar?",
            [
              "Pedir também a avaliação de outra pessoa",
              "Dar nota maior, você sabe o esforço",
              "Esconder que participou",
            ],
          ),
          list(
            "Qual característica pesa mais para a bibliotecária que empresta 100 livros por dia?",
            [
              "Rapidez e facilidade de uso",
              "O nome da linguagem usada",
              "O tamanho do instalador",
            ],
          ),
        ],
      },
    ],
  },
  {
    title: "Unidade 6 · Ergonomia e usabilidade",
    description: "Aulas 11 a 14",
    goal: "Avaliar se o sistema respeita as pessoas que usam.",
    lessons: [
      {
        title: "Ergonomia",
        summary: [
          "Ergonomia: adaptar o trabalho e as ferramentas às pessoas, não o contrário.",
          "Física: corpo e postura. Cognitiva: atenção, memória e decisão.",
          "No software: menos esforço, menos erro, menos cansaço.",
        ],
        questions: [
          list("O que é ergonomia?", [
            "Adaptar o trabalho à pessoa",
            "Treinar a pessoa até ela aguentar",
            "Economizar energia elétrica",
          ]),
          cards("Altura da cadeira e do monitor é qual ergonomia?", [
            "Física",
            "Cognitiva",
            "Financeira",
          ]),
          cards(
            "Lembrar 12 códigos para usar o sistema pesa em qual ergonomia?",
            ["Cognitiva", "Física", "Visual da sala"],
          ),
          list("O que um software ergonômico reduz?", [
            "Esforço, erro e cansaço",
            "O número de usuários",
            "O tamanho da tela",
          ]),
          list(
            '"O usuário é que tem de se acostumar." O que a ergonomia diz?',
            [
              "O sistema é que deve se adaptar",
              "Verdade, treino resolve qualquer tela",
              "Verdade, tela não muda",
            ],
          ),
          list(
            "A bibliotecária digita a mesma data 80 vezes por dia. O que melhora?",
            [
              "Preencher a data de hoje sozinho",
              "Pedir que ela digite mais depressa",
              "Aumentar a letra da data",
            ],
          ),
          list("Letra cinza-clara em fundo branco causa o quê?", [
            "Esforço para ler",
            "Economia de tinta na tela",
            "Mais concentração",
          ]),
          list("O que é LER?", [
            "Lesão por esforço repetitivo",
            "Linguagem de escrita rápida",
            "Licença de uso do sistema",
          ]),
          cards("Que norma brasileira do trabalho trata de ergonomia?", [
            "NR-17",
            "NR-10",
            "ISO 25010",
          ]),
          list("Pausas e boa postura ajudam quem programa e testa em quê?", [
            "Prevenir dor e erros por cansaço",
            "Escrever código sem nenhum defeito",
            "Aumentar a memória do PC",
          ]),
        ],
      },
      {
        title: "Recomendações ergonômicas na tela",
        summary: [
          "Bastien e Scapin: 8 critérios, entre eles condução, carga de trabalho, controle, gestão de erros.",
          "Condução: guiar. Carga: exigir pouco. Controle: a pessoa decide. Erros: prevenir e corrigir.",
          'Viram perguntas de teste: "o sistema avisa? dá para desfazer?".',
        ],
        questions: [
          list("Quem propôs os 8 critérios ergonômicos?", [
            "Bastien e Scapin",
            "Shewhart e Deming",
            "Ries e Trout",
          ]),
          list('"Rótulos claros mostram o que preencher." Qual critério?', [
            "Condução",
            "Gestão de erros",
            "Controle explícito",
          ]),
          list('"O sistema pede só os dados necessários." Qual critério?', [
            "Carga de trabalho",
            "Condução",
            "Gestão de erros",
          ]),
          list('"A pessoa pode cancelar a qualquer momento." Qual critério?', [
            "Controle explícito",
            "Carga de trabalho",
            "Condução",
          ]),
          list(
            '"Mensagem diz qual campo está errado e como corrigir." Qual critério?',
            ["Gestão de erros", "Controle explícito", "Carga de trabalho"],
          ),
          cards('"Salvar" em uma tela e "Gravar" em outra. O que falta?', [
            "Consistência",
            "Mais botões",
            "Uma senha",
          ]),
          list('Qual pergunta de teste vem do critério "gestão de erros"?', [
            "A mensagem explica como corrigir?",
            "O sistema foi feito em Python?",
            "O logotipo aparece no topo?",
          ]),
          list("Exclusão sem confirmação e sem desfazer. Qual é o risco?", [
            "Perder dados por um clique errado",
            "O sistema ficar rápido demais",
            "O usuário gostar menos da cor",
          ]),
          list(
            "O formulário apaga tudo quando há um erro. Que critérios falham?",
            [
              "Gestão de erros e carga de trabalho",
              "Só a escolha das cores da página",
              "Só o desempenho da rede",
            ],
          ),
          list("Para que transformar critérios em perguntas?", [
            "Para verificar de forma igual em cada tela",
            "Para o usuário responder uma prova escrita",
            "Para aumentar o manual",
          ]),
        ],
      },
      {
        title: "Padrões de interface e como testá-los",
        summary: [
          "Padrão de interface: solução conhecida para um problema comum. Ex.: busca, passo a passo, abas.",
          "O usuário já conhece, então aprende menos coisa nova.",
          "Teste o padrão: vazio, muitos itens, celular, teclado.",
        ],
        questions: [
          list("O que é um padrão de projeto de interface?", [
            "Solução conhecida para um problema comum",
            "Um desenho que ninguém nunca usou antes",
            "A cor oficial da empresa",
          ]),
          list("Qual é a vantagem para o usuário?", [
            "Já sabe como funciona",
            "Precisa ler um manual novo",
            "Recebe desconto",
          ]),
          cards(
            "Cadastro longo, dividido em etapas com progresso. Qual padrão?",
            ["Passo a passo", "Abas", "Migalhas de pão"],
          ),
          cards('"Início > Livros > Ficção" no topo. Qual padrão?', [
            "Migalhas de pão",
            "Passo a passo",
            "Busca",
          ]),
          list("5 mil livros em uma lista só. Qual padrão ajuda?", [
            "Busca com filtros e páginas",
            "Letras menores para caber tudo",
            "Música de fundo",
          ]),
          list("A busca não achou nada. O que testar na tela?", [
            "Se explica e sugere o que fazer",
            "Se fica totalmente em branco",
            "Se fecha o navegador",
          ]),
          list("Um título tem 180 letras. O que testar na lista?", [
            "Se o texto quebra ou corta sem estragar",
            "Se o autor escreveu bem o título do livro",
            "Se o livro é novo",
          ]),
          list('Que problema há em inventar um ícone novo para "salvar"?', [
            "Ninguém reconhece",
            "Fica fácil demais",
            "Gasta menos espaço",
          ]),
          list("Como testar o formulário sem usar o mouse?", [
            "Navegando com a tecla Tab",
            "Desligando o monitor",
            "Falando com o teclado",
          ]),
          list(
            'Data digitada em texto livre: "amanhã", "3/5", "05-03". Qual padrão evita isso?',
            ["Seletor de data", "Campo de texto maior", "Botão colorido"],
          ),
        ],
      },
      {
        title: "Métodos para avaliar a usabilidade",
        summary: [
          "Avaliação heurística: especialistas percorrem as telas com uma lista de princípios.",
          "Teste com usuários: pessoas reais fazem tarefas e a equipe observa.",
          "Questionário SUS: 10 perguntas, nota de 0 a 100. A média costuma ser 68.",
        ],
        questions: [
          list("Qual método usa especialistas e princípios?", [
            "Avaliação heurística",
            "Teste com usuários",
            "Questionário SUS",
          ]),
          list("Qual método observa pessoas reais fazendo tarefas?", [
            "Teste com usuários",
            "Avaliação heurística",
            "Teste de carga",
          ]),
          cards("Quantas perguntas tem o SUS?", ["10", "68", "100"]),
          cards("A média comum do SUS é qual?", ["68", "10", "100"]),
          list("O BiblioTech teve nota 82 no SUS. O que isso indica?", [
            "Acima da média",
            "Abaixo da média",
            "Que 82 pessoas gostaram",
          ]),
          list("Qual tarefa é boa para um teste com usuários?", [
            "Renove o livro que vence amanhã",
            "Clique no terceiro botão azul da direita",
            "Diga se o sistema é bonito",
          ]),
          list("O usuário travou. O que o observador faz?", [
            "Espera e anota onde ele procurou",
            "Pega o mouse e mostra o caminho",
            "Encerra e culpa o usuário",
          ]),
          cards("9 de 12 alunos concluíram a tarefa. Qual é a taxa?", [
            "75%",
            "90%",
            "12%",
          ]),
          cards("Tempos da tarefa: 40, 50 e 60 segundos. Qual é a média?", [
            "50 s",
            "60 s",
            "150 s",
          ]),
          list("Por que combinar os métodos?", [
            "Cada um encontra problemas diferentes",
            "Um deles está sempre errado",
            "O relatório precisa de três capas",
          ]),
        ],
      },
      {
        title: "Acessibilidade também é qualidade",
        summary: [
          "Acessibilidade: pessoas com deficiência conseguem usar. A WCAG traz as recomendações.",
          "Contraste mínimo de 4,5:1 para texto comum, texto alternativo e uso pelo teclado.",
          "No Brasil, a Lei Brasileira de Inclusão (2015) exige sites acessíveis.",
        ],
        questions: [
          list("O que é acessibilidade digital?", [
            "Pessoas com deficiência conseguem usar",
            "Internet grátis em lugares públicos",
            "Site que abre em qualquer país",
          ]),
          list("O que é a WCAG?", [
            "Recomendações de acessibilidade para a web",
            "Empresa que vende leitores de tela",
            "Linguagem de programação",
          ]),
          cards("Qual é o contraste mínimo da WCAG para texto comum?", [
            "4,5:1",
            "1:1",
            "2:1",
          ]),
          cards(
            "Texto com contraste de 3:1, em tamanho comum. Passa no mínimo?",
            ["Não", "Sim, com folga", "Só no celular"],
          ),
          list("Imagem sem texto alternativo atrapalha quem?", [
            "Quem usa leitor de tela",
            "Quem usa fone de ouvido grande",
            "Quem digita depressa",
          ]),
          list(
            '"Campos em vermelho são obrigatórios", só pela cor. Qual é o problema?',
            [
              "Quem não distingue cores não percebe",
              "O vermelho gasta mais bateria do celular",
              "Vermelho é proibido na web",
            ],
          ),
          cards("Vídeo de ajuda sem legenda. Quem fica de fora?", [
            "Pessoas surdas",
            "Pessoas canhotas",
            "Pessoas altas",
          ]),
          list("Que lei brasileira trata de sites acessíveis?", [
            "Lei Brasileira de Inclusão",
            "Código de Trânsito Brasileiro",
            "Lei do Inquilinato",
          ]),
          list(
            "Ferramenta automática não achou problema. O site é acessível?",
            [
              "Falta testar com pessoas e teclado",
              "Sim, a ferramenta vê absolutamente tudo",
              "Sim, para sempre",
            ],
          ),
          list("Letras ampliadas em 200% e os botões somem. O que registrar?", [
            "Um defeito de acessibilidade",
            "Um elogio ao tamanho da letra",
            "Nada, ninguém amplia",
          ]),
        ],
      },
    ],
  },
  {
    title: "Unidade 7 · Processo, maturidade e CMMI",
    description: "Aulas 15 e 16",
    goal: "Entender por que o processo influi no produto e como o CMMI avalia isso.",
    lessons: [
      {
        title: "Qualidade do processo",
        summary: [
          "Processo: passos, responsáveis e resultados combinados para fazer o software.",
          "Ideia central: processo bom tende a gerar produto bom.",
          "Sem processo, o resultado depende de heróis e de sorte.",
        ],
        questions: [
          list("O que é um processo de software?", [
            "Passos combinados para fazer o software",
            "O programa que aparece na barra de tarefas",
            "Uma ação na justiça",
          ]),
          list("Qual é a ideia central da qualidade de processo?", [
            "Processo bom tende a gerar produto bom",
            "Produto bom dispensa qualquer processo",
            "Processo longo é sempre melhor",
          ]),
          list('"Só o Leo sabe instalar o sistema." Qual é o risco?', [
            "Parar tudo se o Leo faltar",
            "O Leo ficar famoso demais na escola",
            "O sistema instalar sozinho",
          ]),
          list(
            "Dois projetos iguais: um levou 2 meses, o outro, 9. O que isso sugere?",
            [
              "Processo pouco previsível",
              "Clientes com nomes diferentes",
              "Computadores da mesma marca",
            ],
          ),
          list("O que ajuda a repetir um bom resultado?", [
            "Registrar como foi feito",
            "Torcer para dar certo de novo",
            "Trocar a equipe inteira",
          ]),
          list("Seguir um processo garante produto perfeito?", [
            "Não, mas reduz riscos e surpresas",
            "Sim, processo elimina todos os defeitos",
            "Sim, se for impresso",
          ]),
          list("Processo com 30 formulários para mudar uma cor. O que há?", [
            "Burocracia demais para o tamanho",
            "Qualidade no nível máximo",
            "Falta de formulários",
          ]),
          list("Como saber se o processo melhorou?", [
            "Comparar medidas de antes e depois",
            "Perguntar ao vendedor da ferramenta",
            "Contar as páginas do manual",
          ]),
          list("Quem deve participar da criação do processo?", [
            "Quem vai usar o processo",
            "Só quem nunca programou",
            "Só o cliente final",
          ]),
          list("O que é uma retrospectiva?", [
            "Conversa sobre o que manter e melhorar",
            "Filme sobre a história da informática",
            "Volta à versão antiga do código",
          ]),
        ],
      },
      {
        title: "O que são modelos de maturidade",
        summary: [
          "Maturidade: o quanto a organização trabalha de forma definida, medida e melhorada.",
          "O modelo tem níveis: cada um prepara o próximo. Não se pula nível.",
          "Diz o que fazer, não obriga a uma ferramenta ou método.",
        ],
        questions: [
          list("O que é maturidade de processo?", [
            "O quanto o trabalho é definido e medido",
            "A idade média das pessoas da empresa",
            "O tempo de vida do computador",
          ]),
          list("Por que os modelos têm níveis?", [
            "Mostram um caminho de melhoria por etapas",
            "Separam os sócios dos funcionários novos",
            "Definem o preço do software",
          ]),
          list("Dá para pular do nível mais baixo direto ao mais alto?", [
            "Não, cada nível é base do próximo",
            "Sim, basta pagar uma taxa maior",
            "Sim, se a empresa for pequena",
          ]),
          list("Uma empresa imatura costuma trabalhar como?", [
            "Apagando incêndios",
            "Com metas medidas",
            "Com processos padronizados",
          ]),
          list("Uma empresa madura costuma trabalhar como?", [
            "Com processo definido e medido",
            "Cada dia de um jeito novo",
            "Sem registrar nada",
          ]),
          list(
            'O modelo diz "gerencie os requisitos". Ele obriga a usar qual ferramenta?',
            [
              "Nenhuma, a empresa escolhe",
              "Sempre a mais cara do mercado",
              "Só papel e caneta",
            ],
          ),
          list("Para que uma empresa busca um nível de maturidade?", [
            "Melhorar e mostrar isso aos clientes",
            "Deixar de pagar todos os impostos",
            "Não precisar mais testar",
          ]),
          list("Empresa que só quer o selo na parede. Qual é o risco?", [
            "Gastar sem melhorar o trabalho",
            "Melhorar depressa demais",
            "Perder a parede",
          ]),
          list("Quem avalia o nível oficialmente?", [
            "Avaliadores autorizados",
            "O próprio gerente do projeto",
            "Os seguidores nas redes",
          ]),
          list("Uma equipe de escola pode usar as ideias do modelo?", [
            "Sim, em versão simples",
            "Não, é proibido para estudantes",
            "Não, só com 500 pessoas",
          ]),
        ],
      },
      {
        title: "O que é o CMMI",
        summary: [
          "CMMI: modelo de maturidade nascido na Universidade Carnegie Mellon, nos EUA.",
          "Hoje é mantido pela ISACA. A versão 3.0 é de 2023.",
          "Vale para desenvolvimento, serviços, segurança e outras áreas.",
        ],
        questions: [
          list("De onde veio o CMMI?", [
            "Universidade Carnegie Mellon, nos EUA",
            "Universidade Federal do Ceará",
            "Uma fábrica de carros do Japão",
          ]),
          cards("Quem mantém o CMMI hoje?", ["ISACA", "ABNT", "Softex"]),
          cards("De que ano é a versão 3.0 do CMMI?", ["2023", "1968", "2006"]),
          list("Os dois M de CMMI vêm de quais palavras?", [
            "Maturidade e modelo",
            "Memória e monitor",
            "Mercado e marketing",
          ]),
          list("O CMMI serve só para desenvolver software?", [
            "Não, há áreas como serviços e segurança",
            "Sim, qualquer outro uso é proibido",
            "Sim, e só na linguagem Java",
          ]),
          list('O que o CMMI organiza em "áreas de prática"?', [
            "Grupos de boas práticas",
            "Salas de treino da empresa",
            "Tipos de computador",
          ]),
          list("Qual destas é uma prática do CMMI?", [
            "Planejar e acompanhar o trabalho",
            "Escolher o uniforme da equipe",
            "Comprar o prédio da empresa",
          ]),
          list("O que é uma avaliação (appraisal) do CMMI?", [
            "Exame das práticas reais da empresa",
            "Prova escrita só com o diretor",
            "Pesquisa de preço dos concorrentes",
          ]),
          list("O que o avaliador procura?", [
            "Evidências de que a prática é usada",
            "Promessas bem escritas de mudança",
            "O currículo do porteiro",
          ]),
          list("Por que clientes grandes pedem CMMI?", [
            "Reduz o risco de contratar",
            "Deixa o contrato mais comprido",
            "Garante software de graça",
          ]),
        ],
      },
      {
        title: "Os níveis do CMMI",
        summary: [
          "1 Inicial. 2 Gerenciado. 3 Definido. 4 Gerenciado quantitativamente. 5 Em otimização.",
          "2: cada projeto é planejado. 3: padrão de toda a organização. 4: números. 5: melhoria constante.",
          "Algumas tabelas citam também o nível 0, incompleto.",
        ],
        questions: [
          cards("Qual é o nível 1?", ["Inicial", "Definido", "Gerenciado"]),
          cards("Qual é o nível 2?", [
            "Gerenciado",
            "Em otimização",
            "Inicial",
          ]),
          cards("Qual é o nível 3?", ["Definido", "Gerenciado", "Inicial"]),
          cards("Qual é o nível 5?", [
            "Em otimização",
            "Gerenciado",
            "Definido",
          ]),
          cards(
            "Cada projeto é planejado, mas cada um do seu jeito. Qual nível?",
            ["2", "3", "5"],
          ),
          cards(
            "Toda a empresa segue o mesmo padrão, adaptado a cada projeto. Qual nível?",
            ["3", "1", "2"],
          ),
          cards("Decisões baseadas em estatística do processo. Qual nível?", [
            "4",
            "2",
            "1",
          ]),
          cards('"Dá certo quando a pessoa certa está aqui." Qual nível?', [
            "1",
            "4",
            "5",
          ]),
          cards("A empresa mede, melhora e inova o tempo todo. Qual nível?", [
            "5",
            "3",
            "2",
          ]),
          list("O que diferencia o 3 do 2?", [
            "O padrão é da organização, não do projeto",
            "O 3 não precisa mais planejar os projetos",
            "O 2 usa mais estatística",
          ]),
        ],
      },
    ],
  },
  {
    title: "Unidade 8 · MPS.BR",
    description: "Aulas 17 e 18",
    goal: "Conhecer o modelo brasileiro e seus sete níveis.",
    lessons: [
      {
        title: "O que é o MPS.BR",
        summary: [
          "MPS.BR: Melhoria de Processo do Software Brasileiro, criado em 2003.",
          "É coordenado pela Softex. Compatível com o CMMI e com normas ISO.",
          "Pensado para a realidade das empresas brasileiras, também pequenas e médias.",
        ],
        questions: [
          list("O que significa MPS.BR?", [
            "Melhoria de Processo do Software Brasileiro",
            "Manual Prático do Sistema do Brasil",
            "Máquina de Programar Software do Brasil",
          ]),
          cards("Quem coordena o MPS.BR?", ["Softex", "ISACA", "NASA"]),
          cards("Em que ano o programa começou?", ["2003", "1968", "2023"]),
          list("Que empresas o modelo quis alcançar?", [
            "Também as pequenas e médias",
            "Só as multinacionais",
            "Só as que não têm sede",
          ]),
          cards("Com qual modelo ele é compatível?", [
            "CMMI",
            "SWOT",
            "Canvas",
          ]),
          list("Por que ter mais níveis que o CMMI?", [
            "Os passos ficam menores e mais acessíveis",
            "O alfabeto precisava ser usado até o fim",
            "Para dificultar a avaliação",
          ]),
          cards("Quem usa o MPS para serviços de TI consulta qual modelo?", [
            "MR-MPS-SV",
            "MR-MPS-SW",
            "ISO 9126",
          ]),
          cards("Quem desenvolve software consulta qual modelo do MPS?", [
            "MR-MPS-SW",
            "MR-MPS-SV",
            "NR-17",
          ]),
          list("O que faz o guia geral do MPS?", [
            "Descreve o modelo e os níveis",
            "Ensina a programar em Python",
            "Lista os preços dos cursos",
          ]),
          list("Uma empresa de 12 pessoas quer melhorar. O MPS.BR serve?", [
            "Sim, começa por um nível inicial",
            "Não, exige no mínimo mil pessoas",
            "Não, só atende ao governo",
          ]),
        ],
      },
      {
        title: "Os sete níveis: de G a A",
        summary: [
          "G Parcialmente Gerenciado, F Gerenciado, E Parcialmente Definido, D Definido.",
          "C Totalmente Definido, B Gerenciado Quantitativamente, A Em Otimização.",
          'Começa no G e sobe até o A. Livros antigos chamam o D de "Largamente Definido".',
        ],
        questions: [
          cards("Quantos níveis tem o MPS.BR?", ["7", "5", "3"]),
          cards("Qual é o nível mais baixo?", ["G", "A", "F"]),
          cards("Qual é o nível mais alto?", ["A", "G", "C"]),
          list("Como se chama o nível G?", [
            "Parcialmente Gerenciado",
            "Gerenciado Quantitativamente",
            "Definido",
          ]),
          list("Como se chama o nível F?", [
            "Gerenciado",
            "Parcialmente Definido",
            "Em Otimização",
          ]),
          list("Como se chama o nível A?", [
            "Em Otimização",
            "Parcialmente Gerenciado",
            "Gerenciado",
          ]),
          list("Como se chama o nível B?", [
            "Gerenciado Quantitativamente",
            "Totalmente Definido",
            "Parcialmente Definido",
          ]),
          cards("Qual é a ordem de quem está subindo?", [
            "G, F, E, D",
            "A, B, C, D",
            "D, E, F, G",
          ]),
          cards("A empresa está no F. Qual é o próximo passo?", [
            "E",
            "G",
            "A",
          ]),
          list('O livro diz que D é "Largamente Definido". O que houve?', [
            "O nome mudou nas versões novas",
            "O livro foi impresso de trás para a frente",
            "O nível D deixou de existir",
          ]),
        ],
      },
      {
        title: "MPS.BR na prática",
        summary: [
          "Níveis iniciais: gerência de projetos e de requisitos. Depois: configuração, medição, qualidade.",
          "Equivalência aproximada: F com CMMI 2, C com CMMI 3, B com 4, A com 5.",
          "Plano: ver onde está, escolher o nível, praticar, avaliar.",
        ],
        questions: [
          list("O que uma empresa costuma organizar primeiro?", [
            "Projetos e requisitos",
            "Estatística avançada do processo",
            "Inovação em inteligência artificial",
          ]),
          cards("O nível F se aproxima de qual nível do CMMI?", [
            "2",
            "5",
            "4",
          ]),
          cards("O nível C se aproxima de qual nível do CMMI?", [
            "3",
            "1",
            "5",
          ]),
          cards("O nível A se aproxima de qual nível do CMMI?", [
            "5",
            "2",
            "1",
          ]),
          list(
            "Controlar versões do código e dos documentos é qual processo?",
            ["Gerência de configuração", "Gerência de requisitos", "Aquisição"],
          ),
          list("Combinar e acompanhar o que o cliente pediu é qual processo?", [
            "Gerência de requisitos",
            "Gerência de configuração",
            "Medição",
          ]),
          list("O cliente mudou o pedido, e ninguém registrou. O que falhou?", [
            "A gerência de requisitos",
            "A tipografia do documento",
            "A velocidade da rede",
          ]),
          list("Qual é o primeiro passo do plano de melhoria?", [
            "Ver como a empresa trabalha hoje",
            "Marcar a festa da certificação",
            "Comprar o nível A",
          ]),
          list("Como a equipe do BiblioTech aplica a ideia do nível G?", [
            "Plano simples e lista de requisitos",
            "Cálculo estatístico de cada falha",
            "Contrato com 200 páginas",
          ]),
          list("CMMI ou MPS.BR para vender a uma empresa dos EUA?", [
            "CMMI, mais conhecido lá fora",
            "MPS.BR, por ser em português",
            "Nenhum, é proibido",
          ]),
        ],
      },
    ],
  },
  {
    title: "Unidade 9 · Qualidade de código",
    description: "Aula 19",
    goal: "Escrever código que outra pessoa entende e consegue mudar.",
    lessons: [
      {
        title: "Nomes e clareza",
        summary: [
          "Código é lido muito mais vezes do que é escrito.",
          "Nome bom diz o que é: dias_atraso, não d. Função começa com verbo.",
          "Número solto vira constante com nome: LIMITE = 3.",
        ],
        questions: [
          cards("Qual nome é melhor para os dias de atraso?", [
            "dias_atraso",
            "d",
            "variavel1",
          ]),
          cards("Qual nome é melhor para uma função?", [
            "calcular_multa",
            "multa2_final",
            "coisa",
          ]),
          list('O que faz "if x > 3" ser confuso?', [
            "Não diz o que é x nem o que é 3",
            "O sinal de maior é proibido no Python",
            "Falta ponto e vírgula",
          ]),
          list('Como melhorar o 3 de "if livros > 3"?', [
            "Criar a constante LIMITE = 3",
            'Escrever "três" por extenso',
            "Trocar por 3.0",
          ]),
          cards(
            "O que aparece na tela?\nLIMITE = 3\nlivros = 3\nprint(livros >= LIMITE)",
            ["True", "False", "3"],
          ),
          cards("Código é mais lido ou mais escrito?", [
            "Mais lido",
            "Mais escrito",
            "Nenhum dos dois",
          ]),
          list(
            'Comentário "# soma 1 em i" ao lado de i = i + 1. Qual é o problema?',
            [
              "Só repete o que o código já diz",
              "Está em português, e devia ser em inglês",
              "Falta um desenho",
            ],
          ),
          list("Qual comentário ajuda?", [
            "# Férias não contam como atraso",
            "# Aqui começa o código do sistema",
            "# Fiz isso cansado",
          ]),
          list('Comentário diz "7 dias", e o código usa 10. O que ocorre?', [
            "Confunde quem for mexer",
            "O Python avisa a diferença",
            "O maior número vence",
          ]),
          list(
            "Nome da função: apagar(). Mas ela só esconde o item. Qual é o problema?",
            [
              "O nome promete outra coisa",
              "O nome tem letras demais",
              "Verbo não pode ser usado",
            ],
          ),
        ],
      },
      {
        title: "Funções pequenas e sem repetição",
        summary: [
          'Uma função, uma tarefa. Se o nome precisa de "e", divida.',
          "DRY: não se repita. Trecho repetido vira função.",
          'Muitos "if" dentro de "if" dificultam ler e testar.',
        ],
        questions: [
          cards("Quantas tarefas uma função deve ter?", [
            "Uma",
            "Todas do sistema",
            "Pelo menos dez",
          ]),
          list('O nome "validar_e_salvar_e_enviar" sugere o quê?', [
            "Dividir em três funções",
            "Aumentar a função com mais tarefas",
            'Trocar "e" por "ou"',
          ]),
          cards("O que quer dizer DRY?", [
            "Não se repita",
            "Rode duas vezes",
            "Digite rápido",
          ]),
          list("O mesmo trecho aparece em 4 lugares. O que fazer?", [
            "Criar uma função e chamar nos 4",
            "Copiar para um quinto, por garantia",
            "Numerar as cópias",
          ]),
          cards(
            "O que aparece na tela?\ndef multa(dias):\n    if dias <= 0:\n        return 0\n    return dias * 2\n\nprint(multa(-1), multa(3))",
            ["0 6", "-2 6", "0 3"],
          ),
          list(
            'No começo da função, "if dias <= 0: return 0" serve para quê?',
            [
              "Resolver o caso simples logo e sair",
              "Repetir a conta duas vezes",
              "Mostrar a multa na tela",
            ],
          ),
          list(
            'Por que "if" dentro de "if" dentro de "if" é ruim para testar?',
            [
              "São muitos caminhos para cobrir",
              "O Python só aceita dois níveis",
              "O arquivo fica colorido",
            ],
          ),
          list("Função com 9 parâmetros. O que isso sugere?", [
            "Ela faz coisas demais",
            "Ela é muito bem feita",
            "Faltam ainda alguns",
          ]),
          list(
            "Função que calcula e também imprime. O que atrapalha no teste?",
            [
              "É difícil conferir o que foi impresso",
              "O cálculo passa a dar outro número",
              "A impressora precisa de papel",
            ],
          ),
          list("Qual versão é mais fácil de testar?", [
            "A que devolve o valor com return",
            "A que só mostra o valor com print",
            "A que pede tudo com input",
          ]),
        ],
      },
      {
        title: "Maus cheiros e refatoração",
        summary: [
          "Mau cheiro: sinal de problema no código, como função enorme, repetição ou nome ruim.",
          "Refatorar: melhorar a estrutura sem mudar o que o código faz.",
          "Só refatore com testes: eles avisam se algo quebrou.",
        ],
        questions: [
          list('O que é um "mau cheiro" no código?', [
            "Sinal de que algo pode melhorar",
            "Defeito que trava o computador",
            "Vírus instalado",
          ]),
          list("O que é refatorar?", [
            "Melhorar a estrutura sem mudar o resultado",
            "Criar uma função nova que o cliente pediu",
            "Apagar os comentários",
          ]),
          list("Mudar a cor do botão a pedido do cliente é refatorar?", [
            "Não, isso muda o que o usuário vê",
            "Sim, toda mudança no código é refatorar",
            "Sim, se for rápido",
          ]),
          list("O que ter antes de refatorar?", [
            "Testes que passam",
            "Um computador mais novo",
            "A pasta de lixo vazia",
          ]),
          list(
            "Os testes passavam e, depois de refatorar, um falhou. O que houve?",
            [
              "A mudança alterou o comportamento",
              "O teste ficou velho em um minuto",
              "É normal, pode entregar",
            ],
          ),
          list("Qual é um mau cheiro?", [
            "Função com 300 linhas",
            "Nome claro de variável",
            "Teste automático",
          ]),
          list("Código que nunca é chamado. O que fazer?", [
            "Apagar, o Git guarda o histórico",
            "Deixar, pode dar sorte um dia",
            "Copiar para outro arquivo",
          ]),
          list(
            "Depois desta refatoração, o que mudou no resultado?\n# antes\nt = p * q\nt = t - t * 0.1\n# depois\nt = p * q * 0.9",
            [
              "Nada, é o mesmo valor",
              "O valor ficou 10 vezes maior",
              "Agora dá erro",
            ],
          ),
          cards(
            "O que aparece na tela?\np, q = 10, 2\na = p * q\na = a - a * 0.1\nb = p * q * 0.9\nprint(a == b)",
            ["True", "False", "18.0"],
          ),
          list("Refatorar tudo de uma vez, na véspera. Qual é o risco?", [
            "Quebrar algo sem tempo de corrigir",
            "O código ficar curto demais",
            "O cliente notar os nomes",
          ]),
        ],
      },
      {
        title: "Estilo, ferramentas e complexidade",
        summary: [
          "PEP 8: guia de estilo do Python. Linter (como o Ruff) aponta problemas sem executar.",
          "Formatador (como o Black) arruma espaços e quebras.",
          "Complexidade ciclomática: número de caminhos. Cada if ou laço soma 1.",
        ],
        questions: [
          list("O que é a PEP 8?", [
            "Guia de estilo do Python",
            "Placa de vídeo",
            "Oitava versão do Pascal",
          ]),
          list("O que faz um linter?", [
            "Aponta problemas sem executar o código",
            "Executa o sistema com mil usuários",
            "Traduz o código para o inglês",
          ]),
          list("O que faz um formatador como o Black?", [
            "Arruma espaços e quebras de linha",
            "Corrige a lógica das contas",
            "Pinta a tela de preto",
          ]),
          cards("Pela PEP 8, como se escreve um nome de função?", [
            "calcular_multa",
            "CalcularMulta",
            "CALCULAR-MULTA",
          ]),
          cards("Pela PEP 8, como se escreve uma constante?", [
            "LIMITE",
            "limite_Livros",
            "liMite",
          ]),
          list("O que a complexidade ciclomática conta?", [
            "Os caminhos possíveis no código",
            "As letras de cada função",
            "Os usuários conectados",
          ]),
          cards("Função sem if nem laço. Qual é a complexidade?", [
            "1",
            "0",
            "10",
          ]),
          cards("Função com 2 if e 1 for. Qual é a complexidade ciclomática?", [
            "4",
            "3",
            "6",
          ]),
          list("Complexidade 25 em uma função. O que isso sugere?", [
            "Dividir, há caminhos demais",
            "Está ótima, quanto maior, melhor",
            "Falta colocar mais if",
          ]),
          list('O linter avisa: "variável criada e não usada". O que fazer?', [
            "Ver se é sobra ou engano e corrigir",
            "Desligar o linter para o aviso sumir",
            "Criar outra variável igual",
          ]),
        ],
      },
      {
        title: "Revisão de código e dívida técnica",
        summary: [
          "Revisão: outra pessoa lê a mudança antes de ela entrar no projeto.",
          "Comente o código, não a pessoa. Mudança pequena é mais bem revisada.",
          "Dívida técnica: atalho de hoje que cobra juros depois.",
        ],
        questions: [
          list("O que é revisão de código?", [
            "Outra pessoa lê a mudança antes de entrar",
            "O autor relê tudo sozinho no fim do ano",
            "O antivírus verifica a pasta",
          ]),
          list("Qual comentário de revisão é melhor?", [
            "Se dias for negativo, a multa fica negativa",
            "Você nunca presta atenção no que faz",
            "Não gostei",
          ]),
          list("Qual mudança é mais fácil de revisar?", [
            "Uma de 40 linhas, com um objetivo",
            "Uma de 3 mil linhas, com dez assuntos",
            "Uma sem descrição",
          ]),
          list("Além de achar defeitos, para que a revisão serve?", [
            "Espalhar o conhecimento do projeto",
            "Escolher quem será demitido no mês",
            "Atrasar a entrega",
          ]),
          list("O que é dívida técnica?", [
            "Atalho que dá mais trabalho depois",
            "Conta de luz do laboratório",
            "Empréstimo para comprar PCs",
          ]),
          list(
            '"Copiei a regra em 3 telas para entregar hoje." O que surgiu?',
            ["Dívida técnica", "Um padrão ISO", "Um teste de carga"],
          ),
          list('Quais são os "juros" da dívida técnica?', [
            "Mudanças cada vez mais lentas e arriscadas",
            "O dinheiro que o banco cobra por mês",
            "A internet mais cara",
          ]),
          list("Como pagar a dívida técnica?", [
            "Reservar tempo para melhorar aos poucos",
            "Esperar o sistema envelhecer bastante",
            "Contratar um advogado",
          ]),
          list("O revisor não entendeu o trecho. O que isso indica?", [
            "O código pode ficar mais claro",
            "O revisor deve sair da equipe",
            "O código está perfeito",
          ]),
          list("Você discorda de um comentário. O que fazer?", [
            "Conversar e mostrar o motivo",
            "Aprovar a própria mudança escondido",
            "Apagar o comentário dele",
          ]),
        ],
      },
    ],
  },
  {
    title: "Unidade 10 · Controle de versão com Git",
    description: "Aulas 20 e 21",
    goal: "Guardar o histórico do código e trabalhar em equipe sem perder nada.",
    lessons: [
      {
        title: "Por que controlar versões",
        summary: [
          "Controle de versão: guarda o histórico de cada mudança, quem fez, quando e por quê.",
          "Git: programa de controle de versão. GitHub: site que hospeda os repositórios.",
          'Acaba com "trabalho_final_agora_vai_2".',
        ],
        questions: [
          list("O que o controle de versão guarda?", [
            "O histórico de cada mudança",
            "Só a versão mais nova do arquivo",
            "As senhas da equipe",
          ]),
          list("Qual problema ele resolve?", [
            'Pastas "final", "final2" e "final_ok"',
            "Falta de energia no laboratório",
            "Computador sem teclado",
          ]),
          list("O que é o Git?", [
            "Programa de controle de versão",
            "Rede social de programadores",
            "Banco de dados",
          ]),
          list("O que é o GitHub?", [
            "Site que hospeda repositórios Git",
            "Outro nome do programa Python",
            "Antivírus do Windows",
          ]),
          cards("Quem criou o Git, em 2005?", [
            "Linus Torvalds",
            "Bill Gates",
            "Tim Berners-Lee",
          ]),
          list("O que é um repositório?", [
            "Pasta do projeto com o histórico",
            "Pasta de arquivos apagados",
            "Cópia impressa do código",
          ]),
          cards("Qual comando cria um repositório na pasta?", [
            "git init",
            "git novo",
            "git start",
          ]),
          list("Dá para usar o Git sem internet?", [
            "Sim, o histórico fica no computador",
            "Não, cada comando precisa do GitHub",
            "Só aos domingos",
          ]),
          list(
            "Uma mudança de ontem quebrou o sistema. Como o histórico ajuda?",
            [
              "Mostra o que mudou e permite voltar",
              "Corrige o defeito automaticamente",
              "Mostra a senha do servidor",
            ],
          ),
          list("Pôr o projeto no GitHub ajuda também em quê?", [
            "Portfólio para mostrar o seu trabalho",
            "Aumentar a memória do seu PC",
            "Dispensar os testes",
          ]),
        ],
      },
      {
        title: "Commits",
        summary: [
          "git status: situação. git add: escolhe o que vai. git commit -m: grava com mensagem.",
          'Commit: uma "foto" do projeto com autor, data e mensagem.',
          'Mensagem boa diz o que mudou: "Corrige multa em feriado".',
        ],
        questions: [
          list("O que é um commit?", [
            "Registro do projeto naquele momento",
            "Envio de e-mail para o cliente",
            "Erro de digitação",
          ]),
          cards("Qual comando mostra a situação dos arquivos?", [
            "git status",
            "git foto",
            "git help me",
          ]),
          cards("Qual comando escolhe o que vai no próximo commit?", [
            "git add",
            "git push",
            "git log",
          ]),
          list("Qual comando grava o commit com mensagem?", [
            'git commit -m "Corrige multa"',
            'git salvar "Corrige multa"',
            'git add -m "Corrige multa"',
          ]),
          cards("Qual é a ordem certa?", [
            "add, commit",
            "commit, add",
            "log, add",
          ]),
          list("Qual mensagem é melhor?", [
            "Corrige multa em feriado",
            "ajustes",
            "aaaa",
          ]),
          cards(
            'O que o Git mostra?\necho oi > a.txt\ngit add a.txt\ngit commit -q -m "Cria a.txt"\ngit log --format=%s',
            ["Cria a.txt", "oi", "a.txt"],
          ),
          cards("O que o Git mostra?\necho oi > a.txt\ngit status --short", [
            "?? a.txt",
            "A  a.txt",
            "Nada",
          ]),
          cards(
            "O que o Git mostra?\necho oi > a.txt\ngit add a.txt\ngit status --short",
            ["A  a.txt", "?? a.txt", "Nada"],
          ),
          list("Um commit com 12 assuntos misturados. Qual é o problema?", [
            "Fica difícil entender e desfazer",
            "O Git só aceita 3 assuntos",
            "O arquivo fica corrompido",
          ]),
        ],
      },
      {
        title: "Ramos (branches)",
        summary: [
          "Ramo: linha de trabalho separada. A principal costuma se chamar main.",
          "git switch -c nome: cria e entra. git switch main: volta.",
          "Use um ramo por tarefa. A main fica sempre funcionando.",
        ],
        questions: [
          list("O que é um ramo (branch)?", [
            "Linha de trabalho separada",
            "Pasta apagada do projeto",
            "Tipo de teste",
          ]),
          cards("Como costuma se chamar o ramo principal?", [
            "main",
            "final",
            "raiz2",
          ]),
          list("Qual comando cria um ramo e entra nele?", [
            "git switch -c multa",
            "git add multa",
            "git ramo multa",
          ]),
          cards("Qual comando volta para a main?", [
            "git switch main",
            "git back main",
            "git log main",
          ]),
          list("Por que criar um ramo por tarefa?", [
            "A main continua funcionando",
            "O Git cobra menos espaço por isso",
            "O código fica escondido da equipe",
          ]),
          cards(
            'O que o Git mostra?\ngit commit -q --allow-empty -m "Início"\ngit switch -q -c multa\ngit branch --show-current',
            ["multa", "main", "Início"],
          ),
          cards(
            'O que o Git mostra?\ngit commit -q --allow-empty -m "Início"\ngit switch -q -c multa\ngit switch -q main\ngit branch --show-current',
            ["main", "multa", "Início"],
          ),
          list("Qual nome de ramo é mais claro?", [
            "corrige-multa-feriado",
            "teste123",
            "novo",
          ]),
          list("Você testou uma ideia no ramo e não gostou. O que fazer?", [
            "Voltar à main e apagar o ramo",
            "Apagar o repositório inteiro",
            "Juntar mesmo assim na main",
          ]),
          list("Dois colegas, duas tarefas. Como organizar?", [
            "Um ramo para cada tarefa",
            "Os dois na main, ao mesmo tempo",
            "Revezar o mesmo computador",
          ]),
        ],
      },
      {
        title: "Juntar e resolver conflitos",
        summary: [
          "git merge ramo: traz as mudanças do ramo para onde você está.",
          "Conflito: os dois mudaram a mesma linha. O Git marca e você escolhe.",
          "Depois: apagar as marcas, testar, add e commit.",
        ],
        questions: [
          list("O que faz o git merge?", [
            "Junta as mudanças de um ramo",
            "Apaga o histórico do ramo principal",
            "Envia um e-mail à equipe",
          ]),
          list("Quando ocorre um conflito?", [
            "Dois ramos mudaram a mesma linha",
            "Duas pessoas usam o mesmo nome",
            "O arquivo é grande demais",
          ]),
          cards(
            "Qual é a sua versão atual no conflito?\n<<<<<<< HEAD\nLIMITE = 3\n=======\nLIMITE = 5\n>>>>>>> limite",
            ["LIMITE = 3", "LIMITE = 5", "As duas somadas"],
          ),
          list(
            "No conflito, de onde vem LIMITE = 5?\n<<<<<<< HEAD\nLIMITE = 3\n=======\nLIMITE = 5\n>>>>>>> limite",
            ["Do ramo limite", "Do ramo atual", "Do próprio Python"],
          ),
          list("Quem decide qual versão fica no conflito?", [
            "A pessoa, conversando com a equipe",
            "O Git, que escolhe a maior",
            "O computador mais rápido",
          ]),
          list("O que fazer com as marcas <<<<<<< e >>>>>>>?", [
            "Apagar depois de escolher",
            "Deixar, o Python ignora",
            "Colocar entre aspas",
          ]),
          list("Depois de resolver, o que fazer antes do commit?", [
            "Rodar os testes",
            "Desligar o computador",
            "Apagar os dois ramos",
          ]),
          cards(
            'O que o Git mostra?\ngit commit -q --allow-empty -m "A"\ngit switch -q -c b\ngit commit -q --allow-empty -m "B"\ngit switch -q main\ngit merge -q b\ngit log -1 --format=%s',
            ["B", "A", "main"],
          ),
          list("Como ter menos conflitos?", [
            "Juntar com frequência, em partes pequenas",
            "Ficar dois meses sem falar com a equipe",
            "Trabalhar todos na mesma linha",
          ]),
          list(
            "O arquivo com conflito foi enviado com as marcas. O que ocorre?",
            [
              "O código dá erro de sintaxe",
              "O Git corrige durante a noite",
              "Nada, as marcas são invisíveis",
            ],
          ),
        ],
      },
      {
        title: "Ver o histórico e desfazer",
        summary: [
          "git log: histórico. git diff: o que mudou. git restore: descarta mudança não gravada.",
          "git revert: cria um commit que desfaz outro, sem apagar o histórico.",
          "Mudança descartada com restore não volta: confira antes.",
        ],
        questions: [
          cards("Qual comando mostra o histórico?", [
            "git log",
            "git diff",
            "git init",
          ]),
          cards("Qual comando mostra o que mudou nas linhas?", [
            "git diff",
            "git log",
            "git init",
          ]),
          list("Qual comando descarta a mudança ainda não gravada?", [
            "git restore a.txt",
            "git add a.txt",
            "git log a.txt",
          ]),
          cards("Qual comando desfaz um commit criando outro?", [
            "git revert",
            "git diff",
            "git status",
          ]),
          cards(
            'O que o Git mostra?\necho um > a.txt\ngit add a.txt\ngit commit -q -m "um"\necho dois > a.txt\ngit restore a.txt\ncat a.txt',
            ["um", "dois", "um, dois"],
          ),
          cards('No git diff, o que indica a linha com "-"?', [
            "Linha removida",
            "Linha nova",
            "Conta de menos",
          ]),
          list('No git diff, o que indica a linha com "+"?', [
            "Linha adicionada",
            "Linha apagada",
            "Linha mais importante",
          ]),
          list("O que foi feito?\n-LIMITE = 3\n+LIMITE = 5", [
            "O limite mudou de 3 para 5",
            "O limite passou a ser 8",
            "O limite foi apagado",
          ]),
          list("Por que preferir revert em projeto da equipe?", [
            "Mantém o histórico que os outros já têm",
            "Apaga a prova de quem cometeu o erro",
            "É o único comando em inglês",
          ]),
          cards(
            'O que o Git mostra?\ngit commit -q --allow-empty -m "A"\ngit commit -q --allow-empty -m "B"\ngit log --format=%s',
            ["B, A", "A, B", "B"],
          ),
        ],
      },
      {
        title: "Trabalho em equipe e o que não enviar",
        summary: [
          "git push: envia. git pull: traz. git clone: copia o repositório.",
          "Pull request: pedido para juntar o ramo, com revisão e testes automáticos.",
          ".gitignore: lista do que não vai. Senha nunca vai para o repositório.",
        ],
        questions: [
          cards("Qual comando envia os commits para o GitHub?", [
            "git push",
            "git pull",
            "git clone",
          ]),
          cards("Qual comando traz as novidades do GitHub?", [
            "git pull",
            "git push",
            "git add",
          ]),
          cards("Qual comando copia um repositório pela primeira vez?", [
            "git clone",
            "git pull",
            "git commit",
          ]),
          list("O que é um pull request?", [
            "Pedido para juntar o ramo, com revisão",
            "Pedido de desculpas por ter errado",
            "Pedido de compra de computador",
          ]),
          list("O que deve ir no .gitignore?", [
            "Arquivos temporários e de senhas",
            "O código principal do sistema",
            "Os testes que falham",
          ]),
          cards(
            'O que o Git mostra?\necho "senha.txt" > .gitignore\necho 123 > senha.txt\ngit status --short',
            ["?? .gitignore", "?? senha.txt", "Nada"],
          ),
          list(
            "A senha do banco foi enviada ao GitHub. O que fazer primeiro?",
            [
              "Trocar a senha",
              "Apagar só a linha e esquecer",
              "Mudar o nome do arquivo",
            ],
          ),
          list("Por que só apagar a linha da senha não basta?", [
            "Ela continua no histórico",
            "O GitHub volta a linha à noite",
            "A linha vira comentário",
          ]),
          list("O push foi recusado: há novidades no GitHub. O que fazer?", [
            "git pull, conferir e enviar de novo",
            "Forçar o envio por cima dos colegas",
            "Criar outra conta",
          ]),
          list("Qual regra protege a main?", [
            "Só entra com revisão e testes aprovados",
            "Só o mais velho pode ler o código",
            "Ninguém pode criar ramos",
          ]),
        ],
      },
    ],
  },
  {
    title: "Unidade 11 · Fundamentos de teste",
    description: "Aulas 22 a 24",
    goal: "Entender o que é testar e escolher bons casos.",
    lessons: [
      {
        title: "O que é testar",
        summary: [
          "Testar: executar e avaliar o software para encontrar falhas e dar informação sobre a qualidade.",
          "Caso simples: entrada, ação e resultado esperado.",
          "O resultado esperado vem do requisito, antes de executar.",
        ],
        questions: [
          list("Qual é o objetivo de testar?", [
            "Encontrar falhas e informar a qualidade",
            "Provar que o programador é ruim",
            "Deixar o sistema mais colorido",
          ]),
          list("Quais são as partes de um caso simples?", [
            "Entrada, ação e resultado esperado",
            "Início, recreio e saída da escola",
            "Título, autor e editora",
          ]),
          list("De onde vem o resultado esperado?", [
            "Do requisito",
            "Do que o sistema mostrar",
            "Da sorte",
          ]),
          list("Quando definir o resultado esperado?", [
            "Antes de executar",
            "Depois de ver a tela",
            "Só se der errado",
          ]),
          list("Um teste achou uma falha. O teste foi ruim?", [
            "Não, cumpriu o seu papel",
            "Sim, teste bom é o que sempre passa",
            "Sim, deve ser apagado",
          ]),
          list("Testar é o mesmo que depurar?", [
            "Não, testar acha e depurar corrige a causa",
            "Sim, são dois nomes para a mesma tarefa",
            "Sim, no Python",
          ]),
          list(
            "Regra: até 3 livros. Aluno com 3 pede mais um. Qual é o resultado esperado?",
            [
              "Recusar com aviso",
              "Aceitar o quarto livro",
              "Reiniciar o sistema",
            ],
          ),
          list('"Testei e funcionou." O que falta nessa frase?', [
            "O que foi testado e como",
            "O nome completo do sistema",
            "Um ponto de exclamação",
          ]),
          list("O que o testador precisa ter?", [
            "Curiosidade e atenção aos detalhes",
            "Vontade de achar um culpado",
            "Pressa para dizer que está bom",
          ]),
          list('Requisito: "a multa é justa". Dá para testar?', [
            "Não, precisa dizer o valor e a regra",
            "Sim, basta perguntar se é justa mesmo",
            "Sim, com qualquer número",
          ]),
        ],
      },
      {
        title: "Os sete princípios: 1 a 4",
        summary: [
          "1 Teste mostra a presença de defeitos, não a ausência. 2 Testar tudo é impossível.",
          "3 Testar cedo economiza tempo e dinheiro.",
          "4 Defeitos se agrupam: poucos módulos têm a maioria.",
        ],
        questions: [
          list(
            '"Todos os testes passaram, então não há defeitos." Está certo?',
            [
              "Não, só não achamos com esses testes",
              "Sim, teste aprovado prova a perfeição",
              "Sim, se forem mais de dez",
            ],
          ),
          list("Por que testar todas as combinações é impossível?", [
            "São quase infinitas",
            "O computador se recusa",
            "É proibido por norma",
          ]),
          list("Campo que aceita de 1 a 1.000.000. O que fazer?", [
            "Escolher valores que representem os outros",
            "Testar um milhão de valores, um por um",
            "Não testar esse campo",
          ]),
          list("Achar o problema já no requisito é aplicar qual princípio?", [
            "Testar cedo",
            "Defeitos se agrupam",
            "Testar tudo",
          ]),
          list("40 de 50 defeitos estão no módulo de multas. Qual princípio?", [
            "Defeitos se agrupam",
            "Testar tudo é impossível",
            "Testar cedo",
          ]),
          list("Se os defeitos se agrupam, onde testar mais?", [
            "No módulo que já teve muitos",
            "No módulo que nunca é usado",
            "Em todos, com tempo igual",
          ]),
          list("Quando o testador deve entrar no projeto?", [
            "Desde os requisitos",
            "Na semana da entrega",
            "Depois da entrega",
          ]),
          cards("3 campos com 10 opções cada. Quantas combinações?", [
            "1.000",
            "30",
            "13",
          ]),
          list("Como decidir o que testar primeiro?", [
            "Pelo risco: o que causa mais dano",
            "Pela ordem alfabética das telas",
            "Pelo que é mais fácil",
          ]),
          list("O cliente pede garantia de zero defeito. O que responder?", [
            "Mostrar o que foi testado e os riscos",
            "Garantir, para fechar logo o contrato",
            "Dizer que teste não serve",
          ]),
        ],
      },
      {
        title: "Os sete princípios: 5 a 7",
        summary: [
          "5 Testes se desgastam: repetir sempre os mesmos acha cada vez menos.",
          "6 Teste depende do contexto: banco e jogo pedem testes diferentes.",
          "7 Ausência de defeitos é ilusão: sem defeito, mas inútil, ainda é ruim.",
        ],
        questions: [
          list(
            "Os mesmos 20 testes há dois anos, sem achar nada novo. Qual princípio?",
            ["Testes se desgastam", "Testar cedo", "Defeitos se agrupam"],
          ),
          list("O que fazer com esses testes desgastados?", [
            "Rever e criar casos novos",
            "Executar os mesmos duas vezes ao dia",
            "Parar de testar o sistema",
          ]),
          list("Aplicativo de banco e jogo da memória. Mesmo plano de teste?", [
            "Não, depende do contexto",
            "Sim, teste é sempre igual em tudo",
            "Sim, os dois usam tela",
          ]),
          list("No aplicativo de banco, o que pesa mais?", [
            "Segurança e valores corretos",
            "Efeitos sonoros divertidos",
            "Número de fases",
          ]),
          list(
            "Sistema sem defeitos, mas que ninguém precisa. Qual princípio?",
            [
              "Ausência de defeitos é ilusão",
              "Testes se desgastam",
              "Testar tudo é impossível",
            ],
          ),
          list("Como evitar criar um sistema que ninguém precisa?", [
            "Validar a necessidade com o usuário",
            "Corrigir ainda mais defeitos",
            "Aumentar o número de telas",
          ]),
          list("Testes antigos de regressão ainda servem?", [
            "Sim, avisam se algo velho quebrou",
            "Não, teste usado deve ir para o lixo",
            "Não, só servem uma vez",
          ]),
          cards("Quantos são os princípios do teste?", ["7", "4", "10"]),
          list(
            "Sistema de hospital e site de receitas. Onde o teste é mais rigoroso?",
            [
              "No sistema do hospital",
              "No site de receitas",
              "Nos dois, igual",
            ],
          ),
          list("Qual frase resume o princípio 6?", [
            "Cada produto pede um tipo de teste",
            "Todo software deve ter 100 testes",
            "Teste só depende da linguagem",
          ]),
        ],
      },
      {
        title: "Níveis e pirâmide de testes",
        summary: [
          "Unidade: uma função. Integração: partes juntas. Sistema: tudo. Aceitação: o cliente aprova.",
          "Pirâmide: muitos testes de unidade, alguns de integração, poucos pela tela.",
          "Os de baixo são rápidos e baratos. Os de cima são lentos e mais próximos do uso real.",
        ],
        questions: [
          cards("Testar só a função multa() é qual nível?", [
            "Unidade",
            "Sistema",
            "Aceitação",
          ]),
          cards("Testar o código com o banco de dados é qual nível?", [
            "Integração",
            "Unidade",
            "Aceitação",
          ]),
          cards(
            "Testar o sistema completo, do login à devolução. Qual nível?",
            ["Sistema", "Unidade", "Integração"],
          ),
          cards(
            "A bibliotecária confere se atende ao trabalho dela. Qual nível?",
            ["Aceitação", "Unidade", "Integração"],
          ),
          list("O que fica na base da pirâmide?", [
            "Testes de unidade",
            "Testes pela tela",
            "Testes de aceitação",
          ]),
          list("Por que ter muitos na base?", [
            "São rápidos e baratos",
            "São os mais bonitos",
            "O cliente vê todos eles",
          ]),
          list("O que fica no topo?", [
            "Poucos testes pela tela",
            "Muitos testes de função",
            "Os testes que falharam",
          ]),
          list("500 testes pela tela e 3 de unidade. O que esperar?", [
            "Execução lenta e que quebra à toa",
            "A pirâmide mais segura que existe",
            "Nenhum defeito no sistema",
          ]),
          list("Um teste de unidade falhou. Qual é a vantagem?", [
            "Aponta de perto onde está o defeito",
            "Mostra o que o cliente acha do produto",
            "Testa a rede da escola",
          ]),
          list("Todos os de unidade passaram. Precisa dos outros níveis?", [
            "Sim, as partes podem não combinar",
            "Não, unidade cobre o sistema inteiro",
            "Não, seria repetir",
          ]),
        ],
      },
      {
        title: "Tipos de teste",
        summary: [
          "Funcional: o que o sistema faz. Não funcional: como faz (rápido, seguro, fácil).",
          "Confirmação: o defeito corrigido sumiu? Regressão: o resto continua funcionando?",
          "Fumaça: verificação rápida do essencial antes de seguir.",
        ],
        questions: [
          list('"Emprestar com 2 livros deve funcionar." Qual tipo?', [
            "Funcional",
            "Não funcional",
            "Fumaça de cigarro",
          ]),
          cards('"Responder em até 2 segundos." Qual tipo?', [
            "Não funcional",
            "Funcional",
            "De confirmação",
          ]),
          cards("Repetir o teste do defeito que foi corrigido. Qual tipo?", [
            "Confirmação",
            "Regressão",
            "Carga",
          ]),
          cards("Ver se a correção não quebrou outras partes. Qual tipo?", [
            "Regressão",
            "Confirmação",
            "Usabilidade",
          ]),
          cards(
            '"Abre, entra e lista livros?" Só isso, antes de tudo. Qual tipo?',
            ["Fumaça", "Estresse", "Acessibilidade"],
          ),
          cards("Tentar entrar com a senha de outro aluno. Qual tipo?", [
            "Segurança",
            "Desempenho",
            "Portabilidade",
          ]),
          cards(
            "Corrigiram a multa, e a busca parou. Qual teste pegaria isso?",
            ["Regressão", "Confirmação", "Ortografia"],
          ),
          list("O que é teste exploratório?", [
            "Investigar aprendendo, sem roteiro fechado",
            "Seguir o roteiro sem pensar em nada",
            "Testar só dentro da floresta",
          ]),
          list("Por que automatizar a regressão?", [
            "É repetida a cada mudança",
            "É feita uma vez na vida",
            "Ninguém precisa ler o resultado",
          ]),
          list("O teste de fumaça falhou. O que fazer?", [
            "Devolver a versão e nem começar o resto",
            "Continuar os outros 300 testes assim mesmo",
            "Entregar ao cliente",
          ]),
        ],
      },
      {
        title: "Caixa-preta e partição de equivalência",
        summary: [
          "Caixa-preta: testa pelas entradas e saídas, sem ver o código. Caixa-branca: olha os caminhos do código.",
          "Partição: divida os valores em grupos que se comportam igual e teste um de cada.",
          "Regra: idade de 6 a 17 pode ter carteirinha.",
        ],
        questions: [
          cards("Testar sem olhar o código é qual técnica?", [
            "Caixa-preta",
            "Caixa-branca",
            "Caixa de som",
          ]),
          cards("Testar cada caminho do if é qual técnica?", [
            "Caixa-branca",
            "Caixa-preta",
            "Caixa postal",
          ]),
          list("O que é uma partição de equivalência?", [
            "Grupo de valores com o mesmo comportamento",
            "Pedaço do disco onde fica o sistema",
            "Divisão da equipe em dois",
          ]),
          list("Regra: de 6 a 17 anos. Quais são os grupos?", [
            "Menor que 6, de 6 a 17, maior que 17",
            "Pares, ímpares e números com vírgula",
            "Só o grupo de 6 a 17",
          ]),
          cards("Há três grupos de valores. Quantos testes, no mínimo?", [
            "3",
            "12",
            "1",
          ]),
          cards("Qual valor representa o grupo válido (6 a 17)?", [
            "10",
            "3",
            "40",
          ]),
          cards("Qual valor representa um grupo inválido (6 a 17)?", [
            "25",
            "8",
            "15",
          ]),
          list("Testar 8, 9, 10 e 11 na mesma regra. Qual é o problema?", [
            "Todos são do mesmo grupo",
            "São números muito grandes",
            "Faltou o 12 para completar",
          ]),
          cards("Nota de 0 a 10. Quais valores cobrem os três grupos?", [
            "-3, 5 e 14",
            "1, 5 e 9",
            "5, 6 e 7",
          ]),
          cards(
            "O que aparece na tela?\ndef pode(idade):\n    return 6 <= idade <= 17\n\nprint(pode(3), pode(10), pode(40))",
            ["False True False", "True True False", "False True True"],
          ),
        ],
      },
      {
        title: "Valor limite",
        summary: [
          "Muitos defeitos ficam nas bordas: trocar < por <= é um engano comum.",
          "Teste o limite e os vizinhos. De 1 a 3 livros: 0, 1, 3 e 4.",
          "Combine com a partição: um do meio e os das bordas.",
        ],
        questions: [
          list("Onde costumam ficar muitos defeitos?", [
            "Nas bordas dos intervalos",
            "No meio dos intervalos",
            "No nome do arquivo",
          ]),
          cards("De 1 a 3 livros. Quais valores testar nas bordas?", [
            "0, 1, 3 e 4",
            "2 e mais nada",
            "10, 20 e 30",
          ]),
          cards(
            "Empréstimo de 1 a 15 dias. Qual valor fica logo depois do limite?",
            ["16", "15", "8"],
          ),
          cards(
            "Senha de 8 a 20 letras. Quais são os inválidos mais próximos?",
            ["7 e 21", "8 e 20", "1 e 100"],
          ),
          cards(
            'A regra é até 3 livros. Qual condição está certa para "pode pegar mais um"?',
            ["qtd < 3", "qtd <= 3", "qtd > 3"],
          ),
          cards(
            "Qual valor mostra o defeito? Regra: 18 anos já pode.\ndef pode(idade):\n    return idade > 18",
            ["18", "19", "40"],
          ),
          cards(
            "O que aparece na tela?\ndef pode(idade):\n    return idade > 18\n\nprint(pode(17), pode(18), pode(19))",
            ["False False True", "False True True", "True True True"],
          ),
          cards(
            "O que aparece na tela?\ndef pode(idade):\n    return idade >= 18\n\nprint(pode(17), pode(18), pode(19))",
            ["False True True", "False False True", "True False True"],
          ),
          list("Desconto a partir de R$ 100,00. Que valores testar?", [
            "99,99 e 100,00",
            "50,00 e 60,00",
            "1.000,00 e 2.000,00",
          ]),
          list("Testaram só o valor 2 na regra de 1 a 3. O que pode escapar?", [
            "Erro no 1 ou no 3",
            "Erro no próprio 2",
            "Nenhum erro",
          ]),
        ],
      },
      {
        title: "Tabela de decisão",
        summary: [
          "Use quando o resultado depende de várias condições juntas.",
          "Com 2 condições de sim ou não, há 4 combinações. Com 3, há 8.",
          "Cada coluna vira um caso de teste.",
        ],
        questions: [
          list("Quando usar uma tabela de decisão?", [
            "Quando várias condições decidem juntas",
            "Quando existe só um valor possível",
            "Quando o chefe não decide",
          ]),
          cards("2 condições de sim ou não. Quantas combinações?", [
            "4",
            "2",
            "6",
          ]),
          cards("3 condições de sim ou não. Quantas combinações?", [
            "8",
            "6",
            "3",
          ]),
          cards("4 condições de sim ou não. Quantas combinações?", [
            "16",
            "8",
            "12",
          ]),
          list(
            "O que deve ocorrer no caso 2?\nCaso         | 1 | 2 | 3 | 4\nTem multa?   | N | N | S | S\nJá tem 3?    | N | S | N | S\nPode levar?  | S | N | N | N",
            ["Recusar, já tem 3 livros", "Emprestar o livro", "Cobrar a multa"],
          ),
          cards(
            "Em qual caso o aluno leva o livro?\nCaso         | 1 | 2 | 3 | 4\nTem multa?   | N | N | S | S\nJá tem 3?    | N | S | N | S\nPode levar?  | S | N | N | N",
            ["1", "2", "4"],
          ),
          cards(
            "Quantos casos de teste saem de uma tabela com 4 colunas de regras?",
            ["4", "2", "8"],
          ),
          cards(
            "O que aparece na tela?\ndef leva(multa, cheio):\n    return not multa and not cheio\n\nprint(leva(False, True))",
            ["False", "True", "cheio"],
          ),
          cards(
            "O que aparece na tela?\ndef leva(multa, cheio):\n    return not multa and not cheio\n\nprint(leva(False, False))",
            ["True", "False", "multa"],
          ),
          list("Qual é a vantagem da tabela?", [
            "Mostra combinações que seriam esquecidas",
            "Faz o programa rodar mais depressa",
            "Dispensa conversar com o cliente",
          ]),
        ],
      },
    ],
  },
  {
    title: "Unidade 12 · Processo de testes",
    description: "Aulas 25 e 26",
    goal: "Planejar, escrever, executar, relatar e acompanhar os testes.",
    lessons: [
      {
        title: "Planejar os testes",
        summary: [
          "Etapas: planejar, analisar, modelar, preparar, executar e concluir, sempre acompanhando.",
          "Plano: o que testar, o que não testar, quem, quando, ambiente, riscos e critérios.",
          "Risco = chance de ocorrer x estrago que causa.",
        ],
        questions: [
          list("O que o plano de teste responde?", [
            "O que, como, quem, quando e até onde",
            "Quem é o melhor programador da turma",
            "Quanto custa o computador",
          ]),
          list("O plano também diz o que não será testado. Por quê?", [
            "Todos sabem o risco que fica",
            "Para esconder do cliente",
            "Para encher a página",
          ]),
          cards("Qual etapa do teste vem primeiro?", [
            "Planejar",
            "Executar",
            "Concluir",
          ]),
          cards("Chance 4 e estrago 5. Qual é o risco?", ["20", "9", "1"]),
          cards("Chance 2 e estrago 3. Qual é o risco?", ["6", "5", "23"]),
          cards(
            "Multa: risco 20. Cor do menu: risco 2. O que testar primeiro?",
            ["Multa", "Cor do menu", "Tanto faz"],
          ),
          list("O que é critério de entrada?", [
            "O que precisa estar pronto para começar",
            "A senha para entrar no laboratório",
            "A porta usada pela equipe",
          ]),
          list("O que é critério de saída?", [
            "Condição para dizer que o teste terminou",
            "Horário em que a equipe vai embora da escola",
            "Botão que fecha o sistema",
          ]),
          list("Qual é um bom critério de saída?", [
            "Todos os casos de risco alto aprovados",
            "Quando a equipe ficar cansada",
            "Quando acabar o café",
          ]),
          list("O que é o ambiente de teste?", [
            "Lugar parecido com o real, sem dados reais",
            "A sala com ar-condicionado e cadeiras",
            "O sistema que o cliente usa",
          ]),
        ],
      },
      {
        title: "Escrever casos de teste",
        summary: [
          "Caso: identificação, pré-condição, passos, dados, resultado esperado.",
          "Outra pessoa deve conseguir executar e chegar ao mesmo resultado.",
          "Teste o caminho feliz e os caminhos com problema.",
        ],
        questions: [
          list("O que é uma pré-condição?", [
            "O que deve existir antes do teste",
            "O resultado visto no final",
            "O elogio ao sistema",
          ]),
          list(
            '"Aluno Davi cadastrado e com 2 livros." O que é isso no caso?',
            ["Pré-condição", "Resultado esperado", "Título"],
          ),
          list('"Mostra: Limite de 3 livros atingido." O que é isso no caso?', [
            "Resultado esperado",
            "Pré-condição",
            "Passo",
          ]),
          list("Qual passo está claro?", [
            "Digite 123 em Matrícula e clique em Buscar",
            "Entre lá e veja se está tudo certo mesmo",
            "Use o sistema",
          ]),
          list("Qual resultado esperado está claro?", [
            "Devolução marcada para 10/08",
            "O sistema funciona corretamente",
            "A tela fica boa",
          ]),
          list("O que é o caminho feliz?", [
            "Tudo ocorre como deveria",
            "O usuário ri durante o teste",
            "O sistema trava no fim",
          ]),
          list("Qual é um caminho com problema?", [
            "Matrícula que não existe",
            "Matrícula certa e livro disponível",
            "Aluno sem nenhuma multa",
          ]),
          list(
            "O que falta?\nCaso: devolver livro\nPassos: buscar, clicar em Devolver\nDados: livro 88",
            [
              "O resultado esperado",
              "O nome do programador",
              "O preço do livro",
            ],
          ),
          list("Por que não usar dados reais de alunos no teste?", [
            "Protege a privacidade, como pede a LGPD",
            "Dados reais deixam o teste mais lento",
            "Nomes reais dão erro",
          ]),
          list(
            "Dois testadores seguiram o caso e fizeram coisas diferentes. O que fazer?",
            [
              "Escrever os passos com mais clareza",
              "Escolher o testador mais rápido",
              "Apagar os dois resultados",
            ],
          ),
        ],
      },
      {
        title: "Executar e relatar defeitos",
        summary: [
          "Relato bom: título, passos, esperado, obtido, ambiente e prova (imagem ou vídeo).",
          "Um defeito por relato. Fatos, sem ofensa.",
          "Sem conseguir repetir, fica difícil corrigir.",
        ],
        questions: [
          list("Qual título é melhor?", [
            "Multa cobrada em devolução no prazo",
            "Sistema com problema, olhar logo",
            "URGENTE!!!",
          ]),
          list("O que não pode faltar no relato?", [
            "Os passos para repetir",
            "O nome do culpado",
            "A opinião do professor",
          ]),
          list('"Cobrou R$ 2,00." O que é isso no relato?', [
            "Resultado obtido",
            "Resultado esperado",
            "Pré-condição",
          ]),
          list('"Não deveria cobrar multa." O que é isso no relato?', [
            "Resultado esperado",
            "Resultado obtido",
            "Ambiente",
          ]),
          cards('"Chrome, Windows 11, versão 1.4." O que é isso no relato?', [
            "Ambiente",
            "Passo",
            "Resultado",
          ]),
          cards("Achou 3 defeitos diferentes. Quantos relatos?", [
            "3",
            "1",
            "0",
          ]),
          list("Qual texto é adequado em um relato?", [
            "Ao devolver no prazo, aparece multa",
            "Quem fez isso não sabe nem somar",
            "Está tudo errado de novo",
          ]),
          list('"Aconteceu uma vez e não consigo repetir." O que fazer?', [
            "Relatar com o que se sabe e o horário",
            "Esconder, porque ninguém acreditaria",
            "Inventar os passos",
          ]),
          list("Antes de abrir um relato, o que verificar?", [
            "Se alguém já relatou o mesmo",
            "Se o programador está de bom humor",
            "Se a cantina já abriu",
          ]),
          cards(
            "Ferramenta para registrar e acompanhar defeitos: qual destas?",
            ["GitHub Issues", "Paint", "Calculadora"],
          ),
        ],
      },
      {
        title: "Gravidade, prioridade e vida do defeito",
        summary: [
          "Gravidade: o tamanho do estrago. Prioridade: a pressa para corrigir.",
          "Vida: novo, aberto, em correção, corrigido, em teste, fechado. Pode ser reaberto.",
          "Quem corrige não é quem fecha: outra pessoa confirma.",
        ],
        questions: [
          list("O que mede a gravidade?", [
            "O tamanho do estrago",
            "A pressa do gerente",
            "A idade do defeito",
          ]),
          list("O que mede a prioridade?", [
            "A pressa para corrigir",
            "O tamanho do código",
            "O número de telas",
          ]),
          cards('"Perde todos os empréstimos do dia." Qual gravidade?', [
            "Alta",
            "Baixa",
            "Nenhuma",
          ]),
          cards('"Falta um acento na página de ajuda." Qual gravidade?', [
            "Baixa",
            "Alta",
            "Crítica",
          ]),
          list(
            "Nome da escola escrito errado na tela inicial, no dia da inauguração. Como fica?",
            [
              "Gravidade baixa e prioridade alta",
              "Gravidade alta e prioridade baixa",
              "As duas são baixas",
            ],
          ),
          list(
            "Falha grave em um relatório usado uma vez por ano, daqui a 11 meses. Como fica?",
            [
              "Gravidade alta e prioridade menor",
              "Gravidade baixa e prioridade máxima",
              "Não precisa registrar",
            ],
          ),
          list("O programador corrigiu. O que vem depois?", [
            "Testar de novo para confirmar",
            "Fechar direto, sem ninguém olhar",
            "Apagar o relato",
          ]),
          cards("A confirmação falhou. O que fazer com o relato?", [
            "Reabrir",
            "Fechar",
            "Imprimir",
          ]),
          list("Quem deve confirmar a correção?", [
            "Outra pessoa, de preferência quem relatou",
            "Só o autor da correção, para ir depressa",
            "O cliente mais distante",
          ]),
          list('"É assim mesmo, não é defeito." Como decidir?', [
            "Conferir o requisito",
            "Ver quem fala mais alto",
            "Jogar uma moeda",
          ]),
        ],
      },
      {
        title: "Acompanhar e concluir",
        summary: [
          "Números: casos planejados, executados, aprovados, defeitos abertos e fechados.",
          "Relatório final: o que foi testado, resultado, defeitos que ficam e recomendação.",
          "Lições aprendidas entram no próximo plano.",
        ],
        questions: [
          cards("80 casos planejados e 60 executados. Quanto falta?", [
            "25%",
            "60%",
            "80%",
          ]),
          cards("60 executados e 54 aprovados. Qual é a taxa de aprovação?", [
            "90%",
            "54%",
            "60%",
          ]),
          cards("Defeitos: 40 encontrados e 34 corrigidos. Quantos restam?", [
            "6",
            "74",
            "34",
          ]),
          cards(
            "Achamos 45 defeitos antes da entrega e o cliente achou 5. Quanto achamos antes?",
            ["90%", "45%", "50%"],
          ),
          list("Defeitos novos por semana: 20, 12, 5, 1. O que isso sugere?", [
            "O sistema está ficando estável",
            "O sistema está piorando a cada semana",
            "Os testes nem começaram",
          ]),
          list(
            "Mesmos números, mas a equipe parou de testar. O que concluir?",
            [
              "Nada, faltam testes para saber",
              "Que o sistema ficou perfeito",
              "Que o cliente desistiu",
            ],
          ),
          list("O que o relatório final recomenda?", [
            "Se dá para entregar e com quais riscos",
            "Quem deve ser o próximo presidente",
            "Qual é a melhor cor",
          ]),
          list("Restam 2 defeitos leves conhecidos. O que fazer na entrega?", [
            "Informar e combinar a correção",
            "Esconder e torcer para não verem",
            "Cancelar o projeto",
          ]),
          list("Quem decide entregar com risco?", [
            "Quem responde pelo produto, informado",
            "O testador, sem avisar mais ninguém",
            "O estagiário mais novo",
          ]),
          list("Para que registrar lições aprendidas?", [
            "Melhorar o próximo projeto",
            "Punir quem errou no projeto",
            "Completar a última página",
          ]),
        ],
      },
    ],
  },
  {
    title: "Unidade 13 · Teste de unidade",
    description: "Aulas 27 a 29",
    goal: "Escrever testes automáticos em Python para cada função.",
    lessons: [
      {
        title: "O primeiro teste automático",
        summary: [
          "Teste de unidade: confere uma função sozinha, em milésimos de segundo.",
          "assert condição: se for falsa, para com AssertionError. Se for verdadeira, segue em silêncio.",
          "Repita quando quiser: a máquina não cansa.",
        ],
        questions: [
          list("O que um teste de unidade confere?", [
            "Uma função ou método sozinho",
            "O sistema inteiro com o cliente",
            "A velocidade da internet",
          ]),
          list("O que o assert faz se a condição for falsa?", [
            "Para com AssertionError",
            'Mostra "falso" e continua',
            "Corrige a função",
          ]),
          cards(
            'O que aparece na tela?\ndef dobro(n):\n    return n * 2\n\nassert dobro(4) == 8\nprint("ok")',
            ["ok", "8", "True"],
          ),
          cards(
            "Qual erro aparece?\ndef dobro(n):\n    return n + 2\n\nassert dobro(4) == 8",
            ["AssertionError", "TypeError", "NameError"],
          ),
          cards("O que aparece na tela?\nassert 2 + 2 == 4", [
            "Nada",
            "True",
            "4",
          ]),
          list('Por que dobro(2) == 4 não acha o defeito de "n + 2"?', [
            "2 + 2 também dá 4",
            "O assert não aceita números pares",
            "A função precisa de dois valores",
          ]),
          list("Qual é a vantagem do teste automático?", [
            "Repetir tudo em segundos",
            "Dispensar pensar nos casos",
            "Nunca precisar ser atualizado",
          ]),
          cards(
            'Complete para conferir a multa de 3 dias.\ndef multa(dias):\n    return dias * 2\n\nassert multa(3) ______ 6\nprint("passou")',
            ["==", "<", "!="],
          ),
          list(
            'O que mostra a mensagem do assert?\nassert 1 == 2, "conta errada"',
            [
              "conta errada, junto do erro",
              "1 == 2 e o programa continua",
              "Nada, texto é ignorado",
            ],
          ),
          list("Quando rodar os testes de unidade?", [
            "A cada mudança no código",
            "Uma vez por semestre",
            "Só quando o cliente pedir",
          ]),
        ],
      },
      {
        title: "Preparar, agir e conferir",
        summary: [
          "Três partes: preparar os dados, agir (chamar a função) e conferir o resultado.",
          "Cada teste confere uma ideia e tem nome que explica.",
          "Um teste não depende do outro.",
        ],
        questions: [
          list("Quais são as três partes de um teste?", [
            "Preparar, agir e conferir",
            "Ligar, usar e desligar",
            "Copiar, colar e salvar",
          ]),
          cards(
            'Qual parte é "livros = [10, 20]"?\nlivros = [10, 20]\ntotal = somar(livros)\nassert total == 30',
            ["Preparar", "Agir", "Conferir"],
          ),
          cards(
            'Qual parte é "total = somar(livros)"?\nlivros = [10, 20]\ntotal = somar(livros)\nassert total == 30',
            ["Agir", "Preparar", "Conferir"],
          ),
          cards(
            'Qual parte é "assert total == 30"?\nlivros = [10, 20]\ntotal = somar(livros)\nassert total == 30',
            ["Conferir", "Preparar", "Agir"],
          ),
          list("Qual nome de teste é melhor?", [
            "test_multa_zero_no_prazo",
            "test_1",
            "test_funciona_tudo_certo",
          ]),
          list("Um teste só passa se outro rodar antes. Qual é o problema?", [
            "Eles dependem um do outro",
            "São rápidos demais juntos",
            "Têm nomes diferentes",
          ]),
          list("Um teste com 15 assuntos falhou. O que atrapalha?", [
            "Saber qual assunto quebrou",
            "O limite de linhas do Python",
            "A cor da mensagem",
          ]),
          cards(
            "O que aparece na tela?\ndef somar(v):\n    return sum(v)\n\nlivros = [10, 20]\ntotal = somar(livros)\nassert total == 30\nprint(total)",
            ["30", "1020", "[10, 20]"],
          ),
          list(
            "Um teste depende do relógio: passa de manhã e falha à noite. O que fazer?",
            [
              "Passar a data como parâmetro",
              "Rodar os testes só de manhã",
              "Apagar a função",
            ],
          ),
          cards(
            "Como se chama o teste que ora passa, ora falha, sem mudança?",
            ["Instável (flaky)", "Unitário puro", "Aprovado"],
          ),
        ],
      },
      {
        title: "pytest",
        summary: [
          "pytest: ferramenta de testes do Python. Instale com pip install pytest.",
          "Arquivo test_algo.py e funções test_algo(). Rode com o comando pytest.",
          "Mostra quantos passaram (passed) e falharam (failed).",
        ],
        questions: [
          cards("Como deve começar o nome da função de teste no pytest?", [
            "test_",
            "func_",
            "assert_",
          ]),
          cards("Qual nome de arquivo o pytest encontra sozinho?", [
            "test_multa.py",
            "multa.py",
            "meus_exames.py",
          ]),
          list("Qual comando instala o pytest?", [
            "pip install pytest",
            "python pytest new",
            "install test",
          ]),
          cards("Qual comando roda os testes?", [
            "pytest",
            "python test all",
            "run assert",
          ]),
          cards('O que quer dizer "passed"?', [
            "Passou",
            "Falhou",
            "Foi pulado",
          ]),
          cards(
            'Qual é o resumo do pytest?\ndef test_soma():\n    assert 1 + 1 == 2\n\ndef test_texto():\n    assert "a".upper() == "A"',
            ["2 passed", "1 passed", "2 failed"],
          ),
          list(
            "Qual é o resumo do pytest?\ndef test_soma():\n    assert 1 + 1 == 3\n\ndef test_menos():\n    assert 5 - 2 == 3",
            ["1 failed, 1 passed", "2 passed", "2 failed"],
          ),
          list(
            "Qual é o resumo do pytest?\ndef soma_certa():\n    assert 1 + 1 == 2\n\ndef test_menos():\n    assert 5 - 2 == 3",
            ["1 passed", "2 passed", "1 failed, 1 passed"],
          ),
          list("Por que o pytest não conta uma função chamada soma_certa()?", [
            "O nome não começa com test_",
            "A conta dela está errada",
            "Só um teste é aceito por arquivo",
          ]),
          list("O que é um conjunto de testes (suíte)?", [
            "Vários testes rodados juntos",
            "Quarto de hotel do testador",
            "Um único teste muito longo",
          ]),
        ],
      },
      {
        title: "Testar limites e erros",
        summary: [
          "Teste o normal, as bordas e o que deve dar erro.",
          "pytest.raises(ValueError): passa se o erro esperado acontecer.",
          "A função protege a regra com raise.",
        ],
        questions: [
          list("Para que serve pytest.raises?", [
            "Conferir se o erro esperado acontece",
            "Aumentar a nota do teste",
            "Esconder os erros da função",
          ]),
          cards(
            'Qual é o resumo do pytest?\nimport pytest\ndef emprestar(q):\n    if q >= 3:\n        raise ValueError("limite")\n\ndef test_limite():\n    with pytest.raises(ValueError):\n        emprestar(3)',
            ["1 passed", "1 failed", "1 error"],
          ),
          cards(
            'Qual é o resumo do pytest?\nimport pytest\ndef emprestar(q):\n    if q > 3:\n        raise ValueError("limite")\n\ndef test_limite():\n    with pytest.raises(ValueError):\n        emprestar(3)',
            ["1 failed", "1 passed", "2 passed"],
          ),
          list(
            'Com a regra "até 3 livros", o que está errado em "if q > 3: raise"?',
            [
              "Quem já tem 3 ainda consegue mais um",
              "Quem tem 1 livro é bloqueado",
              "Falta uma vírgula",
            ],
          ),
          list(
            'Qual erro aparece?\ndef sacar(v):\n    if v <= 0:\n        raise ValueError("inválido")\n\nsacar(-10)',
            ["ValueError", "TypeError", "ZeroDivisionError"],
          ),
          cards("Regra: 1 a 15 dias. Que valores devem dar erro?", [
            "0 e 16",
            "1 e 15",
            "7 e 8",
          ]),
          cards(
            'Complete para o teste passar.\ndef nivel(p):\n    return "alto" if p >= 7 else "baixo"\n\nassert nivel(7) == "______"\nprint("passou")',
            ["alto", "baixo", "medio"],
          ),
          cards(
            'O que aparece na tela?\ndef nivel(p):\n    return "alto" if p >= 7 else "baixo"\n\nprint(nivel(6.9), nivel(7))',
            ["baixo alto", "alto alto", "baixo baixo"],
          ),
          list("Testar só o que funciona deixa escapar o quê?", [
            "As entradas erradas do usuário",
            "O nome da função principal",
            "A versão do Python",
          ]),
          list("Lista vazia, texto vazio e zero. Por que testar?", [
            "São casos que muitas funções esquecem",
            "São os casos que o cliente mais elogia",
            "São sempre proibidos",
          ]),
        ],
      },
      {
        title: "Reaproveitar: parametrize e fixture",
        summary: [
          "parametrize: o mesmo teste com vários dados. Cada linha conta como um teste.",
          "fixture: prepara algo que vários testes usam, novo para cada um.",
          "Menos repetição, mais casos.",
        ],
        questions: [
          list("Para que serve o parametrize?", [
            "Rodar o mesmo teste com vários dados",
            "Mudar o nome dos arquivos de teste",
            "Deixar a função mais rápida",
          ]),
          cards(
            'Qual é o resumo do pytest?\nimport pytest\n@pytest.mark.parametrize("n, r", [\n    (1, 2), (3, 6), (0, 0)])\ndef test_dobro(n, r):\n    assert n * 2 == r',
            ["3 passed", "1 passed", "6 passed"],
          ),
          list(
            'Qual é o resumo do pytest?\nimport pytest\n@pytest.mark.parametrize("n, r", [\n    (1, 2), (3, 9)])\ndef test_dobro(n, r):\n    assert n * 2 == r',
            ["1 failed, 1 passed", "2 passed", "1 failed"],
          ),
          list("Para que serve uma fixture?", [
            "Preparar algo usado por vários testes",
            "Fixar o monitor na parede",
            "Congelar o código para sempre",
          ]),
          cards(
            'Qual é o resumo do pytest?\nimport pytest\n@pytest.fixture\ndef livros():\n    return ["A", "B"]\n\ndef test_qtd(livros):\n    assert len(livros) == 2',
            ["1 passed", "2 passed", "1 error"],
          ),
          list("Como o teste recebe a fixture?", [
            "Pelo nome, como parâmetro",
            "Digitando no teclado",
            "Por e-mail",
          ]),
          list(
            "Qual é o resumo do pytest?\nimport pytest\n@pytest.fixture\ndef lista():\n    return []\n\ndef test_a(lista):\n    lista.append(1)\n    assert len(lista) == 1\n\ndef test_b(lista):\n    assert lista == []",
            ["2 passed", "1 failed, 1 passed", "2 failed"],
          ),
          list(
            "Um teste mudou a lista da fixture, e o outro a recebeu vazia. Por quê?",
            [
              "A fixture roda de novo para cada teste",
              "O Python apaga listas com um item",
              "O primeiro teste não chegou a rodar",
            ],
          ),
          cards(
            "10 testes repetem as mesmas 5 linhas de preparo. O que usar?",
            ["Uma fixture", "Mais 10 cópias", "Um print"],
          ),
          list(
            "Qual dado vale acrescentar em (1, 2), (3, 6) para testar o dobro?",
            [
              "(-2, -4), um negativo",
              "(2, 4), mais um igual aos outros",
              "Nenhum, dois bastam sempre",
            ],
          ),
        ],
      },
      {
        title: "Dublês: isolar com mock",
        summary: [
          "Dublê: objeto falso no lugar do verdadeiro, como e-mail, banco ou internet.",
          "Stub devolve uma resposta pronta. Mock também registra como foi chamado.",
          "Assim o teste é rápido e não envia e-mail de verdade.",
        ],
        questions: [
          list("Por que usar um dublê no teste?", [
            "Isolar a função do mundo externo",
            "Fazer o ator principal descansar",
            "Deixar o teste mais lento",
          ]),
          list(
            "O teste manda e-mail de verdade a cada execução. O que fazer?",
            [
              "Usar um envio falso no teste",
              "Mudar o endereço para o do diretor",
              "Rodar o teste uma vez por ano",
            ],
          ),
          list("O que um stub faz?", [
            "Devolve uma resposta pronta",
            "Apaga o banco de dados",
            "Testa a tela",
          ]),
          list("O que o mock faz a mais?", [
            "Registra como foi chamado",
            "Corrige o código testado",
            "Aumenta a memória",
          ]),
          cards(
            'O que aparece na tela?\nfrom unittest.mock import Mock\n\nclima = Mock(return_value=30)\nprint(clima("Fortaleza"))',
            ["30", "Fortaleza", "Mock"],
          ),
          cards(
            'O que aparece na tela?\nfrom unittest.mock import Mock\n\nenviar = Mock()\nenviar("Ana")\nenviar("Leo")\nprint(enviar.call_count)',
            ["2", "1", "Ana, Leo"],
          ),
          cards(
            "O que aparece na tela?\nfrom unittest.mock import Mock\n\nenviar = Mock()\nprint(enviar.called)",
            ["False", "True", "0"],
          ),
          cards(
            'O que aparece na tela?\nfrom unittest.mock import Mock\n\ndef avisar(aluno, enviar):\n    if aluno["atraso"] > 0:\n        enviar(aluno["nome"])\n\ne = Mock()\navisar({"nome": "Ana", "atraso": 0}, e)\nprint(e.call_count)',
            ["0", "1", "Ana"],
          ),
          list("Por que passar enviar como parâmetro ajuda no teste?", [
            "Dá para trocar pelo falso",
            "A função fica com nome maior",
            "O e-mail chega mais rápido",
          ]),
          list("Tudo é falso no teste. Qual é o risco?", [
            "Passar e falhar com as partes reais",
            "O teste ficar verdadeiro demais",
            "O Python recusar o arquivo",
          ]),
        ],
      },
      {
        title: "Cobertura de código",
        summary: [
          "Cobertura: porcentagem das linhas executadas pelos testes. Ferramenta: pytest-cov.",
          "Mostra o que não foi testado. Não prova que está certo.",
          "Olhe os desvios: cada lado do if precisa de um caso.",
        ],
        questions: [
          list("O que a cobertura mede?", [
            "Quanto do código os testes executaram",
            "Quantos usuários o sistema atende",
            "Quanto do projeto foi pago",
          ]),
          cards("100 linhas, 80 executadas. Qual é a cobertura?", [
            "80%",
            "20%",
            "100%",
          ]),
          cards("50 linhas, 45 executadas. Qual é a cobertura?", [
            "90%",
            "45%",
            "50%",
          ]),
          list("100% de cobertura garante zero defeito?", [
            "Não, a linha roda e pode estar errada",
            "Sim, todo o código foi conferido de verdade",
            "Sim, é o limite máximo",
          ]),
          list("Um teste chama a função e não confere nada. O que ocorre?", [
            "A cobertura sobe, mas não testa nada",
            "A cobertura cai para zero naquele arquivo",
            "O pytest corrige o teste",
          ]),
          cards(
            "Quantos casos, no mínimo, para passar pelos dois lados?\ndef multa(d):\n    if d > 0:\n        return d * 2\n    return 0",
            ["2", "1", "4"],
          ),
          cards(
            "Só testamos multa(3). Qual linha ficou sem teste?\ndef multa(d):\n    if d > 0:\n        return d * 2\n    return 0",
            ["return 0", "if d > 0:", "return d * 2"],
          ),
          list(
            "Módulo de multas com 35% e tela de créditos com 100%. Onde melhorar?",
            [
              "No módulo de multas",
              "Na tela de créditos",
              "Em nenhum dos dois",
            ],
          ),
          list("A meta de 90% levou a testes sem assert. O que aprender?", [
            "Número não substitui bom teste",
            "A meta devia ser de 200%",
            "Assert é opcional",
          ]),
          list("Para que serve ver as linhas não cobertas?", [
            "Descobrir casos esquecidos",
            "Apagar essas linhas do sistema",
            "Calcular o salário",
          ]),
        ],
      },
      {
        title: "TDD",
        summary: [
          "TDD: escrever o teste antes do código. Vermelho, verde, refatorar.",
          "Vermelho: o teste falha. Verde: o mínimo para passar. Refatorar: melhorar.",
          "Ajuda a pensar na regra antes de programar.",
        ],
        questions: [
          list("O que é TDD?", [
            "Escrever o teste antes do código",
            "Testar só depois da entrega",
            "Trocar o teste por documento",
          ]),
          list("Qual é a ordem do ciclo?", [
            "Vermelho, verde, refatorar",
            "Verde, vermelho, apagar",
            "Refatorar, verde, vermelho",
          ]),
          list("O que quer dizer vermelho?", [
            "O teste falha, como esperado",
            "O computador esqueceu a senha",
            "O código foi proibido",
          ]),
          list("O que fazer no verde?", [
            "O mínimo para o teste passar",
            "O sistema inteiro de uma vez",
            "Apagar o teste que falhou",
          ]),
          list("O que fazer no refatorar?", [
            "Melhorar o código com os testes passando",
            "Criar mais duas funções não pedidas",
            "Mudar a regra de negócio",
          ]),
          list("Por que o teste deve falhar primeiro?", [
            "Mostra que ele percebe a falta da função",
            "Porque o Python exige um erro por dia",
            "Para assustar o cliente",
          ]),
          cards(
            "Qual erro aparece?\n# teste escrito antes da função\nassert multa(2) == 4",
            ["NameError", "AssertionError", "ValueError"],
          ),
          list("O teste já passa sem o código novo. O que suspeitar?", [
            "O teste não confere o que devia",
            "O código foi escrito pelo computador",
            "O teste está excelente",
          ]),
          list('Qual é o mínimo para passar?\nassert ola() == "Oi"', [
            'def ola(): return "Oi"',
            'class Ola: nome = "Oi"',
            'print("Oi")',
          ]),
          list("Defeito achado pelo usuário. Como usar a ideia do TDD?", [
            "Criar um teste que falha e depois corrigir",
            "Corrigir e nunca mais falar no assunto",
            "Tirar a função do sistema",
          ]),
        ],
      },
    ],
  },
  {
    title: "Unidade 14 · Teste de integração",
    description: "Aulas 30 a 32",
    goal: "Verificar se as partes funcionam juntas.",
    lessons: [
      {
        title: "O que é integração",
        summary: [
          "Integração: testar a conversa entre partes, como função e banco, tela e servidor.",
          "Cada parte pode estar certa sozinha e errada junto.",
          "Procure: formato, unidade, ordem dos dados, nome de campo.",
        ],
        questions: [
          list("O que o teste de integração verifica?", [
            "A conversa entre as partes",
            "Uma função isolada das outras",
            "A cor de cada tela",
          ]),
          list("As partes passaram sozinhas e falharam juntas. O que há?", [
            "Problema na ligação entre elas",
            "Testes de unidade em excesso",
            "Um milagre",
          ]),
          list(
            'Um módulo envia "08/03", e o outro lê como 3 de agosto. O que falhou?',
            [
              "O formato da data combinado",
              "A velocidade do processador",
              "A senha do banco",
            ],
          ),
          list(
            'Um lado envia "nome", e o outro espera "aluno". O que falhou?',
            ["O nome do campo", "O tamanho do monitor", "A cor do texto"],
          ),
          cards(
            "Preço enviado em centavos e lido em reais. R$ 5,00 vira quanto?",
            ["R$ 500,00", "R$ 5,00", "R$ 0,05"],
          ),
          list("Qual é um teste de integração?", [
            "Salvar o empréstimo e ler do banco",
            "Somar 2 + 2 dentro de uma única função",
            "Ler o manual do sistema",
          ]),
          list("Por que é mais lento que o de unidade?", [
            "Usa banco, rede ou arquivos",
            "Tem um nome mais comprido",
            "Só roda à noite",
          ]),
          cards(
            'O que aparece na tela?\ndef buscar():\n    return {"nome": "Ana"}\n\ndef saudar(d):\n    return "Oi, " + d["nome"]\n\nprint(saudar(buscar()))',
            ["Oi, Ana", "Oi, nome", "Ana"],
          ),
          cards(
            'Qual erro aparece?\ndef buscar():\n    return {"nome": "Ana"}\n\ndef saudar(d):\n    return "Oi, " + d["aluno"]\n\nprint(saudar(buscar()))',
            ["KeyError", "TypeError", "NameError"],
          ),
          list(
            'Uma equipe usa "nome", a outra usa "aluno". Como evitar esse erro?',
            [
              "Combinar e documentar o formato dos dados",
              "Cada um escolher o próprio formato",
              "Falar só no dia da entrega",
            ],
          ),
        ],
      },
      {
        title: "Estratégias de integração",
        summary: [
          "Tudo de uma vez (big bang): difícil achar a causa. Aos poucos: mais seguro.",
          "De cima para baixo: usa stubs no lugar das partes de baixo.",
          "De baixo para cima: usa drivers, que chamam a parte testada.",
        ],
        questions: [
          list("Juntar os 12 módulos só no fim. Qual estratégia?", [
            "Big bang",
            "De baixo para cima",
            "De cima para baixo",
          ]),
          list("Qual é o problema da integração big bang?", [
            "Difícil saber qual parte falhou",
            "Fácil demais para a equipe",
            "Exige testar todo dia",
          ]),
          list(
            "Começar pela tela e usar partes falsas embaixo. Qual estratégia?",
            ["De cima para baixo", "De baixo para cima", "Big bang"],
          ),
          list("Começar pelo banco e subir até a tela. Qual estratégia?", [
            "De baixo para cima",
            "De cima para baixo",
            "Big bang",
          ]),
          cards("O que substitui uma parte de baixo que ainda não existe?", [
            "Stub",
            "Driver",
            "Commit",
          ]),
          cards("O que chama uma parte pronta quando ainda não há tela?", [
            "Driver",
            "Stub",
            "Merge",
          ]),
          list("Qual é a vantagem de integrar aos poucos?", [
            "O defeito está no que entrou por último",
            "O projeto termina sem nenhum teste",
            "A equipe não precisa conversar",
          ]),
          list("Entraram 1 módulo e 1 falha nova. Onde olhar primeiro?", [
            "No módulo que entrou e na ligação dele",
            "No módulo mais antigo do sistema",
            "No teclado do servidor",
          ]),
          list("A tela está pronta, e o servidor não. Como testar a tela?", [
            "Com um servidor falso de respostas prontas",
            "Esperando o servidor ficar pronto em 2 meses",
            "Com a tela desligada",
          ]),
          list("O que integrar primeiro no BiblioTech?", [
            "O caminho principal: buscar e emprestar",
            "A página de agradecimentos e de créditos",
            "O papel de parede",
          ]),
        ],
      },
      {
        title: "Integração com o banco de dados",
        summary: [
          'Use um banco só para teste. No SQLite, ":memory:" cria um banco temporário.',
          "Cada teste começa limpo: cria, usa e descarta.",
          "Nunca teste no banco real.",
        ],
        questions: [
          list("Que banco usar nos testes?", [
            "Um só para teste",
            "O real, para ser mais fiel",
            "O do vizinho",
          ]),
          list('O que faz o ":memory:" do SQLite?', [
            "Cria um banco temporário na memória",
            "Salva o banco no celular do aluno",
            "Aumenta a memória do computador",
          ]),
          cards(
            'O que aparece na tela?\nimport sqlite3\nc = sqlite3.connect(":memory:")\nc.execute("create table livro(t text)")\nc.execute("insert into livro values(\'A\')")\nr = c.execute("select count(*) from livro")\nprint(r.fetchone()[0])',
            ["1", "A", "0"],
          ),
          cards(
            'O que aparece na tela?\nimport sqlite3\nc = sqlite3.connect(":memory:")\nc.execute("create table livro(t text)")\nr = c.execute("select count(*) from livro")\nprint(r.fetchone()[0])',
            ["0", "1", "livro"],
          ),
          cards(
            'Qual erro aparece?\nimport sqlite3\nc = sqlite3.connect(":memory:")\nc.execute("select * from livro")',
            ["OperationalError", "KeyError", "ValueError"],
          ),
          cards(
            'Qual erro aparece?\nimport sqlite3\nc = sqlite3.connect(":memory:")\nc.execute(\n    "create table a(m integer unique)")\nc.execute("insert into a values(1)")\nc.execute("insert into a values(1)")',
            ["IntegrityError", "OperationalError", "TypeError"],
          ),
          list("Um teste deixou um registro, e o outro falhou. O que faltou?", [
            "Limpar os dados entre os testes",
            "Comprar um banco maior",
            "Mudar a ordem do alfabeto",
          ]),
          list("O teste apagou empréstimos de verdade. Qual foi o engano?", [
            "Usar o banco real",
            "Usar dados inventados",
            "Usar uma fixture",
          ]),
          list("Que regra do banco vale testar?", [
            "Matrícula repetida é recusada",
            "O nome da tabela é bonito",
            "O banco tem logotipo",
          ]),
          list("O que conferir depois de salvar um empréstimo?", [
            "Se ele está no banco com os dados certos",
            "Se a tela ficou parada por um tempo",
            "Se o livro é interessante",
          ]),
        ],
      },
      {
        title: "Testar uma API",
        summary: [
          "API: porta por onde sistemas conversam. Pedido (GET, POST) e resposta com código e dados.",
          "200 certo, 201 criado, 400 pedido errado, 401 sem login, 404 não achou, 500 erro no servidor.",
          "Ferramentas: Postman, Insomnia ou código com pytest.",
        ],
        questions: [
          list("O que é uma API?", [
            "Porta por onde sistemas conversam",
            "Aparelho para medir a internet",
            "Tipo de teste manual",
          ]),
          cards("Código 200. O que significa?", [
            "Deu certo",
            "Não achou",
            "Erro no servidor",
          ]),
          cards("Buscar um livro que não existe. Qual código esperar?", [
            "404",
            "200",
            "201",
          ]),
          cards("Criar um empréstimo com sucesso. Qual código esperar?", [
            "201",
            "404",
            "500",
          ]),
          cards("Pedido sem a matrícula. Qual código esperar?", [
            "400",
            "200",
            "500",
          ]),
          cards("Sem fazer login. Qual código esperar?", ["401", "201", "200"]),
          list(
            "O servidor quebrou com um dado estranho e devolveu 500. O que registrar?",
            [
              "Um defeito, devia tratar o pedido",
              "Um elogio, ele respondeu depressa",
              "Nada, 500 é normal",
            ],
          ),
          list("Além do código, o que conferir na resposta?", [
            "Os dados e o formato",
            "A letra usada no JSON",
            "A marca do servidor",
          ]),
          cards("Qual pedido só consulta, sem mudar nada?", [
            "GET",
            "POST",
            "DELETE",
          ]),
          cards(
            'O que aparece na tela?\nimport json\n\nr = \'{"titulo": "Iracema", "qtd": 2}\'\nd = json.loads(r)\nassert d["qtd"] == 2\nprint(d["titulo"])',
            ["Iracema", "titulo", "2"],
          ),
        ],
      },
      {
        title: "Integração contínua",
        summary: [
          "CI: a cada push, um servidor instala o projeto e roda os testes sozinho.",
          "GitHub Actions: arquivo em .github/workflows. Verde passou, vermelho falhou.",
          "Vermelho na main: a prioridade é consertar.",
        ],
        questions: [
          list("O que é integração contínua (CI)?", [
            "Testes automáticos a cada envio",
            "Juntar tudo uma vez por ano",
            "Reunião que nunca termina",
          ]),
          list("O que o GitHub Actions faz?", [
            "Executa tarefas quando há um push",
            "Escreve o código no seu lugar",
            "Vende computadores",
          ]),
          list("Onde fica o arquivo do GitHub Actions?", [
            "Na pasta .github/workflows",
            "Na lixeira do computador",
            "Dentro do README",
          ]),
          list("Marca vermelha no commit. O que significa?", [
            "Algum teste falhou",
            "O código é urgente",
            "Foi escrito à noite",
          ]),
          list("A main está vermelha. O que fazer?", [
            "Consertar antes de seguir",
            "Enviar mais mudanças por cima",
            "Esconder o painel",
          ]),
          list(
            "O que este passo faz?\n- run: pip install pytest\n- run: pytest",
            [
              "Instala o pytest e roda os testes",
              "Apaga os testes e o projeto",
              "Só instala, sem rodar nada",
            ],
          ),
          list("Quando este fluxo roda?\non: [push, pull_request]", [
            "Em cada push e pull request",
            "Uma vez, na criação do projeto",
            "Só nos fins de semana",
          ]),
          list("Passa no seu PC e falha no CI. O que pensar?", [
            "Falta algo no projeto, como dependência",
            "O CI não gosta do seu nome de usuário",
            "O teste está de férias",
          ]),
          list("Qual é o ganho de rodar a cada envio?", [
            "Descobrir o defeito minutos depois",
            "Não precisar mais escrever testes",
            "Gastar toda a internet",
          ]),
          list("A suíte leva 2 horas. O que isso causa?", [
            "A equipe deixa de esperar o resultado",
            "Os defeitos desaparecem com o tempo",
            "O código fica mais limpo",
          ]),
        ],
      },
    ],
  },
  {
    title: "Unidade 15 · Teste de aceitação",
    description: "Aulas 33 e 34",
    goal: "Confirmar com o cliente se o sistema resolve o problema dele.",
    lessons: [
      {
        title: "O que é aceitação",
        summary: [
          "Aceitação: o cliente ou usuário confirma se o sistema serve para o trabalho dele.",
          'Pergunta: "posso usar isto?", e não só "tem defeito?".',
          "Feita em ambiente parecido com o real e com tarefas reais.",
        ],
        questions: [
          list("Quem participa do teste de aceitação?", [
            "O cliente ou usuário",
            "Só quem programou",
            "O fabricante do PC",
          ]),
          list("Qual pergunta a aceitação responde?", [
            "Serve para o meu trabalho?",
            "Qual linguagem foi usada?",
            "Quantas linhas tem o código?",
          ]),
          list("Quando ela costuma ocorrer?", [
            "Perto da entrega de cada parte",
            "Antes de existir qualquer requisito",
            "Dois anos depois do uso",
          ]),
          list("Quem é a pessoa ideal para aceitar o BiblioTech?", [
            "A bibliotecária",
            "O colega que programou a multa",
            "O vendedor de livros",
          ]),
          list("Qual tarefa é boa para o teste de aceitação?", [
            "Atender 5 alunos na fila do recreio",
            "Verificar o nome das variáveis",
            "Medir a memória do servidor",
          ]),
          list(
            "O sistema segue o documento, mas a bibliotecária diz que não serve. O que houve?",
            [
              "O requisito não refletia a necessidade",
              "Ela não tem o direito de reclamar disso",
              "O teste de unidade falhou",
            ],
          ),
          list("Defeitos simples de conta devem ser achados na aceitação?", [
            "Não, já deveriam ter saído antes",
            "Sim, é a hora certa para todos eles",
            "Sim, só o cliente sabe somar",
          ]),
          list("O cliente aprovou. O que registrar?", [
            "A aprovação, com data e versão",
            "Só um aperto de mão, sem escrever",
            "O horário do almoço",
          ]),
          list("O cliente pediu algo novo durante o teste. O que fazer?", [
            "Registrar como mudança e combinar",
            "Fazer na hora, sem avisar a equipe",
            "Dizer que é tarde e encerrar",
          ]),
          list("UAT é a sigla em inglês de quê?", [
            "Teste de aceitação do usuário",
            "Teste automático de unidade",
            "Atualização do antivírus",
          ]),
        ],
      },
      {
        title: "Critérios de aceitação",
        summary: [
          "Critério: condição que a entrega precisa cumprir para ser aceita.",
          'História: "Como aluno, quero renovar pelo celular, para não ir à biblioteca".',
          'Bom critério: claro, verificável, sem "rápido", "fácil" ou "bonito" soltos.',
        ],
        questions: [
          list("O que é um critério de aceitação?", [
            "Condição para a entrega ser aceita",
            "Opinião geral sobre a equipe",
            "Lista de presentes do cliente",
          ]),
          list("Quando escrever os critérios?", [
            "Antes de programar",
            "Depois de entregar",
            "Quando surgir uma briga",
          ]),
          list("Qual critério é verificável?", [
            "Renova por mais 7 dias, uma única vez",
            "Renovar deve ser fácil e agradável",
            "A renovação fica muito boa",
          ]),
          list('O que falta em "a busca deve ser rápida"?', [
            'Um número, como "até 2 segundos"',
            'A palavra "muito" antes de "rápida"',
            "O nome do programador",
          ]),
          cards(
            "Quem é o usuário?\nComo aluno,\nquero renovar pelo celular,\npara não ir à biblioteca.",
            ["O aluno", "A biblioteca", "O celular"],
          ),
          list(
            "Qual é o benefício?\nComo aluno,\nquero renovar pelo celular,\npara não ir à biblioteca.",
            ["Não ir à biblioteca", "Ter um celular", "Ser aluno"],
          ),
          list(
            "Livro reservado por outra pessoa não pode ser renovado. O que é isso?",
            [
              "Um critério para o caso de exceção",
              "Um defeito do sistema de renovação",
              "Uma opinião",
            ],
          ),
          list("História com 25 critérios. O que fazer?", [
            "Dividir em histórias menores",
            "Aumentar para 50, por segurança",
            "Escolher um só",
          ]),
          list("Quem escreve os critérios?", [
            "Cliente e equipe, juntos",
            "Só o testador, em segredo",
            "Só o servidor",
          ]),
          list("4 critérios, 3 cumpridos. A história está pronta?", [
            "Não, falta um",
            "Sim, 75% já aprova",
            "Sim, a maioria venceu",
          ]),
        ],
      },
      {
        title: "Dado, Quando, Então",
        summary: [
          "Gherkin: forma de escrever cenários que todos entendem.",
          "Dado: a situação. Quando: a ação. Então: o resultado esperado.",
          "Pode virar teste automático, com ferramentas como Behave ou Cucumber.",
        ],
        questions: [
          cards("Qual palavra apresenta a situação inicial?", [
            "Dado",
            "Quando",
            "Então",
          ]),
          cards("Qual palavra apresenta a ação?", ["Quando", "Então", "Dado"]),
          cards("Qual palavra apresenta o resultado esperado?", [
            "Então",
            "Dado",
            "Quando",
          ]),
          list(
            "Complete o cenário.\nDado que Davi tem 3 livros\nQuando pede mais um\nEntão ?",
            [
              "O sistema recusa e avisa o limite",
              "Davi gosta muito de ler livros",
              "O sistema foi feito em Python",
            ],
          ),
          list(
            "Qual parte está errada?\nDado que clico em Renovar\nQuando o prazo aumenta 7 dias\nEntão tenho um livro emprestado",
            [
              "As três estão trocadas",
              "Só falta um ponto final",
              "Nenhuma, está perfeito",
            ],
          ),
          list(
            "Qual é a ação?\nDado que o livro vence amanhã\nQuando a aluna renova\nEntão o prazo aumenta 7 dias",
            [
              "A aluna renova",
              "O livro vence amanhã",
              "O prazo aumenta 7 dias",
            ],
          ),
          list("Qual é a maior vantagem do Gherkin?", [
            "Cliente e equipe entendem o mesmo texto",
            "O programa fica pronto sem programar",
            "Só o testador consegue ler",
          ]),
          cards("Qual ferramenta executa cenários assim em Python?", [
            "Behave",
            "Photoshop",
            "Excel",
          ]),
          list('"Então o sistema funciona." O que melhorar?', [
            "Dizer o resultado que se pode ver",
            'Trocar "sistema" por "programa"',
            "Escrever tudo em maiúsculas",
          ]),
          list("Um cenário para cada regra ajuda em quê?", [
            "Saber qual regra falhou",
            "Ter um texto mais longo",
            "Usar todas as cores",
          ]),
        ],
      },
      {
        title: "Alfa, beta e implantação",
        summary: [
          "Alfa: usuários testam no ambiente da equipe. Beta: poucos usuários reais, no ambiente deles.",
          "Piloto: uma turma primeiro. Libere aos poucos e tenha como voltar atrás.",
          "Depois de entregar, acompanhe erros e uso.",
        ],
        questions: [
          cards("Usuários testam no laboratório da equipe. Qual teste?", [
            "Alfa",
            "Beta",
            "Unidade",
          ]),
          cards("100 alunos usam em casa antes do lançamento. Qual teste?", [
            "Beta",
            "Alfa",
            "Integração",
          ]),
          list("Qual teste vem antes?", [
            "Alfa",
            "Beta",
            "Os dois no mesmo dia",
          ]),
          list("O que o beta mostra e o laboratório não?", [
            "Aparelhos e usos que ninguém previu",
            "O código-fonte de outros sistemas",
            "A cor favorita do programador",
          ]),
          list(
            "Liberar para 5% dos usuários e depois ampliar. Qual é a vantagem?",
            [
              "Um problema atinge menos gente",
              "O sistema fica 95% mais barato",
              "Os outros nunca vão precisar",
            ],
          ),
          list("O que é voltar atrás (rollback)?", [
            "Retornar à versão anterior que funcionava",
            "Reiniciar o computador do cliente à força",
            "Apagar o relatório de defeitos",
          ]),
          list("Antes de atualizar o banco real, o que fazer?", [
            "Backup, e testar se ele restaura",
            "Fechar os olhos e torcer bastante",
            "Apagar as tabelas antigas",
          ]),
          list(
            "Piloto com uma turma deu 12 dúvidas iguais sobre renovar. O que fazer?",
            [
              "Melhorar essa tela antes de ampliar",
              "Ampliar logo, dúvida é normal",
              "Proibir perguntas",
            ],
          ),
          list("O sistema está no ar. O teste acabou?", [
            "Não, acompanhe erros e uso",
            "Sim, agora é problema do cliente",
            "Sim, defeito só nasce antes",
          ]),
          list(
            "Atualizar o sistema às 10h, na hora do recreio. O que é melhor?",
            [
              "Escolher um horário de pouco uso",
              "Manter, para todos verem a novidade",
              "Atualizar duas vezes",
            ],
          ),
        ],
      },
    ],
  },
  {
    title: "Unidade 16 · Verificação e validação",
    description: "Aulas 35 e 36",
    goal: "Diferenciar verificar e validar e achar defeitos sem executar o código.",
    lessons: [
      {
        title: "Verificar e validar",
        summary: [
          "Verificação: estamos construindo certo o produto? Compara com a especificação.",
          "Validação: estamos construindo o produto certo? Compara com a necessidade.",
          "As duas são necessárias. A frase é de Barry Boehm.",
        ],
        questions: [
          cards('"Estamos construindo certo o produto?" O que é?', [
            "Verificação",
            "Validação",
            "Implantação",
          ]),
          cards('"Estamos construindo o produto certo?" O que é?', [
            "Validação",
            "Verificação",
            "Refatoração",
          ]),
          cards("Comparar o código com o documento de requisitos é o quê?", [
            "Verificação",
            "Validação",
            "Divulgação",
          ]),
          cards("Pôr o protótipo na mão da bibliotecária é o quê?", [
            "Validação",
            "Verificação",
            "Compilação",
          ]),
          cards(
            'Quem criou as duas perguntas, "certo o produto" e "o produto certo"?',
            ["Barry Boehm", "Linus Torvalds", "Kaoru Ishikawa"],
          ),
          cards(
            "Tudo conforme o documento, mas o usuário não precisa. O que faltou?",
            ["Validação", "Verificação", "Documentação"],
          ),
          cards(
            "O usuário queria aquilo, mas a conta sai errada. O que faltou?",
            ["Verificação", "Validação", "Um logotipo"],
          ),
          cards("Teste de aceitação está mais ligado a qual?", [
            "Validação",
            "Verificação",
            "Nenhuma",
          ]),
          cards("Revisão do código segundo o padrão está mais ligada a qual?", [
            "Verificação",
            "Validação",
            "Nenhuma",
          ]),
          cards("Ponte seguindo o projeto, mas no rio errado. O que falhou?", [
            "Validação",
            "Verificação",
            "A pintura",
          ]),
        ],
      },
      {
        title: "Revisões",
        summary: [
          "Teste estático: examina documento ou código sem executar. Dinâmico: executa.",
          "Tipos de revisão: informal, passo a passo (walkthrough), técnica e inspeção.",
          "Serve para requisitos, telas, código e casos de teste.",
        ],
        questions: [
          list("O que é teste estático?", [
            "Examinar sem executar",
            "Executar com o PC parado",
            "Testar a eletricidade",
          ]),
          list("O que é teste dinâmico?", [
            "Executar o software",
            "Ler o requisito em voz alta",
            "Desenhar a tela",
          ]),
          cards("Ler o requisito e achar uma contradição é o quê?", [
            "Teste estático",
            "Teste dinâmico",
            "Teste de carga",
          ]),
          list("Qual revisão é a mais simples?", [
            "Informal, um colega dá uma olhada",
            "Inspeção, com papéis e medidas",
            "Auditoria externa da ISO",
          ]),
          list("Em qual o autor conduz e explica o material?", [
            "Walkthrough (passo a passo)",
            "Inspeção formal com moderador",
            "Teste de estresse",
          ]),
          list("Qual é a mais formal?", [
            "Inspeção",
            "Informal",
            "Conversa no corredor",
          ]),
          list(
            '"Prazo de 7 dias" em uma página e "10 dias" em outra. Que defeito é?',
            [
              "Contradição no requisito",
              "Falha de memória do servidor",
              "Erro de sintaxe",
            ],
          ),
          list("Por que revisar o requisito dá tanto resultado?", [
            "O defeito sai antes de virar código",
            "O requisito é mais bonito que o código",
            "O cliente não precisa ler",
          ]),
          list("O que pode ser revisado?", [
            "Requisitos, telas, código e testes",
            "Só o código, e só no final",
            "Só o que já deu erro",
          ]),
          list('Contradição entre "7 dias" e "10 dias". Quem deve decidir?', [
            "O cliente",
            "O programador, por palpite",
            "O maior número ganha",
          ]),
        ],
      },
      {
        title: "Inspeção",
        summary: [
          "Criada por Michael Fagan, na IBM, em 1976. Papéis: moderador, autor, leitor e inspetores.",
          "Etapas: planejar, preparar, reunião, corrigir e conferir.",
          "A reunião encontra defeitos. Não discute soluções nem julga o autor.",
        ],
        questions: [
          cards("Quem criou a inspeção de software?", [
            "Michael Fagan",
            "Philip Crosby",
            "Philip Kotler",
          ]),
          cards("Em que empresa a inspeção nasceu?", [
            "IBM",
            "Toyota",
            "Softex",
          ]),
          cards("Quem conduz a reunião de inspeção?", [
            "O moderador",
            "O autor",
            "O cliente",
          ]),
          cards("Quem apresenta o material, trecho por trecho?", [
            "O leitor",
            "O porteiro",
            "O diretor",
          ]),
          list("Qual é o papel do autor na inspeção?", [
            "Esclarecer dúvidas e depois corrigir",
            "Defender o código até o fim da reunião",
            "Conduzir e dar a nota",
          ]),
          list("O que se faz na preparação?", [
            "Cada um lê e anota defeitos antes",
            "Todos leem pela primeira vez na hora",
            "O autor corrige tudo sozinho",
          ]),
          list(
            "A reunião virou debate sobre a melhor solução. O que o moderador faz?",
            [
              "Registra o defeito e segue adiante",
              "Encerra a inspeção e aprova o código",
              "Entra na discussão",
            ],
          ),
          list(
            "Por que o chefe não deve usar a inspeção para avaliar pessoas?",
            [
              "O autor passa a esconder os defeitos",
              "A norma proíbe chefes no prédio",
              "A reunião fica curta demais",
            ],
          ),
          list("O que ajuda o inspetor a não esquecer nada?", [
            "Checklist de defeitos comuns",
            "Música alta na sala",
            "Reunião de seis horas",
          ]),
          cards(
            "200 linhas por hora é um bom ritmo. Quanto tempo para 600 linhas?",
            ["3 horas", "30 minutos", "6 horas"],
          ),
        ],
      },
      {
        title: "O modelo V e a análise estática",
        summary: [
          "Modelo V: cada etapa de construção tem um teste correspondente.",
          "Requisito com aceitação, sistema com sistema, projeto com integração, código com unidade.",
          "Análise estática: ferramenta que lê o código e aponta riscos.",
        ],
        questions: [
          cards(
            "No modelo V, o requisito do cliente corresponde a qual teste?",
            ["Aceitação", "Unidade", "Integração"],
          ),
          cards("O código de cada função corresponde a qual teste?", [
            "Unidade",
            "Aceitação",
            "Sistema",
          ]),
          cards(
            "O projeto da ligação entre módulos corresponde a qual teste?",
            ["Integração", "Unidade", "Aceitação"],
          ),
          list("Qual é a grande ideia do V?", [
            "Planejar o teste junto com cada etapa",
            "Testar apenas quando sobrar tempo",
            "Fazer o código em forma de V",
          ]),
          list("O que faz uma ferramenta de análise estática?", [
            "Lê o código e aponta riscos",
            "Executa com mil usuários",
            "Muda o requisito",
          ]),
          list(
            'O que a análise estática pode achar aqui?\ndef f(a):\n    return a * 2\n    print("fim")',
            [
              "Linha que nunca é executada",
              "Conta de multiplicar errada",
              "Falta de um banco",
            ],
          ),
          list('O que a ferramenta alerta aqui?\nsenha = "bib123"', [
            "Senha escrita no código",
            "Variável com nome longo",
            "Texto sem acento",
          ]),
          list("A ferramenta apontou 50 avisos. Todos são defeitos?", [
            "Não, é preciso analisar cada um",
            "Sim, a ferramenta não erra jamais",
            "Não, nenhum deles é",
          ]),
          list("SonarQube e Ruff são exemplos de quê?", [
            "Ferramentas de análise estática",
            "Bancos de dados relacionais",
            "Editores de imagem",
          ]),
          list("Análise estática substitui o teste com usuário?", [
            "Não, ela não sabe se o sistema é útil",
            "Sim, ela lê também a mente do usuário",
            "Sim, em projetos escolares",
          ]),
        ],
      },
      {
        title: "Praticar: qual técnica usar?",
        summary: [
          "Pense no problema e escolha a técnica que o encontra mais cedo.",
          "Dúvida no pedido: revisão ou protótipo. Conta: unidade. Ligação: integração.",
          "Uso real: aceitação. Mudança: regressão.",
        ],
        questions: [
          list("Requisito com frase que tem dois sentidos. Qual técnica?", [
            "Revisão do requisito",
            "Teste de carga",
            "Teste de unidade",
          ]),
          list("Conta da multa com valores nas bordas. Qual técnica?", [
            "Teste de unidade com valor limite",
            "Entrevista com o fornecedor",
            "Revisão do contrato de luz",
          ]),
          list("O cadastro salva, mas a lista não mostra. Qual técnica?", [
            "Teste de integração",
            "Teste de ortografia",
            "Avaliação heurística",
          ]),
          list(
            "Medo de que a mudança de hoje quebre o que funcionava. Qual técnica?",
            ["Teste de regressão", "Teste alfa", "Walkthrough"],
          ),
          list("Dúvida se a bibliotecária vai conseguir usar. Qual técnica?", [
            "Teste com usuário",
            "Análise estática",
            "Teste de unidade",
          ]),
          cards("Dúvida se aguenta a semana de matrícula. Qual técnica?", [
            "Teste de carga",
            "Teste de unidade",
            "Revisão informal",
          ]),
          list(
            "Código difícil de entender antes de entrar na main. Qual técnica?",
            ["Revisão de código", "Teste beta", "Teste de estresse"],
          ),
          list("Regra com 3 condições que se combinam. Qual técnica?", [
            "Tabela de decisão",
            "Teste de fumaça",
            "Questionário SUS",
          ]),
          list(
            "Nova versão chegou. Vale começar os 200 testes? Qual técnica primeiro?",
            ["Teste de fumaça", "Teste de aceitação", "Inspeção formal"],
          ),
          list('O cliente quer dar o "pode usar". Qual técnica?', [
            "Teste de aceitação",
            "Teste de unidade",
            "Análise estática",
          ]),
        ],
      },
    ],
  },
  {
    title: "Unidade 17 · Seminário e revisão",
    description: "Aulas 37 a 40",
    goal: "Apresentar um estudo de qualidade e revisar a disciplina.",
    lessons: [
      {
        title: "Preparar o seminário",
        summary: [
          "Temas: um caso famoso de falha, um plano de teste, uma ferramenta, um sistema avaliado.",
          "Roteiro: pergunta, o que foi feito, resultado com números, o que aprendemos.",
          "Cite a fonte e confira a data.",
        ],
        questions: [
          list("Qual tema está bem definido?", [
            "Avaliação da busca do site da escola",
            "Tudo sobre qualidade de software",
            "Computadores em geral",
          ]),
          list("O que não pode faltar na apresentação?", [
            "Resultados com números ou exemplos",
            "A lista de todas as linguagens que existem",
            "Letras em 12 cores",
          ]),
          list("Qual fonte é melhor para falar da ISO 25010?", [
            "A página da própria ISO",
            "Um comentário sem autor",
            "Um meme antigo",
          ]),
          list(
            "Seu grupo avaliou um site real e achou uma falha de segurança. O que fazer?",
            [
              "Avisar o responsável, sem divulgar",
              "Publicar o passo a passo nas redes",
              "Usar para entrar no sistema",
            ],
          ),
          list(
            "Pode testar a segurança do site de outra empresa sem permissão?",
            [
              "Não, é preciso autorização",
              "Sim, se for para a escola",
              "Sim, se for à noite",
            ],
          ),
          list("O que levar como demonstração?", [
            "O pytest rodando com um defeito e a correção",
            "Um vídeo de 40 minutos sobre a história",
            "O manual impresso",
          ]),
          cards("20 minutos, 4 partes iguais. Quanto para cada uma?", [
            "5 minutos",
            "4 minutos",
            "16 minutos",
          ]),
          list("Como dividir o trabalho no grupo?", [
            "Cada um com uma parte, e todos entendem o todo",
            "Um faz tudo e os outros só assinam no final",
            "Sorteio na hora da apresentação",
          ]),
          list(
            "O teste ao vivo pode falhar por falta de internet. O que ter?",
            [
              "Imagens ou vídeo gravado",
              "Outra desculpa pronta",
              "Nada, vai dar certo",
            ],
          ),
          list("O caso do Ariane 5 foi em 1996. Onde conferir?", [
            "No relatório ou em fonte confiável",
            "Na lembrança de um colega mais velho",
            "No tamanho do foguete",
          ]),
        ],
      },
      {
        title: "Apresentar e avaliar",
        summary: [
          "Comece pelo problema. Mostre a prova. Termine com a lição.",
          "Perguntas: ouça até o fim, responda ou diga que vai verificar.",
          "Avalie os colegas com critérios iguais.",
        ],
        questions: [
          list("Qual começo chama mais atenção?", [
            "Um número grande demais derrubou um foguete",
            "Bom dia, somos o grupo três da sala",
            "Nosso trabalho tem 14 slides",
          ]),
          list("Slide com 200 palavras. Qual é o problema?", [
            "A turma lê e não escuta",
            "O projetor gasta mais energia",
            "Falta uma palavra",
          ]),
          list("Não sabe responder uma pergunta. O que dizer?", [
            "Vou verificar e trago a resposta",
            "Qualquer coisa, com voz firme",
            "Essa pergunta é ruim",
          ]),
          list("Código no slide: como mostrar?", [
            "Só o trecho importante, em letra grande",
            "O arquivo inteiro, em letra tamanho 6",
            "Uma foto tremida da tela",
          ]),
          list("O que é um bom critério para avaliar os colegas?", [
            "Explicou como chegou ao resultado",
            "É meu amigo há mais tempo",
            "Falou mais depressa",
          ]),
          list("Retorno útil para outro grupo: qual?", [
            "O gráfico ajudou, faltou dizer a fonte",
            "Foi legal, gostei bastante de tudo",
            "Não gostei",
          ]),
          cards(
            "Notas: conteúdo 9 (peso 2), clareza 6 (peso 1). Qual é a média?",
            ["8", "7,5", "15"],
          ),
          list(
            "Outro grupo achou algo diferente sobre o mesmo sistema. O que comparar?",
            [
              "O método e a versão testada",
              "A quantidade de slides",
              "O nome dos grupos",
            ],
          ),
          list("O que fazer com as sugestões recebidas?", [
            "Anotar e melhorar o relatório",
            "Discutir até o outro desistir",
            "Esquecer, já foi apresentado",
          ]),
          list("Qual é a melhor frase de encerramento?", [
            "Testar no novo contexto teria evitado a falha",
            "É isso, o nosso trabalho acabou, muito obrigado",
            "Desculpa qualquer coisa",
          ]),
        ],
      },
      {
        title: "Carreira, ferramentas e IA nos testes",
        summary: [
          "Funções: analista de testes, automação (QA/SDET), testes de desempenho e de segurança.",
          "Ferramentas: pytest, Selenium, Playwright, Postman, JMeter, GitHub Actions.",
          "IA sugere casos e código de teste. Você confere: ela também erra.",
        ],
        questions: [
          list("O que faz quem trabalha com automação de testes?", [
            "Cria programas que testam o sistema",
            "Conserta os robôs que montam carros",
            "Digita dados o dia todo",
          ]),
          cards("Qual ferramenta controla o navegador para testar telas?", [
            "Playwright",
            "JMeter",
            "Git",
          ]),
          cards("Qual destas também automatiza o navegador?", [
            "Selenium",
            "Postman",
            "SQLite",
          ]),
          cards("Qual ferramenta é usada em testes de carga?", [
            "JMeter",
            "Black",
            "Figma",
          ]),
          cards("Qual ferramenta envia pedidos a uma API?", [
            "Postman",
            "Paint",
            "Black",
          ]),
          cards("Qual certificação de testes é conhecida no mundo todo?", [
            "ISTQB CTFL",
            "Carteira B",
            "TOEFL",
          ]),
          list("A IA escreveu 20 testes, e todos passaram. O que fazer?", [
            "Ver se conferem a regra certa",
            "Entregar, todos estão verdes",
            "Pedir mais 200 iguais",
          ]),
          list(
            "A IA criou um teste que confirma o defeito como se fosse certo. Por que ocorre?",
            [
              "Ela se baseou no código, não no requisito",
              "Ela quis enganar a equipe de propósito",
              "O pytest mudou o resultado",
            ],
          ),
          list("Pode colar dados reais de alunos em uma IA pública?", [
            "Não, use dados inventados",
            "Sim, a IA esquece tudo na hora",
            "Sim, se forem poucos",
          ]),
          list("O que pôr no portfólio de testes?", [
            "Projeto com testes e CI no GitHub",
            "Lista de defeitos com nomes de culpados",
            "Senha dos sistemas testados",
          ]),
        ],
      },
      {
        title: "Revisão geral",
        summary: [
          "Qualidade se constrói do requisito à entrega, por toda a equipe.",
          "Processo, produto, código e teste andam juntos.",
          'Boa pergunta para levar: "como sei que isto está certo?".',
        ],
        questions: [
          list(
            "Engano da pessoa, problema no código e o que o usuário vê. Quais nomes?",
            [
              "Erro, defeito e falha",
              "Falha, erro e defeito",
              "Bug, vírus e senha",
            ],
          ),
          cards("Norma atual das características do produto?", [
            "ISO/IEC 25010",
            "ISO/IEC 9126",
            "NR-17",
          ]),
          cards("Modelo de maturidade brasileiro, de G a A?", [
            "MPS.BR",
            "CMMI",
            "PDCA",
          ]),
          cards("CMMI nível 3 se chama como?", [
            "Definido",
            "Inicial",
            "Gerenciado",
          ]),
          cards("Regra de 1 a 10. Quais bordas testar?", [
            "0, 1, 10 e 11",
            "4, 5 e 6",
            "1, 2 e 3",
          ]),
          list("Uma função, partes juntas, cliente aprova. Quais níveis?", [
            "Unidade, integração e aceitação",
            "Aceitação, unidade e integração",
            "Alfa, beta e gama",
          ]),
          list("Construir certo e construir o certo. Quais nomes?", [
            "Verificação e validação",
            "Validação e verificação",
            "Versão e revisão",
          ]),
          cards("Grava uma mudança no histórico: qual comando?", [
            "git commit",
            "git status",
            "git diff",
          ]),
          list("O teste passou. O que podemos afirmar?", [
            "Neste caso, o resultado foi o esperado",
            "O sistema não tem nenhum defeito",
            "O cliente vai gostar",
          ]),
          list("Qual hábito mais melhora a qualidade?", [
            "Conferir cedo, em pequenas partes",
            "Testar tudo na última noite",
            "Confiar que vai dar certo",
          ]),
        ],
      },
    ],
  },
];
