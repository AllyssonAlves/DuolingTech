import { cards, list, type Unit } from "./shared";

export const course = {
  title: "Análise e Projeto de Sistemas",
  imageSrc: "/aps/curso.svg",
};

// Follows the 20 weeks of the subject plan
export const units: Unit[] = [
  {
    title: "Unidade 1 · Introdução à análise de sistemas",
    description: "Aulas 1 a 3",
    goal: "Entender o que é software, por que planejar e quem participa de um projeto.",
    lessons: [
      {
        title: "Análise e desenvolvimento de sistemas",
        summary: [
          "Análise: entender o problema e o que o sistema precisa fazer.",
          "Projeto: decidir como o sistema será construído.",
          "Desenvolvimento: escrever, testar e entregar o sistema.",
        ],
        questions: [
          list("O que a análise busca responder?", [
            "O que o sistema precisa fazer",
            "Qual linguagem é a mais nova",
            "Quanto custa o computador",
          ]),
          list("O que o projeto busca responder?", [
            "Como o sistema será construído",
            "Quem vai comprar o sistema",
            "Por que o cliente reclamou",
          ]),
          list("O que vem antes de programar?", [
            "Entender o problema",
            "Vender o sistema",
            "Treinar os usuários",
          ]),
          list("Quem costuma ligar o cliente à equipe técnica?", [
            "Analista de sistemas",
            "Técnico de redes",
            "Editor de vídeo",
          ]),
          list("O analista precisa mais de qual habilidade?", [
            "Ouvir e perguntar bem",
            "Digitar muito rápido",
            "Desenhar à mão livre",
          ]),
          list("Construir uma casa sem planta lembra o quê?", [
            "Programar sem projeto",
            "Testar sem internet",
            "Vender sem desconto",
          ]),
          list("Em um sistema de cantina, qual pergunta é da análise?", [
            "Quais informações o caixa precisa?",
            "Qual cor terá o código-fonte?",
            "Qual editor o programador usa?",
          ]),
          list("Em um sistema de cantina, qual decisão é do projeto?", [
            "Quais tabelas o banco terá",
            "Se a cantina vende suco",
            "Se o aluno gosta de coxinha",
          ]),
          list("O que é um sistema?", [
            "Partes que trabalham juntas com um objetivo",
            "Um computador que funciona sem parar",
            "Um programa que nunca precisa mudar",
          ]),
          list("Qual destes é um sistema de informação?", [
            "Controle de notas da escola",
            "Uma cadeira com rodinhas",
            "Um cabo de rede novo",
          ]),
        ],
      },
      {
        title: "Conceitos sobre software",
        summary: [
          "Software não é só o programa: inclui dados e documentação.",
          "Software de sistema: Windows, Linux. Aplicativo: editor, jogo, loja.",
          "Software não se desgasta, mas fica ruim com mudanças mal feitas.",
        ],
        questions: [
          list("O que faz parte do software, além do programa?", [
            "Dados e documentação",
            "Mesa e cadeira",
            "Monitor e teclado",
          ]),
          cards("Qual destes é software de sistema?", [
            "Linux",
            "Planilha",
            "Jogo de cartas",
          ]),
          cards("Qual destes é software aplicativo?", [
            "Editor de textos",
            "Windows",
            "Driver de vídeo",
          ]),
          list("O software se desgasta com o uso, como um pneu?", [
            "Não, mas pode piorar com mudanças ruins",
            "Sim, fica lento depois de mil aberturas",
            "Sim, o código se apaga aos poucos",
          ]),
          list("O que é software sob medida?", [
            "Feito para um cliente específico",
            "Vendido igual para todos",
            "Copiado sem licença",
          ]),
          list("O que é software de prateleira?", [
            "Vendido pronto para muitos",
            "Feito para uma só empresa",
            "Guardado em um pen drive",
          ]),
          list("O que é Engenharia de Software?", [
            "Usar método para criar software com qualidade",
            "Montar e consertar computadores e redes",
            "Decorar os comandos de uma linguagem",
          ]),
          list("O programa funciona, mas ninguém sabe mudá-lo. O que falta?", [
            "Documentação e código claro",
            "Um computador mais rápido",
            "Uma tela mais colorida",
          ]),
          list("Qual é uma qualidade importante do software?", [
            "Ser confiável",
            "Ser pesado",
            "Ser difícil de usar",
          ]),
          cards("Fácil de alterar no futuro. Que qualidade é essa?", [
            "Manutenibilidade",
            "Portabilidade",
            "Velocidade",
          ]),
        ],
      },
      {
        title: "A importância da análise",
        summary: [
          "Corrigir um erro no começo é bem mais barato do que depois da entrega.",
          "Planejar e documentar reduz retrabalho e brigas sobre o combinado.",
          "Documentar na medida: o suficiente para entender e manter.",
        ],
        questions: [
          list("Quando é mais barato corrigir um erro?", [
            "Na análise, antes de programar",
            "Depois de entregar ao cliente",
            "Durante a venda do sistema",
          ]),
          list("O que acontece sem uma boa análise?", [
            "O sistema pode não atender o cliente",
            "O sistema fica pronto mais cedo",
            "O computador gasta menos energia",
          ]),
          list("Para que serve a documentação?", [
            "Registrar decisões e facilitar mudanças",
            "Deixar o projeto mais demorado",
            "Substituir os testes do sistema",
          ]),
          list("O programador saiu da empresa. O que ajuda o novo?", [
            "Código claro e documentação",
            "A senha antiga do colega",
            "O tamanho do sistema",
          ]),
          list(
            'O cliente diz: "não foi isso que pedi". O que poderia evitar?',
            [
              "Requisitos escritos e aprovados",
              "Um logotipo mais bonito",
              "Um servidor mais caro",
            ],
          ),
          list("O que é retrabalho?", [
            "Fazer de novo o que já foi feito",
            "Trabalhar em dois projetos",
            "Testar uma vez só",
          ]),
          list("Documentar demais também é problema?", [
            "Sim, toma tempo e ninguém lê",
            "Não, quanto mais melhor",
            "Não, o cliente paga por página",
          ]),
          list("Qual é um benefício do planejamento?", [
            "Prever prazo, custo e riscos",
            "Acabar com todos os erros",
            "Dispensar o cliente",
          ]),
          list("O chefe quer pular a análise para ganhar tempo. O que dizer?", [
            "O tempo volta como correção depois",
            "É verdade, a análise atrasa",
            "Só sistemas grandes precisam",
          ]),
          list("Qual documento ajuda o usuário final?", [
            "Manual de uso",
            "Diagrama de classes",
            "Código-fonte",
          ]),
        ],
      },
      {
        title: "A crise do software",
        summary: [
          "Nos anos 1960 e 1970, projetos estouravam prazo e custo e tinham baixa qualidade.",
          "O termo Engenharia de Software ganhou força em 1968, em uma conferência da OTAN.",
          "Causas: falta de método, requisitos ruins e sistemas cada vez mais complexos.",
        ],
        questions: [
          list("O que foi a crise do software?", [
            "Projetos com atraso, custo alto e falhas",
            "Falta de computadores nas lojas",
            "Proibição de criar programas",
          ]),
          list("Em qual época ela foi percebida?", [
            "Fim dos anos 1960",
            "Começo dos anos 1900",
            "Fim dos anos 2010",
          ]),
          list("O que surgiu como resposta à crise?", [
            "Engenharia de Software",
            "Inteligência Artificial",
            "Redes sociais",
          ]),
          list("Qual era uma causa da crise?", [
            "Falta de método",
            "Excesso de testes",
            "Falta de energia",
          ]),
          cards("Em que ano foi a conferência da OTAN sobre o tema?", [
            "1968",
            "1908",
            "2001",
          ]),
          list("Por que os sistemas ficaram mais difíceis de fazer?", [
            "Cresceram em tamanho e complexidade",
            "Os programadores esqueceram como",
            "As linguagens foram proibidas",
          ]),
          list("Os problemas da crise acabaram totalmente?", [
            "Não, ainda há atrasos e falhas",
            "Sim, nenhum projeto falha hoje",
            "Sim, desde a internet",
          ]),
          list("Qual sinal mostra um projeto em crise?", [
            "Prazo vencido e muitos defeitos",
            "Reuniões curtas e objetivas",
            "Cliente que testa cedo",
          ]),
          list("Colocar mais gente em um projeto atrasado sempre resolve?", [
            "Não, pode atrasar ainda mais",
            "Sim, dobra a velocidade",
            "Sim, se forem amigos",
          ]),
          list("Um erro de software pode causar o quê?", [
            "Prejuízo e até risco à vida",
            "Só um incômodo na tela",
            "Nada, sempre tem conserto",
          ]),
        ],
      },
      {
        title: "Stakeholders: as pessoas do projeto",
        summary: [
          "Stakeholder é toda pessoa ou grupo interessado ou afetado pelo projeto.",
          "Cliente: paga ou contrata. Usuário: usa. Podem ser pessoas diferentes.",
          "Equipe: gerente, analista, desenvolvedor, testador, designer.",
        ],
        questions: [
          list("O que é um stakeholder?", [
            "Quem tem interesse ou é afetado",
            "Só quem escreve o código",
            "Só o dono da empresa",
          ]),
          cards("Quem contrata e paga o sistema?", [
            "Cliente",
            "Testador",
            "Designer",
          ]),
          cards("Quem usa o sistema no dia a dia?", [
            "Usuário",
            "Patrocinador",
            "Analista",
          ]),
          cards("A diretora contrata, a secretária usa. Quem é o usuário?", [
            "A secretária",
            "A diretora",
            "As duas, sempre",
          ]),
          cards("Quem procura defeitos antes da entrega?", [
            "Testador",
            "Cliente",
            "Vendedor",
          ]),
          list("Quem cuida de prazo, custo e equipe?", [
            "Gerente de projeto",
            "Usuário do sistema",
            "Designer de telas",
          ]),
          cards("Quem planeja a aparência e o uso das telas?", [
            "Designer",
            "Gerente",
            "Contador",
          ]),
          list("Sistema de matrícula: quem é stakeholder, mesmo sem usar?", [
            "Os pais dos alunos",
            "O fabricante do mouse",
            "O vizinho da escola",
          ]),
          list("Ouvir só o chefe pode causar o quê?", [
            "Sistema que não serve a quem usa",
            "Projeto mais barato e melhor",
            "Menos reuniões e mais acertos",
          ]),
          list("Dois stakeholders querem coisas opostas. O que fazer?", [
            "Negociar e registrar a decisão",
            "Atender só o que fala mais alto",
            "Fazer as duas sem contar",
          ]),
        ],
      },
      {
        title: "Processamento de dados",
        summary: [
          'Dado: registro solto, como 7,5. Informação: dado com sentido, como "média 7,5: aprovado".',
          "Entrada, processamento, saída e armazenamento.",
          "Dado errado na entrada gera informação errada na saída.",
        ],
        questions: [
          list("O que é um dado?", [
            "Um registro sem contexto",
            "Uma decisão tomada",
            "Um relatório pronto",
          ]),
          list("O que é informação?", [
            "Dado com significado",
            "Dado sem contexto",
            "Dado apagado",
          ]),
          cards('"38" é o quê, sozinho?', ["Dado", "Informação", "Processo"]),
          cards('"Temperatura de 38 graus: febre" é o quê?', [
            "Informação",
            "Dado solto",
            "Entrada",
          ]),
          list("Qual é a ordem do processamento?", [
            "Entrada, processamento, saída",
            "Saída, entrada, processamento",
            "Processamento, saída, entrada",
          ]),
          cards("No boletim, as notas digitadas são o quê?", [
            "Entrada",
            "Saída",
            "Processamento",
          ]),
          cards("No boletim, o cálculo da média é o quê?", [
            "Processamento",
            "Entrada",
            "Saída",
          ]),
          cards('No boletim, "Aprovado" na tela é o quê?', [
            "Saída",
            "Entrada",
            "Armazenamento",
          ]),
          list("Digitaram 95 no lugar de 9,5. O que acontece?", [
            "A média sai errada",
            "O sistema adivinha o certo",
            "A nota é apagada",
          ]),
          cards("Guardar as vendas para consultar depois é o quê?", [
            "Armazenamento",
            "Entrada",
            "Saída",
          ]),
        ],
      },
    ],
  },
  {
    title: "Unidade 2 · Ciclo de vida de sistemas",
    description: "Aulas 4 a 6",
    goal: "Conhecer as fases de um sistema e o fluxo sequencial.",
    lessons: [
      {
        title: "O ciclo de vida",
        summary: [
          "Ciclo de vida: do nascimento da ideia até o sistema sair de uso.",
          "Fases comuns: requisitos, projeto, implementação, testes, implantação e manutenção.",
          "A manutenção costuma ser a fase mais longa.",
        ],
        questions: [
          list("O que é o ciclo de vida de um sistema?", [
            "As fases, da ideia até a aposentadoria",
            "O tempo que ele fica ligado por dia",
            "O número de anos de garantia",
          ]),
          cards("Qual fase vem primeiro?", [
            "Requisitos",
            "Testes",
            "Implantação",
          ]),
          cards("Em qual fase se escreve o código?", [
            "Implementação",
            "Requisitos",
            "Manutenção",
          ]),
          cards("Em qual fase o sistema é colocado em uso?", [
            "Implantação",
            "Projeto",
            "Requisitos",
          ]),
          cards("Qual fase costuma durar mais?", [
            "Manutenção",
            "Requisitos",
            "Implantação",
          ]),
          cards("Em qual fase se procuram os defeitos?", [
            "Testes",
            "Projeto",
            "Requisitos",
          ]),
          list("Um sistema antigo é desligado e trocado. Que etapa é essa?", [
            "Fim do ciclo de vida",
            "Começo dos testes",
            "Fase de requisitos",
          ]),
          cards("Complete a ordem.\nRequisitos → Projeto →\n______ → Testes", [
            "Implementação",
            "Implantação",
            "Manutenção",
          ]),
          cards("O que vem logo depois da implantação?", [
            "Manutenção",
            "Requisitos",
            "Projeto",
          ]),
          list("Por que dividir em fases?", [
            "Para organizar e controlar o trabalho",
            "Para cobrar por cada fase",
            "Para cada fase ter um dono só",
          ]),
        ],
      },
      {
        title: "Cada fase por dentro",
        summary: [
          "Cada fase recebe algo, trabalha e entrega um resultado.",
          "Requisitos entregam a lista do que fazer. Projeto entrega modelos e telas.",
          "Testes entregam a lista de defeitos. Implantação inclui treinar os usuários.",
        ],
        questions: [
          list("O que a fase de requisitos entrega?", [
            "A lista do que o sistema deve fazer",
            "O programa instalado e em uso",
            "A lista de defeitos encontrados",
          ]),
          list("O que a fase de projeto entrega?", [
            "Modelos, telas e estrutura do banco",
            "O sistema instalado no cliente",
            "A lista de defeitos corrigidos",
          ]),
          list("O que a implementação entrega?", [
            "O código funcionando",
            "A entrevista com o cliente",
            "O manual do usuário antigo",
          ]),
          list("O que os testes entregam?", [
            "Defeitos encontrados",
            "A lista de clientes",
            "O logotipo",
          ]),
          cards("Treinar a secretária para usar o sistema é qual fase?", [
            "Implantação",
            "Requisitos",
            "Implementação",
          ]),
          cards("Desenhar a tela de login no papel é qual fase?", [
            "Projeto",
            "Testes",
            "Manutenção",
          ]),
          cards("Entrevistar o dono da loja é qual fase?", [
            "Requisitos",
            "Implementação",
            "Implantação",
          ]),
          list("A lei mudou e o sistema precisa mudar. Qual fase?", [
            "Manutenção",
            "Requisitos iniciais",
            "Implantação",
          ]),
          cards("Corrigir um erro depois da entrega é qual manutenção?", [
            "Corretiva",
            "Adaptativa",
            "Evolutiva",
          ]),
          cards("Mudar o sistema para um novo Windows é qual manutenção?", [
            "Adaptativa",
            "Corretiva",
            "Preventiva",
          ]),
        ],
      },
      {
        title: "Fluxo sequencial",
        summary: [
          "Uma fase só começa quando a anterior termina.",
          "Bom quando os requisitos são claros e não vão mudar.",
          "Fraqueza: o cliente só vê o sistema no fim.",
        ],
        questions: [
          list("Como funciona o fluxo sequencial?", [
            "Uma fase depois da outra",
            "Todas as fases juntas",
            "Fases em qualquer ordem",
          ]),
          list("Quando ele funciona bem?", [
            "Requisitos claros e estáveis",
            "Cliente que muda de ideia sempre",
            "Projeto cheio de dúvidas",
          ]),
          list("Qual é a principal fraqueza do sequencial?", [
            "O cliente vê o resultado tarde",
            "O cliente testa toda semana",
            "Não existe fase de testes",
          ]),
          cards("Uma fila de montagem de carros lembra o quê?", [
            "Fluxo sequencial",
            "Fluxo evolutivo",
            "Fluxo iterativo",
          ]),
          list("Erro de requisito achado nos testes. O que ocorre?", [
            "É preciso voltar fases, com custo alto",
            "Basta corrigir o texto, sem custo",
            "O teste resolve o problema sozinho",
          ]),
          cards(
            "Qual figura representa esse fluxo?\nA: 1 → 2 → 3 → 4\nB: 1 → 2 → 1 → 2 → 3",
            ["A", "B", "Nenhuma"],
          ),
          list("Qual é uma vantagem do sequencial?", [
            "Fácil de entender e controlar",
            "Aceita mudança a toda hora",
            "Entrega uma parte por dia",
          ]),
          list(
            "Trocar um sistema por outro igual, em nova linguagem. Combina?",
            [
              "Sim, os requisitos já são conhecidos",
              "Não, é preciso criar um protótipo",
              "Não, sequencial só serve para jogos",
            ],
          ),
          list("Um aplicativo inovador, sem nada parecido. Combina?", [
            "Não, há muita incerteza",
            "Sim, inovação pede sequência",
            "Sim, o cliente já sabe tudo",
          ]),
          list("O que não pode faltar entre uma fase e outra?", [
            "Aprovar o que foi entregue",
            "Trocar toda a equipe",
            "Apagar a fase anterior",
          ]),
        ],
      },
      {
        title: "Praticar o ciclo de vida",
        summary: [
          "Leia o caso, descubra a fase e pense no próximo passo.",
          "Pular fase costuma gerar retrabalho.",
          "Toda mudança tem custo: avalie antes de aceitar.",
        ],
        questions: [
          cards(
            "A equipe já sabe o que fazer e vai desenhar o banco. Qual fase?",
            ["Projeto", "Requisitos", "Testes"],
          ),
          list("O sistema está pronto, mas ninguém testou. O que fazer?", [
            "Testar antes de implantar",
            "Implantar e esperar reclamar",
            "Escrever outro sistema",
          ]),
          cards("A equipe programa sem falar com o cliente. Qual fase pulou?", [
            "Requisitos",
            "Implantação",
            "Manutenção",
          ]),
          list(
            "O sistema está em uso há 3 anos e ganhou um relatório novo. Que fase?",
            ["Manutenção", "Requisitos iniciais", "Implementação inicial"],
          ),
          list("Os usuários não sabem usar o sistema novo. O que falhou?", [
            "O treinamento na implantação",
            "A escolha da linguagem",
            "O desenho do banco",
          ]),
          list("No meio do projeto, o cliente pede algo novo. O que fazer?", [
            "Avaliar prazo e custo e decidir juntos",
            "Aceitar e não contar para ninguém",
            "Recusar, porque o projeto já começou",
          ]),
          cards('Qual fase responde "está certo?"', [
            "Testes",
            "Requisitos",
            "Projeto",
          ]),
          cards('Qual fase responde "o que precisa ser feito?"', [
            "Requisitos",
            "Testes",
            "Implantação",
          ]),
          list("O teste achou 12 defeitos. Qual é o próximo passo?", [
            "Corrigir e testar de novo",
            "Entregar com a lista",
            "Esconder os menores",
          ]),
          list("Qual destas é a ordem certa?", [
            "Entender, projetar, programar, testar",
            "Programar, testar, entender, projetar",
            "Testar, programar, projetar, entender",
          ]),
        ],
      },
    ],
  },
  {
    title: "Unidade 3 · Iterativo, incremental e evolutivo",
    description: "Aulas 7 a 9",
    goal: "Diferenciar os fluxos que entregam e melhoram o sistema aos poucos.",
    lessons: [
      {
        title: "Fluxo iterativo",
        summary: [
          "Iterar é repetir: volta-se às fases para melhorar o que já existe.",
          "Cada volta corrige e refina.",
          "É como fazer um rascunho, revisar e reescrever.",
        ],
        questions: [
          list("O que é iterar?", [
            "Repetir para melhorar",
            "Entregar uma única vez",
            "Dividir a equipe",
          ]),
          list("Qual comparação explica o iterativo?", [
            "Revisar e reescrever um texto",
            "Montar uma fila de carros",
            "Ler um livro uma vez",
          ]),
          list("O que muda de uma volta para outra?", [
            "O sistema fica mais refinado",
            "O sistema recomeça do zero",
            "A equipe troca de cliente",
          ]),
          list("Qual é uma vantagem do iterativo?", [
            "Corrigir o rumo cedo",
            "Não precisar de cliente",
            "Nunca ter erros",
          ]),
          list("Qual é um risco do iterativo?", [
            "Repetir sem saber quando parar",
            "Entregar só no fim, sem ver",
            "Não poder voltar atrás",
          ]),
          cards(
            "Qual figura representa o iterativo?\nA: 1 → 2 → 3 → fim\nB: 1 → 2 → 3 → volta ao 1",
            ["B", "A", "Nenhuma"],
          ),
          cards(
            "A tela de busca foi feita, testada e refeita melhor. O que é isso?",
            ["Uma iteração", "Uma implantação", "Um requisito"],
          ),
          list("O que ajuda a decidir o que melhorar?", [
            "O retorno de quem usou",
            "A cor preferida da equipe",
            "O dia da semana",
          ]),
          list("O que definir antes de cada volta?", [
            "O objetivo da volta",
            "O nome do servidor",
            "O preço do teclado",
          ]),
          list("Iterar significa que a primeira versão foi um fracasso?", [
            "Não, ela serviu para aprender",
            "Sim, nada foi aproveitado",
            "Sim, foi perda de tempo",
          ]),
        ],
      },
      {
        title: "Fluxo incremental",
        summary: [
          "Incremento é um pedaço novo, pronto para usar.",
          "O sistema cresce por partes: primeiro o cadastro, depois as vendas, depois os relatórios.",
          "O mais importante vem primeiro.",
        ],
        questions: [
          list("O que é um incremento?", [
            "Uma parte nova que já funciona",
            "Um defeito que voltou a aparecer",
            "Um aumento no preço do projeto",
          ]),
          list("Como o sistema cresce no incremental?", [
            "Por partes entregues",
            "Tudo de uma vez",
            "Sem ordem nenhuma",
          ]),
          list("O que entregar primeiro?", [
            "O que tem mais valor para o cliente",
            "O que é mais bonito",
            "O que é mais fácil de esconder",
          ]),
          cards("Montar uma casa cômodo por cômodo lembra o quê?", [
            "Incremental",
            "Sequencial",
            "Aleatório",
          ]),
          cards(
            "Loja: 1ª entrega cadastro, 2ª vendas, 3ª relatórios. Qual fluxo?",
            ["Incremental", "Sequencial puro", "Nenhum"],
          ),
          list("Qual é uma vantagem do incremental?", [
            "O cliente usa algo mais cedo",
            "O cliente espera até o fim",
            "Dispensa os testes",
          ]),
          list("Qual é um cuidado no incremental?", [
            "As partes precisam se encaixar",
            "As partes devem ser secretas",
            "Cada parte ter outra linguagem",
          ]),
          list("O dinheiro acabou depois da 2ª entrega. O que o cliente tem?", [
            "Duas partes funcionando",
            "Só os documentos do projeto",
            "O sistema completo",
          ]),
          list("O que testar a cada nova parte?", [
            "A parte nova e as antigas",
            "Só a parte nova",
            "Só a primeira parte",
          ]),
          list("Meia roda de carro é um incremento útil?", [
            "Não, precisa funcionar para o usuário",
            "Sim, qualquer pedaço já tem valor",
            "Sim, o resto vem na próxima entrega",
          ]),
        ],
      },
      {
        title: "Fluxo evolutivo",
        summary: [
          "O sistema evolui em versões, conforme se aprende com o uso.",
          "No começo não se sabe tudo, e tudo bem.",
          "Cada versão é mais completa do que a anterior.",
        ],
        questions: [
          list("O que caracteriza o fluxo evolutivo?", [
            "Versões que crescem com o aprendizado",
            "Uma versão única e final",
            "Fases sem retorno do usuário",
          ]),
          list("Quando o evolutivo combina?", [
            "Quando o cliente ainda descobre o que quer",
            "Quando tudo já está definido em lei",
            "Quando não haverá mudanças",
          ]),
          cards(
            "Um app lança a versão 1, ouve os usuários e lança a 2. Qual fluxo?",
            ["Evolutivo", "Sequencial", "Em cascata"],
          ),
          cards("Qual modelo costuma ser classificado como evolutivo?", [
            "Espiral",
            "Cascata",
            "Modelo em V",
          ]),
          list("Qual é um risco do evolutivo?", [
            "O código ficar bagunçado",
            "O sistema nunca mudar",
            "O usuário não opinar",
          ]),
          list("Como evitar que o código vire bagunça?", [
            "Reorganizar o código a cada versão",
            "Proibir que o usuário opine",
            "Lançar só uma versão por ano",
          ]),
          list("O que guia a próxima versão?", [
            "O uso real e o retorno",
            "A opinião de quem não usa",
            "A sorte",
          ]),
          list(
            "O contrato exige preço fechado no início. Qual é a dificuldade?",
            [
              "O tamanho final é incerto",
              "Não há versões suficientes",
              "O usuário não pode testar",
            ],
          ),
          list("Aplicativos de celular costumam seguir qual ideia?", [
            "Evoluir em versões",
            "Uma entrega para sempre",
            "Nunca atualizar",
          ]),
          list("O que registrar em cada versão?", [
            "O que mudou e por quê",
            "Só o número da versão",
            "O nome do servidor",
          ]),
        ],
      },
      {
        title: "Comparar os fluxos",
        summary: [
          "Sequencial: uma passada. Iterativo: repete e melhora.",
          "Incremental: acrescenta partes. Evolutivo: versões que aprendem com o uso.",
          "Muitos projetos combinam iterativo e incremental.",
        ],
        questions: [
          cards('"Refazer melhor" combina com qual?', [
            "Iterativo",
            "Incremental",
            "Sequencial",
          ]),
          cards('"Acrescentar mais uma parte" combina com qual?', [
            "Incremental",
            "Iterativo",
            "Sequencial",
          ]),
          cards('"Uma fase de cada vez, sem voltar" combina com qual?', [
            "Sequencial",
            "Iterativo",
            "Evolutivo",
          ]),
          cards('"Versão 1, 2, 3, conforme o uso" combina com qual?', [
            "Evolutivo",
            "Sequencial",
            "Nenhum",
          ]),
          cards(
            "Pintar um quadro inteiro em rascunho e detalhar aos poucos. O que é?",
            ["Iterativo", "Incremental", "Sequencial"],
          ),
          cards("Pintar um quadro pronto, canto por canto. O que é?", [
            "Incremental",
            "Iterativo",
            "Evolutivo",
          ]),
          list("Entregar partes e também refinar as antigas. O que é?", [
            "Iterativo e incremental",
            "Sequencial e em cascata",
            "Só incremental",
          ]),
          cards(
            "Sistema de votação com regras fixas por lei. Qual combina mais?",
            ["Sequencial", "Evolutivo", "Sem processo"],
          ),
          cards(
            "Rede social nova, sem certeza do público. Qual combina mais?",
            ["Evolutivo", "Sequencial", "Sem processo"],
          ),
          cards(
            "O cliente quer usar algo em 1 mês e o resto depois. Qual combina?",
            ["Incremental", "Sequencial", "Cascata"],
          ),
        ],
      },
    ],
  },
  {
    title: "Unidade 4 · Cascata e modelo em V",
    description: "Aulas 10 a 12",
    goal: "Conhecer os modelos mais tradicionais e ligar cada fase ao seu teste.",
    lessons: [
      {
        title: "O que é um modelo de processo",
        summary: [
          "Modelo de processo é um guia: quais atividades, em que ordem e quem faz.",
          "Não existe um modelo melhor para tudo.",
          "A escolha depende de requisitos, prazo, risco, equipe e cliente.",
        ],
        questions: [
          list("O que é um modelo de processo de software?", [
            "Um guia de atividades e ordem",
            "Um computador da equipe",
            "Uma linguagem de programação",
          ]),
          list("Existe um modelo melhor para todos os projetos?", [
            "Não, depende do projeto",
            "Sim, o mais recente",
            "Sim, o cascata",
          ]),
          list("O que pesa na escolha do modelo?", [
            "Requisitos, risco e equipe",
            "Cor do logotipo e nome",
            "Marca dos computadores",
          ]),
          list("Trabalhar sem nenhum processo costuma causar o quê?", [
            "Confusão e retrabalho",
            "Entrega sempre no prazo",
            "Código sem defeitos",
          ]),
          cards("Qual destes é um modelo de processo?", [
            "Espiral",
            "Python",
            "Planilha",
          ]),
          list("Atividades presentes em todo modelo são quais?", [
            "Entender, projetar, construir e testar",
            "Vender, comprar, alugar e trocar",
            "Pintar, colar, cortar e medir",
          ]),
          list("Pode adaptar um modelo à equipe?", [
            "Sim, com cuidado",
            "Não, é proibido",
            "Só empresas grandes",
          ]),
          list("Processo muito pesado em equipe de 2 pessoas causa o quê?", [
            "Burocracia sem ganho",
            "Mais velocidade",
            "Menos documentos",
          ]),
          list("Uma receita de bolo parece com o modelo por quê?", [
            "Tem passos e ordem",
            "Tem açúcar",
            "É feita em casa",
          ]),
          cards("Quem deve conhecer o processo?", [
            "Toda a equipe",
            "Só o gerente",
            "Só o cliente",
          ]),
        ],
      },
      {
        title: "Modelo em cascata",
        summary: [
          "O mais antigo: requisitos, projeto, implementação, testes, implantação e manutenção.",
          "Cada fase desce para a próxima, como água em uma cascata.",
          "Forte em documentação. Fraco para mudanças.",
        ],
        questions: [
          list("Por que o nome cascata?", [
            "As fases descem uma após a outra",
            "O projeto usa muita água",
            "As fases sobem ao começo",
          ]),
          cards("Qual fase vem depois do projeto?", [
            "Implementação",
            "Requisitos",
            "Manutenção",
          ]),
          list("O cascata é forte em quê?", [
            "Documentação e controle",
            "Mudanças no meio do caminho",
            "Entregas a cada semana",
          ]),
          list("O cascata é fraco em quê?", [
            "Aceitar mudanças tardias",
            "Ter fases definidas",
            "Gerar documentos",
          ]),
          cards("Quando o cliente vê o sistema funcionando?", [
            "Perto do fim",
            "Toda semana",
            "No primeiro dia",
          ]),
          list("Qual projeto combina com cascata?", [
            "Requisitos fixos e conhecidos",
            "Ideia nova e incerta",
            "Cliente que muda sempre",
          ]),
          list(
            "Está na fase de testes e surgiu um requisito novo. O que ocorre?",
            ["Voltar custa caro", "É de graça", "Não faz diferença"],
          ),
          cards("O cascata segue qual fluxo?", [
            "Sequencial",
            "Evolutivo",
            "Iterativo",
          ]),
          cards(
            "Complete a cascata.\nRequisitos\n  ↓\nProjeto\n  ↓\n______\n  ↓\nTestes",
            ["Implementação", "Manutenção", "Implantação"],
          ),
          list("O que fazer antes de passar de fase?", [
            "Revisar e aprovar os documentos",
            "Trocar as pessoas da equipe",
            "Apagar o que foi feito antes",
          ]),
        ],
      },
      {
        title: "Modelo em V",
        summary: [
          "É uma variação do cascata que liga cada fase a um tipo de teste.",
          "Lado esquerdo: planejar. Ponta: código. Lado direito: testar.",
          "Os testes são planejados desde o começo.",
        ],
        questions: [
          cards("O modelo em V é variação de qual?", [
            "Cascata",
            "Scrum",
            "Kanban",
          ]),
          cards("O que fica na ponta do V?", [
            "O código",
            "O contrato",
            "A manutenção",
          ]),
          cards("O que há no lado direito do V?", [
            "Testes",
            "Entrevistas",
            "Vendas",
          ]),
          list("O que há no lado esquerdo do V?", [
            "Planejamento e projeto",
            "Defeitos corrigidos",
            "Treinamento",
          ]),
          list("Qual é a grande ideia do modelo?", [
            "Ligar cada fase a um teste",
            "Fazer tudo em um dia",
            "Nunca documentar",
          ]),
          list("Quando os testes são planejados?", [
            "Junto com cada fase",
            "Só no último dia",
            "Depois da entrega",
          ]),
          list("Para que tipo de sistema o V combina?", [
            "Os que exigem muita segurança",
            "Os que mudam todo dia",
            "Os feitos por brincadeira",
          ]),
          list(
            "Um equipamento médico precisa de software. O V ajuda por quê?",
            [
              "Verifica cada nível com rigor",
              "Permite entregar sem testar",
              "Aceita mudança toda semana",
            ],
          ),
          list("Qual fraqueza o V herda do cascata?", [
            "Pouca flexibilidade",
            "Falta de testes",
            "Falta de fases",
          ]),
          cards("Qual lado sobe no desenho?", [
            "O dos testes",
            "O dos requisitos",
            "O do contrato",
          ]),
        ],
      },
      {
        title: "Os testes do V",
        summary: [
          "Unidade: uma parte pequena. Integração: partes juntas.",
          "Sistema: tudo completo. Aceitação: o cliente confere se atende.",
          "Requisitos ↔ aceitação. Código ↔ unidade.",
        ],
        questions: [
          cards("Testar só a função que soma é qual teste?", [
            "Unidade",
            "Aceitação",
            "Sistema",
          ]),
          cards("Testar se o cadastro conversa com o banco é qual teste?", [
            "Integração",
            "Unidade",
            "Aceitação",
          ]),
          cards("O cliente confere se era isso que pediu. Qual teste?", [
            "Aceitação",
            "Unidade",
            "Integração",
          ]),
          cards("Testar o sistema completo, com desempenho. Qual teste?", [
            "Sistema",
            "Unidade",
            "Aceitação",
          ]),
          cards("Os requisitos se ligam a qual teste?", [
            "Aceitação",
            "Unidade",
            "Integração",
          ]),
          list("Qual é a ordem, do menor ao maior?", [
            "Unidade, integração, sistema",
            "Sistema, integração, unidade",
            "Integração, unidade, sistema",
          ]),
          cards(
            "Peças testadas sozinhas funcionam, juntas não. Qual teste acha isso?",
            ["Integração", "Unidade", "Nenhum"],
          ),
          list("Quem participa mais do teste de aceitação?", [
            "O cliente ou usuário",
            "Só o programador",
            "Só o fornecedor",
          ]),
          cards(
            "Complete a ligação do V.\nRequisitos ↔ Aceitação\nProjeto detalhado ↔ ______",
            ["Unidade", "Venda", "Aceitação"],
          ),
          list("Passou em todos os testes. O sistema não tem defeito algum?", [
            "Não dá para garantir",
            "Sim, é certeza",
            "Sim, para sempre",
          ]),
        ],
      },
    ],
  },
  {
    title: "Unidade 5 · Espiral e prototipação",
    description: "Aulas 13 a 15",
    goal: "Tratar riscos cedo e usar protótipos para descobrir o que o cliente quer.",
    lessons: [
      {
        title: "Modelo espiral",
        summary: [
          "Criado por Barry Boehm, nos anos 1980. Junta o controle do cascata com a repetição.",
          "Cada volta: definir objetivos, analisar riscos, desenvolver e testar, planejar a próxima.",
          "A cada volta, o sistema cresce.",
        ],
        questions: [
          cards("Quem criou o modelo espiral?", [
            "Barry Boehm",
            "Bill Gates",
            "Alan Turing",
          ]),
          list("Qual é o destaque do espiral?", [
            "Análise de riscos",
            "Falta de planejamento",
            "Entrega única",
          ]),
          list("O que acontece a cada volta?", [
            "O sistema cresce e os riscos são revistos",
            "O projeto volta ao início sem aproveitar nada",
            "A equipe e o cliente são trocados",
          ]),
          list("O que vem logo depois dos objetivos?", [
            "Análise de riscos",
            "Entrega ao cliente",
            "Manutenção",
          ]),
          list("O que se faz no fim da volta?", [
            "Avaliar e planejar a próxima",
            "Encerrar o contrato do projeto",
            "Apagar o que foi construído",
          ]),
          list("Para que projetos o espiral combina?", [
            "Grandes e com muito risco",
            "Pequenos e com pouco risco",
            "Simples e já conhecidos",
          ]),
          list("Qual é uma desvantagem do espiral?", [
            "Exige experiência em riscos",
            "Não permite voltar a uma fase",
            "Não prevê nenhum teste",
          ]),
          cards("O espiral segue qual fluxo?", [
            "Evolutivo",
            "Sequencial puro",
            "Nenhum",
          ]),
          list(
            "Um risco muito grave foi achado na 2ª volta. O que pode ocorrer?",
            [
              "O projeto ser revisto ou cancelado",
              "O risco ser anotado e esquecido",
              "A equipe pular para a entrega",
            ],
          ),
          list("O que o espiral pega do cascata?", [
            "O controle das fases",
            "A entrega só no fim",
            "A falta de retorno",
          ]),
        ],
      },
      {
        title: "Análise de riscos",
        summary: [
          "Risco é algo que pode acontecer e atrapalhar o projeto.",
          "Avalie a chance e o impacto. Trate primeiro os que têm os dois altos.",
          "Respostas: evitar, reduzir, transferir ou aceitar.",
        ],
        questions: [
          list("O que é um risco?", [
            "Algo incerto que pode atrapalhar",
            "Um erro que já aconteceu",
            "Uma tarefa concluída",
          ]),
          cards("O que avaliar em um risco?", [
            "Chance e impacto",
            "Cor e tamanho",
            "Nome e idade",
          ]),
          list("Qual risco tratar primeiro?", [
            "Chance alta e impacto alto",
            "Chance baixa e impacto baixo",
            "O último da lista",
          ]),
          list("Só uma pessoa conhece o sistema. Qual é o risco?", [
            "Ela sair e o projeto parar",
            "O código ficar curto",
            "O cliente elogiar",
          ]),
          list("Como reduzir esse risco?", [
            "Dividir o conhecimento com outros",
            "Pedir que ela trabalhe mais horas",
            "Esperar que ela não saia",
          ]),
          cards("Contratar um seguro é qual resposta?", [
            "Transferir",
            "Evitar",
            "Ignorar",
          ]),
          cards("Desistir da tecnologia desconhecida é qual resposta?", [
            "Evitar",
            "Aceitar",
            "Transferir",
          ]),
          list("Fazer backup todo dia é qual resposta?", [
            "Reduzir o impacto",
            "Transferir o risco",
            "Aumentar a chance",
          ]),
          list("O risco é pequeno e tratar custa caro. O que fazer?", [
            "Aceitar e acompanhar",
            "Gastar tudo com ele",
            "Esconder da equipe",
          ]),
          list("Quando rever os riscos?", [
            "Durante todo o projeto",
            "Só na reunião final",
            "Só depois do problema",
          ]),
        ],
      },
      {
        title: "Prototipação",
        summary: [
          "Protótipo é uma versão simples, feita para aprender e validar.",
          "Ciclo: ouvir, criar rápido, mostrar, ajustar.",
          "Ajuda quando o cliente não sabe explicar o que quer.",
        ],
        questions: [
          list("O que é um protótipo?", [
            "Uma versão simples para validar ideias",
            "O sistema final, pronto para vender",
            "Um documento com todos os requisitos",
          ]),
          list("Quando a prototipação ajuda mais?", [
            "O cliente não sabe explicar o que quer",
            "O sistema já está em uso há anos",
            "Não há tela nem usuário",
          ]),
          list("Qual é a ordem da prototipação?", [
            "Ouvir, criar, mostrar, ajustar",
            "Mostrar, ouvir, vender, parar",
            "Criar, esconder, entregar, cobrar",
          ]),
          list("Qual é o maior ganho da prototipação?", [
            "Descobrir enganos cedo",
            "Pular os testes",
            "Dispensar o cliente",
          ]),
          list("O cliente viu o protótipo e quer usar já. O que dizer?", [
            "É um modelo, ainda falta construir",
            "Pode usar, já está tudo pronto",
            "Só pode usar depois de um ano",
          ]),
          list("Por que não caprichar demais no primeiro?", [
            "Ele pode mudar muito",
            "O cliente não vai ver",
            "É proibido usar cor",
          ]),
          list("Qual pergunta fazer ao mostrar?", [
            "O que falta ou atrapalha aqui?",
            "Ficou lindo, não ficou?",
            "Podemos encerrar o projeto?",
          ]),
          list("Papel e lápis servem para protótipo?", [
            "Sim, é rápido e barato",
            "Não, só programa serve",
            "Não, é falta de respeito",
          ]),
          list("Quem deve testar o protótipo?", [
            "Quem vai usar o sistema",
            "Só quem desenhou",
            "Só o dono da gráfica",
          ]),
          list("O protótipo substitui os requisitos escritos?", [
            "Não, ele ajuda a descobri-los",
            "Sim, a tela já diz tudo",
            "Sim, se o cliente gostar",
          ]),
        ],
      },
      {
        title: "Tipos de protótipo",
        summary: [
          "Baixa fidelidade: rascunho no papel. Alta fidelidade: parecido com o final.",
          "Descartável: serve para aprender e é jogado fora. Evolutivo: vai virando o sistema.",
          "Figma é uma ferramenta muito usada para telas.",
        ],
        questions: [
          cards("Rascunho no papel é qual fidelidade?", [
            "Baixa",
            "Alta",
            "Final",
          ]),
          cards("Tela clicável, com cores reais, é qual fidelidade?", [
            "Alta",
            "Baixa",
            "Nenhuma",
          ]),
          cards("Feito só para aprender e depois jogado fora. Qual tipo?", [
            "Descartável",
            "Evolutivo",
            "Definitivo",
          ]),
          cards("Vai sendo melhorado até virar o sistema. Qual tipo?", [
            "Evolutivo",
            "Descartável",
            "De papel",
          ]),
          cards("Qual ferramenta serve para desenhar telas?", [
            "Figma",
            "Excel",
            "WinRAR",
          ]),
          cards("Primeira conversa, muitas dúvidas. Qual usar?", [
            "Baixa fidelidade",
            "Alta fidelidade",
            "O sistema pronto",
          ]),
          list("Testar se o botão é fácil de achar. Qual ajuda mais?", [
            "Protótipo clicável",
            "Lista de requisitos",
            "Contrato",
          ]),
          list("Qual é o risco do evolutivo?", [
            "Código feito às pressas virar o final",
            "O cliente nunca ver nenhuma tela",
            "O protótipo ser jogado fora",
          ]),
          list("O que é wireframe?", [
            "Esboço da posição dos elementos",
            "Tela final com fotos e cores",
            "Código que cria os botões",
          ]),
          list(
            "Desenhar 3 opções de tela no papel leva 10 minutos. Vale a pena?",
            [
              "Sim, compara ideias cedo",
              "Não, confunde a equipe",
              "Não, papel não vale nada",
            ],
          ),
        ],
      },
    ],
  },
  {
    title: "Unidade 6 · Escolher e planejar o processo",
    description: "Aulas 16 a 21",
    goal: "Praticar: comparar modelos, escolher para cada caso e planejar o trabalho.",
    lessons: [
      {
        title: "Comparar os modelos",
        summary: [
          "Cascata: requisitos fixos. V: segurança e testes. Espiral: risco alto. Prototipação: dúvidas sobre o que fazer.",
          "Compare por: mudança, risco, tamanho e participação do cliente.",
          "Dá para combinar: protótipo no começo de um cascata, por exemplo.",
        ],
        questions: [
          cards("Qual modelo destaca os riscos?", [
            "Espiral",
            "Cascata",
            "Modelo em V",
          ]),
          cards("Qual modelo destaca os testes por fase?", [
            "Modelo em V",
            "Prototipação",
            "Espiral",
          ]),
          cards("Qual modelo destaca telas para validar?", [
            "Prototipação",
            "Cascata",
            "Modelo em V",
          ]),
          cards("Qual modelo pede requisitos bem definidos?", [
            "Cascata",
            "Prototipação",
            "Espiral",
          ]),
          cards("Qual aceita melhor a mudança?", [
            "Prototipação",
            "Cascata",
            "Modelo em V",
          ]),
          cards("Qual é o mais simples de explicar?", [
            "Cascata",
            "Espiral",
            "RUP",
          ]),
          list("Dá para usar um protótipo dentro do cascata?", [
            "Sim, na fase de requisitos",
            "Não, os modelos não se misturam",
            "Só depois da entrega",
          ]),
          list("Qual é o critério menos útil na escolha?", [
            "O modelo da moda",
            "O risco do projeto",
            "A clareza dos requisitos",
          ]),
          cards("Cliente presente toda semana favorece qual?", [
            "Prototipação",
            "Cascata puro",
            "Nenhum",
          ]),
          list("O que cascata e V têm em comum?", [
            "Fluxo sequencial",
            "Entrega semanal",
            "Falta de documentos",
          ]),
        ],
      },
      {
        title: "Escolher para cada caso",
        summary: [
          "Leia o caso e marque: os requisitos são claros? há risco? o cliente participa?",
          "Justifique a escolha com fatos do caso.",
          "Mais de uma resposta pode funcionar, mas uma costuma combinar mais.",
        ],
        questions: [
          cards(
            "Folha de pagamento, com regras fixas em lei. O que combina mais?",
            ["Cascata", "Prototipação", "Sem processo"],
          ),
          cards("Freio de avião controlado por software. O que combina mais?", [
            "Modelo em V",
            "Prototipação",
            "Sem processo",
          ]),
          cards(
            "Sistema de banco enorme, com tecnologia nova e cara. O que combina mais?",
            ["Espiral", "Sem processo", "Rascunho único"],
          ),
          cards(
            "Dono de salão que não sabe dizer o que quer. O que combina mais?",
            ["Prototipação", "Cascata puro", "Modelo em V"],
          ),
          list("Qual fato justifica o espiral?", [
            "Risco alto e projeto grande",
            "Equipe pequena e prazo curto",
            "Requisitos simples e fixos",
          ]),
          list("Qual fato justifica a prototipação?", [
            "Requisitos confusos",
            "Requisitos fixos em lei",
            "Cliente que nunca aparece",
          ]),
          list("Qual fato justifica o cascata?", [
            "Requisitos estáveis e conhecidos",
            "Cliente que muda de ideia sempre",
            "Muita dúvida sobre as telas",
          ]),
          list(
            "Site de uma página para a feira da escola. Precisa de espiral?",
            [
              "Não, é pequeno e simples",
              "Sim, todo site precisa",
              "Sim, por causa do risco",
            ],
          ),
          list('"Escolhi porque é famoso." É boa justificativa?', [
            "Não, falta ligar ao projeto",
            "Sim, fama é qualidade",
            "Sim, o cliente gosta",
          ]),
          list("Já começou e viu que o modelo não serve. O que fazer?", [
            "Rever e ajustar com a equipe",
            "Seguir igual até o fim do prazo",
            "Abandonar qualquer processo",
          ]),
        ],
      },
      {
        title: "Escopo, prazo e custo",
        summary: [
          "Escopo: o que será feito. Prazo: quando. Custo: quanto.",
          "Mudar um mexe nos outros.",
          "Divida o trabalho em tarefas pequenas para estimar melhor.",
        ],
        questions: [
          list("O que é escopo?", [
            "O que será e o que não será feito",
            "O valor que o cliente vai pagar",
            "A data marcada para a entrega",
          ]),
          list("O cliente pediu mais funções no mesmo prazo. O que muda?", [
            "O custo ou a qualidade",
            "Nada muda",
            "O nome do projeto",
          ]),
          list("O que ajuda a estimar melhor?", [
            "Dividir em tarefas pequenas",
            "Chutar um número redondo",
            "Copiar o prazo do vizinho",
          ]),
          cards("Uma tarefa de 3 dias começa na segunda. Quando termina?", [
            "Quarta",
            "Quinta",
            "Sexta",
          ]),
          cards("3 tarefas seguidas: 2, 4 e 3 dias. Quanto tempo no total?", [
            "9 dias",
            "4 dias",
            "24 dias",
          ]),
          cards(
            "Tarefas A (5 dias) e B (3 dias), ao mesmo tempo. Quando acabam as duas?",
            ["Em 5 dias", "Em 8 dias", "Em 3 dias"],
          ),
          list("Fazer mais do que o combinado, sem controle, é o quê?", [
            "Escopo que cresce sem controle",
            "Um presente sem custo ao cliente",
            "Uma entrega antes do prazo",
          ]),
          cards("Qual gráfico mostra tarefas no tempo?", [
            "Gantt",
            "Pizza",
            "Dispersão",
          ]),
          list("Deixar uma folga no prazo serve para quê?", [
            "Absorver imprevistos",
            "Descansar no fim",
            "Enganar o cliente",
          ]),
          list("O que escrever para evitar brigas sobre o escopo?", [
            "O que está fora do projeto",
            "Só o que já está pronto",
            "O nome dos programadores",
          ]),
        ],
      },
      {
        title: "Papéis e comunicação na equipe",
        summary: [
          "Cada tarefa precisa de um responsável.",
          "Reunião boa tem pauta, tempo e decisões anotadas.",
          "Problema avisado cedo é mais fácil de resolver.",
        ],
        questions: [
          list("O que toda tarefa precisa ter?", [
            "Um responsável e um prazo",
            "Dois chefes e um nome",
            "Uma cor e um símbolo",
          ]),
          list("O que toda reunião deve gerar?", [
            "Decisões anotadas",
            "Fotos da equipe",
            "Mais reuniões",
          ]),
          list("Você vai atrasar. Quando avisar?", [
            "Assim que perceber",
            "No dia da entrega",
            "Quando perguntarem",
          ]),
          list("Duas pessoas fizeram a mesma tarefa. O que faltou?", [
            "Comunicação",
            "Internet",
            "Documentos em papel",
          ]),
          list("O que é pauta?", [
            "Lista de assuntos da reunião",
            "Resumo das decisões tomadas",
            "Lista de quem faltou",
          ]),
          list("O cliente pediu uma mudança pelo corredor. O que fazer?", [
            "Registrar e avaliar com a equipe",
            "Fazer na hora e não contar",
            "Esquecer",
          ]),
          cards("Qual ferramenta guarda as versões do código?", [
            "Git",
            "Word",
            "Paint",
          ]),
          list("Onde é melhor guardar os documentos do projeto?", [
            "Em local que a equipe acessa",
            "No celular de uma pessoa",
            "Em papéis soltos",
          ]),
          list("Um colega discorda da decisão. O que é saudável?", [
            "Ouvir os motivos e decidir juntos",
            "Pedir que ele não fale mais nisso",
            "Mudar tudo para evitar conflito",
          ]),
          list("Quem deve saber do andamento?", [
            "A equipe e o cliente",
            "Só o programador",
            "Ninguém até o fim",
          ]),
        ],
      },
    ],
  },
  {
    title: "Unidade 7 · RUP e componentes",
    description: "Aulas 22 a 24",
    goal: "Conhecer o processo unificado e o reaproveitamento de componentes.",
    lessons: [
      {
        title: "As fases do RUP",
        summary: [
          "RUP: Rational Unified Process. Iterativo, incremental, guiado por casos de uso.",
          "Quatro fases: Concepção, Elaboração, Construção e Transição.",
          "Concepção: vale a pena? Elaboração: arquitetura e riscos. Construção: fazer. Transição: entregar.",
        ],
        questions: [
          list("O que significa RUP?", [
            "Rational Unified Process",
            "Rapid User Program",
            "Real Update Project",
          ]),
          cards("Quantas fases tem o RUP?", ["4", "2", "9"]),
          cards("Qual é a primeira fase?", [
            "Concepção",
            "Construção",
            "Transição",
          ]),
          cards("Qual fase define a arquitetura e reduz riscos?", [
            "Elaboração",
            "Transição",
            "Construção",
          ]),
          cards("Em qual fase se faz a maior parte do código?", [
            "Construção",
            "Concepção",
            "Transição",
          ]),
          cards("Qual fase entrega o sistema aos usuários?", [
            "Transição",
            "Elaboração",
            "Concepção",
          ]),
          cards('"O projeto vale a pena?" é pergunta de qual fase?', [
            "Concepção",
            "Construção",
            "Transição",
          ]),
          cards("O RUP é guiado por quê?", [
            "Casos de uso",
            "Cores da tela",
            "Número de linhas",
          ]),
          cards(
            "Complete a ordem.\nConcepção → Elaboração →\n______ → Transição",
            ["Construção", "Manutenção", "Prototipação"],
          ),
          list("Cada fase do RUP pode ter o quê?", [
            "Uma ou mais iterações",
            "Exatamente uma iteração",
            "Um único documento",
          ]),
        ],
      },
      {
        title: "As disciplinas do RUP",
        summary: [
          "Disciplinas: requisitos, análise e projeto, implementação, testes, implantação, entre outras.",
          "Elas acontecem em todas as fases, com peso diferente.",
          "É um processo completo: precisa ser adaptado a projetos pequenos.",
        ],
        questions: [
          list("O que é uma disciplina no RUP?", [
            "Um conjunto de atividades relacionadas",
            "Uma das quatro fases do processo",
            "Uma regra de horário da equipe",
          ]),
          cards("Qual destas é uma disciplina do RUP?", [
            "Requisitos",
            "Elaboração",
            "Transição",
          ]),
          cards("Qual destas é uma fase do RUP?", [
            "Construção",
            "Testes",
            "Requisitos",
          ]),
          list("Testes acontecem só na última fase?", [
            "Não, em todas, com peso diferente",
            "Sim, só quando tudo está pronto",
            "Sim, na Transição, uma vez",
          ]),
          list("Em qual fase os requisitos pesam mais?", [
            "No começo do projeto",
            "Só na Transição",
            "Só na Construção",
          ]),
          list("Qual é uma crítica comum ao RUP?", [
            "É pesado para projetos pequenos",
            "Não prevê nenhuma iteração",
            "Não define papéis na equipe",
          ]),
          list("Como usar o RUP em equipe pequena?", [
            "Adaptando e cortando o que não ajuda",
            "Seguindo todos os documentos à risca",
            "Contratando uma pessoa por papel",
          ]),
          cards("Qual linguagem de diagramas combina com o RUP?", [
            "UML",
            "HTML",
            "SQL",
          ]),
          list("O RUP segue qual fluxo?", [
            "Iterativo e incremental",
            "Sequencial, sem repetição",
            "Aleatório, sem fases",
          ]),
          list("Qual é uma qualidade do RUP?", [
            "Papéis e artefatos bem definidos",
            "Falta total de documentação",
            "Entrega feita uma única vez",
          ]),
        ],
      },
      {
        title: "Desenvolvimento baseado em componentes",
        summary: [
          "Componente é uma parte pronta, com função clara, que pode ser reutilizada.",
          "Exemplos: login do Google, mapa, pagamento por Pix.",
          "Interface: o modo combinado de usar o componente.",
        ],
        questions: [
          list("O que é um componente de software?", [
            "Parte pronta e reutilizável",
            "Pessoa que monta o sistema",
            "Erro que aparece sempre",
          ]),
          list("Qual destes é exemplo de componente?", [
            "Mapa pronto dentro do app",
            "Cabo do monitor",
            "Mesa do programador",
          ]),
          list("Qual é a principal vantagem?", [
            "Reaproveitar e ganhar tempo",
            "Escrever tudo do zero",
            "Não precisar testar",
          ]),
          list("O que é a interface de um componente?", [
            "O modo combinado de usá-lo",
            "A cor da tela dele",
            "O código escondido dentro",
          ]),
          cards("Brinquedo de blocos que se encaixam lembra o quê?", [
            "Componentes",
            "Cascata",
            "Requisitos",
          ]),
          list("O que verificar antes de usar um componente?", [
            "Licença, segurança e manutenção",
            "Nome do autor e cidade dele",
            "Quantidade de linhas do código",
          ]),
          list("O componente foi abandonado pelo autor. Qual é o risco?", [
            "Falhas sem correção",
            "Ficar mais rápido",
            "Ganhar versões",
          ]),
          list(
            "Trocar o meio de pagamento mudando só um componente mostra o quê?",
            [
              "Baixa dependência entre partes",
              "Sistema feito em um bloco só",
              "Falta de interface entre partes",
            ],
          ),
          cards("Encaixar o componente no sistema é qual etapa?", [
            "Integração",
            "Entrevista",
            "Concepção",
          ]),
          list("Usar componente pronto dispensa testes?", [
            "Não, é preciso testar a integração",
            "Sim, o fornecedor já testou tudo",
            "Sim, componentes não têm defeitos",
          ]),
        ],
      },
      {
        title: "Revisar os modelos tradicionais",
        summary: [
          "Cascata, V, espiral, prototipação, RUP e componentes.",
          "Pergunte: qual é a ideia central de cada um?",
          "A melhor escolha depende do caso.",
        ],
        questions: [
          cards('"Uma fase depois da outra." Qual modelo?', [
            "Cascata",
            "Espiral",
            "RUP",
          ]),
          cards('"Cada fase tem seu teste." Qual modelo?', [
            "Modelo em V",
            "Cascata",
            "Prototipação",
          ]),
          cards('"Cada volta analisa riscos." Qual modelo?', [
            "Espiral",
            "Modelo em V",
            "Cascata",
          ]),
          cards('"Mostrar uma versão simples e ajustar." Qual modelo?', [
            "Prototipação",
            "Cascata",
            "Modelo em V",
          ]),
          cards(
            '"Concepção, Elaboração, Construção, Transição." Qual modelo?',
            ["RUP", "Espiral", "Cascata"],
          ),
          cards('"Montar com partes prontas." Qual abordagem?', [
            "Componentes",
            "Cascata",
            "Modelo em V",
          ]),
          cards("Qual destes não é modelo de processo?", [
            "UML",
            "RUP",
            "Espiral",
          ]),
          list("O que RUP e espiral têm em comum?", [
            "Repetem ciclos",
            "Entregam só no fim",
            "Não têm fases",
          ]),
          list(
            "Sistema de escola com pagamento por Pix pronto de terceiros. O que foi usado?",
            ["Um componente", "Um risco", "Um protótipo de papel"],
          ),
          list("Qual pergunta ajuda a escolher o modelo?", [
            "Os requisitos vão mudar muito?",
            "Qual nome é mais bonito?",
            "Qual é o mais antigo?",
          ]),
        ],
      },
    ],
  },
  {
    title: "Unidade 8 · Processos ágeis, TDD e XP",
    description: "Aulas 25 a 27",
    goal: "Entender o pensamento ágil e as práticas de TDD e XP.",
    lessons: [
      {
        title: "O Manifesto Ágil",
        summary: [
          "Criado em 2001, por 17 profissionais. Tem 4 valores e 12 princípios.",
          "Valoriza pessoas, software funcionando, colaboração com o cliente e resposta a mudanças.",
          'Não diz "sem documentos" nem "sem plano": diz o que pesa mais.',
        ],
        questions: [
          cards("Em que ano o Manifesto Ágil foi escrito?", [
            "2001",
            "1968",
            "2015",
          ]),
          cards("Quantos valores ele tem?", ["4", "12", "7"]),
          cards("Quantos princípios ele tem?", ["12", "4", "20"]),
          list("Pessoas e interações valem mais que o quê?", [
            "Processos e ferramentas",
            "Clientes e usuários",
            "Software que funciona",
          ]),
          list("Software funcionando vale mais que o quê?", [
            "Documentação extensa",
            "Colaboração do cliente",
            "Pessoas da equipe",
          ]),
          list("Colaboração com o cliente vale mais que o quê?", [
            "Negociação de contratos",
            "Retorno do usuário",
            "Qualidade",
          ]),
          cards("Responder a mudanças vale mais que o quê?", [
            "Seguir um plano",
            "Ouvir o cliente",
            "Testar o código",
          ]),
          list("Ser ágil é trabalhar sem documentação?", [
            "Não, é documentar o necessário",
            "Sim, documentos são proibidos",
            "Sim, tudo fica só na conversa",
          ]),
          list("Ser ágil é trabalhar com pressa?", [
            "Não, é entregar valor e se adaptar",
            "Sim, é terminar antes de todos",
            "Sim, é cortar testes e reuniões",
          ]),
          list("Com que frequência o ágil busca entregar?", [
            "Em semanas, sempre que possível",
            "Uma vez, no fim do contrato",
            "A cada dois anos, em geral",
          ]),
        ],
      },
      {
        title: "Tradicional ou ágil?",
        summary: [
          "Tradicional: planeja tudo no início e controla as mudanças.",
          "Ágil: planeja aos poucos, entrega cedo e aprende.",
          "Ágil pede cliente presente e equipe que conversa.",
        ],
        questions: [
          cards("Quem planeja quase tudo no início?", [
            "Tradicional",
            "Ágil",
            "Nenhum dos dois",
          ]),
          cards("Quem entrega partes cedo e com frequência?", [
            "Ágil",
            "Tradicional",
            "Nenhum dos dois",
          ]),
          list("O que o ágil precisa do cliente?", [
            "Participação frequente",
            "Só a assinatura no início",
            "Que não opine",
          ]),
          cards("Requisitos que mudam toda semana. O que combina?", [
            "Ágil",
            "Tradicional",
            "Sem processo",
          ]),
          cards(
            "Obra pública com escopo fechado em contrato. O que combina mais?",
            ["Tradicional", "Ágil puro", "Sem processo"],
          ),
          list("No ágil, a mudança é vista como?", [
            "Parte normal do trabalho",
            "Erro de quem fez o pedido",
            "Motivo para cancelar",
          ]),
          list("Qual é o tamanho comum de uma equipe ágil?", [
            "Pequena, até umas 10 pessoas",
            "Grande, com mais de 100 pessoas",
            "Uma pessoa para cada tarefa",
          ]),
          cards("Empresas podem misturar os dois?", [
            "Sim, é comum",
            "Não, é proibido",
            "Só com licença",
          ]),
          list("A equipe ágil não conversa com o cliente. O que se perde?", [
            "O retorno que guia o projeto",
            "O papel dos documentos",
            "O nome da equipe",
          ]),
          list("O que é entregar valor?", [
            "Algo que ajuda o usuário de verdade",
            "Escrever o maior número de linhas",
            "Cobrar mais caro pelo mesmo sistema",
          ]),
        ],
      },
      {
        title: "TDD: testar primeiro",
        summary: [
          "Test Driven Development: desenvolvimento guiado por testes.",
          "Ciclo: vermelho (teste falha), verde (código mínimo passa), refatorar (melhorar sem mudar o que faz).",
          "O teste vem antes do código.",
        ],
        questions: [
          list("O que significa TDD?", [
            "Desenvolvimento guiado por testes",
            "Teste depois da entrega",
            "Tempo de desenvolvimento diário",
          ]),
          cards("O que se escreve primeiro no TDD?", [
            "O teste",
            "O código",
            "O manual",
          ]),
          list("Qual é a ordem do ciclo do TDD?", [
            "Vermelho, verde, refatorar",
            "Verde, vermelho, entregar",
            "Refatorar, verde, vermelho",
          ]),
          list("O que é o vermelho?", [
            "O teste ainda falha",
            "O código está perfeito",
            "O servidor caiu",
          ]),
          list("O que é o verde?", [
            "O teste passa",
            "O teste falha",
            "O teste foi apagado",
          ]),
          list("O que é refatorar?", [
            "Melhorar o código sem mudar o resultado",
            "Trocar a linguagem do sistema",
            "Acrescentar uma função nova",
          ]),
          list("No verde, quanto código escrever?", [
            "O mínimo para passar",
            "O sistema inteiro",
            "O dobro do necessário",
          ]),
          list("Qual é um ganho do TDD?", [
            "Mudar o código com mais segurança",
            "Dispensar o testador para sempre",
            "Eliminar os requisitos",
          ]),
          list("Qual é uma dificuldade no começo do TDD?", [
            "Mudar o hábito e gastar mais tempo",
            "Não poder mudar o código depois",
            "Precisar de dois computadores",
          ]),
          cards(
            "Em que passo do TDD estamos?\nteste: soma(2, 3) deve dar 5\nresultado: função não existe",
            ["Vermelho", "Verde", "Refatorar"],
          ),
        ],
      },
      {
        title: "XP: valores",
        summary: [
          "Extreme Programming, criado por Kent Beck.",
          "Valores: comunicação, simplicidade, feedback, coragem e respeito.",
          "Leva boas práticas ao extremo: se testar é bom, teste o tempo todo.",
        ],
        questions: [
          list("O que significa XP?", [
            "Extreme Programming",
            "Expert Project",
            "Extra Performance",
          ]),
          cards("Quem criou o XP?", [
            "Kent Beck",
            "Barry Boehm",
            "Tim Berners-Lee",
          ]),
          cards("Qual destes é um valor do XP?", [
            "Simplicidade",
            "Burocracia",
            "Segredo",
          ]),
          cards("Quantos valores são citados no XP?", ["5", "2", "12"]),
          cards('"Fazer o que é preciso agora, sem exagero." Qual valor?', [
            "Simplicidade",
            "Coragem",
            "Respeito",
          ]),
          cards('"Mostrar cedo e ouvir a opinião." Qual valor?', [
            "Feedback",
            "Simplicidade",
            "Respeito",
          ]),
          cards('"Jogar fora um código ruim e refazer." Qual valor?', [
            "Coragem",
            "Feedback",
            "Silêncio",
          ]),
          cards('"Conversar todo dia com a equipe." Qual valor?', [
            "Comunicação",
            "Coragem",
            "Simplicidade",
          ]),
          cards("Guardar um problema só para si fere qual valor?", [
            "Comunicação",
            "Simplicidade",
            "Nenhum",
          ]),
          cards(
            'Fazer 10 telas "porque um dia pode precisar" fere qual valor?',
            ["Simplicidade", "Respeito", "Feedback"],
          ),
        ],
      },
      {
        title: "XP: práticas",
        summary: [
          "Programação em par: dois no mesmo código. Integração contínua: juntar e testar sempre.",
          "Outras: TDD, refatoração, entregas pequenas, padrão de código, ritmo sustentável.",
          "Cliente presente responde às dúvidas na hora.",
        ],
        questions: [
          list("O que é programação em par?", [
            "Duas pessoas no mesmo código",
            "Dois sistemas iguais",
            "Dois chefes por equipe",
          ]),
          list("Na dupla, o que faz quem não digita?", [
            "Revisa e pensa à frente",
            "Espera a vez calado",
            "Faz outra tarefa",
          ]),
          list("O que é integração contínua?", [
            "Juntar e testar o código sempre",
            "Juntar tudo no último dia",
            "Trabalhar sem parar",
          ]),
          list("O que é ritmo sustentável?", [
            "Evitar horas extras constantes",
            "Trabalhar toda madrugada",
            "Parar toda semana",
          ]),
          list("Para que serve um padrão de código?", [
            "Todos lerem e entenderem",
            "Deixar o código secreto",
            "Dobrar o tamanho",
          ]),
          list("Cliente presente ajuda em quê?", [
            "Tirar dúvidas na hora",
            "Escrever o código",
            "Vigiar a equipe",
          ]),
          list('"O código é de todos" quer dizer o quê?', [
            "Qualquer um pode melhorar",
            "Ninguém é responsável",
            "O código é público na internet",
          ]),
          cards("Entregas pequenas trazem o quê?", [
            "Retorno rápido",
            "Mais atraso",
            "Menos testes",
          ]),
          list("Dois meses sem juntar o código da equipe. O que ocorre?", [
            "Muitos conflitos de uma vez",
            "Tudo se encaixa sozinho",
            "O código some",
          ]),
          list("Qual prática espalha o conhecimento na equipe?", [
            "Programação em par",
            "Trabalhar isolado",
            "Esconder o código",
          ]),
        ],
      },
    ],
  },
  {
    title: "Unidade 9 · Kanban, Scrum e Trello",
    description: "Aulas 28 a 30",
    goal: "Organizar o trabalho com quadros, papéis e ciclos curtos.",
    lessons: [
      {
        title: "Kanban",
        summary: [
          "Quadro com colunas: A fazer, Fazendo, Feito. Cada cartão é uma tarefa.",
          "Limite de trabalho em andamento (WIP): termine antes de começar outra.",
          "Nasceu na Toyota, no Japão. O trabalho é puxado, não empurrado.",
        ],
        questions: [
          list("O que é um quadro Kanban?", [
            "Colunas que mostram o andamento",
            "Tabela com o preço das tarefas",
            "Lista com o nome dos clientes",
          ]),
          cards("O que cada cartão representa?", [
            "Uma tarefa",
            "Uma pessoa",
            "Um computador",
          ]),
          list("Onde nasceu o Kanban?", [
            "Na Toyota, no Japão",
            "Na Microsoft, nos EUA",
            "Na NASA",
          ]),
          list("O que é o limite de WIP?", [
            "Máximo de tarefas em andamento",
            "Mínimo de pessoas na equipe",
            "Prazo final do projeto",
          ]),
          list("Por que limitar as tarefas em andamento?", [
            "Para terminar mais e melhor",
            "Para trabalhar menos horas",
            "Para esconder atrasos",
          ]),
          list('A coluna "Fazendo" tem limite 3 e já há 3. O que fazer?', [
            "Ajudar a terminar uma delas",
            "Começar a quarta mesmo assim",
            "Mudar o limite para 10",
          ]),
          list('Muitos cartões parados em "Teste". O que isso mostra?', [
            "Um gargalo",
            "Um sucesso",
            "Um cartão a menos",
          ]),
          list("Trabalho puxado quer dizer o quê?", [
            "Pega a próxima quando há espaço",
            "Recebe todas as tarefas de uma vez",
            "O chefe entrega sem perguntar",
          ]),
          list("O Kanban exige ciclos de tamanho fixo?", [
            "Não, o fluxo é contínuo",
            "Sim, de duas semanas",
            "Sim, de um mês exato",
          ]),
          cards(
            "Qual tarefa está em andamento?\nA FAZER   | FAZENDO | FEITO\nRelatório | Login   | Cadastro",
            ["Login", "Relatório", "Cadastro"],
          ),
        ],
      },
      {
        title: "Scrum: a equipe",
        summary: [
          "Product Owner (PO): decide o que tem mais valor. Scrum Master: ajuda o Scrum a funcionar.",
          "Developers: constroem o produto.",
          "Time pequeno, em geral até 10 pessoas, que se organiza.",
        ],
        questions: [
          cards("Quem decide a ordem do que será feito?", [
            "Product Owner",
            "Scrum Master",
            "Testador externo",
          ]),
          cards("Quem ajuda a equipe a usar bem o Scrum?", [
            "Scrum Master",
            "Product Owner",
            "Cliente",
          ]),
          cards("Quem constrói o produto?", [
            "Developers",
            "Product Owner",
            "Diretor",
          ]),
          list("O Scrum Master é o chefe que manda?", [
            "Não, ele apoia e remove obstáculos",
            "Sim, ele distribui as tarefas",
            "Sim, ele demite",
          ]),
          cards("Quantos Product Owners por produto?", [
            "1",
            "3",
            "Um por tarefa",
          ]),
          cards(
            "A internet da equipe caiu e trava o trabalho. Quem busca ajuda?",
            ["Scrum Master", "O usuário final", "Ninguém"],
          ),
          list("O cliente quer mudar a prioridade. Com quem falar?", [
            "Product Owner",
            "Qualquer programador",
            "O porteiro",
          ]),
          cards("Quem decide como fazer o trabalho técnico?", [
            "Os Developers",
            "O Product Owner",
            "O patrocinador",
          ]),
          cards("Qual é o tamanho comum do time Scrum?", [
            "Até 10 pessoas",
            "De 50 a 100",
            "Sempre 2",
          ]),
          list("Duas pessoas dão prioridades diferentes. O que está errado?", [
            "O PO deve ser um só",
            "Falta um terceiro PO",
            "Falta um servidor",
          ]),
        ],
      },
      {
        title: "Scrum: os eventos",
        summary: [
          "Sprint: ciclo de até 1 mês. Começa com o Planejamento (Sprint Planning).",
          "Daily: 15 minutos por dia. Review: mostrar o resultado. Retrospectiva: melhorar o jeito de trabalhar.",
          "A próxima Sprint começa logo depois.",
        ],
        questions: [
          list("O que é uma Sprint?", [
            "Ciclo curto que gera resultado",
            "Reunião para dividir as tarefas",
            "Lista do que falta fazer",
          ]),
          cards("Qual é a duração máxima de uma Sprint?", [
            "1 mês",
            "1 dia",
            "1 ano",
          ]),
          cards("Quanto dura a Daily?", ["15 minutos", "2 horas", "1 dia"]),
          cards("Qual evento abre a Sprint?", [
            "Planejamento",
            "Retrospectiva",
            "Review",
          ]),
          cards("Em qual evento se mostra o que ficou pronto?", [
            "Review",
            "Daily",
            "Planejamento",
          ]),
          cards("Em qual evento se discute como melhorar o trabalho?", [
            "Retrospectiva",
            "Review",
            "Planejamento",
          ]),
          list("Para que serve a Daily?", [
            "Acompanhar a meta e ajustar o plano do dia",
            "Mostrar o produto pronto para o cliente",
            "Dar nota ao trabalho de cada pessoa",
          ]),
          cards('"Vamos revisar o código em dupla." De onde saiu essa ideia?', [
            "Da Retrospectiva",
            "Da nota fiscal",
            "Do contrato",
          ]),
          list("Qual é a ordem na Sprint?", [
            "Planejamento, Dailies, Review, Retrospectiva",
            "Review, Planejamento, Retrospectiva, Dailies",
            "Retrospectiva, Review, Dailies, Planejamento",
          ]),
          list("A Daily está durando 1 hora. O que fazer?", [
            "Levar os detalhes para depois",
            "Fazer a Daily uma vez por mês",
            "Deixar só o chefe falar",
          ]),
        ],
      },
      {
        title: "Scrum: os artefatos",
        summary: [
          "Product Backlog: lista ordenada de tudo o que o produto pode ter.",
          "Sprint Backlog: o escolhido para a Sprint, com o plano. Incremento: o que ficou pronto.",
          'Definição de Pronto: o que precisa ser cumprido para dizer "terminou".',
        ],
        questions: [
          list("O que é o Product Backlog?", [
            "Lista ordenada do que o produto precisa",
            "Lista do que cada pessoa fez no dia",
            "Relatório de defeitos do produto",
          ]),
          list("O que é o Sprint Backlog?", [
            "O que será feito nesta Sprint",
            "Tudo o que já foi feito",
            "O contrato do projeto",
          ]),
          list("O que é o incremento?", [
            "Resultado pronto e utilizável",
            "Ideia ainda não discutida",
            "Pessoa nova na equipe",
          ]),
          list("O que é a Definição de Pronto?", [
            "Critérios para dizer que terminou",
            "Data em que o projeto acaba",
            "Lista do que falta começar",
          ]),
          cards("Quem ordena o Product Backlog?", [
            "Product Owner",
            "Scrum Master",
            "Suporte técnico",
          ]),
          list("O que fica no topo do Product Backlog?", [
            "O de maior valor agora",
            "O pedido mais antigo",
            "O mais rápido de fazer",
          ]),
          list("O código está escrito, mas sem teste. Está pronto?", [
            "Não, se a definição pede teste",
            "Sim, código escrito basta",
            "Sim, na sexta-feira",
          ]),
          list("O Product Backlog pode mudar?", [
            "Sim, durante todo o projeto",
            "Não, depois do 1º dia",
            "Só com novo contrato",
          ]),
          list("Surgiu uma ideia nova no meio da Sprint. Onde colocar?", [
            "No Product Backlog",
            "Direto no código",
            "No lixo",
          ]),
          cards("Quem escolhe quanto cabe na Sprint?", [
            "Os Developers",
            "O patrocinador",
            "O usuário",
          ]),
        ],
      },
      {
        title: "Histórias de usuário e estimativas",
        summary: [
          "Modelo: Como [quem], quero [o quê], para [por quê].",
          "Critérios de aceitação dizem quando a história está certa.",
          "Planning Poker: a equipe estima junta, com cartas.",
        ],
        questions: [
          list("Qual é o modelo de uma história de usuário?", [
            "Como..., quero..., para...",
            "Era uma vez...",
            "Se..., então..., senão...",
          ]),
          cards(
            "Quem é o usuário?\nComo aluno,\nquero ver minhas notas,\npara acompanhar meu estudo.",
            ["Aluno", "Notas", "Estudo"],
          ),
          list(
            "Qual é o motivo?\nComo aluno,\nquero ver minhas notas,\npara acompanhar meu estudo.",
            ["Acompanhar o estudo", "Ver as minhas notas", "Entrar como aluno"],
          ),
          list("O que são critérios de aceitação?", [
            "Condições para a história estar certa",
            "Regras para entrar na equipe",
            "Notas dadas pelo chefe",
          ]),
          list("Qual história está melhor escrita?", [
            "Como caixa, quero buscar por nome, para vender rápido",
            "Fazer uma tela de busca com um botão azul bem grande",
            "Como caixa, quero que o sistema seja muito bom",
          ]),
          list("O que é o Planning Poker?", [
            "Estimar em grupo com cartas",
            "Sortear quem faz cada tarefa",
            "Jogar cartas no intervalo",
          ]),
          list("Um diz 2 e outro diz 13. O que fazer?", [
            "Cada um explica e votam de novo",
            "Usar o maior, para garantir",
            "Usar o menor, para agradar",
          ]),
          list("A história é grande demais para a Sprint. O que fazer?", [
            "Dividir em menores",
            "Aumentar a Sprint para 1 ano",
            "Fazer pela metade",
          ]),
          list("Pontos de história medem o quê?", [
            "Tamanho e esforço relativos",
            "Horas exatas de cada pessoa",
            "Número de telas",
          ]),
          cards("A equipe fez 20, 22 e 18 pontos. Quanto planejar agora?", [
            "Cerca de 20",
            "60",
            "5",
          ]),
        ],
      },
      {
        title: "Trello na prática",
        summary: [
          "Quadro, listas e cartões. O cartão tem descrição, checklist, etiqueta, prazo e membros.",
          "Serve para Kanban e para organizar Sprints.",
          "Quadro desatualizado não ajuda ninguém.",
        ],
        questions: [
          list("Quais são as três partes do Trello?", [
            "Quadro, lista e cartão",
            "Pasta, arquivo e página",
            "Linha, coluna e célula",
          ]),
          list("O que cada lista costuma representar?", [
            "Uma etapa do trabalho",
            "Uma pessoa da família",
            "Um arquivo",
          ]),
          list("Onde anotar os passos de uma tarefa?", [
            "Na checklist do cartão",
            "No nome do quadro",
            "Na cor da lista",
          ]),
          list("Para que servem as etiquetas?", [
            "Classificar por cor e tipo",
            "Impedir que movam o cartão",
            "Contar as horas de trabalho",
          ]),
          list("A tarefa começou. O que fazer?", [
            "Mover o cartão para Fazendo",
            "Deixar o cartão em A fazer",
            "Mover o cartão para Feito",
          ]),
          list("Como indicar quem faz a tarefa?", [
            "Adicionar o membro ao cartão",
            "Escrever no quadro branco",
            "Deixar em branco",
          ]),
          list("Qual cartão está melhor?", [
            "Criar tela de login, com e-mail e senha",
            "Fazer aquilo que o cliente pediu ontem",
            "Terminar as coisas do sistema",
          ]),
          list("O quadro não é atualizado há 2 semanas. Qual é o efeito?", [
            "Ninguém sabe a situação real",
            "O projeto anda mais rápido",
            "As tarefas terminam sozinhas",
          ]),
          list("O que pôr no cartão além do título?", [
            "Prazo, responsável e detalhes",
            "A senha do sistema do cliente",
            "Só a cor da etiqueta",
          ]),
          cards("Onde ficam as tarefas ainda não começadas?", [
            "A fazer",
            "Feito",
            "Fazendo",
          ]),
        ],
      },
    ],
  },
  {
    title: "Unidade 10 · RAD e prática ágil",
    description: "Aulas 31 a 36",
    goal: "Conhecer o RAD, comparar os métodos e simular o trabalho em uma Sprint.",
    lessons: [
      {
        title: "RAD: desenvolvimento rápido",
        summary: [
          "Rapid Application Development, de James Martin. Ciclos curtos, muitas vezes de 60 a 90 dias.",
          "Usa protótipos, componentes prontos e usuários participando.",
          "É tradicional na origem, mas tem jeito de ágil.",
        ],
        questions: [
          list("O que significa RAD?", [
            "Desenvolvimento rápido de aplicações",
            "Relatório anual de defeitos",
            "Rede de acesso direto",
          ]),
          cards("Quem popularizou o RAD?", [
            "James Martin",
            "Kent Beck",
            "Steve Jobs",
          ]),
          cards("Qual é a duração típica de um projeto RAD?", [
            "60 a 90 dias",
            "2 dias",
            "5 anos",
          ]),
          list("O que o RAD usa muito?", [
            "Protótipos e componentes",
            "Documentos longos",
            "Uma só entrega anual",
          ]),
          cards("Quem participa bastante no RAD?", [
            "Os usuários",
            "Só o gerente",
            "Ninguém de fora",
          ]),
          list("Qual projeto combina com RAD?", [
            "Cadastro simples, com prazo curto",
            "Controle de usina nuclear",
            "Sistema sem usuário",
          ]),
          list("Quando o RAD não combina?", [
            "Risco técnico muito alto",
            "Prazo curto",
            "Usuário disponível",
          ]),
          list("O que ajuda o RAD a ser rápido?", [
            "Reaproveitar partes prontas",
            "Pular a conversa com o usuário",
            "Trabalhar sem ferramentas",
          ]),
          list("O RAD lembra o ágil por quê?", [
            "Ciclos curtos e retorno do usuário",
            "Contrato fechado e sem mudança",
            "Fases longas e sem cliente",
          ]),
          list("Para acelerar, o RAD divide o sistema como?", [
            "Em módulos feitos por equipes",
            "Em fases que não se repetem",
            "Em documentos por setor",
          ]),
        ],
      },
      {
        title: "Comparar os métodos ágeis",
        summary: [
          "XP: práticas de programação. Scrum: papéis e ciclos. Kanban: fluxo visual.",
          "TDD: técnica de testar primeiro. RAD: velocidade com protótipos.",
          "Dá para combinar: Scrum com quadro Kanban e TDD.",
        ],
        questions: [
          cards("Qual foca nas práticas de programação?", [
            "XP",
            "Kanban",
            "Scrum",
          ]),
          cards("Qual tem Sprint e papéis definidos?", [
            "Scrum",
            "Kanban",
            "TDD",
          ]),
          cards("Qual foca no fluxo e no limite de tarefas?", [
            "Kanban",
            "XP",
            "RAD",
          ]),
          cards("Qual é uma técnica de escrever testes antes?", [
            "TDD",
            "RAD",
            "Kanban",
          ]),
          cards("Qual usa bastante protótipo para ser rápido?", [
            "RAD",
            "TDD",
            "Kanban",
          ]),
          list("Dá para usar Scrum e Kanban juntos?", [
            "Sim, é comum",
            "Não, são rivais",
            "Só em sistemas pequenos",
          ]),
          cards(
            "Equipe de suporte, com pedidos chegando a toda hora. O que combina?",
            ["Kanban", "Cascata", "Modelo em V"],
          ),
          cards(
            "Equipe criando um produto, com metas quinzenais. O que combina?",
            ["Scrum", "Cascata", "Modelo em V"],
          ),
          list("O código quebra a cada mudança. Qual prática ajuda?", [
            "TDD",
            "Reunião mais longa",
            "Mais documentos",
          ]),
          cards("Qual destes não é ágil?", ["Cascata", "Scrum", "XP"]),
        ],
      },
      {
        title: "Simular uma Sprint",
        summary: [
          "Passos: escolher as histórias, dividir em tarefas, trabalhar, mostrar e refletir.",
          "A meta da Sprint resume o que se quer alcançar.",
          "Não mude a meta no meio do caminho.",
        ],
        questions: [
          list("O que definir no começo da Sprint?", [
            "A meta",
            "O próximo chefe",
            "O preço do sistema",
          ]),
          list("Qual é uma boa meta de Sprint?", [
            "O aluno consegue entrar e ver as notas",
            "Trabalhar o máximo de horas possível",
            "Fazer tudo o que está no backlog",
          ]),
          cards(
            "A capacidade é 20 pontos. Quais histórias cabem?\nA = 8, B = 5, C = 13, D = 5",
            ["A, B e D", "A, B e C", "Todas"],
          ),
          list(
            "Faltam 2 dias e uma história não vai ficar pronta. O que fazer?",
            [
              "Avisar o PO e replanejar",
              "Esconder até o fim",
              "Entregar sem testar",
            ],
          ),
          list("A história não terminou na Sprint. Para onde vai?", [
            "Volta ao Product Backlog",
            "Conta como pronta pela metade",
            "É apagada do projeto",
          ]),
          list("Quem deve estar na Review?", [
            "Equipe e interessados",
            "Só o Scrum Master",
            "Ninguém",
          ]),
          list("O cliente não gostou da tela na Review. Isso é ruim?", [
            "Não, é retorno cedo",
            "Sim, o projeto acabou",
            "Sim, alguém será punido",
          ]),
          list("Qual frase é boa na Retrospectiva?", [
            "Vamos testar antes de juntar o código",
            "O João atrasou tudo de novo, como sempre",
            "Está tudo ruim e não tem jeito",
          ]),
          list("Quantas melhorias levar para a próxima Sprint?", [
            "Uma ou duas, bem definidas",
            "Todas as 20 que apareceram",
            "Nenhuma, para não atrasar",
          ]),
          list("Qual pergunta cabe na Daily?", [
            "O que impede a nossa meta?",
            "Quem errou mais ontem?",
            "Quanto custou o lanche?",
          ]),
        ],
      },
      {
        title: "Acompanhar o progresso",
        summary: [
          "Burndown: mostra o trabalho que falta a cada dia.",
          "Linha acima do ideal: atraso. Abaixo: adiantado.",
          "Números servem para conversar, não para punir.",
        ],
        questions: [
          list("O que o gráfico burndown mostra?", [
            "O trabalho que falta",
            "O dinheiro em caixa",
            "O número de clientes",
          ]),
          cards("A linha está acima da ideal. O que indica?", [
            "Atraso",
            "Adiantamento",
            "Fim da Sprint",
          ]),
          list("A linha chegou a zero. O que indica?", [
            "Tudo da Sprint terminou",
            "O projeto foi cancelado",
            "Nenhuma tarefa começou",
          ]),
          cards("Sprint de 10 dias e 40 pontos. Quantos por dia, em média?", [
            "4",
            "40",
            "10",
          ]),
          cards("No dia 5 de 10, faltam 30 de 40 pontos. Como está?", [
            "Atrasada",
            "Adiantada",
            "No ritmo ideal",
          ]),
          cards("No dia 5 de 10, faltam 20 de 40 pontos. Como está?", [
            "No ritmo ideal",
            "Atrasada",
            "Parada",
          ]),
          list("A linha ficou reta por 3 dias. O que pode ser?", [
            "Trabalho travado",
            "Trabalho acelerado",
            "Sprint encerrada",
          ]),
          list("O que fazer ao ver o atraso?", [
            "Conversar e ajustar o plano",
            "Esconder o gráfico do cliente",
            "Cobrar hora extra de todos",
          ]),
          list("Velocidade da equipe é o quê?", [
            "Pontos feitos por Sprint",
            "Rapidez de digitação",
            "Horas extras",
          ]),
          list("Comparar a velocidade de duas equipes é justo?", [
            "Não, cada uma estima do seu jeito",
            "Sim, quem faz mais pontos é melhor",
            "Sim, os pontos são iguais para todos",
          ]),
        ],
      },
    ],
  },
  {
    title: "Unidade 11 · Introdução aos requisitos",
    description: "Aulas 37 a 39",
    goal: "Descobrir o que o sistema precisa ter e separar funcionais de não funcionais.",
    lessons: [
      {
        title: "O que é elicitar requisitos",
        summary: [
          "Requisito é algo que o sistema deve fazer ou uma condição que deve cumprir.",
          "Elicitar é descobrir: perguntar, observar e entender o que nem foi dito.",
          "Etapas: elicitar, analisar, especificar e validar.",
        ],
        questions: [
          list("O que é um requisito?", [
            "O que o sistema deve fazer ou cumprir",
            "O computador onde ele vai rodar",
            "O salário de quem programa",
          ]),
          list("O que é elicitar?", [
            "Descobrir as necessidades",
            "Desenhar as telas finais",
            "Corrigir os defeitos",
          ]),
          list("Qual é a ordem das etapas?", [
            "Elicitar, analisar, especificar, validar",
            "Validar, especificar, elicitar, analisar",
            "Especificar, validar, analisar, elicitar",
          ]),
          list('O cliente disse "quero algo moderno". O que fazer?', [
            "Perguntar o que isso significa",
            'Escrever "moderno" no documento',
            "Escolher a tecnologia mais nova",
          ]),
          list("O usuário esqueceu de contar uma regra. Como descobrir?", [
            "Observar o trabalho dele",
            "Esperar o sistema falhar",
            "Adivinhar pela experiência",
          ]),
          list("Quem são as fontes de requisitos?", [
            "Usuários, documentos e leis",
            "Só quem vai programar",
            "Só quem paga o projeto",
          ]),
          list("Validar um requisito é o quê?", [
            "Conferir com o cliente se está certo",
            "Escrever o requisito em outra língua",
            "Programar o requisito no mesmo dia",
          ]),
          list("Requisito mal entendido causa o quê?", [
            "Sistema que não resolve o problema",
            "Sistema que fica pronto mais cedo",
            "Sistema com menos defeitos",
          ]),
          list(
            "O cliente pediu uma planilha, mas quer controlar o estoque. O que investigar?",
            [
              "O problema por trás do pedido",
              "A versão do programa de planilha",
              "Quantas colunas ele prefere",
            ],
          ),
          list("Qual pergunta revela mais?", [
            "Como você faz isso hoje?",
            "Você quer um sistema bom?",
            "Pode ser azul?",
          ]),
        ],
      },
      {
        title: "Requisitos funcionais",
        summary: [
          "Dizem o que o sistema faz: funções, ações, cálculos.",
          'Modelo: "O sistema deve permitir que [quem] [faça o quê]".',
          "Costumam receber código: RF01, RF02.",
        ],
        questions: [
          list("O que é um requisito funcional?", [
            "Uma função que o sistema oferece",
            "Uma medida de velocidade",
            "Uma exigência de segurança",
          ]),
          list("O que significa RF?", [
            "Requisito funcional",
            "Relatório final",
            "Rede de fibra",
          ]),
          list("Qual destes é funcional?", [
            "Cadastrar aluno",
            "Responder em 2 segundos",
            "Funcionar no Android",
          ]),
          list("Qual destes também é funcional?", [
            "Emitir boletim em PDF",
            "Ser fácil de usar",
            "Ficar no ar 24 horas",
          ]),
          list("Qual está bem escrito?", [
            "O sistema deve permitir que o aluno veja suas notas",
            "O sistema deve ser muito bom para os alunos da escola",
            "Notas dos alunos na tela, bem fácil e rápido",
          ]),
          list("Em uma biblioteca, qual é um RF?", [
            "Registrar empréstimo de livro",
            "Abrir em menos de 2 segundos",
            "Funcionar em qualquer celular",
          ]),
          list('"Calcular a média das notas" é o quê?', [
            "Funcional",
            "Não funcional",
            "Restrição de prazo",
          ]),
          list("Para que serve o código RF01?", [
            "Localizar e citar o requisito",
            "Mostrar quem é o autor",
            "Dizer quanto ele custa",
          ]),
          list(
            '"Cadastrar, alterar e excluir produto, e gerar relatório." O que melhorar?',
            [
              "Separar em vários requisitos",
              'Trocar "produto" por "item"',
              "Acrescentar mais funções",
            ],
          ),
          cards("Qual verbo combina com um RF?", [
            "Registrar",
            "Ser",
            "Parecer",
          ]),
        ],
      },
      {
        title: "Requisitos não funcionais",
        summary: [
          "Dizem como o sistema deve ser: rápido, seguro, fácil, disponível.",
          'Precisam de número: "rápido" não dá para testar; "até 2 segundos" dá.',
          "Tipos: desempenho, segurança, usabilidade, disponibilidade, compatibilidade.",
        ],
        questions: [
          list("O que é um requisito não funcional?", [
            "Uma qualidade ou condição do sistema",
            "Uma função que não funciona",
            "Um defeito conhecido",
          ]),
          list("O que significa RNF?", [
            "Requisito não funcional",
            "Registro novo de função",
            "Relatório não final",
          ]),
          cards('"A busca deve responder em até 2 segundos." Qual tipo?', [
            "Desempenho",
            "Segurança",
            "Usabilidade",
          ]),
          cards('"A senha deve ser guardada com criptografia." Qual tipo?', [
            "Segurança",
            "Desempenho",
            "Compatibilidade",
          ]),
          cards('"Funcionar no Chrome e no Firefox." Qual tipo?', [
            "Compatibilidade",
            "Segurança",
            "Desempenho",
          ]),
          cards('"Um novo usuário faz a matrícula em 5 minutos." Qual tipo?', [
            "Usabilidade",
            "Segurança",
            "Compatibilidade",
          ]),
          cards('"Ficar no ar 99% do tempo." Qual tipo?', [
            "Disponibilidade",
            "Usabilidade",
            "Compatibilidade",
          ]),
          list("Qual RNF dá para testar?", [
            "Suportar 200 usuários ao mesmo tempo",
            "Ser rápido mesmo com muita gente",
            "Ter uma aparência bem agradável",
          ]),
          list('"O sistema deve ser seguro." O que falta?', [
            "Dizer como medir ou conferir",
            "Um ponto de exclamação",
            "O nome do cliente",
          ]),
          list("Seguir a LGPD é qual tipo de requisito?", [
            "Não funcional, uma exigência legal",
            "Funcional, é uma tela do sistema",
            "Nenhum, a lei é opcional",
          ]),
        ],
      },
      {
        title: "Funcional ou não funcional?",
        summary: [
          "Faz algo? Funcional. Diz como deve ser? Não funcional.",
          'Teste: troque por "o sistema faz..." ou "o sistema é...".',
          "Um RNF costuma acompanhar um RF.",
        ],
        questions: [
          cards('"Enviar e-mail de confirmação." O que é?', [
            "Funcional",
            "Não funcional",
            "Nenhum",
          ]),
          cards('"Enviar o e-mail em até 1 minuto." O que é?', [
            "Não funcional",
            "Só funcional",
            "Nenhum",
          ]),
          cards('"Permitir pagamento por Pix." O que é?', [
            "Funcional",
            "Não funcional",
            "Nenhum",
          ]),
          cards('"Usar cores com bom contraste." O que é?', [
            "Não funcional",
            "Funcional",
            "Nenhum",
          ]),
          list('"Bloquear a conta após 5 senhas erradas." O que é?', [
            "Funcional, ligado à segurança",
            "Não funcional, sobre aparência",
            "Regra que não dá para testar",
          ]),
          list('"Fazer cópia de segurança todo dia às 2h." Pode ser testado?', [
            "Sim, dá para conferir",
            "Não, é opinião",
            "Não, é muito vago",
          ]),
          list("RF: buscar produto. Qual RNF combina?", [
            "Mostrar o resultado em 2 segundos",
            "Cadastrar um novo fornecedor",
            "Permitir a venda a prazo",
          ]),
          list("RF: fazer login. Qual RNF combina?", [
            "Guardar a senha com criptografia",
            "Mostrar a lista de produtos",
            "Emitir o recibo da compra",
          ]),
          cards(
            "Quais são funcionais?\nA: cadastrar turma\nB: abrir em 3 segundos\nC: imprimir diário",
            ["A e C", "A e B", "B e C"],
          ),
          cards(
            "Quais são não funcionais?\nA: funcionar no celular\nB: lançar nota\nC: suportar 300 acessos",
            ["A e C", "A e B", "B e C"],
          ),
        ],
      },
    ],
  },
  {
    title: "Unidade 12 · Requisitos do usuário e de sistema",
    description: "Aulas 40 a 42",
    goal: "Escrever requisitos para o cliente e para a equipe, com clareza e prioridade.",
    lessons: [
      {
        title: "Requisitos do usuário",
        summary: [
          "Escritos em linguagem simples, para o cliente entender e aprovar.",
          "Dizem a necessidade, sem detalhe técnico.",
          "Podem vir com desenhos e exemplos.",
        ],
        questions: [
          list("Para quem se escreve o requisito do usuário?", [
            "Cliente e usuários",
            "Só programadores",
            "O servidor",
          ]),
          list("Como deve ser a linguagem?", [
            "Simples, sem termo técnico",
            "Em código de programação",
            "Em inglês técnico",
          ]),
          list("Qual é um requisito do usuário?", [
            "O professor lança as notas da turma",
            "A tabela notas terá chave primária",
            "O método POST grava em JSON",
          ]),
          list('"Fazer INSERT na tabela aluno." Serve para o cliente?', [
            "Não, é técnico demais",
            "Sim, é bem claro",
            "Sim, se estiver em negrito",
          ]),
          list("O que ajuda o cliente a entender?", [
            "Exemplos e desenhos de tela",
            "Siglas e códigos",
            "Diagramas sem legenda",
          ]),
          cards("Quem aprova os requisitos do usuário?", [
            "O cliente",
            "O estagiário",
            "O fornecedor",
          ]),
          list("O que fazer com uma palavra que gera dúvida?", [
            "Explicar em um glossário",
            "Deixar para depois",
            "Trocar por uma sigla",
          ]),
          list('"O sistema deve ajudar a secretaria." O que falta?', [
            "Dizer em que e como ajuda",
            "O nome da secretária",
            "O número de telas",
          ]),
          list("O cliente assinou sem ler. Qual é o risco?", [
            "Descobrir depois que não era isso",
            "O sistema ficar rápido demais",
            "Nenhum, está assinado",
          ]),
          list("Como confirmar que o cliente entendeu?", [
            "Pedir que ele explique com exemplos",
            "Perguntar se está tudo certo",
            "Mandar 80 páginas",
          ]),
        ],
      },
      {
        title: "Requisitos de sistema",
        summary: [
          "Detalham o requisito do usuário para a equipe construir.",
          "Um requisito do usuário pode gerar vários de sistema.",
          "Incluem regras, campos, mensagens e limites.",
        ],
        questions: [
          list("Para quem se escreve o requisito de sistema?", [
            "Equipe técnica",
            "Visitantes do site",
            "Só o diretor",
          ]),
          list("O que o requisito de sistema acrescenta?", [
            "Detalhes para construir e testar",
            "Uma linguagem mais simples",
            "A opinião do cliente",
          ]),
          cards("Um requisito do usuário pode gerar quantos de sistema?", [
            "Vários",
            "Só um",
            "Nenhum",
          ]),
          list("Qual é de sistema?", [
            "A nota aceita de 0 a 10, com uma casa decimal",
            "O professor quer lançar as notas pelo celular",
            "A escola precisa controlar as faltas",
          ]),
          list("Qual é do usuário?", [
            "O aluno consulta o boletim",
            "O PDF usa folha A4 e fonte 11",
            "A sessão expira em 20 minutos",
          ]),
          list('"Login: e-mail e senha de 8 letras ou mais." O que é?', [
            "Requisito de sistema",
            "Requisito do usuário",
            "Defeito",
          ]),
          list("O que incluir para um campo do formulário?", [
            "Tipo, limite e mensagem de erro",
            "Autor, data e assinatura",
            "Marca e modelo",
          ]),
          list("Os dois tipos de requisito devem combinar?", [
            "Sim, um detalha o outro",
            "Não, são projetos diferentes",
            "Só no final",
          ]),
          list("Como ligar um ao outro no documento?", [
            "Com códigos de referência",
            "Com cores aleatórias",
            "Com o nome do autor",
          ]),
          list("O detalhe contradiz o que o cliente pediu. O que fazer?", [
            "Voltar ao cliente e corrigir",
            "Seguir o detalhe, é mais técnico",
            "Deixar os dois no documento",
          ]),
        ],
      },
      {
        title: "Escrever bem um requisito",
        summary: [
          "Bom requisito é claro, completo, sem contradição e testável.",
          'Evite "rápido", "fácil", "etc.", "vários", "bonito".',
          "Um requisito, uma ideia.",
        ],
        questions: [
          list("Quais são qualidades de um bom requisito?", [
            "Claro, completo e testável",
            "Longo, técnico e secreto",
            "Curto, vago e bonito",
          ]),
          cards("Qual palavra deixa o requisito vago?", [
            "Rápido",
            "Salvar",
            "Dois",
          ]),
          list("Qual está testável?", [
            "Listar 20 produtos por página",
            "Listar vários produtos",
            "Listar muitos produtos",
          ]),
          list('"Aceitar foto em JPG, PNG etc." O que há de errado?', [
            '"etc." não diz o que falta',
            "Foto não é requisito",
            "JPG não existe",
          ]),
          cards("RF05 diz 3 tentativas e RF09 diz 5. O que é isso?", [
            "Contradição",
            "Detalhamento",
            "Prioridade",
          ]),
          list(
            '"O sistema deve cadastrar e o relatório deve ser rápido." O que fazer?',
            [
              "Separar em dois e dar número",
              'Trocar "rápido" por "veloz"',
              "Deixar tudo em uma frase",
            ],
          ),
          list('Como melhorar "tela fácil de usar"?', [
            "Concluir a compra em até 4 passos",
            "Tela intuitiva, simples e agradável",
            "Tela muito fácil de usar por todos",
          ]),
          list("Requisito sem código no documento dificulta o quê?", [
            "Encontrar e acompanhar",
            "Imprimir em preto e branco",
            "Traduzir o texto",
          ]),
          cards("Quem deve ler antes de aprovar?", [
            "Cliente e equipe",
            "Só quem escreveu",
            "Ninguém",
          ]),
          list("Qual está melhor?", [
            "O gerente pode cancelar a venda em até 24 horas",
            "O gerente pode cancelar vendas às vezes",
            "Cancelar vendas quando for preciso",
          ]),
        ],
      },
      {
        title: "Regras de negócio e prioridade",
        summary: [
          'Regra de negócio: norma da empresa, como "empréstimo de até 7 dias". Existe mesmo sem sistema.',
          "MoSCoW: Must (tem que ter), Should (deveria), Could (poderia), Won't (não agora).",
          "Se tudo é prioridade, nada é.",
        ],
        questions: [
          list("O que é uma regra de negócio?", [
            "Uma norma da organização",
            "Uma linha de código",
            "Uma tela do sistema",
          ]),
          list("Qual destas é regra de negócio?", [
            "Aluno pega até 3 livros por vez",
            "O botão de salvar fica à direita",
            "O sistema abre em 2 segundos",
          ]),
          list("A regra existe sem o sistema?", [
            "Sim, é da organização",
            "Não, só no código",
            "Só no banco de dados",
          ]),
          list("O que é o Must do MoSCoW?", [
            "O que não pode faltar",
            "O que seria bom ter",
            "O que não será feito",
          ]),
          list("O que é o Won't do MoSCoW?", [
            "O que não será feito agora",
            "O que é obrigatório agora",
            "O que já ficou pronto",
          ]),
          cards('Loja virtual: "finalizar a compra" é o quê?', [
            "Must",
            "Could",
            "Won't",
          ]),
          cards('Loja virtual: "trocar o tema de cor" é o quê?', [
            "Could",
            "Must",
            "Regra de negócio",
          ]),
          list("O cliente disse que os 40 itens são urgentes. O que fazer?", [
            "Pedir que compare e ordene",
            "Fazer os 40 ao mesmo tempo",
            "Escolher pela ordem alfabética",
          ]),
          list("O que pesa na prioridade?", [
            "Valor para o cliente e esforço",
            "Ordem em que foi pedido",
            "Tamanho do texto escrito",
          ]),
          list("Média 6 aprova. A regra mudou para 7. O que facilita?", [
            "Regra guardada em um só lugar",
            "Regra repetida em 10 telas",
            "Regra só na memória",
          ]),
        ],
      },
    ],
  },
  {
    title: "Unidade 13 · Técnicas e especificação",
    description: "Aulas 43 a 45",
    goal: "Usar técnicas para levantar requisitos e montar o documento do projeto.",
    lessons: [
      {
        title: "Entrevista e questionário",
        summary: [
          "Entrevista: conversa com roteiro. Boa para detalhes. Questionário: muitas pessoas, rápido.",
          'Pergunta aberta: "como você faz?". Fechada: "sim ou não?".',
          "Anote, confirme e agradeça.",
        ],
        questions: [
          cards("Qual técnica é boa para detalhes?", [
            "Entrevista",
            "Questionário",
            "Sorteio",
          ]),
          cards("Qual técnica alcança 300 pessoas rápido?", [
            "Questionário",
            "Entrevista",
            "Observação",
          ]),
          list('"Como você controla o estoque hoje?" é qual tipo?', [
            "Aberta",
            "Fechada",
            "De múltipla escolha",
          ]),
          cards('"Você usa planilha? Sim ou não." é qual tipo?', [
            "Fechada",
            "Aberta",
            "De opinião livre",
          ]),
          list("Qual pergunta induz a resposta?", [
            "O sistema atual é péssimo, não é?",
            "O que acha do sistema atual?",
            "Como você usa o sistema?",
          ]),
          list("O que preparar antes da entrevista?", [
            "Um roteiro de perguntas",
            "O sistema já programado",
            "As respostas do cliente",
          ]),
          list("O que fazer no fim da entrevista?", [
            "Resumir e confirmar o que entendeu",
            "Prometer tudo o que foi pedido",
            "Mostrar o código do sistema",
          ]),
          list("Quer gravar a conversa. O que fazer antes?", [
            "Pedir autorização",
            "Gravar escondido",
            "Avisar depois",
          ]),
          list("O questionário teve 80 perguntas. O que pode ocorrer?", [
            "Muita gente desistir",
            "Respostas mais sinceras",
            "Mais participação",
          ]),
          list("O usuário usou um termo que você não conhece. O que fazer?", [
            "Perguntar o que significa",
            "Fingir que entendeu",
            "Trocar de assunto",
          ]),
        ],
      },
      {
        title: "Observação e análise de documentos",
        summary: [
          "Observação: acompanhar o trabalho real. Mostra o que a pessoa esquece de contar.",
          "Documentos: fichas, planilhas, relatórios, leis e o sistema antigo.",
          "Compare o que dizem com o que fazem.",
        ],
        questions: [
          list("O que a observação revela melhor?", [
            "O que a pessoa esquece de contar",
            "Quanto a empresa quer gastar",
            "A opinião de quem não está lá",
          ]),
          list("O que analisar em uma ficha de papel?", [
            "Os campos e as regras",
            "A cor da caneta",
            "A marca do papel",
          ]),
          list("A norma diz uma coisa e a equipe faz outra. O que registrar?", [
            "As duas, e investigar o motivo",
            "Só a norma, que é o certo",
            "Só a prática, que é o real",
          ]),
          list("Qual cuidado ter ao observar?", [
            "Avisar e não atrapalhar",
            "Corrigir cada erro na hora",
            "Observar sem ninguém saber",
          ]),
          list("Há um sistema antigo. Como ele ajuda?", [
            "Mostra funções e problemas atuais",
            "Deve ser copiado sem mudanças",
            "Mostra qual equipe contratar",
          ]),
          list(
            "O caixa anota tudo em um caderno ao lado do PC. O que isso indica?",
            [
              "Falta algo no sistema",
              "Ele gosta de escrever",
              "O sistema é completo",
            ],
          ),
          list("Relatório que ninguém lê há 2 anos. O que fazer?", [
            "Perguntar se ainda é preciso",
            "Refazer igual no sistema novo",
            "Colocar na primeira tela",
          ]),
          list("Qual técnica usar para entender uma lei?", [
            "Análise de documentos",
            "Observação do trabalho",
            "Chuva de ideias",
          ]),
          list("Observar um só dia pode enganar por quê?", [
            "Há dias diferentes, como fim do mês",
            "Um dia tem poucas horas",
            "A pessoa não sabe trabalhar",
          ]),
          list("O que combinar com a observação?", [
            "Entrevista para tirar dúvidas",
            "Um teste de digitação",
            "Um protótipo pronto",
          ]),
        ],
      },
      {
        title: "Brainstorming, workshop e protótipo",
        summary: [
          "Brainstorming: muitas ideias, sem julgar no começo. Workshop: reunião com todos os envolvidos.",
          "Protótipo: mostrar para descobrir. Também se usam histórias e cenários.",
          "Combine técnicas: uma completa a outra.",
        ],
        questions: [
          list("Qual é a regra do brainstorming no início?", [
            "Não julgar as ideias",
            "Falar só o chefe",
            "Aceitar só uma ideia",
          ]),
          list("O que fazer depois de juntar as ideias?", [
            "Agrupar e escolher",
            "Fazer todas elas",
            "Votar sem ler",
          ]),
          list("O que é um workshop de requisitos?", [
            "Reunião de trabalho com os envolvidos",
            "Curso para aprender a programar",
            "Feira para vender o sistema",
          ]),
          list("Dois setores discordam do fluxo. Qual técnica ajuda?", [
            "Workshop com os dois",
            "Questionário anônimo",
            "Ler um manual",
          ]),
          cards("O cliente não consegue explicar a tela. Qual técnica ajuda?", [
            "Protótipo",
            "Questionário",
            "Leitura de leis",
          ]),
          list("Só duas pessoas falam na reunião. O que fazer?", [
            "Dar a vez a cada um",
            "Encerrar logo",
            "Anotar só o que elas dizem",
          ]),
          list("O que é um cenário?", [
            "Uma situação de uso contada passo a passo",
            "A lista de todos os usuários do sistema",
            "O desenho de fundo da tela inicial",
          ]),
          list("Escola com 900 alunos e 1 secretária. O que combinar?", [
            "Questionário e entrevista",
            "Só observação dos 900",
            "Só brainstorming",
          ]),
          list("Quantas técnicas usar em um projeto?", [
            "Mais de uma, conforme o caso",
            "Sempre só uma, a melhor",
            "Todas, em ordem fixa",
          ]),
          list("O que um facilitador faz?", [
            "Conduz a conversa e o tempo",
            "Decide tudo pelo grupo",
            "Anota e não fala nada",
          ]),
        ],
      },
      {
        title: "Especificação do projeto",
        summary: [
          "Documento que reúne objetivo, escopo, requisitos, regras e modelos.",
          "Partes comuns: introdução, usuários, RF, RNF, regras de negócio, diagramas, glossário.",
          "Tem versão e histórico de mudanças.",
        ],
        questions: [
          list("Para que serve a especificação?", [
            "Registrar o que foi combinado",
            "Substituir os testes finais",
            "Mostrar o código do sistema",
          ]),
          cards("Onde ficam os termos explicados?", [
            "Glossário",
            "Capa",
            "Histórico",
          ]),
          list('Onde fica "suportar 200 acessos"?', [
            "Requisitos não funcionais",
            "Requisitos funcionais",
            "Regras de negócio",
          ]),
          list('Onde fica "emitir recibo"?', [
            "Requisitos funcionais",
            "Requisitos não funcionais",
            "Capa",
          ]),
          list('Onde fica "desconto máximo de 10%"?', [
            "Regras de negócio",
            "Histórico de mudanças",
            "Glossário",
          ]),
          list("O que a introdução traz?", [
            "Objetivo e escopo",
            "Código e senhas",
            "Defeitos e testes",
          ]),
          list("Por que ter número de versão?", [
            "Saber qual é a mais atual",
            "Saber quantas páginas há",
            "Saber quanto custou",
          ]),
          list("O que o histórico de mudanças mostra?", [
            "O que mudou, quando e por quem",
            "Quantas horas cada reunião durou",
            "Quem ainda não leu o documento",
          ]),
          list("Duas pessoas usam versões diferentes. O que pode ocorrer?", [
            "Construírem coisas incompatíveis",
            "O projeto ir mais rápido",
            "Nada",
          ]),
          list("Em projeto ágil, a especificação é como?", [
            "Mais enxuta e atualizada aos poucos",
            "Completa e fechada desde o início",
            "Proibida pelo Manifesto Ágil",
          ]),
        ],
      },
      {
        title: "Validar e controlar mudanças",
        summary: [
          "Validar: o cliente confirma que é isso mesmo. Verificar: conferir se está bem feito.",
          "Mudança: registrar, avaliar impacto, decidir e avisar.",
          "Rastrear: saber de onde veio cada requisito e onde ele aparece.",
        ],
        questions: [
          cards('"Estamos fazendo o produto certo?" é o quê?', [
            "Validação",
            "Verificação",
            "Implantação",
          ]),
          cards('"Estamos fazendo certo o produto?" é o quê?', [
            "Verificação",
            "Validação",
            "Elicitação",
          ]),
          list("Qual é a ordem para uma mudança?", [
            "Registrar, avaliar, decidir, avisar",
            "Fazer, avisar, avaliar, registrar",
            "Decidir, fazer, esconder, registrar",
          ]),
          list("O que avaliar em um pedido de mudança?", [
            "Impacto no prazo, custo e outras partes",
            "O cargo de quem fez o pedido",
            "O dia em que o pedido chegou",
          ]),
          list("O que é rastreabilidade?", [
            "Saber de onde veio e onde aparece o requisito",
            "Localizar os computadores da equipe por GPS",
            "Saber quantas pessoas usam o sistema por dia",
          ]),
          list("RF07 foi cancelado. A rastreabilidade ajuda em quê?", [
            "Achar telas e testes ligados a ele",
            "Descobrir quem votou contra ele",
            "Apagar todos os outros requisitos",
          ]),
          list("Quem decide sobre mudanças grandes?", [
            "Cliente e equipe, juntos",
            "Só o estagiário",
            "O primeiro a responder",
          ]),
          list("Como validar um requisito de tela?", [
            "Mostrar um protótipo",
            "Ler o código em voz alta",
            "Contar as cores",
          ]),
          list("O cliente aprovou e depois mudou de ideia. O que fazer?", [
            "Tratar como pedido de mudança",
            "Recusar, ele já aprovou",
            "Fazer sem avisar a equipe",
          ]),
          cards(
            "Qual tabela serve para rastrear?\nA: RF01 → tela de login → teste 1\nB: RF01, RF02, RF03",
            ["A", "B", "Nenhuma"],
          ),
        ],
      },
    ],
  },
  {
    title: "Unidade 14 · Introdução à UML",
    description: "Aulas 46 a 48",
    goal: "Conhecer a UML e os tipos de diagramas.",
    lessons: [
      {
        title: "O que é UML",
        summary: [
          "UML: Linguagem de Modelagem Unificada. É visual: usa diagramas.",
          "Criada por Booch, Rumbaugh e Jacobson. Mantida pela OMG desde 1997.",
          "Não é linguagem de programação nem processo.",
        ],
        questions: [
          list("O que significa UML?", [
            "Linguagem de Modelagem Unificada",
            "União de Módulos Lógicos",
            "Lista Única de Métodos",
          ]),
          list("Para que serve a UML?", [
            "Representar o sistema em diagramas",
            "Transformar desenhos em programas",
            "Guardar os dados do sistema",
          ]),
          list("UML é linguagem de programação?", [
            "Não, é de modelagem",
            "Sim, parecida com Java",
            "Sim, só para telas",
          ]),
          list("Quem são os criadores da UML?", [
            "Booch, Rumbaugh e Jacobson",
            "Beck, Boehm e Martin",
            "Gates, Jobs e Wozniak",
          ]),
          cards("Qual organização mantém a UML?", ["OMG", "FIFA", "OTAN"]),
          list("Por que ter um padrão de diagramas?", [
            "Todos entendem do mesmo jeito",
            "Os desenhos ficam coloridos",
            "O sistema roda mais rápido",
          ]),
          list("Preciso usar todos os diagramas em um projeto?", [
            "Não, só os que ajudam",
            "Sim, é obrigatório",
            "Sim, em ordem alfabética",
          ]),
          cards("Qual ferramenta desenha UML?", ["draw.io", "WinRAR", "VLC"]),
          list("Dá para fazer UML no papel?", [
            "Sim, o que vale é comunicar",
            "Não, só no computador",
            "Não, é proibido",
          ]),
          list("UML diz qual é a ordem das fases do projeto?", [
            "Não, isso é do processo",
            "Sim, em cada diagrama",
            "Sim, na versão 2",
          ]),
        ],
      },
      {
        title: "Diagramas estruturais",
        summary: [
          "Mostram as partes do sistema e como se ligam: a foto, parada.",
          "Exemplos: classes, objetos, componentes, implantação, pacotes.",
          "Pergunta que respondem: do que o sistema é feito?",
        ],
        questions: [
          list("O que os estruturais mostram?", [
            "As partes e suas ligações",
            "A ordem das mensagens",
            "O passo a passo do usuário",
          ]),
          cards("Qual destes é estrutural?", [
            "Classes",
            "Sequência",
            "Casos de uso",
          ]),
          cards("Qual destes também é estrutural?", [
            "Implantação",
            "Atividades",
            "Sequência",
          ]),
          list("Qual pergunta os estruturais respondem?", [
            "Do que o sistema é feito?",
            "O que acontece primeiro?",
            "Quem clicou?",
          ]),
          cards("A planta de uma casa lembra qual tipo?", [
            "Estrutural",
            "Comportamental",
            "De interação",
          ]),
          cards("Qual mostra computadores e servidores?", [
            "Implantação",
            "Classes",
            "Casos de uso",
          ]),
          cards("Qual mostra Aluno, Turma e seus dados?", [
            "Classes",
            "Implantação",
            "Sequência",
          ]),
          cards('Qual mostra um exemplo real, como "ana: Aluno"?', [
            "Objetos",
            "Casos de uso",
            "Atividades",
          ]),
          cards("Qual agrupa partes do sistema em pastas?", [
            "Pacotes",
            "Sequência",
            "Estados",
          ]),
          list("Estrutural mostra o tempo passando?", [
            "Não, mostra a organização",
            "Sim, de cima para baixo",
            "Sim, com relógio",
          ]),
        ],
      },
      {
        title: "Diagramas comportamentais",
        summary: [
          "Mostram o que o sistema faz: o filme, em movimento.",
          "Exemplos: casos de uso, atividades, máquina de estados.",
          "Atividades lembra um fluxograma. Estados: pedido aberto, pago, enviado.",
        ],
        questions: [
          list("O que os comportamentais mostram?", [
            "O que o sistema faz",
            "As peças do servidor",
            "Os atributos das classes",
          ]),
          cards("Qual destes é comportamental?", [
            "Casos de uso",
            "Classes",
            "Componentes",
          ]),
          cards("Qual lembra um fluxograma?", [
            "Atividades",
            "Classes",
            "Implantação",
          ]),
          list("Pedido: aberto, pago, enviado, entregue. Qual diagrama?", [
            "Máquina de estados",
            "Diagrama de componentes",
            "Diagrama de pacotes",
          ]),
          cards("Passo a passo da matrícula, com decisões. Qual diagrama?", [
            "Atividades",
            "Classes",
            "Implantação",
          ]),
          cards("Quem usa o sistema e para quê. Qual diagrama?", [
            "Casos de uso",
            "Componentes",
            "Classes",
          ]),
          list("Uma lâmpada: acesa ou apagada. Qual diagrama mostra isso?", [
            "Máquina de estados",
            "Diagrama de implantação",
            "Casos de uso",
          ]),
          cards("Se o estrutural é a foto, o comportamental é o quê?", [
            "O filme",
            "A moldura",
            "A câmera",
          ]),
          list("Qual pergunta os comportamentais respondem?", [
            "Como o sistema age?",
            "Quantos servidores há?",
            "Quais tabelas existem?",
          ]),
          cards("Qual começa com uma bolinha preta de início?", [
            "Atividades",
            "Classes",
            "Componentes",
          ]),
        ],
      },
      {
        title: "Diagramas de interação",
        summary: [
          "São um grupo dentro dos comportamentais: mostram a troca de mensagens.",
          "Exemplos: sequência, comunicação, tempo e visão geral de interação.",
          "Sequência é o mais usado.",
        ],
        questions: [
          list("O que os de interação mostram?", [
            "Troca de mensagens entre partes",
            "Lista de atributos das classes",
            "Servidores ligados pela rede",
          ]),
          cards("Eles fazem parte de qual grupo?", [
            "Comportamentais",
            "Estruturais",
            "Nenhum",
          ]),
          cards("Qual é o mais usado do grupo?", [
            "Sequência",
            "Tempo",
            "Comunicação",
          ]),
          cards("Qual destaca a ordem das mensagens no tempo?", [
            "Sequência",
            "Classes",
            "Pacotes",
          ]),
          cards("Qual destes não é de interação?", [
            "Componentes",
            "Comunicação",
            "Tempo",
          ]),
          cards(
            '"Tela pede, sistema confere, banco responde." Qual diagrama?',
            ["Sequência", "Classes", "Implantação"],
          ),
          cards("Na UML 2, quantos tipos de diagrama há, no total?", [
            "14",
            "3",
            "50",
          ]),
          list("Quais são os dois grandes grupos?", [
            "Estruturais e comportamentais",
            "Funcionais e não funcionais",
            "Síncronos e assíncronos",
          ]),
          list("Qual combinação está certa?", [
            "Classes: estrutural",
            "Sequência: estrutural",
            "Implantação: interação",
          ]),
          cards(
            "Quer mostrar ao cliente o que cada um pode fazer. Qual usar?",
            ["Casos de uso", "Sequência", "Componentes"],
          ),
        ],
      },
    ],
  },
  {
    title: "Unidade 15 · Diagrama de casos de uso",
    description: "Aulas 49 a 51",
    goal: "Representar quem usa o sistema e o que cada um pode fazer.",
    lessons: [
      {
        title: "Atores e casos de uso",
        summary: [
          "Ator: quem interage com o sistema, desenhado como boneco. Pode ser pessoa ou outro sistema.",
          "Caso de uso: o que o ator consegue fazer, em uma elipse, com verbo.",
          "O retângulo é o limite do sistema: atores ficam fora.",
        ],
        questions: [
          list("O que o diagrama de casos de uso mostra?", [
            "Quem usa e o que pode fazer",
            "Como o código funciona",
            "Onde fica o servidor",
          ]),
          cards("Como o ator é desenhado?", [
            "Boneco palito",
            "Elipse",
            "Retângulo",
          ]),
          cards("Como o caso de uso é desenhado?", [
            "Elipse",
            "Boneco palito",
            "Losango",
          ]),
          list("Onde os atores ficam?", [
            "Fora do retângulo do sistema",
            "Dentro da elipse do caso de uso",
            "No centro do retângulo",
          ]),
          list("Um ator pode ser outro sistema?", [
            "Sim, como o banco que confirma o Pix",
            "Não, o ator é sempre uma pessoa",
            "Não, sistemas ficam dentro do retângulo",
          ]),
          cards("Qual nome é bom para um caso de uso?", [
            "Fazer matrícula",
            "Matrícula 2",
            "Tela azul",
          ]),
          list("Ator é a pessoa ou o papel?", [
            'O papel, como "Professor"',
            'A pessoa, como "Maria"',
            "O computador que ela usa",
          ]),
          cards("Maria é professora e mãe de aluno. Quantos papéis ela tem?", [
            "2",
            "1",
            "0",
          ]),
          cards("Quem é o ator?\nAluno ──── (Consultar notas)", [
            "Aluno",
            "Consultar notas",
            "A linha",
          ]),
          cards("Qual é o caso de uso?\nCliente ──── (Fazer pedido)", [
            "Fazer pedido",
            "Cliente",
            "Os dois",
          ]),
        ],
      },
      {
        title: "Include e extend",
        summary: [
          "<<include>>: sempre acontece. A seta vai do caso principal para o incluído.",
          "<<extend>>: só às vezes. A seta vai do caso extra para o principal.",
          "Exemplo: Sacar inclui Validar senha. Imprimir recibo estende Sacar.",
        ],
        questions: [
          cards("Qual relação é obrigatória?", [
            "<<include>>",
            "<<extend>>",
            "Nenhuma",
          ]),
          cards("Qual relação é opcional?", [
            "<<extend>>",
            "<<include>>",
            "As duas",
          ]),
          cards("Todo saque exige validar a senha. Qual relação?", [
            "<<include>>",
            "<<extend>>",
            "Herança",
          ]),
          cards("Imprimir o recibo é opcional. Qual relação?", [
            "<<extend>>",
            "<<include>>",
            "Associação",
          ]),
          list("Para onde a seta do include aponta?", [
            "Para o caso incluído",
            "Para o ator",
            "Para fora do sistema",
          ]),
          list("Para onde a seta do extend aponta?", [
            "Para o caso principal",
            "Para o caso extra",
            "Para o ator",
          ]),
          cards(
            "Aplicar cupom ao finalizar a compra, só para quem tem. O que é?",
            ["<<extend>>", "<<include>>", "Regra de cor"],
          ),
          list("Qual é a vantagem do include?", [
            "Reaproveitar um passo comum",
            "Tornar o passo opcional",
            "Esconder o caso do cliente",
          ]),
          cards(
            "Qual relação falta?\n(Comprar) ──?──> (Calcular total)\nO total é sempre calculado.",
            ["<<include>>", "<<extend>>", "Herança"],
          ),
          cards(
            "Qual é a relação?\n(Dar desconto) ──?──> (Vender)\nSó acontece em promoção.",
            ["<<extend>>", "<<include>>", "Herança"],
          ),
        ],
      },
      {
        title: "Generalização de atores e casos",
        summary: [
          "Um ator específico herda o que o geral faz. A seta tem ponta de triângulo vazio.",
          "Exemplo: Gerente é um tipo de Funcionário e faz algo a mais.",
          'Use quando houver "é um tipo de".',
        ],
        questions: [
          cards("O que é generalização?", [
            '"É um tipo de"',
            '"Faz parte de"',
            '"Vem depois de"',
          ]),
          list(
            "Gerente faz tudo o que o Funcionário faz, e mais. Como mostrar?",
            [
              "Gerente herda de Funcionário",
              "Funcionário herda de Gerente",
              "Dois bonecos sem ligação",
            ],
          ),
          list("Para onde aponta a seta da generalização?", [
            "Para o mais geral",
            "Para o mais específico",
            "Para o sistema",
          ]),
          cards("Como é a ponta da seta?", [
            "Triângulo vazio",
            "Losango cheio",
            "Bolinha",
          ]),
          cards('"Pagar com Pix" e "Pagar com cartão" são tipos de quê?', [
            "Pagar",
            "Sair",
            "Ator",
          ]),
          list("Professor é um tipo de Aluno?", [
            "Não, são papéis diferentes",
            "Sim, os dois estudam",
            "Sim, sempre",
          ]),
          list(
            "Quais ações o Gerente tem?\nFuncionário: vender\nGerente (herda): dar desconto",
            ["Vender e dar desconto", "Só vender", "Só dar desconto"],
          ),
          cards("Visitante e Cliente cadastrado são tipos de quê?", [
            "Usuário",
            "Produto",
            "Pedido",
          ]),
          list("Qual é a vantagem da generalização?", [
            "Não repetir ligações iguais",
            "Aumentar o número de atores",
            "Esconder permissões",
          ]),
          list("Muitas heranças no diagrama causam o quê?", [
            "Dificuldade para ler",
            "Sistema mais seguro",
            "Menos casos de uso",
          ]),
        ],
      },
      {
        title: "Descrever o caso de uso",
        summary: [
          "O texto traz: nome, ator, pré-condição, fluxo principal, fluxos alternativos e pós-condição.",
          "Fluxo principal: tudo dá certo. Alternativo: outros caminhos e erros.",
          "Escreva a conversa entre ator e sistema.",
        ],
        questions: [
          list("O que é o fluxo principal?", [
            "O caminho em que tudo dá certo",
            "O caminho quando há um erro",
            "A lista de todos os atores",
          ]),
          list('"Senha inválida: mostrar aviso" vai em qual parte?', [
            "Fluxo alternativo",
            "Fluxo principal",
            "Pré-condição",
          ]),
          list("O que é a pré-condição?", [
            "O que precisa ser verdade antes",
            "O que acontece depois do fim",
            "O erro que pode aparecer",
          ]),
          list("O que é a pós-condição?", [
            "Como fica depois que termina",
            "O que precisa existir antes",
            "Quem inicia o caso de uso",
          ]),
          list('"O aluno está logado" é o quê, em Consultar notas?', [
            "Pré-condição",
            "Pós-condição",
            "Fluxo alternativo",
          ]),
          cards('"O empréstimo fica registrado" é o quê?', [
            "Pós-condição",
            "Pré-condição",
            "Ator",
          ]),
          list(
            "Qual passo falta?\n1. Aluno informa e-mail e senha\n2. ______\n3. Sistema mostra a tela inicial",
            [
              "Sistema confere os dados",
              "Aluno sai do sistema",
              "Banco fecha a conta",
            ],
          ),
          list("Como escrever um passo?", [
            "O sistema mostra a lista de livros",
            "O sistema executa SELECT em livros",
            "Mostrar as coisas na tela",
          ]),
          list(
            "Livro já emprestado, no caso Emprestar livro. Onde descrever?",
            ["Fluxo alternativo", "Nome do caso", "Lista de atores"],
          ),
          list("Quem ganha com essa descrição?", [
            "Quem programa e quem testa",
            "Só quem fez a entrevista",
            "Só quem paga o sistema",
          ]),
        ],
      },
      {
        title: "Ler e montar o diagrama",
        summary: [
          "1. Liste os atores. 2. O que cada um faz? 3. Desenhe o limite. 4. Ligue. 5. Veja include e extend.",
          'Não coloque passos de tela, como "clicar no botão".',
          "Se não cabe em uma página, divida.",
        ],
        questions: [
          cards("O que listar primeiro?", [
            "Os atores",
            "Os botões",
            "As tabelas",
          ]),
          list('"Clicar em salvar" é um caso de uso?', [
            "Não, é só um passo de tela",
            "Sim, porque tem um verbo",
            "Sim, todo botão é um caso",
          ]),
          list("Em uma biblioteca, quem são os atores?", [
            "Leitor e bibliotecário",
            "Livro e estante",
            "Empréstimo e devolução",
          ]),
          cards("Em uma biblioteca, qual é um caso de uso?", [
            "Reservar livro",
            "Estante",
            "Leitor",
          ]),
          cards(
            "Quem pode excluir produto?\nVendedor ─ (Vender)\nGerente ─ (Vender)\nGerente ─ (Excluir produto)",
            ["Gerente", "Vendedor", "Os dois"],
          ),
          cards(
            "Quantos atores há?\nAluno ─ (Ver notas)\nProfessor ─ (Lançar notas)\nProfessor ─ (Ver turma)",
            ["2", "3", "5"],
          ),
          cards(
            "Quantos casos de uso há?\nAluno ─ (Ver notas)\nProfessor ─ (Lançar notas)\nProfessor ─ (Ver turma)",
            ["3", "2", "5"],
          ),
          list("O diagrama tem 60 elipses em uma página. O que fazer?", [
            "Dividir por partes do sistema",
            "Diminuir a letra para caber",
            "Juntar tudo em uma elipse",
          ]),
          list("Caso de uso sem nenhum ator ligado. O que verificar?", [
            "Quem inicia ou se falta include",
            "O tamanho e a cor da elipse",
            "Se o nome tem um verbo",
          ]),
          list('O que está errado?\nSistema de cantina\nAtor: "Botão pagar"', [
            "Botão não é ator",
            "Cantina não é sistema",
            "Falta uma cor",
          ]),
        ],
      },
    ],
  },
  {
    title: "Unidade 16 · Diagrama de classes de domínio",
    description: "Aulas 52 a 54",
    goal: "Identificar classes, atributos e relações e ler o diagrama.",
    lessons: [
      {
        title: "Classes, atributos e métodos",
        summary: [
          "Classe é um molde. Objeto é um exemplo real: classe Aluno, objeto Ana.",
          "Retângulo com 3 partes: nome, atributos e métodos.",
          "Atributo: o que tem. Método: o que faz. + é público, - é privado.",
        ],
        questions: [
          list("O que é uma classe?", [
            "Um molde para objetos",
            "Um objeto real",
            "Uma sala do sistema",
          ]),
          list("O que é um objeto?", [
            "Um exemplo concreto da classe",
            "O molde que cria as classes",
            "A linha entre duas classes",
          ]),
          cards('Em Aluno, "nome" é o quê?', ["Atributo", "Método", "Classe"]),
          cards('Em Aluno, "matricular()" é o quê?', [
            "Método",
            "Atributo",
            "Objeto",
          ]),
          cards("Quantas partes tem o retângulo da classe?", ["3", "2", "5"]),
          cards("O que fica na primeira parte?", [
            "O nome da classe",
            "Os métodos",
            "As setas",
          ]),
          cards("O que o sinal - indica?", ["Privado", "Público", "Removido"]),
          cards("O que o sinal + indica?", ["Público", "Privado", "Somado"]),
          list(
            "Qual é o método?\nProduto\n------------\n- nome: texto\n- preco: decimal\n------------\n+ aplicarDesconto()",
            ["aplicarDesconto()", "preco: decimal", "nome: texto"],
          ),
          cards(
            "Quantos atributos há?\nLivro\n------------\n- titulo: texto\n- autor: texto\n- ano: inteiro\n------------\n+ emprestar()",
            ["3", "4", "1"],
          ),
        ],
      },
      {
        title: "Achar as classes do domínio",
        summary: [
          "Domínio é o assunto do sistema: escola, loja, clínica.",
          "Substantivos viram classes ou atributos. Verbos viram métodos ou relações.",
          "Modelo de domínio mostra conceitos, sem telas nem banco.",
        ],
        questions: [
          list("O que é o domínio?", [
            "O assunto do sistema",
            "O endereço do site",
            "O dono da empresa",
          ]),
          list("Substantivos do texto costumam virar o quê?", [
            "Classes ou atributos",
            "Métodos ou mensagens",
            "Setas ou losangos",
          ]),
          list("Verbos do texto costumam virar o quê?", [
            "Métodos ou relações",
            "Classes ou atributos",
            "Nomes de objetos",
          ]),
          list(
            'Quais são classes?\n"O cliente faz um pedido com vários produtos."',
            [
              "Cliente, Pedido, Produto",
              "Fazer, Pedir, Vender",
              "Cliente, Faz, Vários",
            ],
          ),
          cards('"Cor" do carro é classe ou atributo?', [
            "Atributo",
            "Classe",
            "Método",
          ]),
          cards("Em uma clínica, qual é uma classe?", [
            "Paciente",
            "Telefone",
            "Marcar",
          ]),
          list("Em uma clínica, qual é um atributo de Paciente?", [
            "Data de nascimento",
            "Consulta marcada",
            "Médico de plantão",
          ]),
          list('"TelaDeCadastro" entra no modelo de domínio?', [
            "Não, é parte da tela",
            "Sim, é um conceito",
            "Sim, é a principal",
          ]),
          list("Qual nome de classe está melhor?", [
            "Produto",
            "produtos_da_loja_2",
            "Prod1",
          ]),
          list("Cliente tem rua, número, bairro e CEP. O que pode ajudar?", [
            "Criar a classe Endereco",
            "Criar um cliente por bairro",
            "Guardar só o número",
          ]),
        ],
      },
      {
        title: "Associação e multiplicidade",
        summary: [
          "Associação: linha entre classes que se relacionam.",
          "Multiplicidade: quantos. 1, 0..1 (zero ou um), * ou 0..* (muitos), 1..* (um ou mais).",
          "Leia dos dois lados.",
        ],
        questions: [
          list("O que é associação?", [
            "Ligação entre classes",
            "Cópia de uma classe",
            "Parte de um método",
          ]),
          cards("O que 0..1 significa?", [
            "Zero ou um",
            "Um ou mais",
            "Exatamente dez",
          ]),
          cards("O que 1..* significa?", ["Um ou mais", "Zero ou um", "Só um"]),
          cards("O que * significa?", [
            "Zero ou muitos",
            "Exatamente um",
            "Nenhum",
          ]),
          cards(
            "Quantos pedidos um cliente pode ter?\nCliente 1 ──── 0..* Pedido",
            ["Zero ou muitos", "Só um", "Pelo menos um"],
          ),
          cards("Quantos clientes tem um pedido?\nCliente 1 ──── 0..* Pedido", [
            "Um",
            "Muitos",
            "Nenhum",
          ]),
          cards("O pedido precisa ter pelo menos um item. Qual usar em Item?", [
            "1..*",
            "0..1",
            "0..*",
          ]),
          cards("Aluno pode ter ou não um armário, e só um. Qual usar?", [
            "0..1",
            "1..*",
            "0..*",
          ]),
          list(
            "Um aluno faz vários cursos e um curso tem vários alunos. O que é?",
            ["Muitos para muitos", "Um para um", "Um para muitos"],
          ),
          cards("Uma turma tem de 1 a 40 alunos. Como escrever?", [
            "1..40",
            "40..1",
            "1, 40",
          ]),
        ],
      },
      {
        title: "Herança",
        summary: [
          'Herança: "é um tipo de". A classe filha recebe o que a mãe tem.',
          "Seta com triângulo vazio, da filha para a mãe.",
          "Exemplo: Pessoa é mãe de Aluno e Professor.",
        ],
        questions: [
          cards("Qual frase indica herança?", [
            '"É um tipo de"',
            '"Tem um"',
            '"Usa um"',
          ]),
          cards("Cachorro e Gato são tipos de Animal. Quem é a mãe?", [
            "Animal",
            "Cachorro",
            "Gato",
          ]),
          list("O que a classe filha recebe?", [
            "Atributos e métodos da mãe",
            "Só os métodos privados",
            "Os objetos da mãe",
          ]),
          list("Para onde aponta a seta?", [
            "Para a classe mãe",
            "Para a classe filha",
            "Para os dois lados",
          ]),
          list(
            "Aluno tem quais atributos?\nPessoa: nome, cpf\nAluno (herda Pessoa): matricula",
            [
              "nome, cpf e matricula",
              "matricula, sem nome",
              "nome e cpf, só isso",
            ],
          ),
          list(
            "Pessoa tem matricula?\nPessoa: nome, cpf\nAluno (herda Pessoa): matricula",
            [
              "Não, só a filha tem",
              "Sim, a herança volta",
              "Sim, se for aluno",
            ],
          ),
          list("Motor é um tipo de Carro?", [
            "Não, é parte dele",
            "Sim, herda as rodas",
            "Sim, é a mãe",
          ]),
          list("Carro e Moto têm placa e ano. O que criar?", [
            "A classe mãe Veiculo",
            "Duas classes iguais",
            "A classe Placa",
          ]),
          list("Qual é a vantagem da herança?", [
            "Evitar repetição",
            "Apagar atributos",
            "Trocar a linguagem",
          ]),
          list('Herança só para copiar um atributo, sem "é um". É boa ideia?', [
            "Não, confunde o modelo",
            "Sim, economiza sempre",
            "Sim, é a regra",
          ]),
        ],
      },
      {
        title: "Agregação e composição",
        summary: [
          "Agregação: a parte vive sem o todo. Losango vazio. Exemplo: Time e Jogador.",
          "Composição: a parte não vive sem o todo. Losango cheio. Exemplo: Pedido e ItemPedido.",
          "O losango fica do lado do todo.",
        ],
        questions: [
          cards("Qual losango indica composição?", [
            "Cheio",
            "Vazio",
            "Tracejado",
          ]),
          cards("Qual losango indica agregação?", ["Vazio", "Cheio", "Duplo"]),
          cards("De que lado fica o losango?", [
            "Do todo",
            "Da parte",
            "No meio",
          ]),
          cards("O time acaba e o jogador continua. O que é?", [
            "Agregação",
            "Composição",
            "Herança",
          ]),
          cards("O pedido é apagado e seus itens também. O que é?", [
            "Composição",
            "Agregação",
            "Herança",
          ]),
          cards("Casa e seus Cômodos. O que é?", [
            "Composição",
            "Herança",
            "Agregação",
          ]),
          cards("Biblioteca e Livro, que pode ir para outra. O que é?", [
            "Agregação",
            "Composição",
            "Herança",
          ]),
          list("Qual pergunta diferencia as duas?", [
            "A parte existe sem o todo?",
            "A classe tem nome curto?",
            "Há quantas setas?",
          ]),
          cards(
            "Qual relação combina?\nPlaylist ? Musica\nA música continua se a playlist for apagada.",
            ["Agregação", "Composição", "Herança"],
          ),
          cards("Quem é o todo?\nPedido ◆──── ItemPedido", [
            "Pedido",
            "ItemPedido",
            "Os dois",
          ]),
        ],
      },
    ],
  },
  {
    title: "Unidade 17 · Diagrama de sequência",
    description: "Aulas 55 a 57",
    goal: "Mostrar a ordem das mensagens entre as partes do sistema.",
    lessons: [
      {
        title: "Participantes e linha de vida",
        summary: [
          "Mostra a conversa entre partes, na ordem do tempo, de cima para baixo.",
          "No topo, os participantes. Embaixo de cada um, a linha de vida tracejada.",
          "A barra na linha mostra quando ele está ativo.",
        ],
        questions: [
          list("O que o diagrama de sequência mostra?", [
            "A ordem das mensagens",
            "Os atributos das classes",
            "Os servidores",
          ]),
          list("Em que direção o tempo passa?", [
            "De cima para baixo",
            "Da direita para a esquerda",
            "De baixo para cima",
          ]),
          cards("O que fica no topo?", [
            "Os participantes",
            "As respostas",
            "O título do erro",
          ]),
          list("O que é a linha de vida?", [
            "A linha tracejada de cada participante",
            "A seta que leva a mensagem de volta",
            "A borda em volta do diagrama",
          ]),
          list("O que a barra sobre a linha indica?", [
            "Que está ativo, trabalhando",
            "Que ele foi destruído",
            "Que ele é um ator externo",
          ]),
          cards("Quem costuma iniciar a sequência?", [
            "Um ator",
            "O banco de dados",
            "A resposta",
          ]),
          list("Uma mensagem mais abaixo aconteceu quando?", [
            "Depois",
            "Antes",
            "Ao mesmo tempo, sempre",
          ]),
          list(
            "Quem são os participantes?\nAluno → Tela: digita senha\nTela → Sistema: validar",
            [
              "Aluno, Tela e Sistema",
              "Aluno, senha e validar",
              "Tela, senha e Sistema",
            ],
          ),
          list("O que um X no fim da linha de vida indica?", [
            "O objeto foi destruído",
            "Um erro de digitação",
            "O começo",
          ]),
          list("Cada diagrama costuma detalhar o quê?", [
            "Um caso de uso",
            "O sistema inteiro",
            "Uma tabela",
          ]),
        ],
      },
      {
        title: "Tipos de mensagem",
        summary: [
          "Síncrona: espera a resposta. Seta cheia. Assíncrona: não espera. Seta aberta.",
          "Retorno: seta tracejada. Mensagem para si mesmo: seta que volta à própria linha.",
          "Mensagem costuma virar método na classe que recebe.",
        ],
        questions: [
          cards("Qual mensagem espera a resposta?", [
            "Síncrona",
            "Assíncrona",
            "Retorno",
          ]),
          cards("Qual mensagem não espera?", [
            "Assíncrona",
            "Síncrona",
            "Nenhuma",
          ]),
          cards("Como o retorno é desenhado?", [
            "Seta tracejada",
            "Seta dupla",
            "Losango",
          ]),
          cards("Enviar e-mail e seguir trabalhando. Qual tipo?", [
            "Assíncrona",
            "Síncrona",
            "Retorno",
          ]),
          cards("Conferir a senha antes de abrir a tela. Qual tipo?", [
            "Síncrona",
            "Assíncrona",
            "Nenhum",
          ]),
          cards("O sistema calcula o total sozinho. Qual mensagem?", [
            "Para si mesmo",
            "De retorno",
            "Para o ator",
          ]),
          cards("A mensagem validar() chega em Sistema. Onde fica o método?", [
            "Em Sistema",
            "No Aluno",
            "Na seta",
          ]),
          cards(
            "Qual linha é o retorno?\n1. Tela → Sistema: buscar(nome)\n2. Sistema ⇢ Tela: lista",
            ["2", "1", "Nenhuma"],
          ),
          cards("Ligar e esperar atender lembra qual tipo?", [
            "Síncrona",
            "Assíncrona",
            "Retorno",
          ]),
          cards("Mandar mensagem e guardar o celular lembra qual tipo?", [
            "Assíncrona",
            "Síncrona",
            "Retorno",
          ]),
        ],
      },
      {
        title: "Condições e repetições",
        summary: [
          "alt: caminhos diferentes, como se e senão. opt: só acontece se a condição for verdadeira.",
          "loop: repete.",
          "A condição vai entre colchetes: [senha correta].",
        ],
        questions: [
          cards("Qual quadro mostra se e senão?", ["alt", "loop", "opt"]),
          cards("Qual quadro mostra algo opcional?", ["opt", "alt", "loop"]),
          cards("Qual quadro mostra repetição?", ["loop", "alt", "opt"]),
          cards("Onde vai a condição?", [
            "Entre colchetes",
            "Entre aspas",
            "No título",
          ]),
          cards("Somar cada item do carrinho. Qual quadro?", [
            "loop",
            "opt",
            "alt",
          ]),
          cards("Senha certa: entra. Senha errada: aviso. Qual quadro?", [
            "alt",
            "loop",
            "opt",
          ]),
          cards("Se tiver cupom, aplicar desconto. Qual quadro?", [
            "opt",
            "loop",
            "alt",
          ]),
          cards(
            "Qual é o quadro?\n______ [para cada aluno]\n  Sistema → Banco: buscar notas",
            ["loop", "alt", "opt"],
          ),
          cards(
            "Qual mensagem acontece com estoque zero?\nalt [estoque > 0]\n  Sistema ⇢ Tela: vendido\n[senão]\n  Sistema ⇢ Tela: em falta",
            ["em falta", "vendido", "As duas"],
          ),
          list("Muitos quadros um dentro do outro. O que fazer?", [
            "Dividir em outro diagrama",
            "Usar mais cores",
            "Apagar as condições",
          ]),
        ],
      },
      {
        title: "Ler uma sequência",
        summary: [
          "Siga de cima para baixo e pergunte: quem fala, com quem e o quê?",
          "Compare com o caso de uso: os passos devem bater.",
          "Se uma mensagem não tem quem receba, falta algo.",
        ],
        questions: [
          cards(
            "Quem confere a senha?\nAluno → Tela: e-mail e senha\nTela → Sistema: validar()\nSistema → Banco: buscarUsuario()\nBanco ⇢ Sistema: dados\nSistema ⇢ Tela: ok",
            ["Sistema", "Aluno", "Banco"],
          ),
          cards(
            'Qual mensagem vem logo antes de "ok"?\nTela → Sistema: validar()\nSistema → Banco: buscarUsuario()\nBanco ⇢ Sistema: dados\nSistema ⇢ Tela: ok',
            ["dados", "validar()", "buscarUsuario()"],
          ),
          cards(
            "Qual método a classe Caixa precisa ter?\nCliente → Caixa: pagar(valor)\nCaixa ⇢ Cliente: recibo",
            ["pagar()", "recibo()", "Cliente()"],
          ),
          cards(
            "Quantas mensagens o Sistema recebe?\nTela → Sistema: buscar()\nSistema → Banco: consultar()\nBanco ⇢ Sistema: lista",
            ["2", "1", "3"],
          ),
          list(
            "O caso de uso tem 6 passos e o diagrama mostra 3. O que fazer?",
            [
              "Conferir o que falta",
              "Apagar o caso de uso",
              "Nada, é normal sempre",
            ],
          ),
          list("A Tela fala direto com o Banco. O que discutir?", [
            "Se as regras não deviam ficar no Sistema",
            "Se o Banco deveria desenhar a Tela",
            "Se a seta deveria ser mais longa",
          ]),
          list(
            "O que está errado?\n1. Sistema ⇢ Tela: resultado\n2. Tela → Sistema: buscar()",
            [
              "A resposta veio antes do pedido",
              "Falta um ator em cada linha",
              "A Tela não pode enviar mensagem",
            ],
          ),
          list("Quem ganha ao ler esse diagrama?", [
            "Quem vai programar",
            "Só o financeiro",
            "Só o usuário final",
          ]),
          cards("Qual diagrama vem antes para ajudar?", [
            "Casos de uso",
            "Implantação",
            "Nenhum",
          ]),
          cards(
            'Mostrar só a ordem das mensagens de "Fazer login". Qual usar?',
            ["Sequência", "Classes", "Implantação"],
          ),
        ],
      },
    ],
  },
  {
    title: "Unidade 18 · Componentes, implantação e revisão",
    description: "Aulas 58 a 60",
    goal: "Mostrar as partes do software, onde rodam e revisar a disciplina.",
    lessons: [
      {
        title: "Diagrama de componentes",
        summary: [
          "Mostra as partes do software e as dependências: tela, API, banco, pagamento.",
          "Interface fornecida: bolinha. Interface requerida: meia-lua.",
          "Ajuda a dividir o trabalho e a trocar partes.",
        ],
        questions: [
          list("O que o diagrama de componentes mostra?", [
            "Partes do software e dependências",
            "Pessoas e o que cada uma faz",
            "Mensagens na ordem do tempo",
          ]),
          list("Qual destes é um componente?", [
            "Módulo de pagamento",
            "Cliente João",
            "Clique no botão",
          ]),
          cards("Como é a interface fornecida?", [
            "Uma bolinha",
            "Um losango",
            "Um boneco",
          ]),
          cards("Como é a interface requerida?", [
            "Uma meia-lua",
            "Um triângulo",
            "Um X",
          ]),
          list("A Loja usa o Pagamento. Quem depende de quem?", [
            "A Loja depende do Pagamento",
            "O Pagamento depende da Loja",
            "Ninguém depende",
          ]),
          cards(
            "O Pagamento saiu do ar. Quem é afetado?\nLoja ──> Pagamento\nLoja ──> Estoque",
            ["Loja", "Estoque", "Ninguém"],
          ),
          cards("É um diagrama de qual grupo?", [
            "Estrutural",
            "Interação",
            "Comportamental",
          ]),
          list("Como o diagrama de componentes ajuda?", [
            "Dividir o trabalho por partes",
            "Calcular o salário de cada um",
            "Descobrir quem é o usuário",
          ]),
          list("Todos os componentes dependem de um só. Qual é o risco?", [
            "Se ele falhar, tudo para",
            "Ficar bonito demais",
            "Não há risco",
          ]),
          list("Trocar o banco sem mexer nas telas é possível quando?", [
            "As partes têm interface clara",
            "Tudo está em um só arquivo",
            "Não há documentação",
          ]),
        ],
      },
      {
        title: "Diagrama de implantação",
        summary: [
          "Mostra onde o software roda: servidores, computadores, celulares e a rede.",
          "Nó: o equipamento ou ambiente, desenhado como cubo. Artefato: o arquivo instalado.",
          "As linhas mostram a comunicação, como HTTPS.",
        ],
        questions: [
          list("O que o diagrama de implantação mostra?", [
            "Onde cada parte roda",
            "O que cada ator faz",
            "Como a classe herda",
          ]),
          cards("Como o nó é desenhado?", ["Cubo", "Elipse", "Boneco"]),
          cards("Qual destes é um nó?", [
            "Servidor web",
            "Fazer login",
            "Aluno",
          ]),
          cards("Qual destes é um artefato?", [
            "app.apk",
            "Internet",
            "Usuário",
          ]),
          cards("O que a linha entre dois nós indica?", [
            "Comunicação",
            "Herança",
            "Repetição",
          ]),
          cards("Qual protocolo aparece entre navegador e servidor?", [
            "HTTPS",
            "UML",
            "TDD",
          ]),
          cards(
            "Quantos nós há?\n[Celular] ──HTTPS── [Servidor web]\n[Servidor web] ──── [Servidor de banco]",
            ["3", "2", "4"],
          ),
          list("Quem mais usa o diagrama de implantação?", [
            "Equipe de infraestrutura",
            "Equipe de vendas da loja",
            "Usuário final do sistema",
          ]),
          cards(
            "O sistema é lento e o banco fica em outro país. Qual diagrama ajuda a ver?",
            ["Implantação", "Classes", "Casos de uso"],
          ),
          list("Componentes e implantação: qual é a diferença?", [
            "Um mostra as partes, o outro onde rodam",
            "Um mostra pessoas, o outro mostra telas",
            "Nenhuma, são dois nomes do mesmo",
          ]),
        ],
      },
      {
        title: "Escolher o diagrama certo",
        summary: [
          "Quem faz o quê: casos de uso. Conceitos: classes. Ordem das mensagens: sequência.",
          "Partes do software: componentes. Onde roda: implantação.",
          "Diagrama é para conversar: se não ajuda, não faça.",
        ],
        questions: [
          cards("Mostrar ao cliente as funções por usuário. Qual?", [
            "Casos de uso",
            "Implantação",
            "Componentes",
          ]),
          cards("Mostrar Cliente, Pedido e Produto com seus dados. Qual?", [
            "Classes",
            "Sequência",
            "Implantação",
          ]),
          cards("Mostrar a troca de mensagens no pagamento. Qual?", [
            "Sequência",
            "Classes",
            "Casos de uso",
          ]),
          cards("Mostrar em quais servidores instalar. Qual?", [
            "Implantação",
            "Classes",
            "Casos de uso",
          ]),
          cards("Mostrar módulos e dependências. Qual?", [
            "Componentes",
            "Casos de uso",
            "Sequência",
          ]),
          cards("Ajudar a criar as tabelas do banco. Qual ajuda mais?", [
            "Classes",
            "Casos de uso",
            "Implantação",
          ]),
          list(
            'O nome "Pedido" nas classes e "Compra" na sequência. O que fazer?',
            [
              "Usar o mesmo nome nos dois",
              "Deixar, cada diagrama tem o seu",
              'Trocar os dois por "Item"',
            ],
          ),
          list("O código mudou e o diagrama não. Qual é o problema?", [
            "Ele passa a enganar",
            "Ele fica mais bonito",
            "Nenhum",
          ]),
          list("Qual é a ordem comum de criação?", [
            "Casos de uso, classes, sequência",
            "Implantação, sequência, casos de uso",
            "Componentes, casos de uso, classes",
          ]),
          list("Sistema pequeno, 3 telas. Quantos diagramas fazer?", [
            "Só os que esclarecem dúvidas",
            "Todos os 14, para garantir",
            "Nenhum, só o código basta",
          ]),
        ],
      },
      {
        title: "Revisão final",
        summary: [
          "Entender, planejar, modelar, construir e testar: o caminho de um bom sistema.",
          "Processo, requisitos e UML trabalham juntos.",
          "Errou alguma? Volte à unidade do assunto e pratique de novo.",
        ],
        questions: [
          cards("Qual modelo tem fases em sequência, sem voltar?", [
            "Cascata",
            "Espiral",
            "Scrum",
          ]),
          cards("Qual modelo liga fases a testes?", [
            "Modelo em V",
            "Kanban",
            "RAD",
          ]),
          cards("Qual modelo destaca riscos?", [
            "Espiral",
            "Cascata",
            "Kanban",
          ]),
          cards("Quem ordena o Product Backlog?", [
            "Product Owner",
            "Scrum Master",
            "Cliente final",
          ]),
          cards('"Emitir recibo" é qual requisito?', [
            "Funcional",
            "Não funcional",
            "Nenhum",
          ]),
          cards('"Responder em 2 segundos" é qual requisito?', [
            "Não funcional",
            "Funcional",
            "Nenhum",
          ]),
          cards("Qual relação sempre acontece?", [
            "<<include>>",
            "<<extend>>",
            "Nenhuma",
          ]),
          cards("O que 0..1 quer dizer?", [
            "Zero ou um",
            "Um ou mais",
            "Muitos",
          ]),
          cards("Qual diagrama mostra a ordem das mensagens?", [
            "Sequência",
            "Classes",
            "Implantação",
          ]),
          cards("Quem é afetado ou tem interesse no projeto?", [
            "Stakeholder",
            "Sprint",
            "Artefato",
          ]),
        ],
      },
    ],
  },
];
