import { cards, list, type Unit } from "./shared";

export const course = {
  title: "Gestão de Startups",
  imageSrc: "/startups/curso.svg",
};

// Follows the 40 classes of the subject plan
export const units: Unit[] = [
  {
    title: "Unidade 1 · Criatividade",
    description: "Aulas 1 a 3",
    goal: "Entender o que é criatividade e como usá-la no dia a dia para resolver problemas.",
    lessons: [
      {
        title: "O que é criatividade",
        summary: [
          "Criatividade é ter ideias novas e úteis, muitas vezes ligando coisas que já existem.",
          "Não é dom de poucos: é uma habilidade que se treina.",
          "Serve para arte, ciência, cozinha, escola e negócios.",
        ],
        questions: [
          list("O que é criatividade?", [
            "Ter ideias novas e úteis",
            "Desenhar melhor que os outros",
            "Decorar muitas respostas",
          ]),
          list("Quem pode ser criativo?", [
            "Qualquer pessoa, com treino",
            "Só quem nasceu com o dom",
            "Só quem estuda arte",
          ]),
          list("De onde costuma vir uma ideia nova?", [
            "Da ligação entre coisas que existem",
            "Do nada, em um passe de mágica",
            "De um livro de respostas prontas",
          ]),
          list(
            "Dona Lúcia usa garrafa PET para regar as plantas aos poucos. O que é isso?",
            [
              "Criatividade para resolver algo",
              "Falta de cuidado com as plantas",
              "Uma empresa de reciclagem",
            ],
          ),
          cards("Ideia nova que não serve para ninguém. O que falta?", [
            "Utilidade",
            "Cor",
            "Tamanho",
          ]),
          list("Onde a criatividade é usada?", [
            "Em qualquer área da vida",
            "Só em pintura e música",
            "Só em empresas grandes",
          ]),
          list("Qual atitude ajuda a criar?", [
            "Fazer perguntas",
            "Aceitar tudo como está",
            "Ter medo de errar",
          ]),
          list('"Não sou criativo" costuma vir de quê?', [
            "Falta de prática e medo",
            "Falta de inteligência",
            "Falta de dinheiro",
          ]),
          list(
            "Um cozinheiro cria um prato com o que sobrou. Que limite ele usou a favor?",
            ["Poucos ingredientes", "Dinheiro de sobra", "Tempo sem fim"],
          ),
          list('O que é a "disciplina de startups" nesta trilha?', [
            "Aprender a criar soluções",
            "Aprender a montar computador",
            "Aprender a investir na bolsa",
          ]),
        ],
      },
      {
        title: "Por que a criatividade importa",
        summary: [
          "O mundo muda rápido. Quem cria se adapta e resolve o que não tem manual.",
          "Empresas procuram quem propõe soluções.",
          "Também serve para você: estudar melhor, economizar, conviver.",
        ],
        questions: [
          list("Por que a criatividade importa hoje?", [
            "O mundo muda e pede soluções",
            "O mundo parou de mudar",
            "As máquinas fazem tudo sozinhas",
          ]),
          list("O que as empresas valorizam?", [
            "Quem propõe soluções",
            "Quem só aponta problemas",
            "Quem nunca pergunta",
          ]),
          list("Problema sem manual pede o quê?", [
            "Criatividade",
            "Paciência até sumir",
            "Um culpado",
          ]),
          list("Como ela ajuda nos estudos?", [
            "Achando jeitos de aprender",
            "Dispensando a leitura",
            "Copiando do colega",
          ]),
          list(
            "A cantina vende menos às quartas. O que é uma atitude criativa?",
            [
              "Testar um lanche especial no dia",
              "Reclamar da turma toda quarta",
              "Fechar a cantina de vez",
            ],
          ),
          list("Criatividade e técnica se juntam como?", [
            "A técnica ajuda a realizar a ideia",
            "A técnica atrapalha a ideia",
            "Uma dispensa a outra",
          ]),
          list("Um robô monta peças iguais. O que ainda pede gente?", [
            "Pensar no que criar",
            "Repetir o mesmo gesto",
            "Contar as peças prontas",
          ]),
          list("Qual é um benefício pessoal?", [
            "Mais confiança para tentar",
            "Certeza de nunca mais errar",
            "Direito de não estudar",
          ]),
          cards("Quem só repete o que sempre fez corre qual risco?", [
            "Ficar para trás",
            "Criar demais",
            "Aprender rápido",
          ]),
          list("Qual frase abre espaço para criar?", [
            "E se a gente tentasse de outro jeito?",
            "Sempre foi assim, deixa como está",
            "Isso nunca vai dar certo aqui",
          ]),
        ],
      },
      {
        title: "Criatividade no dia a dia",
        summary: [
          "Hábitos: observar, anotar, mudar a rotina, conversar com gente diferente.",
          "Descanso também conta: ideias surgem no banho e na caminhada.",
          "Ande com um caderno ou use as notas do celular.",
        ],
        questions: [
          list("Qual hábito alimenta ideias?", [
            "Observar e anotar",
            "Fazer tudo no automático",
            "Ver sempre o mesmo vídeo",
          ]),
          list("Teve uma ideia no ônibus. O que fazer?", [
            "Anotar na hora",
            "Confiar na memória",
            "Esperar outra melhor",
          ]),
          list("Por que mudar o caminho para a escola ajuda?", [
            "Faz notar coisas novas",
            "Deixa a mochila mais leve",
            "Evita as aulas",
          ]),
          list("Conversar com gente diferente traz o quê?", [
            "Outros pontos de vista",
            "As mesmas respostas",
            "Perda de tempo",
          ]),
          list("Por que a ideia vem no banho?", [
            "A mente relaxada liga assuntos",
            "A água carrega informação",
            "O banheiro é silencioso demais",
          ]),
          list("Travou em um trabalho há 2 horas. O que ajuda?", [
            "Uma pausa curta",
            "Mais 5 horas direto",
            "Desistir do tema",
          ]),
          list("Qual exercício estimula a criatividade?", [
            "Achar 10 usos para um clipe",
            "Copiar 10 linhas de um texto",
            "Contar até 10 devagar",
          ]),
          list("Qual pergunta treina a curiosidade?", [
            "Por que isso é assim?",
            "Quem mandou perguntar?",
            "Já acabou a aula?",
          ]),
          list("Notificações a cada minuto causam o quê?", [
            "Quebram a concentração",
            "Melhoram as ideias",
            "Descansam a mente",
          ]),
          list("O que fazer com as anotações?", [
            "Reler e combinar ideias",
            "Guardar e nunca abrir",
            "Apagar toda sexta",
          ]),
        ],
      },
      {
        title: "Resolver problemas com criatividade",
        summary: [
          "Passos: entender, gerar opções, escolher, testar e ajustar.",
          'Mude a pergunta: em vez de "como vender mais?", "por que não compram?".',
          "Teste pequeno e barato primeiro.",
        ],
        questions: [
          list("Para resolver bem, qual é o primeiro passo?", [
            "Entender o problema",
            "Escolher a solução",
            "Comprar material",
          ]),
          list("Depois de gerar opções, o que fazer?", [
            "Escolher uma e testar",
            "Fazer todas juntas",
            "Voltar a reclamar",
          ]),
          list("A fila da cantina é enorme. Qual pergunta ajuda mais?", [
            "O que faz a fila demorar?",
            "Quem é o culpado da fila?",
            "Por que o povo é apressado?",
          ]),
          list("Qual é um teste pequeno e barato?", [
            "Um dia com pedido antecipado",
            "Reformar a cantina inteira",
            "Abrir outra cantina",
          ]),
          list("A primeira solução não funcionou. O que fazer?", [
            "Aprender e ajustar",
            "Esconder o resultado",
            "Culpar a equipe",
          ]),
          cards("Quantas opções gerar antes de escolher?", [
            "Várias",
            "Só uma",
            "Nenhuma",
          ]),
          list("Mudar a pergunta serve para quê?", [
            "Ver o problema de outro lado",
            "Fugir do problema por um tempo",
            "Culpar outra pessoa",
          ]),
          list("Qual critério ajuda a escolher?", [
            "Resolve, cabe no tempo e no bolso",
            "É a ideia do mais popular",
            "É a que parece mais difícil",
          ]),
          list("Quem deve ajudar a entender o problema?", [
            "Quem vive o problema",
            "Quem está longe dele",
            "Quem fala mais alto",
          ]),
          list(
            "Goteira na sala: balde ou conserto do telhado. O que é o balde?",
            ["Alívio, não solução", "Solução definitiva", "Causa da goteira"],
          ),
        ],
      },
    ],
  },
  {
    title: "Unidade 2 · Inovação",
    description: "Aulas 4 e 5",
    goal: "Saber o que é inovar, quais são os tipos e como praticar.",
    lessons: [
      {
        title: "O que é inovar",
        summary: [
          "Inovar é colocar em uso algo novo ou bem melhor, que gera valor.",
          "Invenção é criar. Inovação é chegar a quem usa.",
          "Pode ser um produto ou um jeito de fazer.",
        ],
        questions: [
          list("O que é inovar?", [
            "Pôr em uso algo novo que gera valor",
            "Ter uma ideia e guardar na gaveta",
            "Comprar o aparelho mais caro",
          ]),
          list("Qual é a diferença entre inventar e inovar?", [
            "Inovar é chegar a quem usa",
            "Inovar é mais antigo",
            "Inventar é copiar melhor",
          ]),
          cards("Um protótipo genial nunca saiu da garagem. O que é?", [
            "Invenção",
            "Inovação",
            "Concorrência",
          ]),
          list("O Pix mudou o jeito de pagar. O que é?", [
            "Inovação em uso",
            "Invenção sem uso",
            "Apenas propaganda",
          ]),
          list("Inovação precisa ter alta tecnologia?", [
            "Não, pode ser um processo simples",
            "Sim, sempre um aplicativo",
            "Sim, sempre um robô",
          ]),
          list(
            "A padaria passou a aceitar encomenda por mensagem. O que inovou?",
            ["O jeito de atender", "A receita do pão", "O endereço"],
          ),
          list("O que é gerar valor?", [
            "Melhorar algo para alguém",
            "Aumentar o preço de tudo",
            "Fazer propaganda",
          ]),
          cards("Criatividade e inovação: qual vem antes?", [
            "Criatividade",
            "Inovação",
            "Nenhuma",
          ]),
          list(
            "Algo novo para a sua escola, já usado em outra, é inovação ali?",
            [
              "Sim, é novo naquele lugar",
              "Não, só vale se for inédito",
              "Não, escola não inova",
            ],
          ),
          list("Qual destes não é inovação?", [
            "Pintar a loja da mesma cor",
            "Entregar em metade do tempo",
            "Vender por assinatura",
          ]),
        ],
      },
      {
        title: "Tipos de inovação",
        summary: [
          "Produto: bem ou serviço novo. Processo: jeito novo de fazer, vender ou organizar.",
          "Incremental: melhora aos poucos. Radical: muda tudo.",
          "Disruptiva: começa simples e barata e toma o lugar dos grandes.",
        ],
        questions: [
          cards("Um novo sabor de picolé de cajá é inovação de quê?", [
            "Produto",
            "Processo",
            "Público",
          ]),
          cards(
            "Trocar a ficha de papel por tablet no posto é inovação de quê?",
            ["Processo", "Produto", "Concorrência"],
          ),
          list("O que é inovação incremental?", [
            "Melhoria aos poucos",
            "Mudança total de uma vez",
            "Cópia do rival",
          ]),
          list("O que é inovação radical?", [
            "Muda muito o que existia",
            "Corrige um detalhe",
            "Troca a embalagem",
          ]),
          cards("Celular do ano com câmera um pouco melhor. Qual tipo?", [
            "Incremental",
            "Radical",
            "Social",
          ]),
          cards("Da vela para a lâmpada elétrica. Qual tipo?", [
            "Radical",
            "Incremental",
            "De embalagem",
          ]),
          list("O que é inovação disruptiva?", [
            "Começa simples e supera os grandes",
            "É cara e feita só para os ricos",
            "É proibida até ter uma lei própria",
          ]),
          list("Filme por assinatura no lugar da locadora. O que ocorreu?", [
            "O modelo antigo perdeu espaço",
            "A locadora ficou mais forte",
            "Nada mudou no mercado",
          ]),
          list("Vender o mesmo produto por assinatura muda o quê?", [
            "O modelo de negócio",
            "A receita do produto",
            "O nome da rua",
          ]),
          list(
            "Segundo o Manual de Oslo, inovação pode ser de produto ou de quê?",
            ["Processo de negócio", "Parentesco", "Propaganda política"],
          ),
        ],
      },
      {
        title: "A importância da inovação",
        summary: [
          "Inovar ajuda a crescer, reduzir custos, atender melhor e cuidar do ambiente.",
          "Quem não acompanha perde clientes.",
          "Inovar tem risco: por isso se testa.",
        ],
        questions: [
          list("Por que as empresas inovam?", [
            "Para atender melhor e continuar vivas",
            "Para gastar todo o dinheiro que têm",
            "Para confundir os clientes antigos",
          ]),
          list("O que ocorre com quem não acompanha?", [
            "Perde clientes",
            "Ganha mais mercado",
            "Fica igual para sempre",
          ]),
          list("Trocar copo descartável por retornável melhora o quê?", [
            "O impacto no ambiente",
            "A velocidade da internet",
            "O horário da loja",
          ]),
          list("Inovar tem risco?", [
            "Sim, por isso se testa antes",
            "Não, sempre dá certo",
            "Não, se a ideia for sua",
          ]),
          list("Como reduzir o risco?", [
            "Testar pequeno com poucos clientes",
            "Investir tudo no primeiro dia",
            "Não contar a ninguém",
          ]),
          list("Rota de entrega melhor gasta menos gasolina. Qual é o ganho?", [
            "Redução de custo",
            "Novo produto",
            "Mais concorrentes",
          ]),
          list("A inovação pode melhorar o serviço público?", [
            "Sim, como agendar pela internet",
            "Não, só serve a empresas",
            "Não, é contra a regra",
          ]),
          list("Um cliente deu uma sugestão. Como tratar?", [
            "Como fonte de inovação",
            "Como reclamação sem valor",
            "Como segredo",
          ]),
          list("Inovar só para parecer moderno. Qual é o problema?", [
            "Não resolve nada de ninguém",
            "Fica barato demais",
            "Atrai clientes demais",
          ]),
          list("Quem pode inovar em uma empresa?", [
            "Todos os setores",
            "Só o dono",
            "Só o setor de tecnologia",
          ]),
        ],
      },
      {
        title: "Exercitar a inovação",
        summary: [
          "Pegue algo comum e pergunte: o que irrita? o que daria para tirar, juntar ou trocar?",
          "Faça um rascunho e mostre a alguém.",
          "Registre o que aprendeu.",
        ],
        questions: [
          list("Por onde começar a melhorar um objeto?", [
            "Pelo que irrita quem usa",
            "Pela cor mais bonita",
            "Pelo nome da marca",
          ]),
          list("Guarda-chuva que vira com o vento. O que é isso?", [
            "Uma oportunidade",
            "Um elogio",
            "Uma lei da física sem saída",
          ]),
          list("O grupo tem 15 minutos e uma cadeira. Qual pergunta ajuda?", [
            "Quem usa e em que situação?",
            "Quem comprou a cadeira?",
            "Quantas cadeiras há na escola?",
          ]),
          list("O que mostrar a um colega para testar a ideia?", [
            "Um rascunho simples",
            "Só o título da ideia",
            "O produto pronto",
          ]),
          list("O colega não entendeu a ideia. O que concluir?", [
            "Preciso explicar melhor",
            "Ele não serve para testar",
            "A ideia é avançada demais",
          ]),
          list("Mochila + carregador solar. Qual técnica foi usada?", [
            "Juntar duas coisas",
            "Tirar uma parte",
            "Aumentar o preço",
          ]),
          list("Loja sem caixa, com pagamento no celular. O que foi feito?", [
            "Tiraram uma etapa",
            "Juntaram duas filas",
            "Aumentaram a fila",
          ]),
          list("No fim da dinâmica, o que registrar?", [
            "O que aprendemos com o teste",
            "Quem falou menos",
            "Quantas folhas usamos",
          ]),
          list(
            "Dois grupos tiveram ideias diferentes para o mesmo problema. Isso é bom?",
            [
              "Sim, há mais opções",
              "Não, um deles errou",
              "Não, precisa empatar",
            ],
          ),
          list("Qual é um sinal de boa inovação?", [
            "Alguém quer usar de novo",
            "O autor gostou muito",
            "O nome é em inglês",
          ]),
        ],
      },
    ],
  },
  {
    title: "Unidade 3 · Ecossistemas de inovação",
    description: "Aula 6",
    goal: "Conhecer quem forma um ecossistema e o que existe no Ceará e no Brasil.",
    lessons: [
      {
        title: "O que é um ecossistema de inovação",
        summary: [
          "É a rede de pessoas e instituições que se ajudam a inovar.",
          "Participam: startups, universidades, governo, empresas, investidores e comunidade.",
          "Como na natureza, um depende do outro.",
        ],
        questions: [
          list("O que é um ecossistema de inovação?", [
            "Rede que se ajuda a inovar",
            "Parque com plantas e animais",
            "Loja de tecnologia",
          ]),
          list("Quem faz parte dele?", [
            "Universidades, governo e empresas",
            "Só programadores e engenheiros",
            "Só bancos e grandes lojas",
          ]),
          list("Qual é o papel da universidade?", [
            "Pesquisa e formação de pessoas",
            "Cobrar impostos das startups",
            "Vender os produtos no bairro",
          ]),
          list("Qual é o papel do governo?", [
            "Apoiar com editais e leis",
            "Ser dono das startups",
            "Escolher as ideias certas",
          ]),
          list("Qual é o papel do investidor?", [
            "Colocar dinheiro e experiência",
            "Dar aulas de matemática",
            "Fiscalizar a escola",
          ]),
          list('Por que usar a palavra "ecossistema"?', [
            "As partes dependem umas das outras",
            "As empresas vendem plantas",
            "Os prédios ficam na mata",
          ]),
          list("O que é um hub de inovação?", [
            "Espaço que conecta pessoas e projetos",
            "Cabo que liga computadores à rede",
            "Aplicativo de transporte",
          ]),
          list(
            "Startup precisa de um técnico em redes. Quem pode formar essa pessoa?",
            [
              "A escola profissional",
              "O investidor-anjo",
              "O cartório da cidade",
            ],
          ),
          list("O que uma startup ganha ao participar?", [
            "Contatos, mentoria e apoio",
            "Lucro garantido no fim do ano",
            "O fim de toda a concorrência",
          ]),
          list("O que ela devolve ao ecossistema?", [
            "Empregos, soluções e exemplo",
            "Só o aluguel do espaço usado",
            "Nada, ela só recebe",
          ]),
        ],
      },
      {
        title: "Ecossistemas no Ceará",
        summary: [
          "Corredores Digitais: hub de inovação do Governo do Ceará, da Secitece. Apoia ideias e startups.",
          "Partec: Parque Tecnológico da UFC, no Pici, com incubadora.",
          "Há ambientes de inovação também no interior, como em Crateús e Sobral.",
        ],
        questions: [
          list("O que é o Corredores Digitais?", [
            "Hub de inovação do Governo do Ceará",
            "Corredor de ônibus de Fortaleza",
            "Curso de digitação on-line",
          ]),
          list("Qual secretaria cuida do Corredores Digitais?", [
            "Secitece, da Ciência e Tecnologia",
            "Secult, da Cultura e das Artes",
            "Setur, do Turismo e Eventos",
          ]),
          list("O que ele oferece?", [
            "Apoio a ideias e startups",
            "Conserto de celulares",
            "Internet grátis em casa",
          ]),
          list("O que é o Partec?", [
            "Parque Tecnológico da UFC",
            "Partido político do Ceará",
            "Loja de peças",
          ]),
          list("Onde fica a sede do Partec da UFC?", [
            "Campus do Pici, em Fortaleza",
            "Centro de Juazeiro do Norte",
            "Praia de Jericoacoara",
          ]),
          list("O que faz uma incubadora?", [
            "Ajuda negócios no começo",
            "Compra empresas grandes",
            "Vende máquinas usadas",
          ]),
          list("A inovação no Ceará existe só na capital?", [
            "Não, há ambientes no interior",
            "Sim, fica toda em Fortaleza",
            "Sim, só perto das praias",
          ]),
          list("Um aluno do interior tem uma ideia. O que pesquisar?", [
            "Ambiente de inovação perto dele",
            "Passagem para outro país",
            "Um sócio famoso",
          ]),
          list("Onde ver se há inscrições abertas em um programa?", [
            "No site oficial do programa",
            "Em corrente de mensagem",
            "Em anúncio que pede Pix",
          ]),
          list("O que é um edital?", [
            "Regras para participar da seleção",
            "Lista com as notas da prova final",
            "Conta mensal paga pela empresa",
          ]),
        ],
      },
      {
        title: "Ecossistemas no Brasil",
        summary: [
          "Porto Digital, no Recife (PE): criado em 2000, no centro histórico.",
          "San Pedro Valley, em Belo Horizonte (MG). Florianópolis (SC) também se destaca.",
          "No mundo, o mais conhecido é o Vale do Silício, nos Estados Unidos.",
        ],
        questions: [
          cards("Em que cidade fica o Porto Digital?", [
            "Recife",
            "Fortaleza",
            "Manaus",
          ]),
          cards("Em que cidade fica o San Pedro Valley?", [
            "Belo Horizonte",
            "Recife",
            "Salvador",
          ]),
          cards("Onde fica o Vale do Silício?", [
            "Estados Unidos",
            "China",
            "Portugal",
          ]),
          list("O Porto Digital nasceu em qual lugar da cidade?", [
            "No centro histórico",
            "Em uma antiga fazenda",
            "Ao lado do aeroporto",
          ]),
          list(
            "O que a instalação de empresas no centro antigo ajudou a fazer?",
            [
              "Recuperar prédios e dar vida à área",
              "Fechar as escolas da região",
              "Afastar todos os turistas",
            ],
          ),
          list("O que costuma atrair startups para uma cidade?", [
            "Gente qualificada e apoio",
            "Trânsito e aluguel bem caro",
            "Falta de escolas e internet",
          ]),
          cards("Qual destes estados fica no Nordeste e tem parque famoso?", [
            "Pernambuco",
            "Santa Catarina",
            "Minas Gerais",
          ]),
          list("Uma cidade pequena pode ter um ecossistema?", [
            "Sim, com escola, empresas e apoio",
            "Não, isso só existe nas capitais",
            "Não, é preciso ter um milhão de pessoas",
          ]),
          list("Copiar o Vale do Silício em todo lugar funciona?", [
            "Não, cada lugar tem sua vocação",
            "Sim, basta usar os nomes em inglês",
            "Sim, funciona igual em um mês",
          ]),
          list("Qual vocação do Ceará pode gerar startups?", [
            "Turismo, energia do vento e do sol",
            "Neve e esportes de inverno",
            "Extração de diamantes na praia",
          ]),
        ],
      },
    ],
  },
  {
    title: "Unidade 4 · Empreendedorismo",
    description: "Aulas 7 e 8",
    goal: "Saber o que é empreender, quais são os tipos e por que começar.",
    lessons: [
      {
        title: "O que é empreendedorismo",
        summary: [
          "Empreender é perceber uma oportunidade e agir para criar valor.",
          "Pode ser abrir um negócio, mudar algo na empresa (intraempreendedor) ou na comunidade.",
          "Por oportunidade: viu uma chance. Por necessidade: precisava de renda.",
        ],
        questions: [
          list("O que é empreender?", [
            "Ver uma chance e agir",
            "Ter muito dinheiro guardado",
            "Trabalhar sem horário nenhum",
          ]),
          list("Só empreende quem abre empresa?", [
            "Não, dá para empreender no emprego",
            "Sim, sem CNPJ não é empreender",
            "Sim, e precisa de dez funcionários",
          ]),
          list("O que é um intraempreendedor?", [
            "Quem inova dentro da empresa",
            "Quem trabalha de casa",
            "Quem vende para outro país",
          ]),
          cards("Perdeu o emprego e começou a vender bolos. Qual tipo?", [
            "Por necessidade",
            "Por oportunidade",
            "Por herança",
          ]),
          cards(
            "Notou que o bairro não tinha pet shop e abriu um. Qual tipo?",
            ["Por oportunidade", "Por necessidade", "Por obrigação"],
          ),
          list("Quem começa por necessidade pode crescer?", [
            "Sim, com aprendizado e plano",
            "Não, está condenado a parar",
            "Não, só com um sócio rico",
          ]),
          list(
            "Aluno criou grupo de estudos que virou projeto da escola. É empreender?",
            [
              "Sim, criou valor para outros",
              "Não, porque ele não vendeu nada",
              "Não, porque ele ainda estuda",
            ],
          ),
          list("Ter a ideia já é empreender?", [
            "Não, falta agir",
            "Sim, a ideia basta",
            "Sim, se for boa",
          ]),
          list("O que é uma oportunidade de negócio?", [
            "Problema que pagariam para resolver",
            "Produto que só você quer",
            "Dia de promoção no mercado",
          ]),
          list("Qual é o primeiro ativo de quem empreende?", [
            "Conhecer bem o problema",
            "Ter um escritório bonito",
            "Ter um cartão de visitas",
          ]),
        ],
      },
      {
        title: "Características do empreendedor",
        summary: [
          "Iniciativa, persistência, planejamento, boa rede de contatos e risco calculado.",
          "São comportamentos, e dá para desenvolver.",
          "Persistir não é teimar: é ajustar o caminho.",
        ],
        questions: [
          list("O que é iniciativa?", [
            "Começar sem esperar que mandem",
            "Esperar a hora perfeita",
            "Fazer só o que pedem",
          ]),
          list("O que é risco calculado?", [
            "Pesar ganhos e perdas antes",
            "Apostar tudo na sorte",
            "Nunca arriscar nada",
          ]),
          list("Qual é a diferença entre persistir e teimar?", [
            "Persistir inclui ajustar o plano",
            "Teimar é bem mais inteligente",
            "Persistir é repetir igual",
          ]),
          list("O que é rede de contatos (networking)?", [
            "Pessoas que trocam apoio",
            "Rede de internet do bairro",
            "Lista de seguidores comprados",
          ]),
          list(
            "Vendeu pouco e foi perguntar o motivo aos clientes. Qual característica?",
            ["Busca de informação", "Falta de confiança", "Impaciência"],
          ),
          cards("Escreveu metas para 3 meses. Qual característica?", [
            "Planejamento",
            "Sorte",
            "Timidez",
          ]),
          list("Dá para aprender a ser empreendedor?", [
            "Sim, são comportamentos treináveis",
            "Não, a pessoa já nasce assim",
            "Não, depende da sorte e do signo",
          ]),
          list("Errou o preço e teve prejuízo. Qual atitude ajuda?", [
            "Refazer a conta e corrigir",
            "Esconder dos sócios",
            "Desistir de qualquer negócio",
          ]),
          cards("Prometeu entregar na sexta e entregou. O que construiu?", [
            "Confiança",
            "Dívida",
            "Concorrência",
          ]),
          list("O que é mindset empreendedor?", [
            "Jeito de pensar que busca soluções",
            "Aplicativo que organiza as tarefas",
            "Curso de inglês para negócios",
          ]),
        ],
      },
      {
        title: "Por que empreender",
        summary: [
          "Motivos: autonomia, renda, realizar uma ideia, ajudar pessoas, gerar empregos.",
          "Desafios: renda incerta, muitas tarefas e riscos.",
          "Empreender não é obrigação: emprego também é um bom caminho.",
        ],
        questions: [
          list("Qual é uma vantagem de empreender?", [
            "Autonomia para decidir",
            "Renda igual todo mês",
            "Ausência de problemas",
          ]),
          list("Qual é um desafio?", [
            "Renda incerta no começo",
            "Falta de tarefas no dia",
            "Excesso de folga na semana",
          ]),
          list('"Ser patrão é trabalhar menos." Isso é verdade?', [
            "Não, no início costuma ser mais",
            "Sim, o dono só manda",
            "Sim, desde o primeiro dia",
          ]),
          list("Abrir um negócio ajuda a comunidade como?", [
            "Gera renda e emprego perto",
            "Acaba com as escolas",
            "Aumenta o preço das casas",
          ]),
          list("Quem prefere emprego está errado?", [
            "Não, são caminhos diferentes",
            "Sim, só empreender vale",
            "Sim, vai se arrepender",
          ]),
          list("Qual motivo sozinho é frágil?", [
            "Ficar rico em um mês",
            "Resolver um problema real",
            "Usar o que sei fazer",
          ]),
          list("O que pensar antes de largar o emprego?", [
            "Reserva e teste da ideia",
            "Só a cor da loja",
            "Só o nome da empresa",
          ]),
          list("O curso técnico ajuda a empreender?", [
            "Sim, dá uma habilidade para oferecer",
            "Não, ele só serve para quem quer emprego",
            "Não, ele toma o tempo do negócio",
          ]),
          list("Emancipação pelo empreendedorismo quer dizer o quê?", [
            "Ter mais autonomia na vida",
            "Sair da escola mais cedo",
            "Não pagar impostos",
          ]),
          cards('Curso promete "R$ 10 mil por dia sem esforço". O que é?', [
            "Sinal de golpe",
            "Boa oportunidade",
            "Edital público",
          ]),
        ],
      },
      {
        title: "Startup, MEI e a lei",
        summary: [
          "Startup: negócio inovador que busca crescer rápido, com modelo repetível e escalável.",
          "MEI: trabalha por conta própria. Em 2027, o limite é R$ 110 mil por ano.",
          "O Marco Legal das Startups é a Lei Complementar 182, de 2021.",
        ],
        questions: [
          list("O que é uma startup?", [
            "Negócio inovador que busca escalar",
            "Qualquer loja que acabou de abrir",
            "Empresa grande e antiga",
          ]),
          list("O que é escalável?", [
            "Cresce muito sem o custo crescer igual",
            "Fica em um prédio de vários andares",
            "Precisa de um funcionário por cliente",
          ]),
          cards(
            "Um aplicativo atende 100 ou 100 mil com quase a mesma equipe. O que é?",
            ["Escalável", "Artesanal", "Sazonal"],
          ),
          list("Salão de beleza de bairro costuma ser startup?", [
            "Não, mas é um bom negócio",
            "Sim, por ser novo",
            "Sim, por ter clientes",
          ]),
          list("O que significa MEI?", [
            "Microempreendedor Individual",
            "Mercado Empresarial Interno",
            "Médio Empresário Industrial",
          ]),
          cards("Qual é o limite anual do MEI em 2027?", [
            "R$ 110 mil",
            "R$ 81 mil",
            "R$ 1 milhão",
          ]),
          list("Quem pode ser MEI, pela idade?", [
            "18 anos, ou 16 se emancipado",
            "14 anos, sem condição",
            "21 anos, sem exceção",
          ]),
          list("Qual lei criou o Marco Legal das Startups?", [
            "Lei Complementar 182/2021",
            "Lei Complementar 123/2006",
            "Lei Geral de Proteção 13.709/2018",
          ]),
          list("O que é um unicórnio?", [
            "Startup que vale 1 bilhão de dólares",
            "Startup que nunca teve cliente",
            "Startup de brinquedos",
          ]),
          list("O que é investidor-anjo?", [
            "Pessoa que apoia negócios no início",
            "Parente que nunca cobra",
            "Funcionário do banco público",
          ]),
        ],
      },
    ],
  },
  {
    title: "Unidade 5 · Crise e impacto social",
    description: "Aulas 9 e 10",
    goal: "Ver como empreender em tempos difíceis e para resolver problemas sociais.",
    lessons: [
      {
        title: "Empreender na crise",
        summary: [
          "Na crise, o consumo muda: as pessoas economizam e buscam soluções simples.",
          "Muitos começam por necessidade. Controle de gastos é essencial.",
          "Comece pequeno e receba antes de gastar, quando puder.",
        ],
        questions: [
          list("O que muda na crise?", [
            "O jeito de gastar das pessoas",
            "O número de dias da semana",
            "A lei da oferta some",
          ]),
          list("Qual negócio tende a crescer na crise?", [
            "Conserto de celular e roupa",
            "Venda de joias de luxo",
            "Viagens para o exterior",
          ]),
          list("Qual controle é ainda mais importante?", [
            "Entrada e saída de dinheiro",
            "Número de curtidas na página",
            "Cor do uniforme da equipe",
          ]),
          list("O que é fluxo de caixa?", [
            "Controle do que entra e sai",
            "Fila no caixa do mercado",
            "Velocidade da entrega",
          ]),
          cards("Entraram R$ 900 e saíram R$ 650. Quanto sobrou?", [
            "R$ 250",
            "R$ 350",
            "R$ 1.550",
          ]),
          cards("Entraram R$ 400 e saíram R$ 520. O que houve?", [
            "Faltaram R$ 120",
            "Sobraram R$ 120",
            "Sobraram R$ 920",
          ]),
          list("Como começar com pouco risco?", [
            "Por encomenda, com pouco estoque",
            "Com um estoque para um ano",
            "Com empréstimo alto",
          ]),
          list("Pegar empréstimo pede qual cuidado?", [
            "Saber os juros e se dá para pagar",
            "Assinar logo, antes que acabe",
            "Pedir sempre o maior valor possível",
          ]),
          list("O que não misturar?", [
            "Dinheiro da casa e do negócio",
            "Cliente novo e antigo",
            "Venda na loja e na internet",
          ]),
          list("A crise é sempre boa para quem empreende?", [
            "Não, traz riscos e exige cuidado",
            "Sim, todos os negócios lucram mais",
            "Sim, porque os juros somem na crise",
          ]),
        ],
      },
      {
        title: "Inovar na crise",
        summary: [
          "Limites forçam escolhas: menos recursos, mais criatividade.",
          "Na pandemia, muitos restaurantes passaram a entregar e lojas venderam por mensagem.",
          "Pivotar: mudar o rumo sem perder o que já aprendeu.",
        ],
        questions: [
          list("Por que a crise pode gerar inovação?", [
            "A falta obriga a achar outro jeito",
            "Sobra dinheiro para gastar",
            "Ninguém tem problemas",
          ]),
          list("O que muitos restaurantes fizeram na pandemia?", [
            "Passaram a entregar em casa",
            "Dobraram as mesas do salão",
            "Pararam de cozinhar",
          ]),
          list("O que é pivotar?", [
            "Mudar o rumo com o que aprendeu",
            "Desistir e fechar as portas",
            "Girar o logotipo da marca",
          ]),
          cards(
            "Loja de fardas passou a costurar máscaras em 2020. O que fez?",
            ["Pivotou", "Faliu", "Copiou a lei"],
          ),
          list("Ao pivotar, o que se aproveita?", [
            "O que já se sabe e se tem",
            "Só o nome da rua",
            "Nada do que existia",
          ]),
          list("Parceria entre duas lojas na crise serve para quê?", [
            "Dividir custos e clientes",
            "Aumentar os preços juntas",
            "Fechar as duas",
          ]),
          list("Aluguel subiu. Qual saída é criativa?", [
            "Dividir o espaço com outro negócio",
            "Deixar de pagar sem falar com o dono",
            "Vender escondido, sem dar nota",
          ]),
          list("O que ouvir ainda mais na crise?", [
            "O cliente",
            "O boato",
            "O concorrente nervoso",
          ]),
          list("Aumentar muito o preço da água em uma enchente é o quê?", [
            "Abuso, e pode ser punido",
            "Inovação de sucesso",
            "Boa análise de mercado",
          ]),
          list("Depois da crise, o que manter?", [
            "O que funcionou bem",
            "Todo improviso",
            "Nada do que mudou",
          ]),
        ],
      },
      {
        title: "Empreendedorismo social",
        summary: [
          "Resolve um problema da sociedade e busca se manter.",
          "O sucesso se mede pelo impacto, não só pelo lucro.",
          "Negócio de impacto: vende algo e gera benefício social ou ambiental.",
        ],
        questions: [
          list("O que é empreendedorismo social?", [
            "Criar solução para problema social",
            "Vender produtos pelas redes sociais",
            "Organizar as festas da empresa",
          ]),
          list("Como se mede o sucesso?", [
            "Pelo impacto na vida das pessoas",
            "Só pelo lucro no fim do mês",
            "Pelo número de sócios",
          ]),
          list("Um negócio social pode ter receita?", [
            "Sim, para se manter",
            "Não, é proibido",
            "Não, só doação",
          ]),
          list("Qual destes é um problema social?", [
            "Falta de água limpa no bairro",
            "Falta de cor no logotipo",
            "Falta de um segundo carro",
          ]),
          list(
            "Empresa vende sabão feito de óleo usado e emprega mães do bairro. O que é?",
            ["Negócio de impacto", "Comércio ilegal", "Empresa pública"],
          ),
          list("Qual é uma característica do empreendedor social?", [
            "Envolver a comunidade na solução",
            "Decidir tudo sozinho e de longe",
            "Esconder os resultados",
          ]),
          list("Doar cestas uma vez no ano é o mesmo?", [
            "Não, falta uma solução que continue",
            "Sim, é igual em tudo ao negócio social",
            "Sim, e ainda dá mais lucro à empresa",
          ]),
          list("Qual indicador mostra impacto?", [
            "Famílias com água tratada",
            "Curtidas em uma foto",
            "Cores do folheto",
          ]),
          list("Projeto depende de uma só doação. Qual é o risco?", [
            "Parar se ela acabar",
            "Crescer demais",
            "Ter muito lucro",
          ]),
          list("Quem deve ajudar a desenhar a solução?", [
            "Quem vive o problema",
            "Só quem financia",
            "Só quem mora longe",
          ]),
        ],
      },
      {
        title: "Casos de empreendedorismo social",
        summary: [
          "Banco Palmas, em Fortaleza: 1998, no Conjunto Palmeiras. Primeiro banco comunitário do Brasil.",
          "Criou a moeda social palma, que circula no bairro e fortalece o comércio local.",
          "Banco Grameen, em Bangladesh: microcrédito. Muhammad Yunus ganhou o Nobel da Paz em 2006.",
        ],
        questions: [
          cards("Em que cidade nasceu o Banco Palmas?", [
            "Fortaleza",
            "Recife",
            "Teresina",
          ]),
          list("Em que bairro nasceu o Banco Palmas?", [
            "Conjunto Palmeiras",
            "Praia de Iracema",
            "Cidade dos Funcionários",
          ]),
          cards("Em que ano ele foi criado?", ["1998", "1970", "2015"]),
          list("Por que ele é um marco?", [
            "Primeiro banco comunitário do Brasil",
            "Maior banco privado do Nordeste",
            "Primeiro banco pela internet",
          ]),
          list("O que é a palma?", [
            "Moeda social do bairro",
            "Tipo de cartão de crédito",
            "Nome de uma feira",
          ]),
          list("Para que serve a moeda social?", [
            "Manter o dinheiro girando no bairro",
            "Comprar produtos de outro país",
            "Fugir de impostos",
          ]),
          list("O que é microcrédito?", [
            "Empréstimo pequeno para quem tem pouco",
            "Cartão de crédito com limite sem fim",
            "Multa pequena por atraso no aluguel",
          ]),
          cards("Quem fundou o Banco Grameen?", [
            "Muhammad Yunus",
            "Joaquim Melo",
            "Edgar Codd",
          ]),
          cards("Quem é o fundador mais conhecido do Banco Palmas?", [
            "Joaquim Melo",
            "Muhammad Yunus",
            "Austin Kleon",
          ]),
          list("O que os dois casos têm em comum?", [
            "Crédito para quem não tinha acesso",
            "Venda de roupas pela internet",
            "Lojas em shoppings",
          ]),
        ],
      },
    ],
  },
  {
    title: "Unidade 6 · De onde surgem as ideias",
    description: "Aulas 11 e 12",
    goal: "Juntar referências, formar uma boa equipe e destravar a criatividade.",
    lessons: [
      {
        title: "De onde surgem as ideias",
        summary: [
          "Fontes: problemas do dia a dia, reclamações, viagens, leituras, tendências e hobbies.",
          "Boa pergunta: o que me irrita toda semana?",
          "Ideia boa resolve algo para mais de uma pessoa.",
        ],
        questions: [
          list("Qual é uma boa fonte de ideias?", [
            "Reclamações que se repetem",
            "Silêncio total sobre o assunto",
            "Sorteio de palavras sem uso",
          ]),
          list('"Todo dia eu perco a chave." O que é isso?', [
            "Pista para uma ideia",
            "Assunto sem valor",
            "Falta de educação",
          ]),
          list("O que é uma tendência?", [
            "Mudança que vem crescendo",
            "Moda de um único dia",
            "Opinião de um amigo",
          ]),
          list("Seu hobby é pesca. Como ele pode gerar ideia?", [
            "Você conhece os problemas da área",
            "Ninguém mais gosta de pesca",
            "Hobby não vira negócio",
          ]),
          list("Uma ideia serve só para você. O que falta?", [
            "Mais gente com o mesmo problema",
            "Um nome em inglês para o produto",
            "Um logotipo feito por alguém",
          ]),
          list("Onde ouvir problemas reais?", [
            "Na feira, no ônibus, na fila",
            "Só dentro da sua cabeça",
            "Só em filmes e novelas",
          ]),
          list("Uma solução de outra cidade pode inspirar?", [
            "Sim, adaptada ao seu lugar",
            "Não, usar isso é sempre crime",
            "Não, nunca funciona em outro lugar",
          ]),
          list("Um produto ruim que você usa é o quê?", [
            "Chance de fazer melhor",
            "Prova de que não há saída",
            "Problema só do fabricante",
          ]),
          cards("Quantas ideias anotar antes de escolher?", [
            "Muitas",
            "Uma",
            "Nenhuma",
          ]),
          list("Avaliação de 2 estrelas em um app mostra o quê?", [
            "O que incomoda os usuários",
            "O preço do concorrente",
            "O nome do dono",
          ]),
        ],
      },
      {
        title: "Referências: roubar como um artista",
        summary: [
          "Austin Kleon escreveu o livro Roube como um artista. A ideia: ninguém cria do zero.",
          "Junte referências, estude, misture e dê o seu toque.",
          "Copiar igual e esconder a fonte é plágio.",
        ],
        questions: [
          cards("Quem escreveu Roube como um artista?", [
            "Austin Kleon",
            "Donald Norman",
            "Steve Jobs",
          ]),
          list("O que o título quer dizer?", [
            "Inspirar-se em várias fontes",
            "Pegar o trabalho dos outros",
            "Vender obras de arte",
          ]),
          list("Qual é a diferença entre inspiração e plágio?", [
            "Inspiração transforma a referência",
            "Plágio sempre cita a fonte usada",
            "Nenhuma, são a mesma coisa",
          ]),
          list("O que é uma pasta de referências?", [
            "Coleção do que inspira você",
            "Lista das dívidas do mês",
            "Arquivo com todas as senhas",
          ]),
          list("Estudar só uma referência leva a quê?", [
            "Ficar parecido demais com ela",
            "Ter mais originalidade",
            "Criar um estilo novo",
          ]),
          list("Estudar dez referências ajuda em quê?", [
            "Misturar e achar o seu jeito",
            "Perder o próprio gosto",
            "Copiar mais depressa",
          ]),
          list("Usou a foto de um artista no trabalho. O que fazer?", [
            "Citar o autor e ver a licença",
            "Apagar a assinatura dele",
            "Dizer que foi você",
          ]),
          list("Um músico de forró mistura rock. O que fez?", [
            "Combinou referências",
            "Plagiou uma banda de rock",
            "Errou o ritmo da música",
          ]),
          list("O que guardar junto com a referência?", [
            "O que gostei nela e por quê",
            "Só a data em que encontrei",
            "O preço que ela custaria",
          ]),
          list('"Nada é totalmente original." O que isso ensina?', [
            "Que criar é também combinar",
            "Que criar não vale a pena",
            "Que tudo é cópia ilegal",
          ]),
        ],
      },
      {
        title: "A importância de uma boa equipe",
        summary: [
          "Pessoas diferentes veem coisas diferentes. Habilidades se completam.",
          "Trio comum em startup: quem vende, quem constrói e quem desenha.",
          "Combinem papéis, prazos e como decidir.",
        ],
        questions: [
          list("Por que uma equipe variada é melhor?", [
            "Cada um vê algo diferente",
            "Todos pensam igual",
            "Ninguém precisa falar",
          ]),
          list("Três amigos programadores e nenhum vendedor. O que falta?", [
            "Quem fale com clientes",
            "Mais um programador",
            "Um logotipo",
          ]),
          list("Qual trio se completa?", [
            "Vendas, construção e design",
            "Três chefes experientes",
            "Três contadores e nada mais",
          ]),
          list("O que combinar no começo?", [
            "Papéis, prazos e decisões",
            "Só o lanche da reunião",
            "Só o nome do grupo",
          ]),
          list("Só um aluno faz tudo. O que resolver?", [
            "A divisão das tarefas",
            "A nota dele",
            "O tamanho da letra",
          ]),
          list("Dois discordam da ideia. Como decidir bem?", [
            "Ouvir, usar critérios e testar",
            "Deixar vencer quem gritar mais",
            "Adiar até todos esquecerem",
          ]),
          list("Escolher sócio só por ser amigo tem qual risco?", [
            "Faltar habilidade ou compromisso",
            "Ter conversa demais no trabalho",
            "Dar lucro cedo demais",
          ]),
          list("Uma colega tímida não fala na reunião. O que ajuda?", [
            "Dar a vez a cada um",
            "Ignorar, ela não quer",
            "Falar por ela",
          ]),
          list("O que constrói confiança?", [
            "Cumprir o combinado",
            "Prometer muito",
            "Esconder atrasos",
          ]),
          list("Erro na equipe. Qual fala ajuda?", [
            "Como evitamos da próxima vez?",
            "A culpa é sempre sua",
            "Eu avisei, não avisei?",
          ]),
        ],
      },
      {
        title: "Destravar a criatividade",
        summary: [
          "Bloqueios: medo do ridículo, perfeccionismo, cansaço e pressa em julgar.",
          "Destrave: crie sem julgar, mude de lugar, imponha um limite, comece ruim.",
          "Conheça o seu processo: hora, lugar e jeito.",
        ],
        questions: [
          list("Qual é um bloqueio comum?", [
            "Medo de parecer ridículo",
            "Excesso de curiosidade",
            "Vontade de testar",
          ]),
          list("O que é perfeccionismo que trava?", [
            "Só começar quando for perfeito",
            "Entregar no prazo combinado",
            "Revisar uma vez",
          ]),
          list("Página em branco. O que ajuda?", [
            "Escrever qualquer primeira versão",
            "Esperar a frase perfeita chegar",
            "Fechar o caderno e desistir",
          ]),
          list("Como um limite pode ajudar?", [
            "Dá foco: uma folha, dez minutos",
            "Impede qualquer ideia nova",
            "Faz a pessoa desistir",
          ]),
          list("Julgar cada ideia na hora faz o quê?", [
            "Trava as próximas",
            "Melhora todas",
            "Aumenta a quantidade",
          ]),
          list("O que é conhecer seu processo criativo?", [
            "Saber quando e como cria melhor",
            "Decorar um método famoso",
            "Copiar o do colega",
          ]),
          list("Você rende mais de manhã. O que fazer?", [
            "Criar de manhã",
            "Criar só de madrugada",
            "Criar quando der",
          ]),
          list("Organizar as referências por tema ajuda em quê?", [
            "Achar e combinar depois",
            "Deixar a mesa vazia",
            "Esconder dos colegas",
          ]),
          list('"Pense em 5 ideias ruins de propósito." Para que serve?', [
            "Soltar a mente e perder o medo",
            "Irritar o professor da turma",
            "Provar que não há boas ideias",
          ]),
          list("Cansaço forte pede o quê?", [
            "Descanso",
            "Mais café sem parar",
            "Mais cobrança",
          ]),
        ],
      },
    ],
  },
  {
    title: "Unidade 7 · Técnicas criativas",
    description: "Aulas 13 a 15",
    goal: "Usar brainstorming, mapa mental e outras técnicas para gerar ideias.",
    lessons: [
      {
        title: "O que é brainstorming",
        summary: [
          "Brainstorming (tempestade de ideias): gerar muitas ideias em grupo, sem julgar.",
          "Criado pelo publicitário Alex Osborn.",
          "Regras: quantidade, sem crítica, ideias ousadas e construir sobre a do outro.",
        ],
        questions: [
          list("O que é brainstorming?", [
            "Gerar muitas ideias sem julgar",
            "Votar na melhor ideia logo",
            "Estudar para uma prova",
          ]),
          cards("Quem criou a técnica?", [
            "Alex Osborn",
            "Austin Kleon",
            "Tony Buzan",
          ]),
          list("Qual é a regra mais importante na hora de gerar?", [
            "Não criticar",
            "Falar só uma vez",
            "Escolher depressa",
          ]),
          cards("No brainstorming, o que se busca primeiro?", [
            "Quantidade",
            "Perfeição",
            "Silêncio",
          ]),
          list('"Isso é besteira!" O que essa fala causa?', [
            "As pessoas param de falar",
            "Surgem ideias melhores",
            "O grupo fica mais unido",
          ]),
          list("O que é construir sobre a ideia do outro?", [
            'Somar algo: "e se além disso..."',
            "Trocar pelo que eu quero",
            "Dizer que era minha",
          ]),
          list("Ideia absurda pode ficar na lista?", [
            "Sim, pode levar a uma boa",
            "Não, ela suja o quadro do grupo",
            "Não, só entram as que dão lucro",
          ]),
          list("Quando se julgam as ideias?", [
            "Depois, em outra etapa",
            "Logo que são ditas",
            "Nunca",
          ]),
          cards("Qual é um bom tamanho de grupo?", [
            "De 4 a 8 pessoas",
            "1 pessoa",
            "50 pessoas",
          ]),
          list("O que é preciso antes de começar?", [
            "Uma pergunta clara",
            "A resposta pronta",
            "Um vencedor",
          ]),
        ],
      },
      {
        title: "Como fazer um brainstorming",
        summary: [
          "1. Pergunta clara. 2. Tempo marcado. 3. Todos anotam. 4. Colam e leem. 5. Agrupam. 6. Votam.",
          "Um facilitador cuida do tempo e das regras.",
          "Comece com alguns minutos em silêncio: os tímidos também participam.",
        ],
        questions: [
          list("Qual pergunta é boa?", [
            "Como reduzir o lixo no recreio?",
            "Lixo?",
            "Por que a turma é porca?",
          ]),
          list("O que faz o facilitador?", [
            "Cuida do tempo e das regras",
            "Escolhe a ideia sozinho",
            "Dá as melhores ideias",
          ]),
          list("Por que começar escrevendo em silêncio?", [
            "Todos participam, até os tímidos",
            "Porque falar gasta tempo",
            "Para ninguém ter ideia",
          ]),
          list("Qual material é prático?", [
            "Papéis adesivos, um por ideia",
            "Um caderno só do líder",
            "Um livro grosso",
          ]),
          list("O que fazer com ideias parecidas?", [
            "Agrupar por tema",
            "Apagar todas",
            "Contar como uma briga",
          ]),
          list("Como escolher de forma simples?", [
            "Cada um vota em 3 ideias",
            "O mais velho decide",
            "Par ou ímpar",
          ]),
          cards("Qual tempo é bom para gerar ideias?", [
            "10 a 15 minutos",
            "5 horas",
            "10 segundos",
          ]),
          list("O grupo parou com 4 ideias. O que o facilitador faz?", [
            "Lança uma pergunta nova",
            "Encerra a reunião mais cedo",
            "Critica as 4 ideias",
          ]),
          cards("Votos: A teve 5, B teve 8 e C teve 3. Qual segue?", [
            "B",
            "A",
            "C",
          ]),
          list("Depois da votação, qual é o próximo passo?", [
            "Definir quem faz o quê",
            "Jogar os papéis fora",
            "Começar outra pergunta",
          ]),
        ],
      },
      {
        title: "Mapa mental",
        summary: [
          "Mapa mental: tema no centro e ramos com ideias ligadas. Popularizado por Tony Buzan.",
          "Use palavras curtas, cores e desenhos.",
          "Serve para organizar ideias, estudar e planejar.",
        ],
        questions: [
          cards("O que fica no centro do mapa mental?", [
            "O tema principal",
            "A conclusão",
            "O nome do autor",
          ]),
          list("O que são os ramos?", [
            "Ideias ligadas ao tema",
            "Erros do trabalho",
            "Páginas do livro",
          ]),
          cards("Quem popularizou o mapa mental?", [
            "Tony Buzan",
            "Alex Osborn",
            "Muhammad Yunus",
          ]),
          list("Que texto usar nos ramos?", [
            "Palavras-chave",
            "Parágrafos inteiros",
            "Frases do livro todo",
          ]),
          list("Para que servem as cores?", [
            "Separar os assuntos",
            "Encher a folha inteira",
            "Esconder os erros",
          ]),
          cards(
            "Qual é o tema central?\n        Preço\n          │\nSabor ─ CANTINA ─ Fila\n          │\n       Horário",
            ["Cantina", "Fila", "Preço"],
          ),
          cards(
            "Quantos ramos há?\n        Preço\n          │\nSabor ─ CANTINA ─ Fila\n          │\n       Horário",
            ["4", "5", "3"],
          ),
          list('"Fila" tem dentro: poucos caixas, troco. O que são?', [
            "Sub-ramos",
            "Novos temas centrais",
            "Conclusões",
          ]),
          list("Qual é a diferença para o brainstorming?", [
            "O mapa organiza e liga as ideias",
            "O mapa proíbe ideias novas",
            "O mapa só serve a um grupo",
          ]),
          list("Dá para fazer mapa mental sozinho?", [
            "Sim",
            "Não",
            "Só com o professor",
          ]),
        ],
      },
      {
        title: "Card sorting e associação de ideias",
        summary: [
          "Card sorting: escrever itens em cartões e agrupar do jeito que faz sentido.",
          "Associação: juntar o tema a uma palavra qualquer e ver o que surge.",
          "Ajuda a organizar menus, produtos e assuntos.",
        ],
        questions: [
          list("O que é card sorting?", [
            "Agrupar cartões por sentido",
            "Jogar baralho em equipe",
            "Escrever cartas a clientes",
          ]),
          list("Para que serve em uma loja virtual?", [
            "Organizar as categorias",
            "Calcular o frete da compra",
            "Escolher o banco da loja",
          ]),
          list("No card sorting aberto, quem dá nome aos grupos?", [
            "Quem está agrupando",
            "O dono da loja virtual",
            "O programa de computador",
          ]),
          list('Todos puseram "boné" em acessórios. O que concluir?', [
            "Esse é o lugar esperado",
            "O cartão está errado",
            "Boné não vende",
          ]),
          list('Cada pessoa pôs "mochila" em um grupo. O que concluir?', [
            "O item gera dúvida",
            "Todos estão errados",
            "É o mais vendido",
          ]),
          list("O que é associação de ideias?", [
            "Ligar o tema a outra palavra",
            "Entrar em uma associação",
            "Copiar uma ideia pronta",
          ]),
          list("Tema: lancheira. Palavra: semáforo. Qual ideia vem daí?", [
            "Lancheira com cores por alimento",
            "Semáforo que vende lanche na rua",
            "Proibir lancheira na rua",
          ]),
          list("Por que a palavra pode ser qualquer uma?", [
            "Força ligações inesperadas",
            "Porque o tema não importa",
            "Para gastar tempo",
          ]),
          list("Depois da associação, o que fazer?", [
            "Filtrar o que é útil",
            "Usar todas",
            "Descartar todas",
          ]),
          list("Quem deve fazer o card sorting do seu site?", [
            "Pessoas parecidas com os clientes",
            "Só quem criou e programou o site",
            "Só a família do dono da loja",
          ]),
        ],
      },
      {
        title: "SCAMPER e escolher a técnica",
        summary: [
          "SCAMPER: Substituir, Combinar, Adaptar, Modificar, Pôr em outro uso, Eliminar, Reorganizar.",
          "Serve para melhorar algo que já existe.",
          "Muitas ideias soltas: brainstorming. Organizar: mapa mental. Melhorar: SCAMPER.",
        ],
        questions: [
          list("Para que serve o SCAMPER?", [
            "Melhorar algo que já existe",
            "Medir o lucro do último mês",
            "Escolher os sócios da empresa",
          ]),
          list("O que o S pede?", [
            "Substituir algo",
            "Somar tudo",
            "Silenciar o grupo",
          ]),
          cards("O que o E pede?", [
            "Eliminar algo",
            "Enfeitar tudo",
            "Esperar mais",
          ]),
          cards("Trocar canudo de plástico por papel. Qual letra?", [
            "S, de substituir",
            "C, de combinar",
            "E, de eliminar",
          ]),
          list("Relógio que mede batimentos. Qual letra?", [
            "C, de combinar",
            "E, de eliminar",
            "R, de reorganizar",
          ]),
          list("Pneu velho que vira vaso. Qual letra?", [
            "P, de pôr em outro uso",
            "S, de substituir o material",
            "A, de adaptar o tamanho",
          ]),
          list("Hotel sem recepção, com chave no celular. Qual letra?", [
            "E, de eliminar",
            "M, de modificar",
            "P, de pôr em outro uso",
          ]),
          cards("Precisa de muitas ideias em pouco tempo. Qual técnica?", [
            "Brainstorming",
            "Card sorting",
            "SWOT",
          ]),
          list("Tem 40 ideias soltas para organizar. Qual técnica?", [
            "Mapa mental",
            "Novo brainstorming",
            "Sorteio",
          ]),
          cards("Quer melhorar a mochila escolar. Qual técnica encaixa bem?", [
            "SCAMPER",
            "PESTEL",
            "Fluxo de caixa",
          ]),
        ],
      },
    ],
  },
  {
    title: "Unidade 8 · Necessidade, desejo e demanda",
    description: "Aula 16",
    goal: "Diferenciar o que a pessoa precisa, quer e pode comprar.",
    lessons: [
      {
        title: "Necessidade",
        summary: [
          "Necessidade é uma falta básica: comer, beber, dormir, ter segurança, conviver.",
          "O marketing não cria necessidade: ela já existe.",
          "Pirâmide de Maslow: da base ao topo, fisiológica, segurança, social, estima e realização.",
        ],
        questions: [
          list("O que é necessidade?", [
            "Falta de algo básico",
            "Vontade de uma marca",
            "Produto em promoção",
          ]),
          list("Qual destes é uma necessidade?", [
            "Beber água",
            "Beber o refrigerante da moda",
            "Ter um copo com glitter",
          ]),
          list("A propaganda cria a fome?", [
            "Não, ela já existe",
            "Sim, com boas fotos",
            "Sim, com música",
          ]),
          list("O que fica na base da pirâmide de Maslow?", [
            "Comer, beber e dormir",
            "Reconhecimento",
            "Realização pessoal",
          ]),
          cards("Ter amigos e pertencer a um grupo. Qual nível?", [
            "Social",
            "Fisiológica",
            "Segurança",
          ]),
          cards("Morar em um lugar protegido. Qual nível?", [
            "Segurança",
            "Estima",
            "Realização",
          ]),
          cards("Ser reconhecido no trabalho. Qual nível?", [
            "Estima",
            "Segurança",
            "Fisiológica",
          ]),
          cards("Desenvolver o próprio talento. Qual nível?", [
            "Realização",
            "Fisiológica",
            "Social",
          ]),
          list("Aplicativo de transporte atende a qual necessidade?", [
            "Ir de um lugar a outro",
            "Ter um carro próprio",
            "Usar o celular",
          ]),
          list("Por que começar pela necessidade?", [
            "É o que move a compra",
            "É o mais fácil de vender",
            "É obrigatório por lei",
          ]),
        ],
      },
      {
        title: "Desejo",
        summary: [
          "Desejo é a forma que a necessidade toma, conforme cultura e gosto.",
          "Fome é necessidade. Baião de dois é desejo.",
          "O marketing influencia desejos.",
        ],
        questions: [
          list("O que é desejo?", [
            "A forma escolhida para a necessidade",
            "A falta de algo básico para viver",
            "O dinheiro que a pessoa tem",
          ]),
          cards("Fome é necessidade. Tapioca com queijo é o quê?", [
            "Desejo",
            "Demanda",
            "Oferta",
          ]),
          cards(
            "Precisa se vestir e quer a camisa do time. O que é a camisa?",
            ["Desejo", "Necessidade", "Custo"],
          ),
          list("O que influencia o desejo?", [
            "Cultura, amigos e propaganda",
            "Só o clima da cidade",
            "Só a idade da pessoa",
          ]),
          list("A mesma necessidade gera desejos diferentes?", [
            "Sim, conforme a pessoa e o lugar",
            "Não, todos querem o mesmo",
            "Não, só um por país",
          ]),
          cards("Sede: um quer água de coco, outro quer suco. O que muda?", [
            "O desejo",
            "A necessidade",
            "O preço",
          ]),
          list("O marketing pode influenciar o quê?", [
            "Desejos",
            "A necessidade de dormir",
            "A sede",
          ]),
          cards("Criar desejo por algo prejudicial a crianças é o quê?", [
            "Falta de ética",
            "Boa estratégia",
            "Inovação social",
          ]),
          list("Qual frase mostra desejo?", [
            "Quero o celular azul novo",
            "Preciso me comunicar",
            "Tenho R$ 500",
          ]),
          list("Quem conhece o desejo do cliente ganha o quê?", [
            "Oferta mais atraente",
            "Direito de cobrar o dobro",
            "Menos trabalho para sempre",
          ]),
        ],
      },
      {
        title: "Demanda",
        summary: [
          "Demanda é desejo com poder e vontade de comprar.",
          "Muitos querem, poucos podem: há desejo, mas pouca demanda.",
          "Demanda pode ser sazonal: sobe em certas épocas.",
        ],
        questions: [
          list("O que é demanda?", [
            "Desejo com condição de comprar",
            "Desejo de quem não pode comprar",
            "Pedido feito a um juiz",
          ]),
          list("Todos querem o carro de luxo e poucos podem. O que há?", [
            "Muito desejo e pouca demanda",
            "Muita demanda e pouco desejo",
            "Nenhuma necessidade",
          ]),
          list("O que é demanda sazonal?", [
            "Sobe em certas épocas do ano",
            "Igual o ano todo",
            "Só de clientes antigos",
          ]),
          cards("Fantasia junina vende mais em qual mês?", [
            "Junho",
            "Dezembro",
            "Março",
          ]),
          cards(
            "De 200 alunos, 50 querem e podem pagar o lanche. Qual é a demanda?",
            ["50", "200", "150"],
          ),
          cards("A demanda é maior que o estoque. O que ocorre?", [
            "Falta produto",
            "Sobra produto",
            "O preço some",
          ]),
          cards("A demanda caiu e o estoque está cheio. O que ocorre?", [
            "Sobra produto",
            "Falta produto",
            "Forma-se fila",
          ]),
          list("Como estimar a demanda antes de produzir?", [
            "Perguntar e fazer pré-venda",
            "Adivinhar pelo clima do dia",
            "Produzir o máximo e esperar",
          ]),
          cards(
            '"Você compraria?" e "Quer reservar agora por R$ 5?" Qual mostra mais?',
            ["A reserva", "A pergunta", "Nenhuma das duas"],
          ),
          list("Qual é a ordem?", [
            "Necessidade, desejo, demanda",
            "Demanda, desejo, necessidade",
            "Desejo, demanda, necessidade",
          ]),
        ],
      },
    ],
  },
  {
    title: "Unidade 9 · Dores do cliente",
    description: "Aulas 17 e 18",
    goal: "Descobrir o que incomoda o cliente e ouvir sem induzir a resposta.",
    lessons: [
      {
        title: "O que é dor do cliente",
        summary: [
          "Dor é um problema que incomoda de verdade e que a pessoa quer resolver.",
          "Quanto mais forte e frequente, maior a chance de pagar pela solução.",
          "Vitamina é bom ter. Analgésico é preciso ter.",
        ],
        questions: [
          list("O que é dor do cliente?", [
            "Problema que incomoda de verdade",
            "Dor de cabeça do vendedor",
            "Reclamação sem motivo",
          ]),
          list("Qual dor tem mais chance de virar negócio?", [
            "Forte e que ocorre todo dia",
            "Fraca e que ocorre a cada 10 anos",
            "Que ninguém sente",
          ]),
          list('O que é produto "analgésico"?', [
            "Resolve um problema urgente",
            "Remédio vendido em farmácia",
            "Enfeite que é bom ter",
          ]),
          list('O que é produto "vitamina"?', [
            "É bom ter, mas dá para viver sem",
            "Resolve uma urgência na mesma hora",
            "É vendido só em farmácia",
          ]),
          cards("Perder o ônibus toda manhã é o quê?", [
            "Uma dor",
            "Um desejo",
            "Uma tendência",
          ]),
          cards("A pessoa já paga por uma solução ruim. O que isso mostra?", [
            "A dor é real",
            "A dor não existe",
            "O mercado acabou",
          ]),
          list(
            "Ninguém tentou resolver o problema, nem de graça. O que suspeitar?",
            [
              "Talvez não doa tanto",
              "É uma dor enorme",
              "Todos são preguiçosos",
            ],
          ),
          cards(
            "O dono ama a ideia, mas ninguém tem o problema. O que falta?",
            ["A dor", "O logotipo", "O escritório"],
          ),
          list("Qual frase mostra uma dor?", [
            "Perco 2 horas na fila do posto",
            "Gosto muito de roupa azul",
            "Meu primo mora perto do posto",
          ]),
          list("Apaixone-se por quê?", [
            "Pelo problema",
            "Pela primeira ideia",
            "Pelo nome da empresa",
          ]),
        ],
      },
      {
        title: "Tipos de dor",
        summary: [
          "Financeira: gasto demais. Produtividade: perco tempo. Processo: é complicado.",
          "Suporte: não consigo ajuda.",
          "Uma pessoa pode ter mais de uma dor.",
        ],
        questions: [
          cards("Pago caro no conserto todo mês. Qual dor?", [
            "Financeira",
            "De suporte",
            "De processo",
          ]),
          cards("Levo 3 horas para montar a escala da equipe. Qual dor?", [
            "De produtividade",
            "Financeira",
            "De suporte",
          ]),
          cards(
            "Preciso passar por 7 pessoas para aprovar um pedido. Qual dor?",
            ["De processo", "De suporte", "Financeira"],
          ),
          cards("Liguei 5 vezes e ninguém atendeu. Qual dor?", [
            "De suporte",
            "Financeira",
            "De processo",
          ]),
          cards("Planilha que ajuda a economizar resolve qual dor?", [
            "Financeira",
            "De suporte",
            "De aparência",
          ]),
          cards("Chat que responde na hora resolve qual dor?", [
            "De suporte",
            "Financeira",
            "De transporte",
          ]),
          cards("Aplicativo que faz a lista de compras sozinho resolve qual?", [
            "De produtividade",
            "De suporte",
            "De segurança",
          ]),
          cards("Formulário de 60 campos para marcar consulta causa qual?", [
            "De processo",
            "Financeira",
            "De suporte",
          ]),
          cards("A entrega atrasa, sai cara e ninguém responde. O que há?", [
            "Mais de uma dor",
            "Só uma dor",
            "Nenhuma dor",
          ]),
          list("Por que classificar as dores?", [
            "Para escolher a solução certa",
            "Para mostrar que o cliente erra",
            "Para aumentar o preço de tudo",
          ]),
        ],
      },
      {
        title: "Como identificar dores",
        summary: [
          "Observe, entreviste e leia reclamações.",
          'Pergunte sobre o passado: "como foi a última vez?". Não venda a ideia na entrevista.',
          "Ouça mais do que fala.",
        ],
        questions: [
          list("Qual pergunta revela mais?", [
            "Como foi a última vez que isso ocorreu?",
            "Você usaria um aplicativo incrível?",
            "Minha ideia é boa, não é?",
          ]),
          list("Por que perguntar do passado?", [
            "Mostra o que a pessoa fez mesmo",
            "Porque o futuro é proibido",
            "Para a conversa durar mais",
          ]),
          list("O que evitar na entrevista?", [
            "Tentar vender a ideia",
            "Anotar as respostas",
            "Fazer silêncio",
          ]),
          cards("Quem deve falar mais?", [
            "O entrevistado",
            "O entrevistador",
            "Ninguém",
          ]),
          cards('"Por quê?" repetido algumas vezes ajuda em quê?', [
            "Chegar à causa",
            "Irritar a pessoa",
            "Acabar logo",
          ]),
          list("Só entrevistou os amigos. Qual é o risco?", [
            "Dizem o que você quer ouvir",
            "Falam mal de tudo o que veem",
            "Cobram dinheiro pela resposta",
          ]),
          list("Onde ler reclamações reais?", [
            "Avaliações de aplicativos e lojas",
            "No contrato social da empresa",
            "No dicionário de português",
          ]),
          list("O que é observar em campo?", [
            "Ver a pessoa no lugar real",
            "Olhar o campo de futebol",
            "Ler sobre o assunto em casa",
          ]),
          cards("7 de 10 entrevistados citaram a fila. Quanto é isso?", [
            "70%",
            "7%",
            "30%",
          ]),
          list("Pode publicar o nome do entrevistado?", [
            "Só com autorização",
            "Sim, ele falou",
            "Sim, em rede social",
          ]),
        ],
      },
      {
        title: "Praticar: da reclamação à dor",
        summary: [
          "Escreva a dor assim: [quem] tem dificuldade em [o quê] porque [causa].",
          "Não ponha a solução dentro do problema.",
          "Em grupo, comparem o que cada um ouviu.",
        ],
        questions: [
          list("Qual frase está bem escrita?", [
            "Pais perdem tempo na matrícula por falta de aviso",
            "Pais precisam de um aplicativo de matrícula",
            "A matrícula da escola é horrível demais",
          ]),
          cards('"As pessoas precisam do meu app." O que está errado?', [
            "Já põe a solução",
            "Está curta",
            "Falta um elogio",
          ]),
          cards("Na frase da dor, quem vem primeiro?", [
            "Quem sente",
            "O preço",
            "A solução",
          ]),
          cards(
            "Qual é a causa?\nIdosos erram o remédio\nporque a letra da caixa\né pequena.",
            ["A letra pequena", "A idade", "O remédio"],
          ),
          cards(
            "Quem sente a dor?\nFeirantes jogam fruta fora\nporque não sabem quanto\nvão vender.",
            ["Os feirantes", "As frutas", "Os clientes"],
          ),
          list('"Ninguém gosta de esperar." O que falta?', [
            "Dizer quem e em que situação",
            "Um ponto de exclamação",
            "O nome da loja",
          ]),
          list("O grupo ouviu 12 pessoas. O que procurar?", [
            "O que se repete",
            "A resposta mais engraçada",
            "A pessoa mais famosa",
          ]),
          list("Uma só pessoa citou um problema raro. O que fazer?", [
            "Anotar, sem dar prioridade",
            "Criar a empresa só com isso",
            "Rasgar a entrevista",
          ]),
          list("Entrevistas mostraram outra dor, maior. O que fazer?", [
            "Mudar o foco",
            "Ignorar e seguir",
            "Refazer até dar certo",
          ]),
          list("O que levar para a próxima etapa?", [
            "Lista de dores com exemplos",
            "Só a ideia preferida do líder",
            "O logotipo já colorido",
          ]),
        ],
      },
    ],
  },
  {
    title: "Unidade 10 · Matriz Necessidade x Importância",
    description: "Aulas 19 e 20",
    goal: "Comparar dores e decidir o que atacar primeiro.",
    lessons: [
      {
        title: "O que é a matriz",
        summary: [
          "Dois eixos: quanto a pessoa precisa (necessidade) e quanto aquilo pesa na vida dela (importância).",
          "Alta nos dois: prioridade. Baixa nos dois: descarte.",
          "Serve para escolher com critério, não por gosto.",
        ],
        questions: [
          list("Para que serve a matriz?", [
            "Escolher qual dor atacar primeiro",
            "Calcular o salário da equipe",
            "Desenhar o logotipo",
          ]),
          list("Quais são os dois eixos?", [
            "Necessidade e importância",
            "Preço e cor do produto",
            "Força e fraqueza",
          ]),
          list("Necessidade alta e importância alta. O que fazer?", [
            "Atacar primeiro",
            "Deixar para o fim",
            "Descartar",
          ]),
          list("Necessidade baixa e importância baixa. O que fazer?", [
            "Descartar",
            "Atacar primeiro",
            "Dobrar o investimento",
          ]),
          list("Uma nota alta e outra baixa. O que fazer?", [
            "Avaliar depois, com mais dados",
            "Descartar na hora, sem conversar",
            "Fazer antes de todas as outras",
          ]),
          list("Quem deve dar as notas?", [
            "O grupo, com base nas entrevistas",
            "Só o líder, pelo seu gosto pessoal",
            "O concorrente, por ser de fora",
          ]),
          cards("Quantos quadrantes há?", ["4", "2", "9"]),
          list("Por que não atacar todas as dores?", [
            "Falta tempo e dinheiro para tudo",
            "Porque dores não têm solução",
            "Porque uma só é verdadeira",
          ]),
          list("Em que etapa ela entra?", [
            "Depois de ouvir os clientes",
            "Antes de falar com alguém",
            "Depois de vender",
          ]),
          list("A matriz decide sozinha?", [
            "Não, ela ajuda a conversar",
            "Sim, a conta manda em tudo",
            "Sim, por meio de sorteio",
          ]),
        ],
      },
      {
        title: "Dar notas e priorizar",
        summary: [
          "Dê notas de 1 a 5 em cada eixo. Multiplique para comparar.",
          "Exemplo: necessidade 5 x importância 4 = 20.",
          "Anote o motivo de cada nota.",
        ],
        questions: [
          cards("Necessidade 5 e importância 4. Qual é o total?", [
            "20",
            "9",
            "54",
          ]),
          cards("Necessidade 3 e importância 3. Qual é o total?", [
            "9",
            "6",
            "33",
          ]),
          cards("Necessidade 2 e importância 5. Qual é o total?", [
            "10",
            "7",
            "25",
          ]),
          cards(
            "Qual dor vem primeiro?\nDor A: 4 x 5\nDor B: 3 x 4\nDor C: 5 x 2",
            ["A", "B", "C"],
          ),
          cards(
            "Qual dor vem primeiro?\nDor A: 2 x 3\nDor B: 5 x 5\nDor C: 4 x 4",
            ["B", "C", "A"],
          ),
          cards(
            "Qual dor fica por último?\nDor A: 4 x 4\nDor B: 1 x 3\nDor C: 3 x 3",
            ["B", "A", "C"],
          ),
          list("Duas dores empataram em 16. O que fazer?", [
            "Ver qual dá para resolver antes",
            "Descartar as duas e recomeçar",
            "Escolher pela cor do papel",
          ]),
          list("Todos deram 5 para tudo. Qual é o problema?", [
            "Nada se destaca",
            "A conta fica errada",
            "A matriz acaba",
          ]),
          list("Por que anotar o motivo da nota?", [
            "Para explicar e rever depois",
            "Para encher a folha",
            "Para o cliente assinar",
          ]),
          list("Descobriram um dado novo. O que fazer com a nota?", [
            "Atualizar",
            "Manter para sempre",
            "Apagar a matriz",
          ]),
        ],
      },
      {
        title: "Montar a matriz em grupo",
        summary: [
          "Passos: listar dores, dar notas, pôr no quadro, discutir, escolher.",
          "Mostre as notas ao mesmo tempo: um não influencia o outro.",
          "Diferença grande de nota é sinal para conversar.",
        ],
        questions: [
          list("Ao montar a matriz, qual é o primeiro passo?", [
            "Listar as dores ouvidas",
            "Escolher a vencedora",
            "Fazer a capa",
          ]),
          list("Por que mostrar as notas ao mesmo tempo?", [
            "Um não copia o outro",
            "Fica mais divertido",
            "Acaba mais tarde",
          ]),
          list("Ana deu 5 e Leo deu 1. O que fazer?", [
            "Cada um explica o motivo",
            "Somar e seguir",
            "Tirar o Leo do grupo",
          ]),
          cards("Notas 4, 5 e 3. Qual é a média?", ["4", "12", "5"]),
          cards("Notas 2, 2 e 5. Qual é a média?", ["3", "9", "2"]),
          cards("Quantas dores comparar por vez?", ["De 5 a 8", "1", "100"]),
          cards(
            "Em que quadrante?\nFila no posto\nNecessidade: 5\nImportância: 5",
            ["Fazer primeiro", "Descartar", "Avaliar depois"],
          ),
          cards(
            "Em que quadrante?\nCor da carteira\nNecessidade: 1\nImportância: 1",
            ["Descartar", "Fazer primeiro", "Avaliar depois"],
          ),
          list("Escolhida a dor, o que fazer?", [
            "Aprofundar o problema",
            "Já abrir a empresa",
            "Trocar de grupo",
          ]),
          list("O que apresentar à turma?", [
            "A dor escolhida e o porquê",
            "Só o número final da conta",
            "A dor pessoal de cada aluno",
          ]),
        ],
      },
    ],
  },
  {
    title: "Unidade 11 · Da dor à ideia de negócio",
    description: "Aulas 21 e 22",
    goal: "Transformar dores em negócio e entender causas com a árvore do problema.",
    lessons: [
      {
        title: "Transformar dores em ideias",
        summary: [
          'Use a pergunta "Como poderíamos...?" para virar o problema em desafio.',
          "Ideia de negócio = problema + público + solução + forma de ganhar dinheiro.",
          "Solução boa é desejável, possível e viável.",
        ],
        questions: [
          list("Qual pergunta abre o desafio?", [
            "Como poderíamos reduzir a espera?",
            "Quem inventou essa espera?",
            "Por que ninguém faz nada?",
          ]),
          list("Idosos esquecem o remédio. Qual desafio está bem feito?", [
            "Como poderíamos ajudá-los a lembrar?",
            "Como vender mais remédio para eles?",
            "Como criar um robô de alumínio?",
          ]),
          list("O que compõe uma ideia de negócio?", [
            "Problema, público, solução e receita",
            "Nome, cor, slogan e endereço",
            "Sócio, carro, sala e telefone",
          ]),
          list("O que é ser desejável?", [
            "As pessoas querem",
            "Dá para construir",
            "Dá dinheiro",
          ]),
          list("O que é ser possível?", [
            "Dá para construir",
            "As pessoas querem",
            "O lucro é alto",
          ]),
          cards("O que é ser viável?", [
            "A conta fecha",
            "A cor combina",
            "Todos aplaudem",
          ]),
          cards(
            "As pessoas querem, mas custa mais do que pagam. O que falta?",
            ["Viabilidade", "Desejo", "Público"],
          ),
          cards("Dá para fazer e dá lucro, mas ninguém quer. O que falta?", [
            "Desejo",
            "Tecnologia",
            "Dinheiro",
          ]),
          list("O que é modelo de negócio?", [
            "Como a empresa cria valor e ganha",
            "Molde de papel do produto",
            "Cópia do concorrente",
          ]),
          list("Qual é uma forma de ganhar dinheiro com um app?", [
            "Assinatura mensal",
            "Número de telas",
            "Tamanho do ícone",
          ]),
        ],
      },
      {
        title: "O que é a árvore do problema",
        summary: [
          "Tronco: o problema central. Raízes: as causas. Copa: os efeitos.",
          "Mostra por que ocorre e o que provoca.",
          "Atacar a raiz resolve. Cortar a folha só alivia.",
        ],
        questions: [
          list("O que fica no tronco?", [
            "O problema central",
            "As causas mais fundas",
            "Os efeitos na vida",
          ]),
          cards("O que fica nas raízes?", [
            "As causas",
            "Os efeitos",
            "As soluções",
          ]),
          cards("O que fica na copa?", [
            "Os efeitos",
            "As causas",
            "Os sócios",
          ]),
          cards('Problema: alunos faltam. "Ônibus não passa" é o quê?', [
            "Causa",
            "Efeito",
            "Solução",
          ]),
          cards('Problema: alunos faltam. "Notas baixas" é o quê?', [
            "Efeito",
            "Causa",
            "Tronco",
          ]),
          list("Por que ela importa para um negócio novo?", [
            "Evita resolver só o sintoma",
            "Aumenta o número de sócios",
            "Substitui o cliente",
          ]),
          list("Qual pergunta leva às raízes?", [
            "Por que isso acontece?",
            "O que isso provoca?",
            "Quanto custa?",
          ]),
          list("Qual pergunta leva à copa?", [
            "O que isso provoca?",
            "Por que isso acontece?",
            "Quem inventou?",
          ]),
          cards("Tomar remédio para febre sem tratar a infecção é o quê?", [
            "Cuidar do efeito",
            "Cuidar da causa",
            "Achar o tronco",
          ]),
          list("Uma causa pode ter outra causa?", [
            "Sim, raízes mais fundas",
            "Não, cada problema tem uma só",
            "Não, aí ela vira efeito",
          ]),
        ],
      },
      {
        title: "Construir a árvore",
        summary: [
          "1. Escreva o problema como fato, não como falta de solução.",
          '2. Pergunte "por quê?" para cada causa. 3. Liste efeitos. 4. Leia de baixo para cima.',
          "Confira com quem vive o problema.",
        ],
        questions: [
          list("Qual é um bom problema central?", [
            "Muito lixo no pátio após o recreio",
            "Falta um robô de limpeza no pátio",
            "O pátio precisa do nosso app",
          ]),
          list("Qual frase põe a solução no problema?", [
            "Falta um aplicativo de carona",
            "Muitos chegam atrasados",
            "A rua alaga quando chove",
          ]),
          list(
            "Qual parte é a causa?\nAlunos dormem na aula\n↑\nDormem tarde no celular",
            [
              "Dormem tarde no celular",
              "Os alunos dormem na aula",
              "As duas ao mesmo tempo",
            ],
          ),
          list(
            "Qual parte é o efeito?\nDoenças no bairro\n↑\nLixo na rua\n↑\nColeta irregular",
            ["Doenças no bairro", "Coleta irregular", "Lixo na rua"],
          ),
          list(
            "Qual é o problema central?\nDoenças no bairro\n↑\nLixo na rua\n↑\nColeta irregular",
            ["Lixo na rua", "Doenças no bairro", "Coleta irregular"],
          ),
          list("Em qual parte a solução deve agir mais?", [
            "Nas raízes",
            "Nas folhas",
            "No nome da árvore",
          ]),
          list("Leitura da árvore: em que ordem fica a lógica?", [
            "Causas, problema, efeitos",
            "Efeitos, causas, problema",
            "Problema, solução, preço",
          ]),
          list("O grupo escreveu causas sem provas. O que fazer?", [
            "Conferir com dados e pessoas",
            "Aceitar todas por votação",
            "Apagar a árvore e trocar de tema",
          ]),
          list('A causa é "o governo inteiro". Qual é o problema?', [
            "É ampla demais para agir",
            "É pequena demais para a árvore",
            "É um efeito, não uma causa",
          ]),
          list("Quantas causas buscar?", [
            "De 3 a 5, e as mais fundas",
            "Só a primeira que aparecer",
            "Todas as que existem no mundo",
          ]),
        ],
      },
      {
        title: "Da raiz à oportunidade",
        summary: [
          "Vire a árvore: problema vira objetivo, causa vira ação.",
          "Escolha a raiz que você consegue atacar.",
          "Escreva a proposta de valor: ajudamos [quem] a [resultado] por meio de [como].",
        ],
        questions: [
          list('Causa: "não sabem o horário do ônibus". Qual ação?', [
            "Informar o horário em tempo real",
            "Comprar uma frota nova de ônibus",
            "Mudar a escola de bairro",
          ]),
          list("Como escolher a raiz a atacar?", [
            "A que tem impacto e cabe a nós",
            "A mais difícil de todas",
            "A mais engraçada",
          ]),
          list("O que é proposta de valor?", [
            "O ganho que você promete ao cliente",
            "O preço final do produto",
            "O valor investido pelos sócios",
          ]),
          list("Qual proposta está completa?", [
            "Ajudamos feirantes a perder menos fruta com avisos",
            "Somos os melhores do mercado de frutas do Ceará",
            "Temos um aplicativo moderno, rápido e muito bonito",
          ]),
          cards("Na proposta, quem vem primeiro?", [
            "O público",
            "A tecnologia",
            "O preço",
          ]),
          list('"Qualidade e preço baixo." Por que é fraca?', [
            "Todos dizem isso",
            "É longa demais",
            "É muito específica",
          ]),
          list('Problema: "alunos faltam". Virando objetivo, fica como?', [
            "Alunos frequentam as aulas",
            "Alunos reclamam das faltas",
            "Falta um aplicativo",
          ]),
          list("Uma raiz depende de lei federal. O que fazer agora?", [
            "Escolher outra ao nosso alcance",
            "Desistir do tema inteiro",
            "Fingir que resolve",
          ]),
          list("Como saber se a proposta agrada?", [
            "Mostrar a clientes e ouvir",
            "Mostrar só à família",
            "Imprimir em papel bom",
          ]),
          list("O que vem depois da proposta?", [
            "Testar a solução",
            "Abrir dez lojas",
            "Esquecer o cliente",
          ]),
        ],
      },
    ],
  },
  {
    title: "Unidade 12 · Duplo Diamante",
    description: "Aulas 23 a 25",
    goal: "Usar as quatro etapas para achar o problema certo e a solução certa.",
    lessons: [
      {
        title: "O que é o Duplo Diamante",
        summary: [
          "Processo divulgado pelo Design Council, do Reino Unido.",
          "1º diamante: o problema certo. 2º diamante: a solução certa.",
          "Etapas: descobrir, definir, desenvolver e entregar.",
        ],
        questions: [
          list("Quem divulgou o Duplo Diamante?", [
            "Design Council, do Reino Unido",
            "Banco Palmas, de Fortaleza",
            "Porto Digital, do Recife",
          ]),
          cards("Do que trata o primeiro diamante?", [
            "Do problema",
            "Da solução",
            "Do lucro",
          ]),
          cards("Do que trata o segundo diamante?", [
            "Da solução",
            "Do problema",
            "Do sócio",
          ]),
          cards("Quantas etapas há no total?", ["4", "2", "8"]),
          list("Qual é a ordem das etapas?", [
            "Descobrir, definir, desenvolver, entregar",
            "Definir, descobrir, entregar, desenvolver",
            "Desenvolver, entregar, descobrir, definir",
          ]),
          list("Por que ele é importante?", [
            "Evita resolver o problema errado",
            "Dispensa falar com clientes",
            "Garante lucro no fim",
          ]),
          list("Começou direto pela solução. O que pulou?", [
            "O primeiro diamante",
            "O segundo diamante",
            "Nada",
          ]),
          list("Por que tem forma de diamante?", [
            "Abre as opções e depois fecha",
            "Porque o processo custa caro",
            "Porque o desenho tem 8 lados",
          ]),
          list("Dá para voltar a uma etapa anterior?", [
            "Sim, quando se aprende algo novo",
            "Não, só se anda para a frente",
            "Não, perde-se tudo",
          ]),
          list("Serve só para aplicativos?", [
            "Não, para serviços e projetos também",
            "Sim, só para aplicativo de celular",
            "Sim, foi criado para lojas de joias",
          ]),
        ],
      },
      {
        title: "Divergir e convergir",
        summary: [
          "Divergir: abrir, buscar muitas possibilidades. Convergir: fechar, escolher.",
          "Descobrir e desenvolver divergem. Definir e entregar convergem.",
          "Não faça os dois ao mesmo tempo.",
        ],
        questions: [
          list("O que é divergir?", [
            "Abrir muitas possibilidades",
            "Escolher uma opção só",
            "Brigar com a equipe toda",
          ]),
          list("O que é convergir?", [
            "Escolher e fechar",
            "Abrir mais opções",
            "Sair do tema",
          ]),
          cards("Descobrir é de qual tipo?", [
            "Divergir",
            "Convergir",
            "Nenhum",
          ]),
          cards("Definir é de qual tipo?", ["Convergir", "Divergir", "Nenhum"]),
          cards("Desenvolver é de qual tipo?", [
            "Divergir",
            "Convergir",
            "Nenhum",
          ]),
          cards("Entregar é de qual tipo?", [
            "Convergir",
            "Divergir",
            "Nenhum",
          ]),
          cards("Brainstorming é de qual momento?", [
            "Divergir",
            "Convergir",
            "Nenhum",
          ]),
          cards("Votação e matriz são de qual momento?", [
            "Convergir",
            "Divergir",
            "Nenhum",
          ]),
          cards(
            "O grupo escolheu a primeira ideia em 2 minutos. O que faltou?",
            ["Divergir", "Convergir", "Discutir menos"],
          ),
          cards("O grupo tem 80 ideias e nenhuma decisão. O que falta?", [
            "Convergir",
            "Divergir",
            "Mais ideias",
          ]),
        ],
      },
      {
        title: "Primeiro diamante: descobrir e definir",
        summary: [
          "Descobrir: entrevistas, observação e pesquisa.",
          "Definir: agrupar achados e escrever o problema em uma frase.",
          "Saída: um desafio claro.",
        ],
        questions: [
          list("O que se faz em descobrir?", [
            "Pesquisar e ouvir pessoas",
            "Escolher a cor do produto",
            "Vender a solução",
          ]),
          list("O que se faz em definir?", [
            "Resumir e focar em um problema",
            "Buscar o máximo de assuntos",
            "Produzir em grande escala",
          ]),
          cards("Qual ferramenta é de descobrir?", [
            "Entrevista",
            "Protótipo",
            "Plano de vendas",
          ]),
          list("Qual ferramenta é de definir?", [
            "Árvore do problema",
            "Entrevista em campo",
            "Venda de teste",
          ]),
          list("Qual é a saída do primeiro diamante?", [
            "Um desafio bem definido",
            "O produto pronto para vender",
            "A lista final de sócios",
          ]),
          list("Tem 60 anotações de entrevistas. O que fazer?", [
            "Agrupar por semelhança",
            "Ler só a primeira",
            "Jogar metade fora",
          ]),
          list("Qual desafio está claro?", [
            "Reduzir a espera de mães no posto do bairro",
            "Melhorar a saúde de todo mundo no planeta",
            "Fazer uma coisa boa para as pessoas daqui",
          ]),
          list("O grupo entrevistou 2 pessoas e já definiu. Qual é o risco?", [
            "Basear-se em pouca gente",
            "Saber demais",
            "Gastar muito papel",
          ]),
          list("O que é um achado (insight) da pesquisa?", [
            "Descoberta que explica o problema",
            "Frase bonita dita pelo líder",
            "Erro de português na entrevista",
          ]),
          list("O que não deve aparecer ainda?", [
            "A solução escolhida",
            "A fala dos clientes",
            "O público",
          ]),
        ],
      },
      {
        title: "Segundo diamante: desenvolver e entregar",
        summary: [
          "Desenvolver: criar várias soluções e protótipos. Entregar: testar, escolher e lançar.",
          "MVP: a menor versão que já resolve e ensina algo.",
          "Teste com quem tem o problema.",
        ],
        questions: [
          list("O que se faz em desenvolver?", [
            "Criar e prototipar soluções",
            "Entrevistar sobre o problema",
            "Fechar as contas do ano",
          ]),
          list("O que se faz em entregar?", [
            "Testar, melhorar e lançar",
            "Abrir novas pesquisas do zero",
            "Guardar a ideia",
          ]),
          list("O que é MVP?", [
            "Menor versão que já resolve algo",
            "Versão mais cara e completa",
            "Melhor vendedor do mês",
          ]),
          list("Qual é um MVP de entrega de marmita?", [
            "10 marmitas, com pedido por mensagem",
            "Um app completo e 5 cozinhas",
            "Um folheto sobre comida",
          ]),
          list("Por que lançar pequeno?", [
            "Aprender gastando pouco",
            "Esconder do público",
            "Evitar os clientes",
          ]),
          list("O que é prototipar um serviço?", [
            "Encenar o atendimento",
            "Imprimir o contrato",
            "Contratar 20 pessoas",
          ]),
          list(
            "Os testes mostraram que ninguém entende o serviço. O que fazer?",
            [
              "Ajustar e testar de novo",
              "Lançar assim mesmo",
              "Culpar os testadores",
            ],
          ),
          list("Quem deve testar?", [
            "Quem tem o problema",
            "Só os sócios da empresa",
            "Só os parentes",
          ]),
          cards("De 20 pessoas, 12 voltaram a comprar. Quanto é isso?", [
            "60%",
            "12%",
            "40%",
          ]),
          list("O que fazer depois de lançar?", [
            "Medir, ouvir e melhorar",
            "Parar de falar com clientes",
            "Trocar tudo na hora",
          ]),
        ],
      },
    ],
  },
  {
    title: "Unidade 13 · Ambiente de mercado",
    description: "Aulas 26 a 28",
    goal: "Analisar o que está em volta do negócio com macroambiente e PESTEL.",
    lessons: [
      {
        title: "Mercado e planejamento",
        summary: [
          "Mercado: quem compra, quem vende e o que se troca.",
          "Planejamento estratégico: onde estamos, aonde queremos ir e como chegar.",
          "Missão: por que existe. Visão: aonde quer chegar. Valores: no que acredita.",
        ],
        questions: [
          list("O que é mercado?", [
            "Quem compra e quem vende algo",
            "Só o supermercado do bairro",
            "Só a bolsa de valores",
          ]),
          list("O que é planejamento estratégico?", [
            "Decidir aonde ir e como chegar",
            "Fazer a lista de compras",
            "Decorar a loja",
          ]),
          list("O que é missão?", [
            "Por que a empresa existe",
            "Aonde quer chegar em 5 anos",
            "Quanto ela vende",
          ]),
          list("O que é visão?", [
            "Aonde quer chegar",
            "O que vende hoje",
            "A vista da janela",
          ]),
          list("O que são valores?", [
            "Princípios que guiam as atitudes",
            "Preços cobrados pelos produtos",
            "Dinheiro guardado no caixa",
          ]),
          cards('"Ser a maior rede de tapiocas do Ceará até 2032." O que é?', [
            "Visão",
            "Missão",
            "Valor",
          ]),
          cards('"Levar comida boa e rápida a quem estuda." O que é?', [
            "Missão",
            "Visão",
            "Concorrência",
          ]),
          list("Qual meta está bem escrita?", [
            "Vender 200 lanches por mês até junho",
            "Vender bem mais do que hoje",
            "Ser um sucesso no futuro",
          ]),
          list("Por que analisar o ambiente antes?", [
            "Para ver chances e riscos",
            "Para adiar o começo",
            "Para copiar tudo",
          ]),
          list("O plano deve mudar?", [
            "Sim, quando a realidade muda",
            "Não, ele vale para sempre",
            "Só quando o dono sair",
          ]),
        ],
      },
      {
        title: "Macroambiente e microambiente",
        summary: [
          "Macro: forças grandes que a empresa não controla: economia, leis, tecnologia.",
          "Micro: quem está perto: clientes, fornecedores, concorrentes, parceiros.",
          "No macro, a empresa se adapta. No micro, ela influencia mais.",
        ],
        questions: [
          list("O que é macroambiente?", [
            "Forças que a empresa não controla",
            "Setores dentro da empresa",
            "Loja muito grande",
          ]),
          list("O que é microambiente?", [
            "Quem está perto do negócio",
            "Leis do país inteiro",
            "Escritório pequeno",
          ]),
          cards("Inflação é de qual ambiente?", ["Macro", "Micro", "Nenhum"]),
          cards("Fornecedor de farinha é de qual ambiente?", [
            "Micro",
            "Macro",
            "Nenhum",
          ]),
          cards("Nova lei sobre embalagens é de qual ambiente?", [
            "Macro",
            "Micro",
            "Nenhum",
          ]),
          cards("O concorrente da esquina é de qual ambiente?", [
            "Micro",
            "Macro",
            "Nenhum",
          ]),
          cards("Envelhecimento da população é de qual ambiente?", [
            "Macro",
            "Micro",
            "Nenhum",
          ]),
          list("Diante do macro, o que a empresa faz?", [
            "Observa e se adapta",
            "Dá ordens a ele",
            "Ignora sempre",
          ]),
          cards("Em qual ela influencia mais?", [
            "No micro",
            "No macro",
            "Em nenhum",
          ]),
          list("Por que estudar o macroambiente?", [
            "Para se preparar para mudanças",
            "Para mudar a inflação",
            "Para escolher o uniforme",
          ]),
        ],
      },
      {
        title: "PESTEL",
        summary: [
          "P: político. E: econômico. S: social. T: tecnológico. E: ecológico. L: legal.",
          "Para cada letra: o que está mudando e como nos afeta?",
          "É do macroambiente: fatores de fora da empresa.",
        ],
        questions: [
          cards("O que o P representa?", ["Político", "Preço", "Produto"]),
          cards("O que o S representa?", ["Social", "Sócio", "Site"]),
          cards("O que o T representa?", ["Tecnológico", "Tempo", "Trabalho"]),
          cards("O que o L representa?", ["Legal", "Lucro", "Lugar"]),
          list("Os dois E representam o quê?", [
            "Econômico e ecológico",
            "Escola e emprego",
            "Entrega e estoque",
          ]),
          cards("PESTEL analisa qual ambiente?", [
            "Macroambiente",
            "Setor de vendas",
            "Vida do dono",
          ]),
          cards("Aumento dos juros é qual fator?", [
            "Econômico",
            "Ecológico",
            "Social",
          ]),
          cards("Seca prolongada é qual fator?", [
            "Ecológico",
            "Político",
            "Tecnológico",
          ]),
          cards("LGPD é qual fator?", ["Legal", "Social", "Ecológico"]),
          cards("Mais gente morando sozinha é qual fator?", [
            "Social",
            "Legal",
            "Ecológico",
          ]),
        ],
      },
      {
        title: "Aplicar a PESTEL",
        summary: [
          "Exemplo: loja de energia solar no Ceará. Sol forte: ecológico. Crédito: econômico.",
          "Classifique, diga se ajuda ou atrapalha e proponha uma ação.",
          "Use fontes confiáveis e recentes.",
        ],
        questions: [
          cards("Chega internet rápida ao distrito. Qual fator?", [
            "Tecnológico",
            "Legal",
            "Ecológico",
          ]),
          cards("Mudança de prefeito e de programas da cidade. Qual fator?", [
            "Político",
            "Tecnológico",
            "Ecológico",
          ]),
          list("Sol forte o ano todo ajuda qual negócio?", [
            "Energia solar",
            "Aluguel de casacos",
            "Loja de esquis",
          ]),
          list("Juros altos afetam como a venda de painéis solares?", [
            "Dificultam comprar a prazo",
            "Aumentam as horas de sol",
            "Não têm efeito nenhum",
          ]),
          cards(
            "Lei proíbe canudo plástico. Para quem vende canudo de papel, é o quê?",
            ["Uma chance", "Uma ameaça", "Sem efeito"],
          ),
          cards("A mesma lei, para a fábrica de canudo plástico, é o quê?", [
            "Uma ameaça",
            "Uma chance",
            "Sem efeito",
          ]),
          list("Depois de classificar o fator, o que escrever?", [
            "Como afeta e o que faremos",
            "Só o nome dele, bem grande",
            "Uma nota de 0 a 10, sem motivo",
          ]),
          list("Onde buscar dados da população?", [
            "IBGE",
            "Mensagem encaminhada",
            "Palpite do vizinho",
          ]),
          cards("Dado de 2009 sobre uso de celular. Qual é o problema?", [
            "Está velho",
            "É do IBGE",
            "Tem números",
          ]),
          list("Listou 50 fatores. O que fazer?", [
            "Ficar com os que mais afetam",
            "Usar todos com o mesmo peso",
            "Trocar de negócio",
          ]),
        ],
      },
      {
        title: "Tamanho do mercado",
        summary: [
          "Pergunte: quantas pessoas têm o problema? quantas podem comprar? quantas eu alcanço?",
          "Conta simples: clientes x compras x preço.",
          "Melhor uma conta honesta que um número enorme sem base.",
        ],
        questions: [
          list("O que medir primeiro?", [
            "Quantas pessoas têm o problema",
            "Quantas curtidas a página terá",
            "Quantos sócios cabem na sala",
          ]),
          cards("Bairro com 1.000 famílias, 30% têm cachorro. Quantas são?", [
            "300",
            "30",
            "700",
          ]),
          cards(
            "50 clientes compram 2 vezes no mês, a R$ 10. Qual é a venda?",
            ["R$ 1.000", "R$ 500", "R$ 100"],
          ),
          cards(
            "80 alunos compram 1 lanche por semana, a R$ 5. Venda na semana?",
            ["R$ 400", "R$ 85", "R$ 4.000"],
          ),
          list('"O mercado é de bilhões, basta 1%." Qual é o problema?', [
            "Não diz como chegar a esse 1%",
            "O número é pequeno para começar",
            "Vender para só 1% é proibido",
          ]),
          list("Qual estimativa é mais confiável?", [
            "A feita com dados do bairro",
            "A de um vídeo motivacional",
            "A que dá o maior número",
          ]),
          list("Público pequeno que paga bem pode ser bom?", [
            "Sim, é um nicho",
            "Não, precisa ser enorme",
            "Não, é proibido",
          ]),
          list("O que é nicho?", [
            "Parte específica do mercado",
            "Loja que fechou as portas",
            "Maior loja da cidade",
          ]),
          cards("Bolos para celíacos é o quê?", [
            "Um nicho",
            "Um macroambiente",
            "Uma ameaça",
          ]),
          list("Pode vender a todos no primeiro mês?", [
            "Não, comece por um grupo",
            "Sim, basta ter vontade",
            "Sim, basta criar um site",
          ]),
        ],
      },
    ],
  },
  {
    title: "Unidade 14 · Concorrência",
    description: "Aulas 29 e 30",
    goal: "Achar os concorrentes, comparar e encontrar o seu diferencial.",
    lessons: [
      {
        title: "O que é concorrência",
        summary: [
          "Direto: vende o mesmo para o mesmo público. Indireto: resolve o mesmo problema de outro jeito.",
          '"Não tenho concorrente" quase nunca é verdade.',
          "Não fazer nada também concorre com você.",
        ],
        questions: [
          list("O que é concorrente direto?", [
            "Vende o mesmo ao mesmo público",
            "Vende algo sem nenhuma relação",
            "Compra de você para revender",
          ]),
          list("O que é concorrente indireto?", [
            "Resolve o mesmo problema de outro jeito",
            "Vende o mesmo produto na mesma rua",
            "Trabalha com você e divide o lucro",
          ]),
          list("Duas pizzarias no bairro são o quê?", [
            "Concorrentes diretas",
            "Concorrentes indiretas",
            "Parceiras",
          ]),
          list("Pizzaria e hamburgueria na sexta à noite são o quê?", [
            "Concorrentes indiretas",
            "Negócios sem relação",
            "Fornecedoras uma da outra",
          ]),
          cards(
            "Aplicativo de agenda concorre com o quê, além de outros apps?",
            ["O caderno", "O ônibus", "A televisão"],
          ),
          list('"Não tenho concorrente." O que responder?', [
            "Como resolvem o problema hoje?",
            "Parabéns, então você já ganhou!",
            "Então dobre o preço amanhã!",
          ]),
          list("Ter concorrente é sempre ruim?", [
            "Não, mostra que há mercado",
            "Sim, impede de abrir",
            "Sim, é ilegal",
          ]),
          list("O que é concorrência desleal?", [
            "Mentir sobre o rival",
            "Vender mais barato",
            "Atender melhor",
          ]),
          cards("Combinar preço com o rival é o quê?", [
            "Ilegal",
            "Boa parceria",
            "Inovação",
          ]),
          list("A pessoa prefere não fazer nada. O que isso é?", [
            "Também um concorrente",
            "Um cliente muito fiel",
            "Um fornecedor oculto",
          ]),
        ],
      },
      {
        title: "Analisar concorrentes",
        summary: [
          "1. Liste de 3 a 5. 2. Escolha critérios: preço, qualidade, atendimento, prazo. 3. Compare em tabela.",
          "Seja cliente deles e leia as avaliações.",
          "Use só informação pública e honesta.",
        ],
        questions: [
          cards("Quantos concorrentes analisar no começo?", [
            "De 3 a 5",
            "Nenhum",
            "Mais de 100",
          ]),
          list("O que comparar?", [
            "Preço, qualidade e atendimento",
            "Idade e altura dos donos",
            "Cor do carro de entrega",
          ]),
          list("Como conhecer o atendimento do rival?", [
            "Comprar lá como cliente",
            "Mandar alguém invadir",
            "Inventar uma nota",
          ]),
          cards(
            "Quem é mais barato?\nLoja  | Preço | Prazo\nSol   | 20    | 3 dias\nLua   | 25    | 1 dia\nMar   | 18    | 7 dias",
            ["Mar", "Sol", "Lua"],
          ),
          cards(
            "Quem entrega mais rápido?\nLoja  | Preço | Prazo\nSol   | 20    | 3 dias\nLua   | 25    | 1 dia\nMar   | 18    | 7 dias",
            ["Lua", "Mar", "Sol"],
          ),
          list("Todos demoram a responder. O que é isso?", [
            "Uma chance de se destacar",
            "Prova de que não importa",
            "Uma regra do setor",
          ]),
          list("Onde ver o que os clientes reclamam deles?", [
            "Nas avaliações públicas",
            "No computador deles",
            "No lixo da loja",
          ]),
          list("Entrar no sistema do rival para ver as vendas é o quê?", [
            "Crime",
            "Pesquisa de mercado",
            "Networking",
          ]),
          list("O que fazer com a tabela pronta?", [
            "Achar onde podemos ser melhores",
            "Copiar o primeiro colocado",
            "Guardar sem ler",
          ]),
          list("De quanto em quanto tempo refazer?", [
            "De tempos em tempos",
            "Só uma vez na vida",
            "A cada hora",
          ]),
        ],
      },
      {
        title: "Encontrar o diferencial",
        summary: [
          "Diferencial: motivo real para escolherem você.",
          "Precisa importar ao cliente e ser difícil de copiar.",
          "Competir só por preço é arriscado.",
        ],
        questions: [
          list("O que é diferencial?", [
            "Motivo para escolherem você",
            "Desconto que dura um dia",
            "Nome diferente na placa",
          ]),
          list("Qual diferencial importa ao cliente?", [
            "Entrega em 30 minutos",
            "Logotipo feito em 3D",
            "Mesa nova do dono",
          ]),
          list("Competir só por preço tem qual risco?", [
            "Alguém sempre pode baixar mais",
            "O cliente nunca compara",
            "O lucro cresce demais",
          ]),
          list("Qual é mais difícil de copiar?", [
            "Relação de confiança",
            "A cor da parede da loja",
            "A placa na porta",
          ]),
          cards('"Somos os melhores." O que falta?', [
            "Prova",
            "Emoção",
            "Letra maior",
          ]),
          list(
            "Todos vendem bolo grande. Você vende fatia para quem mora só. O que fez?",
            [
              "Achou um espaço livre",
              "Errou o tamanho do bolo",
              "Copiou o rival da rua",
            ],
          ),
          list("Seu diferencial é fácil de copiar. O que fazer?", [
            "Continuar melhorando",
            "Contar com a sorte",
            "Processar todo mundo",
          ]),
          list("O cliente não liga para o seu diferencial. O que fazer?", [
            "Buscar outro que importe",
            "Repetir mais alto",
            "Trocar o cliente à força",
          ]),
          list("Como descobrir o que importa ao cliente?", [
            "Perguntar por que escolheu",
            "Olhar só o preço do rival",
            "Consultar só o seu sócio",
          ]),
          list("Atendimento em Libras em uma loja é o quê?", [
            "Diferencial com inclusão",
            "Custo que não faz sentido",
            "Ameaça vinda de fora",
          ]),
        ],
      },
    ],
  },
  {
    title: "Unidade 15 · Análise SWOT",
    description: "Aulas 31 e 32",
    goal: "Reunir o que há de bom e ruim, dentro e fora do negócio.",
    lessons: [
      {
        title: "O que é SWOT",
        summary: [
          "SWOT em português é FOFA: Forças, Oportunidades, Fraquezas e Ameaças.",
          "Dentro da empresa: forças e fraquezas. Fora: oportunidades e ameaças.",
          "Ajudam: forças e oportunidades. Atrapalham: fraquezas e ameaças.",
        ],
        questions: [
          list("O que significa FOFA?", [
            "Forças, Oportunidades, Fraquezas, Ameaças",
            "Fatos, Objetivos, Folgas, Acertos",
            "Feira, Oferta, Fornecedor, Aluguel",
          ]),
          list("O que é interno?", [
            "Forças e fraquezas",
            "Oportunidades e ameaças",
            "Só as ameaças",
          ]),
          list("O que é externo?", [
            "Oportunidades e ameaças",
            "Forças e fraquezas",
            "Só as forças",
          ]),
          list("O que é uma força?", [
            "Algo bom, dentro da empresa",
            "Algo bom, fora da empresa",
            "Algo ruim, dentro dela",
          ]),
          list("O que é uma ameaça?", [
            "Algo ruim, fora da empresa",
            "Algo ruim, dentro da empresa",
            "Algo bom, fora dela",
          ]),
          list("O que é uma fraqueza?", [
            "Algo ruim, dentro da empresa",
            "Algo ruim, fora da empresa",
            "Algo bom, dentro dela",
          ]),
          list("O que é uma oportunidade?", [
            "Algo bom, fora da empresa",
            "Algo bom, dentro da empresa",
            "Algo ruim, fora dela",
          ]),
          list("Qual pergunta separa interno de externo?", [
            "Isso depende de nós?",
            "Isso custa muito caro?",
            "Isso é novo no bairro?",
          ]),
          cards("Qual letra de SWOT é Strengths?", [
            "S, de forças",
            "W, de fraquezas",
            "T, de ameaças",
          ]),
          list("Por que ela é importante?", [
            "Mostra a situação em uma página",
            "Garante a venda do produto",
            "Substitui o cliente",
          ]),
        ],
      },
      {
        title: "Classificar na SWOT",
        summary: [
          "Teste duplo: é de dentro ou de fora? ajuda ou atrapalha?",
          '"Abrir filial" não é oportunidade: é uma ação.',
          'Seja específico: "atendimento em 5 minutos" em vez de "bom atendimento".',
        ],
        questions: [
          cards("Equipe bem treinada. O que é?", [
            "Força",
            "Oportunidade",
            "Ameaça",
          ]),
          cards("Falta de dinheiro em caixa. O que é?", [
            "Fraqueza",
            "Ameaça",
            "Oportunidade",
          ]),
          cards("Novo concorrente grande no bairro. O que é?", [
            "Ameaça",
            "Fraqueza",
            "Força",
          ]),
          cards("Abertura de uma faculdade ao lado. O que é?", [
            "Oportunidade",
            "Força",
            "Fraqueza",
          ]),
          cards("Receita de família que todos elogiam. O que é?", [
            "Força",
            "Oportunidade",
            "Ameaça",
          ]),
          cards("Site que cai toda semana. O que é?", [
            "Fraqueza",
            "Ameaça",
            "Oportunidade",
          ]),
          cards("Aumento do preço do gás. O que é?", [
            "Ameaça",
            "Fraqueza",
            "Força",
          ]),
          cards("Moda de comida regional. O que é?", [
            "Oportunidade",
            "Força",
            "Fraqueza",
          ]),
          list('"Fazer propaganda no rádio." Por que não entra?', [
            "É uma ação, não uma situação",
            "É uma fraqueza escondida",
            "É cara demais",
          ]),
          list("Qual item está mais específico?", [
            "Entrega em até 40 minutos",
            "Entrega boa e muito rápida",
            "Entrega que todos adoram",
          ]),
        ],
      },
      {
        title: "Montar a SWOT",
        summary: [
          "Junte o que já descobriu: PESTEL vira oportunidades e ameaças. Concorrentes ajudam em tudo.",
          "De 3 a 5 itens por quadro, do mais para o menos importante.",
          "Peça a opinião de alguém de fora.",
        ],
        questions: [
          list("De onde vêm oportunidades e ameaças?", [
            "Da PESTEL e dos concorrentes",
            "Da opinião do líder do grupo",
            "Do nome e da cor da empresa",
          ]),
          cards("Quantos itens por quadro?", ["De 3 a 5", "1", "Mais de 30"]),
          list("Em que ordem pôr os itens?", [
            "Do mais ao menos importante",
            "Alfabética",
            "Do mais curto ao mais longo",
          ]),
          list("O grupo não achou nenhuma fraqueza. O que suspeitar?", [
            "Falta de sinceridade na análise",
            "Que a empresa não tem defeitos",
            "Que o quadro ficou pequeno",
          ]),
          list("Por que ouvir alguém de fora?", [
            "Vê o que o grupo não vê",
            "Essa pessoa só faz elogios",
            "Essa pessoa decide pelo grupo",
          ]),
          list(
            "Em que quadro está o erro?\nFORÇAS\n- Equipe unida\n- Dólar caiu",
            [
              "Dólar caiu não é força",
              "Equipe unida não é força",
              "Não há erro",
            ],
          ),
          list(
            "Em que quadro está o erro?\nAMEAÇAS\n- Rival mais barato\n- Nosso estoque é pequeno",
            ["Estoque é fraqueza", "Rival é fraqueza", "Não há erro"],
          ),
          list('Um item sem prova: "todos nos amam". O que fazer?', [
            "Buscar um dado",
            "Pôr em destaque",
            "Repetir em dois quadros",
          ]),
          list("Quando refazer a SWOT?", [
            "Quando algo importante muda",
            "Nunca, ela não muda",
            "Todo dia, antes de abrir",
          ]),
          list("Qual é a forma mais comum?", [
            "Quadro dividido em 4",
            "Lista de 100 linhas",
            "Linha do tempo",
          ]),
        ],
      },
      {
        title: "Usar a SWOT para decidir",
        summary: [
          "Cruze: força + oportunidade: avançar. Força + ameaça: defender.",
          "Fraqueza + oportunidade: melhorar. Fraqueza + ameaça: cuidado máximo.",
          "Cada cruzamento vira uma ação com dono e prazo.",
        ],
        questions: [
          cards("Força + oportunidade pede o quê?", [
            "Avançar",
            "Recuar",
            "Ignorar",
          ]),
          list("Força + ameaça pede o quê?", [
            "Usar a força para se defender",
            "Desistir do negócio na hora",
            "Esconder a força do cliente",
          ]),
          list("Fraqueza + oportunidade pede o quê?", [
            "Melhorar para aproveitar",
            "Fingir que é força",
            "Esperar o rival",
          ]),
          list("Fraqueza + ameaça pede o quê?", [
            "Cuidado e plano de proteção",
            "Festa grande de lançamento",
            "Dobrar o valor investido",
          ]),
          list(
            "Força: entrega rápida. Oportunidade: faculdade nova. Qual ação?",
            [
              "Oferecer entrega no campus",
              "Parar de fazer entregas",
              "Mudar a loja de cidade",
            ],
          ),
          list(
            "Fraqueza: sem site. Oportunidade: turistas pesquisam on-line. Ação?",
            [
              "Criar uma página simples",
              "Proibir a entrada de turistas",
              "Fechar a loja no verão",
            ],
          ),
          list("SWOT pronta e guardada na gaveta serve para quê?", [
            "Quase nada, falta agir",
            "Atrair clientes sozinha",
            "Pagar as contas",
          ]),
          list("O que toda ação precisa ter?", [
            "Responsável e prazo",
            "Título em inglês",
            "Foto do grupo",
          ]),
          list("Qual ação está completa?", [
            "Bia cria a página até 10 de maio",
            "Alguém vai fazer a página",
            "A página será boa",
          ]),
          list("Muitas ações ao mesmo tempo. O que fazer?", [
            "Escolher as 3 principais",
            "Fazer todas pela metade",
            "Não fazer nenhuma",
          ]),
        ],
      },
    ],
  },
  {
    title: "Unidade 16 · Matriz CSD e insights",
    description: "Aulas 33 a 35",
    goal: "Separar o que se sabe do que se supõe e transformar análise em decisão.",
    lessons: [
      {
        title: "Certezas, suposições e dúvidas",
        summary: [
          "Certeza: tem prova. Suposição: acho que é, falta provar. Dúvida: não sei.",
          "Quadro com três colunas.",
          'Muita "certeza" de iniciante é suposição.',
        ],
        questions: [
          list("O que significa CSD?", [
            "Certezas, Suposições e Dúvidas",
            "Clientes, Sócios e Dinheiro",
            "Custos, Saldos e Dívidas",
          ]),
          cards("O que é uma certeza?", [
            "Tem prova",
            "O líder acredita",
            "Parece provável",
          ]),
          list("O que é uma suposição?", [
            "Acho que é, mas falta provar",
            "Já foi provada com dados",
            "Não faço ideia",
          ]),
          list("O que é uma dúvida?", [
            "Pergunta sem resposta ainda",
            "Resposta que já tem prova",
            "Opinião forte do líder",
          ]),
          cards('"Entrevistamos 30 pais, e 24 reclamaram da fila." O que é?', [
            "Certeza",
            "Suposição",
            "Dúvida",
          ]),
          cards('"Acho que pagariam R$ 20." O que é?', [
            "Suposição",
            "Certeza",
            "Dúvida",
          ]),
          cards('"Quantas pessoas usam o posto por dia?" O que é?', [
            "Dúvida",
            "Certeza",
            "Suposição",
          ]),
          list("Por que tratar suposição como certeza é perigoso?", [
            "Decide-se sem base",
            "Demora mais para decidir",
            "O quadro fica vazio",
          ]),
          cards("24 de 30 pais reclamaram. Quanto é isso?", [
            "80%",
            "24%",
            "54%",
          ]),
          list("Quando usar a matriz CSD?", [
            "No começo e sempre que aprender",
            "Só no último dia do projeto",
            "Só depois que o negócio fechar",
          ]),
        ],
      },
      {
        title: "Usar a matriz CSD",
        summary: [
          "Passos: cada um escreve, cola na coluna, discute e prioriza.",
          "Suposição vira teste. Dúvida vira pesquisa. Certeza guia a decisão.",
          "Atualize: os papéis mudam de coluna.",
        ],
        questions: [
          cards("O que fazer com uma suposição importante?", [
            "Testar",
            "Comemorar",
            "Apagar",
          ]),
          list("O que fazer com uma dúvida importante?", [
            "Pesquisar",
            "Esconder",
            "Responder no palpite",
          ]),
          cards("A suposição foi provada. Para onde vai?", [
            "Certezas",
            "Dúvidas",
            "Lixo",
          ]),
          list("A suposição foi derrubada pelo teste. Isso é ruim?", [
            "Não, evitou um erro caro",
            "Sim, o projeto acabou",
            "Sim, o teste falhou",
          ]),
          list('"As mães preferem mensagem a ligação." Como testar?', [
            "Perguntar e ver qual respondem",
            "Perguntar só ao grupo",
            "Escolher no cara ou coroa",
          ]),
          list("Qual suposição testar primeiro?", [
            "A que derruba o negócio se for falsa",
            "A que já foi provada por outro grupo",
            "A que é mais fácil e engraçada",
          ]),
          list(
            "Onde está o erro?\nCERTEZAS\n- 24 de 30 citaram a fila\n- Acho que vão amar",
            ['"Acho" não é certeza', "24 de 30 não é certeza", "Não há erro"],
          ),
          list("Coluna de dúvidas vazia. O que suspeitar?", [
            "Falta de perguntas",
            "Projeto perfeito",
            "Excesso de pesquisa",
          ]),
          cards("Quem participa?", [
            "A equipe toda",
            "Só o líder",
            "Só o cliente",
          ]),
          list("O que deve sair da reunião?", [
            "Lista de testes e pesquisas",
            "Só um quadro bem colorido",
            "A cor e o nome da marca",
          ]),
        ],
      },
      {
        title: "Gerar insights",
        summary: [
          "Insight: conclusão que surge ao juntar dados e que muda uma decisão.",
          'Junte PESTEL, concorrentes, SWOT e CSD e pergunte: "e daí?".',
          "Dado: 80% usam celular. Insight: o aviso deve chegar por mensagem.",
        ],
        questions: [
          list("O que é um insight?", [
            "Conclusão que muda uma decisão",
            "Número solto em uma tabela",
            "Foto de um cliente",
          ]),
          cards("Qual pergunta ajuda a chegar nele?", [
            "E daí?",
            "Quem fez?",
            "Que horas são?",
          ]),
          cards('"80% dos pais usam o celular o dia todo." O que é?', [
            "Dado",
            "Insight",
            "Ação",
          ]),
          cards('"Então o aviso deve ir por mensagem." O que é?', [
            "Insight",
            "Dado",
            "Dúvida",
          ]),
          list("Qual conjunto de análises juntar?", [
            "PESTEL, concorrentes, SWOT e CSD",
            "Só a que ficou mais bonita",
            "Nenhuma, basta sentir o mercado",
          ]),
          list(
            "Concorrentes fecham às 18h, e o público sai às 19h. Qual insight?",
            [
              "Abrir à noite pode atrair clientes",
              "O público trabalha mais do que devia",
              "Os rivais são bem organizados",
            ],
          ),
          list("Rivais demoram e nossa força é rapidez. Qual insight?", [
            "Destacar o prazo na divulgação",
            "Demorar o mesmo tempo que eles",
            "Baixar a qualidade do serviço",
          ]),
          cards("Um insight sem ação vira o quê?", [
            "Só uma frase",
            "Um lucro",
            "Um cliente",
          ]),
          list("Insight que contradiz o que eu queria. O que fazer?", [
            "Aceitar e ajustar o plano",
            "Trocar os dados da pesquisa",
            "Fingir que não vi o resultado",
          ]),
          list("Como escrever um insight?", [
            "Percebemos que..., por isso vamos...",
            "Achamos que tudo ficou muito bom...",
            "Talvez um dia a gente veja isso...",
          ]),
        ],
      },
      {
        title: "Da análise ao plano",
        summary: [
          "Escolha de 1 a 3 insights e transforme em ações.",
          "5W2H: o quê, por quê, quem, quando, onde, como e quanto custa.",
          "Marque uma data para rever.",
        ],
        questions: [
          list("O que é o 5W2H?", [
            "Perguntas para montar um plano",
            "Fórmula que calcula o lucro",
            "Endereço de um site de vendas",
          ]),
          cards('No 5W2H, o que é "Who"?', [
            "Quem faz",
            "Onde faz",
            "Por que faz",
          ]),
          cards('No 5W2H, o que é "When"?', ["Quando", "Quem", "Quanto custa"]),
          cards('No 5W2H, o que é "How much"?', [
            "Quanto custa",
            "Como faz",
            "Onde faz",
          ]),
          cards('No 5W2H, o que é "Why"?', ["Por quê", "O quê", "Quem"]),
          cards(
            "O que falta neste plano?\nO quê: criar página\nQuem: Bia\nComo: ferramenta grátis",
            ["O prazo", "O responsável", "A tarefa"],
          ),
          cards("Quantos insights levar para a ação?", [
            "De 1 a 3",
            "Todos os 40",
            "Nenhum",
          ]),
          cards("Folheto custa R$ 0,50. São 200. Quanto gastar?", [
            "R$ 100",
            "R$ 250",
            "R$ 400",
          ]),
          list("A data chegou e a ação não foi feita. O que fazer?", [
            "Entender o motivo e replanejar",
            "Fingir que foi feita no prazo",
            "Culpar quem faltou à reunião",
          ]),
          list("Por que marcar uma revisão?", [
            "Ver o que funcionou e corrigir",
            "Cumprir uma regra da escola",
            "Achar alguém para demitir",
          ]),
        ],
      },
    ],
  },
  {
    title: "Unidade 17 · Público-alvo e empatia",
    description: "Aulas 36 e 37",
    goal: "Definir para quem é o negócio e aprender a olhar com os olhos do cliente.",
    lessons: [
      {
        title: "O que é público-alvo",
        summary: [
          "Público-alvo: grupo de pessoas para quem o negócio é feito.",
          "Dados: idade, renda, lugar, profissão, hábitos e interesses.",
          '"Todo mundo" não é público-alvo.',
        ],
        questions: [
          list("O que é público-alvo?", [
            "Grupo para quem se faz o negócio",
            "Todas as pessoas da cidade",
            "Quem já trabalha na empresa",
          ]),
          list('Por que "todo mundo" não serve?', [
            "A mensagem não fala com ninguém",
            "É gente de menos para vender",
            "É proibido anunciar para todos",
          ]),
          list("Qual definição é melhor?", [
            "Jovens de 15 a 18 que vão de ônibus à escola",
            "Pessoas que gostam de coisas boas",
            "Quem tiver interesse em comprar",
          ]),
          cards("Idade e renda são dados de que tipo?", [
            "Demográficos",
            "De humor",
            "De estoque",
          ]),
          cards("Morar em Sobral é dado de que tipo?", [
            "Geográfico",
            "De estoque",
            "De humor",
          ]),
          cards("Gostar de esportes e de vida saudável é dado de que tipo?", [
            "De comportamento",
            "Geográfico",
            "Legal",
          ]),
          list("Quem usa e quem paga podem ser diferentes?", [
            "Sim, como criança e pais",
            "Não, é sempre a mesma pessoa",
            "Não, a lei proíbe",
          ]),
          list("Brinquedo: quem usa é a criança. Com quem falar também?", [
            "Com os pais",
            "Com os fabricantes",
            "Com o carteiro",
          ]),
          list("Definir o público impede vender a outros?", [
            "Não, só dá foco",
            "Sim, por contrato",
            "Sim, para sempre",
          ]),
          list("Onde anunciar para idosos do bairro?", [
            "Rádio local e igreja",
            "Só em jogo on-line",
            "Só em inglês",
          ]),
        ],
      },
      {
        title: "Descobrir o seu público",
        summary: [
          "Quem tem o problema com mais força? Quem já compra algo parecido?",
          "Pesquise: formulário, entrevista, conversa na loja e dados do IBGE.",
          "Comece por um grupo e amplie depois.",
        ],
        questions: [
          list("Qual pergunta ajuda a achar o público?", [
            "Quem sofre mais com o problema?",
            "Quem é a pessoa mais bonita?",
            "Quem mora mais longe daqui?",
          ]),
          list("Por onde começar?", [
            "Por um grupo bem definido",
            "Pelo Brasil inteiro",
            "Por quem não tem o problema",
          ]),
          list("Formulário com 60 perguntas. O que ocorre?", [
            "Muitos desistem no meio",
            "Todos respondem felizes",
            "A pesquisa melhora",
          ]),
          list("Qual pergunta de formulário é boa?", [
            "Quantas vezes você compra lanche por semana?",
            "Você também ama o nosso lanche delicioso?",
            "Lanche e suco são bons e baratos?",
          ]),
          cards('"Você ama nosso lanche delicioso?" Qual é o defeito?', [
            "Induz a resposta",
            "É longa demais",
            "Não tem número",
          ]),
          list("Pesquisou só na sua sala. Vale para a escola toda?", [
            "Não, falta ouvir outras turmas",
            "Sim, todos os alunos são iguais",
            "Sim, se a sala for grande",
          ]),
          cards("Qual faixa mais compra?\n13-14: 10\n15-16: 45\n17-18: 25", [
            "15-16",
            "17-18",
            "13-14",
          ]),
          cards("40 dos 80 que responderam compram toda semana. Quanto é?", [
            "50%",
            "40%",
            "80%",
          ]),
          list(
            "Os dados mostram outro público, não o imaginado. O que fazer?",
            [
              "Seguir os dados",
              "Seguir o palpite",
              "Pesquisar até concordarem",
            ],
          ),
          list("Precisa do CPF na pesquisa de lanches?", [
            "Não, peça só o necessário",
            "Sim, sempre",
            "Sim, para dar brinde",
          ]),
        ],
      },
      {
        title: "Empatia com o cliente",
        summary: [
          "Empatia: entender o que o outro vive, sem julgar.",
          "Mapa de empatia: o que vê, ouve, pensa e sente, fala e faz, dores e ganhos.",
          "Vá ao lugar dele, faça a fila, use o serviço.",
        ],
        questions: [
          list("O que é empatia?", [
            "Entender o que o outro vive",
            "Ter pena de quem reclama",
            "Concordar com tudo sempre",
          ]),
          list("O que o mapa de empatia mostra?", [
            "O que vê, ouve, sente e faz",
            "O caminho mais curto até a loja",
            "O preço de cada item vendido",
          ]),
          cards('"Ele ouve dos amigos que é caro." Em que parte entra?', [
            "Ouve",
            "Vê",
            "Fala e faz",
          ]),
          cards('"Tem medo de não dar conta." Em que parte entra?', [
            "Pensa e sente",
            "Vê",
            "Ouve",
          ]),
          cards('"Reclama da fila no grupo da família." Em que parte entra?', [
            "Fala e faz",
            "Ouve",
            "Vê",
          ]),
          list("Como sentir a dor de quem usa cadeira de rodas na loja?", [
            "Ir com a pessoa e observar",
            "Imaginar sentado na sala",
            "Ler a lei de trânsito",
          ]),
          list('"Eu não teria esse problema." O que há de errado?', [
            "Você não é o cliente",
            "Você está certo",
            "O cliente exagera",
          ]),
          list("Um cliente bravo reclama. Qual é o primeiro passo?", [
            "Ouvir até o fim",
            "Explicar que ele errou",
            "Desligar",
          ]),
          list('O que são os "ganhos" no mapa?', [
            "O que a pessoa quer alcançar",
            "O lucro da empresa",
            "O salário do vendedor",
          ]),
          cards("Ouvir e não mudar nada é empatia completa?", [
            "Não, falta agir",
            "Sim, ouvir basta",
            "Sim, se sorrir",
          ]),
        ],
      },
    ],
  },
  {
    title: "Unidade 18 · Persona e revisão",
    description: "Aulas 38 a 40",
    goal: "Criar a persona do projeto e revisar todas as ferramentas.",
    lessons: [
      {
        title: "Perfil do cliente e persona",
        summary: [
          "Perfil do cliente: características do grupo que mais combina com o negócio.",
          "Persona: personagem fictício, com nome e história, que representa esse grupo.",
          "Público-alvo é o grupo. Persona é alguém desse grupo.",
        ],
        questions: [
          list("O que é persona?", [
            "Personagem que representa o cliente",
            "Cliente real com foto e CPF",
            "Ator da propaganda",
          ]),
          list("Qual é a diferença para público-alvo?", [
            "Persona é uma pessoa, público é o grupo",
            "Persona é maior que o público",
            "São iguais em tudo",
          ]),
          cards('"Mulheres de 30 a 45, do bairro." O que é?', [
            "Público-alvo",
            "Persona",
            "Concorrente",
          ]),
          cards(
            '"Carla, 34, manicure, atende em casa e perde clientes." O que é?',
            ["Persona", "Público-alvo", "Macroambiente"],
          ),
          list("Persona é inventada do nada?", [
            "Não, vem de pesquisa",
            "Sim, quanto mais livre melhor",
            "Sim, pelo líder",
          ]),
          list("O que é perfil do cliente ideal?", [
            "Quem mais ganha com a solução",
            "Quem reclama mais do preço",
            "Quem mora mais longe da loja",
          ]),
          list("Para que serve a persona?", [
            "Lembrar para quem decidimos",
            "Enfeitar a parede da sala",
            "Substituir o vendedor",
          ]),
          list('"A Carla usaria isso?" Por que a pergunta ajuda?', [
            "Traz o cliente para a decisão",
            "Encerra a conversa mais rápido",
            "Agrada quem manda no grupo",
          ]),
          cards("Quantas personas no começo?", ["1 a 3", "20", "Nenhuma"]),
          list("Persona pode ter preconceito embutido?", [
            "Sim, por isso baseie em dados",
            "Não, ela é apenas um desenho",
            "Não, se todos acharem graça",
          ]),
        ],
      },
      {
        title: "O que a persona tem",
        summary: [
          "Nome, idade, ocupação, rotina, objetivos, dores, onde se informa e uma frase.",
          "Ponha só o que ajuda a decidir.",
          "Use foto livre ou desenho, nunca a de alguém sem permissão.",
        ],
        questions: [
          list("O que não pode faltar na persona?", [
            "Objetivos e dores",
            "Número do sapato",
            "Senha do celular",
          ]),
          list("Por que saber onde ela se informa?", [
            "Para divulgar no lugar certo",
            "Para seguir a pessoa na internet",
            "Para vender os dados dela",
          ]),
          list("Por que incluir a rotina?", [
            "Mostra quando o problema aparece",
            "Completa o espaço vazio da página",
            "Conta o tamanho da casa dela",
          ]),
          list("O que é a frase da persona?", [
            "Fala que resume o que ela sente",
            "Slogan oficial da nossa empresa",
            "Verso de uma música famosa",
          ]),
          list("Qual frase combina com a dor da agenda?", [
            '"Vivo esquecendo quem marcou."',
            '"Amo o azul do céu."',
            '"Meu time ganhou ontem."',
          ]),
          list('"Gosta de pizza" na persona de um app de estudos. Vale?', [
            "Não, não ajuda a decidir",
            "Sim, é essencial",
            "Sim, por ser verdade",
          ]),
          list(
            "Qual é a dor?\nNome: Seu Zé, 58\nVende fruta na feira\nQuer: renda estável\nJoga fora 1/3 da fruta",
            [
              "Perde parte da fruta",
              "Tem 58 anos de idade",
              "Quer ter renda estável",
            ],
          ),
          list(
            "Qual é o objetivo?\nNome: Seu Zé, 58\nVende fruta na feira\nQuer: renda estável\nJoga fora 1/3 da fruta",
            ["Ter renda estável", "Vender na feira", "Jogar fruta fora"],
          ),
          cards("Seu Zé compra 90 kg e perde 1/3. Quanto perde?", [
            "30 kg",
            "60 kg",
            "13 kg",
          ]),
          list("De quem pode ser a foto?", [
            "De banco livre de imagens",
            "De um aluno, sem avisar",
            "De um famoso qualquer",
          ]),
        ],
      },
      {
        title: "Construir a persona do projeto",
        summary: [
          "1. Reveja as entrevistas. 2. Ache o que se repete. 3. Escreva. 4. Confira com clientes.",
          "Atualize quando aprender algo novo.",
          'Teste: alguém do público diz "sou eu!"?',
        ],
        questions: [
          list("Para criar a persona, qual é o primeiro passo?", [
            "Rever as entrevistas",
            "Escolher um nome bonito",
            "Desenhar o rosto",
          ]),
          list("O que procurar nas entrevistas?", [
            "Padrões que se repetem",
            "A história mais triste",
            "O maior texto",
          ]),
          list("8 de 10 citam falta de tempo. Isso entra?", [
            "Sim, é um padrão",
            "Não, são só 8",
            "Não, tempo é comum",
          ]),
          list("Só 1 citou medo de cachorro. Isso entra?", [
            "Não, é caso isolado",
            "Sim, com destaque",
            "Sim, como dor principal",
          ]),
          list("Como validar a persona?", [
            "Mostrar a pessoas do público",
            "Fazer votação só no grupo",
            "Mostrar ao dono do rival",
          ]),
          list('O público diz "não sou assim". O que fazer?', [
            "Rever a persona",
            "Rever o público à força",
            "Ignorar",
          ]),
          list("A persona ajuda a escolher o quê?", [
            "Linguagem, canal e preço",
            "Só a foto que vai no cartaz",
            "Só o nome da loja",
          ]),
          cards("Persona usa pouco o celular. Qual canal evitar como único?", [
            "Aplicativo",
            "Rádio",
            "Conversa na loja",
          ]),
          list("Grupo criou a persona igual a si mesmo. Qual é o risco?", [
            "Fazer para si, não para o cliente",
            "Economizar tempo demais no projeto",
            "Vender o dobro do que produz",
          ]),
          list("Quando atualizar?", [
            "Quando surgirem dados novos",
            "Nunca",
            "Só ao trocar de sócio",
          ]),
        ],
      },
      {
        title: "Apresentar o projeto",
        summary: [
          "Pitch: apresentação curta que mostra problema, público, solução, diferencial e próximo passo.",
          "Comece por uma história da persona.",
          "Treine o tempo: de 3 a 5 minutos.",
        ],
        questions: [
          list("O que é um pitch?", [
            "Apresentação curta do projeto",
            "Contrato assinado pelos sócios",
            "Tipo de empréstimo rápido",
          ]),
          list("Como começar bem?", [
            "Com a história da persona",
            "Com o preço do produto",
            "Pedindo desculpas",
          ]),
          list("O que não pode faltar no pitch?", [
            "Problema e solução",
            "A árvore da família",
            "O histórico do Wi-Fi",
          ]),
          cards("Quanto tempo costuma durar?", [
            "De 3 a 5 minutos",
            "2 horas",
            "5 segundos",
          ]),
          list("Qual pedido é claro no fim?", [
            "Queremos testar com 20 famílias",
            "Queremos tudo que puderem",
            "É isso, acabou",
          ]),
          list("Slide com 200 palavras. O que fazer?", [
            "Deixar só o essencial",
            "Diminuir a letra",
            "Ler tudo em voz alta",
          ]),
          list("Pergunta difícil do professor. Qual resposta é boa?", [
            "Não sabemos ainda, vamos pesquisar",
            "Isso não interessa agora, próxima pergunta",
            "Claro que sim, temos 1 milhão de clientes",
          ]),
          list("Que dado convence mais?", [
            "24 de 30 pais citaram a fila",
            "Todo mundo reclama da fila",
            "Eu detesto fila",
          ]),
          list("Quem deve treinar?", [
            "Todos que vão falar",
            "Só o mais tímido",
            "Ninguém, sai natural",
          ]),
          list("Recebeu críticas. O que fazer?", [
            "Anotar e melhorar",
            "Discutir com a banca",
            "Desistir",
          ]),
        ],
      },
      {
        title: "Revisão: qual ferramenta usar?",
        summary: [
          "Criar: brainstorming, mapa mental, SCAMPER. Problema: entrevista, árvore, matriz.",
          "Mercado: PESTEL, concorrentes, SWOT, CSD. Cliente: público-alvo, empatia, persona.",
          "No próximo módulo, essas respostas viram o negócio.",
        ],
        questions: [
          cards("Gerar muitas ideias em grupo. Qual ferramenta?", [
            "Brainstorming",
            "PESTEL",
            "Persona",
          ]),
          list("Ver causas e efeitos. Qual ferramenta?", [
            "Árvore do problema",
            "Mapa de empatia",
            "Card sorting aberto",
          ]),
          list("Escolher a dor a atacar. Qual ferramenta?", [
            "Matriz Necessidade x Importância",
            "Análise de concorrentes",
            "Mapa mental do problema",
          ]),
          cards("Analisar leis, economia e tecnologia. Qual ferramenta?", [
            "PESTEL",
            "Persona",
            "SCAMPER",
          ]),
          cards("Reunir forças e ameaças. Qual ferramenta?", [
            "SWOT",
            "CSD",
            "Brainstorming",
          ]),
          list("Separar o que sei do que acho. Qual ferramenta?", [
            "Matriz CSD",
            "Árvore do problema",
            "PESTEL",
          ]),
          cards("Representar o cliente em um personagem. Qual ferramenta?", [
            "Persona",
            "Público-alvo",
            "SWOT",
          ]),
          cards(
            "Organizar a busca pelo problema e pela solução. Qual processo?",
            ["Duplo Diamante", "Fluxo de caixa", "MEI"],
          ),
          list("Qual sequência faz sentido?", [
            "Ouvir, definir o problema, criar, testar",
            "Criar, vender, ouvir, definir o problema",
            "Testar, criar, definir o problema, ouvir",
          ]),
          list("O que levar deste módulo?", [
            "Começar pelo problema das pessoas",
            "Começar pelo logotipo e pelo nome",
            "Começar pedindo um empréstimo alto",
          ]),
        ],
      },
    ],
  },
];
