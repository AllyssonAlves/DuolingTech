import { cards, list, type Unit } from "./shared";

export const course = {
  title: "Planejamento de Carreira",
  imageSrc: "/carreira/curso.svg",
};

// Follows the 40 classes of the subject plan
export const units: Unit[] = [
  {
    title: "Unidade 1 · O mundo do trabalho",
    description: "Aulas 1 a 3",
    goal: "Entender o mercado de trabalho, separar trabalho de emprego e profissão de carreira e começar a se conhecer.",
    lessons: [
      {
        title: "O que é o mercado de trabalho",
        summary: [
          "Mercado de trabalho é o encontro entre quem oferece vagas e quem oferece o seu trabalho.",
          "Quando há muitas vagas e poucos candidatos preparados, as condições tendem a melhorar para quem procura.",
          "As empresas costumam pedir formação, conhecimento técnico e bom comportamento.",
        ],
        questions: [
          list("O que é o mercado de trabalho?", [
            "A relação entre vagas e trabalhadores",
            "O lugar onde se vendem ferramentas",
            "A lista de alunos de uma escola",
          ]),
          list("No mercado de trabalho, quem oferece vagas?", [
            "As empresas e os órgãos públicos",
            "Os estudantes que estão procurando emprego",
            "Os sites de jogos",
          ]),
          list("O que o trabalhador oferece à empresa?", [
            "Seu tempo e seu conhecimento",
            "O prédio e os computadores",
            "O dinheiro para abrir o negócio",
          ]),
          list(
            "Há muitas vagas e poucos candidatos preparados. O que tende a acontecer?",
            [
              "Os salários ficam mais atraentes",
              "As empresas deixam de contratar de vez",
              "As vagas passam a pagar menos",
            ],
          ),
          list("O que é qualificação profissional?", [
            "O preparo para exercer uma função",
            "A idade mínima para trabalhar",
            "O valor pago no fim do mês",
          ]),
          list("O que significa a palavra empregabilidade?", [
            "Capacidade de conseguir e manter trabalho",
            "Quantidade de empregos que a pessoa já teve",
            "Direito de escolher o próprio salário",
          ]),
          list("Qual atitude aumenta a sua empregabilidade?", [
            "Continuar aprendendo sempre",
            "Esperar um convite em casa",
            "Estudar só até conseguir a primeira vaga",
          ]),
          list("Onde uma pessoa pode procurar vagas de graça no Ceará?", [
            "No SINE",
            "No DETRAN",
            "No cartório de imóveis",
          ]),
          list("O que é o setor de serviços?", [
            "O que atende pessoas e empresas, como a TI",
            "O que planta e colhe alimentos",
            "O que fabrica carros e máquinas pesadas",
          ]),
          list(
            "Uma tecnologia nova muda uma função na empresa. O que o trabalhador deve fazer?",
            [
              "Aprender a usar a nova tecnologia",
              "Fingir que nada mudou no trabalho",
              "Pedir que ela seja proibida",
            ],
          ),
        ],
      },
      {
        title: "Trabalho e emprego",
        summary: [
          "Trabalho é toda atividade que produz algo útil, com ou sem pagamento.",
          "Emprego é um vínculo com uma empresa: há salário, horário, regras e direitos.",
          "Todo emprego é trabalho, mas nem todo trabalho é emprego.",
        ],
        questions: [
          list("Qual destes é trabalho, mas não é emprego?", [
            "Cuidar da casa da própria família",
            "Ser caixa com carteira assinada",
            "Ser técnico contratado por uma escola",
          ]),
          list("O que caracteriza um emprego?", [
            "Vínculo, salário e regras",
            "Atividade feita só por gosto",
            "Ajuda a um amigo no sábado",
          ]),
          list("Uma pessoa faz ação voluntária em uma ONG. O que ela tem?", [
            "Um trabalho, sem emprego",
            "Um emprego com salário alto",
            "Uma profissão regulamentada em lei",
          ]),
          list("Um freelancer faz sites para vários clientes. O que ele tem?", [
            "Trabalho por conta própria",
            "Emprego fixo em cada cliente",
            "Um cargo público temporário",
          ]),
          list("Todo emprego é um trabalho?", [
            "Sim, todo emprego é trabalho",
            "Não, emprego não exige trabalho",
            "Só quando o salário é alto",
          ]),
          list("Qual documento registra o emprego formal?", [
            "A carteira de trabalho",
            "O título de eleitor",
            "O boletim da escola",
          ]),
          list("Em qual aplicativo está a carteira de trabalho hoje?", [
            "Carteira de Trabalho Digital",
            "Carteira Digital de Trânsito, a CDT",
            "Google Carteira",
          ]),
          list("Qual destes é um direito do emprego com carteira assinada?", [
            "13º salário",
            "Escolher o próprio chefe",
            "Trabalhar sem horário",
          ]),
          list("O que é um trabalho informal?", [
            "O que é feito sem registro",
            "O que é feito de roupa esportiva",
            "O que é feito em outro idioma",
          ]),
          list("Por que o emprego formal protege mais o trabalhador?", [
            "Garante direitos previstos em lei",
            "Impede que ele seja demitido para sempre",
            "Paga sempre mais que os outros",
          ]),
        ],
      },
      {
        title: "Profissão e carreira",
        summary: [
          "Profissão é a ocupação para a qual a pessoa se prepara, como técnico em informática.",
          "Carreira é o caminho ao longo da vida: cursos, cargos, projetos e mudanças.",
          "Quem cuida da carreira é você, não a empresa.",
        ],
        questions: [
          list("Qual destes é um exemplo de profissão?", [
            "Técnico em informática",
            "Trabalho de meio período",
            "Projeto de final de semana",
          ]),
          list("O que é carreira?", [
            "O caminho profissional ao longo do tempo",
            "O nome do cargo que está no crachá",
            "O contrato assinado com a empresa",
          ]),
          cards(
            "Ana foi estagiária, técnica e hoje é coordenadora. O que isso mostra?",
            ["A carreira dela", "O salário dela", "A formação dela"],
          ),
          list("Uma pessoa pode ter mais de uma profissão na mesma carreira?", [
            "Sim, é possível mudar de área",
            "Não, a lei proíbe a mudança",
            "Só depois de se aposentar",
          ]),
          list("Quem é o maior responsável pela sua carreira?", [
            "Você",
            "O governo",
            "O seu primeiro chefe",
          ]),
          list("Qual destes é um passo de planejamento de carreira?", [
            "Definir onde quer estar em cinco anos",
            "Aceitar qualquer curso que aparecer",
            "Deixar para pensar no assunto depois de formado",
          ]),
          list("O que é uma meta de carreira bem escrita?", [
            "Concluir o curso de redes até dezembro",
            "Ser alguém muito importante na vida",
            "Melhorar um pouco em tudo",
          ]),
          list("O que é uma promoção?", [
            "Passar para um cargo de maior responsabilidade",
            "Trocar de setor e continuar com a mesma responsabilidade",
            "Receber uma folga no feriado",
          ]),
          list("Mudar de área no meio da carreira é um fracasso?", [
            "Não, é comum e pode ser planejado",
            "Sim, porque o curso anterior foi perdido",
            "Sim, a empresa fica com o diploma",
          ]),
          list("O que ajuda a construir uma boa carreira?", [
            "Aprendizado constante e boas relações",
            "Trocar de emprego toda semana",
            "Guardar segredo do que sabe fazer",
          ]),
        ],
      },
      {
        title: "Tipos de trabalhador",
        summary: [
          "CLT: empregado com carteira assinada. Autônomo: trabalha por conta própria. MEI: pequeno negócio formalizado.",
          "Servidor público entra, em regra, por concurso.",
          "Estagiário e aprendiz têm regras próprias, ligadas ao estudo.",
        ],
        questions: [
          cards("Quem trabalha com carteira assinada segue qual regra?", [
            "CLT",
            "CNH",
            "CEP",
          ]),
          list("O que significa a sigla MEI?", [
            "Microempreendedor Individual",
            "Ministério do Emprego e Indústria",
            "Mercado de Estágio Interno",
          ]),
          cards(
            "Um técnico conserta notebooks em casa e quer emitir nota fiscal. O que pode ser?",
            ["MEI", "Aprendiz", "Servidor público"],
          ),
          cards("Quem trabalha para vários clientes, sem vínculo, é o quê?", [
            "Autônomo",
            "Servidor",
            "Aprendiz",
          ]),
          list("Como se entra, em regra, em um cargo público efetivo?", [
            "Por concurso público",
            "Por indicação de um amigo",
            "Por sorteio na prefeitura",
          ]),
          list("O que diferencia o estagiário do empregado?", [
            "O estágio faz parte da formação",
            "O estagiário não precisa estudar",
            "O estagiário manda no empregado",
          ]),
          list("O que é trabalho remoto?", [
            "O que é feito fora da empresa, com tecnologia",
            "O que é feito em cidades muito distantes",
            "O que é feito sem nenhum horário",
          ]),
          list("O que é trabalho híbrido?", [
            "Parte presencial e parte remota",
            "Duas empresas na mesma sala",
            "Metade do salário em produtos",
          ]),
          list("Qual cuidado o autônomo precisa ter com o dinheiro?", [
            "Guardar para os meses mais fracos",
            "Gastar tudo assim que receber",
            "Cobrar valores diferentes por simpatia",
          ]),
          list("O que é um empreendedor?", [
            "Quem cria e conduz um negócio",
            "Quem compra em muitas lojas",
            "Quem trabalha só no fim de semana",
          ]),
        ],
      },
      {
        title: "Teste vocacional e autoconhecimento",
        summary: [
          "Teste vocacional ajuda a pensar em áreas que combinam com você. Ele orienta, não decide.",
          "Observe seus interesses, suas habilidades e seus valores.",
          "Conversar com profissionais da área mostra o dia a dia real.",
        ],
        questions: [
          list("Para que serve um teste vocacional?", [
            "Indicar áreas que combinam com você",
            "Decidir por você qual será o seu emprego",
            "Medir a sua nota no ENEM",
          ]),
          list("O resultado do teste não combinou com você. O que fazer?", [
            "Usar como reflexão e pesquisar mais",
            "Seguir o resultado mesmo sem querer",
            "Desistir de escolher uma área",
          ]),
          list("O que são interesses?", [
            "Assuntos de que você gosta",
            "Notas do último bimestre",
            "Documentos pessoais",
          ]),
          list("O que são habilidades?", [
            "O que você sabe fazer bem",
            "O que você quer comprar",
            "O que os outros esperam de você",
          ]),
          list("O que são valores pessoais?", [
            "O que é importante para você na vida",
            "O preço das coisas que você tem",
            "O salário de quem trabalha na área",
          ]),
          list(
            "Você gosta de desenhar e de computador. Qual área vale pesquisar primeiro?",
            ["Design gráfico", "Cabeamento de redes", "Banco de dados"],
          ),
          list(
            "Você gosta de desmontar aparelhos e descobrir defeitos. Qual área pesquisar?",
            [
              "Assistência técnica",
              "Edição de vídeo",
              "Licenciatura em letras",
            ],
          ),
          list("Como conhecer o dia a dia de uma profissão?", [
            "Conversar com quem trabalha nela",
            "Olhar só o valor do salário",
            "Ver um filme de ficção",
          ]),
          list("Qual pergunta ajuda no autoconhecimento?", [
            "O que eu faço bem e gosto de fazer?",
            "O que os meus colegas vão escolher?",
            "Qual curso tem o nome mais bonito?",
          ]),
          list("Escolher a área só pelo salário traz qual risco?", [
            "Trabalhar sem gostar do que faz",
            "Receber dois salários por mês",
            "Ficar proibido de estudar",
          ]),
        ],
      },
      {
        title: "Na prática: entender o mercado",
        summary: [
          "Leia anúncios de vagas para saber o que as empresas pedem de verdade.",
          "Compare fontes: site da empresa, SINE, portais de vagas e profissionais da área.",
          "Desconfie de vaga que cobra para participar.",
        ],
        questions: [
          list(
            "Você quer saber o que pedem a um técnico de suporte. O que fazer?",
            [
              "Ler vários anúncios dessa vaga",
              "Perguntar o signo do gerente",
              "Olhar só um anúncio de 2010",
            ],
          ),
          list(
            "Em dez vagas, oito pedem conhecimento de redes. O que concluir?",
            [
              "Vale a pena estudar redes",
              "Redes não têm importância",
              "As vagas estão com erro",
            ],
          ),
          list(
            "A vaga pede uma taxa de R$ 80 para a entrevista. O que é provável?",
            [
              "Que seja golpe",
              "Que seja a regra da lei",
              "Que o salário seja maior",
            ],
          ),
          list(
            "João faz bicos de informática e quer mais segurança. Qual caminho ajuda?",
            [
              "Formalizar o trabalho como MEI",
              "Parar de atender os clientes",
              "Baixar o preço pela metade",
            ],
          ),
          list(
            "Maria tem emprego, mas não vê crescimento. O que ela pode fazer?",
            [
              "Planejar cursos e novas metas",
              "Esperar o tempo resolver sozinho",
              "Faltar para chamar atenção",
            ],
          ),
          list(
            "Pedro ajuda o tio na loja, sem salário. O que ele pode dizer no currículo?",
            [
              "A experiência que teve ali",
              "Que foi gerente com carteira assinada",
              "Nada, porque isso não conta",
            ],
          ),
          list("Qual frase mostra visão de carreira?", [
            "Em dois anos quero ser analista de redes",
            "Quero qualquer coisa que apareça",
            "Não penso nisso agora, sou novo",
          ]),
          list(
            "Uma área está em alta hoje. O que mais considerar antes de escolher?",
            [
              "Se combina com você",
              "Se o prédio da empresa é grande",
              "Se os amigos aprovam",
            ],
          ),
          list("Qual fonte é mais confiável para dados de emprego no Brasil?", [
            "IBGE e Ministério do Trabalho",
            "Áudio encaminhado no grupo",
            "Comentário de rede social",
          ]),
          list("O que levar desta unidade para o seu projeto de carreira?", [
            "Seus interesses e as áreas para pesquisar",
            "A lista de quem vai ser seu chefe",
            "O salário exato que terá em dez anos",
          ]),
        ],
      },
    ],
  },
  {
    title: "Unidade 2 · Níveis de formação",
    description: "Aulas 4 e 5",
    goal: "Conhecer o curso técnico, o tecnólogo, o bacharelado, a licenciatura e a pós-graduação para escolher o próximo passo.",
    lessons: [
      {
        title: "Ensino médio e curso técnico",
        summary: [
          "O curso técnico prepara para uma profissão e faz parte do nível médio.",
          "Integrado: junto com o ensino médio, na mesma escola. Concomitante: ao mesmo tempo, com matrículas separadas. Subsequente: depois de concluir o médio.",
          "Quem conclui recebe um diploma de técnico.",
        ],
        questions: [
          list("Para que serve o curso técnico?", [
            "Preparar para uma profissão",
            "Substituir a faculdade de medicina",
            "Ensinar só o que cai no vestibular",
          ]),
          list("O técnico integrado acontece quando?", [
            "Junto com o ensino médio, na mesma escola",
            "Depois do ensino médio, em outra escola",
            "Só durante as férias escolares",
          ]),
          list("O técnico subsequente é para quem?", [
            "Quem já concluiu o ensino médio",
            "Quem ainda está no ensino fundamental",
            "Quem já tem doutorado",
          ]),
          list("No técnico concomitante, como é a matrícula?", [
            "Uma para o médio e outra para o técnico",
            "Uma só, que vale para os dois cursos",
            "Nenhuma, basta assistir às aulas",
          ]),
          list("O que o aluno recebe ao concluir o curso técnico?", [
            "Diploma de técnico",
            "Diploma de bacharel",
            "Certificado de mestre",
          ]),
          list("Qual destes é um curso técnico da área de TI?", [
            "Técnico em Redes de Computadores",
            "Técnico em Enfermagem do Trabalho",
            "Técnico em Edificações",
          ]),
          list("Quem tem diploma técnico pode fazer faculdade depois?", [
            "Sim, pode seguir estudando",
            "Não, precisa escolher só um",
            "Só depois de dez anos",
          ]),
          list("Qual é uma vantagem do curso técnico?", [
            "Entrar mais cedo no mercado",
            "Garantir emprego com lei própria",
            "Dispensar qualquer outro estudo",
          ]),
          list("Onde há cursos técnicos públicos no Ceará?", [
            "Em escolas estaduais e no IFCE",
            "Somente em empresas particulares",
            "Apenas fora do estado",
          ]),
          list("As aulas do técnico são de que tipo?", [
            "Teóricas e práticas",
            "Somente de leitura",
            "Somente esportivas",
          ]),
        ],
      },
      {
        title: "Tecnólogo",
        summary: [
          "Tecnólogo é um curso de nível superior, com foco prático, que dura em geral de 2 a 3 anos.",
          "Ele é uma graduação. Quem conclui pode fazer pós-graduação e concursos de nível superior.",
          "Exemplos em TI: Análise e Desenvolvimento de Sistemas, Redes, Jogos Digitais.",
        ],
        questions: [
          list("Afinal, tecnólogo é graduação?", [
            "Sim, é curso superior",
            "Não, é curso de nível médio",
            "Não, é só um curso livre",
          ]),
          cards("Quanto tempo dura, em geral, um curso de tecnólogo?", [
            "De 2 a 3 anos",
            "De 5 a 6 anos",
            "De 3 a 6 meses",
          ]),
          list("Qual é o foco do tecnólogo?", [
            "A prática de uma área específica",
            "A formação de professores",
            "A pesquisa teórica por muitos anos",
          ]),
          list("Qual curso de tecnólogo forma quem cria sistemas?", [
            "Análise e Desenvolvimento de Sistemas",
            "Gestão de Recursos Humanos",
            "Gastronomia e Segurança Alimentar",
          ]),
          list("Técnico e tecnólogo são a mesma coisa?", [
            "Não, o técnico é de nível médio",
            "Sim, só muda o nome no diploma",
            "Sim, os dois duram um ano",
          ]),
          cards("Quem tem diploma de tecnólogo pode fazer pós-graduação?", [
            "Sim",
            "Não, nunca",
            "Só no exterior",
          ]),
          list("O que é preciso para entrar em um tecnólogo?", [
            "Ter concluído o ensino médio",
            "Ter dez anos de experiência",
            "Ter um diploma de bacharel",
          ]),
          list("Quem quer criar jogos pode procurar qual tecnólogo?", [
            "Jogos Digitais",
            "Logística",
            "Gestão Hospitalar",
          ]),
          list("Quem prefere cabos, servidores e conexão pode procurar qual?", [
            "Redes de Computadores",
            "Design de Moda",
            "Processos Gerenciais",
          ]),
          list(
            "Um concurso pede nível superior em qualquer área. O tecnólogo serve?",
            [
              "Sim, porque é graduação",
              "Não, só vale o bacharelado",
              "Só se o curso tiver cinco anos",
            ],
          ),
        ],
      },
      {
        title: "Bacharelado",
        summary: [
          "Bacharelado é uma graduação ampla, com mais teoria, que dura em geral de 4 a 5 anos.",
          "Em TI: Ciência da Computação, Sistemas de Informação, Engenharia de Computação e Engenharia de Software.",
          "Cada curso tem um foco. Leia a grade antes de escolher.",
        ],
        questions: [
          cards("Quanto dura, em geral, um bacharelado em computação?", [
            "De 4 a 5 anos",
            "De 1 a 2 anos",
            "De 8 a 10 anos",
          ]),
          list(
            "Qual curso aprofunda mais a teoria, os algoritmos e a matemática?",
            [
              "Ciência da Computação",
              "Análise e Desenvolvimento de Sistemas",
              "Design Gráfico",
            ],
          ),
          list("Qual curso une tecnologia e gestão de empresas?", [
            "Sistemas de Informação",
            "Engenharia de Computação",
            "Física Médica",
          ]),
          list("Qual curso junta computação e eletrônica?", [
            "Engenharia de Computação",
            "Licenciatura em Computação",
            "Marketing Digital",
          ]),
          list(
            "Qual curso estuda como construir software grande com qualidade?",
            [
              "Engenharia de Software",
              "Engenharia Civil",
              "Arquitetura e Urbanismo",
            ],
          ),
          cards("Quem conclui o bacharelado recebe qual título?", [
            "Bacharel",
            "Mestre",
            "Técnico",
          ]),
          list("O que olhar na grade do curso antes de escolher?", [
            "As disciplinas de cada semestre",
            "A cor do site da faculdade",
            "O tamanho do estacionamento",
          ]),
          list("Bacharelado é melhor que tecnólogo?", [
            "Depende do seu objetivo",
            "Sempre, em todos os casos",
            "Nunca, por ser mais longo",
          ]),
          list("Quem deseja ser pesquisador costuma seguir qual caminho?", [
            "Graduação, mestrado e doutorado",
            "Curso livre, oficina e palestra",
            "Técnico, estágio e aposentadoria",
          ]),
          list("O que é o TCC?", [
            "O trabalho de conclusão do curso",
            "O teste para conseguir a carteira",
            "A taxa cobrada no começo do curso",
          ]),
        ],
      },
      {
        title: "Licenciatura e pós-graduação",
        summary: [
          "Licenciatura forma professores para a educação básica.",
          "Depois da graduação vêm a especialização (lato sensu), o mestrado e o doutorado (stricto sensu).",
          "Curso livre atualiza rápido, mas não dá diploma de graduação.",
        ],
        questions: [
          list("O que a licenciatura forma?", [
            "Professores da educação básica",
            "Técnicos em manutenção de notebooks",
            "Administradores de grandes empresas",
          ]),
          list(
            "Quem quer dar aulas de informática na escola pode fazer qual curso?",
            [
              "Licenciatura em Computação",
              "Tecnólogo em Jogos Digitais",
              "Bacharelado em Direito",
            ],
          ),
          list(
            "Qual é a principal diferença entre licenciatura e bacharelado?",
            [
              "A licenciatura prepara para ensinar",
              "O bacharelado prepara só para concursos",
              "A licenciatura é curso de nível médio",
            ],
          ),
          list("O que é uma especialização?", [
            "Uma pós-graduação voltada à prática",
            "Um curso feito antes da faculdade",
            "Uma prova feita no fim do ensino médio",
          ]),
          cards("O que vem depois do mestrado?", [
            "Doutorado",
            "Bacharelado",
            "Ensino técnico",
          ]),
          list("Para fazer pós-graduação, o que é preciso ter?", [
            "Diploma de graduação",
            "Diploma de técnico",
            "Carteira de motorista",
          ]),
          list("O que é um curso livre?", [
            "Curso rápido que não dá diploma superior",
            "Curso que não tem professor nem conteúdo",
            "Curso que só pode ser feito ao ar livre",
          ]),
          list("Um curso livre de 40 horas pode ajudar no currículo?", [
            "Sim, mostra atualização",
            "Não, é proibido citar",
            "Só se for pago",
          ]),
          list(
            "Quem fez bacharelado e quer dar aula na escola pode fazer o quê?",
            [
              "Buscar formação pedagógica",
              "Rasgar o diploma anterior",
              "Esperar completar 50 anos",
            ],
          ),
          list("Um professor de licenciatura faz estágio onde?", [
            "Em escolas",
            "Em oficinas de carro",
            "Em bancos",
          ]),
        ],
      },
      {
        title: "Como entrar e como escolher",
        summary: [
          "Entradas comuns: ENEM com SiSU (públicas), ProUni (bolsas), Fies (financiamento) e vestibulares próprios.",
          "Confira no e-MEC se o curso e a faculdade são reconhecidos.",
          "Pense em tempo, custo, distância, horário e objetivo.",
        ],
        questions: [
          cards(
            "Qual sistema usa a nota do ENEM para vagas em universidades públicas?",
            ["SiSU", "SINE", "MEI"],
          ),
          list("O que o ProUni oferece?", [
            "Bolsas em faculdades particulares",
            "Empréstimo para abrir empresas",
            "Vagas de emprego em bancos",
          ]),
          list("O que é o Fies?", [
            "Um financiamento do curso superior",
            "Uma bolsa que nunca precisa ser devolvida",
            "Um concurso para professor",
          ]),
          cards("Onde conferir se uma faculdade é reconhecida?", [
            "No e-MEC",
            "No Google Maps",
            "No SPC",
          ]),
          list("Por que evitar um curso superior não reconhecido?", [
            "O diploma pode não ter validade",
            "As aulas ficam mais difíceis",
            "O curso é sempre mais longo",
          ]),
          list(
            "A faculdade é boa, mas fica a três horas da sua casa. O que considerar?",
            [
              "O tempo e o custo do transporte",
              "A cor do uniforme da turma",
              "A quantidade de escadas do prédio",
            ],
          ),
          list("Você precisa trabalhar de dia. O que procurar?", [
            "Curso noturno ou a distância",
            "Curso integral pela manhã e à tarde",
            "Curso somente em outro estado",
          ]),
          list("O que é EAD?", [
            "Educação a distância",
            "Exame de admissão",
            "Estágio de alunos novos",
          ]),
          list("O que um curso EAD exige bastante do aluno?", [
            "Disciplina e organização",
            "Morar perto da faculdade",
            "Ter carro próprio",
          ]),
          list(
            "Quem quer começar a trabalhar logo e seguir estudando pode fazer o quê?",
            [
              "Técnico e depois um curso superior",
              "Dois doutorados ao mesmo tempo",
              "Esperar dez anos e então escolher",
            ],
          ),
        ],
      },
      {
        title: "Na prática: qual formação combina?",
        summary: [
          "Leia cada caso e pense em objetivo, tempo e gosto pela prática ou pela teoria.",
          "Não existe resposta única para a vida, mas aqui uma opção combina mais com o que a pessoa disse.",
          "Depois faça o mesmo exercício com você.",
        ],
        questions: [
          list(
            "Bia quer ensinar computação para adolescentes. O que combina mais?",
            [
              "Licenciatura em Computação",
              "Técnico em Redes",
              "Tecnólogo em Logística",
            ],
          ),
          list(
            "Caio terminou o médio e quer uma profissão em cerca de um ano e meio. O que combina?",
            [
              "Técnico subsequente",
              "Bacharelado em Engenharia",
              "Doutorado em Computação",
            ],
          ),
          list(
            "Lia quer graduação curta e prática para programar. O que combina?",
            [
              "Tecnólogo em ADS",
              "Licenciatura em História",
              "Mestrado em Matemática",
            ],
          ),
          list(
            "Rui adora matemática e quer pesquisar inteligência artificial. O que combina?",
            [
              "Ciência da Computação",
              "Curso livre de digitação",
              "Técnico em Secretariado",
            ],
          ),
          list(
            "Davi está no 1º ano do médio e quer já sair com profissão. O que combina?",
            ["Técnico integrado", "Pós-graduação", "Técnico subsequente"],
          ),
          list(
            "Eva é formada em Administração e quer se aprofundar em dados. O que combina?",
            [
              "Uma especialização em dados",
              "Voltar ao ensino fundamental",
              "Fazer o técnico integrado",
            ],
          ),
          list("Qual ordem está correta?", [
            "Médio, graduação, mestrado, doutorado",
            "Graduação, médio, doutorado, mestrado",
            "Mestrado, técnico, médio, graduação",
          ]),
          list(
            "Um site promete diploma de faculdade em 30 dias. O que pensar?",
            ["É fraude", "É um tecnólogo", "É uma bolsa do governo"],
          ),
          list(
            "Um amigo diz que tecnólogo não serve para concurso. O que responder?",
            [
              "Serve quando o edital pede graduação",
              "Ele tem razão, nunca serve",
              "Só serve para concurso militar",
            ],
          ),
          list("O que anotar no seu projeto de carreira agora?", [
            "O próximo curso e o motivo",
            "O nome de todos os colegas da turma",
            "A nota de cada prova do ano",
          ]),
        ],
      },
    ],
  },
  {
    title: "Unidade 3 · Certificações e mercado de TI",
    description: "Aulas 6 a 8",
    goal: "Saber o que são certificações, quais existem em cada área e como ler o mercado de tecnologia.",
    lessons: [
      {
        title: "O que são certificações",
        summary: [
          "Certificação é a prova de que você domina uma ferramenta ou um conhecimento, avaliada por uma organização reconhecida.",
          "Em geral há um exame pago, e muitas têm validade e precisam ser renovadas.",
          "Certificado de curso mostra que você participou. Certificação mostra que você foi avaliado.",
        ],
        questions: [
          list("O que é uma certificação de TI?", [
            "Comprovação de conhecimento por exame",
            "Diploma do ensino médio técnico",
            "Carteira de estudante digital",
          ]),
          list(
            "Qual é a diferença entre certificado de curso e certificação?",
            [
              "A certificação exige passar em um exame",
              "O certificado de curso é sempre mais caro",
              "Não há diferença entre os dois",
            ],
          ),
          list("Certificação substitui a graduação?", [
            "Não, as duas se completam",
            "Sim, em qualquer situação",
            "Sim, se for estrangeira",
          ]),
          list("Por que muitas certificações têm validade?", [
            "A tecnologia muda rápido",
            "O papel do certificado estraga",
            "O governo recolhe depois",
          ]),
          list("Qual é um benefício da certificação no currículo?", [
            "Mostra conhecimento testado",
            "Garante a vaga sem entrevista",
            "Dispensa saber fazer na prática",
          ]),
          list("O que fazer antes de pagar por um exame?", [
            "Estudar o conteúdo e fazer simulados",
            "Pagar três provas de uma vez",
            "Pedir as respostas a quem já fez",
          ]),
          list(
            "Uma empresa parceira da Microsoft valoriza qual certificação?",
            [
              "A da própria Microsoft",
              "A de um editor de fotos",
              "A de um curso de culinária",
            ],
          ),
          cards("Qual idioma aparece em muitos exames e materiais?", [
            "Inglês",
            "Latim",
            "Grego",
          ]),
          list("Site vende certificação sem prova por R$ 50. O que pensar?", [
            "Não tem valor e é fraude",
            "É uma promoção normal da área",
            "É mais rápida e vale igual",
          ]),
          list("Quem está começando deve buscar qual nível?", [
            "Fundamentos, a de entrada",
            "Especialista, a mais avançada",
            "A mais cara que houver",
          ]),
        ],
      },
      {
        title: "Certificações para desenvolvimento e nuvem",
        summary: [
          "Oracle tem certificações de Java e de banco de dados.",
          "AWS (Amazon), Azure (Microsoft) e Google Cloud certificam quem trabalha com nuvem.",
          "Para começar em nuvem: AWS Cloud Practitioner e Azure Fundamentals (AZ-900).",
        ],
        questions: [
          cards("Qual empresa oferece certificação em Java?", [
            "Oracle",
            "Adobe",
            "Cisco",
          ]),
          cards("AWS é a nuvem de qual empresa?", [
            "Amazon",
            "Apple",
            "Google",
          ]),
          cards("Azure é a nuvem de qual empresa?", [
            "Microsoft",
            "Amazon",
            "Oracle",
          ]),
          list("Qual certificação é de entrada na nuvem da Amazon?", [
            "AWS Cloud Practitioner",
            "Cisco CCNA de redes",
            "PMP do PMI",
          ]),
          cards("Qual certificação é de entrada na nuvem da Microsoft?", [
            "AZ-900",
            "CCNA",
            "CISSP",
          ]),
          list("O que é computação em nuvem?", [
            "Usar servidores pela internet",
            "Guardar arquivos em um pen drive",
            "Prever o tempo com computador",
          ]),
          list("Um programador Java quer comprovar o que sabe. O que buscar?", [
            "Certificação Oracle em Java",
            "Certificação em cabeamento",
            "Certificação em gestão hospitalar",
          ]),
          list(
            "O que ajuda a se preparar para uma certificação de programação?",
            [
              "Praticar com projetos próprios",
              "Decorar o nome de todas as provas",
              "Ler somente a capa do livro",
            ],
          ),
          list(
            "As empresas de nuvem costumam oferecer o que para quem quer aprender?",
            [
              "Cursos gratuitos on-line",
              "Emprego garantido no fim",
              "Computadores de presente",
            ],
          ),
          list("Além da certificação, o que mostra que você sabe programar?", [
            "Projetos publicados no GitHub",
            "Muitas fotos com computador",
            "Uma lista de jogos zerados",
          ]),
        ],
      },
      {
        title: "Certificações para redes, suporte e segurança",
        summary: [
          "CCNA (Cisco): redes. CompTIA A+: suporte. CompTIA Network+: redes. CompTIA Security+: segurança inicial.",
          "VMware certifica em virtualização, isto é, vários computadores virtuais em uma máquina.",
          "CISSP é avançada, para quem já tem anos de experiência em segurança.",
        ],
        questions: [
          cards("A CCNA é de qual empresa?", ["Cisco", "Intel", "Oracle"]),
          cards("A CCNA é voltada para qual área?", [
            "Redes",
            "Design",
            "Banco de dados",
          ]),
          cards(
            "Qual certificação combina com quem faz suporte e manutenção?",
            ["CompTIA A+", "Oracle Java", "PMP"],
          ),
          list("Qual certificação é indicada para começar em segurança?", [
            "CompTIA Security+",
            "Adobe Photoshop",
            "Scrum Master",
          ]),
          list("Por que a CISSP não é para iniciantes?", [
            "Exige anos de experiência",
            "Só existe no papel",
            "É feita só para professores",
          ]),
          list("O que é virtualização?", [
            "Rodar computadores virtuais em uma máquina",
            "Trocar o computador por um celular",
            "Usar óculos para jogar",
          ]),
          cards("A VMware é conhecida por qual tecnologia?", [
            "Virtualização",
            "Edição de vídeo",
            "Impressão 3D",
          ]),
          list(
            "Um técnico quer trabalhar em provedor de internet. Qual certificação ajuda?",
            [
              "Uma de redes, como a CCNA",
              "Uma de design, como a da Adobe",
              "Uma de gestão, como a PMP",
            ],
          ),
          list("O que a CompTIA tem de diferente da Cisco?", [
            "Não é ligada a uma marca de equipamento",
            "Só vale para quem mora nos Estados Unidos",
            "É feita apenas para programadores",
          ]),
          list("Quem quer segurança deve saber o que antes?", [
            "Redes e sistemas operacionais",
            "Desenho e pintura digital",
            "Contabilidade e finanças",
          ]),
        ],
      },
      {
        title: "Certificações de gestão",
        summary: [
          "ITIL trata da gestão de serviços de TI. Em 2026 saiu a versão 5, e a Foundation continua sendo a porta de entrada.",
          "COBIT, da ISACA, trata de governança: a TI alinhada aos objetivos da empresa.",
          "PMP, do PMI, é para gerentes de projeto com experiência.",
        ],
        questions: [
          list("A ITIL trata de quê?", [
            "Gestão de serviços de TI",
            "Desenho de personagens",
            "Montagem de computadores",
          ]),
          list("O COBIT trata de quê?", [
            "Governança de TI",
            "Edição de áudio",
            "Cabeamento de redes",
          ]),
          list("A PMP é para quem trabalha com o quê?", [
            "Gerência de projetos",
            "Suporte ao usuário",
            "Criação de logotipos",
          ]),
          cards("Qual organização oferece a PMP?", ["PMI", "IBGE", "MEC"]),
          cards("Qual é a porta de entrada da ITIL?", [
            "Foundation",
            "Master",
            "Expert",
          ]),
          list("A PMP é indicada para quem nunca trabalhou?", [
            "Não, pede experiência em projetos",
            "Sim, é a mais simples de todas",
            "Sim, basta ter 14 anos",
          ]),
          list("O que é governança de TI?", [
            "Alinhar a TI aos objetivos da empresa",
            "Trocar os computadores todo ano",
            "Escolher a cor do sistema",
          ]),
          cards(
            "Uma central de atendimento quer organizar os chamados. O que ajuda?",
            ["ITIL", "Photoshop", "Unity"],
          ),
          cards("Qual certificação está ligada a métodos ágeis?", [
            "Scrum Master",
            "CompTIA A+",
            "CCNA",
          ]),
          list("Por qual certificação começar?", [
            "Pela da área em que quer atuar",
            "Pela que o vizinho já fez",
            "Pela mais difícil de todas",
          ]),
        ],
      },
      {
        title: "O mercado de TI",
        summary: [
          "Todo setor usa tecnologia: saúde, banco, escola, comércio, governo. Por isso há TI em quase toda empresa.",
          "Níveis comuns: estagiário, júnior, pleno e sênior.",
          "Salário varia por cidade, nível, área e empresa. Pesquise valores atuais em mais de uma fonte.",
        ],
        questions: [
          list("Em quais empresas há trabalho para TI?", [
            "Em quase todos os setores",
            "Somente em fábricas de computador",
            "Somente em lojas de celular",
          ]),
          list("Qual ordem mostra o crescimento na carreira de TI?", [
            "Júnior, pleno, sênior",
            "Sênior, júnior, pleno",
            "Pleno, sênior, júnior",
          ]),
          list("Quem é o profissional júnior?", [
            "O que está no começo e precisa de apoio",
            "O que orienta e avalia os colegas da equipe",
            "O que já se aposentou",
          ]),
          list("O que se espera de um profissional sênior?", [
            "Resolver problemas difíceis e orientar",
            "Cumprir tarefas simples com ajuda constante",
            "Ter mais de 60 anos de idade",
          ]),
          list("De que depende o salário em TI?", [
            "Da área, do nível, da cidade e da empresa",
            "Somente da idade e do tempo de formado",
            "Somente da idade do candidato",
          ]),
          list("Onde pesquisar salários atuais?", [
            "Em guias salariais e sites de vagas",
            "Em uma revista de dez anos atrás",
            "Em um palpite de rede social",
          ]),
          list("Por que comparar mais de uma fonte de salário?", [
            "Os valores mudam entre as pesquisas",
            "Uma delas sempre está escondida",
            "Isso aumenta o seu salário",
          ]),
          list("Qual assunto está em crescimento na TI?", [
            "Inteligência artificial",
            "Disquetes",
            "Fax",
          ]),
          list("Trabalho remoto em TI permite o quê?", [
            "Atuar para empresas de outras cidades",
            "Trabalhar sem nenhuma entrega",
            "Dispensar o uso da internet",
          ]),
          list("Quem busca o primeiro emprego em TI deve mostrar o quê?", [
            "Projetos, cursos e vontade de aprender",
            "Dez anos de experiência inventada",
            "Só o desejo de ganhar bem",
          ]),
        ],
      },
      {
        title: "Na prática: planejar uma certificação",
        summary: [
          "Escolha a área, veja o que as vagas pedem, estude os fundamentos e só depois marque a prova.",
          "Coloque no plano o custo, o prazo e o material de estudo.",
          "Combine formação, certificação e projetos.",
        ],
        questions: [
          list("Lara quer trabalhar com redes. Qual plano faz sentido?", [
            "Curso de redes, prática e CCNA",
            "PMP, COBIT e depois redes",
            "Comprar a certificação pronta",
          ]),
          list("Hugo já é técnico e quer nuvem. Por onde começar?", [
            "Por uma de fundamentos, como AZ-900",
            "Por uma de especialista em segurança",
            "Por um curso de fotografia",
          ]),
          list("A prova custa caro. O que fazer?", [
            "Economizar e estudar antes de marcar",
            "Fazer sem estudar para ver no que dá",
            "Usar o cartão de um colega",
          ]),
          list(
            "Dez vagas da sua cidade pedem suporte e nenhuma pede SAP. O que estudar?",
            ["Suporte", "SAP, por ser diferente", "Nada, até mudar"],
          ),
          list("Nina tem certificação, mas nunca praticou. Qual é o risco?", [
            "Não conseguir fazer na hora do trabalho",
            "Perder o diploma do ensino médio",
            "Ser obrigada a devolver a prova",
          ]),
          list(
            "Iago tem diploma e quer se destacar. O que a certificação faz?",
            [
              "Comprova uma habilidade específica",
              "Troca o diploma por um maior",
              "Elimina a necessidade de currículo",
            ],
          ),
          list("A certificação de Ana venceu. O que colocar no currículo?", [
            "A data em que obteve, sem enganar",
            "Que ela vale para sempre",
            "Uma data inventada mais nova",
          ]),
          list("Qual sinal mostra que uma área está pedindo gente?", [
            "Muitas vagas abertas por meses",
            "Muitos memes sobre a área",
            "Um único anúncio antigo",
          ]),
          list("Você viu que um cargo paga muito. O que verificar?", [
            "O nível e a experiência pedidos",
            "O nome do dono da empresa",
            "A quantidade de letras do cargo",
          ]),
          list("O que escrever no seu projeto de carreira?", [
            "Uma certificação, o prazo e o motivo",
            "Todas as certificações que existem",
            "Só o preço da prova mais cara",
          ]),
        ],
      },
    ],
  },
  {
    title: "Unidade 4 · Design, computação gráfica e games",
    description: "Aulas 9 e 10",
    goal: "Conhecer o trabalho, o perfil e o mercado de quem cria imagens, vídeos, animações e jogos.",
    lessons: [
      {
        title: "Designer gráfico",
        summary: [
          "O designer gráfico comunica ideias com imagens: logotipos, cartazes, posts, embalagens e vídeos curtos.",
          "Usa programas como Photoshop, Illustrator, Canva, GIMP, Inkscape e Figma.",
          "O ponto de partida é o briefing: o que o cliente precisa, para quem e até quando.",
        ],
        questions: [
          list("O que faz um designer gráfico?", [
            "Cria peças visuais para comunicar",
            "Conserta placas de vídeo queimadas",
            "Instala cabos em prédios",
          ]),
          list("O que é um briefing?", [
            "O resumo do que o cliente precisa",
            "A conta que o cliente vai pagar",
            "A cópia final do arquivo",
          ]),
          cards("Qual programa é usado para editar fotos?", [
            "Photoshop",
            "Excel",
            "Packet Tracer",
          ]),
          cards("Qual destes programas é gratuito e trabalha com vetores?", [
            "Inkscape",
            "Illustrator",
            "Premiere",
          ]),
          list("O que é a identidade visual de uma marca?", [
            "Logotipo, cores e fontes que a representam",
            "O documento de identidade do dono",
            "O endereço da loja na internet",
          ]),
          list("Onde o designer mostra seus trabalhos?", [
            "No portfólio",
            "No título de eleitor",
            "No boletim",
          ]),
          list("O que considerar ao criar um post para uma escola infantil?", [
            "O público que vai ver",
            "O gosto pessoal do designer",
            "A maior quantidade de cores possível",
          ]),
          list("Por que não usar qualquer imagem da internet?", [
            "Ela pode ter direitos autorais",
            "Ela fica pequena no celular",
            "Ela gasta mais energia",
          ]),
          cards("Qual formato de logotipo aumenta sem perder qualidade?", [
            "Vetor",
            "Foto JPG",
            "Print de tela",
          ]),
          list("Como o designer pode trabalhar?", [
            "Em agência, empresa ou como freelancer",
            "Somente em gráficas do governo",
            "Somente dentro de escolas",
          ]),
        ],
      },
      {
        title: "Perfil do designer e redes sociais",
        summary: [
          "Criatividade, atenção aos detalhes, organização e saber ouvir críticas contam muito.",
          "Para redes sociais, pense no formato, no texto curto e no contraste.",
          "Composição, cor, tipografia e hierarquia são a base.",
        ],
        questions: [
          list("Qual habilidade ajuda muito o designer?", [
            "Saber ouvir o cliente",
            "Decorar comandos de rede",
            "Digitar sem olhar o teclado",
          ]),
          list("O cliente pediu mudanças na arte. Qual é a melhor atitude?", [
            "Entender o motivo e ajustar",
            "Discutir até ele desistir",
            "Entregar igual e não avisar",
          ]),
          list("O que é tipografia?", [
            "O uso e a escolha das letras",
            "O estudo dos mapas de relevo",
            "O peso do papel",
          ]),
          list("O que é hierarquia visual?", [
            "Mostrar primeiro o mais importante",
            "Usar todas as letras do mesmo tamanho",
            "Colocar o chefe na foto",
          ]),
          cards("Texto amarelo em fundo branco tem qual problema?", [
            "Pouco contraste",
            "Muito peso",
            "Falta de margem",
          ]),
          list("O post tem muito texto e ninguém lê. O que fazer?", [
            "Resumir e destacar a ideia central",
            "Diminuir a letra para caber mais",
            "Colocar mais um parágrafo",
          ]),
          list("O que é um banco de imagens?", [
            "Site com fotos para usar com licença",
            "Pasta de fotos que qualquer um pode vender",
            "Pasta de fotos da família",
          ]),
          list("Para que serve um calendário de publicações?", [
            "Planejar o que postar e quando",
            "Marcar as férias da equipe",
            "Contar os seguidores",
          ]),
          cards("Um vídeo curto para celular costuma ter qual posição?", [
            "Vertical",
            "Horizontal",
            "Inclinada",
          ]),
          list("O que não pode faltar no portfólio?", [
            "Seus melhores trabalhos, explicados",
            "Todos os rascunhos já feitos",
            "Trabalhos de outras pessoas",
          ]),
        ],
      },
      {
        title: "Computação gráfica",
        summary: [
          "Computação gráfica cria e trata imagens com o computador: modelos 3D, animações, efeitos e simulações.",
          "Áreas: cinema, publicidade, arquitetura, medicina, jogos.",
          "Ferramentas: Blender (gratuito), Maya, 3ds Max, After Effects.",
        ],
        questions: [
          list("O que a computação gráfica faz?", [
            "Cria imagens e animações no computador",
            "Calcula a folha de pagamento da empresa",
            "Protege a rede contra invasores",
          ]),
          cards("Qual programa de 3D é gratuito?", [
            "Blender",
            "Maya",
            "3ds Max",
          ]),
          list("O que é modelagem 3D?", [
            "Criar a forma de um objeto no computador",
            "Tirar três fotos do mesmo objeto",
            "Imprimir o desenho em três folhas",
          ]),
          list("O que é renderizar?", [
            "Gerar a imagem final da cena",
            "Apagar os arquivos antigos",
            "Ligar o computador na rede",
          ]),
          list("Como a arquitetura usa computação gráfica?", [
            "Mostrando o prédio antes de construir",
            "Assinando o contrato com a obra",
            "Medindo a chuva no terreno",
          ]),
          list("O que são efeitos visuais no cinema?", [
            "Imagens criadas e somadas às filmagens",
            "Os aplausos no final da sessão",
            "As luzes acesas da sala",
          ]),
          cards("Qual peça do computador mais ajuda nesse trabalho?", [
            "Placa de vídeo",
            "Leitor de cartão",
            "Caixa de som",
          ]),
          list("O que é animação?", [
            "Dar movimento a imagens ou objetos",
            "Escolher a melhor foto de uma sequência",
            "Aumentar o brilho da foto",
          ]),
          list("Qual característica combina com essa área?", [
            "Paciência e olhar para detalhes",
            "Medo de aprender programas novos",
            "Pressa para entregar sem revisar",
          ]),
          list("Qual destes é um cargo da área?", [
            "Animador 3D",
            "Analista de folha",
            "Cabista",
          ]),
        ],
      },
      {
        title: "Desenvolvimento de games",
        summary: [
          "Um jogo é feito por equipe: programação, arte, som, design de fases, testes e gestão.",
          "Game designer cria regras e experiência. Programador faz funcionar. Artista faz o visual.",
          "Motores comuns: Unity (C#), Unreal (C++) e Godot (gratuito e de código aberto).",
        ],
        questions: [
          list("O que faz o game designer?", [
            "Cria as regras e a experiência do jogo",
            "Vende os jogos em lojas físicas",
            "Conserta os controles quebrados",
          ]),
          list("O que faz o programador de jogos?", [
            "Faz o jogo funcionar com código",
            "Desenha a capa da caixa",
            "Escreve a crítica do jogo",
          ]),
          list("O que é um motor de jogo (engine)?", [
            "Programa que reúne recursos para criar jogos",
            "A peça do videogame que processa as imagens",
            "O jogador mais forte da equipe",
          ]),
          cards("Qual linguagem é usada no Unity?", ["C#", "HTML", "SQL"]),
          cards("Qual motor é gratuito e de código aberto?", [
            "Godot",
            "Photoshop",
            "Excel",
          ]),
          list("O que faz o testador de jogos (QA)?", [
            "Procura e descreve erros",
            "Joga só por diversão",
            "Escolhe o preço do jogo",
          ]),
          list("Por que matemática ajuda em jogos?", [
            "Para movimento, colisão e pontuação",
            "Para contar as horas dormidas",
            "Para dar nome aos personagens",
          ]),
          list("O que é um GDD?", [
            "O documento que descreve o jogo",
            "O disco onde o jogo é vendido",
            "O prêmio de melhor jogo",
          ]),
          list("Quem quer começar a criar jogos deve fazer o quê?", [
            "Um jogo pequeno e terminar",
            "Um jogo on-line gigante sozinho",
            "Esperar comprar o melhor computador",
          ]),
          list("O que é uma game jam?", [
            "Evento para criar um jogo em pouco tempo",
            "Campeonato de quem joga mais horas",
            "Loja de jogos usados",
          ]),
        ],
      },
      {
        title: "Mercado e prática criativa",
        summary: [
          "O ganho varia: por projeto, por mês, por cidade, por nível. Pesquise antes de dar preço.",
          "Freelancer combina por escrito: o que entrega, prazo, valor e número de alterações.",
          "Portfólio pesa tanto quanto o diploma nessas áreas.",
        ],
        questions: [
          list("Um cliente pede um logotipo. O que combinar antes?", [
            "Entrega, prazo, valor e alterações",
            "Só o valor, o resto se resolve depois",
            "O horário do almoço dele",
          ]),
          list("O cliente oferece pagar com divulgação. O que considerar?", [
            "Seu trabalho tem valor e custo",
            "Aceitar sempre, sem perguntar",
            "Fazer pela metade e não avisar",
          ]),
          list("Como calcular o preço de um projeto?", [
            "Pelas horas, pelo custo e pelo mercado",
            "Pelo humor do dia",
            "Pelo menor valor que encontrar",
          ]),
          list("Você não tem clientes ainda. Como montar o portfólio?", [
            "Criando projetos fictícios próprios",
            "Copiando os de outros designers",
            "Deixando em branco até conseguir",
          ]),
          list(
            "Tina gosta de regras e desafios em jogos. Qual função combina?",
            [
              "Game designer",
              "Técnica de impressoras",
              "Administradora de redes",
            ],
          ),
          list(
            "Leo gosta de esculpir personagens no computador. Qual função combina?",
            ["Modelador 3D", "Testador de rede", "Analista de suporte"],
          ),
          list("Vera cria posts para lojas do bairro. Qual área é essa?", [
            "Design gráfico",
            "Segurança da informação",
            "Banco de dados",
          ]),
          list("Qual vantagem tem o jogo independente (indie)?", [
            "Equipe pequena e liberdade criativa",
            "Dinheiro garantido pelo governo",
            "Dispensa de testes",
          ]),
          list("Quem é bom de arte e de programação pode atuar onde?", [
            "Em jogos e interfaces",
            "Somente em cartórios",
            "Somente em suporte",
          ]),
          list("Onde encontrar vagas criativas em TI?", [
            "LinkedIn, Behance e sites de freelancer",
            "Em grupos de compra e venda de usados",
            "Previsão do tempo",
          ]),
        ],
      },
    ],
  },
  {
    title: "Unidade 5 · Suporte, redes e segurança",
    description: "Aulas 11 a 14",
    goal: "Conhecer quem mantém computadores, redes e dados funcionando com segurança.",
    lessons: [
      {
        title: "Assistência técnica",
        summary: [
          "O técnico monta, testa e conserta computadores, notebooks e impressoras, e instala sistemas.",
          "Atender bem é metade do trabalho: ouvir, explicar sem termos difíceis e cumprir o prazo.",
          "Antes de mexer, pergunte sobre os dados e faça backup.",
        ],
        questions: [
          list("O que faz o técnico de assistência em informática?", [
            "Diagnostica e conserta equipamentos",
            "Cria campanhas de propaganda",
            "Escreve as leis da internet",
          ]),
          list(
            "O cliente diz que o computador não liga. O que verificar primeiro?",
            [
              "A energia e os cabos",
              "A senha das redes sociais",
              "A versão do navegador",
            ],
          ),
          list("Antes de formatar, qual pergunta é obrigatória?", [
            "Há arquivos importantes para salvar?",
            "O computador tem quantos anos de uso?",
            "O senhor gosta de jogos?",
          ]),
          list("Por que usar pulseira antiestática?", [
            "Para não danificar peças com eletricidade",
            "Para medir os batimentos do técnico",
            "Para segurar as ferramentas na mão",
          ]),
          list("O que é diagnóstico?", [
            "Descobrir a causa do problema",
            "Dar o desconto ao cliente",
            "Trocar todas as peças",
          ]),
          list("Como explicar o defeito ao cliente?", [
            "Com palavras simples e honestas",
            "Com o maior número de siglas",
            "Dizendo que ele não entenderia",
          ]),
          list(
            "Você viu fotos pessoais no computador do cliente. O que fazer?",
            [
              "Respeitar e não abrir",
              "Copiar para mostrar aos amigos",
              "Comentar com o cliente",
            ],
          ),
          list("O que entregar ao receber um equipamento?", [
            "Uma ordem de serviço",
            "Um cartão de aniversário",
            "A senha da oficina",
          ]),
          list(
            "A peça custa mais que um computador usado igual. O que fazer?",
            [
              "Avisar e deixar o cliente decidir",
              "Trocar a peça e contar o valor só na entrega",
              "Devolver sem dizer nada",
            ],
          ),
          list("Qual habilidade se destaca nesse trabalho?", [
            "Raciocínio para testar hipóteses",
            "Voz forte para falar em público",
            "Talento para o desenho",
          ]),
        ],
      },
      {
        title: "Suporte e oportunidades em hardware",
        summary: [
          "Suporte de nível 1 atende o básico. Níveis 2 e 3 resolvem casos mais difíceis.",
          "Help desk registra chamados e acompanha até a solução.",
          "Há trabalho em lojas, escolas, hospitais, empresas e por conta própria.",
        ],
        questions: [
          list("O que é help desk?", [
            "Central que atende chamados de usuários",
            "Mesa especial para desenho técnico",
            "Curso para aprender inglês",
          ]),
          list("O que faz o suporte nível 1?", [
            "Atende primeiro e resolve o básico",
            "Resolve sozinho os casos mais complexos",
            "Cria o sistema operacional",
          ]),
          list("Quando um chamado passa para o nível 2?", [
            "Quando o problema é mais complexo",
            "Quando o usuário é simpático",
            "Quando termina a semana",
          ]),
          list("Para que registrar cada chamado?", [
            "Para acompanhar e ter histórico",
            "Para ocupar o tempo da equipe",
            "Para punir quem ligou",
          ]),
          list("O usuário está nervoso ao telefone. O que fazer?", [
            "Ouvir com calma e ajudar",
            "Desligar na primeira reclamação",
            "Falar mais alto que ele",
          ]),
          list("O que é acesso remoto no suporte?", [
            "Ajudar pelo computador, à distância",
            "Atender só clientes do interior",
            "Consertar na casa do técnico",
          ]),
          list("Antes de usar o acesso remoto, o que é preciso?", [
            "Autorização do usuário",
            "Senha do banco do usuário",
            "Foto do usuário",
          ]),
          list("O que é manutenção preventiva?", [
            "Cuidar antes de dar defeito",
            "Consertar depois que quebrou",
            "Trocar tudo todo mês",
          ]),
          list("Qual destes é um exemplo de manutenção preventiva?", [
            "Limpeza e troca de pasta térmica",
            "Compra de um computador novo",
            "Conserto da tela quebrada",
          ]),
          list("O técnico pode abrir o próprio negócio? Como?", [
            "Sim, formalizado como MEI ou empresa",
            "Não, só empresa grande conserta",
            "Só depois de se aposentar",
          ]),
        ],
      },
      {
        title: "Provedores e projeto de redes",
        summary: [
          "O provedor leva internet a casas e empresas. Tem atendimento, técnicos de campo, equipe de rede e vendas.",
          "O projeto de rede define equipamentos, cabos, pontos, segurança e custo antes da instalação.",
          "Cabeamento estruturado organiza os cabos por norma. Trabalho em altura exige treinamento e proteção.",
        ],
        questions: [
          list("O que faz um provedor de internet?", [
            "Leva a conexão até os clientes",
            "Fabrica os celulares",
            "Escreve as páginas dos sites",
          ]),
          list("O que faz o técnico de instalação do provedor?", [
            "Instala e testa a conexão no cliente",
            "Configura os servidores da rede central",
            "Cria os anúncios da empresa",
          ]),
          cards("Qual tecnologia é muito usada na internet de hoje?", [
            "Fibra óptica",
            "Linha discada",
            "Cabo de som",
          ]),
          list("O que é um projeto de rede?", [
            "O plano da rede antes de instalar",
            "A lista de sites que os usuários podem abrir",
            "A nota fiscal do roteador",
          ]),
          list("O que perguntar antes de projetar a rede de uma escola?", [
            "Quantas pessoas e aparelhos vão usar",
            "Qual é a melhor aluna da turma",
            "Que música toca no recreio",
          ]),
          list("O que é cabeamento estruturado?", [
            "Cabos organizados segundo normas",
            "Cabos enrolados na parede",
            "Cabos emendados com fita",
          ]),
          list("Por que identificar os cabos com etiquetas?", [
            "Para achar o problema rápido",
            "Para deixar a rede colorida",
            "Para o cabo durar mais",
          ]),
          list("Subir em poste sem equipamento de proteção é o quê?", [
            "Um risco grave e proibido",
            "Um jeito de ganhar tempo",
            "Uma prova de coragem",
          ]),
          list("Qual cargo cuida da rede central do provedor?", [
            "Analista de redes",
            "Vendedor externo",
            "Recepcionista",
          ]),
          list("Qual ferramenta simula redes para estudar?", [
            "Cisco Packet Tracer",
            "Adobe Photoshop",
            "LibreOffice Impress",
          ]),
        ],
      },
      {
        title: "Administrador de redes",
        summary: [
          "Cuida de servidores, usuários, permissões, backup e disponibilidade.",
          "Usa Linux e Windows Server, monitora a rede e documenta tudo.",
          "Calma sob pressão e organização são essenciais: quando a rede cai, todos param.",
        ],
        questions: [
          list("O que faz o administrador de redes?", [
            "Mantém servidores e rede funcionando",
            "Atende na recepção da empresa",
            "Cria os desenhos do site",
          ]),
          list("O que é um servidor?", [
            "Computador que fornece serviços a outros",
            "Pessoa que serve o café da reunião",
            "Programa que apaga vírus",
          ]),
          list("Quais sistemas são comuns em servidores?", [
            "Linux e Windows Server",
            "Android e iOS atualizados",
            "Paint e WordPad",
          ]),
          list("Um funcionário saiu da empresa. O que o administrador faz?", [
            "Desativa o acesso dele",
            "Dá a senha dele a outra pessoa",
            "Apaga a rede inteira",
          ]),
          list("Por que cada usuário deve ter sua própria conta?", [
            "Para controlar acesso e saber quem fez",
            "Para gastar mais espaço em disco",
            "Para o computador ficar bonito",
          ]),
          list("O que é monitorar a rede?", [
            "Acompanhar o funcionamento e os alertas",
            "Ler as conversas dos colegas de trabalho",
            "Trocar o monitor das salas",
          ]),
          list("Por que documentar a rede?", [
            "Outra pessoa consegue dar continuidade",
            "O documento acelera a internet",
            "A lei exige um livro por cabo",
          ]),
          list("A rede caiu e todos reclamam. Qual é a melhor postura?", [
            "Investigar com método e informar",
            "Culpar o provedor sem verificar",
            "Sair e esperar voltar",
          ]),
          list("Quando fazer uma mudança arriscada no servidor?", [
            "Fora do horário de uso, com backup",
            "No meio do expediente, sem avisar",
            "Na hora da reunião mais importante",
          ]),
          list("Qual atitude é antiética nesse cargo?", [
            "Ler e-mails dos colegas por curiosidade",
            "Trocar a própria senha com frequência",
            "Registrar o que foi alterado",
          ]),
        ],
      },
      {
        title: "Segurança da informação",
        summary: [
          "Protege três coisas: confidencialidade, integridade e disponibilidade.",
          "Áreas: defesa (blue team), testes autorizados (red team), resposta a incidentes, políticas e privacidade.",
          "Testar um sistema sem autorização é crime, mesmo sem causar dano.",
        ],
        questions: [
          list("O que é confidencialidade?", [
            "Só quem pode acessa a informação",
            "A informação está sempre no ar",
            "A informação é pública",
          ]),
          list("O que é integridade?", [
            "A informação não foi alterada sem permissão",
            "A informação está guardada em papel",
            "A informação é curta e clara",
          ]),
          list("O que é disponibilidade?", [
            "O acesso funciona quando é preciso",
            "A informação só pode ser lida pelo dono",
            "O sistema é gratuito",
          ]),
          list("O que faz um pentester?", [
            "Testa a segurança com autorização",
            "Pinta os equipamentos da empresa",
            "Vende antivírus nas ruas",
          ]),
          list("Invadir um site só para mostrar a falha é permitido?", [
            "Não, sem autorização é crime",
            "Sim, se a intenção for boa",
            "Sim, se for um site pequeno",
          ]),
          list("O que é o blue team?", [
            "A equipe de defesa",
            "A equipe de vendas",
            "A equipe de limpeza",
          ]),
          list("O que é um incidente de segurança?", [
            "Um evento que ameaça os dados",
            "Uma atualização programada",
            "Uma reunião da equipe",
          ]),
          cards("Qual lei trata dos dados pessoais no Brasil?", [
            "LGPD",
            "CLT",
            "ECA",
          ]),
          list("Qual característica é essencial nessa profissão?", [
            "Ética e discrição",
            "Gosto por aparecer",
            "Pressa em publicar falhas",
          ]),
          list("Você achou uma falha no site da escola. O que fazer?", [
            "Avisar a direção, sem explorar",
            "Baixar os dados para provar",
            "Postar como se faz",
          ]),
        ],
      },
      {
        title: "Na prática: infraestrutura e segurança",
        summary: [
          "Cada caso mostra uma situação real. Pense em quem resolve e qual atitude é certa.",
          "Compare o perfil de cada função com o seu.",
          "Pesquise vagas dessas áreas na sua região.",
        ],
        questions: [
          list("A impressora da secretaria parou. Quem atende primeiro?", [
            "O suporte técnico",
            "O desenvolvedor de jogos",
            "O cientista de dados",
          ]),
          list("Um bairro inteiro ficou sem internet. Quem age?", [
            "A equipe do provedor",
            "O designer da empresa",
            "O técnico da escola",
          ]),
          list(
            "Uma empresa vai mudar de prédio e precisa de rede. Quem chamar?",
            [
              "Um projetista de redes",
              "Um editor de vídeo",
              "Um professor de licenciatura",
            ],
          ),
          list("Senhas de clientes vazaram. Quem conduz a resposta?", [
            "A equipe de segurança",
            "A equipe de vendas",
            "O suporte de impressoras",
          ]),
          list(
            "Rita gosta de rua, ferramentas e contato com pessoas. O que combina?",
            [
              "Técnica de campo em provedor",
              "Programadora de back-end",
              "Modeladora 3D",
            ],
          ),
          list(
            "Igor gosta de servidores e de automatizar tarefas. O que combina?",
            [
              "Administração de redes",
              "Design para redes sociais",
              "Atendimento de loja",
            ],
          ),
          list(
            "Sara gosta de investigar e tem forte senso ético. O que combina?",
            [
              "Segurança da informação",
              "Venda de acessórios",
              "Criação de logotipos",
            ],
          ),
          list(
            "O cliente pede para você instalar um programa pirata. O que fazer?",
            [
              "Recusar e oferecer opção legal",
              "Instalar e cobrar mais caro",
              "Instalar e pedir segredo",
            ],
          ),
          list(
            "Você quer saber quanto ganha um analista de redes na sua cidade. O que fazer?",
            [
              "Comparar guias salariais e vagas locais",
              "Usar o valor do primeiro site que aparecer",
              "Usar um valor de outro país",
            ],
          ),
          list("Qual conhecimento serve para todas estas áreas?", [
            "Fundamentos de redes e sistemas",
            "Edição de vídeo e animação",
            "Desenho de personagens",
          ]),
        ],
      },
    ],
  },
  {
    title: "Unidade 6 · Desenvolvimento, sistemas e dados",
    description: "Aulas 15 a 17",
    goal: "Conhecer quem cria sites, aplicativos e sistemas e quem transforma dados em decisões.",
    lessons: [
      {
        title: "Desenvolvedor web: front-end",
        summary: [
          "Front-end é a parte que o usuário vê e usa.",
          "Base: HTML (estrutura), CSS (aparência) e JavaScript (comportamento). Depois vêm React, Vue e Angular.",
          "O site deve funcionar no celular e ser acessível a todos.",
        ],
        questions: [
          list("O que é o front-end?", [
            "A parte do site que o usuário vê",
            "O servidor que guarda os dados",
            "A frente do prédio da empresa",
          ]),
          list("Para que serve o HTML?", [
            "Dar estrutura à página",
            "Guardar senhas no banco",
            "Resfriar o servidor",
          ]),
          list("Para que serve o CSS?", [
            "Cuidar da aparência",
            "Criar o banco de dados",
            "Enviar e-mails",
          ]),
          list("Para que serve o JavaScript?", [
            "Dar comportamento à página",
            "Escolher o domínio do site",
            "Imprimir a página",
          ]),
          list("O que é um site responsivo?", [
            "O que se adapta ao tamanho da tela",
            "O que responde às mensagens na hora",
            "O que carrega só no computador",
          ]),
          list("O que é acessibilidade na web?", [
            "Todos conseguem usar, com ou sem deficiência",
            "O site abre sem precisar de internet",
            "O site é mais barato que os outros",
          ]),
          cards("React e Vue são usados em qual parte?", [
            "Front-end",
            "Banco de dados",
            "Cabeamento",
          ]),
          list("O botão não funciona no celular. Quem resolve?", [
            "O front-end",
            "O técnico de impressora",
            "O gerente de vendas",
          ]),
          list("Qual área conversa muito com o front-end?", [
            "Design de interface (UI/UX)",
            "Manutenção de nobreak",
            "Contabilidade",
          ]),
          list("Como mostrar que você sabe front-end?", [
            "Publicando páginas que você fez",
            "Decorando a história da internet",
            "Usando muito as redes sociais",
          ]),
        ],
      },
      {
        title: "Desenvolvedor web: back-end e full-stack",
        summary: [
          "Back-end cuida das regras, dos dados e da segurança, no servidor.",
          "Linguagens: PHP, Python, Java, C#, JavaScript (Node.js). Bancos: MySQL, PostgreSQL.",
          "Full-stack atua nas duas partes.",
        ],
        questions: [
          list("O que é o back-end?", [
            "A parte que roda no servidor",
            "A parte de trás do monitor",
            "O menu lateral do site",
          ]),
          list("O que o back-end faz em um login?", [
            "Confere usuário e senha",
            "Escolhe a cor do botão",
            "Desenha o ícone de usuário",
          ]),
          cards("Qual destas é uma linguagem de back-end?", [
            "Python",
            "CSS",
            "HTML",
          ]),
          list("O que é um banco de dados?", [
            "Onde as informações ficam organizadas",
            "Um banco que atende só empresas de TI",
            "Uma pasta com imagens do site",
          ]),
          cards("Qual linguagem consulta bancos de dados?", [
            "SQL",
            "CSS",
            "HTML",
          ]),
          list("O que faz o full-stack?", [
            "Trabalha no front-end e no back-end",
            "Trabalha só com servidores antigos",
            "Vende o site para os clientes",
          ]),
          list("O que é uma API?", [
            "Um meio de um sistema conversar com outro",
            "Um programa que protege o sistema de vírus",
            "Uma marca de roteador",
          ]),
          list("O iniciante deve aprender tudo de uma vez?", [
            "Não, melhor dominar uma base primeiro",
            "Sim, dez linguagens no primeiro mês",
            "Sim, senão perde a vaga",
          ]),
          list("Um programador júnior trava em um erro. O que fazer?", [
            "Pesquisar, tentar e pedir ajuda",
            "Esconder até alguém descobrir",
            "Apagar o projeto",
          ]),
          list("Para que serve o Git?", [
            "Controlar versões do código",
            "Desenhar telas",
            "Medir a velocidade da rede",
          ]),
        ],
      },
      {
        title: "Desenvolvimento desktop",
        summary: [
          "Aplicação desktop é instalada no computador, como o LibreOffice.",
          "Linguagens comuns: C#, Java, C++, Python e, com Electron, JavaScript.",
          "Funciona sem internet e usa recursos da máquina, mas precisa ser instalada e atualizada em cada uma.",
        ],
        questions: [
          list("O que é uma aplicação desktop?", [
            "Programa instalado no computador",
            "Página aberta no navegador",
            "Aplicativo só para relógio",
          ]),
          list("Qual destes é um programa desktop?", [
            "LibreOffice Writer",
            "Site da prefeitura",
            "Google Maps no navegador",
          ]),
          cards("Qual linguagem é comum em programas para Windows?", [
            "C#",
            "HTML",
            "CSS",
          ]),
          list("Qual é uma vantagem do programa desktop?", [
            "Pode funcionar sem internet",
            "Nunca precisa de atualização",
            "Funciona em qualquer celular",
          ]),
          list("Qual é uma desvantagem do programa desktop?", [
            "Precisa ser instalado em cada máquina",
            "Deixa de funcionar quando a internet cai",
            "Não consegue salvar arquivos",
          ]),
          list("Onde sistemas desktop ainda são comuns?", [
            "Em caixas de loja e fábricas",
            "Em nenhum lugar, acabaram",
            "Somente em museus",
          ]),
          list("O que é um instalador?", [
            "O programa que coloca outro no computador",
            "O programa que apaga os arquivos antigos",
            "O cabo de energia",
          ]),
          list("O que é a interface de um programa?", [
            "A parte com que o usuário interage",
            "O código que ninguém pode ver",
            "O manual impresso",
          ]),
          list(
            "Um sistema precisa ler uma balança ligada ao computador. O que costuma servir bem?",
            ["Um programa desktop", "Um cartaz impresso", "Uma rede social"],
          ),
          list("O que o programador deve fazer antes de entregar?", [
            "Testar em mais de um computador",
            "Entregar e esperar reclamações",
            "Apagar o código original",
          ]),
        ],
      },
      {
        title: "Desenvolvimento mobile",
        summary: [
          "Mobile é para celular e tablet. Android usa Kotlin; iPhone usa Swift.",
          "Flutter e React Native fazem um código servir aos dois.",
          "O app é publicado na Google Play e na App Store, que têm regras de aprovação.",
        ],
        questions: [
          list("O que faz o desenvolvedor mobile?", [
            "Cria aplicativos para celular",
            "Conserta telas de celular",
            "Vende planos de telefonia",
          ]),
          cards("Qual linguagem é usada em apps nativos Android?", [
            "Kotlin",
            "Swift",
            "CSS",
          ]),
          cards("Qual linguagem é usada em apps nativos de iPhone?", [
            "Swift",
            "Kotlin",
            "PHP",
          ]),
          list("O que o Flutter permite?", [
            "Um código para Android e iPhone",
            "Usar o celular sem bateria",
            "Criar celulares em 3D",
          ]),
          cards("Onde se publica um app Android?", [
            "Google Play",
            "Google Agenda",
            "App Store",
          ]),
          list("O app pede sua localização sem motivo. Qual é o problema?", [
            "Desrespeito à privacidade",
            "Falta de botões na tela inicial",
            "Falta de cores",
          ]),
          list("O que considerar em um app usado na rua?", [
            "Pouca bateria, sol e internet instável",
            "O tamanho da mesa do escritório",
            "A marca da roupa do usuário",
          ]),
          list("Por que testar em aparelhos diferentes?", [
            "Telas e versões mudam",
            "Os celulares ficam com ciúme",
            "A loja paga por aparelho",
          ]),
          list("O que é um protótipo de app?", [
            "Um modelo para testar a ideia",
            "A primeira versão publicada na loja de apps",
            "O manual do celular",
          ]),
          list(
            "Uma ideia de app para a escola surgiu. Qual é o primeiro passo?",
            [
              "Conversar com quem vai usar",
              "Comprar um celular novo",
              "Publicar na loja no mesmo dia",
            ],
          ),
        ],
      },
      {
        title: "Análise de sistemas",
        summary: [
          "O analista descobre o que as pessoas precisam e transforma isso em requisitos claros.",
          "Requisito diz o que o sistema deve fazer. O analista liga clientes e programadores.",
          "Boa escuta, escrita clara e lógica são a base.",
        ],
        questions: [
          list("O que faz o analista de sistemas?", [
            "Entende a necessidade e define a solução",
            "Conserta o teclado dos clientes",
            "Desenha os personagens do sistema",
          ]),
          list("O que é um requisito?", [
            "Algo que o sistema deve fazer",
            "O preço final do sistema",
            "O nome do programador",
          ]),
          list("Qual destes é um requisito bem escrito?", [
            "O aluno deve ver suas notas por bimestre",
            "O sistema deve ser muito legal",
            "A tela deve ficar mais ou menos",
          ]),
          list("Como o analista descobre o que é preciso?", [
            "Com entrevistas e observação",
            "Adivinhando pelo nome da empresa",
            "Lendo a sorte",
          ]),
          list("Entre quem o analista faz a ponte?", [
            "Clientes e programadores",
            "Programadores e designers",
            "Alunos e pais",
          ]),
          list("O cliente muda de ideia no meio do projeto. O que fazer?", [
            "Avaliar o impacto e combinar o novo prazo",
            "Fazer escondido e não avisar ninguém",
            "Encerrar o projeto na hora",
          ]),
          list("Para que servem os diagramas?", [
            "Explicar o sistema de forma visual",
            "Substituir os testes do sistema pronto",
            "Esconder os erros",
          ]),
          cards("Qual habilidade é essencial ao analista?", [
            "Comunicação",
            "Força física",
            "Desenho realista",
          ]),
          list("O cliente diz: quero um sistema rápido. O que perguntar?", [
            "Quantos segundos é rápido para você?",
            "Posso escolher eu mesmo quanto é rápido?",
            "Qual é o seu time?",
          ]),
          list("Qual curso prepara bem para essa função?", [
            "Análise e Desenvolvimento de Sistemas",
            "Técnico em Manutenção de Computadores",
            "Design de Interiores",
          ]),
        ],
      },
      {
        title: "Ciência de dados",
        summary: [
          "O cientista de dados usa estatística, programação e conhecimento do negócio para responder perguntas.",
          "Machine learning: o computador aprende padrões com exemplos.",
          "Caminho: pergunta, coleta, limpeza, análise e comunicação do resultado.",
        ],
        questions: [
          list("O que faz o cientista de dados?", [
            "Encontra respostas em grandes volumes de dados",
            "Guarda os documentos em papel da empresa",
            "Instala os computadores da sala",
          ]),
          list("Quais conhecimentos ele combina?", [
            "Estatística, programação e negócio",
            "Desenho, animação e edição de vídeo",
            "Elétrica, solda e pintura",
          ]),
          cards("Qual linguagem é muito usada em ciência de dados?", [
            "Python",
            "HTML",
            "CSS",
          ]),
          list("O que é machine learning?", [
            "O computador aprende com exemplos",
            "A máquina que lava os servidores",
            "Um curso para operar máquinas",
          ]),
          list("Qual destes usa machine learning?", [
            "Sugestão de filmes parecidos",
            "Contador de palavras do Writer",
            "Régua do Writer",
          ]),
          list("O que é limpar os dados?", [
            "Corrigir erros e repetições",
            "Apagar tudo e recomeçar",
            "Passar pano no servidor",
          ]),
          list("Os dados tinham só homens. Qual é o risco do resultado?", [
            "Ser injusto com outros grupos",
            "Ficar mais preciso para todos",
            "Ser mais bonito no gráfico",
          ]),
          list("Como apresentar o resultado para o diretor?", [
            "Com gráfico simples e conclusão clara",
            "Com a tabela completa, linha por linha",
            "Com o código impresso",
          ]),
          list("Qual profissional organiza e entrega os dados para análise?", [
            "Engenheiro de dados",
            "Designer gráfico",
            "Cabista",
          ]),
          list("Dados de clientes podem ser usados de qualquer jeito?", [
            "Não, é preciso respeitar a LGPD",
            "Sim, porque já estão no sistema",
            "Sim, se ninguém souber",
          ]),
        ],
      },
      {
        title: "Na prática: quem faz o quê?",
        summary: [
          "Projetos de software juntam várias funções.",
          "Observe o que cada pessoa gosta de fazer e o que o problema pede.",
          "Pesquise salários pelo nível: estágio, júnior, pleno e sênior.",
        ],
        questions: [
          cards("O site demora para salvar o cadastro. Quem investiga?", [
            "Back-end",
            "Designer",
            "Técnico de campo",
          ]),
          list("O texto do site sai da tela no celular. Quem corrige?", [
            "Front-end",
            "Administrador de redes",
            "Cientista de dados",
          ]),
          list(
            "A loja quer prever quanto vai vender em dezembro. Quem ajuda?",
            ["Cientista de dados", "Técnico de impressora", "Animador 3D"],
          ),
          list(
            "A escola quer um sistema, mas não sabe explicar o que precisa. Quem começa?",
            ["Analista de sistemas", "Testador de jogos", "Vendedor"],
          ),
          list("Uma padaria quer um app de pedidos. Quem cria?", [
            "Desenvolvedor mobile",
            "Projetista de redes",
            "Suporte nível 1",
          ]),
          cards(
            "Malu gosta de lógica e não liga para o visual. O que combina?",
            ["Back-end", "Design gráfico", "Front-end"],
          ),
          list(
            "Beto gosta de ver o resultado na tela na hora. O que combina?",
            ["Front-end", "Administração de banco de dados", "Cabeamento"],
          ),
          list("Zé gosta de números, gráficos e perguntas. O que combina?", [
            "Ciência de dados",
            "Assistência técnica",
            "Edição de vídeo",
          ]),
          list("Nas vagas de júnior, o que aparece com frequência?", [
            "Base sólida e projetos próprios",
            "Vinte anos de experiência",
            "Título de doutor",
          ]),
          list("O que anotar no projeto de carreira depois desta unidade?", [
            "Duas áreas que mais chamaram a atenção",
            "O nome de todas as linguagens que existem",
            "A senha do seu GitHub",
          ]),
        ],
      },
      {
        title: "Revisão: formação e áreas de TI",
        summary: [
          "Revise as unidades 1 a 6: mundo do trabalho, formação, certificações e áreas.",
          "Volte às atividades em que você mais errou.",
          "Aqui as questões misturam os assuntos.",
        ],
        questions: [
          cards("Uma atividade útil sem salário, como voluntariado, é o quê?", [
            "Trabalho",
            "Emprego",
            "Cargo",
          ]),
          cards("Qual formação é superior e mais curta?", [
            "Tecnólogo",
            "Bacharelado",
            "Técnico",
          ]),
          cards("Qual formação prepara professores?", [
            "Licenciatura",
            "Tecnólogo",
            "Técnico",
          ]),
          cards("CCNA combina com qual carreira?", [
            "Redes",
            "Games",
            "Design",
          ]),
          list("Quem cria a identidade visual de uma loja?", [
            "Designer gráfico",
            "Analista de redes",
            "Pentester",
          ]),
          list("Qual área protege os dados da empresa?", [
            "Segurança da informação",
            "Computação gráfica",
            "Assistência técnica",
          ]),
          list("O que é um profissional pleno?", [
            "O que está entre o júnior e o sênior",
            "O que acabou de entrar na faculdade",
            "O que comanda a empresa toda",
          ]),
          list("Kotlin e Swift são usados em quê?", [
            "Aplicativos de celular",
            "Configuração de servidores",
            "Cartazes",
          ]),
          cards("Qual motor serve para criar jogos?", [
            "Unity",
            "MySQL",
            "Trello",
          ]),
          list("Quem transforma a necessidade do cliente em requisitos?", [
            "Analista de sistemas",
            "Animador 3D",
            "Técnico de campo",
          ]),
        ],
      },
    ],
  },
  {
    title: "Unidade 7 · Autoconhecimento e perfil profissional",
    description: "Aulas 18, 19 e 25",
    goal: "Reconhecer seus pontos fortes, separar hard skills de soft skills e desenhar seu perfil profissional.",
    lessons: [
      {
        title: "Autoconhecimento",
        summary: [
          "Autoconhecimento é perceber o que você sente, quer, faz bem e precisa melhorar.",
          "Ele ajuda a escolher área, falar em entrevista e lidar com críticas.",
          "Peça a opinião de pessoas de confiança e compare com a sua.",
        ],
        questions: [
          list("O que é autoconhecimento?", [
            "Entender a si mesmo com sinceridade",
            "Saber tudo sobre os colegas",
            "Ter muitas fotos de si mesmo",
          ]),
          list("Por que ele ajuda na carreira?", [
            "Orienta escolhas que combinam com você",
            "Garante um salário maior na hora",
            "Dispensa a necessidade de estudar",
          ]),
          list("Qual pergunta revela um ponto forte?", [
            "Em que as pessoas pedem a minha ajuda?",
            "Que matéria eu tenho mais dificuldade de aprender?",
            "Que horas a aula termina?",
          ]),
          list("O que fazer com um ponto a melhorar?", [
            "Criar um plano pequeno para treinar",
            "Esconder de todos para sempre",
            "Culpar outra pessoa por ele",
          ]),
          list("O que é um feedback?", [
            "Um retorno sobre o que você fez",
            "Uma advertência assinada pelo chefe",
            "Um tipo de contrato",
          ]),
          list("O professor disse que você fala rápido demais. O que fazer?", [
            "Agradecer e treinar o ritmo",
            "Parar de apresentar trabalhos",
            "Falar mais rápido ainda",
          ]),
          list("O que é a análise SWOT (ou FOFA) pessoal?", [
            "Forças, fraquezas, oportunidades e ameaças",
            "Lista de sites e de senhas importantes",
            "Teste de velocidade de digitação",
          ]),
          cards("Na FOFA pessoal, medo de falar em público é o quê?", [
            "Fraqueza",
            "Oportunidade",
            "Força",
          ]),
          cards("Na FOFA pessoal, uma bolsa de estudos aberta é o quê?", [
            "Oportunidade",
            "Ameaça",
            "Fraqueza",
          ]),
          list("O que é ter propósito profissional?", [
            "Saber por que o seu trabalho importa",
            "Ter um cargo com nome em inglês",
            "Trabalhar todos os dias do ano",
          ]),
        ],
      },
      {
        title: "Hard skills e soft skills",
        summary: [
          "Hard skills são técnicas: programar, montar redes, usar planilhas, falar inglês.",
          "Soft skills são comportamentais: comunicação, trabalho em equipe, organização, empatia.",
          "As duas podem ser aprendidas e as empresas procuram as duas.",
        ],
        questions: [
          list("O que são hard skills?", [
            "Habilidades técnicas",
            "Trabalhos pesados",
            "Regras da empresa",
          ]),
          list("O que são soft skills?", [
            "Habilidades de comportamento",
            "Programas leves de computador",
            "Matérias mais fáceis",
          ]),
          list("Qual destas é uma hard skill?", [
            "Configurar um roteador",
            "Ouvir com atenção",
            "Ter paciência",
          ]),
          list("Qual destas é uma soft skill?", [
            "Trabalho em equipe",
            "Programar em Python",
            "Montar um computador",
          ]),
          cards("Inglês é que tipo de habilidade?", [
            "Hard skill",
            "Soft skill",
            "Nenhuma das duas",
          ]),
          list("Soft skill pode ser treinada?", [
            "Sim, com prática e retorno",
            "Não, a pessoa nasce com ela",
            "Só depois dos 40 anos",
          ]),
          list("O que é inteligência emocional?", [
            "Perceber e lidar bem com as emoções",
            "Tirar nota máxima em todas as provas",
            "Nunca sentir raiva nem tristeza",
          ]),
          list("O que é adaptabilidade?", [
            "Lidar bem com mudanças",
            "Mudar de opinião a cada hora",
            "Usar sempre o mesmo método",
          ]),
          cards(
            "O colega técnico é ótimo, mas grita com todos. O que falta a ele?",
            ["Soft skills", "Hard skills", "Um diploma"],
          ),
          list("Como provar uma soft skill na entrevista?", [
            "Contando uma situação real",
            "Dizendo que tem todas",
            "Mostrando a carteira",
          ]),
        ],
      },
      {
        title: "O profissional que as empresas de TI procuram",
        summary: [
          "A TI sustenta vendas, atendimento, finanças e segurança de quase toda empresa.",
          "Pedem: resolver problemas, aprender sozinho, comunicar-se, trabalhar em equipe e ter inglês.",
          "Diferencial é o que você faz além do básico.",
        ],
        questions: [
          list("Por que a TI é importante para as empresas?", [
            "Quase tudo depende de sistemas",
            "Porque ocupa a maior sala",
            "Porque trabalha só à noite",
          ]),
          list("Por que o inglês ajuda na TI?", [
            "Muito material técnico está em inglês",
            "É obrigatório por lei para programar",
            "Os computadores só entendem inglês",
          ]),
          list("O que é proficiência em um idioma?", [
            "O nível de domínio da língua",
            "O país onde ela nasceu",
            "O número de letras do alfabeto",
          ]),
          list("Seu inglês é básico. O que colocar no currículo?", [
            "Básico",
            "Fluente",
            "Nada, e negar se perguntarem",
          ]),
          list("O que é aprender a aprender?", [
            "Buscar conhecimento por conta própria",
            "Repetir o ano para revisar tudo",
            "Esperar que ensinem cada passo",
          ]),
          list("O que é proatividade?", [
            "Agir antes de ser cobrado",
            "Fazer tudo sem avisar ninguém",
            "Falar mais que os outros",
          ]),
          list("Qual destes é um diferencial de quem busca a primeira vaga?", [
            "Ter um projeto próprio publicado",
            "Ter o ensino fundamental completo",
            "Saber ligar o computador",
          ]),
          list("O que é resolver problemas na TI?", [
            "Achar a causa e testar soluções",
            "Reiniciar tudo e torcer",
            "Passar para outro sem olhar",
          ]),
          cards("O que a empresa vê em quem termina o que começa?", [
            "Responsabilidade",
            "Teimosia",
            "Falta de opção",
          ]),
          list("O que mais atrapalha um bom técnico?", [
            "Não saber trabalhar com pessoas",
            "Estudar assuntos novos nas horas vagas",
            "Estudar nas horas vagas",
          ]),
        ],
      },
      {
        title: "Analisar vagas e definir competências",
        summary: [
          "Leia o anúncio em partes: função, requisitos, diferenciais, benefícios.",
          "Requisito é o que pedem. Diferencial é o que soma pontos.",
          "Vale se candidatar mesmo sem ter tudo, se você tem o principal.",
        ],
        questions: [
          list("No anúncio, o que é um requisito?", [
            "O que a vaga exige",
            "O que a vaga paga",
            "O endereço da empresa",
          ]),
          list("No anúncio, o que é um diferencial?", [
            "O que conta a mais",
            "O que é obrigatório por lei",
            "O que desclassifica",
          ]),
          list("A vaga pede cinco itens e você tem quatro. O que fazer?", [
            "Candidatar-se e estudar o que falta",
            "Dizer que tem os cinco e aprender depois",
            "Dizer que tem os cinco",
          ]),
          cards("Você quer ser front-end. Qual hard skill priorizar?", [
            "JavaScript",
            "Cabeamento",
            "Edição de áudio",
          ]),
          list("Você quer suporte técnico. Qual hard skill priorizar?", [
            "Manutenção e redes",
            "Modelagem 3D",
            "Machine learning",
          ]),
          list("Como saber qual habilidade vale mais a pena?", [
            "Ver a que mais aparece nas vagas",
            "Escolher a de nome mais difícil",
            "Copiar a do colega",
          ]),
          list(
            "A vaga diz júnior e pede dez anos de experiência. O que pensar?",
            [
              "O anúncio está incoerente",
              "É o normal para júnior",
              "É vaga de estágio",
            ],
          ),
          list("Benefícios são o quê?", [
            "Vantagens além do salário",
            "Tarefas do dia a dia",
            "Descontos por falta",
          ]),
          list("Qual destes é um benefício comum?", [
            "Vale-refeição",
            "Nota fiscal",
            "Título de eleitor",
          ]),
          list("Depois de analisar dez vagas, o que fazer com a informação?", [
            "Montar um plano de estudo",
            "Escolher a vaga que tem o maior salário",
            "Mudar de nome",
          ]),
        ],
      },
      {
        title: "Criando o seu perfil profissional",
        summary: [
          "Um perfil responde: quem sou, o que sei, o que quero e o que já fiz.",
          "Escolha duas áreas de interesse, liste o que já sabe e o que falta aprender.",
          "Revise a cada seis meses: o perfil muda com você.",
        ],
        questions: [
          list("O que não pode faltar em um perfil profissional?", [
            "Área, habilidades e objetivo",
            "Peso, altura e signo",
            "Lista de séries favoritas",
          ]),
          list("Qual frase resume bem um perfil?", [
            "Técnico em redes, organizado, busca estágio",
            "Pessoa legal que topa qualquer coisa",
            "Eu sou eu mesmo, pode confiar",
          ]),
          list("Qual é o primeiro passo para montar o perfil?", [
            "Escolher as áreas de interesse",
            "Comprar roupa social nova",
            "Pedir emprego a todos",
          ]),
          list("Como transformar uma falta em plano?", [
            "Aprender Linux até junho, 2 horas por semana",
            "Vou estudar Linux quando sobrar algum tempo na semana",
            "Não sei Linux e pronto",
          ]),
          cards("Quantas áreas focar ao mesmo tempo no começo?", [
            "Uma ou duas",
            "Todas as de TI",
            "Nenhuma",
          ]),
          list(
            "Você ajudou a montar o laboratório da escola. Onde isso entra?",
            [
              "Em experiências e projetos",
              "Em documentos pessoais",
              "Em lugar nenhum",
            ],
          ),
          list("De quanto em quanto tempo revisar o perfil?", [
            "A cada poucos meses",
            "Uma vez na vida",
            "Só na aposentadoria",
          ]),
          list("O que torna o perfil confiável?", [
            "Exemplos reais do que você fez",
            "Palavras difíceis em sequência",
            "Elogios a si mesmo",
          ]),
          list("Seu perfil diz organizado. Como mostrar isso?", [
            "Citando um projeto entregue no prazo",
            "Escrevendo em letras maiúsculas",
            "Repetindo a palavra três vezes",
          ]),
          list("O que fazer com a lista do que falta aprender?", [
            "Colocar em ordem de prioridade",
            "Apagar para não desanimar",
            "Tentar tudo na mesma semana",
          ]),
        ],
      },
    ],
  },
  {
    title: "Unidade 8 · Kanban, Trello e PDCA",
    description: "Aulas 20 a 24",
    goal: "Organizar tarefas e projetos com quadros visuais e com o ciclo de melhoria contínua.",
    lessons: [
      {
        title: "Método Kanban",
        summary: [
          "Kanban nasceu na Toyota, no Japão, e usa cartões para mostrar o andamento do trabalho.",
          "Quadro básico: A fazer, Fazendo e Feito. Cada tarefa é um cartão que avança.",
          "Limitar o que está em Fazendo ajuda a terminar mais.",
        ],
        questions: [
          cards("Em qual empresa o Kanban começou?", [
            "Toyota",
            "Google",
            "Nokia",
          ]),
          list("Para que serve o Kanban?", [
            "Ver o andamento das tarefas",
            "Calcular o salário da equipe",
            "Proteger arquivos com senha",
          ]),
          list("Quais são as colunas básicas do quadro?", [
            "A fazer, Fazendo e Feito",
            "Segunda, Terça e Quarta",
            "Bom, Médio e Ruim",
          ]),
          cards("O que cada cartão representa?", [
            "Uma tarefa",
            "Um funcionário",
            "Um computador",
          ]),
          list("Você começou uma tarefa. O que fazer com o cartão?", [
            "Mover para Fazendo",
            "Deixar em A fazer",
            "Jogar fora",
          ]),
          list("Por que limitar as tarefas em Fazendo?", [
            "Para terminar antes de começar outras",
            "Para o quadro ficar vazio e bonito",
            "Para trabalhar menos horas",
          ]),
          list(
            "Há 12 cartões em Fazendo e nenhum em Feito. O que isso mostra?",
            [
              "Muita coisa começada e nada concluído",
              "A equipe está adiantada em relação ao prazo",
              "O quadro está quebrado",
            ],
          ),
          list("Como escrever um bom cartão?", [
            "Fazer o cabeçalho da página inicial",
            "Melhorar tudo o que falta no site",
            "Trabalhar bastante",
          ]),
          list("Precisa de computador para usar Kanban?", [
            "Não, dá para usar post-it na parede",
            "Sim, porque só existe em aplicativo",
            "Sim, com programa pago",
          ]),
          list("O que é um gargalo no quadro?", [
            "A etapa em que as tarefas se acumulam",
            "A tarefa mais curta da semana",
            "O cartão de cor mais escura",
          ]),
        ],
      },
      {
        title: "Trello: primeiros passos",
        summary: [
          "Trello é um aplicativo de quadros. Um quadro tem listas, e as listas têm cartões.",
          "Crie a conta com e-mail, crie o quadro, adicione listas e cartões e arraste.",
          "Funciona no navegador e no celular e tem plano gratuito.",
        ],
        questions: [
          list("O que é o Trello?", [
            "Uma ferramenta de quadros on-line",
            "Um programa que edita textos em grupo",
            "Um editor de vídeo",
          ]),
          cards("No Trello, o que há dentro de um quadro?", [
            "Listas",
            "Planilhas",
            "Slides",
          ]),
          cards("No Trello, o que há dentro de uma lista?", [
            "Cartões",
            "Quadros",
            "Contas",
          ]),
          cards("Qual método o Trello lembra?", ["Kanban", "ABNT", "PROCV"]),
          list("Como mudar um cartão de lista?", [
            "Arrastando",
            "Imprimindo",
            "Renomeando a conta",
          ]),
          list("O que é preciso para criar uma conta?", [
            "Um e-mail",
            "Um CNPJ",
            "Um cartão de crédito obrigatório",
          ]),
          list("O que uma lista costuma representar?", [
            "Uma etapa do trabalho",
            "Uma pessoa da família",
            "Um arquivo de música",
          ]),
          list("Você terminou uma tarefa. O que fazer?", [
            "Arrastar o cartão para Concluído",
            "Apagar o cartão para liberar espaço",
            "Criar outro quadro igual",
          ]),
          list("Onde o Trello funciona?", [
            "No navegador e no celular",
            "Só no computador da escola",
            "Só sem internet",
          ]),
          list("Qual nome de quadro é mais claro?", [
            "Site da feira de ciências",
            "Quadro novo de tarefas",
            "Coisas",
          ]),
        ],
      },
      {
        title: "Trello: recursos do cartão",
        summary: [
          "No cartão cabem descrição, checklist, data de entrega, membros, etiquetas, anexos e comentários.",
          "Etiquetas coloridas separam por tipo ou prioridade.",
          "Automação do Trello, o Butler, faz ações repetidas sozinha.",
        ],
        questions: [
          list("Para que serve o checklist?", [
            "Dividir a tarefa em passos",
            "Verificar a ortografia",
            "Contar os visitantes",
          ]),
          list("Para que serve a data de entrega?", [
            "Avisar sobre o prazo",
            "Mostrar o aniversário dos membros",
            "Registrar a criação da conta",
          ]),
          list("Para que servem as etiquetas?", [
            "Classificar os cartões por cor",
            "Colar o cartão na parede",
            "Definir o preço",
          ]),
          list("Como mostrar quem é responsável?", [
            "Adicionando o membro ao cartão",
            "Escrevendo no nome do quadro",
            "Mandando uma carta",
          ]),
          list("Onde discutir uma dúvida sobre a tarefa?", [
            "Nos comentários do cartão",
            "Em um cartão novo com o mesmo nome",
            "Na página de ajuda",
          ]),
          cards(
            "Você quer deixar a imagem do layout junto da tarefa. O que usar?",
            ["Anexo", "Etiqueta", "Arquivar"],
          ),
          list("O que faz a automação do Trello?", [
            "Executa ações repetidas sozinha",
            "Escreve o código do projeto",
            "Contrata novos membros",
          ]),
          cards("O cartão acabou e só atrapalha a visão. O que fazer?", [
            "Arquivar",
            "Trocar de conta",
            "Duplicar",
          ]),
          list("Quem deve ter acesso ao quadro do grupo?", [
            "Os membros do grupo",
            "Qualquer pessoa da internet",
            "Só quem criou",
          ]),
          list("O checklist está em 3 de 4. O que isso indica?", [
            "Falta um passo",
            "Faltam três passos",
            "A tarefa foi cancelada",
          ]),
        ],
      },
      {
        title: "Trello na prática: um site em HTML",
        summary: [
          "Exemplo de listas: Requisitos, Desenvolvendo, Em espera e Concluído.",
          "Quebre o projeto em partes pequenas: menu, página inicial, formulário, testes.",
          "Atualize o quadro todo dia; quadro parado não ajuda.",
        ],
        questions: [
          cards(
            "Onde colocar o cartão Página de contato, que ainda não começou?",
            ["Requisitos", "Concluído", "Desenvolvendo"],
          ),
          cards(
            "O texto depende do cliente, que não respondeu. Em qual lista fica?",
            ["Em espera", "Concluído", "Desenvolvendo"],
          ),
          cards(
            "Você está escrevendo o CSS do menu agora. Em qual lista fica?",
            ["Desenvolvendo", "Requisitos", "Em espera"],
          ),
          list("Qual cartão está grande demais?", [
            "Fazer o site inteiro",
            "Criar o rodapé",
            "Testar o formulário",
          ]),
          list("Quando um cartão vai para Concluído?", [
            "Depois de pronto e testado",
            "Assim que alguém começa",
            "Quando o prazo é amanhã",
          ]),
          list(
            "Um colega está com cinco cartões e outro com nenhum. O que fazer?",
            [
              "Dividir melhor as tarefas",
              "Deixar como está",
              "Tirar o colega do grupo",
            ],
          ),
          list("O prazo é sexta e faltam três cartões. O que fazer?", [
            "Priorizar o que é essencial",
            "Começar tarefas novas",
            "Mudar a cor do quadro",
          ]),
          list("Alguém terminou, mas não moveu o cartão. Qual é o problema?", [
            "O quadro mostra uma informação errada",
            "O cartão é apagado depois de um dia",
            "O cartão fica mais pesado",
          ]),
          list("O que fazer na reunião rápida da equipe?", [
            "Olhar o quadro e ver o que está travado",
            "Ler juntos todas as linhas do código do projeto",
            "Escolher o lanche da semana",
          ]),
          cards(
            "Qual lista poderia ser criada para revisar antes de concluir?",
            ["Em teste", "Aniversários", "Lixo"],
          ),
        ],
      },
      {
        title: "O ciclo PDCA",
        summary: [
          "PDCA: Plan (planejar), Do (fazer), Check (verificar) e Act (agir, corrigir ou padronizar).",
          "Ficou conhecido com Deming e serve para melhorar sempre.",
          "É um ciclo: quando termina, começa outra vez, um pouco melhor.",
        ],
        questions: [
          cards("O que significa o P do PDCA?", [
            "Planejar",
            "Produzir",
            "Pagar",
          ]),
          cards("O que significa o D do PDCA?", [
            "Fazer",
            "Decidir",
            "Documentar",
          ]),
          cards("O que significa o C do PDCA?", [
            "Verificar",
            "Comprar",
            "Copiar",
          ]),
          cards("O que significa o A do PDCA?", ["Agir", "Anotar", "Aprovar"]),
          list("Por que o PDCA é chamado de ciclo?", [
            "Porque recomeça sempre",
            "Porque é feito de bicicleta",
            "Porque tem uma etapa só",
          ]),
          cards("Definir objetivo e prazo é qual etapa?", [
            "Plan",
            "Do",
            "Check",
          ]),
          cards("Comparar o resultado com a meta é qual etapa?", [
            "Check",
            "Plan",
            "Do",
          ]),
          list("O resultado foi bom. O que fazer no Act?", [
            "Padronizar o que funcionou",
            "Apagar o que foi feito",
            "Voltar ao que era antes",
          ]),
          list("O resultado foi ruim. O que fazer no Act?", [
            "Corrigir e planejar de novo",
            "Repetir tudo exatamente igual",
            "Encerrar a empresa",
          ]),
          cards("Pular o planejamento costuma causar o quê?", [
            "Retrabalho",
            "Economia",
            "Descanso",
          ]),
        ],
      },
      {
        title: "PDCA na prática: sistema de suporte",
        summary: [
          "Caso: a escola quer um sistema para registrar chamados de TI.",
          "Plan: requisitos, restrições e cronograma. Do: desenvolver. Check: testar com usuários. Act: ajustar e padronizar.",
          "Kanban mostra as tarefas; PDCA melhora o processo. Os dois combinam.",
        ],
        questions: [
          cards("Listar o que o sistema de chamados deve fazer é qual etapa?", [
            "Plan",
            "Do",
            "Act",
          ]),
          cards("Programar a tela de abertura de chamado é qual etapa?", [
            "Do",
            "Check",
            "Plan",
          ]),
          cards(
            "A secretaria testa o sistema e aponta erros. Qual etapa é essa?",
            ["Check", "Do", "Plan"],
          ),
          cards("Corrigir os erros e criar um guia de uso é qual etapa?", [
            "Act",
            "Plan",
            "Do",
          ]),
          list("O que é uma restrição do projeto?", [
            "Um limite, como prazo ou dinheiro",
            "Uma tela bonita para o usuário",
            "Um elogio feito pelo cliente",
          ]),
          list("Para que serve o cronograma?", [
            "Mostrar o que fazer e quando",
            "Contar os usuários do sistema",
            "Guardar as senhas da equipe",
          ]),
          list(
            "A meta era responder em 24 horas e a média foi 40. O que concluir?",
            [
              "A meta não foi alcançada",
              "A meta foi superada",
              "Não dá para saber",
            ],
          ),
          list("Como descobrir por que demora 40 horas?", [
            "Analisar os chamados e perguntar à equipe",
            "Mudar a meta para 50 horas e seguir em frente",
            "Trocar as cores do sistema",
          ]),
          list("Como usar PDCA nos estudos?", [
            "Planejar, estudar, testar e ajustar",
            "Estudar só na véspera, sempre igual",
            "Copiar o resumo de um colega",
          ]),
          list("Qual dupla ajuda a organizar e a melhorar um projeto?", [
            "Kanban e PDCA",
            "Paint e Calculadora",
            "HTML e papel",
          ]),
        ],
      },
    ],
  },
  {
    title: "Unidade 9 · Postura, ética, comunicação e networking",
    description: "Aulas 26 a 28",
    goal: "Agir com profissionalismo, tomar decisões éticas, comunicar-se bem e criar boas relações.",
    lessons: [
      {
        title: "Postura profissional",
        summary: [
          "Postura é como você age: pontualidade, respeito, responsabilidade, cuidado com o que fala e com a aparência.",
          "Combinou, cumpra. Se não der, avise antes.",
          "Celular, redes sociais e fofoca pedem limite no trabalho.",
        ],
        questions: [
          list("O que é postura profissional?", [
            "A forma de agir no trabalho",
            "O jeito de sentar na cadeira apenas",
            "O cargo escrito no crachá",
          ]),
          list("Você vai se atrasar 20 minutos. O que fazer?", [
            "Avisar assim que souber",
            "Entrar em silêncio e não explicar",
            "Faltar o dia inteiro",
          ]),
          list("Um colega começa a falar mal de outro. O que fazer?", [
            "Não alimentar a conversa",
            "Contar o que você também sabe",
            "Gravar para mostrar depois",
          ]),
          list("Você errou em uma tarefa. Qual é a melhor atitude?", [
            "Assumir, corrigir e aprender",
            "Esperar que ninguém perceba",
            "Dizer que foi o estagiário",
          ]),
          list("Como se vestir para o trabalho?", [
            "De acordo com o ambiente da empresa",
            "Sempre de terno, em qualquer lugar",
            "Do mesmo jeito que na praia",
          ]),
          list("O chefe deu uma tarefa que você não entendeu. O que fazer?", [
            "Perguntar antes de começar",
            "Fazer de qualquer jeito",
            "Deixar de lado e não falar",
          ]),
          cards("Usar o celular durante o atendimento passa qual mensagem?", [
            "Falta de atenção",
            "Muita eficiência",
            "Boa educação",
          ]),
          list(
            "Você postou reclamando do chefe em rede aberta. Qual é o risco?",
            [
              "Prejudicar sua imagem e seu emprego",
              "Ganhar mais seguidores e aumento",
              "Nenhum, a rede é só sua",
            ],
          ),
          list("O que é ser responsável no trabalho?", [
            "Cumprir o que combinou",
            "Fazer só o que gosta",
            "Mandar nos colegas",
          ]),
          list("Por que a postura importa para a carreira?", [
            "As pessoas lembram e indicam",
            "É cobrada na prova do ENEM",
            "Substitui o conhecimento técnico",
          ]),
        ],
      },
      {
        title: "Ética profissional",
        summary: [
          "Ética é escolher o certo mesmo quando ninguém está vendo.",
          "Traz confiança, bom ambiente e boa reputação para pessoas e empresas.",
          "Sigilo, honestidade e respeito valem em qualquer cargo.",
        ],
        questions: [
          list("O que é ética profissional?", [
            "Princípios que guiam a conduta no trabalho",
            "Regras para usar bem o computador",
            "Um curso obrigatório de 40 horas",
          ]),
          list("Você achou um pen drive com dados da empresa. O que fazer?", [
            "Entregar ao responsável",
            "Levar para casa e olhar",
            "Vender para um concorrente",
          ]),
          list("Um colega pede para você bater o ponto por ele. O que fazer?", [
            "Recusar com educação",
            "Bater, porque é amigo",
            "Bater e cobrar por isso",
          ]),
          list("O que é sigilo profissional?", [
            "Guardar informações que não são públicas",
            "Trabalhar sem falar com ninguém",
            "Esconder os próprios erros",
          ]),
          list("Usar a ideia de um colega como se fosse sua é o quê?", [
            "Falta de ética",
            "Trabalho em equipe",
            "Proatividade",
          ]),
          list("Qual é um benefício da ética para a empresa?", [
            "Confiança dos clientes",
            "Menos impostos a pagar",
            "Mais tempo de férias",
          ]),
          list(
            "Um fornecedor oferece um presente caro para ser escolhido. O que fazer?",
            [
              "Recusar e avisar a chefia",
              "Aceitar e não contar",
              "Pedir dois presentes",
            ],
          ),
          cards(
            "Tratar todos com respeito, do porteiro ao diretor, mostra o quê?",
            ["Ética", "Interesse", "Fraqueza"],
          ),
          list("O que é assédio no trabalho?", [
            "Humilhar ou constranger alguém",
            "Dar uma orientação com respeito",
            "Cobrar um prazo combinado",
          ]),
          list("Você vê uma colega ser humilhada. O que fazer?", [
            "Apoiar e procurar os canais da empresa",
            "Esperar passar, porque não é com você",
            "Dizer que é normal",
          ]),
        ],
      },
      {
        title: "Ética na TI",
        summary: [
          "Quem trabalha com TI tem acesso a dados, e acesso não é permissão para olhar.",
          "A Sociedade Brasileira de Computação (SBC) tem um código de ética para a área.",
          "Pirataria, plágio de código e uso indevido de dados são faltas graves.",
        ],
        questions: [
          list(
            "Você é técnico e tem a senha do servidor. Pode ler e-mails dos outros?",
            [
              "Não, o acesso é só para o trabalho",
              "Sim, porque você tem a senha",
              "Sim, se for rapidinho",
            ],
          ),
          cards(
            "Qual entidade tem código de ética para a computação no Brasil?",
            ["SBC", "FIFA", "DETRAN"],
          ),
          cards("Copiar código de outra pessoa sem citar é o quê?", [
            "Plágio",
            "Backup",
            "Teste",
          ]),
          list("Posso usar código aberto da internet?", [
            "Sim, respeitando a licença",
            "Sim, sempre como se fosse meu",
            "Não, é sempre crime",
          ]),
          list("Vender a lista de clientes da empresa é o quê?", [
            "Antiético e ilegal",
            "Uma renda extra comum",
            "Marketing pessoal",
          ]),
          list("O sistema que você fez tem uma falha séria. O que fazer?", [
            "Avisar e corrigir",
            "Esconder até o fim do contrato",
            "Culpar o usuário",
          ]),
          list(
            "O chefe pede para instalar programa sem licença. O que fazer?",
            [
              "Explicar o risco e sugerir opção legal",
              "Instalar e não comentar com ninguém",
              "Instalar também em casa",
            ],
          ),
          list(
            "Você usou inteligência artificial em um trabalho. Qual atitude é correta?",
            [
              "Conferir o resultado e ser transparente",
              "Entregar sem ler e dizer que escreveu",
              "Colocar dados sigilosos na ferramenta",
            ],
          ),
          list(
            "Um programa trata pior um grupo de pessoas. O que o profissional deve fazer?",
            [
              "Apontar o problema e buscar correção",
              "Ignorar, porque é culpa do computador",
              "Lançar logo para não atrasar",
            ],
          ),
          list("Por que a confiança é tão importante na TI?", [
            "O profissional lida com dados de todos",
            "O computador percebe quem mente",
            "O salário depende só dela",
          ]),
        ],
      },
      {
        title: "Comunicação no trabalho",
        summary: [
          "Elementos: emissor, receptor, mensagem, canal, código e contexto.",
          "Ruído é tudo o que atrapalha: barulho, termo difícil, áudio ruim, falta de atenção.",
          "Confirme se foi entendido e escolha o canal certo para cada assunto.",
        ],
        questions: [
          list("Quem é o emissor?", [
            "Quem envia a mensagem",
            "Quem recebe a mensagem",
            "O meio usado",
          ]),
          list("Quem é o receptor?", [
            "Quem recebe a mensagem",
            "Quem escreve a mensagem",
            "O assunto da mensagem",
          ]),
          cards("O e-mail e o telefone são o quê na comunicação?", [
            "Canais",
            "Ruídos",
            "Emissores",
          ]),
          list("O que é ruído na comunicação?", [
            "Tudo o que atrapalha o entendimento",
            "A resposta que o receptor manda de volta",
            "A resposta do receptor",
          ]),
          cards(
            "Você usou siglas que o cliente não conhece. O que aconteceu?",
            ["Um ruído", "Um elogio", "Um feedback"],
          ),
          list("Como saber se a pessoa entendeu?", [
            "Pedir que ela diga com as próprias palavras",
            "Repetir a mesma frase falando mais alto e mais rápido",
            "Encerrar a conversa",
          ]),
          list("Um assunto delicado com um colega. Qual canal é melhor?", [
            "Conversa particular",
            "Grupo com todos",
            "Mural da empresa",
          ]),
          list("Uma decisão precisa ficar registrada. Qual canal é melhor?", [
            "E-mail",
            "Conversa no corredor",
            "Gesto com a mão",
          ]),
          list("O que é escuta ativa?", [
            "Prestar atenção e confirmar o que ouviu",
            "Ouvir música enquanto trabalha",
            "Interromper para dar sua opinião",
          ]),
          list("Braços cruzados e olhar para o lado comunicam algo?", [
            "Sim, é a linguagem do corpo",
            "Não, só as palavras comunicam",
            "Só em outros países",
          ]),
        ],
      },
      {
        title: "Networking",
        summary: [
          "Networking é criar e cuidar de relações profissionais. É troca, não pedido de favor.",
          "Comece por professores, colegas, eventos, comunidades e LinkedIn.",
          "Timidez, procurar só na hora do aperto e não dar retorno atrapalham.",
        ],
        questions: [
          list("O que é networking?", [
            "Cultivar relações profissionais",
            "Conseguir muitos seguidores nas redes",
            "Ter muitos seguidores",
          ]),
          list("Onde o estudante pode começar o networking?", [
            "Com professores e colegas",
            "Só depois de se formar",
            "Em sites de compras",
          ]),
          list("Qual atitude fortalece o networking?", [
            "Ajudar e manter contato",
            "Pedir emprego no primeiro oi",
            "Sumir depois de conseguir",
          ]),
          list("O que atrapalha o networking?", [
            "Procurar as pessoas só por interesse",
            "Agradecer uma indicação",
            "Participar de eventos da área",
          ]),
          list(
            "Você conheceu uma profissional em uma palestra. O que fazer depois?",
            [
              "Enviar uma mensagem breve de agradecimento",
              "Ligar todos os dias pedindo uma vaga",
              "Esperar que ela procure você",
            ],
          ),
          list("Você é tímido. Como começar?", [
            "Com uma pergunta simples sobre o trabalho",
            "Evitando todos os eventos da área",
            "Decorando um discurso de dez minutos",
          ]),
          list("Alguém indicou você para uma vaga. O que não pode faltar?", [
            "Agradecer e contar o resultado",
            "Pedir outra vaga em seguida",
            "Fingir que não soube",
          ]),
          list("O que é uma comunidade de tecnologia?", [
            "Grupo que troca conhecimento da área",
            "Condomínio com internet rápida",
            "Loja que vende peças",
          ]),
          list("Por que se relacionar com pessoas de outras áreas?", [
            "Abre ideias e oportunidades",
            "Atrapalha o foco na TI",
            "É proibido em empresas",
          ]),
          list("Qual mensagem de contato é melhor?", [
            "Oi, vi sua palestra sobre redes e gostei",
            "Oi, você consegue me arrumar um emprego aí?",
            "Oi. Oi. Oi. Está aí?",
          ]),
        ],
      },
      {
        title: "Marketing pessoal",
        summary: [
          "Marketing pessoal é mostrar o seu valor com verdade: o que faz, como faz e que resultado traz.",
          "Sua imagem está no jeito de falar, nas entregas e nas redes sociais.",
          "Exagerar e mentir destrói a confiança.",
        ],
        questions: [
          list("O que é marketing pessoal?", [
            "Mostrar suas qualidades com verdade",
            "Vender produtos de porta em porta",
            "Elogiar a si mesmo o tempo todo",
          ]),
          list("O que recrutadores podem ver sobre você na internet?", [
            "O que está público nas redes",
            "Suas senhas e conversas",
            "Nada, é proibido",
          ]),
          list("Você tem posts antigos ofensivos. O que fazer?", [
            "Rever, apagar e mudar a conduta",
            "Deixar, porque ninguém olha",
            "Fazer outros parecidos",
          ]),
          list("O que é um discurso de elevador?", [
            "Uma apresentação sua bem curta",
            "Uma conversa sobre prédios",
            "Um texto de vinte páginas",
          ]),
          list("Qual apresentação funciona melhor?", [
            "Sou estudante de TI e faço sites simples",
            "Sou o melhor programador do estado",
            "Não sei bem o que faço",
          ]),
          list("Como mostrar resultado de um trabalho?", [
            "Reduzi o tempo de atendimento pela metade",
            "Trabalhei muito e todos gostaram de mim lá",
            "Fiz um monte de coisas",
          ]),
          list("Dizer que sabe algo que não sabe traz qual risco?", [
            "Perder a confiança na hora da prática",
            "Aprender mais rápido depois",
            "Ganhar mais responsabilidade boa",
          ]),
          list("Qual foto usar em um perfil profissional?", [
            "Rosto visível, fundo simples",
            "Foto em festa com amigos",
            "Desenho de um personagem",
          ]),
          list("O que constrói boa reputação?", [
            "Entregas bem feitas ao longo do tempo",
            "Um único post com muitas curtidas",
            "Roupas de marcas famosas",
          ]),
          list("Falar mal do antigo emprego passa qual imagem?", [
            "Falta de profissionalismo",
            "Sinceridade admirável",
            "Experiência de mercado",
          ]),
        ],
      },
      {
        title: "Na prática: situações do trabalho",
        summary: [
          "Pare, pense nas pessoas envolvidas e nas consequências.",
          "Na dúvida, pergunte: eu contaria essa decisão com tranquilidade?",
          "Pratique com colegas, em dupla ou em grupo.",
        ],
        questions: [
          list(
            "O cliente grita com você por um erro do sistema. O que fazer?",
            [
              "Manter a calma e buscar a solução",
              "Gritar de volta para se defender",
              "Abandonar o atendimento",
            ],
          ),
          list("Você discorda da ideia do chefe em uma reunião. Como agir?", [
            "Expor o motivo com respeito",
            "Ficar calado e reclamar depois",
            "Dizer que a ideia é ruim",
          ]),
          list("Dois colegas brigaram e o projeto parou. O que ajuda?", [
            "Conversar com foco no trabalho",
            "Escolher um lado e isolar o outro",
            "Contar para os clientes",
          ]),
          list("Você recebeu um elogio que era do colega. O que fazer?", [
            "Dizer que o trabalho foi dele",
            "Agradecer e guardar segredo",
            "Pedir um aumento",
          ]),
          list("Você terminou sua parte antes. O que fazer?", [
            "Avisar e oferecer ajuda",
            "Esconder para não receber mais",
            "Ir embora sem falar",
          ]),
          list("Mandaram no grupo a foto de um cliente. O que fazer?", [
            "Não repassar e alertar sobre o sigilo",
            "Repassar só para quem é da equipe",
            "Fazer uma figurinha",
          ]),
          list("O e-mail da empresa pede resposta até as 17h. O que fazer?", [
            "Responder no prazo, mesmo que breve",
            "Responder no dia seguinte, com mais calma",
            "Mandar só um emoji",
          ]),
          list("Na videochamada, como passar boa impressão?", [
            "Testar som e câmera antes",
            "Entrar comendo e com barulho",
            "Ficar no celular",
          ]),
          list("Um colega novo está perdido. O que fazer?", [
            "Apresentar a equipe e ajudar",
            "Esperar que ele descubra",
            "Fazer piada com ele",
          ]),
          list("Você não vai conseguir entregar no prazo. Quando avisar?", [
            "Assim que perceber",
            "No minuto final",
            "Depois que cobrarem",
          ]),
        ],
      },
    ],
  },
  {
    title: "Unidade 10 · Currículo, LinkedIn e GitHub",
    description: "Aulas 29 a 35",
    goal: "Montar currículo, cartas, LinkedIn e GitHub que mostrem quem você é e o que sabe fazer.",
    lessons: [
      {
        title: "O que é um currículo",
        summary: [
          "Currículo é um resumo do seu perfil: dados de contato, objetivo, formação, experiência, cursos e habilidades.",
          "Para quem está começando, uma página basta.",
          "Não coloque CPF, RG nem dados que não ajudam na seleção.",
        ],
        questions: [
          list("Para que serve o currículo?", [
            "Conseguir uma entrevista",
            "Substituir a entrevista",
            "Comprovar a idade",
          ]),
          cards("Quantas páginas para quem está começando?", [
            "Uma",
            "Cinco",
            "Dez",
          ]),
          list("O que não pode faltar no currículo?", [
            "Contato atualizado",
            "Número do CPF e do RG",
            "Nome dos avós",
          ]),
          cards("Qual destes não precisa estar no currículo?", [
            "Número do RG",
            "Telefone",
            "Formação",
          ]),
          list("O que escrever em objetivo?", [
            "A função que você busca",
            "O salário dos seus sonhos",
            "A história da sua vida",
          ]),
          list("Qual objetivo é melhor?", [
            "Estágio em suporte técnico",
            "Qualquer vaga disponível",
            "Crescer e ser feliz",
          ]),
          list("Em que ordem listar experiências e cursos?", [
            "Do mais recente para o mais antigo",
            "Por ordem alfabética",
            "Do mais caro para o mais barato",
          ]),
          list("Você nunca trabalhou. O que colocar?", [
            "Cursos, projetos e voluntariado",
            "Uma experiência inventada",
            "Nada, deixar em branco",
          ]),
          list("Qual e-mail usar?", [
            "Um com seu nome",
            "Um com apelido engraçado",
            "O de um amigo",
          ]),
          list("O que significa curriculum vitae?", [
            "Percurso da vida, em latim",
            "Lista de vagas, em grego",
            "Carta de amor, em italiano",
          ]),
        ],
      },
      {
        title: "Escrever um bom currículo",
        summary: [
          "Use verbos de ação: criei, organizei, atendi, instalei.",
          "Adapte à vaga e use as palavras do anúncio, desde que sejam verdade.",
          "Revise o português, padronize o visual e envie em PDF.",
        ],
        questions: [
          list("Qual frase descreve melhor uma experiência?", [
            "Instalei e testei 20 computadores",
            "Era responsável por muitas coisas",
            "Era responsável por tudo",
          ]),
          list("Por que adaptar o currículo a cada vaga?", [
            "Para destacar o que ela pede",
            "Para parecer que tem mais cursos",
            "Para inventar cursos",
          ]),
          cards("Em qual formato enviar?", ["PDF", "MP3", "TXT"]),
          list("Qual visual ajuda na leitura?", [
            "Simples, com títulos claros",
            "Colorido, com cinco fontes",
            "Texto único sem espaços",
          ]),
          cards("Um erro de português no currículo passa qual impressão?", [
            "Descuido",
            "Criatividade",
            "Pressa boa",
          ]),
          list("Precisa de foto?", [
            "Só se a vaga pedir",
            "Sempre, de corpo inteiro",
            "Sim, com a família",
          ]),
          list("Como nomear o arquivo?", [
            "curriculo-joao-silva.pdf",
            "documento-novo-2.pdf",
            "final-agora-vai.pdf",
          ]),
          list(
            "Alguns sistemas filtram currículos por palavras. O que fazer?",
            [
              "Usar termos da vaga que são verdade",
              "Escrever o anúncio inteiro em branco",
              "Repetir uma palavra cem vezes",
            ],
          ),
          list("Mentir no currículo pode causar o quê?", [
            "Perder a vaga ou o emprego",
            "Só uma conversa com o chefe",
            "Nada, todos fazem",
          ]),
          list("O que fazer antes de enviar?", [
            "Pedir que alguém leia",
            "Aumentar a fonte para 30",
            "Enviar para cem vagas iguais",
          ]),
        ],
      },
      {
        title: "Tópicos e modelo de currículo",
        summary: [
          "Ordem comum: nome e contato, objetivo, resumo, formação, experiência, cursos, habilidades, idiomas.",
          "Em habilidades, separe técnicas e comportamentais e diga o nível com sinceridade.",
          "Links de LinkedIn e GitHub somam pontos em TI.",
        ],
        questions: [
          cards("O que vem no topo do currículo?", [
            "Nome e contato",
            "Idiomas",
            "Cursos",
          ]),
          cards("Onde entra o ensino médio técnico?", [
            "Em Formação",
            "Em Idiomas",
            "Em Contato",
          ]),
          cards("Onde entra um curso on-line de 20 horas?", [
            "Em Cursos",
            "Em Experiência",
            "Em Objetivo",
          ]),
          cards("Onde entra o site que você fez para a feira da escola?", [
            "Em Projetos",
            "Em Idiomas",
            "Em Contato",
          ]),
          cards("Onde entra Pacote Office intermediário?", [
            "Em Habilidades",
            "Em Objetivo",
            "Em Formação",
          ]),
          list("O que é o resumo profissional?", [
            "Duas ou três frases sobre você",
            "A lista de todos os professores",
            "Um texto de duas páginas",
          ]),
          cards("Qual link vale colocar para uma vaga de programação?", [
            "GitHub",
            "Perfil de jogos",
            "Lista de músicas",
          ]),
          list("O curso ainda não terminou. Como escrever?", [
            "Em andamento, com previsão de término",
            "Concluído, porque falta pouco tempo",
            "Não citar, porque não vale",
          ]),
          list("Como informar o endereço?", [
            "Bairro e cidade bastam",
            "Com mapa e foto da casa",
            "Com o endereço dos vizinhos",
          ]),
          list("Pretensão salarial deve aparecer?", [
            "Só quando a vaga pede",
            "Sempre, em letras grandes",
            "No lugar do nome",
          ]),
        ],
      },
      {
        title: "LinkedIn: montar o perfil",
        summary: [
          "LinkedIn é uma rede social profissional: mostra seu perfil, conecta pessoas e divulga vagas.",
          "Partes: foto, título, sobre, experiência, formação, competências e projetos.",
          "O título diz o que você faz ou busca, com palavras que recrutadores procuram.",
        ],
        questions: [
          list("O que é o LinkedIn?", [
            "Uma rede social profissional",
            "Um site só para empresas",
            "Um editor de textos",
          ]),
          list("Qual título é melhor?", [
            "Estudante de TI, em busca de estágio em redes",
            "Aceito qualquer vaga, em qualquer área e horário",
            "Fulano de Tal, 17 anos",
          ]),
          list("O que escrever na seção Sobre?", [
            "Sua trajetória, interesses e objetivo",
            "A lista completa das notas da escola",
            "Uma piada longa",
          ]),
          list("Para que servem as palavras-chave?", [
            "Ajudar recrutadores a encontrar você",
            "Impedir que desconhecidos vejam o perfil",
            "Traduzir o perfil",
          ]),
          list("Qual destas é uma palavra-chave para suporte?", [
            "Manutenção de computadores",
            "Pessoa esforçada e dedicada",
            "Bom dia",
          ]),
          list("O que colocar em Competências?", [
            "O que você sabe fazer de verdade",
            "Tudo o que aparecer na lista",
            "O que gostaria de saber um dia",
          ]),
          list("Você fez um projeto na escola. Pode colocar?", [
            "Sim, em projetos ou experiência",
            "Não, só vale emprego com carteira",
            "Só depois de cinco anos",
          ]),
          list("Como contar sua trajetória?", [
            "Com começo, aprendizado e próximo passo",
            "Com reclamações das escolas",
            "Com a cópia do perfil de outra pessoa",
          ]),
          list("O que mostra personalidade sem perder o tom profissional?", [
            "Dizer por que gosta da área",
            "Usar muitas gírias",
            "Publicar fotos de festa",
          ]),
          list("O perfil está pela metade. Qual é o efeito?", [
            "Passa menos confiança",
            "Chama mais atenção",
            "Nenhum",
          ]),
        ],
      },
      {
        title: "LinkedIn: rede e vagas",
        summary: [
          "Conecte-se com colegas, professores e profissionais, com mensagem curta e educada.",
          "Na aba Vagas, filtre por cargo, local, nível e trabalho remoto e crie alertas.",
          "Publique o que aprendeu: um projeto, um curso, uma dúvida bem resolvida.",
        ],
        questions: [
          list("Onde procurar vagas no LinkedIn?", [
            "Na aba Vagas",
            "Nas configurações",
            "Na foto de capa",
          ]),
          list("Para que serve o alerta de vagas?", [
            "Avisar sobre vagas novas",
            "Avisar que você foi demitido",
            "Bloquear recrutadores",
          ]),
          list("Qual filtro usar para achar o primeiro emprego?", [
            "Estágio ou assistente",
            "Gerente ou diretor",
            "Sênior",
          ]),
          list("O que publicar para ganhar visibilidade?", [
            "O que você aprendeu em um projeto",
            "Notícias sem conferir a fonte",
            "Reclamações de clientes",
          ]),
          list("Um recrutador mandou mensagem. O que fazer?", [
            "Responder logo e com educação",
            "Responder depois de um mês",
            "Mandar só um joinha",
          ]),
          list("A vaga pede para pagar um curso antes. O que fazer?", [
            "Desconfiar e não pagar",
            "Pagar para garantir",
            "Pagar metade",
          ]),
          list("Como pedir conexão a um profissional?", [
            "Dizendo de onde o conhece e o motivo",
            "Sem se apresentar, várias vezes",
            "Pedindo dinheiro para um curso",
          ]),
          list("O que é uma recomendação no LinkedIn?", [
            "Um texto de alguém sobre seu trabalho",
            "Um anúncio pago que destaca o seu perfil",
            "Uma nota de 0 a 10",
          ]),
          list("A quem pedir uma recomendação?", [
            "A quem trabalhou com você",
            "A um desconhecido famoso",
            "A você mesmo, em outra conta",
          ]),
          list("Você se candidatou. O que mais ajuda?", [
            "Conhecer a empresa e acompanhar",
            "Candidatar-se a tudo no mesmo dia",
            "Mandar vinte mensagens",
          ]),
        ],
      },
      {
        title: "GitHub",
        summary: [
          "GitHub guarda e mostra projetos de código, com histórico feito pelo Git.",
          "Repositório é a pasta do projeto. Commit é um registro de mudança. README explica o projeto.",
          "Para recrutadores, é o portfólio de quem programa.",
        ],
        questions: [
          list("O que é o GitHub?", [
            "Plataforma para hospedar código",
            "Loja de aplicativos de celular",
            "Programa de edição de fotos",
          ]),
          list("O que é um repositório?", [
            "O espaço de um projeto",
            "A foto do perfil",
            "O nome do usuário",
          ]),
          list("O que é um commit?", [
            "Um registro das mudanças",
            "Um erro grave no código",
            "Um convite para reunião",
          ]),
          list("Para que serve o arquivo README?", [
            "Explicar o projeto",
            "Guardar as senhas",
            "Apagar o histórico",
          ]),
          list("O que colocar no GitHub quando se está começando?", [
            "Exercícios e projetos pequenos",
            "Só projetos de grandes empresas",
            "Fotos do seu computador",
          ]),
          list("O que nunca colocar em um repositório público?", [
            "Senhas e chaves",
            "Comentários no código",
            "O nome do projeto",
          ]),
          list("O que um bom README tem?", [
            "O que faz, como usar e imagens",
            "O código inteiro copiado em texto",
            "A letra de uma música",
          ]),
          list("Copiei um projeto de outra pessoa. O que fazer?", [
            "Dar o crédito e dizer o que mudei",
            "Mudar os nomes e dizer que fiz sozinho",
            "Apagar o nome do autor",
          ]),
          list("O que commits frequentes mostram?", [
            "Constância e evolução",
            "Que o código está errado",
            "Que o computador é rápido",
          ]),
          list("Git e GitHub são a mesma coisa?", [
            "Não, Git controla versões e GitHub hospeda",
            "Sim, são dois nomes do mesmo programa",
            "Não, GitHub é uma linguagem",
          ]),
        ],
      },
      {
        title: "Cartas de apresentação e recomendação",
        summary: [
          "Carta de apresentação: você explica, em poucas linhas, por que combina com a vaga.",
          "Carta de recomendação: outra pessoa conta como você trabalha.",
          "Estrutura: saudação, motivo, exemplos, fechamento e contato.",
        ],
        questions: [
          list("Quem escreve a carta de apresentação?", [
            "O próprio candidato",
            "O antigo chefe",
            "A empresa que contrata",
          ]),
          list("Quem escreve a carta de recomendação?", [
            "Alguém que conhece seu trabalho",
            "O próprio candidato, em nome de outro",
            "O governo",
          ]),
          list("Qual é o tamanho ideal da carta de apresentação?", [
            "Menos de uma página",
            "Pelo menos três páginas",
            "Um livro",
          ]),
          list("O que dizer na carta de apresentação?", [
            "Por que você combina com a vaga",
            "Quanto dinheiro você precisa",
            "Os defeitos dos outros candidatos",
          ]),
          list("A mesma carta serve para todas as empresas?", [
            "Não, é bom adaptar",
            "Sim, só muda a cor",
            "Sim, sem ler antes",
          ]),
          list("A quem um estudante pode pedir recomendação?", [
            "A um professor ou orientador",
            "A um parente bem próximo",
            "A um desconhecido",
          ]),
          list("O que torna uma recomendação forte?", [
            "Exemplos concretos do que foi feito",
            "Muitos elogios sem explicação",
            "Letras grandes e douradas",
          ]),
          list("Como pedir uma carta de recomendação?", [
            "Com antecedência e educação",
            "Na véspera, exigindo",
            "Escrevendo e assinando por ele",
          ]),
          list("Qual abertura é adequada?", [
            "Prezada equipe de seleção",
            "E aí, galera",
            "Para quem interessar, tanto faz",
          ]),
          list("Como encerrar a carta?", [
            "Agradecendo e deixando o contato",
            "Exigindo uma resposta hoje",
            "Contando uma piada",
          ]),
        ],
      },
    ],
  },
  {
    title: "Unidade 11 · Entrada no mercado e projeto de carreira",
    description: "Aulas 36 a 40",
    goal: "Preparar-se para entrevistas, conhecer estágio, aprendizagem e concursos e montar o seu projeto de carreira.",
    lessons: [
      {
        title: "Preparação para a entrevista",
        summary: [
          "Pesquise a empresa, releia o anúncio e treine em voz alta.",
          "Separe documentos, roupa e caminho. Chegue uns 10 minutos antes.",
          "Prepare duas perguntas para fazer ao entrevistador.",
        ],
        questions: [
          list("O que é uma entrevista de emprego?", [
            "Conversa para empresa e candidato se conhecerem",
            "Prova escrita que decide sozinha quem fica com a vaga",
            "Assinatura do contrato de trabalho",
          ]),
          list("O que fazer antes da entrevista?", [
            "Pesquisar sobre a empresa",
            "Decorar respostas da internet",
            "Não pensar no assunto",
          ]),
          list("Quanto tempo antes chegar?", [
            "Uns 10 minutos",
            "Duas horas",
            "No horário exato, correndo",
          ]),
          list("Como treinar?", [
            "Simulando com um colega",
            "Escrevendo um livro",
            "Vendo filmes",
          ]),
          list("O que levar?", [
            "Currículo e documentos pedidos",
            "Só o celular com bateria cheia",
            "Lanche para a equipe",
          ]),
          list("A entrevista é por vídeo. O que testar antes?", [
            "Câmera, som, luz e internet",
            "A impressora da escola",
            "O aplicativo do banco",
          ]),
          list("Qual roupa escolher?", [
            "Limpa e adequada à empresa",
            "A mais cara que encontrar",
            "Uniforme de outra empresa",
          ]),
          list("Por que reler o anúncio da vaga?", [
            "Para ligar sua experiência ao que pedem",
            "Para achar erros e apontar",
            "Para decorar o endereço do site",
          ]),
          list("Você está nervoso. O que ajuda?", [
            "Respirar e lembrar do que preparou",
            "Decorar cada palavra da resposta",
            "Desistir no portão",
          ]),
          list("Você não vai poder ir. O que fazer?", [
            "Avisar e pedir para remarcar",
            "Faltar sem dizer nada",
            "Mandar um amigo no lugar",
          ]),
        ],
      },
      {
        title: "Durante a entrevista",
        summary: [
          "Cumprimente, olhe para a pessoa, escute até o fim e responda com exemplos.",
          "Método STAR: Situação, Tarefa, Ação e Resultado.",
          "Seja sincero sobre o que não sabe e mostre vontade de aprender.",
        ],
        questions: [
          list("Pediram: fale sobre você. O que responder?", [
            "Formação, interesses e objetivo",
            "A história da família inteira",
            "Está tudo no currículo",
          ]),
          list("Perguntaram um defeito seu. Qual resposta é melhor?", [
            "Um real e o que faz para melhorar",
            "Não tenho nenhum defeito",
            "Sou perfeccionista demais, só isso",
          ]),
          cards("O que significa o R do método STAR?", [
            "Resultado",
            "Reclamação",
            "Rapidez",
          ]),
          list("Para que serve o método STAR?", [
            "Contar uma experiência com clareza",
            "Calcular quanto pedir de salário",
            "Escolher a roupa",
          ]),
          list("Você não sabe a resposta técnica. O que dizer?", [
            "Não sei, mas buscaria assim",
            "Inventar com segurança",
            "Ficar em silêncio",
          ]),
          list("Por que quer trabalhar aqui? Qual resposta é melhor?", [
            "Uso o que aprendi e admiro o projeto tal",
            "Porque fica perto da minha casa",
            "Porque preciso de dinheiro logo",
          ]),
          list("Você tem alguma pergunta? O que fazer?", [
            "Perguntar sobre o dia a dia da função",
            "Dizer que não tem nenhuma e se levantar logo",
            "Perguntar só das férias",
          ]),
          list("O celular tocou no meio da entrevista. Como evitar isso?", [
            "Deixar no silencioso antes de entrar",
            "Atender falando baixinho",
            "Pedir ao entrevistador que atenda",
          ]),
          list("Perguntaram por que saiu do último lugar. Como responder?", [
            "Com honestidade, sem falar mal",
            "Contando todas as brigas",
            "Dizendo que foi inveja",
          ]),
          list("O que fazer no final?", [
            "Agradecer e perguntar os próximos passos",
            "Pedir que digam na hora se passou",
            "Sair sem se despedir",
          ]),
        ],
      },
      {
        title: "Dinâmicas, testes e retorno",
        summary: [
          "Seleções podem ter prova, teste técnico, dinâmica de grupo e entrevista com o gestor.",
          "Na dinâmica, observam como você participa e escuta, não quem fala mais.",
          "Um não faz parte. Peça retorno, ajuste e tente de novo.",
        ],
        questions: [
          list("O que é observado em uma dinâmica de grupo?", [
            "A forma de trabalhar com os outros",
            "A quantidade de vezes que cada um fala",
            "A marca do celular",
          ]),
          list("Na dinâmica, um colega não conseguiu falar. O que fazer?", [
            "Abrir espaço para ele",
            "Aproveitar e falar mais",
            "Rir da timidez dele",
          ]),
          list("O que é um teste técnico?", [
            "Uma tarefa que mostra o que você sabe",
            "Uma entrevista sobre a sua vida pessoal",
            "Uma revista na mochila",
          ]),
          list(
            "No teste técnico em casa, posso entregar o trabalho de outra pessoa?",
            ["Não, é desonesto", "Sim, se for melhor", "Sim, se ele deixar"],
          ),
          list("Você não passou. O que fazer?", [
            "Pedir retorno e melhorar",
            "Trocar de área na mesma semana",
            "Xingar a empresa",
          ]),
          list("Uma semana depois, ninguém respondeu. O que fazer?", [
            "Mandar uma mensagem educada",
            "Aparecer na empresa gritando",
            "Ligar vinte vezes",
          ]),
          list("O que anotar depois de cada entrevista?", [
            "As perguntas difíceis e o que melhorar",
            "O nome dos outros candidatos presentes",
            "A cor da parede",
          ]),
          list("Você recebeu duas propostas. O que comparar?", [
            "Aprendizado, condições e objetivo",
            "Só o salário do primeiro mês",
            "Só a cor do crachá",
          ]),
          list("Antes de assinar o contrato, o que fazer?", [
            "Ler tudo e tirar dúvidas",
            "Assinar rápido para agradar",
            "Assinar em branco",
          ]),
          list("O que é o período de experiência?", [
            "Tempo inicial para as duas partes avaliarem",
            "Curso obrigatório feito antes de assumir a vaga",
            "Férias do primeiro ano",
          ]),
        ],
      },
      {
        title: "Estágio supervisionado",
        summary: [
          "Estágio é regido pela Lei 11.788/2008. É ato educativo e, seguindo as regras, não cria vínculo de emprego.",
          "Precisa de termo de compromisso assinado por estudante, empresa e escola.",
          "Regra geral no médio, técnico e superior: até 6 horas por dia e 30 por semana, por até 2 anos na mesma empresa.",
        ],
        questions: [
          list("O que é o estágio?", [
            "Aprendizado prático ligado ao curso",
            "Emprego com carteira assinada",
            "Curso feito só pela internet",
          ]),
          list("Qual documento é obrigatório no estágio?", [
            "Termo de compromisso",
            "Carteira de motorista",
            "Contrato social",
          ]),
          list("Quem assina o termo de compromisso?", [
            "Estudante, empresa e escola",
            "Só a empresa e o sindicato",
            "Só a empresa",
          ]),
          cards(
            "Qual é o limite geral de horas por dia para aluno do técnico?",
            ["6", "8", "10"],
          ),
          cards(
            "Por quanto tempo, em regra, se pode estagiar na mesma empresa?",
            ["Até 2 anos", "Até 5 anos", "Sem limite"],
          ),
          list("O estagiário precisa estar estudando?", [
            "Sim, matriculado e frequente",
            "Não, basta ter terminado o curso",
            "Só no primeiro mês",
          ]),
          list("O que é estágio obrigatório?", [
            "O que o curso exige para concluir",
            "O que a empresa manda fazer",
            "O que paga mais",
          ]),
          list("Após um ano de estágio, há direito a quê?", [
            "30 dias de recesso",
            "Aposentadoria",
            "Um carro da empresa",
          ]),
          list("Quem acompanha o estagiário?", [
            "Professor orientador e supervisor",
            "Um colega de turma escolhido por ele",
            "Ninguém, ele se vira",
          ]),
          list("O estagiário só serve café e tira cópias. Qual é o problema?", [
            "Foge do aprendizado do curso",
            "Nenhum, é sempre assim",
            "Ele deveria pagar por isso",
          ]),
        ],
      },
      {
        title: "Jovem Aprendiz",
        summary: [
          "O aprendiz tem contrato especial com carteira assinada, trabalha e faz curso ligado à função.",
          "A idade é de 14 até 24 anos incompletos. Para pessoas com deficiência não há idade máxima.",
          "Quem não terminou o ensino médio precisa estar na escola. As regras estão em mudança: confira a lei atual.",
        ],
        questions: [
          cards("Com quantos anos se pode ser aprendiz?", [
            "A partir de 14",
            "A partir de 10",
            "A partir de 21",
          ]),
          list("O aprendiz tem carteira assinada?", [
            "Sim",
            "Não",
            "Só depois de 2 anos",
          ]),
          list("O que o aprendiz faz além de trabalhar?", [
            "Curso de formação ligado à função",
            "Serviço militar obrigatório",
            "Campanha de vendas",
          ]),
          list("Qual é a principal diferença entre aprendiz e estagiário?", [
            "O aprendiz tem contrato de trabalho",
            "O estagiário não pode aprender",
            "O aprendiz não recebe pagamento",
          ]),
          list("Um aprendiz que não terminou o médio precisa do quê?", [
            "Frequentar a escola",
            "Parar de estudar",
            "Ter diploma técnico",
          ]),
          cards("Há idade máxima para aprendiz com deficiência?", [
            "Não",
            "Sim, 18 anos",
            "Sim, 24 anos",
          ]),
          list("Quem pode oferecer o curso do aprendiz?", [
            "SENAI, SENAC e entidades formadoras",
            "Qualquer loja de roupas",
            "O banco em que ele tem conta",
          ]),
          list(
            "Uma vaga de aprendiz exige cinco anos de experiência. O que pensar?",
            [
              "Está errado, a vaga é para aprender",
              "É normal, aprendiz precisa já saber tudo",
              "É vaga para diretor",
            ],
          ),
          list("Onde procurar vagas de aprendiz?", [
            "CIEE, SINE e sites das empresas",
            "Na seção de esportes",
            "No aplicativo de trânsito",
          ]),
          list("As regras do aprendiz podem mudar?", [
            "Sim, por isso confira a lei atual",
            "Não, elas valem para sempre",
            "Só em ano de Copa",
          ]),
        ],
      },
      {
        title: "Concurso e seleção pública",
        summary: [
          "Concurso público seleciona para cargos efetivos. Seleção pública costuma ser para contratos temporários.",
          "O edital é a regra: vagas, requisitos, datas, conteúdo e etapas. Leia inteiro.",
          "Há vagas de TI em prefeituras, estados, tribunais, universidades e empresas como Serpro e Dataprev.",
        ],
        questions: [
          list("O que é o edital?", [
            "O documento com as regras da seleção",
            "A lista final com o nome dos aprovados",
            "A sala da prova",
          ]),
          list("Concurso público é, em regra, para qual vínculo?", [
            "Cargo ou emprego permanente",
            "Contrato temporário de um ano",
            "Estágio obrigatório",
          ]),
          list("A seleção pública simplificada costuma ser para quê?", [
            "Contrato temporário",
            "Cargo para a vida toda",
            "Bolsa de estudo",
          ]),
          cards("Qual empresa pública faz sistemas para o governo federal?", [
            "Serpro",
            "Correios",
            "Embrapa",
          ]),
          list("Qual destes é um cargo público de TI?", [
            "Técnico em tecnologia da informação",
            "Fiscal de tributos do município",
            "Fiscal de feira",
          ]),
          list("O que conferir primeiro no edital?", [
            "Requisitos e prazo de inscrição",
            "O nome de quem organiza a prova",
            "O tamanho do papel",
          ]),
          list(
            "O edital pede nível técnico e você tem só o médio. O que acontece?",
            [
              "Pode não tomar posse",
              "Ganha pontos extras",
              "Troca de vaga sozinho",
            ],
          ),
          list("Como se preparar para um concurso?", [
            "Estudar o edital e provas anteriores",
            "Ler tudo sem ordem",
            "Esperar o edital para começar tudo",
          ]),
          list("Alguém vende gabarito antes da prova. O que é isso?", [
            "Crime",
            "Dica",
            "Curso preparatório",
          ]),
          list("Qual é uma vantagem comum do cargo público efetivo?", [
            "Estabilidade depois de um período",
            "Não precisar trabalhar",
            "Escolher o próprio salário",
          ]),
        ],
      },
      {
        title: "Vivências profissionais",
        summary: [
          "Palestras, visitas, feiras, mentorias e voluntariado mostram o trabalho de perto.",
          "Vá preparado: pesquise quem vai falar e leve perguntas.",
          "Depois, registre o que aprendeu e agradeça.",
        ],
        questions: [
          list("Para que servem as vivências profissionais?", [
            "Conhecer o trabalho de perto",
            "Ganhar pontos no trânsito",
            "Faltar às aulas",
          ]),
          list("O que fazer antes de uma palestra?", [
            "Pesquisar quem vai falar",
            "Chegar sem saber o tema",
            "Levar jogos no celular",
          ]),
          list("Qual pergunta é boa para um profissional convidado?", [
            "O que você faria diferente no começo?",
            "Qual é o seu salário e quanto você já guardou?",
            "Falta muito para acabar?",
          ]),
          list("O que fazer durante a palestra?", [
            "Anotar as ideias principais",
            "Conversar com o colega",
            "Dormir um pouco",
          ]),
          list("O que fazer depois?", [
            "Agradecer e registrar o que aprendeu",
            "Pedir uma vaga de emprego na saída",
            "Reclamar do tempo",
          ]),
          list("O que é um mentor?", [
            "Alguém experiente que orienta você",
            "Alguém que faz o seu trabalho por você",
            "Um programa de computador",
          ]),
          list("Voluntariado em TI ajuda no currículo?", [
            "Sim, mostra prática e atitude",
            "Não, só conta trabalho com salário",
            "Só se durar dez anos",
          ]),
          list("O que é um hackathon?", [
            "Evento para criar soluções em pouco tempo",
            "Reunião de invasores de sistemas",
            "Curso de três anos",
          ]),
          list("Um universitário de TI visita a turma. O que vale perguntar?", [
            "Como é a rotina do curso",
            "A senha do portal dele",
            "O nome do pior professor",
          ]),
          list(
            "Você conheceu uma empresa em visita técnica. Como aproveitar?",
            [
              "Conectar-se com as pessoas e citar a visita",
              "Mandar currículo todos os dias para a empresa",
              "Publicar fotos de áreas proibidas",
            ],
          ),
        ],
      },
      {
        title: "Meu projeto de carreira",
        summary: [
          "Junte tudo: quem sou, onde quero chegar, o que falta, passos, prazos e quem pode ajudar.",
          "Metas claras têm o quê, quanto e até quando. É a ideia do método SMART.",
          "Use Trello para os passos e PDCA para rever a cada seis meses.",
        ],
        questions: [
          list("O que é um projeto de carreira?", [
            "Plano com metas e passos profissionais",
            "Lista de sonhos, sem prazos nem etapas",
            "Lista de desejos sem prazo",
          ]),
          list("Qual é o primeiro item do projeto?", [
            "Quem sou e o que quero",
            "O salário do primeiro mês",
            "O endereço da empresa",
          ]),
          list("Qual meta está mais clara?", [
            "Fazer o curso de redes até julho de 2027",
            "Aprender bastante coisa sobre redes algum dia",
            "Ser um sucesso",
          ]),
          list("Meta de curto prazo é algo para quando?", [
            "Os próximos meses",
            "Daqui a 30 anos",
            "Nunca",
          ]),
          list("Qual é um bom exemplo de meta de longo prazo?", [
            "Ser analista de segurança em cinco anos",
            "Entregar todos os exercícios desta semana",
            "Entregar o exercício hoje",
          ]),
          list("A meta é estágio. Qual passo vem antes?", [
            "Montar currículo e perfil",
            "Esperar o fim do curso",
            "Comprar um carro",
          ]),
          list("Onde acompanhar os passos do projeto?", [
            "Em um quadro no Trello",
            "Em um papel perdido",
            "Só na memória",
          ]),
          list("Seis meses depois, nada andou. O que fazer?", [
            "Rever o plano e ajustar os passos",
            "Esperar mais seis meses sem mudar nada",
            "Culpar o professor",
          ]),
          list("Quem pode ajudar no seu projeto?", [
            "Família, professores e profissionais",
            "Ninguém, porque o projeto é segredo",
            "Só quem mora longe",
          ]),
          list(
            "Seu interesse mudou de design para redes. O que fazer com o projeto?",
            [
              "Atualizar com a nova área",
              "Continuar por obrigação",
              "Rasgar e não planejar mais",
            ],
          ),
        ],
      },
      {
        title: "Revisão final",
        summary: [
          "Revise as unidades 7 a 11: perfil, organização, conduta, currículo e entrada no mercado.",
          "Volte às atividades em que você mais errou.",
          "Aqui as questões misturam os assuntos.",
        ],
        questions: [
          cards("Empatia é que tipo de habilidade?", [
            "Soft skill",
            "Hard skill",
            "Certificação",
          ]),
          cards("Qual coluna do Kanban mostra o que já acabou?", [
            "Feito",
            "Fazendo",
            "A fazer",
          ]),
          cards("Testar se o resultado atingiu a meta é qual letra do PDCA?", [
            "C",
            "P",
            "D",
          ]),
          cards("Contar segredos da empresa fere qual princípio?", [
            "Sigilo",
            "Pontualidade",
            "Networking",
          ]),
          cards(
            "Um áudio cheio de barulho no atendimento é um exemplo de quê?",
            ["Ruído", "Canal", "Código"],
          ),
          cards("Onde um programador mostra seu código?", [
            "GitHub",
            "Google Maps",
            "SINE",
          ]),
          list("Qual documento outra pessoa escreve sobre você?", [
            "Carta de recomendação",
            "Currículo",
            "Carta de apresentação",
          ]),
          list("Qual opção exige matrícula e termo com a escola?", [
            "Estágio",
            "Emprego CLT",
            "Trabalho autônomo",
          ]),
          cards("Onde estão as regras de um concurso?", [
            "No edital",
            "No LinkedIn",
            "No currículo",
          ]),
          list("O que transforma um sonho em meta?", [
            "Um prazo e um primeiro passo",
            "A vontade de querer muito",
            "Contar para todos",
          ]),
        ],
      },
    ],
  },
];
