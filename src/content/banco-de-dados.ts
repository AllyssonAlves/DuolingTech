import { cards, list, type Unit } from "./shared";

export const course = {
  title: "Banco de Dados",
  imageSrc: "/bd/curso.svg",
};

// Follows the 80 classes of the subject plan
export const units: Unit[] = [
  {
    title: "Unidade 1 · Visão geral sobre banco de dados",
    description: "Aulas 1 a 5",
    goal: "Entender o que é um banco de dados, para que serve o SGBD e quais são os principais.",
    lessons: [
      {
        title: "O que é um banco de dados",
        summary: [
          "Banco de dados (BD) é um conjunto organizado de dados relacionados, guardado para ser consultado.",
          'Dado: 8,5. Informação: "Ana tirou 8,5 em Web".',
          "Está no app do banco, na loja, no hospital e nesta plataforma.",
        ],
        questions: [
          list("O que é um banco de dados?", [
            "Dados relacionados e organizados",
            "Computador muito rápido",
            "Programa que faz desenhos",
          ]),
          list("Qual destes é um exemplo de banco de dados?", [
            "Cadastro de alunos da escola",
            "Teclado do computador",
            "Cabo que liga a internet",
          ]),
          cards('"8,5" sozinho é o quê?', ["Dado", "Informação", "Tabela"]),
          cards('"Ana tirou 8,5 em Web" é o quê?', [
            "Informação",
            "Dado sem sentido",
            "Um comando",
          ]),
          list("Por que organizar os dados?", [
            "Para achar e usar com facilidade",
            "Para ocupar mais espaço no disco",
            "Para esconder de quem precisa",
          ]),
          list("Qual destes sistemas usa banco de dados?", [
            "Aplicativo de banco",
            "Lanterna do celular",
            "Relógio de parede",
          ]),
          list("Uma agenda telefônica de papel lembra um BD por quê?", [
            "Tem dados organizados por nome",
            "Tem capa e muitas páginas",
            "Precisa de energia",
          ]),
          list("O que o BD de uma cantina pode guardar?", [
            "Produtos, preços e vendas",
            "O cheiro da comida",
            "O barulho do recreio",
          ]),
          list("Fotos soltas em pastas, sem nome nem data. É um bom BD?", [
            "Não, falta organização",
            "Sim, há muitos arquivos",
            "Sim, porque são imagens",
          ]),
          list("Quem usa o banco de dados ao ver o boletim?", [
            "O sistema, em nome do aluno",
            "O monitor do computador",
            "O navegador, sem servidor",
          ]),
        ],
      },
      {
        title: "Arquivos soltos ou banco de dados?",
        summary: [
          "Planilhas e arquivos soltos geram repetição, erros e versões diferentes.",
          "O BD guarda uma vez só e muitos usam ao mesmo tempo.",
          "Redundância é o mesmo dado repetido sem necessidade.",
        ],
        questions: [
          list("O que é redundância?", [
            "Dado repetido sem necessidade",
            "Dado apagado por engano",
            "Dado guardado com senha",
          ]),
          list(
            "O telefone da Ana está em 5 planilhas e mudou. Qual é o risco?",
            [
              "Atualizar umas e esquecer outras",
              "A planilha ficar colorida",
              "A Ana perder o telefone",
            ],
          ),
          list("Como o BD resolve isso?", [
            "Guarda o telefone em um só lugar",
            "Copia o telefone 10 vezes",
            "Apaga os telefones antigos",
          ]),
          list(
            "Duas pessoas editam a mesma planilha e uma cópia se perde. O que ajuda?",
            [
              "Banco de dados com vários usuários",
              "Planilha com mais cores e abas",
              "Uma terceira cópia da planilha",
            ],
          ),
          list("Quando uma planilha basta?", [
            "Lista pequena, de uma pessoa",
            "Sistema com mil usuários",
            "Vendas de uma rede de lojas",
          ]),
          list("O que é inconsistência?", [
            "Dados que se contradizem",
            "Dados em ordem alfabética",
            "Dados com muitos números",
          ]),
          cards(
            "Em uma lista Ana mora em Sobral, em outra, em Crato. O que é?",
            ["Inconsistência", "Consulta", "Backup"],
          ),
          list("Qual é uma vantagem do BD?", [
            "Controlar quem vê e quem muda",
            "Dispensar a energia elétrica",
            "Não precisar de organização",
          ]),
          list("Loja com 3 caixas vendendo ao mesmo tempo. O que usar?", [
            "Banco de dados",
            "Um arquivo de texto",
            "Três cadernos",
          ]),
          list("O que o BD permite fazer rápido?", [
            "Buscar em milhões de registros",
            "Imprimir sem impressora",
            "Aumentar a memória RAM",
          ]),
        ],
      },
      {
        title: "O que é um SGBD",
        summary: [
          "SGBD: Sistema Gerenciador de Banco de Dados. É o programa que cria, guarda, protege e consulta.",
          "BD são os dados. SGBD é quem cuida deles.",
          "Ele controla acesso, erros, cópias e uso ao mesmo tempo.",
        ],
        questions: [
          list("O que significa SGBD?", [
            "Sistema Gerenciador de Banco de Dados",
            "Servidor Geral de Backup Diário",
            "Sistema de Gráficos e Bases Digitais",
          ]),
          list("Qual é a diferença entre BD e SGBD?", [
            "O BD são os dados, o SGBD os gerencia",
            "O BD é pago e o SGBD é gratuito",
            "São dois nomes para a mesma coisa",
          ]),
          cards("Qual destes é um SGBD?", [
            "MariaDB",
            "Google Chrome",
            "Windows 11",
          ]),
          list("Qual é uma função do SGBD?", [
            "Controlar quem acessa os dados",
            "Desenhar as telas do site",
            "Aumentar o sinal do Wi-Fi",
          ]),
          list("Em uma biblioteca, os livros são o BD. Quem seria o SGBD?", [
            "O bibliotecário com suas regras",
            "O leitor mais frequente",
            "A porta de entrada",
          ]),
          cards("Dois usuários mudam o mesmo registro. Quem organiza isso?", [
            "O SGBD",
            "O monitor",
            "O teclado",
          ]),
          list("Como o programador conversa com o SGBD?", [
            "Com a linguagem SQL",
            "Com a linguagem HTML",
            "Com gestos na tela",
          ]),
          list("Faltou energia no meio da gravação. O que o SGBD faz?", [
            "Recupera os dados ao voltar",
            "Apaga todas as tabelas",
            "Troca de computador",
          ]),
          cards("Quem administra o banco na empresa?", [
            "O DBA",
            "O designer",
            "O caixa",
          ]),
          list("Preciso saber em que parte do disco o dado está?", [
            "Não, o SGBD cuida disso",
            "Sim, em cada consulta",
            "Sim, na hora de criar",
          ]),
        ],
      },
      {
        title: "Principais bancos de dados",
        summary: [
          "Relacionais: MySQL, MariaDB, PostgreSQL, Oracle, SQL Server, SQLite.",
          "Não relacionais (NoSQL): MongoDB (documentos), Redis (chave e valor).",
          "MariaDB nasceu do MySQL, em 2009, e é livre.",
        ],
        questions: [
          cards("Qual destes é relacional?", [
            "PostgreSQL",
            "MongoDB",
            "Redis",
          ]),
          cards("Qual destes é NoSQL?", ["MongoDB", "MySQL", "Oracle"]),
          cards("De qual banco nasceu o MariaDB?", [
            "MySQL",
            "Oracle",
            "SQL Server",
          ]),
          cards("Qual SGBD é da Microsoft?", [
            "SQL Server",
            "MariaDB",
            "PostgreSQL",
          ]),
          cards("Qual banco cabe em um arquivo e é comum em celulares?", [
            "SQLite",
            "Oracle",
            "SQL Server",
          ]),
          cards("Como o relacional guarda os dados?", [
            "Em tabelas",
            "Em vídeos",
            "Em cartas",
          ]),
          list("Como o MongoDB guarda os dados?", [
            "Em documentos",
            "Em tabelas ligadas",
            "Em planilhas do Excel",
          ]),
          list("Qual destes é livre e gratuito?", [
            "MariaDB",
            "Oracle Enterprise",
            "SQL Server Enterprise",
          ]),
          list("O que pesa na escolha do banco?", [
            "Custo, tamanho e tipo de dado",
            "Cor do logotipo e nome",
            "Tamanho do monitor",
          ]),
          list("Quem aprende SQL em um banco aproveita em outro?", [
            "Sim, muda pouco",
            "Não, é tudo diferente",
            "Só se for da mesma empresa",
          ]),
        ],
      },
      {
        title: "A evolução dos modelos",
        summary: [
          "Hierárquico: em árvore, um pai para cada filho. Rede: um filho pode ter vários pais.",
          "Relacional: tabelas ligadas por valores. Criado por Edgar Codd, em 1970.",
          "O relacional venceu pela simplicidade.",
        ],
        questions: [
          cards("Qual modelo organiza os dados em árvore?", [
            "Hierárquico",
            "Relacional",
            "De documentos",
          ]),
          cards("Qual modelo deixa um filho ter vários pais?", [
            "Rede",
            "Hierárquico",
            "Nenhum",
          ]),
          cards("Qual modelo usa tabelas?", [
            "Relacional",
            "Hierárquico",
            "Rede",
          ]),
          cards("Quem criou o modelo relacional?", [
            "Edgar Codd",
            "Alan Turing",
            "Bill Gates",
          ]),
          cards("Em que ano o modelo relacional foi proposto?", [
            "1970",
            "1995",
            "2009",
          ]),
          cards("Pastas dentro de pastas lembram qual modelo?", [
            "Hierárquico",
            "Relacional",
            "Rede",
          ]),
          list("Qual é a dificuldade do hierárquico?", [
            "Representar muitos para muitos",
            "Guardar textos curtos e números",
            "Ter um só ponto de começo",
          ]),
          list("Por que o relacional ficou popular?", [
            "É simples e tem uma linguagem própria",
            "É o mais antigo dos três modelos",
            "Não precisa de organização nem chave",
          ]),
          list("Coloque em ordem de surgimento.", [
            "Hierárquico, rede, relacional",
            "Relacional, rede, hierárquico",
            "Rede, relacional, hierárquico",
          ]),
          cards("Qual modelo o MariaDB usa?", [
            "Relacional",
            "Hierárquico",
            "Rede",
          ]),
        ],
      },
      {
        title: "Segurança, falhas e uso ao mesmo tempo",
        summary: [
          "Integridade: os dados seguem as regras. Concorrência: vários usando juntos sem estragar.",
          "Backup: cópia para recuperar. Usuário e permissão: cada um faz só o que precisa.",
          "O SGBD cuida disso, mas alguém precisa configurar.",
        ],
        questions: [
          list("O que é integridade dos dados?", [
            "Dados corretos e dentro das regras",
            "Dados copiados em papel e guardados",
            "Dados escritos com letra maiúscula",
          ]),
          list("O que é controle de concorrência?", [
            "Vários usam sem estragar os dados",
            "Uma loja compete com outra",
            "Só uma pessoa entra por dia",
          ]),
          list(
            "Resta 1 ingresso e 2 compradores ao mesmo tempo. Quem evita o erro?",
            [
              "O controle de concorrência",
              "O backup feito toda noite",
              "O modelo conceitual do banco",
            ],
          ),
          list("Para que serve o backup?", [
            "Recuperar dados perdidos",
            "Acelerar as consultas",
            "Criar novas tabelas",
          ]),
          list("Onde guardar o backup?", [
            "Também fora do servidor",
            "Só no mesmo disco do banco",
            "Na Lixeira do servidor",
          ]),
          list("O estagiário só precisa consultar. Qual permissão dar?", [
            "Só leitura",
            "Total, para facilitar",
            "Nenhuma e a senha do chefe",
          ]),
          list(
            "O sistema aceitou nota 95 em uma escala até 10. O que falhou?",
            [
              "A regra de integridade",
              "A cópia de segurança",
              "O controle de concorrência",
            ],
          ),
          list("Como saber se o backup funciona?", [
            "Testando a restauração",
            "Vendo o tamanho do arquivo",
            "Confiando que sim",
          ]),
          list("Todos usam a senha do administrador. Qual é o problema?", [
            "Não dá para saber quem fez o quê",
            "O banco fica mais lento a cada acesso",
            "A senha gasta a memória do servidor",
          ]),
          cards("Qual lei protege dados pessoais guardados no banco?", [
            "LGPD",
            "CLT",
            "ISBN",
          ]),
        ],
      },
    ],
  },
  {
    title: "Unidade 2 · Modelo conceitual e entidades",
    description: "Aulas 6 e 7",
    goal: "Começar a modelagem: descobrir as entidades a partir da realidade.",
    lessons: [
      {
        title: "O que é modelagem de dados",
        summary: [
          "Modelar é representar a realidade antes de criar o banco.",
          "Conceitual: o quê, sem tecnologia. Lógico: tabelas e chaves. Físico: comandos no SGBD.",
          "Errar no desenho é barato. Errar no banco pronto é caro.",
        ],
        questions: [
          list("O que é modelar dados?", [
            "Representar a realidade em um desenho",
            "Digitar os dados reais no sistema",
            "Comprar um servidor mais potente",
          ]),
          cards("Qual modelo vem primeiro?", [
            "Conceitual",
            "Físico",
            "Lógico",
          ]),
          cards("Qual modelo mostra tabelas e chaves?", [
            "Lógico",
            "Conceitual",
            "Nenhum",
          ]),
          cards("Qual modelo tem os comandos do SGBD?", [
            "Físico",
            "Conceitual",
            "Lógico",
          ]),
          cards("Qual modelo o cliente entende melhor?", [
            "Conceitual",
            "Físico",
            "Lógico",
          ]),
          list("Qual é a ordem?", [
            "Conceitual, lógico, físico",
            "Físico, lógico, conceitual",
            "Lógico, conceitual, físico",
          ]),
          list("O modelo conceitual depende do MariaDB?", [
            "Não, é livre de tecnologia",
            "Sim, usa os tipos dele",
            "Sim, precisa instalá-lo",
          ]),
          list("Quando é mais barato corrigir um erro?", [
            "No desenho",
            "Com o banco em uso",
            "Depois do backup",
          ]),
          list("A planta de uma casa lembra o quê?", [
            "O modelo do banco",
            "O dado digitado",
            "A senha do usuário",
          ]),
          list("Qual é o nome do diagrama do modelo conceitual?", [
            "Entidade-Relacionamento",
            "Diagrama de Casos de Uso",
            "Diagrama de Fluxo de Caixa",
          ]),
        ],
      },
      {
        title: "O que é uma entidade",
        summary: [
          "Entidade é algo do mundo real sobre o qual queremos guardar dados: Aluno, Livro, Venda.",
          "No diagrama, é um retângulo com nome no singular.",
          "Instância é um exemplo: Ana é uma instância de Aluno.",
        ],
        questions: [
          list("O que é uma entidade?", [
            "Algo sobre o qual guardamos dados",
            "Um dado solto, como um número",
            "Um comando do banco",
          ]),
          cards("Como a entidade é desenhada?", [
            "Retângulo",
            "Losango",
            "Elipse",
          ]),
          cards("Qual destes é uma entidade em uma escola?", [
            "Aluno",
            "Nome",
            "Estudar",
          ]),
          cards("Qual destes não costuma ser entidade?", [
            "Cor do cabelo",
            "Professor",
            "Turma",
          ]),
          list("Ana é o quê, em relação a Aluno?", [
            "Uma instância",
            "Uma entidade",
            "Um relacionamento",
          ]),
          list("Entidade pode ser algo que não se toca?", [
            "Sim, como Consulta ou Venda",
            "Não, só objetos físicos",
            "Não, só pessoas",
          ]),
          list("Qual nome é melhor para a entidade?", [
            "Produto",
            "Cadastrar produtos",
            "Preço do produto",
          ]),
          list("Como diferenciar entidade de atributo?", [
            "A entidade tem dados próprios",
            "A entidade é sempre pessoa",
            "O atributo é maior",
          ]),
          list("Em uma clínica, quais são entidades?", [
            "Médico, Paciente, Consulta",
            "Nome, CPF, Telefone",
            "Marcar, Atender, Pagar",
          ]),
          cards("Quantas instâncias Aluno terá em uma turma de 40?", [
            "40",
            "1",
            "Nenhuma",
          ]),
        ],
      },
      {
        title: "Achar entidades em um texto",
        summary: [
          "Leia o relato e marque os substantivos importantes.",
          "Pergunte: preciso guardar dados sobre isso? Há vários?",
          "Ignore o que é o próprio sistema ou detalhe sem uso.",
        ],
        questions: [
          list("O que procurar no texto do cliente?", [
            "Substantivos importantes",
            "Só os verbos no passado",
            "As vírgulas e os pontos",
          ]),
          list('"O cliente compra produtos." Quais são as entidades?', [
            "Cliente e Produto",
            "Compra e Produto",
            "Só Cliente, sem Produto",
          ]),
          cards(
            '"O leitor pega livros na biblioteca." Quais entidades guardar?',
            ["Leitor e Livro", "Pegar e Ler", "Na e O"],
          ),
          list('"A biblioteca" vira entidade, se só há uma?', [
            "Em geral não, é o próprio contexto",
            "Sim, é sempre a entidade principal",
            "Sim, mas com um só atributo dentro",
          ]),
          list("Qual pergunta ajuda a decidir?", [
            "Preciso guardar dados sobre isso?",
            "O nome é bonito?",
            "Tem mais de cinco letras?",
          ]),
          list('"O médico atende o paciente e anota a data." O que é data?', [
            "Atributo da consulta",
            "Entidade principal",
            "Relacionamento",
          ]),
          cards('"Cada carro tem placa, cor e dono." Quais são entidades?', [
            "Carro e Dono",
            "Placa e Cor",
            "Carro e Cor",
          ]),
          list('"O vendedor registra a venda." O que é registrar?', [
            "Uma ação, não entidade",
            "Entidade principal",
            "Atributo do vendedor",
          ]),
          list(
            "O cliente citou o time do gerente, sem uso no sistema. O que fazer?",
            [
              "Deixar fora do modelo",
              "Criar a entidade Time",
              "Pôr como chave",
            ],
          ),
          list("Achou Aluno e Estudante no texto. O que fazer?", [
            "Usar um só nome, é o mesmo",
            "Criar as duas entidades",
            "Apagar as duas",
          ]),
        ],
      },
      {
        title: "Entidade forte e entidade fraca",
        summary: [
          "Forte: existe sozinha. Fraca: depende de outra, como Dependente de um Funcionário.",
          "Também há generalização: Pessoa pode ser Aluno ou Professor.",
          "Fraca é desenhada com retângulo duplo.",
        ],
        questions: [
          list("O que é uma entidade fraca?", [
            "A que depende de outra para existir",
            "A que tem poucos dados guardados",
            "A que ninguém consulta no sistema",
          ]),
          cards("Como a entidade fraca é desenhada?", [
            "Retângulo duplo",
            "Elipse dupla",
            "Losango simples",
          ]),
          cards("Funcionário e seus Dependentes. Qual é a fraca?", [
            "Dependente",
            "Funcionário",
            "As duas",
          ]),
          list(
            "Funcionário saiu e os dependentes não interessam mais. O que isso mostra?",
            [
              "Dependência entre as entidades",
              "Erro na instalação do banco",
              "Falta de chave na tabela",
            ],
          ),
          cards("Pedido e Item do pedido. Qual é a fraca?", [
            "Item do pedido",
            "Pedido",
            "Nenhuma",
          ]),
          list("Aluno e Professor têm nome e CPF. O que dá para criar?", [
            "A entidade geral Pessoa",
            "Dois bancos separados",
            "Uma entidade para o CPF",
          ]),
          list("Na generalização, o que fica em Pessoa?", [
            "O que é comum a todos",
            "O que é só do aluno",
            "Nada",
          ]),
          cards("Produto existe mesmo sem venda. Ele é o quê?", [
            "Forte",
            "Fraca",
            "Atributo",
          ]),
          cards("Matrícula é dado só do Aluno. Onde colocar?", [
            "Em Aluno",
            "Em Pessoa",
            "Em Professor",
          ]),
          list("Prédio e Apartamento 101. Por que Apartamento é fraca?", [
            "O número só faz sentido no prédio",
            "Apartamento é menor que prédio",
            "O prédio é mais antigo",
          ]),
        ],
      },
    ],
  },
  {
    title: "Unidade 3 · Relacionamentos e cardinalidade",
    description: "Aulas 8 a 11",
    goal: "Ligar as entidades e dizer quantos de um lado se ligam a quantos do outro.",
    lessons: [
      {
        title: "O que é um relacionamento",
        summary: [
          "É a ligação entre entidades: Aluno cursa Disciplina.",
          "No diagrama, é um losango com verbo.",
          "Pode ter atributos próprios, como a data da matrícula.",
        ],
        questions: [
          list("O que é um relacionamento?", [
            "Ligação entre entidades",
            "Cópia de uma tabela",
            "Tipo de dado",
          ]),
          cards("Como o relacionamento é desenhado?", [
            "Losango",
            "Retângulo",
            "Círculo cheio",
          ]),
          cards("Que tipo de palavra dá nome a ele?", [
            "Verbo",
            "Número",
            "Cor",
          ]),
          cards('Em "Cliente faz Pedido", qual é o relacionamento?', [
            "faz",
            "Cliente",
            "Pedido",
          ]),
          list('Quais entidades "leciona" liga?', [
            "Professor e Disciplina",
            "Livro e Estante",
            "Carro e Motorista",
          ]),
          list("Aluno se matricula em Curso em uma data. Onde fica a data?", [
            "No relacionamento",
            "No nome do aluno",
            "No nome do curso",
          ]),
          list("Funcionário supervisiona outro Funcionário. O que é isso?", [
            "Autorrelacionamento",
            "Entidade fraca",
            "Atributo composto",
          ]),
          cards("Relacionamento com três entidades se chama como?", [
            "Ternário",
            "Binário",
            "Duplo",
          ]),
          cards("O relacionamento mais comum liga quantas entidades?", [
            "2",
            "5",
            "1",
          ]),
          list("Duas entidades sem nada em comum. O que fazer?", [
            "Não ligar",
            "Ligar assim mesmo",
            "Juntar em uma só",
          ]),
        ],
      },
      {
        title: "Cardinalidade: 1:1, 1:N e N:N",
        summary: [
          "1:1: um para um. 1:N: um para muitos. N:N: muitos para muitos.",
          "Pergunte dos dois lados: um A tem quantos B? Um B tem quantos A?",
          "País e Capital: 1:1. Turma e Aluno: 1:N. Aluno e Disciplina: N:N.",
        ],
        questions: [
          list("O que a cardinalidade informa?", [
            "Quantos se ligam a quantos",
            "Quanto espaço a tabela ocupa",
            "Em que ordem ficam os nomes",
          ]),
          cards("País e sua capital. Qual é a cardinalidade?", [
            "1:1",
            "1:N",
            "N:N",
          ]),
          cards("Mãe e filhos. Qual é a cardinalidade?", ["1:N", "1:1", "N:N"]),
          cards(
            "Aluno cursa várias disciplinas, e cada uma tem vários alunos. Qual é?",
            ["N:N", "1:N", "1:1"],
          ),
          cards(
            "Editora publica vários livros, e cada livro é de uma editora. Qual é?",
            ["1:N", "N:N", "1:1"],
          ),
          cards("Ator e filme. Qual é a cardinalidade?", ["N:N", "1:1", "1:N"]),
          cards("Pessoa e CPF. Qual é a cardinalidade?", ["1:1", "1:N", "N:N"]),
          list(
            "Qual pergunta falta?\nUm cliente faz quantos pedidos? Vários.\n______",
            [
              "Um pedido é de quantos clientes?",
              "Quantos clientes há na loja?",
              "Qual é o preço do pedido?",
            ],
          ),
          cards(
            "Cliente faz vários pedidos, cada pedido é de um cliente. Qual é?",
            ["1:N", "N:N", "1:1"],
          ),
          cards(
            "Médico atende vários pacientes, e o paciente vai a vários médicos. Qual é?",
            ["N:N", "1:N", "1:1"],
          ),
        ],
      },
      {
        title: "Mínimo e máximo",
        summary: [
          "(mínimo, máximo): (0,N) pode ter nenhum. (1,N) precisa de pelo menos um. (1,1) exatamente um.",
          "Mínimo 0: opcional. Mínimo 1: obrigatório.",
          "A regra vem do negócio: pergunte ao cliente.",
        ],
        questions: [
          cards("O que (0,N) quer dizer?", [
            "Nenhum ou vários",
            "Só um",
            "Pelo menos um",
          ]),
          cards("O que (1,N) quer dizer?", [
            "Um ou mais",
            "Zero ou um",
            "Nenhum",
          ]),
          cards("O que (1,1) quer dizer?", [
            "Exatamente um",
            "Nenhum ou um",
            "Vários",
          ]),
          cards("O que (0,1) quer dizer?", [
            "Nenhum ou um",
            "Um ou mais",
            "Exatamente dois",
          ]),
          list("Mínimo 0 indica o quê?", [
            "Participação opcional",
            "Participação obrigatória",
            "Erro no desenho",
          ]),
          cards(
            "Cliente recém-cadastrado, sem pedidos. Quantos pedidos ele pode ter?",
            ["(0,N)", "(1,N)", "(1,1)"],
          ),
          cards("Todo pedido é de um só cliente. Qual é a marca?", [
            "(1,1)",
            "(0,N)",
            "(1,N)",
          ]),
          cards(
            "Turma só abre com pelo menos um aluno. Quantos alunos ela tem?",
            ["(1,N)", "(0,1)", "(0,N)"],
          ),
          list("Quem define o mínimo e o máximo?", [
            "As regras do negócio",
            "O programa de desenho",
            "O tamanho do disco",
          ]),
          cards(
            "Funcionário pode ter ou não um carro da empresa, só um. Qual é?",
            ["(0,1)", "(1,1)", "(1,N)"],
          ),
        ],
      },
      {
        title: "O brModelo na prática",
        summary: [
          "brModelo: ferramenta gratuita e brasileira para modelos conceitual e lógico.",
          "Retângulo: entidade. Losango: relacionamento. Bolinhas: atributos.",
          "Converte o conceitual em lógico, mas você precisa conferir.",
        ],
        questions: [
          list("Para que serve o brModelo?", [
            "Desenhar modelos de dados",
            "Editar fotos",
            "Navegar na internet",
          ]),
          list("Quais modelos ele faz?", [
            "Conceitual e lógico",
            "Só o financeiro",
            "Só telas de site",
          ]),
          cards("O que usar para criar Aluno no brModelo?", [
            "Entidade",
            "Relação",
            "Atributo",
          ]),
          cards("O que usar para ligar Aluno e Turma?", [
            "Relação",
            "Atributo",
            "Texto",
          ]),
          list("O que a conversão automática faz?", [
            "Gera o lógico a partir do conceitual",
            "Preenche as tabelas com dados",
            "Publica o banco na internet",
          ]),
          list("Depois da conversão, o que fazer?", [
            "Conferir chaves e nomes",
            "Entregar sem olhar",
            "Apagar o conceitual",
          ]),
          list("Onde anotar a cardinalidade?", [
            "Na linha entre entidade e relação",
            "No nome do arquivo do projeto",
            "Dentro da bolinha do atributo",
          ]),
          list("O diagrama ficou cheio de linhas cruzadas. O que fazer?", [
            "Reorganizar as posições",
            "Apagar relações",
            "Diminuir o monitor",
          ]),
          list("Qual nome de arquivo ajuda mais?", [
            "biblioteca-conceitual-v2",
            "modelo novo final agora vai",
            "arquivo sem nome (3)",
          ]),
          list("O que falta neste modelo?\n[Autor] ─── [Livro]", [
            "O losango com o verbo",
            "Outra entidade igual",
            "A cor das caixas",
          ]),
        ],
      },
    ],
  },
  {
    title: "Unidade 4 · Atributos",
    description: "Aulas 12 a 14",
    goal: "Escolher e classificar os atributos e definir a chave de cada entidade.",
    lessons: [
      {
        title: "O que é um atributo",
        summary: [
          "Atributo é uma característica da entidade: Aluno tem nome, nascimento e telefone.",
          "Guarde só o que será usado.",
          "Prefira a data de nascimento à idade: a idade muda.",
        ],
        questions: [
          list("O que é um atributo?", [
            "Característica da entidade",
            "Ligação entre tabelas",
            "Programa do banco",
          ]),
          cards("Qual é um atributo de Livro?", [
            "Título",
            "Biblioteca",
            "Emprestar",
          ]),
          cards("Qual é um atributo de Produto?", [
            "Preço",
            "Cliente",
            "Vender",
          ]),
          list("O que guardar: idade ou nascimento?", [
            "Nascimento, porque a idade muda",
            "Idade, porque é mais curta",
            "Os dois, sempre",
          ]),
          list("Loja pede o tipo sanguíneo do cliente. O que fazer?", [
            "Não guardar, não tem uso",
            "Guardar por curiosidade",
            "Usar como chave",
          ]),
          cards("Atributo que se calcula com outros é o quê?", [
            "Derivado",
            "Chave",
            "Composto",
          ]),
          list("Total = quantidade x preço. O total é o quê?", [
            "Atributo derivado",
            "Entidade",
            "Chave primária",
          ]),
          cards("Qual nome de atributo é melhor?", [
            "data_nascimento",
            "dado1",
            "coisa da data",
          ]),
          list("Como o atributo aparece no diagrama?", [
            "Bolinha ou elipse ligada",
            "Retângulo de linha dupla",
            "Losango com um verbo",
          ]),
          list("Nome do professor da turma é atributo de Aluno?", [
            "Não, é de outra entidade",
            "Sim, o aluno o conhece",
            "Sim, sempre",
          ]),
        ],
      },
      {
        title: "Simples e composto",
        summary: [
          "Simples (atômico): não se divide, como CPF. Composto: tem partes, como endereço: rua, número, bairro, CEP.",
          "Separar as partes permite buscar por bairro.",
          "Separe só o que for usar.",
        ],
        questions: [
          list("O que é um atributo simples?", [
            "O que não se divide",
            "O que tem poucas letras",
            "O que é fácil de digitar",
          ]),
          cards("Qual é outro nome para simples?", [
            "Atômico",
            "Derivado",
            "Fraco",
          ]),
          list("O que é um atributo composto?", [
            "O que tem partes menores",
            "O que tem muitos valores",
            "O que é calculado",
          ]),
          cards("Qual destes é composto?", ["Endereço", "CPF", "Preço"]),
          list("Qual destes é simples?", [
            "Matrícula",
            "Endereço",
            "Nome completo com partes",
          ]),
          list("Quais são partes de endereço?", [
            "Rua, número e bairro",
            "Nome e idade",
            "Preço e estoque",
          ]),
          list("Por que separar o bairro?", [
            "Para buscar por bairro",
            "Para ocupar mais espaço",
            "Para esconder a rua",
          ]),
          list("Quer ordenar por sobrenome. O que ajuda?", [
            "Separar nome e sobrenome",
            "Juntar tudo em maiúsculas",
            "Guardar só o apelido",
          ]),
          list(
            '"Rua A, 10, Centro, Sobral" em um campo só. O que fica difícil?',
            [
              "Listar quem mora no Centro",
              "Imprimir a etiqueta da carta",
              "Ler o endereço em voz alta",
            ],
          ),
          list("Precisa separar o telefone em cada dígito?", [
            "Não, não há uso para isso",
            "Sim, todo número é composto",
            "Sim, por segurança dos dados",
          ]),
        ],
      },
      {
        title: "Monovalorado e multivalorado",
        summary: [
          "Monovalorado: um valor só, como nascimento. Multivalorado: vários, como telefones.",
          "No banco relacional, o multivalorado costuma virar outra tabela.",
          "Evite telefone1, telefone2, telefone3.",
        ],
        questions: [
          list("O que é monovalorado?", [
            "Tem um só valor",
            "Tem vários valores",
            "Não tem valor",
          ]),
          list("O que é multivalorado?", [
            "Pode ter vários valores",
            "Tem um só valor",
            "Tem partes menores",
          ]),
          list("Qual destes é multivalorado?", [
            "Telefones",
            "Data de nascimento",
            "CPF",
          ]),
          cards("Qual destes é monovalorado?", [
            "CPF",
            "Idiomas que fala",
            "E-mails",
          ]),
          list("O que fazer com o multivalorado no banco?", [
            "Criar outra tabela",
            "Pôr tudo com vírgulas",
            "Escolher só um valor",
          ]),
          list('"8899-1111, 9977-2222" no mesmo campo. Qual é o problema?', [
            "Buscar e mudar fica difícil",
            "O banco não aceita vírgula",
            "O número fica errado",
          ]),
          list("telefone1, telefone2, telefone3. O que há de ruim?", [
            "Sobra campo vazio e falta o quarto",
            "O nome fica repetido na tela",
            "Nada, é o melhor jeito",
          ]),
          cards("Hobbies de uma pessoa são o quê?", [
            "Multivalorado",
            "Chave",
            "Derivado",
          ]),
          list("Multivalorado e composto são iguais?", [
            "Não, um repete e o outro tem partes",
            "Sim, os dois são escritos com vírgula",
            "Sim, mudam só no desenho do brModelo",
          ]),
          list("Aluno com vários e-mails. Qual é a solução?", [
            "Tabela email, ligada ao aluno",
            "Um campo bem grande",
            "Um aluno para cada e-mail",
          ]),
        ],
      },
      {
        title: "Chave simples e chave composta",
        summary: [
          "Atributo chave identifica cada instância sem repetir: matrícula, CPF.",
          "Chave simples: um atributo. Composta: dois ou mais juntos.",
          "Nome não serve: há pessoas com o mesmo nome.",
        ],
        questions: [
          list("Para que serve o atributo chave?", [
            "Identificar sem repetir",
            "Dar cor à tabela",
            "Guardar a senha do aluno",
          ]),
          cards("Qual é uma boa chave para Aluno?", [
            "Matrícula",
            "Nome",
            "Turma",
          ]),
          list("Por que nome não é boa chave?", [
            "Pode se repetir",
            "Tem muitas letras",
            "Tem acento",
          ]),
          list("O que é chave simples?", [
            "Formada por um atributo",
            "Fácil de lembrar e digitar",
            "Sem números nem símbolos",
          ]),
          list("O que é chave composta?", [
            "Dois ou mais atributos juntos",
            "Chave com letras e números",
            "Duas chaves iguais",
          ]),
          list("Matrícula em curso: aluno + curso identificam. O que é?", [
            "Chave composta",
            "Chave simples",
            "Atributo derivado",
          ]),
          cards(
            'Cidade e estado: "Bonito" existe em PE e MS. Qual chave usar?',
            ["Cidade + estado", "Só cidade", "Só estado"],
          ),
          list("Nenhum atributo serve de chave. O que fazer?", [
            "Criar um código, como id",
            "Deixar sem chave",
            "Usar o nome assim mesmo",
          ]),
          cards("A chave pode ficar vazia?", ["Não", "Sim", "Só no domingo"]),
          list("E-mail como chave: qual é o cuidado?", [
            "A pessoa pode trocar de e-mail",
            "O e-mail tem arroba no meio",
            "O e-mail tem letras demais",
          ]),
        ],
      },
      {
        title: "Praticar atributos",
        summary: [
          "Para cada atributo, pergunte: divide? repete? identifica? é calculado?",
          "Um atributo pode ser simples e monovalorado ao mesmo tempo.",
          "Confira se está na entidade certa.",
        ],
        questions: [
          list("Placa do carro é o quê?", [
            "Simples, e pode ser chave",
            "Composto, letras e números",
            "Multivalorado, sem chave",
          ]),
          cards("Autores de um livro são o quê?", [
            "Multivalorado",
            "Chave simples",
            "Derivado",
          ]),
          cards("Endereço com rua e CEP é o quê?", [
            "Composto",
            "Atômico",
            "Chave",
          ]),
          cards("Idade calculada pelo nascimento é o quê?", [
            "Derivado",
            "Composto",
            "Multivalorado",
          ]),
          cards("Qual é a chave?\nLivro\n- isbn\n- titulo\n- ano", [
            "isbn",
            "titulo",
            "ano",
          ]),
          cards(
            "Qual atributo está no lugar errado?\nProduto\n- codigo\n- preco\n- nome_cliente",
            ["nome_cliente", "codigo", "preco"],
          ),
          cards(
            "Qual atributo deve virar outra tabela?\nAluno\n- matricula\n- nome\n- telefones",
            ["telefones", "matricula", "nome"],
          ),
          list(
            "Qual é a chave composta?\nNota\n- id_aluno\n- id_disciplina\n- valor",
            [
              "id_aluno + id_disciplina",
              "valor + id_disciplina",
              "valor + id_aluno",
            ],
          ),
          list("Quais guardar em Veículo de uma oficina?", [
            "Placa, modelo e ano",
            "Signo e time do dono",
            "Cor da oficina",
          ]),
          cards("Data e hora da consulta é atributo de quem?", [
            "Consulta",
            "Médico",
            "Paciente",
          ]),
        ],
      },
    ],
  },
  {
    title: "Unidade 5 · Normalização",
    description: "Aula 15",
    goal: "Organizar as tabelas para evitar repetição e erros.",
    lessons: [
      {
        title: "Por que normalizar",
        summary: [
          "Normalizar é dividir tabelas para tirar repetição e evitar anomalias.",
          "Anomalias: de inserção, de atualização e de exclusão.",
          "Cada tabela deve falar de um assunto só.",
        ],
        questions: [
          list("O que é normalizar?", [
            "Organizar para tirar repetição",
            "Deixar as letras iguais",
            "Fazer cópia do banco",
          ]),
          list("O que é anomalia de atualização?", [
            "Mudar em um lugar e esquecer outro",
            "Não conseguir abrir o banco",
            "Atualizar o Windows",
          ]),
          list("O que é anomalia de exclusão?", [
            "Apagar um dado e perder outro junto",
            "Apagar a tabela que não era usada",
            "Não ter mais nada para apagar",
          ]),
          list("O que é anomalia de inserção?", [
            "Não conseguir cadastrar sem outro dado",
            "Cadastrar mais rápido que o sistema",
            "Inserir as linhas fora de ordem",
          ]),
          list("Qual é a regra de ouro?", [
            "Uma tabela, um assunto",
            "Uma tabela para tudo",
            "Uma coluna por tabela",
          ]),
          list(
            "O endereço do fornecedor se repete em 500 produtos. O que fazer?",
            [
              "Criar a tabela fornecedor",
              "Apagar os endereços",
              "Copiar mais uma vez",
            ],
          ),
          list("Apagou o único aluno do curso e o curso sumiu. O que é?", [
            "Anomalia de exclusão",
            "Consulta de exclusão",
            "Backup incompleto",
          ]),
          list("Não dá para cadastrar o curso sem ter aluno. O que é?", [
            "Anomalia de inserção",
            "Regra de segurança",
            "Chave composta",
          ]),
          list(
            "O que se repete sem necessidade?\naluno | curso | professor\nAna | Web | Allysson\nLeo | Web | Allysson",
            [
              "O professor do curso Web",
              "O nome do aluno Ana",
              "Nada, está tudo certo",
            ],
          ),
          list("Normalizar costuma gerar o quê?", [
            "Mais tabelas, menores e ligadas",
            "Uma tabela gigante",
            "Menos dados importantes",
          ]),
        ],
      },
      {
        title: "Primeira forma normal (1FN)",
        summary: [
          "1FN: cada campo tem um só valor, sem listas nem grupos repetidos.",
          '"Futsal, Vôlei" em um campo quebra a 1FN.',
          "Solução: outra tabela ou outra linha.",
        ],
        questions: [
          list("O que a 1FN exige?", [
            "Um valor por campo",
            "Uma tabela por banco",
            "Um nome por letra",
          ]),
          list("Qual campo quebra a 1FN?", [
            'telefones: "1111, 2222"',
            'nome: "Ana Maria da Silva"',
            "preco: 10.50",
          ]),
          list("Como corrigir os telefones?", [
            "Criar uma tabela de telefones",
            "Trocar a vírgula por traço",
            "Aumentar o campo",
          ]),
          list("curso1, curso2, curso3 na tabela aluno é o quê?", [
            "Grupo repetido, quebra a 1FN",
            "Chave composta de três partes",
            "Boa prática para tabela pequena",
          ]),
          list("Está na 1FN?\nid | nome | esportes\n1 | Ana | Futsal, Vôlei", [
            "Não, há dois valores no campo",
            "Sim, porque tem uma chave",
            "Sim, porque tem três colunas",
          ]),
          list("Está na 1FN?\nid_aluno | esporte\n1 | Futsal\n1 | Vôlei", [
            "Sim",
            "Não, repete o id",
            "Não, falta o nome",
          ]),
          list(
            "Qual é a chave desta tabela?\nid_aluno | esporte\n1 | Futsal\n1 | Vôlei",
            [
              "id_aluno + esporte",
              "Só a coluna esporte",
              "Só a coluna id_aluno",
            ],
          ),
          cards("Qual forma normal vem primeiro?", ["1FN", "3FN", "2FN"]),
          cards("Além de valores únicos, a tabela precisa ter o quê?", [
            "Uma chave",
            "Uma cor",
            "Dez colunas",
          ]),
          list('"Ana Maria" em nome quebra a 1FN?', [
            "Não, é um nome só",
            "Sim, são dois valores",
            "Sim, tem espaço",
          ]),
        ],
      },
      {
        title: "Segunda forma normal (2FN)",
        summary: [
          "2FN: está na 1FN e tudo depende da chave inteira, não de uma parte.",
          "Só é problema quando a chave é composta.",
          "Exemplo: em (id_aluno, id_curso), nome_curso depende só de id_curso.",
        ],
        questions: [
          list("O que a 2FN exige, além da 1FN?", [
            "Depender da chave inteira",
            "Ter só duas colunas",
            "Ter duas tabelas",
          ]),
          list("Quando a 2FN pode ser quebrada?", [
            "Quando a chave é composta",
            "Quando a chave é simples",
            "Quando não há dados",
          ]),
          cards(
            "O que quebra a 2FN?\nchave: (id_pedido, id_produto)\ncolunas: quantidade, nome_produto",
            ["nome_produto", "quantidade", "id_pedido"],
          ),
          list("Por que nome_produto quebra?", [
            "Depende só de id_produto",
            "É um texto",
            "Vem depois da quantidade",
          ]),
          cards("Para onde vai nome_produto?", [
            "Tabela produto",
            "Tabela cliente",
            "Outro banco",
          ]),
          list("Quantidade depende de quê?\nchave: (id_pedido, id_produto)", [
            "Do pedido e do produto",
            "Só do produto comprado",
            "Só do pedido feito",
          ]),
          list("Tabela com chave simples e na 1FN. Está na 2FN?", [
            "Sim",
            "Não",
            "Só se for pequena",
          ]),
          list("O que é dependência parcial?", [
            "Depender de parte da chave",
            "Depender do professor",
            "Depender de outra tabela",
          ]),
          cards(
            "O que quebra a 2FN?\nchave: (id_aluno, id_disciplina)\ncolunas: nota, nome_aluno",
            ["nome_aluno", "nota", "id_disciplina"],
          ),
          list("Depois da divisão, como juntar os dados?", [
            "Pelas chaves",
            "Pela ordem das linhas",
            "Pelo nome da tabela",
          ]),
        ],
      },
      {
        title: "Terceira forma normal (3FN)",
        summary: [
          "3FN: está na 2FN e nenhuma coluna comum depende de outra coluna comum.",
          "Exemplo: em funcionario, nome_setor depende de id_setor, não do funcionário.",
          "Solução: criar a tabela setor.",
        ],
        questions: [
          list("O que a 3FN evita?", [
            "Coluna que depende de outra comum",
            "Tabela que tem mais de três colunas",
            "Chave que é formada por número",
          ]),
          list("O que é dependência transitiva?", [
            "Depender da chave por meio de outra",
            "Mudar o dado de tabela a cada consulta",
            "Passar o dado de um servidor a outro",
          ]),
          cards(
            "O que quebra a 3FN?\nfuncionario\nid | nome | id_setor | nome_setor",
            ["nome_setor", "nome", "id"],
          ),
          list(
            "Qual é a solução?\nfuncionario\nid | nome | id_setor | nome_setor",
            ["Criar a tabela setor", "Apagar id_setor", "Repetir nome_setor"],
          ),
          cards("O que fica em funcionario depois de separar?", [
            "id_setor",
            "nome_setor",
            "Os dois",
          ]),
          list(
            "CEP define cidade. aluno tem CEP e cidade. Em teoria, o que fazer?",
            [
              "Separar CEP e cidade em outra tabela",
              "Apagar o CEP de todos os alunos",
              "Repetir a cidade em cada tabela",
            ],
          ),
          list("Total = quantidade x preço guardado na tabela. O que há?", [
            "Um valor que depende de outros",
            "Uma chave composta de números",
            "Um campo com lista de valores",
          ]),
          list("O que resume as três formas?", [
            "Depender da chave, inteira e só dela",
            "Ter três tabelas em cada banco",
            "Ter nomes em ordem alfabética",
          ]),
          cards("Para estar na 3FN, precisa estar na 2FN?", [
            "Sim",
            "Não",
            "Só no MariaDB",
          ]),
          list("O nome do setor mudou. Com a 3FN, quantas linhas mudar?", [
            "1",
            "Uma por funcionário",
            "Todas do banco",
          ]),
        ],
      },
      {
        title: "Praticar a normalização",
        summary: [
          "Passos: listas? parte da chave? coluna dependendo de outra?",
          "Dê nome às novas tabelas e ligue pelas chaves.",
          "Na prática, às vezes se aceita repetição por desempenho, com cuidado.",
        ],
        questions: [
          list(
            "Qual problema há aqui?\nid | cliente | produtos\n1 | Ana | caneta, lápis",
            ["Lista no campo (1FN)", "Parte da chave (2FN)", "Nenhum"],
          ),
          list(
            "Qual problema há aqui?\nchave: (id_filme, id_ator)\ncolunas: papel, titulo_filme",
            ["Parte da chave (2FN)", "Lista no campo (1FN)", "Nenhum"],
          ),
          list(
            "Qual problema há aqui?\nlivro\nid | titulo | id_editora | nome_editora",
            [
              "Coluna depende de outra (3FN)",
              "Lista de valores no campo (1FN)",
              "Nenhum problema, está certo",
            ],
          ),
          list("Qual problema há aqui?\nturma\nid | nome | ano", [
            "Nenhum",
            "Lista no campo (1FN)",
            "Parte da chave (2FN)",
          ]),
          cards(
            "Quantas tabelas ideais?\naluno, curso e matrícula do aluno no curso",
            ["3", "1", "2"],
          ),
          cards("Em venda, qual tabela guarda a quantidade de cada produto?", [
            "item_venda",
            "produto",
            "cliente",
          ]),
          list(
            "O preço do produto muda. Por que guardar o preço também na venda?",
            [
              "Registrar o valor daquele dia",
              "Para ter o dado em dois lugares",
              "Para quebrar a 1FN de propósito",
            ],
          ),
          cards("Depois de normalizar, a consulta usa o quê para juntar?", [
            "JOIN",
            "DROP",
            "DELETE",
          ]),
          list(
            "Um relatório lento repete um dado de propósito. O que é preciso?",
            [
              "Controlar para não se contradizer",
              "Esquecer que o original existe",
              "Apagar as chaves das duas tabelas",
            ],
          ),
          list("Qual tabela está melhor?", [
            "cidade(id, nome, id_estado)",
            "cidade(id, nome, estado1, estado2)",
            "cidade(nome, bairros)",
          ]),
        ],
      },
    ],
  },
  {
    title: "Unidade 6 · Modelo lógico",
    description: "Aulas 16 a 20",
    goal: "Transformar o desenho em tabelas, com chaves e tipos de dados.",
    lessons: [
      {
        title: "Do conceitual ao lógico",
        summary: [
          "Entidade vira tabela. Atributo vira coluna. Instância vira linha.",
          "Coluna também se chama campo. Linha, registro ou tupla.",
          "Nomes sem acento, sem espaço, e um padrão só.",
        ],
        questions: [
          cards("Uma entidade vira o quê?", ["Tabela", "Coluna", "Linha"]),
          cards("Um atributo vira o quê?", ["Coluna", "Tabela", "Banco"]),
          cards("Cada aluno cadastrado vira o quê?", [
            "Linha",
            "Coluna",
            "Tabela",
          ]),
          cards("Qual é outro nome para linha?", [
            "Registro",
            "Campo",
            "Chave",
          ]),
          cards("Qual é outro nome para coluna?", [
            "Campo",
            "Registro",
            "Tupla",
          ]),
          list("Qual nome de tabela é melhor?", [
            "item_pedido",
            "Item do Pedido!",
            "itens do pedido 2",
          ]),
          cards(
            "Quantas colunas há?\nid | nome | nota\n1 | Ana | 8\n2 | Leo | 7",
            ["3", "2", "6"],
          ),
          cards(
            "Quantos registros há?\nid | nome | nota\n1 | Ana | 8\n2 | Leo | 7",
            ["2", "3", "6"],
          ),
          list("Por que evitar acento e espaço nos nomes?", [
            "Evita erros nos comandos",
            "O banco fica colorido",
            "É mais curto sempre",
          ]),
          list("O que o modelo lógico acrescenta ao conceitual?", [
            "Tabelas, chaves e tipos",
            "Fotos e cores",
            "Dados dos clientes",
          ]),
        ],
      },
      {
        title: "Chave primária",
        summary: [
          "Primary key (PK): identifica cada linha. Não repete e não fica vazia.",
          "Cada tabela tem uma só PK, que pode ter mais de uma coluna.",
          "AUTO_INCREMENT gera 1, 2, 3...",
        ],
        questions: [
          list("Para que serve a chave primária?", [
            "Identificar cada linha",
            "Ligar o computador",
            "Ordenar as cores",
          ]),
          cards("O que PK significa?", [
            "Primary key",
            "Private key",
            "Public kind",
          ]),
          cards("A PK pode repetir?", ["Não", "Sim", "Só duas vezes"]),
          list("A PK pode ser NULL?", ["Não", "Sim", "Só na primeira linha"]),
          cards("Quantas PKs uma tabela tem?", ["1", "2", "Quantas quiser"]),
          list("O que faz o AUTO_INCREMENT?", [
            "Gera o próximo número",
            "Aumenta a tabela",
            "Soma as colunas",
          ]),
          cards("Qual coluna é a melhor PK?\nproduto\ncodigo | nome | preco", [
            "codigo",
            "nome",
            "preco",
          ]),
          cards(
            "Qual linha não será aceita?\nid é PK\nA: (1, 'Ana')\nB: (2, 'Leo')\nC: (1, 'Bia')",
            ["C", "B", "A"],
          ),
          list("Uma PK pode ter duas colunas?", [
            "Sim, é a composta",
            "Não, é proibido",
            "Só com texto",
          ]),
          list("CPF como PK: qual é um cuidado?", [
            "É dado pessoal e aparece em outras tabelas",
            "Tem números demais para ser uma chave",
            "Muda toda vez que a pessoa se muda",
          ]),
        ],
      },
      {
        title: "Chave estrangeira",
        summary: [
          "Foreign key (FK): coluna que aponta para a PK de outra tabela.",
          "Garante a integridade referencial: não aceita turma que não existe.",
          "O tipo da FK deve ser igual ao da PK.",
        ],
        questions: [
          list("Para que serve a chave estrangeira?", [
            "Ligar duas tabelas",
            "Traduzir a tabela",
            "Proteger com senha",
          ]),
          cards("O que FK significa?", [
            "Foreign key",
            "First key",
            "Free key",
          ]),
          list("A FK aponta para quê?", [
            "A PK de outra tabela",
            "O nome do banco",
            "A última linha",
          ]),
          cards("Qual é a FK?\naluno: id, nome, id_turma\nturma: id, nome", [
            "id_turma",
            "id",
            "nome",
          ]),
          cards("As turmas vão de 1 a 3. O que ocorre ao pôr id_turma = 9?", [
            "O banco recusa",
            "Cria a turma 9",
            "Aceita sem aviso",
          ]),
          list("A FK pode repetir?", [
            "Sim, vários alunos na mesma turma",
            "Não, ela funciona como a PK",
            "Só quando é formada por números",
          ]),
          list("A FK pode ser NULL?", [
            "Sim, se for opcional",
            "Não, em nenhum caso",
            "Sim, e é sempre NULL",
          ]),
          list("Apagar uma turma que tem alunos. O que ocorre por padrão?", [
            "O banco impede",
            "Apaga os alunos",
            "Os alunos mudam de turma",
          ]),
          cards("A PK é INT. Qual tipo usar na FK?", [
            "INT",
            "VARCHAR",
            "DATE",
          ]),
          list("O que é integridade referencial?", [
            "A FK só aponta para algo que existe",
            "Tabelas com o mesmo nome",
            "Ter uma cópia de segurança",
          ]),
        ],
      },
      {
        title: "Transformar relacionamentos",
        summary: [
          "1:N: a FK fica no lado N. N:N: cria-se uma tabela no meio, com as duas FKs.",
          "1:1: FK em um dos lados, com valor único.",
          "Atributo multivalorado: outra tabela.",
        ],
        questions: [
          cards("Em 1:N, onde fica a FK?", [
            "No lado N",
            "No lado 1",
            "Nos dois lados",
          ]),
          cards("Turma tem vários alunos. Onde vai a FK?", [
            "Em aluno",
            "Em turma",
            "Em outra tabela",
          ]),
          list("Em N:N, o que criar?", [
            "Uma tabela intermediária",
            "Duas FKs na mesma linha",
            "Um banco novo",
          ]),
          cards("Aluno e Disciplina, N:N. Qual tabela criar?", [
            "matricula",
            "aluno2",
            "disciplina_final",
          ]),
          list("O que a tabela matricula contém?", [
            "id_aluno e id_disciplina",
            "Só o nome do aluno",
            "Só a disciplina",
          ]),
          cards("Cliente e Pedido, 1:N. Onde vai id_cliente?", [
            "Em pedido",
            "Em cliente",
            "Em produto",
          ]),
          cards(
            "A data da matrícula fica em qual tabela?\naluno ── matricula ── disciplina",
            ["matricula", "aluno", "disciplina"],
          ),
          cards(
            "Pedido e Produto, N:N, com quantidade. Onde fica a quantidade?",
            ["item_pedido", "pedido", "produto"],
          ),
          cards("Livro e Autor, N:N. Quantas tabelas no total?", [
            "3",
            "2",
            "1",
          ]),
          list("Pessoa e Passaporte, 1:1. Como ligar?", [
            "FK única em um dos lados",
            "Tabela no meio com 3 FKs",
            "Sem nenhuma ligação",
          ]),
        ],
      },
      {
        title: "Tipos de dados: números",
        summary: [
          "INT: inteiro. DECIMAL(10,2): valor exato, bom para dinheiro. FLOAT: aproximado.",
          "BOOLEAN guarda 0 ou 1.",
          "DECIMAL(5,2): 5 dígitos no total, 2 depois do ponto. Máximo 999.99.",
        ],
        questions: [
          cards("Qual tipo usar para quantidade em estoque?", [
            "INT",
            "VARCHAR",
            "DATE",
          ]),
          cards("Qual tipo usar para preço?", ["DECIMAL", "FLOAT", "CHAR"]),
          cards("Por que evitar FLOAT para dinheiro?", [
            "É aproximado",
            "É caro",
            "Não aceita zero",
          ]),
          cards("Qual é o maior valor em DECIMAL(4,2)?", [
            "99.99",
            "9999.99",
            "4.2",
          ]),
          list("Em DECIMAL(10,2), o que é o 2?", [
            "Casas depois do ponto",
            "Total de dígitos",
            "Número de linhas",
          ]),
          cards('Qual tipo usar para "está ativo?"', [
            "BOOLEAN",
            "TEXT",
            "DECIMAL",
          ]),
          cards("Como o MariaDB guarda TRUE?", ["1", '"sim"', "T"]),
          cards("Nota de 0 a 10 com uma casa. Qual tipo?", [
            "DECIMAL(3,1)",
            "DECIMAL(1,3)",
            "INT",
          ]),
          list("Telefone deve ser INT?", [
            "Não, tem zeros e sinais",
            "Sim, só tem números",
            "Sim, é menor",
          ]),
          cards("Qual número cabe em INT?", ["2027", "10.5", "'dez'"]),
        ],
      },
      {
        title: "Tipos de dados: textos e datas",
        summary: [
          "VARCHAR(n): texto de até n. CHAR(n): tamanho fixo, como UF. TEXT: texto longo.",
          "DATE: 'AAAA-MM-DD'. TIME: hora. DATETIME: data e hora.",
          "Texto e data vão entre aspas simples.",
        ],
        questions: [
          cards("Qual tipo usar para o nome?", ["VARCHAR(100)", "INT", "DATE"]),
          cards("Qual tipo usar para UF, como CE?", ["CHAR(2)", "TEXT", "INT"]),
          cards("Qual tipo usar para uma redação?", [
            "TEXT",
            "CHAR(5)",
            "DECIMAL",
          ]),
          cards("Qual tipo usar para nascimento?", [
            "DATE",
            "INT",
            "VARCHAR(4)",
          ]),
          cards("Qual tipo guarda data e hora?", ["DATETIME", "DATE", "TIME"]),
          cards("Como escrever 25 de março de 2027?", [
            "'2027-03-25'",
            "'25/03/2027'",
            "2027.03.25",
          ]),
          cards("Qual tipo usar para o CEP?", ["CHAR(8)", "INT", "DECIMAL"]),
          list("O nome tem 120 letras e o campo é VARCHAR(50). O que ocorre?", [
            "O nome não cabe",
            "O campo aumenta sozinho",
            "Vira número",
          ]),
          list("Por que não guardar data em VARCHAR?", [
            "Atrapalha ordenar e calcular",
            "Ocupa a tela inteira",
            "Não aceita números nem barras",
          ]),
          cards("Qual valor precisa de aspas?", ["Fortaleza", "42", "10.5"]),
        ],
      },
    ],
  },
  {
    title: "Unidade 7 · MariaDB e a linguagem SQL",
    description: "Aulas 21 e 22",
    goal: "Preparar as ferramentas e conhecer os grupos de comandos.",
    lessons: [
      {
        title: "MariaDB e Workbench",
        summary: [
          "MariaDB é o servidor: guarda e responde. MySQL Workbench é o cliente: a tela onde você escreve.",
          "Dados da conexão: host, porta (3306), usuário e senha.",
          "localhost é o próprio computador. O Workbench foi feito para MySQL e pode avisar sobre a versão do MariaDB.",
        ],
        questions: [
          cards("Quem guarda os dados e responde às consultas?", [
            "MariaDB",
            "Workbench",
            "Navegador",
          ]),
          list("Para que serve o Workbench?", [
            "Escrever e executar comandos",
            "Guardar os dados no disco",
            "Criar páginas da web",
          ]),
          cards("Qual é a porta padrão do MariaDB?", ["3306", "80", "22"]),
          list("O que é localhost?", [
            "O próprio computador",
            "O servidor do Google",
            "O nome da tabela",
          ]),
          list("Quais dados a conexão pede?", [
            "Host, porta, usuário e senha",
            "Nome, CPF, rua e bairro",
            "Tabela, linha, coluna e tipo",
          ]),
          list('"Can\'t connect to server." O que verificar primeiro?', [
            "Se o MariaDB está ligado",
            "Se a tabela tem dados",
            "Se o monitor está limpo",
          ]),
          cards('"Access denied for user." O que verificar?', [
            "Usuário e senha",
            "Nome da tabela",
            "Tipo da coluna",
          ]),
          cards("Qual é o usuário administrador criado na instalação?", [
            "root",
            "admin1",
            "chefe",
          ]),
          list("Qual cuidado ter com o root?", [
            "Senha forte e uso restrito",
            "Deixar sem senha",
            "Dar a todos da turma",
          ]),
          list(
            "O Workbench avisa que a versão do MariaDB não é igual à do MySQL. O que fazer?",
            [
              "Continuar, as funções básicas funcionam",
              "Apagar o banco e instalar outro sistema",
              "Desistir, nenhum comando vai funcionar",
            ],
          ),
        ],
      },
      {
        title: "O que é SQL",
        summary: [
          "SQL: Linguagem de Consulta Estruturada. Serve para criar, mudar e consultar.",
          "Você diz o que quer, não como buscar.",
          "Cada comando termina com ponto e vírgula. Comentário: -- texto.",
        ],
        questions: [
          list("O que significa SQL?", [
            "Linguagem de Consulta Estruturada",
            "Sistema de Qualidade Local",
            "Servidor Quase Livre",
          ]),
          cards("Como termina um comando SQL?", ["Com ;", "Com :", "Com ."]),
          list("SQL serve para quê?", [
            "Criar, mudar e consultar dados",
            "Desenhar telas e botões",
            "Conectar cabos de rede",
          ]),
          list("SELECT e select são diferentes?", [
            "Não, tanto faz",
            "Sim, um dá erro",
            "Sim, um é mais rápido",
          ]),
          list("Por que escrever comandos em maiúsculas?", [
            "Facilita a leitura",
            "É obrigatório",
            "Deixa mais rápido",
          ]),
          cards("Como comentar uma linha?", [
            "-- texto",
            "// texto",
            "<!-- texto -->",
          ]),
          cards("Textos em SQL vão entre o quê?", [
            "Aspas simples",
            "Parênteses",
            "Colchetes",
          ]),
          list("O que este comando pede?\nSELECT nome FROM aluno;", [
            "Os nomes da tabela aluno",
            "A tabela nome inteira",
            "Apagar os nomes",
          ]),
          list("Faltou o ; e você apertou Enter no terminal. O que ocorre?", [
            "Ele espera o resto do comando",
            "O banco é apagado",
            "O comando roda duas vezes",
          ]),
          list("O que está errado?\nSELECT nome FORM aluno;", [
            "É FROM, não FORM",
            "Falta uma vírgula",
            "nome deve ter aspas",
          ]),
        ],
      },
      {
        title: "DDL e DML",
        summary: [
          "DDL define a estrutura: CREATE, ALTER, DROP.",
          "DML mexe nos dados: INSERT, UPDATE, DELETE. SELECT consulta.",
          "COMMIT e ROLLBACK controlam transações (TCL). GRANT dá permissão (DCL).",
        ],
        questions: [
          list("O que a DDL faz?", [
            "Define a estrutura",
            "Consulta os dados",
            "Dá permissões",
          ]),
          cards("O que a DML faz?", [
            "Mexe nos dados",
            "Cria os bancos",
            "Desenha tabelas",
          ]),
          cards("CREATE TABLE é de qual grupo?", ["DDL", "DML", "TCL"]),
          cards("INSERT é de qual grupo?", ["DML", "DDL", "DCL"]),
          cards("ALTER TABLE é de qual grupo?", ["DDL", "DML", "TCL"]),
          cards("DELETE é de qual grupo?", ["DML", "DDL", "DCL"]),
          cards("COMMIT é de qual grupo?", ["TCL", "DDL", "DCL"]),
          cards("GRANT é de qual grupo?", ["DCL", "DML", "DDL"]),
          cards("Criar uma coluna nova é qual grupo?", ["DDL", "DML", "TCL"]),
          cards("Mudar o preço de um produto é qual grupo?", [
            "DML",
            "DDL",
            "DCL",
          ]),
        ],
      },
      {
        title: "Ler um script SQL",
        summary: [
          "Script é um arquivo .sql com vários comandos, executados de cima para baixo.",
          "A ordem importa: primeiro o banco, depois as tabelas, depois os dados.",
          "Leia a mensagem de erro: ela mostra perto de onde está o problema.",
        ],
        questions: [
          list("O que é um script SQL?", [
            "Arquivo com comandos em sequência",
            "Tabela com muitas linhas e colunas",
            "Imagem do modelo conceitual",
          ]),
          cards("Qual é a extensão comum?", [".sql", ".html", ".docx"]),
          list("Qual é a ordem certa?", [
            "Banco, tabelas, dados",
            "Dados, tabelas, banco",
            "Tabelas, dados, banco",
          ]),
          cards("O que escolhe o banco a ser usado?", [
            "USE escola;",
            "OPEN escola;",
            "GO escola;",
          ]),
          list("\"Table 'aluno' doesn't exist\". O que houve?", [
            "A tabela não foi criada nesse banco",
            "A tabela existe, mas está sem linhas",
            "O aluno procurado não está matriculado",
          ]),
          list('"You have an error in your SQL syntax". O que é?', [
            "Erro de escrita no comando",
            "Falta de internet no servidor",
            "Disco cheio no computador",
          ]),
          cards('"No database selected". O que falta?', [
            "O comando USE",
            "O comando DROP",
            "Uma senha",
          ]),
          cards("O que mostra as tabelas do banco?", [
            "SHOW TABLES;",
            "LIST TABLES;",
            "VIEW ALL;",
          ]),
          cards("O que mostra as colunas de aluno?", [
            "DESCRIBE aluno;",
            "SHOW aluno;",
            "READ aluno;",
          ]),
          list("Por que guardar o script?", [
            "Para recriar o banco quando precisar",
            "Para ocupar espaço no disco",
            "Para esconder os comandos",
          ]),
        ],
      },
    ],
  },
  {
    title: "Unidade 8 · Criar e apagar bancos e tabelas",
    description: "Aulas 23 a 25",
    goal: "Usar CREATE e DROP e definir as regras de cada coluna.",
    lessons: [
      {
        title: "CREATE DATABASE e DROP DATABASE",
        summary: [
          "CREATE DATABASE escola; cria. USE escola; escolhe. DROP DATABASE escola; apaga tudo, sem volta.",
          "IF NOT EXISTS evita erro se já existe. SHOW DATABASES lista.",
          "CHARACTER SET utf8mb4 garante acentos e emojis.",
        ],
        questions: [
          list("Qual comando cria um banco?", [
            "CREATE DATABASE loja;",
            "NEW DATABASE loja;",
            "MAKE BANCO loja;",
          ]),
          list("Qual comando apaga um banco?", [
            "DROP DATABASE loja;",
            "DELETE DATABASE loja;",
            "CLEAR DATABASE loja;",
          ]),
          list("O DROP DATABASE apaga o quê?", [
            "O banco, as tabelas e os dados",
            "Só as tabelas que estão vazias",
            "Só os dados, e mantém as tabelas",
          ]),
          list("Dá para desfazer um DROP DATABASE?", [
            "Não, só com backup",
            "Sim, com Ctrl + Z",
            "Sim, com ROLLBACK",
          ]),
          list("O que faz IF NOT EXISTS?", [
            "Só cria se ainda não existir",
            "Apaga se já existir outro igual",
            "Cria uma segunda cópia do banco",
          ]),
          list("Qual comando lista os bancos?", [
            "SHOW DATABASES;",
            "LIST BANCOS;",
            "SELECT DATABASES;",
          ]),
          cards("Criou o banco. O que fazer antes de criar tabelas?", [
            "USE loja;",
            "DROP loja;",
            "COMMIT loja;",
          ]),
          list("Para que serve utf8mb4?", [
            "Aceitar acentos e emojis",
            "Aumentar a velocidade",
            "Pôr senha",
          ]),
          cards("Qual nome de banco é melhor?", [
            "loja_virtual",
            "loja virtual",
            "loja-virtual!",
          ]),
          list("Antes de um DROP em banco real, o que fazer?", [
            "Backup e conferir o nome",
            "Rodar rápido para não travar",
            "Avisar a equipe só depois",
          ]),
        ],
      },
      {
        title: "CREATE TABLE",
        summary: [
          "CREATE TABLE nome (coluna tipo regra, ...);",
          "Colunas separadas por vírgula. A última não tem vírgula.",
          "A PK pode ser escrita na linha da coluna.",
        ],
        questions: [
          list("O que vai dentro dos parênteses?", [
            "As colunas e seus tipos",
            "Os dados dos alunos",
            "O nome do banco",
          ]),
          cards("O que separa as colunas?", [
            "Vírgula",
            "Ponto e vírgula",
            "Hífen",
          ]),
          cards(
            "Quantas colunas serão criadas?\nCREATE TABLE curso (\n  id INT PRIMARY KEY,\n  nome VARCHAR(50),\n  horas INT\n);",
            ["3", "1", "2"],
          ),
          cards(
            "Qual é a chave primária?\nCREATE TABLE curso (\n  id INT PRIMARY KEY,\n  nome VARCHAR(50)\n);",
            ["id", "nome", "curso"],
          ),
          cards(
            "Complete o comando.\nCREATE ______ aluno (\n  id INT PRIMARY KEY,\n  nome VARCHAR(80)\n);",
            ["TABLE", "DATABASE", "COLUMN"],
          ),
          list(
            "O que está errado?\nCREATE TABLE sala (\n  id INT PRIMARY KEY,\n  andar INT,\n);",
            [
              "A vírgula depois da última coluna",
              "A falta de aspas no nome da sala",
              "O tipo INT na coluna andar",
            ],
          ),
          list(
            "O que está errado?\nCREATE TABLE sala (\n  id INT PRIMARY KEY\n  andar INT\n);",
            [
              "Falta a vírgula entre as colunas",
              "Falta o nome da tabela no começo",
              "O tipo INT não existe em SQL",
            ],
          ),
          list("Qual linha cria o preço?", [
            "preco DECIMAL(10,2)",
            "DECIMAL preco 10,2",
            "preco = DECIMAL",
          ]),
          list("Qual linha cria a data de nascimento?", [
            "nascimento DATE",
            "DATE = nascimento",
            "nascimento 'DATE'",
          ]),
          cards("A tabela recém-criada tem quantas linhas?", ["0", "1", "10"]),
        ],
      },
      {
        title: "Regras das colunas",
        summary: [
          "NOT NULL: obrigatório. UNIQUE: não repete. DEFAULT: valor padrão. CHECK: condição.",
          "PRIMARY KEY já inclui NOT NULL e UNIQUE.",
          "Regras no banco protegem mesmo se o sistema falhar.",
        ],
        questions: [
          list("O que NOT NULL faz?", [
            "Obriga a preencher",
            "Impede repetir",
            "Preenche com zero",
          ]),
          list("O que UNIQUE faz?", [
            "Impede valores repetidos",
            "Aceita só um registro",
            "Obriga a preencher",
          ]),
          list("O que DEFAULT faz?", [
            "Usa um valor padrão",
            "Apaga o valor atual",
            "Impede o campo vazio",
          ]),
          list("O que CHECK faz?", [
            "Testa uma condição",
            "Marca a caixa",
            "Confere a senha",
          ]),
          cards("E-mail não pode repetir. Qual regra?", [
            "UNIQUE",
            "DEFAULT",
            "CHECK",
          ]),
          cards("Nota deve ir de 0 a 10. Qual regra?", [
            "CHECK",
            "UNIQUE",
            "DEFAULT",
          ]),
          cards("Todo aluno começa com ativo = 1. Qual regra?", [
            "DEFAULT 1",
            "UNIQUE 1",
            "NOT NULL 1",
          ]),
          cards(
            "Qual linha será recusada?\nnota DECIMAL(3,1)\n  CHECK (nota BETWEEN 0 AND 10)",
            ["nota = 11", "nota = 10", "nota = 0"],
          ),
          list("PRIMARY KEY precisa de NOT NULL escrito?", [
            "Não, já está incluído",
            "Sim, sempre",
            "Sim, só em texto",
          ]),
          list("Qual linha está certa?", [
            "email VARCHAR(100) NOT NULL UNIQUE",
            "email NOT NULL VARCHAR UNIQUE(100)",
            "email UNIQUE = VARCHAR(100)",
          ]),
        ],
      },
      {
        title: "Criar tabelas ligadas",
        summary: [
          "FOREIGN KEY (id_turma) REFERENCES turma(id)",
          "Crie primeiro a tabela que é apontada.",
          "ON DELETE CASCADE apaga os filhos junto. Use com cuidado.",
        ],
        questions: [
          list("O que REFERENCES indica?", [
            "A tabela e a coluna de destino",
            "O nome de quem criou a tabela",
            "O local da cópia de segurança",
          ]),
          cards("aluno aponta para turma. Qual criar primeiro?", [
            "turma",
            "aluno",
            "Tanto faz",
          ]),
          cards(
            "Complete o comando.\nCREATE TABLE aluno (\n  id INT PRIMARY KEY,\n  id_turma INT,\n  ______ (id_turma)\n    REFERENCES turma(id)\n);",
            ["FOREIGN KEY", "PRIMARY KEY", "UNIQUE KEY"],
          ),
          cards(
            "Qual coluna é a FK?\nCREATE TABLE pedido (\n  id INT PRIMARY KEY,\n  id_cliente INT,\n  FOREIGN KEY (id_cliente)\n    REFERENCES cliente(id)\n);",
            ["id_cliente", "id", "cliente"],
          ),
          list("O que ON DELETE CASCADE faz?", [
            "Apaga os filhos junto com o pai",
            "Impede qualquer exclusão",
            "Apaga o banco todo",
          ]),
          list("Qual é o risco do CASCADE?", [
            "Apagar mais do que se queria",
            "Deixar a consulta lenta",
            "Duplicar as linhas",
          ]),
          list("ON DELETE SET NULL faz o quê?", [
            "Deixa a FK vazia no filho",
            "Apaga o filho junto com o pai",
            "Zera os dados da tabela pai",
          ]),
          list("A FK deu erro ao criar. O que conferir?", [
            "Se os tipos são iguais",
            "Se há dados suficientes",
            "Se o nome é curto",
          ]),
          cards(
            "Na tabela matricula, quantas FKs?\nmatricula liga aluno e disciplina",
            ["2", "1", "0"],
          ),
          list("Qual PK usar em matricula(id_aluno, id_disciplina)?", [
            "As duas colunas juntas",
            "Só a coluna id_aluno",
            "Só a coluna id_disciplina",
          ]),
        ],
      },
      {
        title: "DROP TABLE",
        summary: [
          "DROP TABLE nome; apaga a estrutura e os dados.",
          "Não apaga uma tabela que outra usa como FK: apague a filha antes.",
          "IF EXISTS evita erro se ela não existe.",
        ],
        questions: [
          list("O que o DROP TABLE apaga?", [
            "A tabela e os dados",
            "Só os dados dela",
            "Só a última coluna",
          ]),
          list("Qual comando apaga a tabela teste?", [
            "DROP TABLE teste;",
            "DELETE TABLE teste;",
            "REMOVE teste;",
          ]),
          cards("aluno aponta para turma. Qual apagar primeiro?", [
            "aluno",
            "turma",
            "Tanto faz",
          ]),
          list("O que acontece ao apagar turma antes?", [
            "O banco recusa",
            "Os alunos somem",
            "Os alunos ficam sem nome",
          ]),
          list("O que faz DROP TABLE IF EXISTS teste;?", [
            "Apaga se existir, sem dar erro",
            "Pergunta antes de apagar",
            "Cria se não existir",
          ]),
          list("Quer só tirar os dados e manter a tabela. O que usar?", [
            "DELETE ou TRUNCATE",
            "DROP TABLE com nome",
            "ALTER ou CREATE",
          ]),
          list("Depois do DROP, SELECT * FROM teste; faz o quê?", [
            "Dá erro, a tabela não existe",
            "Mostra zero linhas",
            "Mostra os dados antigos",
          ]),
          list("Dá para desfazer o DROP com ROLLBACK?", [
            "Não, no MariaDB",
            "Sim, sempre",
            "Sim, no mesmo dia",
          ]),
          list("Qual é o maior cuidado com DROP?", [
            "Estar no banco certo",
            "Usar letra maiúscula",
            "Rodar à noite",
          ]),
          cards("DROP é de qual grupo?", ["DDL", "DML", "TCL"]),
        ],
      },
    ],
  },
  {
    title: "Unidade 9 · ALTER TABLE",
    description: "Aulas 26 e 27",
    goal: "Mudar a estrutura de tabelas que já existem.",
    lessons: [
      {
        title: "Adicionar, mudar e excluir colunas",
        summary: [
          "ADD coluna tipo; MODIFY coluna novo_tipo; DROP COLUMN coluna;",
          "CHANGE antigo novo tipo; muda também o nome.",
          "Coluna nova em tabela com dados começa com NULL ou com o DEFAULT.",
        ],
        questions: [
          cards("Qual comando muda a estrutura da tabela?", [
            "ALTER TABLE",
            "UPDATE TABLE",
            "CHANGE DATA",
          ]),
          list("Como adicionar a coluna email?", [
            "ALTER TABLE aluno ADD email VARCHAR(100);",
            "ALTER aluno NEW email VARCHAR(100);",
            "INSERT COLUMN email INTO aluno;",
          ]),
          list("Como aumentar o tamanho de nome?", [
            "ALTER TABLE aluno MODIFY nome VARCHAR(150);",
            "ALTER TABLE aluno RESIZE nome 150;",
            "UPDATE aluno SET nome = 150;",
          ]),
          list("Como excluir a coluna fax?", [
            "ALTER TABLE cliente DROP COLUMN fax;",
            "DELETE COLUMN fax FROM cliente;",
            "ALTER TABLE cliente ERASE fax;",
          ]),
          list("Como trocar o nome de tel para telefone?", [
            "CHANGE tel telefone VARCHAR(20)",
            "MODIFY tel TO telefone VARCHAR(20)",
            "RENAME tel = telefone VARCHAR(20)",
          ]),
          cards(
            "A tabela tem 100 linhas e ganhou a coluna email. O que há nela?",
            ["NULL em todas", "Zero em todas", "Erro em todas"],
          ),
          list("O que acontece com os dados da coluna excluída?", [
            "São perdidos",
            "Vão para outra coluna",
            "Ficam escondidos",
          ]),
          list("Trocar VARCHAR(100) por VARCHAR(5) é arriscado por quê?", [
            "Dados maiores não cabem",
            "O nome fica em maiúsculas",
            "A tabela é apagada",
          ]),
          list("O que está errado?\nALTER TABLE aluno\nADD COLUMN;", [
            "Falta o nome e o tipo da coluna",
            "Falta o nome do banco de dados",
            "ADD COLUMN não existe em SQL",
          ]),
          cards(
            "Quantas colunas ficam?\ncurso tem: id, nome\nALTER TABLE curso ADD horas INT;\nALTER TABLE curso ADD turno CHAR(1);",
            ["4", "2", "3"],
          ),
        ],
      },
      {
        title: "Adicionar chaves",
        summary: [
          "ADD PRIMARY KEY (id);",
          "ADD FOREIGN KEY (id_turma) REFERENCES turma(id);",
          "Os dados que já existem precisam respeitar a regra.",
        ],
        questions: [
          list("Como adicionar a PK?", [
            "ALTER TABLE aluno ADD PRIMARY KEY (id);",
            "ALTER TABLE aluno SET KEY = id;",
            "ADD KEY aluno PRIMARY id;",
          ]),
          cards(
            "Complete o comando.\nALTER TABLE aluno\nADD FOREIGN KEY (id_turma)\n______ turma(id);",
            ["REFERENCES", "INTO", "FROM"],
          ),
          list("A tabela tem dois ids iguais. Dá para criar a PK?", [
            "Não, há repetição",
            "Sim, ele escolhe um",
            "Sim, com aviso",
          ]),
          list(
            "Há aluno com id_turma = 8 e a turma 8 não existe. Dá para criar a FK?",
            [
              "Não, o dado quebra a regra",
              "Sim, ele cria a turma 8",
              "Sim, ele ignora",
            ],
          ),
          cards("Qual vem antes: a coluna ou a FK sobre ela?", [
            "A coluna",
            "A FK",
            "As duas juntas",
          ]),
          list("Como tirar a PK?", [
            "ALTER TABLE aluno DROP PRIMARY KEY;",
            "DELETE PRIMARY KEY FROM TABLE aluno;",
            "ALTER TABLE aluno REMOVE KEY id;",
          ]),
          list("Por que dar nome à regra com CONSTRAINT?", [
            "Facilita tirar ou achar depois",
            "É obrigatório no MariaDB",
            "Deixa a tabela mais rápida",
          ]),
          list("Qual comando cria uma regra de não repetir?", [
            "ALTER TABLE aluno ADD UNIQUE (email);",
            "ALTER TABLE aluno ADD NOREPEAT (email);",
            "UPDATE aluno SET email = UNIQUE;",
          ]),
          list("Antes de alterar uma tabela em uso, o que fazer?", [
            "Backup e teste em uma cópia",
            "Desligar o monitor",
            "Apagar as linhas antigas",
          ]),
          list(
            "O que este comando faz?\nALTER TABLE pedido\nADD FOREIGN KEY (id_cliente)\nREFERENCES cliente(id);",
            [
              "Liga pedido a cliente",
              "Copia cliente em pedido",
              "Apaga o cliente",
            ],
          ),
        ],
      },
      {
        title: "Quando alterar e quando planejar",
        summary: [
          "Mudança é normal, mas em tabela grande pode demorar e travar.",
          "Guarde os ALTER em scripts, na ordem.",
          "Bom modelo no começo evita muitos ALTER depois.",
        ],
        questions: [
          list('O cliente pediu o campo "apelido". O que usar?', [
            "ALTER TABLE com ADD",
            "CREATE TABLE de novo",
            "DROP DATABASE",
          ]),
          cards("Recriar a tabela com DROP e CREATE traz qual problema?", [
            "Perde os dados",
            "Fica sem nome",
            "Muda o SGBD",
          ]),
          list("Quer guardar vários telefones por aluno. O que é melhor?", [
            "Criar a tabela telefone",
            "ADD telefone2 e telefone3",
            "MODIFY telefone TEXT",
          ]),
          list("Muitos ALTER seguidos no projeto indicam o quê?", [
            "Modelo pouco planejado",
            "Banco bem feito",
            "Falta de internet",
          ]),
          list("Onde guardar os comandos de mudança?", [
            "Em scripts com data e ordem",
            "Só na memória de quem fez",
            "Em um papel solto na mesa",
          ]),
          list("O ALTER em tabela de milhões de linhas pode causar o quê?", [
            "Demora e travamento",
            "Mais espaço livre",
            "Nada, é instantâneo",
          ]),
          list("Qual horário é melhor para mudanças grandes?", [
            "De pouco uso",
            "De maior movimento",
            "Tanto faz",
          ]),
          list("O preço foi criado como VARCHAR. O que fazer?", [
            "MODIFY para DECIMAL, após conferir",
            "Deixar assim, porque dá no mesmo",
            "Apagar os produtos e recomeçar",
          ]),
          list("O que testar depois de um ALTER?", [
            "Se o sistema ainda funciona",
            "Se o nome da tabela é bonito",
            "Se a tabela ficou maior",
          ]),
          cards("Qual comando confere o resultado?", [
            "DESCRIBE aluno;",
            "COMMIT aluno;",
            "DROP aluno;",
          ]),
        ],
      },
    ],
  },
  {
    title: "Unidade 10 · INSERT e UPDATE",
    description: "Aulas 28 a 31",
    goal: "Colocar dados nas tabelas e atualizar com segurança.",
    lessons: [
      {
        title: "INSERT",
        summary: [
          "INSERT INTO aluno (nome, nota) VALUES ('Ana', 8);",
          "Texto e data entre aspas simples. Número sem aspas.",
          "Escreva os nomes das colunas: fica mais seguro.",
        ],
        questions: [
          cards("Qual comando insere dados?", [
            "INSERT INTO",
            "ADD INTO",
            "PUT INTO",
          ]),
          cards("O que vem depois de VALUES?", [
            "Os valores",
            "As tabelas",
            "O nome do banco",
          ]),
          cards(
            "Complete o comando.\nINSERT INTO curso (nome, horas)\n______ ('Web', 80);",
            ["VALUES", "SET", "WITH"],
          ),
          list("Qual INSERT está certo?", [
            "INSERT INTO aluno (nome) VALUES ('Leo');",
            "INSERT aluno nome = 'Leo';",
            "INSERT INTO aluno VALUES nome 'Leo';",
          ]),
          list(
            "O que está errado?\nINSERT INTO aluno (nome, nota)\nVALUES (Ana, 8);",
            ["Faltam aspas em Ana", "Faltam aspas em 8", "Falta o WHERE"],
          ),
          list(
            "O que está errado?\nINSERT INTO aluno (nome, nota)\nVALUES ('Ana');",
            [
              "Falta o valor da nota",
              "Falta o nome da tabela",
              "Sobra uma vírgula",
            ],
          ),
          list("O id é AUTO_INCREMENT. Preciso informar?", [
            "Não, ele é gerado",
            "Sim, sempre",
            "Sim, com aspas",
          ]),
          cards("Coluna sem valor e sem regra fica com o quê?", [
            "NULL",
            "Zero",
            "Espaço",
          ]),
          cards("Nome é NOT NULL e não foi informado. O que ocorre?", [
            "O banco recusa",
            "Fica vazio",
            'Usa "sem nome"',
          ]),
          cards(
            "O que aparece?\nTabela curso\nid | nome\n1 | Web\n2 | Redes\n\nINSERT INTO curso VALUES (3, 'IA');\nSELECT nome FROM curso ORDER BY id;",
            ["Web, Redes, IA", "IA", "Web, Redes"],
          ),
        ],
      },
      {
        title: "Inserir várias linhas",
        summary: [
          "VALUES ('Ana', 8), ('Leo', 7), ('Bia', 9); uma vírgula entre os grupos.",
          "A ordem dos valores segue a ordem das colunas.",
          "Insira primeiro na tabela pai, depois na filha.",
        ],
        questions: [
          list("Como inserir 3 linhas em um só comando?", [
            "Três grupos separados por vírgula",
            "Três comandos sem ponto e vírgula",
            "A palavra VALUES escrita três vezes",
          ]),
          cards(
            "Quantas linhas serão inseridas?\nINSERT INTO curso (nome) VALUES\n('Web'), ('Redes'), ('IA');",
            ["3", "1", "2"],
          ),
          cards("turma e aluno. Em qual inserir primeiro?", [
            "turma",
            "aluno",
            "Tanto faz",
          ]),
          list("O que ocorre?\nColunas: (nome, nota)\nVALUES (8, 'Ana')", [
            "Os valores ficam trocados",
            "O banco corrige a ordem",
            "Só a nota é gravada",
          ]),
          list("Uma das linhas tem id repetido. O que ocorre?", [
            "O comando dá erro",
            "A linha antiga é trocada",
            "O id é ajustado",
          ]),
          cards("Como gravar 25 de março de 2027?", [
            "'2027-03-25'",
            "25/03/2027",
            "'25-mar-27'",
          ]),
          cards("Como gravar o preço dez e cinquenta?", [
            "10.50",
            "10,50",
            "'R$ 10,50'",
          ]),
          cards('Como gravar "sem telefone informado"?', [
            "NULL",
            "'NULL'",
            "0",
          ]),
          cards(
            "O que aparece?\nTabela t\nid | nome\n1 | Ana\n\nINSERT INTO t VALUES (2,'Leo'),(3,'Bia');\nSELECT COUNT(*) FROM t;",
            ["3", "2", "1"],
          ),
          cards("Nome com apóstrofo: Sant'Ana. Como escrever?", [
            "'Sant''Ana'",
            "'Sant'Ana'",
            "Sant-Ana",
          ]),
        ],
      },
      {
        title: "UPDATE",
        summary: [
          "UPDATE aluno SET nota = 9 WHERE id = 1;",
          "Sem WHERE, muda todas as linhas.",
          "Dá para mudar várias colunas: SET nota = 9, turma = 'B'.",
        ],
        questions: [
          cards("Qual comando muda dados existentes?", [
            "UPDATE",
            "ALTER",
            "INSERT",
          ]),
          cards("Qual palavra indica o novo valor?", ["SET", "VALUES", "NEW"]),
          list("Para que serve o WHERE no UPDATE?", [
            "Escolher as linhas",
            "Escolher o banco",
            "Ordenar as linhas",
          ]),
          list("O que acontece com o UPDATE sem o WHERE?", [
            "Muda todas as linhas",
            "Muda só a primeira",
            "Dá erro sempre",
          ]),
          cards(
            "Complete o comando.\nUPDATE produto ______ preco = 5\nWHERE id = 2;",
            ["SET", "VALUES", "ADD"],
          ),
          list("Qual UPDATE está certo?", [
            "UPDATE aluno SET nota = 7 WHERE id = 3;",
            "UPDATE nota = 7 IN aluno WHERE id = 3;",
            "SET aluno nota = 7 WHERE id = 3;",
          ]),
          cards(
            "O que aparece?\nTabela aluno\nid | nome | nota\n1 | Ana | 6\n2 | Leo | 5\n\nUPDATE aluno SET nota = 7 WHERE id = 2;\nSELECT nota FROM aluno ORDER BY id;",
            ["6, 7", "7, 7", "7, 5"],
          ),
          cards(
            "O que aparece?\nTabela aluno\nid | nome | nota\n1 | Ana | 6\n2 | Leo | 5\n\nUPDATE aluno SET nota = 10;\nSELECT nota FROM aluno;",
            ["10, 10", "10, 5", "6, 10"],
          ),
          cards(
            "O que aparece?\nTabela p\nid | preco\n1 | 10\n2 | 20\n\nUPDATE p SET preco = preco + 5;\nSELECT preco FROM p ORDER BY id;",
            ["15, 25", "5, 5", "10, 20"],
          ),
          list("Como mudar duas colunas?", [
            "SET nota = 8, turma = 'A'",
            "SET nota = 8 AND turma = 'A'",
            "SET nota = 8; SET turma = 'A'",
          ]),
        ],
      },
      {
        title: "Atualizar com segurança",
        summary: [
          "Antes: faça um SELECT com o mesmo WHERE e veja as linhas.",
          "Prefira a PK no WHERE.",
          "O Workbench tem o modo seguro, que bloqueia UPDATE sem chave.",
        ],
        questions: [
          list("O que fazer antes do UPDATE?", [
            "SELECT com o mesmo WHERE",
            "DROP TABLE da tabela antiga",
            "DELETE com o mesmo WHERE",
          ]),
          list("Qual WHERE é mais seguro?", [
            "WHERE id = 15",
            "WHERE nome = 'Ana'",
            "WHERE nota > 0",
          ]),
          cards("Há 3 alunas chamadas Ana. O que faz WHERE nome = 'Ana'?", [
            "Muda as três",
            "Muda a primeira",
            "Dá erro",
          ]),
          list("O modo seguro do Workbench serve para quê?", [
            "Bloquear mudança sem chave",
            "Guardar a senha do usuário",
            "Fazer backup toda noite",
          ]),
          list("Aumentar 10% no preço. Qual conta usar?", [
            "preco = preco * 1.10",
            "preco = preco + 10",
            "preco = 10%",
          ]),
          cards(
            "O que aparece?\nTabela p\nid | preco\n1 | 100\n2 | 200\n\nUPDATE p SET preco = preco * 0.5\nWHERE id = 2;\nSELECT preco FROM p ORDER BY id;",
            ["100, 100", "50, 100", "50, 200"],
          ),
          list("Rodou sem WHERE por engano. O que ajuda?", [
            "ROLLBACK, se estava em transação",
            "Fechar a janela e abrir de novo",
            "Rodar o mesmo comando outra vez",
          ]),
          list('"0 rows affected". O que pode ser?', [
            "Nenhuma linha atende ao WHERE",
            "A tabela foi apagada por engano",
            "Todas as linhas foram mudadas",
          ]),
          list("Como limpar o telefone do aluno 4?", [
            "SET telefone = NULL WHERE id = 4",
            "DELETE telefone WHERE id = 4",
            "DROP telefone WHERE id = 4",
          ]),
          list("Quem ajuda a saber o valor antigo depois?", [
            "Backup ou histórico",
            "O monitor",
            "O nome da tabela",
          ]),
        ],
      },
    ],
  },
  {
    title: "Unidade 11 · DELETE e transações",
    description: "Aulas 32 a 35",
    goal: "Excluir linhas e controlar as mudanças com COMMIT e ROLLBACK.",
    lessons: [
      {
        title: "DELETE",
        summary: [
          "DELETE FROM aluno WHERE id = 3; apaga linhas.",
          "Sem WHERE, apaga todas.",
          "A FK pode impedir: não dá para apagar uma turma com alunos.",
        ],
        questions: [
          cards("Qual comando apaga linhas?", ["DELETE", "DROP", "ALTER"]),
          list("O que acontece com o DELETE sem o WHERE?", [
            "Apaga todas as linhas",
            "Apaga só a última",
            "Apaga a tabela",
          ]),
          list("Qual DELETE está certo?", [
            "DELETE FROM aluno WHERE id = 3;",
            "DELETE id = 3 FROM aluno;",
            "DELETE aluno.3;",
          ]),
          list("O DELETE apaga uma coluna?", [
            "Não, apaga linhas",
            "Sim, com o nome dela",
            "Sim, se vazia",
          ]),
          cards(
            "O que aparece?\nTabela aluno\nid | nome\n1 | Ana\n2 | Leo\n3 | Bia\n\nDELETE FROM aluno WHERE id = 2;\nSELECT nome FROM aluno ORDER BY id;",
            ["Ana, Bia", "Ana, Leo", "Leo"],
          ),
          cards(
            "O que aparece?\nTabela aluno\nid | nota\n1 | 4\n2 | 8\n3 | 5\n\nDELETE FROM aluno WHERE nota < 6;\nSELECT COUNT(*) FROM aluno;",
            ["1", "2", "0"],
          ),
          cards(
            "O que aparece?\nTabela aluno\nid | nome\n1 | Ana\n2 | Leo\n\nDELETE FROM aluno;\nSELECT COUNT(*) FROM aluno;",
            ["0", "1", "2"],
          ),
          list("A turma tem alunos e o DELETE deu erro. Por quê?", [
            "A chave estrangeira protege",
            "Turma é nome proibido",
            "Falta um SELECT",
          ]),
          list("O que fazer antes do DELETE?", [
            "SELECT com o mesmo WHERE",
            "DROP TABLE",
            "Fechar o Workbench",
          ]),
          list("Em vez de apagar um cliente, o que muitos sistemas fazem?", [
            "Marcam como inativo",
            "Trocam o nome dele",
            "Zeram o id",
          ]),
        ],
      },
      {
        title: "DELETE, TRUNCATE e DROP",
        summary: [
          "DELETE: apaga linhas, aceita WHERE. TRUNCATE: esvazia tudo de uma vez e zera o contador.",
          "DROP: apaga a tabela inteira.",
          "DELETE pode ser desfeito em transação. TRUNCATE e DROP, não.",
        ],
        questions: [
          cards("Qual aceita WHERE?", ["DELETE", "TRUNCATE", "DROP"]),
          cards("Qual apaga a estrutura da tabela?", [
            "DROP",
            "DELETE",
            "TRUNCATE",
          ]),
          cards("Qual esvazia e zera o AUTO_INCREMENT?", [
            "TRUNCATE",
            "DELETE",
            "SELECT",
          ]),
          cards("Qual pode ser desfeito com ROLLBACK?", [
            "DELETE",
            "DROP",
            "TRUNCATE",
          ]),
          cards("Apagar só os pedidos de 2020. Qual usar?", [
            "DELETE",
            "TRUNCATE",
            "DROP",
          ]),
          cards("Limpar uma tabela de teste inteira, rápido. Qual usar?", [
            "TRUNCATE",
            "SELECT",
            "ALTER",
          ]),
          cards("A tabela não será mais usada. Qual usar?", [
            "DROP",
            "TRUNCATE",
            "UPDATE",
          ]),
          cards("Depois do TRUNCATE, a tabela existe?", [
            "Sim, vazia",
            "Não",
            "Só até reiniciar",
          ]),
          list("Depois de DELETE em tudo, o próximo id é 1?", [
            "Não, continua a contagem",
            "Sim, volta ao começo",
            "Sim, se for INT",
          ]),
          list("Qual ordem vai do menor ao maior estrago?", [
            "DELETE com WHERE, TRUNCATE, DROP",
            "DROP, TRUNCATE, DELETE com WHERE",
            "TRUNCATE, DROP, DELETE com WHERE",
          ]),
        ],
      },
      {
        title: "COMMIT e ROLLBACK",
        summary: [
          "START TRANSACTION; começa. COMMIT; confirma. ROLLBACK; desfaz.",
          "Por padrão, o MariaDB confirma cada comando sozinho (autocommit).",
          "Com a transação aberta, só você vê as mudanças.",
        ],
        questions: [
          list("O que o COMMIT faz?", [
            "Confirma as mudanças",
            "Desfaz as mudanças",
            "Começa a transação",
          ]),
          list("O que o ROLLBACK faz?", [
            "Desfaz as mudanças",
            "Confirma as mudanças",
            "Apaga o banco",
          ]),
          list("Qual comando começa a transação?", [
            "START TRANSACTION;",
            "OPEN TRANSACTION NOW;",
            "BEGIN COMMIT ROLLBACK;",
          ]),
          list("O que é autocommit?", [
            "Cada comando é confirmado sozinho",
            "O banco faz backup sozinho",
            "O commit é proibido",
          ]),
          cards(
            "O que aparece?\nTabela c\nid | saldo\n1 | 100\n\nSTART TRANSACTION;\nUPDATE c SET saldo = 50;\nROLLBACK;\nSELECT saldo FROM c;",
            ["100", "50", "0"],
          ),
          cards(
            "O que aparece?\nTabela c\nid | saldo\n1 | 100\n\nSTART TRANSACTION;\nUPDATE c SET saldo = 50;\nCOMMIT;\nSELECT saldo FROM c;",
            ["50", "100", "150"],
          ),
          cards(
            "O que aparece?\nTabela c\nid | saldo\n1 | 100\n\nSTART TRANSACTION;\nUPDATE c SET saldo = 50;\nCOMMIT;\nROLLBACK;\nSELECT saldo FROM c;",
            ["50", "100", "0"],
          ),
          list("Depois do COMMIT, dá para usar ROLLBACK?", [
            "Não, já foi confirmado",
            "Sim, por até uma hora",
            "Sim, quantas vezes quiser",
          ]),
          cards("Antes do COMMIT, outro usuário vê a mudança?", [
            "Em geral, não",
            "Sim, na hora",
            "Sim, com atraso",
          ]),
          cards("DELETE errado dentro de uma transação aberta. O que fazer?", [
            "ROLLBACK;",
            "COMMIT;",
            "DROP;",
          ]),
        ],
      },
      {
        title: "Transações na vida real",
        summary: [
          "Transação: vários comandos que valem juntos, ou nenhum vale.",
          "ACID: Atomicidade, Consistência, Isolamento, Durabilidade.",
          "Exemplo: transferir dinheiro: tira de um, põe no outro.",
        ],
        questions: [
          list("O que é uma transação?", [
            "Comandos que valem juntos",
            "Um comando mais rápido",
            "Uma cópia da tabela",
          ]),
          list(
            "Transferência: tirou de Ana e caiu a energia antes de pôr em Leo. O que deve ocorrer?",
            ["Tudo é desfeito", "O dinheiro some", "Leo recebe em dobro"],
          ),
          cards('"Tudo ou nada" é qual propriedade?', [
            "Atomicidade",
            "Isolamento",
            "Durabilidade",
          ]),
          cards('"Depois do COMMIT, não se perde." Qual propriedade?', [
            "Durabilidade",
            "Atomicidade",
            "Isolamento",
          ]),
          cards('"Uma transação não atrapalha a outra." Qual propriedade?', [
            "Isolamento",
            "Durabilidade",
            "Consistência",
          ]),
          cards('"As regras do banco são respeitadas." Qual propriedade?', [
            "Consistência",
            "Isolamento",
            "Durabilidade",
          ]),
          cards("O que significa o A de ACID?", [
            "Atomicidade",
            "Agilidade",
            "Acesso",
          ]),
          list(
            "Compra: baixar o estoque e registrar a venda. Precisa de transação?",
            [
              "Sim, os dois devem valer juntos",
              "Não, um não depende do outro",
              "Não, isso é só para bancos",
            ],
          ),
          list("Quando dar o COMMIT?", [
            "Quando todos os passos deram certo",
            "Logo depois do primeiro passo",
            "Antes de começar o primeiro passo",
          ]),
          cards("Um passo falhou. O que o sistema faz?", [
            "ROLLBACK",
            "COMMIT",
            "SELECT",
          ]),
        ],
      },
      {
        title: "Falhas e bloqueios",
        summary: [
          "O SGBD guarda um registro (log) do que fez, para se recuperar.",
          "Bloqueio (lock): enquanto um muda a linha, o outro espera.",
          "Deadlock: um espera o outro para sempre. O SGBD cancela um deles.",
        ],
        questions: [
          list("Para que serve o log do banco?", [
            "Recuperar depois de uma falha",
            "Guardar a senha dos usuários",
            "Mostrar os dados na tela",
          ]),
          list("O que é um bloqueio (lock)?", [
            "A linha fica reservada durante a mudança",
            "O usuário foi expulso do banco",
            "A tabela foi apagada",
          ]),
          list("O que é deadlock?", [
            "Duas transações esperam uma pela outra",
            "Um banco que ainda não tem tabelas",
            "O disco do servidor que ficou cheio",
          ]),
          list("O que o SGBD faz no deadlock?", [
            "Cancela uma das transações",
            "Apaga as duas tabelas",
            "Desliga o computador",
          ]),
          list("Como evitar esperas longas?", [
            "Fazer transações curtas",
            "Deixar a transação aberta",
            "Bloquear tudo",
          ]),
          list("Abriu a transação e foi almoçar. Qual é o efeito?", [
            "Outros podem ficar esperando",
            "O banco fica mais rápido",
            "Nada acontece",
          ]),
          list("O servidor desligou depois do COMMIT. O dado está salvo?", [
            "Sim, é a durabilidade",
            "Não, tudo se perde",
            "Só metade",
          ]),
          list("O servidor desligou antes do COMMIT. O que ocorre?", [
            "A mudança é desfeita",
            "A mudança é salva",
            "A tabela é apagada",
          ]),
          list("Dois caixas mudam produtos diferentes. Precisam esperar?", [
            "Em geral não, são linhas diferentes",
            "Sim, um sempre espera o outro acabar",
            "Sim, até o fim do expediente",
          ]),
          cards("O disco queimou. O que recupera o banco?", [
            "O backup",
            "O ROLLBACK",
            "O SELECT",
          ]),
        ],
      },
    ],
  },
  {
    title: "Unidade 12 · SELECT e WHERE",
    description: "Aulas 36 a 38",
    goal: "Consultar dados e filtrar com condições simples e complexas.",
    lessons: [
      {
        title: "SELECT simples",
        summary: [
          "SELECT colunas FROM tabela;",
          "* traz todas as colunas. Prefira escrever só as que precisa.",
          "SELECT não muda nada no banco.",
        ],
        questions: [
          cards("O que o SELECT faz?", [
            "Consulta dados",
            "Apaga dados",
            "Cria tabelas",
          ]),
          cards("O que o * significa?", [
            "Todas as colunas",
            "Todas as tabelas",
            "Multiplicação",
          ]),
          cards("O que vem depois do FROM?", [
            "A tabela",
            "A coluna",
            "O valor",
          ]),
          cards("O SELECT muda os dados?", ["Não", "Sim", "Só com *"]),
          cards("Complete o comando.\nSELECT nome, nota ______ aluno;", [
            "FROM",
            "IN",
            "WHERE",
          ]),
          cards(
            "O que aparece?\nTabela aluno\nid | nome | nota\n1 | Ana | 8\n2 | Leo | 6\n\nSELECT nome FROM aluno ORDER BY id;",
            ["Ana, Leo", "8, 6", "1, 2"],
          ),
          cards(
            "O que aparece?\nTabela aluno\nid | nome | nota\n1 | Ana | 8\n\nSELECT nota, nome FROM aluno;",
            ["8 Ana", "Ana 8", "1 Ana 8"],
          ),
          cards(
            "O que aparece?\nTabela p\nid | preco\n1 | 10\n2 | 30\n\nSELECT preco * 2 FROM p ORDER BY id;",
            ["20, 60", "10, 30", "2, 4"],
          ),
          list("Por que evitar SELECT * em tabela grande?", [
            "Traz mais do que precisa",
            "Apaga as colunas lidas",
            "É proibido no MariaDB",
          ]),
          cards(
            "Quais colunas aparecem?\naluno: id, nome, nota, turma\nSELECT nome, turma FROM aluno;",
            ["nome e turma", "Todas", "id e nome"],
          ),
        ],
      },
      {
        title: "WHERE com condições simples",
        summary: [
          "WHERE filtra as linhas. Operadores: = <> > < >= <=.",
          "Texto entre aspas: WHERE cidade = 'Sobral'.",
          "No MariaDB, a comparação de texto costuma ignorar maiúsculas.",
        ],
        questions: [
          list("Para que serve o WHERE?", [
            "Filtrar as linhas",
            "Escolher as colunas",
            "Ordenar",
          ]),
          cards("Qual operador quer dizer diferente?", ["<>", "=", "=>"]),
          cards("Quem tem nota 7 ou mais?", [
            "WHERE nota >= 7",
            "WHERE nota > 7",
            "WHERE nota = 7",
          ]),
          list("Quem é de Sobral?", [
            "WHERE cidade = 'Sobral'",
            "WHERE cidade = Sobral",
            "WHERE 'cidade' = Sobral",
          ]),
          cards(
            "O que aparece?\nTabela aluno\nnome | nota\nAna | 8\nLeo | 5\nBia | 7\n\nSELECT nome FROM aluno\nWHERE nota > 7;",
            ["Ana", "Ana, Bia", "Leo"],
          ),
          cards(
            "O que aparece?\nTabela aluno\nnome | nota\nAna | 8\nLeo | 5\nBia | 7\n\nSELECT nome FROM aluno\nWHERE nota < 6;",
            ["Leo", "Ana, Bia", "Leo, Bia"],
          ),
          cards(
            "O que aparece?\nTabela aluno\nnome | turma\nAna | A\nLeo | B\nBia | A\n\nSELECT nome FROM aluno\nWHERE turma <> 'A';",
            ["Leo", "Ana, Bia", "Ana, Leo"],
          ),
          cards(
            "Quantas linhas aparecem?\nTabela p\nnome | preco\nLápis | 2\nCaneta | 3\nRégua | 5\n\nSELECT * FROM p WHERE preco >= 3;",
            ["2", "1", "3"],
          ),
          cards(
            "Quantas linhas aparecem?\nTabela p\nnome | preco\nLápis | 2\nCaneta | 3\n\nSELECT * FROM p WHERE preco > 10;",
            ["0", "2", "1"],
          ),
          cards("O WHERE vem antes ou depois do FROM?", [
            "Depois",
            "Antes",
            "Tanto faz",
          ]),
        ],
      },
      {
        title: "AND: todas as condições",
        summary: [
          "AND: as duas condições precisam ser verdadeiras.",
          "Quanto mais AND, menos linhas costumam sobrar.",
          "Repita a coluna: nota > 5 AND nota < 9.",
        ],
        questions: [
          list("O que o AND exige?", [
            "As duas condições",
            "Só uma condição",
            "Nenhuma condição",
          ]),
          list("Turma A com nota acima de 7. Qual usar?", [
            "turma = 'A' AND nota > 7",
            "turma = 'A' OR nota > 7",
            "turma = 'A', nota > 7",
          ]),
          cards(
            "O que aparece?\nTabela aluno\nnome | turma | nota\nAna | A | 8\nLeo | A | 5\nBia | B | 9\n\nSELECT nome FROM aluno\nWHERE turma = 'A' AND nota >= 6;",
            ["Ana", "Ana, Leo", "Ana, Bia"],
          ),
          cards(
            "O que aparece?\nTabela aluno\nnome | turma | nota\nAna | A | 8\nLeo | A | 5\nBia | B | 9\n\nSELECT nome FROM aluno\nWHERE turma = 'B' AND nota > 8;",
            ["Bia", "Ana, Bia", "Leo"],
          ),
          cards(
            "Quantas linhas aparecem?\nTabela aluno\nnome | turma | nota\nAna | A | 8\nLeo | A | 5\nBia | B | 9\n\nSELECT * FROM aluno\nWHERE turma = 'A' AND nota > 8;",
            ["0", "1", "3"],
          ),
          cards(
            "O que aparece?\nTabela p\nnome | preco\nLápis | 2\nCaneta | 4\nRégua | 7\n\nSELECT nome FROM p\nWHERE preco > 2 AND preco < 7;",
            ["Caneta", "Lápis, Caneta", "Caneta, Régua"],
          ),
          list("O que está errado?\nWHERE nota > 5 AND < 9", [
            "Falta repetir nota",
            "Falta um OR",
            "Falta o SELECT",
          ]),
          list("turma = 'A' AND turma = 'B'. Quantas linhas traz?", [
            "Nenhuma",
            "As das duas turmas",
            "Só as da A",
          ]),
          list("Mais um AND costuma fazer o quê?", [
            "Diminuir o resultado",
            "Aumentar o resultado",
            "Ordenar",
          ]),
          cards("Produto ativo, barato e em estoque. Quantos AND?", [
            "2",
            "3",
            "1",
          ]),
        ],
      },
      {
        title: "OR e parênteses",
        summary: [
          "OR: basta uma condição verdadeira.",
          "AND é resolvido antes do OR. Use parênteses para deixar claro.",
          "NOT inverte a condição.",
        ],
        questions: [
          list("O que o OR exige?", [
            "Pelo menos uma condição",
            "As duas condições juntas",
            "Nenhuma das condições",
          ]),
          list("Mora em Sobral ou em Crato. Qual usar?", [
            "cidade = 'Sobral' OR cidade = 'Crato'",
            "cidade = 'Sobral' AND cidade = 'Crato'",
            "cidade = 'Sobral' OR 'Crato'",
          ]),
          cards(
            "O que aparece?\nTabela aluno\nnome | turma\nAna | A\nLeo | B\nBia | C\n\nSELECT nome FROM aluno\nWHERE turma = 'A' OR turma = 'C'\nORDER BY nome;",
            ["Ana, Bia", "Leo", "Ana, Leo, Bia"],
          ),
          cards(
            "O que aparece?\nTabela aluno\nnome | turma | nota\nAna | A | 8\nLeo | B | 9\nBia | B | 4\n\nSELECT nome FROM aluno\nWHERE turma = 'A' OR nota > 8;",
            ["Ana, Leo", "Ana", "Leo, Bia"],
          ),
          cards("Quem é resolvido primeiro, sem parênteses?", [
            "AND",
            "OR",
            "O da esquerda",
          ]),
          cards(
            "Quantas linhas aparecem?\nTabela a\nnome | turma | nota\nAna | A | 5\nLeo | B | 9\nBia | C | 9\n\nSELECT * FROM a WHERE\n(turma = 'A' OR turma = 'B')\nAND nota > 7;",
            ["1", "2", "3"],
          ),
          cards(
            "Quantas linhas aparecem?\nTabela a\nnome | turma | nota\nAna | A | 5\nLeo | B | 9\nBia | C | 9\n\nSELECT * FROM a WHERE\nturma = 'A' OR turma = 'B'\nAND nota > 7;",
            ["2", "1", "3"],
          ),
          list("O que o NOT faz?", [
            "Inverte a condição",
            "Apaga a linha",
            "Soma as linhas",
          ]),
          list("O que está errado?\nWHERE cidade = 'Sobral' OR 'Crato'", [
            "Falta repetir cidade =",
            "Falta trocar OR por AND",
            "Falta o ORDER BY no fim",
          ]),
          list("Mais um OR costuma fazer o quê?", [
            "Aumentar o resultado",
            "Diminuir o resultado",
            "Dar erro",
          ]),
        ],
      },
      {
        title: "LIKE, IN e NULL",
        summary: [
          "LIKE 'A%': começa com A. '%a': termina. '%an%': contém. _ é uma letra.",
          "IN ('A','B'): um da lista. IS NULL: está vazio. IS NOT NULL: preenchido.",
          "NULL não se compara com =.",
        ],
        questions: [
          list("O que % significa no LIKE?", [
            "Qualquer sequência de letras",
            "Uma só letra, qualquer que seja",
            "O cálculo de porcentagem",
          ]),
          cards("O que _ significa no LIKE?", [
            "Uma letra",
            "Várias letras",
            "Espaço",
          ]),
          cards("Nomes que começam com M. Qual usar?", [
            "LIKE 'M%'",
            "LIKE '%M'",
            "= 'M%'",
          ]),
          cards('Nomes que contêm "ana". Qual usar?', [
            "LIKE '%ana%'",
            "LIKE 'ana'",
            "IN 'ana'",
          ]),
          cards(
            "O que aparece?\nTabela c\nnome\nAna\nBruno\nAlice\n\nSELECT nome FROM c\nWHERE nome LIKE 'A%'\nORDER BY nome;",
            ["Alice, Ana", "Bruno", "Ana, Bruno"],
          ),
          cards(
            "O que aparece?\nTabela c\nnome | uf\nAna | CE\nLeo | PE\nBia | RN\n\nSELECT nome FROM c\nWHERE uf IN ('CE', 'RN')\nORDER BY nome;",
            ["Ana, Bia", "Leo", "Ana, Leo"],
          ),
          cards("O IN substitui o quê?", ["Vários OR", "Vários AND", "O FROM"]),
          list("Quem não tem telefone cadastrado?", [
            "WHERE telefone IS NULL",
            "WHERE telefone = NULL",
            "WHERE telefone = 0",
          ]),
          cards(
            "O que aparece?\nTabela c\nnome | tel\nAna | 9911\nLeo | NULL\n\nSELECT nome FROM c\nWHERE tel IS NULL;",
            ["Leo", "Ana", "Ana, Leo"],
          ),
          cards(
            "Quantas linhas aparecem?\nTabela c\nnome | tel\nAna | 9911\nLeo | NULL\n\nSELECT * FROM c WHERE tel = NULL;",
            ["0", "1", "2"],
          ),
        ],
      },
    ],
  },
  {
    title: "Unidade 13 · ORDER BY e BETWEEN",
    description: "Aulas 39 a 42",
    goal: "Ordenar resultados e filtrar por intervalos.",
    lessons: [
      {
        title: "ORDER BY",
        summary: [
          "ORDER BY coluna ASC: crescente (padrão). DESC: decrescente.",
          "Fica no fim da consulta, depois do WHERE.",
          "Sem ORDER BY, a ordem não é garantida.",
        ],
        questions: [
          list("Para que serve o ORDER BY?", [
            "Ordenar o resultado",
            "Filtrar as linhas",
            "Agrupar as linhas",
          ]),
          cards("Qual é a ordem padrão?", [
            "Crescente",
            "Decrescente",
            "Aleatória",
          ]),
          cards("Qual palavra deixa decrescente?", ["DESC", "ASC", "DOWN"]),
          list("Da maior nota para a menor. Qual usar?", [
            "ORDER BY nota DESC",
            "ORDER BY nota ASC",
            "ORDER nota BIG",
          ]),
          cards(
            "O que aparece?\nTabela aluno\nnome | nota\nLeo | 6\nAna | 9\nBia | 7\n\nSELECT nome FROM aluno\nORDER BY nota;",
            ["Leo, Bia, Ana", "Ana, Bia, Leo", "Leo, Ana, Bia"],
          ),
          cards(
            "O que aparece?\nTabela aluno\nnome | nota\nLeo | 6\nAna | 9\nBia | 7\n\nSELECT nome FROM aluno\nORDER BY nota DESC;",
            ["Ana, Bia, Leo", "Leo, Bia, Ana", "Bia, Ana, Leo"],
          ),
          cards(
            "O que aparece?\nTabela aluno\nnome | nota\nLeo | 6\nAna | 9\nBia | 7\n\nSELECT nome FROM aluno\nORDER BY nome;",
            ["Ana, Bia, Leo", "Leo, Ana, Bia", "Leo, Bia, Ana"],
          ),
          list("Qual é a ordem certa das partes?", [
            "SELECT, FROM, WHERE, ORDER BY",
            "SELECT, ORDER BY, FROM, WHERE",
            "FROM, SELECT, WHERE, ORDER BY",
          ]),
          list("O ORDER BY muda a tabela?", [
            "Não, só o resultado",
            "Sim, para sempre",
            "Sim, até o COMMIT",
          ]),
          list(
            "O que está errado?\nSELECT nome FROM aluno\nORDER BY nota\nWHERE turma = 'A';",
            [
              "O WHERE deve vir antes",
              "Falta escrever o DESC",
              "Falta o GROUP BY antes",
            ],
          ),
        ],
      },
      {
        title: "Ordenar por duas colunas e limitar",
        summary: [
          "ORDER BY turma, nome: primeiro por turma; dentro dela, por nome.",
          "LIMIT 3: só as 3 primeiras linhas.",
          "Maior nota: ORDER BY nota DESC LIMIT 1.",
        ],
        questions: [
          list("Em ORDER BY turma, nome, quando o nome decide?", [
            "Quando a turma é igual",
            "Sempre, antes da turma",
            "Nunca, ele é ignorado",
          ]),
          list("O que o LIMIT faz?", [
            "Limita o número de linhas",
            "Limita o tamanho do texto",
            "Limita os usuários",
          ]),
          list("Os 5 produtos mais caros. Qual usar?", [
            "ORDER BY preco DESC LIMIT 5",
            "ORDER BY preco LIMIT 5",
            "WHERE preco = 5",
          ]),
          cards(
            "O que aparece?\nTabela p\nnome | preco\nLápis | 2\nMochila | 90\nRégua | 5\n\nSELECT nome FROM p\nORDER BY preco DESC LIMIT 1;",
            ["Mochila", "Lápis", "Régua"],
          ),
          cards(
            "O que aparece?\nTabela p\nnome | preco\nLápis | 2\nMochila | 90\nRégua | 5\n\nSELECT nome FROM p\nORDER BY preco LIMIT 2;",
            ["Lápis, Régua", "Mochila, Régua", "Lápis, Mochila"],
          ),
          cards(
            "O que aparece?\nTabela a\nnome | turma\nLeo | B\nBia | A\nAna | B\n\nSELECT nome FROM a\nORDER BY turma, nome;",
            ["Bia, Ana, Leo", "Ana, Bia, Leo", "Bia, Leo, Ana"],
          ),
          cards(
            "O que aparece?\nTabela a\nnome | turma | nota\nLeo | A | 6\nBia | A | 9\nAna | B | 7\n\nSELECT nome FROM a\nORDER BY turma, nota DESC;",
            ["Bia, Leo, Ana", "Leo, Bia, Ana", "Bia, Ana, Leo"],
          ),
          cards('O DESC em "turma, nota DESC" vale para quê?', [
            "Só para nota",
            "Para as duas",
            "Só para turma",
          ]),
          cards("Onde fica o LIMIT?", [
            "No fim",
            "Depois do SELECT",
            "Antes do WHERE",
          ]),
          list("O ranking desta plataforma usa qual ideia?", [
            "ORDER BY pontos DESC",
            "ORDER BY nome",
            "WHERE pontos = 0",
          ]),
        ],
      },
      {
        title: "BETWEEN",
        summary: [
          "BETWEEN 5 AND 8 inclui o 5 e o 8.",
          "É o mesmo que >= 5 AND <= 8.",
          "O menor valor vem primeiro. NOT BETWEEN pega o que está fora.",
        ],
        questions: [
          cards("O BETWEEN inclui os extremos?", [
            "Sim, os dois",
            "Não",
            "Só o primeiro",
          ]),
          list("nota BETWEEN 6 AND 8 equivale a quê?", [
            "nota >= 6 AND nota <= 8",
            "nota > 6 AND nota < 8",
            "nota = 6 OR nota = 8",
          ]),
          cards(
            "Complete o comando.\nSELECT * FROM p\nWHERE preco BETWEEN 10 ______ 50;",
            ["AND", "OR", "TO"],
          ),
          list(
            "O que aparece?\nTabela p\nnome | preco\nLápis | 2\nRégua | 5\nCola | 8\nMochila | 90\n\nSELECT nome FROM p\nWHERE preco BETWEEN 5 AND 8\nORDER BY preco;",
            ["Régua, Cola", "Régua", "Lápis, Régua, Cola"],
          ),
          cards(
            "Quantas linhas aparecem?\nTabela a\nnome | idade\nAna | 15\nLeo | 17\nBia | 18\n\nSELECT * FROM a\nWHERE idade BETWEEN 15 AND 17;",
            ["2", "1", "3"],
          ),
          cards(
            "Quantas linhas aparecem?\nTabela a\nnome | idade\nAna | 15\nLeo | 17\nBia | 18\n\nSELECT * FROM a\nWHERE idade BETWEEN 17 AND 15;",
            ["0", "2", "3"],
          ),
          cards(
            "O que aparece?\nTabela a\nnome | idade\nAna | 15\nLeo | 17\nBia | 18\n\nSELECT nome FROM a\nWHERE idade NOT BETWEEN 15 AND 17;",
            ["Bia", "Ana, Leo", "Leo, Bia"],
          ),
          list("Preço de 100 a 200, inclusive. Qual usar?", [
            "BETWEEN 100 AND 200",
            "BETWEEN 200 AND 100",
            "IN (100, 200)",
          ]),
          list("preco IN (10, 20) é igual a BETWEEN 10 AND 20?", [
            "Não, IN pega só 10 e 20",
            "Sim, os dois são iguais",
            "Sim, se o tipo for INT",
          ]),
          cards("BETWEEN funciona com datas?", ["Sim", "Não", "Só com TIME"]),
        ],
      },
      {
        title: "Datas em consultas",
        summary: [
          "Datas entre aspas: '2027-03-01'. Comparam-se como números: maior é mais recente.",
          "YEAR(data), MONTH(data) e DAY(data) tiram as partes. CURDATE() é hoje.",
          "Com DATETIME, cuidado com a hora no fim do intervalo.",
        ],
        questions: [
          list("Pedidos de março de 2027. Qual usar?", [
            "BETWEEN '2027-03-01' AND '2027-03-31'",
            "BETWEEN '01/03/2027' AND '31/03/2027'",
            "= '2027-03'",
          ]),
          cards("O que YEAR(data) devolve?", ["O ano", "O mês", "O dia"]),
          cards("O que CURDATE() devolve?", [
            "A data de hoje",
            "A hora",
            "A data do banco",
          ]),
          cards("Qual data é maior?", [
            "'2027-10-01'",
            "'2027-09-30'",
            "'2026-12-31'",
          ]),
          list("Os mais novos primeiro, por nascimento. Qual usar?", [
            "ORDER BY nascimento DESC",
            "ORDER BY nascimento ASC",
            "ORDER BY YEAR",
          ]),
          cards(
            "O que aparece?\nTabela v\nid | dia\n1 | 2027-03-05\n2 | 2027-04-10\n3 | 2027-03-20\n\nSELECT id FROM v\nWHERE MONTH(dia) = 3\nORDER BY id;",
            ["1, 3", "2", "1, 2"],
          ),
          cards(
            "O que aparece?\nTabela v\nid | dia\n1 | 2027-03-05\n2 | 2027-04-10\n3 | 2026-12-01\n\nSELECT id FROM v\nORDER BY dia LIMIT 1;",
            ["3", "1", "2"],
          ),
          cards(
            "Quantas linhas aparecem?\nTabela v\nid | dia\n1 | 2027-03-01\n2 | 2027-03-31\n3 | 2027-04-01\n\nSELECT * FROM v WHERE dia\nBETWEEN '2027-03-01'\nAND '2027-03-31';",
            ["2", "1", "3"],
          ),
          list("Por que '05/03/2027' não funciona bem?", [
            "O formato é ano, mês, dia",
            "Falta escrever a hora no fim",
            "Tem barras demais no texto",
          ]),
          list("Nascidos em 2010. Qual usar?", [
            "WHERE YEAR(nascimento) = 2010",
            "WHERE nascimento = 2010",
            "WHERE nascimento LIKE 2010",
          ]),
        ],
      },
    ],
  },
  {
    title: "Unidade 14 · Praticar SQL do começo ao fim",
    description: "Aulas 43 a 46",
    goal: "Criar, inserir, atualizar e consultar em uma só atividade.",
    lessons: [
      {
        title: "Montar o banco da biblioteca",
        summary: [
          "Ordem: CREATE DATABASE, USE, CREATE TABLE (pai antes), INSERT, SELECT.",
          "Teste cada parte antes de seguir.",
          "Se errar, corrija o script e rode de novo.",
        ],
        questions: [
          list("Qual é o primeiro comando?", [
            "CREATE DATABASE biblioteca;",
            "CREATE TABLE livro (...);",
            "INSERT INTO livro ...;",
          ]),
          list("Qual é o segundo?", [
            "USE biblioteca;",
            "SELECT * FROM livro;",
            "DROP DATABASE biblioteca;",
          ]),
          cards("livro tem id_autor. Qual tabela criar antes?", [
            "autor",
            "livro",
            "emprestimo",
          ]),
          cards('Qual é o tipo de "devolvido: sim ou não"?', [
            "BOOLEAN",
            "DATE",
            "TEXT",
          ]),
          cards("Qual é o tipo de data_emprestimo?", [
            "DATE",
            "INT",
            "CHAR(2)",
          ]),
          cards(
            "Em qual tabela inserir primeiro?\nautor ← livro ← emprestimo",
            ["autor", "livro", "emprestimo"],
          ),
          list("O INSERT em livro falhou na FK. O que verificar?", [
            "Se o autor já foi cadastrado",
            "Se o título do livro é curto",
            "Se o banco tem uma senha forte",
          ]),
          list("Como registrar que o livro 5 voltou?", [
            "UPDATE com SET devolvido = 1 e WHERE id_livro = 5",
            "INSERT com VALUES devolvido = 1 e WHERE id_livro = 5",
            "ALTER TABLE com SET devolvido = 1 e id_livro = 5",
          ]),
          list("Como ver os empréstimos em aberto?", [
            "SELECT * FROM emprestimo WHERE devolvido = 0;",
            "SELECT devolvido = 0 FROM emprestimo WHERE *;",
            "SHOW emprestimo WHERE devolvido = 0;",
          ]),
          list("O script será rodado de novo do zero. O que pôr no começo?", [
            "DROP DATABASE IF EXISTS biblioteca;",
            "COMMIT DATABASE biblioteca;",
            "SELECT DATABASE FROM biblioteca;",
          ]),
        ],
      },
      {
        title: "Achar o erro no comando",
        summary: [
          "Confira: vírgula, aspas, parênteses, nome da tabela, ordem das partes.",
          'A mensagem mostra "near": o erro costuma estar logo antes.',
          "Leia em voz alta: ajuda a achar.",
        ],
        questions: [
          list(
            "Quero ver nome e nota. O que corrigir?\nSELECT nome nota FROM aluno;",
            [
              "Falta vírgula entre as colunas",
              "Falta o WHERE",
              "nota não existe",
            ],
          ),
          list("O que está errado?\nSELECT * FROM aluno\nWHERE nome = Ana;", [
            "Faltam aspas em Ana",
            "O * não pode ter WHERE",
            "Falta o ORDER BY",
          ]),
          list(
            "O que está errado?\nUPDATE aluno\nWHERE id = 1\nSET nota = 9;",
            [
              "SET vem antes do WHERE",
              "Falta a palavra VALUES",
              "Falta a palavra FROM",
            ],
          ),
          list("O que está errado?\nDELETE * FROM aluno\nWHERE id = 1;", [
            "O DELETE não usa *",
            "Falta o SET",
            "Falta o VALUES",
          ]),
          list(
            "O que está errado?\nINSERT INTO aluno (nome, nota)\nVALUES 'Ana', 8;",
            [
              "Faltam parênteses nos valores",
              "Falta o WHERE com o id do aluno",
              "Falta o SET antes dos valores",
            ],
          ),
          list(
            "O que está errado?\nCREATE TABLE t\n  id INT PRIMARY KEY,\n  nome VARCHAR(50);",
            ["Faltam os parênteses", "Falta o DATABASE", "INT está errado"],
          ),
          list("O que está errado?\nSELECT nome FROM aluno\nWHERE nota => 7;", [
            "O certo é >=",
            "Faltam aspas em 7",
            "Falta o AND",
          ]),
          list("\"Unknown column 'nme'\". O que houve?", [
            "Nome da coluna escrito errado",
            "A tabela está sem nenhuma linha",
            "O servidor do banco foi desligado",
          ]),
          list("\"Duplicate entry '1' for key 'PRIMARY'\". O que houve?", [
            "O id 1 já existe",
            "A tabela já existe",
            "Faltou o id",
          ]),
          list("\"Column 'nome' cannot be null\". O que houve?", [
            "Faltou um campo obrigatório",
            "O nome é longo demais",
            "O nome já foi cadastrado",
          ]),
        ],
      },
      {
        title: "Prever o resultado",
        summary: [
          "Leia na ordem em que o banco pensa: FROM, WHERE, SELECT, ORDER BY, LIMIT.",
          "Risque as linhas que não passam no WHERE.",
          "Depois ordene o que sobrou.",
        ],
        questions: [
          cards("Quem é lido primeiro pelo banco?", [
            "FROM",
            "SELECT",
            "ORDER BY",
          ]),
          cards(
            "O que aparece?\nTabela p\nnome | preco | qtd\nLápis | 2 | 50\nCola | 6 | 0\nRégua | 5 | 10\n\nSELECT nome FROM p\nWHERE qtd > 0 AND preco > 3;",
            ["Régua", "Lápis, Régua", "Cola, Régua"],
          ),
          cards(
            "O que aparece?\nTabela p\nnome | preco | qtd\nLápis | 2 | 50\nCola | 6 | 0\nRégua | 5 | 10\n\nSELECT nome FROM p\nWHERE qtd = 0 OR preco < 3\nORDER BY nome;",
            ["Cola, Lápis", "Cola", "Lápis, Régua"],
          ),
          cards(
            "O que aparece?\nTabela p\nnome | preco | qtd\nLápis | 2 | 50\nRégua | 5 | 10\n\nSELECT preco * qtd FROM p\nWHERE nome = 'Régua';",
            ["50", "100", "15"],
          ),
          cards(
            "O que aparece?\nTabela a\nnome | nota\nAna | 5\nLeo | 9\nBia | 7\nEdu | 8\n\nSELECT nome FROM a\nWHERE nota BETWEEN 7 AND 9\nORDER BY nota DESC LIMIT 2;",
            ["Leo, Edu", "Edu, Bia", "Leo, Bia"],
          ),
          cards(
            "O que aparece?\nTabela a\nid | nome\n1 | Ana\n2 | Leo\n3 | Bia\n\nUPDATE a SET nome = 'Lia'\nWHERE id = 2;\nDELETE FROM a WHERE id = 1;\nSELECT nome FROM a ORDER BY id;",
            ["Lia, Bia", "Ana, Lia", "Leo, Bia"],
          ),
          cards(
            "O que aparece?\nTabela a\nnome | cidade\nAna | Sobral\nLeo | Crato\nMara | Sobral\n\nSELECT nome FROM a\nWHERE cidade = 'Sobral'\nAND nome LIKE 'M%';",
            ["Mara", "Ana, Mara", "Ana"],
          ),
          cards(
            "Quantas linhas aparecem?\nTabela a\nnome | nota\nAna | 5\nLeo | NULL\nBia | 7\n\nSELECT * FROM a WHERE nota <> 5;",
            ["1", "2", "3"],
          ),
          cards(
            "O que aparece?\nTabela a\nnome | nota\nAna | 5\nLeo | 9\n\nSELECT nome FROM a\nWHERE NOT nota > 6;",
            ["Ana", "Leo", "Ana, Leo"],
          ),
          list("Para conferir sua previsão, o que fazer?", [
            "Rodar o comando no banco",
            "Confiar na memória",
            "Apagar a tabela",
          ]),
        ],
      },
    ],
  },
  {
    title: "Unidade 15 · JOIN",
    description: "Aulas 47 a 50",
    goal: "Juntar tabelas com INNER e OUTER JOIN.",
    lessons: [
      {
        title: "Por que juntar tabelas",
        summary: [
          "Depois de normalizar, os dados ficam em tabelas diferentes. JOIN junta pela chave.",
          "ON diz como ligar: aluno.id_turma = turma.id.",
          "Use tabela.coluna quando o nome existe nas duas.",
        ],
        questions: [
          list("Para que serve o JOIN?", [
            "Juntar dados de duas tabelas",
            "Somar os valores de duas colunas",
            "Copiar uma tabela para outra",
          ]),
          list("O que o ON indica?", [
            "Como as tabelas se ligam",
            "Que o banco está ligado",
            "A ordem do resultado",
          ]),
          list("Em geral, o JOIN liga o quê?", [
            "FK de uma com PK da outra",
            "Dois nomes iguais",
            "As primeiras linhas",
          ]),
          list("O que é aluno.nome?", [
            "A coluna nome da tabela aluno",
            "A tabela nome do banco aluno",
            "Um arquivo do aluno",
          ]),
          list("Por que escrever turma.nome?", [
            "nome existe nas duas tabelas",
            "É obrigatório em todo SELECT",
            "Deixa mais rápido",
          ]),
          list("\"Column 'nome' is ambiguous\". O que falta?", [
            "Dizer de qual tabela é",
            "Criar a coluna nome",
            "Pôr nome entre aspas",
          ]),
          list(
            "Qual ligação está certa?\naluno: id, nome, id_turma\nturma: id, nome",
            [
              "aluno.id_turma = turma.id",
              "aluno.id = turma.id",
              "aluno.nome = turma.nome",
            ],
          ),
          cards(
            "Complete a consulta.\nSELECT aluno.nome, turma.nome\nFROM aluno JOIN turma\n______ aluno.id_turma = turma.id;",
            ["ON", "IN", "AT"],
          ),
          cards(
            "Esqueceu o ON entre 10 alunos e 3 turmas. Quantas linhas pode dar?",
            ["30", "10", "13"],
          ),
          list("O JOIN muda as tabelas?", [
            "Não, só o resultado",
            "Sim, junta para sempre",
            "Sim, apaga a menor",
          ]),
        ],
      },
      {
        title: "INNER JOIN",
        summary: [
          "INNER JOIN traz só o que tem par nas duas tabelas.",
          "JOIN sozinho é INNER.",
          "Aluno sem turma não aparece.",
        ],
        questions: [
          list("O que o INNER JOIN traz?", [
            "Só linhas com par nas duas",
            "Todas as linhas da esquerda",
            "Todas as linhas das duas",
          ]),
          cards("JOIN sozinho equivale a qual?", [
            "INNER JOIN",
            "LEFT JOIN",
            "RIGHT JOIN",
          ]),
          cards(
            "O que aparece?\nTabela aluno\nnome | id_turma\nAna | 1\nLeo | 2\n\nTabela turma\nid | sala\n1 | A\n2 | B\n\nSELECT nome, sala FROM aluno\nJOIN turma ON id_turma = turma.id\nORDER BY nome;",
            ["Ana A, Leo B", "Ana B, Leo A", "Ana 1, Leo 2"],
          ),
          cards(
            "O que aparece?\nTabela aluno\nnome | id_turma\nAna | 1\nLeo | NULL\n\nTabela turma\nid | sala\n1 | A\n2 | B\n\nSELECT nome, sala FROM aluno\nJOIN turma ON id_turma = turma.id;",
            ["Ana A", "Ana A, Leo B", "Ana A, Leo NULL"],
          ),
          cards(
            "Quantas linhas aparecem?\nTabela c\nid | nome\n1 | Ana\n2 | Leo\n\nTabela ped\nid | id_c\n10 | 1\n11 | 1\n12 | 1\n\nSELECT * FROM c\nJOIN ped ON ped.id_c = c.id;",
            ["3", "2", "1"],
          ),
          cards(
            "O que aparece?\nTabela c\nid | nome\n1 | Ana\n2 | Leo\n\nTabela ped\nnum | id_c\n10 | 2\n11 | 1\n\nSELECT nome FROM c\nJOIN ped ON ped.id_c = c.id\nWHERE num = 10;",
            ["Leo", "Ana", "Ana, Leo"],
          ),
          cards("Cliente que nunca comprou aparece no INNER JOIN com pedido?", [
            "Não",
            "Sim, com NULL",
            "Sim, com zero",
          ]),
          list("O que vai depois do FROM para ver produto e categoria?", [
            "produto p JOIN categoria c ON p.id_cat = c.id",
            "produto p AND categoria c ON p.nome = c.nome",
            "produto p WITH categoria c WHERE p.id = c.id",
          ]),
          list("Dá para usar WHERE junto com JOIN?", [
            "Sim, depois do ON",
            "Não, é um ou outro",
            "Sim, antes do FROM",
          ]),
          list("O INNER JOIN não trouxe nada. O que verificar?", [
            "Se os valores das chaves combinam",
            "Se os nomes das tabelas são longos",
            "Se faltou o ORDER BY no final",
          ]),
        ],
      },
      {
        title: "LEFT e RIGHT JOIN",
        summary: [
          "LEFT JOIN: tudo da esquerda, e NULL quando não há par. RIGHT JOIN: tudo da direita.",
          "Esquerda é a tabela do FROM.",
          "O MariaDB não tem FULL OUTER JOIN.",
        ],
        questions: [
          list("O que o LEFT JOIN traz?", [
            "Tudo da esquerda, com ou sem par",
            "Só as linhas com par nas duas",
            "Tudo da direita, com ou sem par",
          ]),
          cards("Qual é a tabela da esquerda?", [
            "A do FROM",
            "A do JOIN",
            "A menor",
          ]),
          cards("O que aparece quando não há par?", ["NULL", "0", "Erro"]),
          list("Todos os alunos, mesmo sem turma. Qual usar?", [
            "aluno LEFT JOIN turma",
            "aluno INNER JOIN turma",
            "aluno RIGHT JOIN turma",
          ]),
          cards(
            "O que aparece?\nTabela aluno\nnome | id_turma\nAna | 1\nLeo | NULL\n\nTabela turma\nid | sala\n1 | A\n\nSELECT nome, sala FROM aluno\nLEFT JOIN turma\nON id_turma = turma.id\nORDER BY nome;",
            ["Ana A, Leo NULL", "Ana A", "Leo NULL"],
          ),
          cards(
            "Quantas linhas aparecem?\nTabela c\nid | nome\n1 | Ana\n2 | Leo\n3 | Bia\n\nTabela ped\nnum | id_c\n10 | 1\n11 | 1\n\nSELECT * FROM c LEFT JOIN ped\nON ped.id_c = c.id;",
            ["4", "2", "3"],
          ),
          cards(
            "O que aparece?\nTabela c\nid | nome\n1 | Ana\n2 | Leo\n\nTabela ped\nnum | id_c\n10 | 1\n\nSELECT nome FROM c LEFT JOIN ped\nON ped.id_c = c.id\nWHERE num IS NULL;",
            ["Leo", "Ana", "Ana, Leo"],
          ),
          list("Para que serve LEFT JOIN com IS NULL?", [
            "Achar quem não tem par",
            "Apagar os vazios",
            "Contar as tabelas",
          ]),
          cards(
            "O que aparece?\nTabela aluno\nnome | id_turma\nAna | 1\n\nTabela turma\nid | sala\n1 | A\n2 | B\n\nSELECT sala FROM aluno\nRIGHT JOIN turma\nON id_turma = turma.id\nORDER BY sala;",
            ["A, B", "A", "B"],
          ),
          list("O MariaDB tem FULL OUTER JOIN?", [
            "Não, junta-se LEFT e RIGHT com UNION",
            "Sim, é o padrão quando se escreve JOIN",
            "Sim, mas só entre três tabelas",
          ]),
        ],
      },
      {
        title: "Juntar três tabelas",
        summary: [
          "Em N:N, passe pela tabela do meio: aluno → matricula → disciplina.",
          "Um JOIN de cada vez, cada um com o seu ON.",
          "Apelidos deixam curto: FROM aluno a JOIN matricula m.",
        ],
        questions: [
          cards(
            "Aluno e disciplina são N:N. Quantos JOIN para juntar os nomes?",
            ["2", "1", "3"],
          ),
          cards("Qual tabela fica no meio?", [
            "matricula",
            "aluno",
            "disciplina",
          ]),
          cards(
            "Complete a consulta.\nSELECT a.nome, d.nome\nFROM aluno a\nJOIN matricula m ON m.id_a = a.id\nJOIN disciplina d ______ m.id_d = d.id;",
            ["ON", "AND", "WHERE"],
          ),
          cards(
            "O que aparece?\nTabela a\nid | nome\n1 | Ana\n2 | Leo\n\nTabela m\nid_a | id_d\n1 | 7\n2 | 8\n\nTabela d\nid | disc\n7 | Web\n8 | BD\n\nSELECT disc FROM a\nJOIN m ON m.id_a = a.id\nJOIN d ON d.id = m.id_d\nWHERE nome = 'Leo';",
            ["BD", "Web", "Web, BD"],
          ),
          cards(
            "Quantas linhas aparecem?\nTabela a\nid | nome\n1 | Ana\n2 | Leo\n\nTabela m\nid_a | id_d\n1 | 7\n1 | 8\n2 | 7\n\nTabela d\nid | disc\n7 | Web\n8 | BD\n\nSELECT nome, disc FROM a\nJOIN m ON m.id_a = a.id\nJOIN d ON d.id = m.id_d;",
            ["3", "2", "4"],
          ),
          list("Pedido, item e produto. Qual é o caminho?", [
            "pedido → item → produto",
            "pedido → produto → item",
            "item → pedido → item",
          ]),
          list("Aluno sem matrícula deve aparecer. O que usar?", [
            "LEFT JOIN nos dois",
            "INNER JOIN nos dois",
            "Só ORDER BY",
          ]),
          list("O resultado veio com linhas demais. O que conferir?", [
            "Os ON de cada JOIN",
            "A cor da tabela",
            "O tamanho da tela",
          ]),
          list("Em FROM aluno a, o que é o a?", [
            "Apelido da tabela",
            "Uma coluna de aluno",
            "Um filtro de linhas",
          ]),
          cards(
            "Cliente, pedido e cidade do cliente. Quantas tabelas, se cidade é separada?",
            ["3", "2", "1"],
          ),
        ],
      },
      {
        title: "Praticar JOIN",
        summary: [
          "Pergunte: preciso de dados de quais tabelas? Como se ligam? Quero os sem par?",
          "Comece com SELECT * e poucos dados. Depois escolha as colunas.",
          "Confira a contagem de linhas.",
        ],
        questions: [
          list("O que decidir primeiro?", [
            "Quais tabelas têm os dados",
            "Qual será o nome do arquivo",
            "Quantas linhas vão aparecer",
          ]),
          cards("Listar só alunos com turma. Qual usar?", [
            "INNER JOIN",
            "LEFT JOIN",
            "Nenhum",
          ]),
          list("Listar todas as turmas, até as vazias. Qual usar?", [
            "turma LEFT JOIN aluno",
            "turma INNER JOIN aluno",
            "aluno LEFT JOIN turma",
          ]),
          cards(
            "O que aparece?\nTabela prod\nnome | id_cat\nLápis | 1\nSuco | 2\nCaneta | 1\n\nTabela cat\nid | tipo\n1 | Papelaria\n2 | Bebida\n\nSELECT nome FROM prod\nJOIN cat ON id_cat = cat.id\nWHERE tipo = 'Papelaria'\nORDER BY nome;",
            ["Caneta, Lápis", "Suco", "Lápis, Suco"],
          ),
          list(
            "O que aparece?\nTabela prod\nnome | id_cat\nSuco | 2\n\nTabela cat\nid | tipo\n1 | Papelaria\n2 | Bebida\n\nSELECT tipo FROM cat\nLEFT JOIN prod ON id_cat = cat.id\nWHERE nome IS NULL;",
            ["Papelaria", "Bebida", "Papelaria, Bebida"],
          ),
          cards(
            "O que falta para ligar cada aluno à sua turma?\nSELECT * FROM aluno\nJOIN turma;",
            ["O ON", "O FROM", "O WHERE"],
          ),
          list(
            "O resultado vem trocado. O que corrigir?\nSELECT nome FROM aluno\nJOIN turma ON aluno.id = turma.id;",
            [
              "A ligação deve usar id_turma",
              "Trocar JOIN por LEFT JOIN",
              "Tirar o id da tabela turma",
            ],
          ),
          list("Produtos nunca vendidos. Qual ideia usar?", [
            "LEFT JOIN com IS NULL",
            "INNER JOIN com COUNT",
            "ORDER BY venda",
          ]),
          cards(
            "O que aparece?\nTabela a\nnome | id_t\nAna | 1\nLeo | 1\nBia | 2\n\nTabela t\nid | sala\n1 | X\n2 | Y\n\nSELECT nome FROM a\nJOIN t ON id_t = t.id\nWHERE sala = 'X' ORDER BY nome;",
            ["Ana, Leo", "Bia", "Ana, Bia"],
          ),
          list("Usou INNER e sumiram clientes. O que aconteceu?", [
            "Eles não tinham par na outra tabela",
            "Foram apagados do banco pelo JOIN",
            "O banco está cheio e cortou linhas",
          ]),
        ],
      },
    ],
  },
  {
    title: "Unidade 16 · Funções de resumo",
    description: "Aulas 51 e 52",
    goal: "Contar, somar e calcular médias, máximos e mínimos.",
    lessons: [
      {
        title: "COUNT",
        summary: [
          "COUNT(*) conta as linhas. COUNT(coluna) ignora os NULL.",
          "COUNT(DISTINCT coluna) conta valores diferentes.",
          "O WHERE filtra antes de contar.",
        ],
        questions: [
          cards("O que COUNT(*) faz?", [
            "Conta as linhas",
            "Soma os valores",
            "Conta as colunas",
          ]),
          cards("COUNT(telefone) conta os NULL?", [
            "Não",
            "Sim",
            "Só o primeiro",
          ]),
          list("Quantos alunos há na turma A?", [
            "SELECT COUNT(*) FROM aluno WHERE turma = 'A';",
            "SELECT SUM(turma) FROM aluno WHERE 'A';",
            "COUNT aluno WHERE turma = 'A';",
          ]),
          cards(
            "O que aparece?\nTabela a\nnome | nota\nAna | 8\nLeo | 5\nBia | 9\n\nSELECT COUNT(*) FROM a\nWHERE nota >= 6;",
            ["2", "3", "17"],
          ),
          cards(
            "O que aparece?\nTabela a\nnome | tel\nAna | 9911\nLeo | NULL\nBia | 9922\n\nSELECT COUNT(tel) FROM a;",
            ["2", "3", "1"],
          ),
          cards(
            "O que aparece?\nTabela a\nnome | tel\nAna | 9911\nLeo | NULL\nBia | 9922\n\nSELECT COUNT(*) FROM a;",
            ["3", "2", "1"],
          ),
          cards(
            "O que aparece?\nTabela a\nnome | cidade\nAna | Sobral\nLeo | Crato\nBia | Sobral\n\nSELECT COUNT(DISTINCT cidade)\nFROM a;",
            ["2", "3", "1"],
          ),
          cards("COUNT em tabela vazia dá quanto?", ["0", "NULL", "1"]),
          cards("Quantas linhas o resultado de SELECT COUNT(*) tem?", [
            "1",
            "Uma por registro",
            "Nenhuma",
          ]),
          list('"Quantos produtos acabaram?" Qual filtro usar?', [
            "WHERE estoque = 0",
            "WHERE estoque IS NULL",
            "WHERE COUNT = 0",
          ]),
        ],
      },
      {
        title: "SUM e AVG",
        summary: [
          "SUM(coluna): soma. AVG(coluna): média. As duas ignoram NULL.",
          "Dá para somar contas: SUM(preco * qtd).",
          "ROUND(valor, 2) arredonda para 2 casas.",
        ],
        questions: [
          cards("Qual função soma?", ["SUM", "COUNT", "AVG"]),
          cards("Qual função calcula a média?", ["AVG", "SUM", "MED"]),
          cards(
            "O que aparece?\nTabela v\nvalor\n10\n20\n30\n\nSELECT SUM(valor) FROM v;",
            ["60", "3", "20"],
          ),
          cards(
            "O que aparece?\nTabela v\nvalor\n10\n20\n30\n\nSELECT AVG(valor) FROM v;",
            ["20", "60", "3"],
          ),
          cards(
            "O que aparece?\nTabela a\nnome | nota\nAna | 8\nLeo | NULL\nBia | 6\n\nSELECT AVG(nota) FROM a;",
            ["7", "4.67", "14"],
          ),
          cards(
            "O que aparece?\nTabela i\npreco | qtd\n5 | 2\n10 | 3\n\nSELECT SUM(preco * qtd) FROM i;",
            ["40", "75", "20"],
          ),
          cards("O que ROUND(7.456, 2) devolve?", ["7.46", "7.45", "7"]),
          list("Total vendido em março. O que usar?", [
            "SUM com WHERE no mês",
            "COUNT com ORDER BY",
            "AVG sem filtro",
          ]),
          cards(
            "O que aparece?\nTabela v\ntipo | valor\nA | 10\nB | 50\nA | 30\n\nSELECT SUM(valor) FROM v\nWHERE tipo = 'A';",
            ["40", "90", "50"],
          ),
          list(
            "AVG de notas, com zero lançado para quem faltou. O que ocorre?",
            ["O zero entra na média", "O zero é ignorado", "Dá erro"],
          ),
        ],
      },
      {
        title: "MAX e MIN",
        summary: [
          "MAX: maior valor. MIN: menor. Funcionam com número, data e texto.",
          "MAX(data) é a mais recente.",
          "Para saber quem tem o maior valor, use ORDER BY com LIMIT ou uma subconsulta.",
        ],
        questions: [
          cards("Qual função dá o maior valor?", ["MAX", "TOP", "SUM"]),
          cards("Qual função dá o menor valor?", ["MIN", "LOW", "AVG"]),
          cards(
            "O que aparece?\nTabela p\nnome | preco\nLápis | 2\nMochila | 90\nRégua | 5\n\nSELECT MAX(preco) FROM p;",
            ["90", "Mochila", "97"],
          ),
          cards(
            "O que aparece?\nTabela p\nnome | preco\nLápis | 2\nMochila | 90\nRégua | 5\n\nSELECT MIN(preco) FROM p;",
            ["2", "Lápis", "5"],
          ),
          list("O que MAX(data_venda) mostra?", [
            "A venda mais recente",
            "A primeira venda",
            "A venda mais cara",
          ]),
          list("O que MIN(nascimento) mostra?", [
            "A data do mais velho",
            "A data do mais novo",
            "O nome do mais novo",
          ]),
          cards(
            "O que aparece?\nTabela p\nnome | preco\nLápis | 2\nMochila | 90\n\nSELECT nome FROM p WHERE preco =\n(SELECT MAX(preco) FROM p);",
            ["Mochila", "90", "Lápis"],
          ),
          cards(
            "O que aparece?\nTabela p\nnome | preco\nLápis | 2\nMochila | 90\nRégua | 5\n\nSELECT MAX(preco) - MIN(preco)\nFROM p;",
            ["88", "92", "85"],
          ),
          cards(
            "O que aparece?\nTabela a\nnome\nLeo\nAna\nBia\n\nSELECT MIN(nome) FROM a;",
            ["Ana", "Leo", "Bia"],
          ),
          cards("Dois produtos têm o maior preço. O que LIMIT 1 mostra?", [
            "Só um deles",
            "Os dois",
            "Nenhum",
          ]),
        ],
      },
      {
        title: "Funções juntas e com filtro",
        summary: [
          "Dá para usar várias: SELECT COUNT(*), AVG(nota) FROM aluno;",
          "WHERE não aceita função de resumo: isso é papel do HAVING.",
          "Leia a pergunta e escolha: quantos? COUNT. Quanto no total? SUM. Em média? AVG.",
        ],
        questions: [
          cards('"Quantos?" pede qual função?', ["COUNT", "SUM", "MAX"]),
          cards('"Qual o total em reais?" pede qual função?', [
            "SUM",
            "COUNT",
            "MIN",
          ]),
          cards('"Em média?" pede qual função?', ["AVG", "MAX", "COUNT"]),
          cards(
            "O que aparece?\nTabela a\nnota\n6\n8\n10\n\nSELECT COUNT(*), AVG(nota) FROM a;",
            ["3 8", "8 3", "24 8"],
          ),
          cards(
            "O que aparece?\nTabela a\nnota\n6\n8\n10\n\nSELECT MIN(nota), MAX(nota)\nFROM a;",
            ["6 10", "10 6", "6 8"],
          ),
          list(
            "O que está errado?\nSELECT nome FROM aluno\nWHERE nota > AVG(nota);",
            [
              "WHERE não aceita AVG direto",
              "Falta o SUM antes do AVG",
              "nota deveria estar entre aspas",
            ],
          ),
          cards(
            "O que aparece?\nTabela a\nnome | nota\nAna | 4\nLeo | 8\nBia | 9\n\nSELECT nome FROM a WHERE nota <\n(SELECT AVG(nota) FROM a);",
            ["Ana", "Leo, Bia", "Ana, Leo"],
          ),
          cards("Uma consulta dentro de outra é o quê?", [
            "Subconsulta",
            "Superconsulta",
            "Transação",
          ]),
          cards("Notas: soma 45, com 5 alunos. Qual é o AVG?", [
            "9",
            "45",
            "5",
          ]),
          list("Faturamento, número de vendas e maior venda. Quais funções?", [
            "SUM, COUNT e MAX",
            "AVG, MIN e SUM",
            "COUNT, COUNT e AVG",
          ]),
        ],
      },
    ],
  },
  {
    title: "Unidade 17 · GROUP BY e HAVING",
    description: "Aulas 53 a 57",
    goal: "Resumir por grupos e filtrar os grupos.",
    lessons: [
      {
        title: "GROUP BY",
        summary: [
          "GROUP BY junta linhas com o mesmo valor e calcula por grupo.",
          '"Por turma", "por cidade", "de cada" costumam pedir GROUP BY.',
          "O resultado tem uma linha por grupo.",
        ],
        questions: [
          cards("O que o GROUP BY faz?", [
            "Resume por grupo",
            "Ordena os grupos",
            "Apaga repetidos",
          ]),
          list("Qual frase pede GROUP BY?", [
            "Quantos alunos por turma?",
            "Quem é o aluno 5?",
            "Qual é o maior preço?",
          ]),
          cards("Quantas linhas o resultado tem?", [
            "Uma por grupo",
            "Uma por registro",
            "Sempre uma",
          ]),
          cards(
            "O que aparece?\nTabela a\nnome | turma\nAna | A\nLeo | B\nBia | A\n\nSELECT turma, COUNT(*) FROM a\nGROUP BY turma ORDER BY turma;",
            ["A 2, B 1", "A 1, B 2", "A 3"],
          ),
          cards(
            "Quantas linhas aparecem?\nTabela a\nnome | cidade\nAna | Sobral\nLeo | Crato\nBia | Sobral\nEdu | Icó\n\nSELECT cidade, COUNT(*) FROM a\nGROUP BY cidade;",
            ["3", "4", "2"],
          ),
          cards(
            "Complete a consulta.\nSELECT turma, COUNT(*)\nFROM aluno\n______ turma;",
            ["GROUP BY", "ORDER IN", "HAVING"],
          ),
          list("Onde fica o GROUP BY?", [
            "Depois do WHERE",
            "Antes do FROM",
            "Depois do ORDER BY",
          ]),
          cards(
            "O que aparece?\nTabela v\ndia | valor\nseg | 10\nter | 5\nseg | 20\n\nSELECT SUM(valor) FROM v\nWHERE dia = 'seg'\nGROUP BY dia;",
            ["30", "35", "10"],
          ),
          list("Vendas por mês e por loja. Como agrupar?", [
            "GROUP BY mes, loja",
            "GROUP BY mes AND loja",
            "GROUP BY vendas",
          ]),
          list("Sem GROUP BY, SELECT turma, COUNT(*) é arriscado por quê?", [
            "Mistura turma com o total geral",
            "Apaga as turmas da tabela",
            "Ordena as turmas ao contrário",
          ]),
        ],
      },
      {
        title: "Agrupar com SUM, AVG, MAX e MIN",
        summary: [
          "Cada função é calculada dentro do grupo.",
          "Coluna no SELECT: ou está no GROUP BY, ou em uma função.",
          "Ordene pelo resumo: ORDER BY COUNT(*) DESC.",
        ],
        questions: [
          cards(
            "O que aparece?\nTabela v\nloja | valor\nX | 10\nY | 5\nX | 30\n\nSELECT loja, SUM(valor) FROM v\nGROUP BY loja ORDER BY loja;",
            ["X 40, Y 5", "X 10, Y 5", "X 45"],
          ),
          cards(
            "O que aparece?\nTabela a\nturma | nota\nA | 6\nA | 8\nB | 9\n\nSELECT turma, AVG(nota) FROM a\nGROUP BY turma ORDER BY turma;",
            ["A 7, B 9", "A 14, B 9", "A 8, B 9"],
          ),
          cards(
            "O que aparece?\nTabela a\nturma | nota\nA | 6\nA | 8\nB | 9\n\nSELECT turma, MAX(nota) FROM a\nGROUP BY turma ORDER BY turma;",
            ["A 8, B 9", "A 6, B 9", "B 9"],
          ),
          cards(
            "O que aparece?\nTabela v\nvend | valor\nAna | 10\nLeo | 50\nAna | 20\n\nSELECT vend FROM v\nGROUP BY vend\nORDER BY SUM(valor) DESC LIMIT 1;",
            ["Leo", "Ana", "50"],
          ),
          list("Média de nota por turma. Qual usar?", [
            "AVG(nota) com GROUP BY turma",
            "AVG(turma) com GROUP BY nota",
            "SUM(nota) com ORDER BY turma",
          ]),
          list(
            "Por que a coluna nome não é confiável aqui?\nSELECT turma, nome, COUNT(*)\nFROM aluno GROUP BY turma;",
            [
              "Não está no grupo nem em função",
              "Falta um WHERE antes do grupo",
              "turma não pode ser agrupada",
            ],
          ),
          list("A turma com mais alunos primeiro. O que usar?", [
            "ORDER BY COUNT(*) DESC",
            "ORDER BY turma DESC",
            "LIMIT COUNT(*) DESC",
          ]),
          cards("O preço mais barato de cada categoria. Qual função?", [
            "MIN",
            "AVG",
            "COUNT",
          ]),
          cards(
            "O que aparece?\nTabela v\ndia | valor\n1 | 10\n1 | 10\n2 | 40\n\nSELECT dia, COUNT(*), SUM(valor)\nFROM v GROUP BY dia ORDER BY dia;",
            ["1 2 20, 2 1 40", "1 1 10, 2 1 40", "1 2 60"],
          ),
          list("GROUP BY sem função de resumo faz o quê?", [
            "Mostra cada valor uma vez",
            "Dá erro em todos os bancos",
            "Soma todas as colunas",
          ]),
        ],
      },
      {
        title: "HAVING",
        summary: [
          "HAVING filtra os grupos, depois do GROUP BY.",
          "Aceita funções: HAVING COUNT(*) > 5.",
          "WHERE filtra linhas, HAVING filtra grupos.",
        ],
        questions: [
          cards("O que o HAVING filtra?", ["Grupos", "Linhas", "Colunas"]),
          list("Onde fica o HAVING?", [
            "Depois do GROUP BY",
            "Antes do WHERE",
            "Depois do LIMIT",
          ]),
          list("Turmas com mais de 30 alunos. Qual usar?", [
            "HAVING COUNT(*) > 30",
            "WHERE COUNT(*) > 30",
            "GROUP BY > 30",
          ]),
          cards(
            "O que aparece?\nTabela a\nnome | turma\nAna | A\nLeo | B\nBia | A\n\nSELECT turma FROM a\nGROUP BY turma\nHAVING COUNT(*) > 1;",
            ["A", "B", "A, B"],
          ),
          cards(
            "O que aparece?\nTabela v\nloja | valor\nX | 10\nY | 5\nX | 30\n\nSELECT loja FROM v\nGROUP BY loja\nHAVING SUM(valor) < 20;",
            ["Y", "X", "X, Y"],
          ),
          cards(
            "O que aparece?\nTabela a\nturma | nota\nA | 5\nA | 6\nB | 9\n\nSELECT turma FROM a\nGROUP BY turma\nHAVING AVG(nota) >= 7;",
            ["B", "A", "A, B"],
          ),
          cards(
            "Quantas linhas aparecem?\nTabela a\nnome | turma\nAna | A\nLeo | B\nBia | C\n\nSELECT turma FROM a\nGROUP BY turma\nHAVING COUNT(*) > 1;",
            ["0", "3", "1"],
          ),
          cards(
            "Complete a consulta.\nSELECT cidade, COUNT(*)\nFROM cliente\nGROUP BY cidade\n______ COUNT(*) >= 10;",
            ["HAVING", "WHERE", "AND"],
          ),
          list("Achar e-mails repetidos. Qual ideia?", [
            "GROUP BY email HAVING COUNT(*) > 1",
            "WHERE email = email AND COUNT(*) > 1",
            "ORDER BY email LIMIT COUNT(*) > 1",
          ]),
          cards("HAVING costuma vir junto com qual?", [
            "GROUP BY",
            "INSERT",
            "DROP",
          ]),
        ],
      },
      {
        title: "WHERE ou HAVING?",
        summary: [
          "WHERE: antes de agrupar, sem função. HAVING: depois, com função.",
          "Dá para usar os dois na mesma consulta.",
          "Ordem: FROM, WHERE, GROUP BY, HAVING, SELECT, ORDER BY, LIMIT.",
        ],
        questions: [
          cards("Só notas acima de 5, antes de agrupar. Qual usar?", [
            "WHERE",
            "HAVING",
            "LIMIT",
          ]),
          cards("Só grupos com soma acima de 100. Qual usar?", [
            "HAVING",
            "WHERE",
            "LIMIT",
          ]),
          cards("Qual roda primeiro?", ["WHERE", "HAVING", "ORDER BY"]),
          list(
            "O que está errado?\nSELECT turma FROM aluno\nWHERE COUNT(*) > 5\nGROUP BY turma;",
            [
              "COUNT deve ir no HAVING",
              "Falta o ORDER BY no fim",
              "Falta o SUM antes do COUNT",
            ],
          ),
          cards(
            "O que aparece?\nTabela v\nloja | ano | valor\nX | 2026 | 90\nX | 2027 | 20\nY | 2027 | 60\n\nSELECT loja FROM v\nWHERE ano = 2027\nGROUP BY loja\nHAVING SUM(valor) > 50;",
            ["Y", "X", "X, Y"],
          ),
          cards(
            "Clientes do Ceará com mais de 3 pedidos. O que vai no WHERE?",
            ["O estado", "A contagem", "Nada"],
          ),
          cards(
            "Clientes do Ceará com mais de 3 pedidos. O que vai no HAVING?",
            ["A contagem", "O estado", "O nome"],
          ),
          list("Qual ordem está certa?", [
            "WHERE, GROUP BY, HAVING",
            "HAVING, GROUP BY, WHERE",
            "GROUP BY, WHERE, HAVING",
          ]),
          list("Por que filtrar no WHERE quando possível?", [
            "Menos linhas para agrupar",
            "O HAVING apaga os grupos",
            "O WHERE ordena as linhas",
          ]),
          cards(
            "O que aparece?\nTabela a\nturma | nota\nA | 2\nA | 8\nB | 7\n\nSELECT turma, COUNT(*) FROM a\nWHERE nota >= 6\nGROUP BY turma ORDER BY turma;",
            ["A 1, B 1", "A 2, B 1", "A 1"],
          ),
        ],
      },
      {
        title: "Praticar resumos com JOIN",
        summary: [
          "Junte primeiro, agrupe depois.",
          "Para contar zero, use LEFT JOIN e COUNT(coluna da direita).",
          "COUNT(*) com LEFT JOIN conta 1 mesmo sem par.",
        ],
        questions: [
          cards("Alunos por nome da turma. O que é preciso?", [
            "JOIN e GROUP BY",
            "Só ORDER BY",
            "Só DISTINCT",
          ]),
          cards(
            "O que aparece?\nTabela a\nnome | id_t\nAna | 1\nLeo | 1\nBia | 2\n\nTabela t\nid | sala\n1 | X\n2 | Y\n\nSELECT sala, COUNT(*) FROM a\nJOIN t ON id_t = t.id\nGROUP BY sala ORDER BY sala;",
            ["X 2, Y 1", "X 1, Y 2", "X 3"],
          ),
          cards(
            "O que aparece?\nTabela c\nid | nome\n1 | Ana\n2 | Leo\n\nTabela ped\nnum | id_c\n10 | 1\n11 | 1\n\nSELECT nome, COUNT(num) FROM c\nLEFT JOIN ped ON id_c = c.id\nGROUP BY nome ORDER BY nome;",
            ["Ana 2, Leo 0", "Ana 2, Leo 1", "Ana 2"],
          ),
          cards(
            "E com COUNT(*) no lugar de COUNT(num), o que Leo, sem pedido, mostraria?",
            ["1", "0", "NULL"],
          ),
          cards(
            "O que aparece?\nTabela c\nid | nome\n1 | Ana\n2 | Leo\n\nTabela ped\nid_c | valor\n1 | 30\n2 | 50\n1 | 40\n\nSELECT nome FROM c\nJOIN ped ON id_c = c.id\nGROUP BY nome\nHAVING SUM(valor) > 60;",
            ["Ana", "Leo", "Ana, Leo"],
          ),
          list("Turmas sem alunos devem aparecer com 0. Qual JOIN?", [
            "turma LEFT JOIN aluno",
            "turma INNER JOIN aluno",
            "aluno INNER JOIN turma",
          ]),
          list("Total gasto por cliente. Qual função e grupo?", [
            "SUM(valor), por cliente",
            "COUNT(valor), por dia",
            "MAX(cliente), por valor",
          ]),
          list("Categoria com mais produtos. Quais partes usar?", [
            "JOIN, GROUP BY, ORDER BY, LIMIT",
            "WHERE, LIMIT, INSERT, DISTINCT",
            "UPDATE, GROUP BY, DROP, LIMIT",
          ]),
          list("Dois clientes se chamam Ana. Por que agrupar também pelo id?", [
            "Para não misturar as duas",
            "Para ordenar por idade",
            "Para apagar uma delas",
          ]),
          list("O relatório soma o dobro do certo. O que suspeitar?", [
            "JOIN que repete linhas",
            "Falta de ORDER BY",
            "Nome muito longo",
          ]),
        ],
      },
    ],
  },
  {
    title: "Unidade 18 · Consultas complexas",
    description: "Aulas 58 a 60",
    goal: "Combinar DISTINCT, aliases, JOIN e entender como o banco executa.",
    lessons: [
      {
        title: "DISTINCT",
        summary: [
          "DISTINCT tira linhas repetidas do resultado.",
          "Vale para o conjunto de colunas do SELECT.",
          "Não apaga nada da tabela.",
        ],
        questions: [
          list("Para que serve o DISTINCT?", [
            "Tirar repetidos do resultado",
            "Apagar linhas repetidas da tabela",
            "Ordenar o resultado",
          ]),
          list(
            "O que aparece?\nTabela a\nnome | cidade\nAna | Sobral\nLeo | Crato\nBia | Sobral\n\nSELECT DISTINCT cidade FROM a\nORDER BY cidade;",
            ["Crato, Sobral", "Crato, Sobral, Sobral", "Sobral"],
          ),
          cards(
            "Quantas linhas aparecem?\nTabela v\nloja | dia\nX | 1\nX | 1\nX | 2\n\nSELECT DISTINCT loja, dia FROM v;",
            ["2", "1", "3"],
          ),
          cards(
            "Quantas linhas aparecem?\nTabela v\nloja | dia\nX | 1\nX | 1\nX | 2\n\nSELECT DISTINCT loja FROM v;",
            ["1", "2", "3"],
          ),
          list("Onde fica o DISTINCT?", [
            "Logo depois do SELECT",
            "No fim, depois do LIMIT",
            "Logo depois do WHERE",
          ]),
          list("Quais cidades têm clientes, sem repetir?", [
            "SELECT DISTINCT cidade FROM cliente;",
            "SELECT cidade DISTINCT FROM cliente;",
            "DISTINCT cidade IN cliente;",
          ]),
          list("SELECT DISTINCT id, nome tira muita repetição?", [
            "Não, o id já é único",
            "Sim, junta os nomes",
            "Sim, sempre",
          ]),
          cards("O DISTINCT muda a tabela?", ["Não", "Sim", "Só com COMMIT"]),
          list(
            "Usou DISTINCT para esconder linhas dobradas de um JOIN errado. O que é melhor?",
            [
              "Corrigir a ligação do JOIN",
              "Pôr mais um DISTINCT",
              "Apagar a tabela",
            ],
          ),
          list("Contar cidades diferentes. Qual usar?", [
            "COUNT(DISTINCT cidade)",
            "DISTINCT COUNT(cidade)",
            "COUNT(cidade)",
          ]),
        ],
      },
      {
        title: "Aliases (apelidos)",
        summary: [
          "AS dá um apelido à coluna: AVG(nota) AS media.",
          "Tabela também: FROM aluno AS a, ou só aluno a.",
          "O apelido vale só na consulta. Com espaço, use aspas ou crase.",
        ],
        questions: [
          cards("Qual palavra cria um apelido?", ["AS", "IS", "TO"]),
          list("O que é o alias?", [
            "Nome temporário na consulta",
            "Novo nome da tabela no banco",
            "Senha da coluna",
          ]),
          cards(
            "Como a coluna aparece?\nSELECT AVG(nota) AS media\nFROM aluno;",
            ["media", "AVG(nota)", "nota"],
          ),
          cards("Dá para usar o apelido no ORDER BY?", [
            "Sim",
            "Não",
            "Só com aspas",
          ]),
          cards("Dá para usar o apelido da coluna no WHERE?", [
            "Não",
            "Sim",
            "Só em número",
          ]),
          cards("Em aluno a, como chamar a coluna nome?", [
            "a.nome",
            "aluno a.nome",
            "nome.a",
          ]),
          list("Por que usar apelido em tabelas?", [
            "Deixa a consulta mais curta",
            "Muda o nome da tabela no banco",
            "Protege os dados com senha",
          ]),
          list("Qual está certo?", [
            "SELECT nome AS cliente FROM pessoa;",
            "SELECT nome LIKE cliente FROM pessoa;",
            "SELECT AS cliente nome FROM pessoa;",
          ]),
          cards(
            "O que aparece?\nTabela p\nnome | preco\nLápis | 2\nCola | 6\n\nSELECT nome, preco * 2 AS dobro\nFROM p ORDER BY dobro DESC;",
            ["Cola 12, Lápis 4", "Lápis 4, Cola 12", "Cola 6, Lápis 2"],
          ),
          list(
            "Funcionário e seu chefe estão na mesma tabela. O que permite juntar?",
            [
              "Dois apelidos para a tabela",
              "Dois bancos com a mesma tabela",
              "DISTINCT na coluna do chefe",
            ],
          ),
        ],
      },
      {
        title: "Montar consultas grandes",
        summary: [
          "Monte aos poucos: FROM e JOIN, depois WHERE, GROUP BY, HAVING, ORDER BY.",
          "Rode a cada passo.",
          "Quebre linhas e recue: facilita achar o erro.",
        ],
        questions: [
          cards("Por onde começar a montar?", [
            "FROM e JOIN",
            "HAVING",
            "LIMIT",
          ]),
          list(
            "O que aparece?\nTabela c\nid | nome\n1 | Ana\n2 | Leo\n\nTabela i\nid_c | prod\n1 | Suco\n1 | Suco\n2 | Bolo\n\nSELECT DISTINCT nome, prod FROM c\nJOIN i ON id_c = c.id\nORDER BY nome;",
            ["Ana Suco, Leo Bolo", "Ana Suco, Ana Suco, Leo Bolo", "Leo Bolo"],
          ),
          cards(
            "O que aparece?\nTabela c\nid | nome\n1 | Ana\n2 | Leo\n\nTabela i\nid_c | preco | qtd\n1 | 5 | 2\n2 | 3 | 1\n1 | 4 | 1\n\nSELECT nome,\nSUM(preco * qtd) AS total\nFROM c JOIN i ON id_c = c.id\nGROUP BY nome\nORDER BY total DESC;",
            ["Ana 14, Leo 3", "Leo 3, Ana 14", "Ana 9, Leo 3"],
          ),
          cards('Qual parte responde "de cada cliente"?', [
            "GROUP BY cliente",
            "ORDER BY cliente",
            "LIMIT cliente",
          ]),
          list('Qual parte responde "só os 3 maiores"?', [
            "ORDER BY ... DESC LIMIT 3",
            "HAVING COUNT(*) = 3 DESC",
            "WHERE valor = 3 LIMIT DESC",
          ]),
          list('Qual parte responde "acima de R$ 500 no total"?', [
            "HAVING SUM(valor) > 500",
            "WHERE valor > 500 SUM",
            "LIMIT 500 ORDER BY SUM",
          ]),
          list('Qual parte responde "só em 2027"?', [
            "WHERE YEAR(data) = 2027",
            "HAVING COUNT(2027) = 1",
            "GROUP BY YEAR(data), 2027",
          ]),
          list("A consulta grande deu erro. O que fazer?", [
            "Testar parte por parte",
            "Rodar de novo várias vezes",
            "Apagar o banco e recomeçar",
          ]),
          list("O que é uma VIEW?", [
            "Consulta salva com nome",
            "Imagem salva da tabela",
            "Usuário que só pode ver",
          ]),
          list("Quando criar uma VIEW ajuda?", [
            "Consulta usada com frequência",
            "Consulta feita uma vez",
            "Tabela vazia",
          ]),
        ],
      },
      {
        title: "Como o banco executa e o que é índice",
        summary: [
          "O SGBD analisa o comando, escolhe um plano e executa (processamento de consultas).",
          "Índice acelera a busca, como o de um livro. Mas ocupa espaço e atrasa INSERT.",
          "EXPLAIN mostra o plano. A PK já tem índice.",
        ],
        questions: [
          cards("O que o banco faz antes de executar?", [
            "Escolhe um plano",
            "Faz um backup",
            "Apaga o antigo",
          ]),
          list("O que é um índice?", [
            "Estrutura que acelera a busca",
            "Número de linhas da tabela",
            "Lista com o nome das tabelas",
          ]),
          list("O índice do livro ajuda como?", [
            "Vai direto à página",
            "Lê tudo do começo",
            "Conta as folhas",
          ]),
          list("Qual comando cria um índice?", [
            "CREATE INDEX idx_nome ON aluno (nome);",
            "CREATE TABLE INDEX aluno FOR (nome);",
            "ALTER INDEX aluno ADD COLUMN nome;",
          ]),
          cards("Qual comando mostra o plano?", ["EXPLAIN", "PLAN", "SHOW ME"]),
          cards("Qual coluna já tem índice?", [
            "A chave primária",
            "O nome",
            "Nenhuma",
          ]),
          list("Criar índice em todas as colunas é bom?", [
            "Não, ocupa espaço e atrasa a gravação",
            "Sim, tudo fica rápido, até o INSERT",
            "Sim, é o que o MariaDB já faz sozinho",
          ]),
          cards("Buscas por CPF estão lentas. O que testar?", [
            "Índice em cpf",
            "Mais colunas",
            "DISTINCT",
          ]),
          list("Sem índice, como o banco acha o nome?", [
            "Lê a tabela inteira",
            "Adivinha",
            "Pergunta ao usuário",
          ]),
          list("Consulta lenta: o que olhar primeiro?", [
            "O plano com EXPLAIN",
            "A cor do Workbench",
            "O nome do banco",
          ]),
        ],
      },
    ],
  },
  {
    title: "Unidade 19 · Projeto: do requisito ao modelo",
    description: "Aulas 61 a 68",
    goal: "Escolher um tema, levantar requisitos e criar o modelo no brModelo.",
    lessons: [
      {
        title: "Escolher o tema e os requisitos",
        summary: [
          "Bom tema: conhecido, de tamanho possível e com dados reais. Exemplos: biblioteca, cantina, oficina.",
          "Requisito de dados: o que guardar. De consulta: o que responder.",
          'Escreva as regras: "um aluno pega até 3 livros".',
        ],
        questions: [
          list("Qual tema é viável para a turma?", [
            "Controle da biblioteca da escola",
            "Banco de dados do mundo todo",
            "Sistema do Banco Central",
          ]),
          list("O que é um requisito de dados?", [
            "O que o banco precisa guardar",
            "A cor e a letra das telas",
            "O preço do servidor usado",
          ]),
          list('"Quais livros estão atrasados?" é o quê?', [
            "Requisito de consulta",
            "Entidade do modelo",
            "Requisito de tela",
          ]),
          cards('"Um aluno pega até 3 livros." é o quê?', [
            "Regra de negócio",
            "Consulta",
            "Atributo",
          ]),
          list("Como descobrir os requisitos?", [
            "Conversar com quem usa",
            "Copiar de outro site",
            "Esperar o projeto acabar",
          ]),
          list("O tema é grande demais. O que fazer?", [
            "Escolher uma parte",
            "Fazer tudo sem testar",
            "Desistir",
          ]),
          list("O que o documento de requisitos traz?", [
            "Objetivo, dados, regras e consultas",
            "Nome do grupo, capa e agradecimentos",
            "Só os comandos SQL já prontos",
          ]),
          list("Fichas de papel da cantina ajudam em quê?", [
            "Mostrar os dados usados hoje",
            "Ensinar a escrever comandos SQL",
            "Decorar a capa do projeto",
          ]),
          list("Usar CPF real dos colegas no projeto é boa ideia?", [
            "Não, use dados fictícios",
            "Sim, fica mais real",
            "Sim, com o nome",
          ]),
          list("Quem confere se os requisitos estão certos?", [
            "Quem vai usar o sistema",
            "Só quem programou",
            "O próprio SGBD",
          ]),
        ],
      },
      {
        title: "Dos requisitos ao conceitual",
        summary: [
          "Substantivo vira entidade ou atributo. Verbo vira relacionamento.",
          "Regra de quantidade vira cardinalidade.",
          "Mostre o desenho e leia em voz alta com o usuário.",
        ],
        questions: [
          cards('"O leitor empresta livros." Qual é o relacionamento?', [
            "empresta",
            "leitor",
            "livros",
          ]),
          cards('"Cada livro tem título e ano." O que são título e ano?', [
            "Atributos",
            "Entidades",
            "Relacionamentos",
          ]),
          cards(
            '"Um livro pode ter vários autores." E o autor, vários livros. Qual é?',
            ["N:N", "1:N", "1:1"],
          ),
          cards('"Cada empréstimo é de um só leitor." O que isso define?', [
            "Cardinalidade",
            "Tipo de dado",
            "Senha",
          ]),
          cards("Data do empréstimo pertence a quê?", [
            "Ao empréstimo",
            "Ao livro",
            "Ao leitor",
          ]),
          list("Há 3 exemplares do mesmo livro. O que pode ser preciso?", [
            "Entidade Exemplar",
            "Três livros com nomes iguais",
            "Apagar dois",
          ]),
          list("Um requisito não aparece no desenho. O que fazer?", [
            "Completar o modelo",
            "Apagar o requisito",
            "Seguir assim",
          ]),
          list("Qual pergunta testa o modelo?", [
            "Dá para responder às consultas pedidas?",
            "As linhas do desenho estão bem retas?",
            "O desenho cabe em meia página?",
          ]),
          list("Entidade sem relacionamento com nada. O que verificar?", [
            "Se falta ligação ou se ela é necessária",
            "Se o nome dela está em letra maiúscula",
            "Se ela tem pelo menos dez atributos",
          ]),
          list("Quem deve entender o conceitual?", [
            "O cliente e a equipe",
            "Só quem administra o banco",
            "Só o professor da turma",
          ]),
        ],
      },
      {
        title: "Criar o modelo lógico do projeto",
        summary: [
          "Converta no brModelo e confira tabela por tabela.",
          "Cheque: PK em todas, FK no lado certo, tabela no meio do N:N, tipos.",
          "Combine um padrão de nomes.",
        ],
        questions: [
          cards("Qual tabela nasce de Livro N:N Autor?", [
            "livro_autor",
            "livro2",
            "autor_final",
          ]),
          cards("Leitor 1:N Empréstimo. Onde fica a FK?", [
            "Em emprestimo",
            "Em leitor",
            "Em livro",
          ]),
          cards("Uma tabela ficou sem PK. O que fazer?", [
            "Definir uma",
            "Deixar assim",
            "Apagar a tabela",
          ]),
          list("Qual padrão é bom para FKs?", [
            "id_leitor, id_livro",
            "fk1, fk2 e fk3",
            "chave, chave2",
          ]),
          cards("Qual tipo usar em data_devolucao?", [
            "DATE",
            "VARCHAR(10)",
            "INT",
          ]),
          list("data_devolucao pode ficar vazia?", [
            "Sim, até o livro voltar",
            "Não, data nunca fica vazia",
            "Não, porque é a chave",
          ]),
          cards(
            "Qual tabela está errada?\nlivro(id, titulo, ano)\nlivro_autor(id_livro, id_autor)\nleitor(id, nome, livro1, livro2)",
            ["leitor", "livro", "livro_autor"],
          ),
          cards("O ISBN tem 13 dígitos. Qual tipo?", [
            "CHAR(13)",
            "INT",
            "DATE",
          ]),
          list('A conversão criou "Relação_1". O que fazer?', [
            "Dar um nome com sentido",
            "Deixar o nome automático",
            "Apagar a relação",
          ]),
          list("Quem confere o modelo do grupo?", [
            "Outro grupo e o professor",
            "Só quem desenhou o modelo",
            "O brModelo, sem ajuda",
          ]),
        ],
      },
      {
        title: "Revisar antes de criar",
        summary: [
          "Passe as formas normais em cada tabela.",
          "Simule: escreva 3 linhas de cada tabela no papel e tente responder às consultas.",
          "Corrigir agora é bem mais barato.",
        ],
        questions: [
          list("O que simular no papel?", [
            "Algumas linhas de cada tabela",
            "As cores da tela de login",
            "O logotipo do sistema",
          ]),
          cards("autor aparece como texto repetido em livro. O que revisar?", [
            "Normalização",
            "Backup",
            "Índice",
          ]),
          list("Não dá para saber quem está com o livro. O que falta?", [
            "A ligação com leitor",
            "Mais livros no cadastro",
            "Um ORDER BY no título",
          ]),
          list("O que conferir em cada FK?", [
            "Se aponta para uma PK do mesmo tipo",
            "Se o nome dela tem até dez letras",
            "Se ela é a primeira coluna da tabela",
          ]),
          cards('Telefone do leitor: "9911, 9922". Qual forma foi quebrada?', [
            "1FN",
            "2FN",
            "3FN",
          ]),
          list("Cada tabela deve tratar de quê?", [
            "Um assunto",
            "Dois assuntos",
            "Todos os assuntos",
          ]),
          list("Achou um erro no modelo. O que fazer?", [
            "Corrigir e anotar a mudança",
            "Corrigir só no SQL, em silêncio",
            "Deixar para o próximo grupo",
          ]),
          list("O modelo e o documento dizem coisas diferentes. O que fazer?", [
            "Acertar os dois",
            "Rasgar o documento",
            "Escolher um e calar",
          ]),
          cards("Quantas entidades um projeto da turma costuma ter?", [
            "De 4 a 8",
            "1",
            "100",
          ]),
          list("Quando passar para o modelo físico?", [
            "Com o lógico revisado",
            "No primeiro dia",
            "Depois da apresentação",
          ]),
        ],
      },
    ],
  },
  {
    title: "Unidade 20 · Projeto: modelo físico e avaliação",
    description: "Aulas 69 a 80",
    goal: "Criar o banco no MariaDB, testar, proteger e apresentar.",
    lessons: [
      {
        title: "Escrever o script do projeto",
        summary: [
          "Comece com DROP DATABASE IF EXISTS, CREATE DATABASE e USE. Depois, as tabelas pai, as filhas e as do meio.",
          "Comente cada parte.",
          "Rode do zero para ter certeza de que funciona.",
        ],
        questions: [
          cards("Qual tabela criar por último?", [
            "livro_autor",
            "autor",
            "livro",
          ]),
          cards("Qual é o modelo que vira script?", [
            "Físico",
            "Conceitual",
            "Nenhum",
          ]),
          list("Como garantir que o script funciona?", [
            "Rodar do zero em um banco limpo",
            "Ler o script uma vez, com calma",
            "Trocar o nome do arquivo",
          ]),
          list("Para que comentar o script?", [
            "Outros entenderem",
            "O banco rodar mais rápido",
            "Esconder comandos",
          ]),
          cards(
            "Complete a regra.\nCREATE TABLE emprestimo (\n  id INT AUTO_INCREMENT ______,\n  id_leitor INT NOT NULL,\n  data_saida DATE NOT NULL\n);",
            ["PRIMARY KEY", "FOREIGN KEY", "UNIQUE KEY"],
          ),
          cards("Qual regra impede ano negativo?", [
            "CHECK (ano > 0)",
            "DEFAULT 0",
            "UNIQUE (ano)",
          ]),
          list('"Cannot add foreign key constraint". O que conferir?', [
            "Tipos e se a tabela pai existe",
            "O tamanho da letra no Workbench",
            "A quantidade de linhas da tabela",
          ]),
          list("Onde guardar o script?", [
            "Em pasta com versões ou no Git",
            "Só na aba aberta do Workbench",
            "Só no pendrive de um colega",
          ]),
          list("O script tem DROP no começo. Qual cuidado ter?", [
            "Nunca rodar no banco com dados reais",
            "Rodar sempre depois das dez da noite",
            "Rodar duas vezes para ter certeza",
          ]),
          list("Gerar o SQL pelo brModelo dispensa revisão?", [
            "Não, confira tipos e regras",
            "Sim, o programa nunca erra",
            "Sim, se o projeto for pequeno",
          ]),
        ],
      },
      {
        title: "Dados de teste",
        summary: [
          "Crie dados fictícios que testem as regras: comuns, limites e errados.",
          "Inclua casos: livro sem empréstimo, leitor com vários.",
          "Tente quebrar: insira id repetido e FK que não existe.",
        ],
        questions: [
          list("Que nomes usar nos dados de teste?", [
            "Fictícios",
            "De alunos reais, com CPF",
            "De famosos, com endereço",
          ]),
          list("Por que ter um livro sem empréstimo?", [
            "Para testar o LEFT JOIN",
            "Para encher a tabela",
            "Por engano",
          ]),
          list("Tentar inserir id_leitor = 999 serve para quê?", [
            "Ver se a FK protege",
            "Criar o leitor 999",
            "Apagar o banco",
          ]),
          cards("O banco aceitou nota 50. O que falta?", [
            "Um CHECK",
            "Um DISTINCT",
            "Um JOIN",
          ]),
          list("Quantas linhas por tabela são úteis no começo?", [
            "De 5 a 10 variadas",
            "Só 1, bem completa",
            "Mais de 1 milhão",
          ]),
          list("Todas as datas de teste são iguais. Qual é o problema?", [
            "Não testa filtro por período",
            "O banco não aceita datas iguais",
            "Nenhum, data não influencia",
          ]),
          list("Em que ordem inserir?", [
            "Pai, filha e tabela do meio",
            "Tabela do meio, filha e pai",
            "Em qualquer ordem, tanto faz",
          ]),
          list("O que um teste de erro deve fazer?", [
            "Ser recusado pelo banco",
            "Ser aceito",
            "Desligar o servidor",
          ]),
          list("O dado de teste ficou no banco final. O que fazer?", [
            "Limpar antes de usar",
            "Deixar como exemplo",
            "Esconder com senha",
          ]),
          list("Onde deixar os INSERT de teste?", [
            "Em um script separado",
            "No meio do CREATE",
            "Na memória",
          ]),
        ],
      },
      {
        title: "Consultas do projeto",
        summary: [
          "Volte à lista de requisitos e escreva uma consulta para cada pergunta.",
          "Salve com o nome da pergunta.",
          "Confira o resultado à mão com poucos dados.",
        ],
        questions: [
          list("Livros emprestados agora. Qual filtro?", [
            "data_devolucao IS NULL",
            "data_devolucao = 0",
            "data_devolucao > hoje",
          ]),
          list("Quantos empréstimos por leitor?", [
            "COUNT com GROUP BY",
            "SUM com LIMIT 1",
            "MAX com DISTINCT",
          ]),
          list("Livros que nunca saíram?", [
            "LEFT JOIN com IS NULL",
            "INNER JOIN com COUNT",
            "ORDER BY com LIMIT 0",
          ]),
          list("Os 5 livros mais emprestados?", [
            "GROUP BY, ORDER BY DESC, LIMIT 5",
            "WHERE COUNT(*) = 5, ORDER BY ASC",
            "DISTINCT, HAVING 5, LIMIT DESC",
          ]),
          list("Nome do leitor e título do livro juntos?", [
            "JOIN de três tabelas",
            "SELECT sem FROM",
            "UPDATE",
          ]),
          cards(
            "O que aparece?\nTabela emp\nlivro | volta\nIracema | 2027-03-01\nVidas | NULL\nQuinze | NULL\n\nSELECT livro FROM emp\nWHERE volta IS NULL\nORDER BY livro;",
            ["Quinze, Vidas", "Iracema", "Iracema, Quinze"],
          ),
          cards(
            "O que aparece?\nTabela emp\nleitor | livro\nAna | A\nLeo | B\nAna | C\n\nSELECT leitor, COUNT(*) FROM emp\nGROUP BY leitor\nORDER BY COUNT(*) DESC LIMIT 1;",
            ["Ana 2", "Leo 1", "Ana 3"],
          ),
          list("A consulta não responde ao requisito. O que revisar?", [
            "A consulta e talvez o modelo",
            "O nome do banco e do usuário",
            "A cor de fundo dos slides",
          ]),
          list("Como provar que o resultado está certo?", [
            "Conferir à mão com poucos dados",
            "Olhar o tamanho do resultado",
            "Pedir que confiem no grupo",
          ]),
          cards("O relatório é usado todo dia. O que criar?", [
            "Uma VIEW",
            "Uma FK",
            "Um DROP",
          ]),
        ],
      },
      {
        title: "Usuários, permissões e backup",
        summary: [
          "CREATE USER cria. GRANT dá permissão. REVOKE tira.",
          "Princípio do menor privilégio: só o necessário.",
          "mysqldump (ou mariadb-dump) faz o backup em um arquivo .sql.",
        ],
        questions: [
          cards("Qual comando dá permissão?", ["GRANT", "REVOKE", "ALLOW"]),
          cards("Qual comando tira a permissão?", ["REVOKE", "GRANT", "DROP"]),
          cards("Qual comando cria um usuário?", [
            "CREATE USER",
            "NEW LOGIN",
            "ADD PERSON",
          ]),
          list(
            "O que este comando faz?\nGRANT SELECT ON biblioteca.*\nTO 'leitura'@'localhost';",
            ["Deixa só consultar", "Deixa apagar tudo", "Tira todo o acesso"],
          ),
          list("O sistema deve usar o root para se conectar?", [
            "Não, um usuário com menos poder",
            "Sim, porque evita erro de permissão",
            "Sim, é o único que faz consultas",
          ]),
          cards("Qual ferramenta faz backup em arquivo?", [
            "mariadb-dump",
            "SELECT",
            "brModelo",
          ]),
          list("Com que frequência fazer backup?", [
            "Conforme quanto se pode perder",
            "Uma vez, quando o banco é criado",
            "Só depois que acontecer um erro",
          ]),
          list("Senha de usuário do sistema deve ser guardada como?", [
            "Com hash, nunca em texto puro",
            "Em texto, para consultar",
            "No nome da coluna",
          ]),
          cards(
            "Um texto digitado virou comando SQL e mostrou tudo. O que é?",
            ["Injeção de SQL", "Backup", "Índice"],
          ),
          list("Como o programa evita a injeção de SQL?", [
            "Usando comandos com parâmetros",
            "Escondendo o botão de enviar",
            "Usando só letras maiúsculas",
          ]),
        ],
      },
      {
        title: "Documentar e apresentar",
        summary: [
          "Mostre: problema, modelo conceitual, lógico, script, consultas e aprendizados.",
          "Demonstre ao vivo com dados de teste. Tenha imagens como plano B.",
          "Cada um explica uma parte.",
        ],
        questions: [
          list("O que mostrar primeiro?", [
            "O problema que o banco resolve",
            "O script inteiro, linha por linha",
            "A lista de agradecimentos do grupo",
          ]),
          cards("Qual desenho o público leigo entende melhor?", [
            "Conceitual",
            "Script SQL",
            "EXPLAIN",
          ]),
          list("O que não pode faltar na demonstração?", [
            "Uma consulta que responde ao problema",
            "A leitura de todas as linhas do código",
            "O DROP DATABASE feito ao vivo",
          ]),
          list("O servidor não ligou no dia. O que ajuda?", [
            "Imagens dos resultados",
            "Esperar até o fim da aula",
            "Pôr a culpa no MariaDB",
          ]),
          list("O que é um dicionário de dados?", [
            "Lista de tabelas, colunas e significados",
            "Livro para traduzir comandos do inglês",
            "Lista de usuários e suas senhas",
          ]),
          list("Perguntaram por que há a tabela do meio. O que dizer?", [
            "Resolve o muitos para muitos",
            "O brModelo quis assim",
            "É para enfeitar",
          ]),
          list("Como mostrar que o banco protege os dados?", [
            "Tentar inserir algo inválido",
            "Mostrar a senha do root",
            "Apagar uma tabela ao vivo",
          ]),
          list("Qual critério de avaliação faz sentido?", [
            "Modelo atende aos requisitos",
            "Quem tem mais tabelas ganha",
            "Os slides são mais longos",
          ]),
          list("Alguém sugeriu uma melhoria. O que fazer?", [
            "Anotar e avaliar",
            "Discutir até ganhar",
            "Ignorar",
          ]),
          list("O que escrever nos aprendizados?", [
            "O que mudou no modelo e por quê",
            "Que tudo deu certo de primeira",
            "Só o nome do grupo",
          ]),
        ],
      },
      {
        title: "Revisão: modelagem",
        summary: [
          "Conceitual, lógico, físico. Entidade, atributo, relacionamento, cardinalidade.",
          "PK identifica, FK liga, N:N pede tabela no meio.",
          "Errou alguma? Volte às unidades 2 a 6.",
        ],
        questions: [
          cards("Entidade é desenhada como?", [
            "Retângulo",
            "Losango",
            "Bolinha",
          ]),
          cards("Relacionamento é desenhado como?", [
            "Losango",
            "Retângulo",
            "Estrela",
          ]),
          cards("Em 1:N, a FK fica onde?", [
            "No lado N",
            "No lado 1",
            "Nos dois",
          ]),
          cards("N:N vira o quê no lógico?", [
            "Tabela no meio",
            "Duas PKs iguais",
            "Uma coluna",
          ]),
          cards("Lista em um campo quebra qual forma?", ["1FN", "2FN", "3FN"]),
          cards("Depender de parte da chave quebra qual forma?", [
            "2FN",
            "1FN",
            "3FN",
          ]),
          cards("Coluna comum que depende de outra comum quebra qual forma?", [
            "3FN",
            "1FN",
            "2FN",
          ]),
          cards("Qual tipo é melhor para dinheiro?", [
            "DECIMAL",
            "FLOAT",
            "CHAR",
          ]),
          cards("Endereço com rua e CEP é qual atributo?", [
            "Composto",
            "Derivado",
            "Chave",
          ]),
          cards("Qual ferramenta desenha os modelos?", [
            "brModelo",
            "Excel",
            "Paint",
          ]),
        ],
      },
      {
        title: "Revisão: SQL",
        summary: [
          "Criar: CREATE. Mudar estrutura: ALTER. Dados: INSERT, UPDATE, DELETE. Consultar: SELECT.",
          "Filtro: WHERE. Grupo: GROUP BY e HAVING. Ordem: ORDER BY. Junção: JOIN.",
          "Errou alguma? Volte às unidades 7 a 18.",
        ],
        questions: [
          cards("Qual muda a estrutura?", ["ALTER", "UPDATE", "INSERT"]),
          cards("Qual muda os dados?", ["UPDATE", "ALTER", "CREATE"]),
          cards("Qual desfaz uma transação aberta?", [
            "ROLLBACK",
            "COMMIT",
            "DROP",
          ]),
          cards("Qual junta só o que tem par?", [
            "INNER JOIN",
            "LEFT JOIN",
            "UNION",
          ]),
          cards("Qual filtra grupos?", ["HAVING", "WHERE", "LIMIT"]),
          cards("Qual tira repetidos do resultado?", [
            "DISTINCT",
            "UNIQUE",
            "DELETE",
          ]),
          cards(
            "O que aparece?\nTabela a\nnome | nota\nAna | 9\nLeo | 4\nBia | 7\n\nSELECT nome FROM a\nWHERE nota >= 7\nORDER BY nota DESC;",
            ["Ana, Bia", "Bia, Ana", "Ana, Leo"],
          ),
          cards(
            "O que aparece?\nTabela v\ntipo | valor\nA | 3\nB | 9\nA | 4\n\nSELECT tipo, SUM(valor) FROM v\nGROUP BY tipo\nHAVING SUM(valor) > 8;",
            ["B 9", "A 7", "A 7, B 9"],
          ),
          list("UPDATE sem WHERE faz o quê?", [
            "Muda todas as linhas",
            "Não muda nada",
            "Muda a primeira",
          ]),
          cards("Qual função conta linhas?", ["COUNT(*)", "SUM(*)", "MAX(*)"]),
        ],
      },
    ],
  },
];
