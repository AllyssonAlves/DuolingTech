import { cards, list, type Unit } from "./shared";

export const course = {
  title: "Lógica de Programação",
  imageSrc: "/logica/curso.svg",
};

// Follows the 20 weeks of the subject plan. Portugol uses the VisuAlg syntax
export const units: Unit[] = [
  {
    title: "Unidade 1 · Raciocínio lógico",
    description: "Aulas 1 a 5",
    goal: "Pensar em passos, reconhecer padrões e tirar conclusões corretas, a base de toda programação.",
    lessons: [
      {
        title: "O que é lógica",
        summary: [
          "Lógica é organizar o pensamento para chegar a uma conclusão correta.",
          "Usamos lógica todo dia: ao escolher um caminho, seguir uma receita ou montar um horário.",
          "Uma conclusão só é boa se as informações usadas são verdadeiras e bem ligadas.",
        ],
        questions: [
          list("O que é lógica?", [
            "Organizar o pensamento para concluir bem",
            "Decorar o maior número de respostas",
            "Fazer contas grandes de cabeça",
          ]),
          list("Qual situação usa lógica?", [
            "Escolher o caminho mais curto",
            "Sentir frio pela manhã",
            "Ouvir um barulho na rua",
          ]),
          list("Está chovendo e você vai sair. Qual decisão é lógica?", [
            "Levar guarda-chuva",
            "Molhar as plantas",
            "Fechar a geladeira",
          ]),
          list("Todo gato é um animal. Mimi é uma gata. O que concluir?", [
            "Mimi é um animal",
            "Todo animal é um gato",
            "Mimi não é um animal",
          ]),
          list(
            "Todo aluno da turma tem crachá. Leo é da turma. O que concluir?",
            ["Leo tem crachá", "Leo perdeu o crachá", "Só Leo tem crachá"],
          ),
          list(
            "Alguns alunos jogam vôlei. Bia é aluna. O que dá para afirmar?",
            [
              "Não dá para saber se Bia joga",
              "Bia com certeza joga vôlei",
              "Bia com certeza não joga vôlei",
            ],
          ),
          list(
            "A luz da sala não acende, mas a do quarto sim. O que é mais provável?",
            [
              "A lâmpada da sala queimou",
              "Faltou energia no bairro todo",
              "A conta de luz venceu hoje",
            ],
          ),
          list("O que são premissas?", [
            "Informações de onde partimos",
            "Erros de digitação",
            "Respostas finais",
          ]),
          list("Por que a lógica importa para programar?", [
            "O computador segue os passos à risca",
            "O computador adivinha o que queremos",
            "O computador corrige as ideias erradas",
          ]),
          list("A premissa é falsa. O que pode acontecer com a conclusão?", [
            "Pode ficar errada",
            "Fica sempre certa",
            "Vira uma pergunta",
          ]),
        ],
      },
      {
        title: "Sequências e padrões",
        summary: [
          "Padrão é a regra que se repete. Descobrir a regra permite prever o próximo item.",
          "Em números, teste primeiro soma, subtração e multiplicação.",
          "Programas usam padrões para repetir tarefas.",
        ],
        questions: [
          cards("Qual é o próximo número? 2, 4, 6, 8...", ["10", "9", "12"]),
          cards("Qual é o próximo número? 5, 10, 15, 20...", [
            "25",
            "30",
            "21",
          ]),
          cards("Qual é o próximo número? 1, 2, 4, 8...", ["16", "10", "12"]),
          cards("Qual é o próximo número? 20, 17, 14, 11...", ["8", "9", "7"]),
          cards("Qual é o próximo número? 1, 1, 2, 3, 5, 8...", [
            "13",
            "11",
            "16",
          ]),
          cards("Qual é o próximo número? 1, 4, 9, 16...", ["25", "20", "32"]),
          cards("Qual é a próxima letra? A, C, E, G...", ["I", "H", "J"]),
          cards("Qual número está fora do padrão? 3, 6, 9, 14, 15", [
            "14",
            "9",
            "15",
          ]),
          cards(
            "Verde, amarelo, vermelho, verde, amarelo... Qual é o próximo?",
            ["Vermelho", "Verde", "Amarelo"],
          ),
          list("Na sequência 3, 6, 12, 24, qual é a regra?", [
            "Dobrar o anterior",
            "Somar 3 ao anterior",
            "Somar 6 ao anterior",
          ]),
        ],
      },
      {
        title: "Proposições: verdadeiro ou falso",
        summary: [
          "Proposição é uma frase que pode ser verdadeira ou falsa.",
          "Perguntas, ordens e exclamações não são proposições.",
          "O computador toma decisões com base nesses dois valores.",
        ],
        questions: [
          list("Qual destas frases é uma proposição?", [
            "Fortaleza fica no Ceará",
            "Que horas são agora?",
            "Feche a porta, por favor",
          ]),
          list("Qual destas frases não é uma proposição?", [
            "Qual é o seu nome?",
            "O número 5 é ímpar",
            "A Lua é feita de queijo",
          ]),
          cards('A frase "10 é maior que 7" tem qual valor?', [
            "Verdadeiro",
            "Falso",
            "Nenhum",
          ]),
          cards('A frase "Todo número par termina em 5" tem qual valor?', [
            "Falso",
            "Verdadeiro",
            "Nenhum",
          ]),
          list('Qual é a negação de "Está chovendo"?', [
            "Não está chovendo",
            "Está fazendo sol forte",
            "Choveu ontem à noite",
          ]),
          list('Qual é a negação de "O número é maior que 10"?', [
            "O número é menor ou igual a 10",
            "O número é menor que 10",
            "O número é igual a 10",
          ]),
          list('"Estudei e passei" é verdadeira quando?', [
            "As duas partes são verdadeiras",
            "Só a primeira parte é verdadeira",
            "Pelo menos uma parte é verdadeira",
          ]),
          list('"Vou de ônibus ou de bicicleta" é falsa quando?', [
            "Não vou de nenhum dos dois",
            "Vou só de bicicleta",
            "Vou só de ônibus",
          ]),
          cards("Uma proposição pode ser verdadeira e falsa ao mesmo tempo?", [
            "Não",
            "Sim, sempre",
            "Só à noite",
          ]),
          cards("Quantos valores lógicos existem?", ["2", "3", "10"]),
        ],
      },
      {
        title: "Se... então: condições",
        summary: [
          '"Se A, então B" diz que, quando A acontece, B também acontece.',
          "Se B aconteceu, não quer dizer que A aconteceu: B pode ter outra causa.",
          "Se B não aconteceu, então A também não aconteceu.",
        ],
        questions: [
          list("Se chove, a rua molha. Choveu. O que concluir?", [
            "A rua molhou",
            "A rua secou",
            "Vai chover amanhã",
          ]),
          list("Se chove, a rua molha. A rua está molhada. O que concluir?", [
            "Pode ter chovido ou não",
            "Com certeza choveu",
            "Com certeza não choveu",
          ]),
          cards("Se chove, a rua molha. A rua está seca. O que concluir?", [
            "Não choveu",
            "Choveu pouco",
            "Vai chover",
          ]),
          list("Se a nota é 6 ou mais, passa. Ana tirou 8. O que concluir?", [
            "Ana passou",
            "Ana fez recuperação",
            "Ana tirou a maior nota",
          ]),
          list("Se tem senha certa, entra. Rui não entrou. O que concluir?", [
            "Rui não tinha a senha certa",
            "Rui não tem computador",
            "Rui digitou rápido demais",
          ]),
          cards('Na frase "Se fizer sol, vou à praia", qual é a condição?', [
            "Fizer sol",
            "Vou à praia",
            "Praia",
          ]),
          cards(
            'Na frase "Se fizer sol, vou à praia", qual é a consequência?',
            ["Vou à praia", "Fizer sol", "Sol"],
          ),
          list(
            "Quem tem crachá entra. Só isso foi dito. Quem não tem crachá entra?",
            ["A frase não diz", "Com certeza entra", "Com certeza não entra"],
          ),
          cards(
            "Se o portão está aberto, o alarme toca. O alarme não toca. E o portão?",
            ["Está fechado", "Está aberto", "Está quebrado"],
          ),
          list("O que torna uma condição útil em um programa?", [
            "Dá para dizer se é verdadeira",
            "Ela é escrita em inglês",
            "Ela é bem comprida",
          ]),
        ],
      },
      {
        title: "Problemas de lógica",
        summary: [
          "Leia tudo, anote o que sabe, elimine o impossível e confira no final.",
          "Tabelas e desenhos ajudam.",
          "Quebrar o problema em partes menores é a técnica mais usada em programação.",
        ],
        questions: [
          cards(
            "Ana é mais alta que Bia. Bia é mais alta que Caio. Quem é o mais baixo?",
            ["Caio", "Bia", "Ana"],
          ),
          cards("Hoje é quarta. Que dia será daqui a 10 dias?", [
            "Sábado",
            "Sexta",
            "Domingo",
          ]),
          cards("Um tijolo pesa 1 kg mais meio tijolo. Quanto pesa o tijolo?", [
            "2 kg",
            "1 kg",
            "1,5 kg",
          ]),
          cards(
            "Três gatos caçam três ratos em três minutos. Quantos minutos para um gato caçar um rato?",
            ["3", "1", "9"],
          ),
          cards(
            "O pai de Maria tem 4 filhas: Lara, Lera, Lira e... Qual é a quarta?",
            ["Maria", "Lora", "Lura"],
          ),
          cards(
            "Há 5 caixas e em cada uma 4 lápis. Tiram-se 3 lápis no total. Quantos sobram?",
            ["17", "20", "12"],
          ),
          cards(
            "João não é o primeiro nem o último em uma fila de três. Onde ele está?",
            ["No meio", "No começo", "No fim"],
          ),
          cards(
            "Ana diz: foi Bia. Bia diz: não fui eu. As duas podem estar certas?",
            ["Não", "Sim", "Só se for hoje"],
          ),
          list("Qual é o primeiro passo para resolver um problema?", [
            "Entender o que se pede",
            "Escrever a resposta",
            "Procurar um igual pronto",
          ]),
          list("O problema é grande demais. O que fazer?", [
            "Dividir em partes menores",
            "Resolver tudo de uma vez",
            "Mudar de problema",
          ]),
        ],
      },
      {
        title: "Introdução à lógica de programação",
        summary: [
          "Lógica de programação é organizar instruções para o computador resolver um problema.",
          "A lógica vem antes da linguagem: ela serve para Python, Java, C ou qualquer outra.",
          "Entrada, processamento e saída: receber dados, trabalhar com eles e mostrar o resultado.",
        ],
        questions: [
          list("O que é lógica de programação?", [
            "Organizar instruções para resolver um problema",
            "Conhecer todas as peças do computador",
            "Digitar textos sem olhar para o teclado",
          ]),
          list("O que vem antes de escrever o código?", [
            "Pensar na solução",
            "Escolher a cor da tela",
            "Comprar um computador",
          ]),
          list("A lógica muda quando muda a linguagem?", [
            "A ideia é a mesma, muda a escrita",
            "Sim, é preciso aprender tudo de novo",
            "Não, e a escrita também é igual",
          ]),
          list("Quais são as três partes de quase todo programa?", [
            "Entrada, processamento e saída",
            "Início, título e assinatura",
            "Tela, teclado e mouse",
          ]),
          cards("Em uma calculadora, os números digitados são o quê?", [
            "Entrada",
            "Saída",
            "Processamento",
          ]),
          cards("Em uma calculadora, a conta feita por dentro é o quê?", [
            "Processamento",
            "Entrada",
            "Saída",
          ]),
          cards("Em uma calculadora, o resultado na tela é o quê?", [
            "Saída",
            "Entrada",
            "Processamento",
          ]),
          cards("O programa calcula a média de duas notas. Qual é a entrada?", [
            "As duas notas",
            "A média",
            "A divisão por 2",
          ]),
          list("O programa deu o resultado errado. O que revisar primeiro?", [
            "A lógica dos passos",
            "O brilho do monitor",
            "O nome do arquivo",
          ]),
          list("Como se aprende a programar?", [
            "Praticando e errando",
            "Só lendo livros",
            "Decorando códigos",
          ]),
        ],
      },
    ],
  },
  {
    title: "Unidade 2 · Algoritmos e fluxogramas",
    description: "Aulas 6 a 10",
    goal: "Descrever soluções passo a passo, em texto e em fluxograma, e definir o escopo do problema.",
    lessons: [
      {
        title: "O que é um algoritmo",
        summary: [
          "Algoritmo é uma sequência finita e ordenada de passos claros para resolver um problema.",
          "Uma receita de bolo é um bom exemplo: ingredientes (entrada), preparo (processamento) e bolo (saída).",
          "Todo algoritmo tem começo e fim.",
        ],
        questions: [
          list("O que é um algoritmo?", [
            "Sequência de passos para resolver um problema",
            "Peça que faz as contas do computador",
            "Linguagem criada para fazer jogos",
          ]),
          list("Qual destes é um exemplo de algoritmo?", [
            "Uma receita de bolo",
            "Uma foto da família",
            "Uma cor da parede",
          ]),
          list("Por que a ordem dos passos importa?", [
            "Mudar a ordem pode mudar o resultado",
            "O computador lê de baixo para cima",
            "A ordem deixa o texto mais curto",
          ]),
          list("O que significa dizer que o algoritmo é finito?", [
            "Ele termina em algum momento",
            "Ele tem sempre dez passos",
            "Ele só funciona uma vez",
          ]),
          list("Qual passo está claro?", [
            "Some os dois números",
            "Faça mais ou menos",
            "Resolva do seu jeito",
          ]),
          list("Um problema pode ter mais de um algoritmo?", [
            "Sim, com caminhos diferentes",
            "Não, existe só um para cada",
            "Só se for de matemática",
          ]),
          cards("Em uma receita, os ingredientes são o quê?", [
            "Entrada",
            "Saída",
            "Fim",
          ]),
          list("Um algoritmo que nunca acaba tem qual problema?", [
            "Fica preso repetindo",
            "Fica curto demais",
            "Fica sem nome",
          ]),
          list("Quem pode seguir um algoritmo?", [
            "Pessoas e computadores",
            "Só computadores",
            "Só programadores",
          ]),
          list("O algoritmo precisa ser escrito em Python?", [
            "Não, pode ser em português",
            "Sim, senão não é algoritmo",
            "Sim, ou em inglês",
          ]),
        ],
      },
      {
        title: "Descrição narrativa",
        summary: [
          "Descrição narrativa é escrever os passos em português comum.",
          "É fácil de entender, mas pode ficar ambígua: cada pessoa lê de um jeito.",
          "Use verbos no comando: leia, some, divida, mostre.",
        ],
        questions: [
          list("O que é descrição narrativa?", [
            "Passos escritos em português comum",
            "Desenho com setas e caixas",
            "Código pronto para o computador",
          ]),
          list("Qual é uma vantagem da descrição narrativa?", [
            "Qualquer pessoa entende",
            "O computador executa direto",
            "Nunca tem duplo sentido",
          ]),
          list("Qual é uma desvantagem dela?", [
            "Pode ter duplo sentido",
            "É difícil de escrever",
            "Só serve para contas",
          ]),
          list("Para trocar uma lâmpada, qual passo vem primeiro?", [
            "Desligar o interruptor",
            "Rosquear a lâmpada nova",
            "Testar a lâmpada nova",
          ]),
          cards(
            "Para fazer a média, o que vem logo depois de ler as duas notas?",
            ["Somar as notas", "Mostrar a média", "Dividir por 2"],
          ),
          list("Qual frase é melhor em um algoritmo?", [
            "Divida a soma por 2",
            "Dá uma dividida aí",
            "Calcule tudo certinho",
          ]),
          list(
            "Falta um passo: ler o preço, calcular 10%, ___, mostrar o valor.",
            [
              "Subtrair do preço",
              "Ler o nome da loja",
              "Desligar o computador",
            ],
          ),
          list('"Coloque um pouco de sal" é ruim em um algoritmo. Por quê?', [
            "Não diz a quantidade",
            "É longo demais",
            "Não tem verbo",
          ]),
          list("Como testar uma descrição narrativa?", [
            "Seguindo os passos exatamente",
            "Lendo só o título",
            "Contando as palavras",
          ]),
          list(
            "Atravessar a rua: olhar, esperar, atravessar. Qual passo depende de uma condição?",
            [
              "Esperar, se vier carro",
              "Olhar para os lados",
              "Chegar do outro lado",
            ],
          ),
        ],
      },
      {
        title: "Analisar e construir algoritmos",
        summary: [
          "Quatro perguntas: qual é a entrada, o que fazer, qual é a saída, há alguma condição?",
          "Teste com valores de que você sabe a resposta: é o teste de mesa.",
          "Teste também casos difíceis: zero, negativo, valor vazio.",
        ],
        questions: [
          cards("Calcular a área do retângulo. Qual é a entrada?", [
            "Base e altura",
            "Área",
            "Perímetro",
          ]),
          list("Calcular a área do retângulo. Qual é o processamento?", [
            "Base vezes altura",
            "Base mais altura",
            "Base menos altura",
          ]),
          list("Converter reais em dólares. Que dado falta além do valor?", [
            "A cotação do dólar",
            "O nome do banco",
            "A cor da nota",
          ]),
          list("O que é teste de mesa?", [
            "Seguir o algoritmo no papel com valores",
            "Testar a mesa do laboratório",
            "Rodar o programa em dois computadores",
          ]),
          cards(
            "Leia A, leia B, some, divida por 2. Com A = 6 e B = 8, qual é o resultado?",
            ["7", "14", "10"],
          ),
          cards("Pegue um número, dobre e some 3. Com 5, qual é o resultado?", [
            "13",
            "16",
            "11",
          ]),
          cards("Pegue um número, some 3 e dobre. Com 5, qual é o resultado?", [
            "16",
            "13",
            "11",
          ]),
          cards(
            "O algoritmo divide 100 pela quantidade de pessoas. Qual valor causa erro?",
            ["0", "1", "100"],
          ),
          list("Por que testar com mais de um valor?", [
            "Um teste pode acertar por sorte",
            "O computador exige três testes",
            "Para gastar o tempo da aula",
          ]),
          list(
            "O algoritmo mostra o maior de dois números. Que teste não pode faltar?",
            [
              "Os dois iguais",
              "Os dois em inglês",
              "Um número repetido três vezes",
            ],
          ),
        ],
      },
      {
        title: "Fluxograma: símbolos",
        summary: [
          "Fluxograma é o desenho do algoritmo. As setas mostram a ordem.",
          "Oval: início e fim. Paralelogramo: entrada e saída. Retângulo: processamento. Losango: decisão.",
          "Do losango saem dois caminhos: sim e não.",
        ],
        questions: [
          list("O que é um fluxograma?", [
            "O desenho dos passos do algoritmo",
            "A lista de erros do programa",
            "O gráfico de vendas da empresa",
          ]),
          cards("Qual símbolo mostra uma decisão?", [
            "Losango",
            "Retângulo",
            "Oval",
          ]),
          cards("Qual símbolo mostra início e fim?", [
            "Oval",
            "Losango",
            "Seta",
          ]),
          cards("Qual símbolo mostra um cálculo?", [
            "Retângulo",
            "Oval",
            "Losango",
          ]),
          cards("Qual símbolo costuma mostrar entrada de dados?", [
            "Paralelogramo",
            "Círculo pequeno",
            "Losango",
          ]),
          list("O que as setas mostram?", [
            "A ordem dos passos",
            "O tamanho do programa",
            "Os erros",
          ]),
          cards("Quantos caminhos saem de uma decisão simples?", [
            "2",
            "1",
            "4",
          ]),
          cards('"soma = a + b" vai em qual símbolo?', [
            "Retângulo",
            "Losango",
            "Oval",
          ]),
          cards('"A nota é maior ou igual a 6?" vai em qual símbolo?', [
            "Losango",
            "Retângulo",
            "Paralelogramo",
          ]),
          cards("Todo fluxograma precisa ter o quê?", [
            "Início e fim",
            "Cinco losangos",
            "Três cores",
          ]),
        ],
      },
      {
        title: "Fluxograma: leitura e prática",
        summary: [
          "Siga as setas a partir do Início e anote o valor de cada variável.",
          "Uma seta que volta para trás indica repetição.",
          "Um caminho sem saída ou solto é erro de construção.",
        ],
        questions: [
          cards(
            "Início, ler n, n = n + 1, mostrar n, fim. Com n = 9, o que é mostrado?",
            ["10", "9", "8"],
          ),
          cards(
            "Ler n. Se n > 10, mostrar A; senão, mostrar B. Com n = 10, o que é mostrado?",
            ["B", "A", "10"],
          ),
          cards(
            "Ler n. Se n > 10, mostrar A; senão, mostrar B. Com n = 11, o que é mostrado?",
            ["A", "B", "11"],
          ),
          cards("O que uma seta voltando para um passo anterior indica?", [
            "Repetição",
            "Fim",
            "Erro",
          ]),
          list(
            'Depois do losango, o caminho "não" ficou sem seta. Qual é o problema?',
            [
              "O algoritmo não sabe para onde ir",
              "O desenho ficou pequeno demais",
              "A resposta será sempre sim",
            ],
          ),
          list('Onde colocar "Ler idade" em um fluxograma de votação?', [
            "Antes da decisão",
            "Depois do fim",
            "Dentro do losango",
          ]),
          list("Qual vantagem o fluxograma tem sobre o texto?", [
            "Mostra os caminhos de forma visual",
            "Dispensa pensar na solução",
            "O computador executa o desenho",
          ]),
          list("Qual desvantagem o fluxograma tem?", [
            "Fica grande em problemas longos",
            "Não consegue mostrar decisões",
            "Só pode ter cinco passos",
          ]),
          cards("Qual ferramenta gratuita desenha fluxogramas?", [
            "draw.io",
            "Bloco de Notas",
            "Calculadora",
          ]),
          list("Os dois caminhos de um losango podem se juntar depois?", [
            "Sim, em um passo comum",
            "Não, é proibido",
            "Só no início",
          ]),
        ],
      },
      {
        title: "Escopo do problema",
        summary: [
          "Escopo é o limite do que o algoritmo vai fazer e do que não vai.",
          "Definir o escopo evita retrabalho e discussões.",
          "Em um programa, escopo também é a parte do código onde uma variável existe. Isso volta na unidade 14.",
        ],
        questions: [
          list("O que é o escopo de um projeto?", [
            "O limite do que será feito",
            "O nome do programador",
            "O preço do computador",
          ]),
          list("Por que definir o escopo antes?", [
            "Para evitar retrabalho",
            "Para gastar menos papel",
            "Para o código ficar colorido",
          ]),
          list(
            '"Calcular a média de um aluno com 4 notas." O que está fora do escopo?',
            [
              "Imprimir o boletim da turma",
              "Ler as 4 notas",
              "Dividir a soma por 4",
            ],
          ),
          list("O cliente pediu uma calculadora simples. O que perguntar?", [
            "Quais operações ela precisa ter?",
            "Qual é o seu esporte favorito?",
            "Quantos anos tem a empresa?",
          ]),
          list("Qual descrição tem o escopo mais claro?", [
            "Ler 3 preços e mostrar o total",
            "Fazer um programa de loja",
            "Ajudar nas vendas",
          ]),
          list("No meio do trabalho, pedem algo novo. O que fazer?", [
            "Avaliar e combinar a mudança",
            "Fazer tudo sem avisar",
            "Apagar o que está pronto",
          ]),
          list("Qual item define a saída do algoritmo?", [
            "Mostrar se o aluno passou",
            "Ler a nota do aluno",
            "Somar as notas",
          ]),
          list("Quais dados são necessários para calcular a idade?", [
            "Ano atual e ano de nascimento",
            "Nome e sobrenome",
            "Peso e altura",
          ]),
          cards(
            'O escopo diz "números inteiros positivos". O que fica de fora?',
            ["-5", "7", "100"],
          ),
          list("Escopo definido, qual é o próximo passo?", [
            "Escrever o algoritmo",
            "Entregar o programa",
            "Fazer a propaganda",
          ]),
        ],
      },
    ],
  },
  {
    title: "Unidade 3 · Linguagens, Python e execução",
    description: "Aulas 11 a 20",
    goal: "Entender o que é uma linguagem de programação, conhecer o Python e saber como o código vira programa.",
    lessons: [
      {
        title: "O que é uma linguagem de programação",
        summary: [
          "O processador só entende linguagem de máquina, feita de 0 e 1.",
          "Linguagem de alto nível é próxima da nossa: Python, Java, C#. De baixo nível é próxima da máquina: Assembly.",
          "Toda linguagem tem sintaxe (como se escreve) e semântica (o que significa).",
        ],
        questions: [
          list("Para que serve uma linguagem de programação?", [
            "Dar instruções ao computador",
            "Traduzir livros para o inglês",
            "Conversar em redes sociais",
          ]),
          list("O que o processador entende diretamente?", [
            "Linguagem de máquina",
            "Português",
            "Python",
          ]),
          cards("Python é uma linguagem de qual nível?", [
            "Alto nível",
            "Baixo nível",
            "Nível médio",
          ]),
          cards("Assembly é uma linguagem de qual nível?", [
            "Baixo nível",
            "Alto nível",
            "Nenhum",
          ]),
          list("O que é sintaxe?", [
            "As regras de escrita da linguagem",
            "O significado de cada comando",
            "O nome de quem criou o código",
          ]),
          cards("Faltou fechar um parêntese. Que erro é esse?", [
            "De sintaxe",
            "De lógica",
            "De internet",
          ]),
          cards(
            "O programa roda, mas soma onde devia subtrair. Que erro é esse?",
            ["De lógica", "De sintaxe", "De instalação"],
          ),
          list("O que é código-fonte?", [
            "O texto escrito pelo programador",
            "O preço do programa",
            "O cabo de energia",
          ]),
          list("O que é Portugol?", [
            "Pseudolinguagem em português para aprender",
            "Um sistema operacional feito em Portugal",
            "Um jogo de perguntas sobre a língua",
          ]),
          cards("Qual programa executa Portugol?", [
            "VisuAlg",
            "Paint",
            "Calc",
          ]),
        ],
      },
      {
        title: "Programação estruturada",
        summary: [
          "Programação estruturada usa três blocos: sequência, decisão e repetição.",
          "O código é dividido em partes menores, como procedimentos e funções.",
          "C e Pascal são exemplos clássicos. É o estilo desta disciplina.",
        ],
        questions: [
          list("Quais são os três blocos da programação estruturada?", [
            "Sequência, decisão e repetição",
            "Classe, objeto e herança",
            "Entrada, tela e teclado",
          ]),
          list("O que é sequência?", [
            "Um comando depois do outro",
            "Um comando que se repete",
            "Uma escolha entre dois caminhos",
          ]),
          list("O que é decisão?", [
            "Escolher um caminho por uma condição",
            "Repetir um trecho várias vezes",
            "Executar os comandos em ordem",
          ]),
          list("O que é repetição?", [
            "Executar um trecho várias vezes",
            "Pular o final do programa",
            "Copiar o arquivo do código",
          ]),
          cards("Qual linguagem é um exemplo clássico de estruturada?", [
            "C",
            "HTML",
            "CSS",
          ]),
          cards('"Se a senha está certa, abra" é qual bloco?', [
            "Decisão",
            "Sequência",
            "Repetição",
          ]),
          cards('"Repita até a senha estar certa" é qual bloco?', [
            "Repetição",
            "Decisão",
            "Sequência",
          ]),
          cards('"Leia, some, mostre" é qual bloco?', [
            "Sequência",
            "Decisão",
            "Repetição",
          ]),
          list("Por que dividir o programa em partes?", [
            "Fica mais fácil entender e corrigir",
            "O computador só lê dez linhas",
            "O arquivo não pode ter mais de uma página",
          ]),
          cards("Python permite programar de forma estruturada?", [
            "Sim",
            "Não",
            "Só em jogos",
          ]),
        ],
      },
      {
        title: "Programação orientada a objetos",
        summary: [
          "Na orientação a objetos, o programa é organizado em objetos, com dados (atributos) e ações (métodos).",
          "Classe é o molde; objeto é o que se cria a partir dele.",
          "Java e C# são exemplos. Python aceita os dois estilos.",
        ],
        questions: [
          list("O que é uma classe?", [
            "O molde para criar objetos",
            "A sala de aula virtual",
            "O resultado do programa",
          ]),
          list("O que é um objeto?", [
            "Algo criado a partir de uma classe",
            "Um erro na hora de rodar",
            "Um arquivo de imagem",
          ]),
          cards('Classe Carro: "cor" é o quê?', [
            "Atributo",
            "Método",
            "Classe",
          ]),
          cards('Classe Carro: "acelerar" é o quê?', [
            "Método",
            "Atributo",
            "Objeto",
          ]),
          cards(
            "A forma de bolo está para o bolo como a classe está para quê?",
            ["O objeto", "O atributo", "O método"],
          ),
          cards("Qual linguagem é conhecida pela orientação a objetos?", [
            "Java",
            "SQL",
            "HTML",
          ]),
          list("Python aceita qual estilo?", [
            "Estruturado e orientado a objetos",
            "Somente o orientado a objetos",
            "Somente o estruturado",
          ]),
          cards("Classe Aluno: qual destes é um atributo?", [
            "matricula",
            "estudar",
            "fazerProva",
          ]),
          cards("Classe Aluno: qual destes é um método?", [
            "estudar",
            "nome",
            "idade",
          ]),
          list("Por qual estilo é comum começar a aprender?", [
            "Estruturado",
            "Orientado a objetos",
            "Nenhum",
          ]),
        ],
      },
      {
        title: "Conhecendo o Python",
        summary: [
          "Python foi criado por Guido van Rossum e lançado em 1991. O nome vem do grupo de humor Monty Python.",
          "É gratuito, de código aberto e usado em web, dados, automação e inteligência artificial.",
          "Os arquivos têm extensão .py. O IDLE vem junto; o VS Code e o Google Colab também servem.",
        ],
        questions: [
          cards("Quem criou o Python?", [
            "Guido van Rossum",
            "Bill Gates",
            "Linus Torvalds",
          ]),
          list("De onde vem o nome Python?", [
            "Do grupo de humor Monty Python",
            "De uma cobra da casa do criador",
            "De uma cidade da Holanda",
          ]),
          cards("Qual é a extensão dos arquivos Python?", [
            ".py",
            ".pt",
            ".exe",
          ]),
          list("Quanto custa usar Python?", [
            "É gratuito",
            "Uma taxa por mês",
            "Só empresas pagam",
          ]),
          cards("Qual editor simples vem com o Python?", [
            "IDLE",
            "Word",
            "Paint",
          ]),
          cards("Onde usar Python pelo navegador, sem instalar?", [
            "Google Colab",
            "Google Maps",
            "Google Agenda",
          ]),
          list("De onde baixar o Python?", [
            "python.org",
            "python.exe.net",
            "programas-gratis.net",
          ]),
          list("Em qual área o Python é muito usado?", [
            "Ciência de dados",
            "Conserto de telas",
            "Cabeamento",
          ]),
          list("O que é uma biblioteca em Python?", [
            "Código pronto para reutilizar",
            "Sala com livros de programação",
            "Pasta de fotos do projeto",
          ]),
          list("Por que o Python é bom para começar?", [
            "A escrita é simples e direta",
            "Ele não tem regras de escrita",
            "Ele escreve o código sozinho",
          ]),
        ],
      },
      {
        title: "Primeiros passos em Python",
        summary: [
          "print() mostra algo na tela. Texto vai entre aspas.",
          "O Python lê uma linha de cada vez, de cima para baixo.",
          "Maiúsculas e minúsculas são diferentes: print funciona, Print dá erro.",
        ],
        questions: [
          cards("Qual comando mostra algo na tela?", [
            "print()",
            "escreva()",
            "show()",
          ]),
          cards("Como mostrar a palavra Olá?", [
            'print("Olá")',
            "print(Olá)",
            'print "Olá',
          ]),
          cards('O que aparece na tela?\nprint("Bom dia")', [
            "Bom dia",
            '"Bom dia"',
            "print",
          ]),
          cards("O que aparece na tela?\nprint(3 + 4)", ["7", "3 + 4", "34"]),
          cards('O que aparece na tela?\nprint("3 + 4")', ["3 + 4", "7", "34"]),
          list('O que acontece?\nPrint("Oi")', [
            "Dá erro, o P é maiúsculo",
            "Mostra Oi normalmente",
            "Mostra Oi em maiúsculas",
          ]),
          list('O que aparece na tela?\nprint("A")\nprint("B")', [
            "A e B, um em cada linha",
            "B e A, um em cada linha",
            "AB na mesma linha",
          ]),
          list('O que falta neste código?\nprint("Olá"', [
            "Fechar o parêntese",
            "Fechar as aspas",
            "O ponto final",
          ]),
          list(
            "O que a indentação (espaço no começo da linha) faz no Python?",
            [
              "Define os blocos do código",
              "Só deixa o texto bonito",
              "Aumenta a velocidade",
            ],
          ),
          list("Em que ordem o Python executa as linhas?", [
            "De cima para baixo",
            "De baixo para cima",
            "Em ordem alfabética",
          ]),
        ],
      },
      {
        title: "Compilação e interpretação",
        summary: [
          "Compilador traduz o código inteiro antes e gera um programa pronto. Exemplo: C.",
          "Interpretador traduz e executa durante a execução. Exemplo: Python.",
          "O compilado costuma rodar mais rápido; o interpretado é mais prático para testar.",
        ],
        questions: [
          list("O que faz o compilador?", [
            "Traduz o código inteiro antes de rodar",
            "Executa linha por linha sem traduzir",
            "Desenha a tela do programa",
          ]),
          list("O que faz o interpretador?", [
            "Traduz e executa ao mesmo tempo",
            "Gera um arquivo e não executa",
            "Corrige os erros de lógica",
          ]),
          cards("Qual linguagem é normalmente compilada?", [
            "C",
            "Python",
            "HTML",
          ]),
          cards("Qual linguagem é normalmente interpretada?", [
            "Python",
            "C",
            "C++",
          ]),
          list("O que o compilador gera?", [
            "Um programa executável",
            "Uma lista de alunos",
            "Um fluxograma",
          ]),
          list("O que é preciso ter para rodar um arquivo .py?", [
            "O Python instalado",
            "O Word instalado",
            "Uma impressora",
          ]),
          list("Você mudou uma linha em C. O que fazer antes de rodar?", [
            "Compilar de novo",
            "Nada, roda direto",
            "Reiniciar o Windows",
          ]),
          list("Qual costuma rodar mais rápido?", [
            "O programa compilado",
            "O programa interpretado",
            "Os dois, sempre igual",
          ]),
          list("Por que o código precisa ser traduzido?", [
            "O processador só entende máquina",
            "O monitor só mostra números",
            "O teclado está em inglês",
          ]),
          list(
            "O programa Python parou com divisão por zero na linha 5. O que já rodou?",
            ["As linhas 1 a 4", "As linhas 6 a 10", "O programa inteiro"],
          ),
        ],
      },
      {
        title: "Programa e execução",
        summary: [
          "Programa é o algoritmo escrito em uma linguagem que o computador executa.",
          "Ciclo: escrever, salvar, executar, testar, corrigir.",
          "Bug é um erro no programa. Depurar (debug) é encontrar e corrigir.",
        ],
        questions: [
          list("O que é um programa?", [
            "Algoritmo escrito para o computador",
            "Desenho feito no quadro",
            "Peça ligada à placa-mãe",
          ]),
          list("O que é executar um programa?", [
            "Fazer o computador seguir as instruções",
            "Apagar o arquivo do disco",
            "Enviar o código por e-mail",
          ]),
          list("O que é um bug?", [
            "Um erro no programa",
            "Uma atualização",
            "Um tipo de arquivo",
          ]),
          list("O que é depurar?", [
            "Achar e corrigir erros",
            "Copiar o programa",
            "Traduzir para o inglês",
          ]),
          cards("Em qual etapa se percebe que o resultado está errado?", [
            "Testar",
            "Salvar",
            "Digitar",
          ]),
          cards("No IDLE, qual tecla executa o arquivo?", ["F5", "F1", "F12"]),
          list("O que a mensagem de erro do Python informa?", [
            "O tipo do erro e a linha",
            "O nome do programador",
            "A nota do aluno",
          ]),
          list("A mensagem de erro apareceu. O que fazer?", [
            "Ler com calma e ir até a linha",
            "Fechar tudo e desistir",
            "Apagar o código e recomeçar",
          ]),
          list(
            "Você salvou o código com o nome teste.txt. Qual é o problema?",
            [
              "A extensão deveria ser .py",
              "O nome é muito curto",
              "O arquivo fica invisível",
            ],
          ),
          list("Portugol escrito no VisuAlg é executado por quem?", [
            "Pelo interpretador do VisuAlg",
            "Pelo compilador do C",
            "Pelo navegador de internet",
          ]),
        ],
      },
    ],
  },
  {
    title: "Unidade 4 · Variáveis e tipos em Portugol",
    description: "Aulas 21 a 25",
    goal: "Guardar informações em variáveis, escolher o tipo certo e escrever os primeiros programas em Portugol.",
    lessons: [
      {
        title: "Estrutura de um programa em Portugol",
        summary: [
          'Todo programa começa com algoritmo "nome" e termina com fimalgoritmo.',
          "As variáveis são declaradas depois de var. Os comandos ficam depois de inicio.",
          "O VisuAlg não diferencia maiúsculas de minúsculas e aceita os comandos sem acento.",
        ],
        questions: [
          list("Qual linha começa um programa no VisuAlg?", [
            'algoritmo "teste"',
            'inicio "teste"',
            "programa teste",
          ]),
          cards("Qual linha termina o programa?", [
            "fimalgoritmo",
            "fim",
            "acabou",
          ]),
          list("Onde as variáveis são declaradas?", [
            "Depois de var",
            "Depois de fimalgoritmo",
            "Antes de algoritmo",
          ]),
          cards("Onde ficam os comandos que serão executados?", [
            "Depois de inicio",
            "Depois de var",
            "Antes de var",
          ]),
          list("Qual é a ordem correta?", [
            "algoritmo, var, inicio, fimalgoritmo",
            "var, algoritmo, fimalgoritmo, inicio",
            "inicio, var, algoritmo, fimalgoritmo",
          ]),
          cards("Qual comando mostra um texto na tela?", [
            "escreva",
            "leia",
            "mostre",
          ]),
          list("Qual a diferença entre escreva e escreval?", [
            "escreval pula para a próxima linha",
            "escreval escreve em maiúsculas",
            "escreval só escreve números",
          ]),
          cards('O que aparece na tela?\nescreval("Oi")', [
            "Oi",
            '"Oi"',
            "escreval",
          ]),
          list("No VisuAlg, ESCREVA e escreva são diferentes?", [
            "Não, funcionam igual",
            "Sim, só o maiúsculo funciona",
            "Sim, só o minúsculo funciona",
          ]),
          list("Um programa sem variáveis pode funcionar?", [
            "Sim, se só mostrar textos",
            "Não, precisa de pelo menos uma",
            "Não, o VisuAlg fecha",
          ]),
        ],
      },
      {
        title: "O que são variáveis",
        summary: [
          "Variável é um espaço na memória com nome, tipo e valor. Pense em uma caixa com etiqueta.",
          "O valor pode mudar durante o programa. A caixa guarda um valor por vez.",
          "Nomes: começam com letra, sem espaços, acentos ou símbolos. Prefira nomes claros.",
        ],
        questions: [
          list("O que é uma variável?", [
            "Um espaço na memória com nome",
            "Um botão do teclado",
            "Um erro do programa",
          ]),
          cards("Quantos valores uma variável simples guarda por vez?", [
            "1",
            "2",
            "10",
          ]),
          cards("Qual nome de variável é válido?", [
            "nota1",
            "1nota",
            "nota 1",
          ]),
          cards("Qual nome de variável não é válido?", [
            "nome aluno",
            "nomeAluno",
            "nome_aluno",
          ]),
          cards("Qual nome explica melhor o que a variável guarda?", [
            "precoTotal",
            "x",
            "coisa",
          ]),
          cards("Uma variável tinha 5 e recebeu 8. Qual é o valor agora?", [
            "8",
            "5",
            "13",
          ]),
          list("O que acontece com o valor antigo ao receber um novo?", [
            "É substituído",
            "Fica guardado junto",
            "Vai para a Lixeira",
          ]),
          cards("Qual destes nomes tem um símbolo proibido?", [
            "total$",
            "total2",
            "total_a",
          ]),
          cards("Onde as variáveis ficam enquanto o programa roda?", [
            "Na memória RAM",
            "No papel",
            "No monitor",
          ]),
          list("Para que serve o nome da variável?", [
            "Para usar o valor depois",
            "Para enfeitar o código",
            "Para saber quem programou",
          ]),
        ],
      },
      {
        title: "Tipos primitivos em Portugol",
        summary: [
          "inteiro: números sem vírgula. real: números com casas decimais.",
          "caractere: textos, entre aspas. logico: verdadeiro ou falso.",
          "Escolher o tipo certo evita erros e contas erradas.",
        ],
        questions: [
          cards("Qual tipo guarda a idade em anos?", [
            "inteiro",
            "caractere",
            "logico",
          ]),
          cards("Qual tipo guarda o preço 19.90?", [
            "real",
            "inteiro",
            "logico",
          ]),
          cards("Qual tipo guarda o nome de uma pessoa?", [
            "caractere",
            "real",
            "inteiro",
          ]),
          cards("Qual tipo guarda se o aluno foi aprovado ou não?", [
            "logico",
            "real",
            "inteiro",
          ]),
          cards('O valor "2027", com aspas, é de qual tipo?', [
            "caractere",
            "inteiro",
            "real",
          ]),
          cards("O valor 3.0 é de qual tipo?", ["real", "caractere", "logico"]),
          cards("Qual tipo usar para o CPF?", ["caractere", "real", "logico"]),
          list("Por que guardar o telefone como caractere?", [
            "Não se faz conta com ele",
            "Ele tem muitos zeros no fim",
            "O tipo inteiro não existe",
          ]),
          cards("A média de notas deve ser de qual tipo?", [
            "real",
            "inteiro",
            "caractere",
          ]),
          list("Quais são os valores do tipo logico?", [
            "verdadeiro e falso",
            "sim e talvez",
            "0 a 9",
          ]),
        ],
      },
      {
        title: "Declaração de variáveis",
        summary: [
          "A declaração reserva o espaço: nome, dois-pontos e tipo. Exemplo: idade: inteiro",
          "Variáveis do mesmo tipo podem ficar juntas, separadas por vírgula: a, b: real",
          "Declare antes de usar.",
        ],
        questions: [
          cards("Qual declaração está correta?", [
            "idade: inteiro",
            "inteiro = idade",
            "idade inteiro",
          ]),
          cards("Como declarar duas notas reais?", [
            "n1, n2: real",
            "n1: n2: real",
            "real: n1 e n2",
          ]),
          cards("Qual símbolo fica entre o nome e o tipo?", [":", ";", "="]),
          cards("Usar uma variável que não foi declarada causa o quê?", [
            "Erro",
            "Valor 100",
            "Nada",
          ]),
          cards("Qual declaração serve para o nome do aluno?", [
            "nome: caractere",
            "nome: inteiro",
            '"nome": real',
          ]),
          cards("Qual declaração serve para guardar se a porta está aberta?", [
            "aberta: logico",
            "aberta: real",
            "aberta: inteiro",
          ]),
          list("O que está errado?\nvar\n  1valor: inteiro", [
            "O nome começa com número",
            "O tipo inteiro não existe",
            "Falta o ponto final",
          ]),
          list("O que está errado?\nvar\n  total geral: real", [
            "O nome tem espaço",
            "O tipo real não existe",
            "Falta a palavra inicio",
          ]),
          cards(
            "Quantas variáveis foram declaradas?\nvar\n  a, b, c: inteiro\n  nome: caractere",
            ["4", "2", "3"],
          ),
          list("Em qual parte do programa esta linha deve ficar?\npeso: real", [
            "Na seção var",
            "Depois de fimalgoritmo",
            "Antes de algoritmo",
          ]),
        ],
      },
      {
        title: "Atribuição, constantes e comentários",
        summary: [
          'A seta <- coloca um valor na variável: idade <- 16. Leia "idade recebe 16".',
          "Constante é um valor que não muda no programa, como PI ou a taxa de um imposto.",
          "Comentário começa com // e é ignorado pelo computador. Serve para explicar.",
        ],
        questions: [
          cards("Qual símbolo faz a atribuição no VisuAlg?", [
            "<-",
            "==",
            "::",
          ]),
          list("Como se lê x <- 10?", [
            "x recebe 10",
            "x é menor que 10",
            "x é diferente de 10",
          ]),
          cards("O que aparece na tela?\nx <- 5\nx <- 9\nescreval(x)", [
            "9",
            "5",
            "14",
          ]),
          cards("O que aparece na tela?\na <- 3\nb <- a\na <- 7\nescreval(b)", [
            "3",
            "7",
            "10",
          ]),
          cards("O que aparece na tela?\nx <- 4\nx <- x + 1\nescreval(x)", [
            "5",
            "4",
            "x + 1",
          ]),
          list("O que é uma constante?", [
            "Valor que não muda no programa",
            "Variável sem nome",
            "Erro que se repete",
          ]),
          list("Qual destes valores deve ser uma constante?", [
            "PI, que vale 3.14159",
            "A idade de cada aluno",
            "A nota da prova",
          ]),
          cards("Como começa um comentário no VisuAlg?", ["//", "<-", "##"]),
          cards("O que o computador faz com um comentário?", [
            "Ignora",
            "Mostra na tela",
            "Lê em voz alta",
          ]),
          list("Qual comentário é mais útil?", [
            "// calcula a média das notas",
            "// linha 7 do programa",
            "// escrevi isto ontem",
          ]),
        ],
      },
      {
        title: "Valores numéricos e lógicos em Portugol",
        summary: [
          "Casas decimais usam ponto: 7.5, nunca 7,5.",
          "Um inteiro cabe em uma variável real, mas um real não cabe em uma inteira.",
          "Uma comparação gera um valor lógico: 5 > 3 vale verdadeiro.",
        ],
        questions: [
          cards("Como escrever sete e meio no código?", ["7.5", "7,5", "7:5"]),
          cards("Qual atribuição dá erro se idade é inteiro?", [
            "idade <- 15.7",
            "idade <- 15",
            "idade <- 0",
          ]),
          list("A variável nota é real. Posso fazer nota <- 8?", [
            "Sim, o inteiro cabe no real",
            "Não, só com aspas",
            "Não, precisa ser 8,0",
          ]),
          list("Qual atribuição está certa se ok é logico?", [
            "ok <- verdadeiro",
            'ok <- "verdadeiro"',
            "ok <- 1.5",
          ]),
          cards("Se maior é logico, quanto vale maior <- 5 > 3?", [
            "verdadeiro",
            "falso",
            "5",
          ]),
          cards("Se teste é logico, quanto vale teste <- 2 > 9?", [
            "falso",
            "verdadeiro",
            "7",
          ]),
          cards("nome é caractere. Qual atribuição está certa?", [
            'nome <- "Ana"',
            "nome <- Ana",
            "nome <- 10 + 2",
          ]),
          cards(
            "O que aparece na tela?\na <- 10\nb <- 20\na <- b\nescreval(a)",
            ["20", "10", "30"],
          ),
          list("Para trocar os valores de a e b, o que é preciso?", [
            "Uma variável auxiliar",
            "Duas constantes",
            "Apagar as duas",
          ]),
          cards(
            "O que aparece na tela?\na <- 1\nb <- 2\naux <- a\na <- b\nb <- aux\nescreval(a)\nescreval(b)",
            ["2 e 1", "1 e 2", "2 e 2"],
          ),
        ],
      },
    ],
  },
  {
    title: "Unidade 5 · Variáveis e tipos em Python",
    description: "Aulas 26 a 30",
    goal: "Usar variáveis, números, textos e valores lógicos em Python e converter entre os tipos.",
    lessons: [
      {
        title: "Variáveis em Python",
        summary: [
          "Em Python não se declara o tipo: basta atribuir. idade = 16",
          'O sinal = significa "recebe". A comparação usa ==.',
          "O estilo comum é o snake_case: nota_final, preco_total.",
        ],
        questions: [
          list("Como criar uma variável idade com 16 em Python?", [
            "idade = 16",
            "idade <- 16",
            'idade: inteiro = "16"',
          ]),
          list("O que o sinal = faz em Python?", [
            "Atribui um valor",
            "Compara dois valores",
            "Soma dois valores",
          ]),
          list("É preciso declarar o tipo antes em Python?", [
            "Não, ele descobre pelo valor",
            "Sim, com a palavra var",
            "Sim, no fim do arquivo",
          ]),
          cards("Qual nome segue o estilo comum do Python?", [
            "nota_final",
            "NotaFinal!",
            "nota final",
          ]),
          cards("O que aparece na tela?\nx = 3\nx = 8\nprint(x)", [
            "8",
            "3",
            "11",
          ]),
          cards("O que aparece na tela?\na = 5\nb = a\na = 1\nprint(b)", [
            "5",
            "1",
            "6",
          ]),
          list("Nome e nome são a mesma variável em Python?", [
            "Não, são diferentes",
            "Sim, é tudo igual",
            "Só dentro do print",
          ]),
          cards("Qual destes nomes não pode ser usado?", [
            "for",
            "forma",
            "formula",
          ]),
          list("O que acontece?\nprint(total)\ntotal = 10", [
            "Erro: total ainda não existe",
            "Mostra 10 na tela",
            "Mostra a palavra total",
          ]),
          cards("O que aparece na tela?\na, b = 2, 7\nprint(b)", [
            "7",
            "2",
            "2, 7",
          ]),
        ],
      },
      {
        title: "Tipos em Python",
        summary: [
          "int: inteiros. float: com casas decimais. str: textos. bool: True ou False.",
          "type(x) mostra o tipo de x.",
          "O mesmo nome pode receber outro tipo depois, mas isso costuma confundir.",
        ],
        questions: [
          cards("Qual é o tipo de 25?", ["int", "float", "str"]),
          cards("Qual é o tipo de 3.14?", ["float", "int", "bool"]),
          cards('Qual é o tipo de "Ceará"?', ["str", "bool", "int"]),
          cards("Qual é o tipo de True?", ["bool", "str", "int"]),
          cards('Qual é o tipo de "10"?', ["str", "int", "float"]),
          cards("Qual função mostra o tipo de um valor?", [
            "type()",
            "print()",
            "tipo()",
          ]),
          cards("O tipo inteiro do Portugol corresponde a qual do Python?", [
            "int",
            "str",
            "bool",
          ]),
          cards("O tipo caractere do Portugol corresponde a qual do Python?", [
            "str",
            "float",
            "int",
          ]),
          cards("O tipo real do Portugol corresponde a qual do Python?", [
            "float",
            "bool",
            "str",
          ]),
          cards("Qual é o tipo de 8.0?", ["float", "int", "str"]),
        ],
      },
      {
        title: "Números em Python",
        summary: [
          "Casas decimais usam ponto. A vírgula tem outro significado.",
          "Pode-se usar _ para facilitar a leitura: 1_000_000.",
          "round(x, 2) arredonda para 2 casas. abs(x) tira o sinal de menos.",
        ],
        questions: [
          cards("Como escrever dois e meio em Python?", [
            "2.5",
            "2,5",
            '"2 e meio"',
          ]),
          cards("O que aparece na tela?\nprint(round(3.14159, 2))", [
            "3.14",
            "3.1",
            "3",
          ]),
          cards("O que aparece na tela?\nprint(abs(-7))", ["7", "-7", "0"]),
          cards("O que aparece na tela?\nprint(1_000 + 1)", [
            "1001",
            "1_001",
            "11",
          ]),
          cards("O que aparece na tela?\nprint(5 + 2.0)", [
            "7.0",
            "7",
            "5 2.0",
          ]),
          cards("O que aparece na tela?\nprint(10 / 2)", ["5.0", "5", "2"]),
          cards("O que aparece na tela?\nprint(max(4, 9, 2))", [
            "9",
            "4",
            "15",
          ]),
          cards("O que aparece na tela?\nprint(min(4, 9, 2))", ["2", "4", "9"]),
          cards("O que aparece na tela?\nx = 10\nx = x - 3\nprint(x)", [
            "7",
            "10",
            "-3",
          ]),
          cards("O que aparece na tela?\nx = 2\nx += 5\nprint(x)", [
            "7",
            "5",
            "25",
          ]),
        ],
      },
      {
        title: "Textos em Python",
        summary: [
          "Texto (string) vai entre aspas simples ou duplas.",
          "+ junta textos e * repete. len() conta os caracteres.",
          "upper() deixa em maiúsculas e lower() em minúsculas.",
        ],
        questions: [
          cards('O que aparece na tela?\nprint("Olá, " + "Ana")', [
            "Olá, Ana",
            "Olá, + Ana",
            "OláAna",
          ]),
          cards('O que aparece na tela?\nprint("Oi" * 3)', [
            "OiOiOi",
            "Oi3",
            "Oi * 3",
          ]),
          cards('O que aparece na tela?\nprint(len("casa"))', [
            "4",
            "3",
            "casa",
          ]),
          cards('O que aparece na tela?\nprint("ceará".upper())', [
            "CEARÁ",
            "Ceará",
            "ceará",
          ]),
          cards('O que aparece na tela?\nprint("2" + "3")', [
            "23",
            "5",
            "2 + 3",
          ]),
          list('O que acontece?\nprint("Idade: " + 15)', [
            "Erro: não junta texto com número",
            "Mostra Idade: 15",
            "Mostra Idade: + 15",
          ]),
          cards('O que aparece na tela?\nprint(len("bom dia"))', [
            "7",
            "6",
            "2",
          ]),
          cards('O que aparece na tela?\nnome = "Rui"\nprint("nome")', [
            "nome",
            "Rui",
            '"nome"',
          ]),
          cards('O que aparece na tela?\nnome = "Rui"\nprint(nome[0])', [
            "R",
            "u",
            "Rui",
          ]),
          cards("Qual texto está escrito certo?", [
            "'Bom dia'",
            "'Bom dia\"",
            "Bom dia",
          ]),
        ],
      },
      {
        title: "Constantes, comentários e booleanos",
        summary: [
          "Python não tem constante de verdade. Por acordo, usamos MAIÚSCULAS: PI = 3.14159",
          "Comentário começa com #.",
          "True e False têm a primeira letra maiúscula.",
        ],
        questions: [
          cards("Como começa um comentário em Python?", ["#", "//", "<!--"]),
          list("Como se indica uma constante em Python?", [
            "Com o nome em maiúsculas",
            "Com a palavra const",
            "Com dois sinais de igual",
          ]),
          cards("Qual destes parece uma constante?", [
            "TAXA = 0.1",
            "taxa = 0.1",
            "Taxa == 0.1",
          ]),
          cards('O que aparece na tela?\n# print("A")\nprint("B")', [
            "B",
            "A",
            "A B",
          ]),
          cards("Qual é o valor verdadeiro em Python?", [
            "True",
            "true",
            "verdadeiro",
          ]),
          cards("O que aparece na tela?\nprint(5 > 3)", [
            "True",
            "False",
            "5 > 3",
          ]),
          cards("O que aparece na tela?\nprint(2 == 3)", [
            "False",
            "True",
            "2",
          ]),
          list("O que acontece?\nativo = true", [
            "Erro: o certo é True",
            "A variável fica verdadeira",
            "A variável vira texto",
          ]),
          list("Para que servem os comentários?", [
            "Explicar o código para pessoas",
            "Acelerar o programa",
            "Mostrar avisos ao usuário",
          ]),
          list("O que aparece na tela?\nx = 4  # valor inicial\nprint(x)", [
            "4",
            "valor inicial",
            "4 # valor inicial",
          ]),
        ],
      },
      {
        title: "Conversão entre tipos",
        summary: [
          'int("5") vira o número 5. float("2.5") vira 2.5. str(5) vira o texto "5".',
          "int(7.9) corta a parte decimal e dá 7. Ele não arredonda.",
          "Converter texto que não é número dá erro.",
        ],
        questions: [
          cards('O que aparece na tela?\nprint(int("5") + 1)', [
            "6",
            "51",
            "5",
          ]),
          cards('O que aparece na tela?\nprint(str(5) + "1")', [
            "51",
            "6",
            "5 1",
          ]),
          cards("O que aparece na tela?\nprint(int(7.9))", ["7", "8", "7.9"]),
          cards("O que aparece na tela?\nprint(float(3))", ["3.0", "3", "0.3"]),
          cards('O que aparece na tela?\nprint(float("2.5") * 2)', [
            "5.0",
            "2.52.5",
            "4.5",
          ]),
          list('O que acontece?\nint("dez")', [
            "Erro: não é um número",
            "Resulta em 10",
            "Resulta em 0",
          ]),
          list('Como juntar o texto "Total: " com o número t?', [
            '"Total: " + str(t)',
            '"Total: " + t',
            '"Total: " + int(t)',
          ]),
          cards(
            'O que aparece na tela?\na = "4"\nb = "2"\nprint(int(a) * int(b))',
            ["8", "42", "44"],
          ),
          cards('O que aparece na tela?\na = "4"\nprint(a * 2)', [
            "44",
            "8",
            "4 2",
          ]),
          cards("Qual função transforma texto em número com casas decimais?", [
            "float()",
            "str()",
            "len()",
          ]),
        ],
      },
    ],
  },
  {
    title: "Unidade 6 · Entrada, saída e cálculos em Portugol",
    description: "Aulas 31 a 35",
    goal: "Conversar com o usuário usando leia e escreva e fazer contas com os operadores aritméticos.",
    lessons: [
      {
        title: "Entrada de dados com leia",
        summary: [
          "leia(variavel) para o programa e espera o usuário digitar.",
          "Antes do leia, mostre uma mensagem dizendo o que digitar.",
          "Dá para ler várias de uma vez: leia(a, b).",
        ],
        questions: [
          list("Para que serve o comando leia?", [
            "Receber um dado do usuário",
            "Mostrar um dado na tela",
            "Abrir um arquivo de texto",
          ]),
          cards("Qual linha lê a idade?", [
            "leia(idade)",
            'leia("idade")',
            "escreva(idade)",
          ]),
          list("Por que usar escreva antes de leia?", [
            "Para dizer o que deve ser digitado",
            "Para declarar a variável",
            "Para o programa rodar mais rápido",
          ]),
          cards("O programa parou e ficou esperando. Qual comando pode ser?", [
            "leia",
            "escreval",
            "fimalgoritmo",
          ]),
          cards("O usuário digita 7. Quanto vale n?\nleia(n)\nn <- n + 1", [
            "8",
            "7",
            "1",
          ]),
          cards(
            "O usuário digita 3 e depois 4. Quanto vale b?\nleia(a)\nleia(b)",
            ["4", "3", "7"],
          ),
          cards(
            "A variável idade é inteiro e o usuário digita quinze por extenso. O que acontece?",
            ["Erro de tipo", "Vira 15", "Vira 0"],
          ),
          list("Qual ordem está correta?", [
            "Mostrar mensagem, ler, calcular, mostrar",
            "Ler, calcular, mostrar mensagem, declarar",
            "Calcular, ler, mostrar, declarar",
          ]),
          cards("Como ler duas notas em uma linha?", [
            "leia(n1, n2)",
            "leia n1 e n2",
            "leia(n1) + (n2)",
          ]),
          list('O que está errado?\nescreva("Seu nome: ")\nleia("nome")', [
            "nome não deve ter aspas",
            "Falta o fimalgoritmo",
            "escreva não aceita texto",
          ]),
        ],
      },
      {
        title: "Saída de dados com escreva",
        summary: [
          "Texto entre aspas aparece como está. Variável sem aspas mostra o valor.",
          'A vírgula junta partes: escreva("Total: ", t)',
          "t:0:2 mostra o número com 2 casas decimais.",
        ],
        questions: [
          cards('O que aparece na tela?\nx <- 10\nescreval("x")', [
            "x",
            "10",
            '"x"',
          ]),
          cards("O que aparece na tela?\nx <- 10\nescreval(x)", [
            "10",
            "x",
            '"10"',
          ]),
          list("Qual linha mostra Total: e o valor de t?", [
            'escreva("Total: ", t)',
            'escreva("Total: t")',
            'escreva(Total: "t")',
          ]),
          list('O que aparece na tela?\nescreva("A")\nescreva("B")', [
            "AB na mesma linha",
            "A e B em linhas separadas",
            "Só o B",
          ]),
          list('O que aparece na tela?\nescreval("A")\nescreval("B")', [
            "A e B em linhas separadas",
            "AB na mesma linha",
            "Só o A",
          ]),
          cards("Para mostrar 7.5 como 7.50, o que usar?", [
            "n:0:2",
            "n:2",
            "n + 2",
          ]),
          list('O que está errado?\nescreva("Olá)', [
            "Falta fechar as aspas",
            "Falta a variável",
            "Sobra um parêntese",
          ]),
          list("Para o usuário entender o resultado, o que é melhor?", [
            'escreva("Média: ", m)',
            "escreva(m)",
            'escreva("m")',
          ]),
          cards("O que aparece na tela?\nescreval(2 + 3)", [
            "5",
            "2 + 3",
            "23",
          ]),
          cards('O que aparece na tela?\nescreval("2 + 3")', [
            "2 + 3",
            "5",
            "23",
          ]),
        ],
      },
      {
        title: "Operadores aritméticos em Portugol",
        summary: [
          "+ soma, - subtrai, * multiplica, / divide, ^ é potência.",
          "\\ é a divisão inteira e mod é o resto. 17 \\ 5 = 3 e 17 mod 5 = 2.",
          "n mod 2 = 0 quer dizer que n é par.",
        ],
        questions: [
          cards("Qual operador multiplica?", ["*", "x", "^"]),
          cards("Qual operador calcula a potência?", ["^", "*", "/"]),
          cards("O que aparece na tela?\nescreval(2 ^ 3)", ["8", "6", "5"]),
          cards("O que aparece na tela?\nescreval(17 mod 5)", ["2", "3", "5"]),
          cards("O que aparece na tela?\nescreval(17 \\ 5)", ["3", "2", "3.4"]),
          cards("O que aparece na tela?\nescreval(10 mod 2)", ["0", "5", "2"]),
          cards("Quanto vale 7 / 2?", ["3.5", "3", "1"]),
          cards("Como saber se n é par?", [
            "n mod 2 = 0",
            "n / 2 = 0",
            "n ^ 2 = 0",
          ]),
          cards("O que aparece na tela?\nescreval(20 mod 6)", ["2", "3", "0"]),
          cards(
            "Há 50 ovos em caixas de 12. Qual conta mostra as caixas cheias?",
            ["50 \\ 12", "50 mod 12", "50 * 12"],
          ),
        ],
      },
      {
        title: "Ordem das operações",
        summary: [
          "Primeiro parênteses, depois potência, depois * / \\ mod, por último + e -.",
          "Com a mesma prioridade, vale a ordem da esquerda para a direita.",
          "Na dúvida, use parênteses.",
        ],
        questions: [
          cards("O que aparece na tela?\nescreval(2 + 3 * 4)", [
            "14",
            "20",
            "24",
          ]),
          cards("O que aparece na tela?\nescreval((2 + 3) * 4)", [
            "20",
            "14",
            "24",
          ]),
          cards("O que aparece na tela?\nescreval(10 - 4 - 3)", [
            "3",
            "9",
            "17",
          ]),
          cards("O que aparece na tela?\nescreval(2 * 3 ^ 2)", [
            "18",
            "36",
            "12",
          ]),
          cards("O que aparece na tela?\nescreval(20 - 2 * 5)", [
            "10",
            "90",
            "13",
          ]),
          cards("O que aparece na tela?\nescreval(8 + 6 mod 4)", [
            "10",
            "2",
            "14",
          ]),
          cards("Qual expressão calcula a média de a e b?", [
            "(a + b) / 2",
            "a + b / 2",
            "a / 2 + b",
          ]),
          cards("Com a = 6 e b = 8, quanto vale a + b / 2?", ["10", "7", "14"]),
          cards("Qual operação é feita primeiro em 5 + 2 * 3?", [
            "2 * 3",
            "5 + 2",
            "5 * 3",
          ]),
          cards("O que aparece na tela?\nescreval((10 + 2) \\ (1 + 3))", [
            "3",
            "13",
            "4",
          ]),
        ],
      },
      {
        title: "Programas completos em Portugol",
        summary: [
          "Siga sempre: declarar, ler, calcular, mostrar.",
          "Faça o teste de mesa com valores simples.",
          "Dê nomes que expliquem o conteúdo.",
        ],
        questions: [
          cards(
            "O usuário digita 4 e 5. O que o programa mostra?\nleia(b, h)\narea <- b * h\nescreval(area)",
            ["20", "9", "45"],
          ),
          list("Qual linha falta?\nleia(preco)\n______\nescreval(final)", [
            "final <- preco * 0.9",
            "preco <- final",
            "leia(final)",
          ]),
          cards(
            "O usuário digita 10. O que aparece?\nleia(n)\nescreval(n * 2)",
            ["20", "10", "102"],
          ),
          list("Qual linha calcula o ano de nascimento?", [
            "nasc <- ano - idade",
            "nasc <- ano + idade",
            "nasc <- idade - ano",
          ]),
          cards("Qual fórmula converte horas em minutos?", [
            "h * 60",
            "h / 60",
            "h + 60",
          ]),
          cards(
            "O usuário digita 125. O que aparece?\nleia(s)\nescreval(s \\ 60)\nescreval(s mod 60)",
            ["2 e 5", "5 e 2", "2 e 0"],
          ),
          cards(
            "O usuário digita 100. O que aparece?\nleia(v)\nv <- v + v * 0.1\nescreval(v)",
            ["110", "100.1", "10"],
          ),
          list(
            "O que está errado neste programa?\nmedia <- (n1 + n2) / 2\nleia(n1, n2)\nescreval(media)",
            [
              "A conta vem antes da leitura",
              "Falta o sinal de igual",
              "A divisão deveria ser por 3",
            ],
          ),
          cards("Com raio 2 e PI 3.14, quanto vale a área PI * r ^ 2?", [
            "12.56",
            "6.28",
            "39.43",
          ]),
          list("O salário tem desconto de 8%. Qual linha está certa?", [
            "liquido <- sal * 0.92",
            "liquido <- sal * 0.8",
            "liquido <- sal - 8",
          ]),
        ],
      },
      {
        title: "Revisão: Portugol básico",
        summary: [
          "Revise variáveis, tipos, entrada, saída e contas em Portugol.",
          "Faça o teste de mesa no caderno antes de responder.",
          "Volte às atividades em que você mais errou.",
        ],
        questions: [
          cards("Qual comando recebe dados?", ["leia", "escreva", "var"]),
          cards("Qual tipo serve para a altura 1.72?", [
            "real",
            "inteiro",
            "caractere",
          ]),
          cards("Qual linha está errada?", ["10 <- x", "x <- 10", "x <- y"]),
          cards("O que aparece na tela?\na <- 7\nb <- 2\nescreval(a mod b)", [
            "1",
            "3",
            "3.5",
          ]),
          cards(
            "O que aparece na tela?\nx <- 2\ny <- x * 3\nx <- y - 1\nescreval(x)",
            ["5", "6", "2"],
          ),
          cards("O que aparece na tela?\na <- 5\na <- a * a\nescreval(a)", [
            "25",
            "10",
            "5",
          ]),
          cards("Qual parte do programa guarda as declarações?", [
            "var",
            "inicio",
            "fimalgoritmo",
          ]),
          cards(
            "O que aparece na tela?\nn <- 47\nescreval(n \\ 10)\nescreval(n mod 10)",
            ["4 e 7", "7 e 4", "4.7 e 0"],
          ),
          cards("O que aparece na tela?\nescreval(1 + 2 + 3 / 3)", [
            "4",
            "2",
            "3",
          ]),
          list("Qual é a melhor mensagem para pedir a nota?", [
            "Digite a nota de 0 a 10:",
            "Digite:",
            "Nota",
          ]),
        ],
      },
    ],
  },
  {
    title: "Unidade 7 · Entrada, saída e cálculos em Python",
    description: "Aulas 36 a 40",
    goal: "Usar input, print, f-string e os operadores aritméticos do Python em programas completos.",
    lessons: [
      {
        title: "Entrada de dados com input",
        summary: [
          "input() lê o que o usuário digita e sempre devolve texto.",
          "Para número, converta: int(input()) ou float(input()).",
          'A mensagem vai dentro do input: input("Seu nome: ")',
        ],
        questions: [
          cards("Qual função lê o que o usuário digita?", [
            "input()",
            "print()",
            "leia()",
          ]),
          cards("O input() devolve qual tipo?", ["str", "int", "float"]),
          cards("Como ler um número inteiro?", [
            "n = int(input())",
            "n = input(int)",
            "int = input(n)",
          ]),
          list("Como ler um preço com centavos?", [
            "p = float(input())",
            "p = int(input())",
            "p = str(input())",
          ]),
          cards(
            "O usuário digita 5. O que aparece?\nn = input()\nprint(n + n)",
            ["55", "10", "5"],
          ),
          cards(
            "O usuário digita 5. O que aparece?\nn = int(input())\nprint(n + n)",
            ["10", "55", "5"],
          ),
          list("Como mostrar uma mensagem ao pedir o nome?", [
            'input("Nome: ")',
            'input() "Nome"',
            "print(input) Nome",
          ]),
          cards("O usuário digita abc. O que acontece?\nn = int(input())", [
            "Erro de valor",
            "n fica com 0",
            "n fica com 3",
          ]),
          cards("O leia do Portugol equivale a quê em Python?", [
            "input",
            "print",
            "type",
          ]),
          list(
            'O que está errado?\nidade = input("Idade: ")\nprint(idade + 1)',
            [
              "Falta converter para int",
              "Falta fechar aspas",
              "O print não soma",
            ],
          ),
        ],
      },
      {
        title: "Saída com print e f-string",
        summary: [
          "print aceita várias partes separadas por vírgula e põe um espaço entre elas.",
          'f-string: print(f"Olá, {nome}") coloca o valor dentro do texto.',
          "{x:.2f} mostra com 2 casas decimais.",
        ],
        questions: [
          cards('O que aparece na tela?\nnome = "Ana"\nprint("Oi,", nome)', [
            "Oi, Ana",
            "OiAna",
            "Oi, nome",
          ]),
          cards('O que aparece na tela?\nx = 5\nprint(f"x vale {x}")', [
            "x vale 5",
            "x vale {x}",
            "x vale x",
          ]),
          cards('O que aparece na tela?\nx = 5\nprint("x vale {x}")', [
            "x vale {x}",
            "x vale 5",
            "Erro",
          ]),
          cards('O que aparece na tela?\np = 3.5\nprint(f"{p:.2f}")', [
            "3.50",
            "3.5",
            "4",
          ]),
          cards('O que aparece na tela?\nprint("A", "B", sep="-")', [
            "A-B",
            "A B",
            "AB-",
          ]),
          cards('O que aparece na tela?\nprint("A", end="")\nprint("B")', [
            "AB",
            "A B",
            "BA",
          ]),
          list("O que a letra f faz antes das aspas?", [
            "Permite usar {variável} no texto",
            "Deixa o texto em negrito",
            "Transforma o texto em float",
          ]),
          cards(
            'O que aparece na tela?\na = 2\nb = 3\nprint(f"{a} + {b} = {a + b}")',
            ["2 + 3 = 5", "a + b = 5", "2 + 3 = a + b"],
          ),
          list("Qual linha mostra R$ 12.00?", [
            'print(f"R$ {12:.2f}")',
            'print("R$ {12:.2f}")',
            "print(R$ 12.00)",
          ]),
          list('O que aparece na tela?\nprint("a\\nb")', [
            "a e b em linhas separadas",
            "a\\nb",
            "a n b",
          ]),
        ],
      },
      {
        title: "Operadores aritméticos em Python",
        summary: [
          "+ - * / como no Portugol. ** é potência, // é divisão inteira e % é o resto.",
          "A divisão / sempre dá float: 8 / 2 é 4.0.",
          "n % 2 == 0 indica número par.",
        ],
        questions: [
          cards("Qual operador é a potência em Python?", ["**", "^", "^^"]),
          cards("Qual operador é o resto da divisão em Python?", [
            "%",
            "/",
            "mod",
          ]),
          cards("Qual operador é a divisão inteira em Python?", [
            "//",
            "/",
            "%",
          ]),
          cards("O que aparece na tela?\nprint(2 ** 4)", ["16", "8", "6"]),
          cards("O que aparece na tela?\nprint(17 % 5)", ["2", "3", "3.4"]),
          cards("O que aparece na tela?\nprint(17 // 5)", ["3", "2", "3.4"]),
          cards("O que aparece na tela?\nprint(8 / 2)", ["4.0", "4", "2"]),
          cards("O que aparece na tela?\nprint(9 % 3)", ["0", "3", "1"]),
          cards("O que aparece na tela?\nprint(7 % 2)", ["1", "3", "0"]),
          cards("O mod do Portugol é qual operador em Python?", [
            "%",
            "//",
            "**",
          ]),
        ],
      },
      {
        title: "Expressões em Python",
        summary: [
          "A ordem é a mesma: parênteses, potência, * / // %, + e -.",
          "x += 1 é o mesmo que x = x + 1. Há também -=, *= e /=.",
          "import math dá funções extras, como math.sqrt (raiz) e math.pi.",
        ],
        questions: [
          cards("O que aparece na tela?\nprint(2 + 3 * 2 ** 2)", [
            "14",
            "20",
            "100",
          ]),
          cards("O que aparece na tela?\nprint((1 + 2) * 3)", ["9", "7", "6"]),
          cards("O que aparece na tela?\nprint(10 - 2 - 3)", ["5", "11", "-5"]),
          cards("O que aparece na tela?\nx = 10\nx -= 4\nprint(x)", [
            "6",
            "4",
            "14",
          ]),
          cards("O que aparece na tela?\nx = 3\nx *= 5\nprint(x)", [
            "15",
            "8",
            "35",
          ]),
          cards("O que aparece na tela?\nimport math\nprint(math.sqrt(25))", [
            "5.0",
            "625",
            "12.5",
          ]),
          cards("O que aparece na tela?\nprint(16 ** 0.5)", [
            "4.0",
            "8.0",
            "256",
          ]),
          cards("x += 2 é o mesmo que quê?", [
            "x = x + 2",
            "x = 2",
            "x = x * 2",
          ]),
          cards("O que aparece na tela?\nprint(7 // 2 * 2)", ["6", "7", "1"]),
          cards("Qual expressão é a média de três notas?", [
            "(a + b + c) / 3",
            "a + b + c / 3",
            "a + b + c // 3",
          ]),
        ],
      },
      {
        title: "Programas completos em Python",
        summary: [
          "A receita é igual à do Portugol: ler, calcular, mostrar.",
          "Converta logo na leitura.",
          "Teste com valores simples antes de entregar.",
        ],
        questions: [
          cards(
            "O usuário digita 3 e 4. O que aparece?\nb = float(input())\nh = float(input())\nprint(b * h / 2)",
            ["6.0", "12.0", "3.5"],
          ),
          cards(
            "O usuário digita 200. O que aparece?\nv = float(input())\nprint(v * 0.9)",
            ["180.0", "199.1", "20.0"],
          ),
          cards(
            'O usuário digita 135. O que aparece?\nm = int(input())\nprint(f"{m // 60}h{m % 60}")',
            ["2h15", "2h25", "1h35"],
          ),
          list("Qual linha calcula o troco?", [
            "troco = pago - total",
            "troco = total - pago",
            "troco = pago + total",
          ]),
          cards(
            "O usuário digita 25. O que aparece?\nc = float(input())\nprint(c * 1.8 + 32)",
            ["77.0", "45.0", "57.0"],
          ),
          cards("Qual linha converte metros em centímetros?", [
            "cm = m * 100",
            "cm = m / 100",
            "cm = m + 100",
          ]),
          cards(
            "O que aparece na tela?\na = 3\nb = 9\na, b = b, a\nprint(a, b)",
            ["9 3", "3 9", "9 9"],
          ),
          cards("O que aparece na tela?\nn = 482\nprint(n // 100)", [
            "4",
            "82",
            "2",
          ]),
          cards("O que aparece na tela?\nn = 482\nprint(n % 10)", [
            "2",
            "4",
            "48",
          ]),
          list("Qual código está correto para o dobro de um número?", [
            "n = int(input())\nprint(n * 2)",
            "n = input()\nprint(n * 2)",
            "print(n * 2)\nn = int(input())",
          ]),
        ],
      },
      {
        title: "Portugol e Python lado a lado",
        summary: [
          "leia vira input, escreva vira print, <- vira =, // vira #.",
          "\\ vira //, mod vira %, ^ vira **.",
          "A lógica é a mesma. Só muda a escrita.",
        ],
        questions: [
          cards('Qual é o equivalente em Python?\nescreval("Oi")', [
            'print("Oi")',
            'input("Oi")',
            'write("Oi")',
          ]),
          cards("Qual é o equivalente em Python?\nx <- 10", [
            "x = 10",
            "x == 10",
            "x : 10",
          ]),
          cards("Qual é o equivalente em Python?\nr <- a mod b", [
            "r = a % b",
            "r = a // b",
            "r = a ** b",
          ]),
          cards("Qual é o equivalente em Python?\np <- a ^ 2", [
            "p = a ** 2",
            "p = a ^ 2",
            "p = a * 2 * 2",
          ]),
          cards("Qual é o equivalente em Portugol?\nq = a // b", [
            "q <- a \\ b",
            "q <- a / b",
            "q <- a mod b",
          ]),
          cards("Qual é o equivalente em Python se n é inteiro?\nleia(n)", [
            "n = int(input())",
            "n = print()",
            "int(n) = leia",
          ]),
          cards("// é o quê em Python?", [
            "Divisão inteira",
            "Comentário",
            "Potência",
          ]),
          cards("// é o quê no VisuAlg?", [
            "Comentário",
            "Divisão inteira",
            "Resto",
          ]),
          list("Qual diferença existe entre os dois?", [
            "Portugol exige declarar o tipo",
            "Python não faz contas",
            "Portugol não tem variáveis",
          ]),
          list("Em Python, o que marca o fim de um bloco?", [
            "A volta do espaço no começo da linha",
            "A palavra fimalgoritmo",
            "Um ponto e vírgula",
          ]),
        ],
      },
    ],
  },
  {
    title: "Unidade 8 · Expressões lógicas em Portugol",
    description: "Aulas 41 a 45",
    goal: "Comparar valores, combinar condições com E, OU e NÃO e montar tabelas verdade.",
    lessons: [
      {
        title: "Operadores relacionais em Portugol",
        summary: [
          "Comparam dois valores e devolvem verdadeiro ou falso.",
          "São eles: > < >= <= = (igual) e <> (diferente).",
          "No VisuAlg, = compara e <- atribui.",
        ],
        questions: [
          cards("Qual operador significa diferente no VisuAlg?", [
            "<>",
            "!=",
            "=/",
          ]),
          cards("Qual operador significa maior ou igual?", [">=", "=>", ">>"]),
          cards("Qual operador compara igualdade no VisuAlg?", [
            "=",
            "<-",
            "==",
          ]),
          cards("Quanto vale 7 > 7?", ["falso", "verdadeiro", "7"]),
          cards("Quanto vale 7 >= 7?", ["verdadeiro", "falso", "7"]),
          cards("Quanto vale 5 <> 5?", ["falso", "verdadeiro", "0"]),
          cards("Com x = 4, quanto vale x + 1 = 5?", [
            "verdadeiro",
            "falso",
            "4",
          ]),
          cards("Qual expressão testa se a idade é 18 ou mais?", [
            "idade >= 18",
            "idade > 18",
            "idade = 18",
          ]),
          cards("Qual expressão testa se n é ímpar?", [
            "n mod 2 = 1",
            "n mod 2 = 0",
            "n / 2 = 1",
          ]),
          cards("Qual expressão testa se o estoque acabou?", [
            "estoque = 0",
            "estoque <- 0",
            "estoque > 0",
          ]),
        ],
      },
      {
        title: "Operador E",
        summary: [
          "A expressão com e só é verdadeira se todas as partes forem verdadeiras.",
          "Use quando tudo é exigido ao mesmo tempo.",
          "Faixa de valores: (x >= 1) e (x <= 10). Use parênteses em cada comparação.",
        ],
        questions: [
          cards("Quanto vale verdadeiro e falso?", [
            "falso",
            "verdadeiro",
            "Dá erro",
          ]),
          cards("Quanto vale verdadeiro e verdadeiro?", [
            "verdadeiro",
            "falso",
            "Dá erro",
          ]),
          cards("Quanto vale (5 > 3) e (2 > 4)?", ["falso", "verdadeiro", "5"]),
          cards("Quanto vale (5 > 3) e (4 > 2)?", ["verdadeiro", "falso", "4"]),
          list("Para passar: nota 6 e frequência 75. Qual expressão usar?", [
            "(nota >= 6) e (freq >= 75)",
            "(nota >= 6) ou (freq >= 75)",
            "(nota >= 6) e (freq < 75)",
          ]),
          list("Qual expressão testa se x está entre 1 e 10?", [
            "(x >= 1) e (x <= 10)",
            "(x >= 1) ou (x <= 10)",
            "(x <= 1) e (x >= 10)",
          ]),
          cards("Com x = 15, quanto vale (x > 10) e (x < 20)?", [
            "verdadeiro",
            "falso",
            "15",
          ]),
          cards("Com x = 20, quanto vale (x > 10) e (x < 20)?", [
            "falso",
            "verdadeiro",
            "20",
          ]),
          cards("Quantas partes falsas bastam para o e dar falso?", [
            "1",
            "2",
            "Todas",
          ]),
          cards(
            "Login: usuário certo e senha errada. Com o operador e, o resultado é?",
            ["falso", "verdadeiro", "Metade"],
          ),
        ],
      },
      {
        title: "Operador OU",
        summary: [
          "A expressão com ou é verdadeira se pelo menos uma parte for verdadeira.",
          "Só é falsa quando todas as partes são falsas.",
          "Use quando basta uma das opções.",
        ],
        questions: [
          cards("Quanto vale verdadeiro ou falso?", [
            "verdadeiro",
            "falso",
            "Dá erro",
          ]),
          cards("Quanto vale falso ou falso?", [
            "falso",
            "verdadeiro",
            "Dá erro",
          ]),
          cards("Quanto vale (1 > 3) ou (8 > 4)?", [
            "verdadeiro",
            "falso",
            "8",
          ]),
          cards("Quanto vale (1 > 3) ou (4 > 8)?", [
            "falso",
            "verdadeiro",
            "4",
          ]),
          list("Desconto para estudante ou idoso. Qual expressão usar?", [
            "estudante ou (idade >= 60)",
            "estudante e (idade >= 60)",
            "nao estudante",
          ]),
          list("Qual expressão testa se o dia é sábado ou domingo?", [
            "(d = 7) ou (d = 1)",
            "(d = 7) e (d = 1)",
            "(d <> 7) e (d <> 1)",
          ]),
          list(
            "Uma nota é inválida se for menor que 0 ou maior que 10. Qual expressão?",
            [
              "(n < 0) ou (n > 10)",
              "(n < 0) e (n > 10)",
              "(n >= 0) ou (n <= 10)",
            ],
          ),
          cards("Com n = 11, quanto vale (n < 0) ou (n > 10)?", [
            "verdadeiro",
            "falso",
            "11",
          ]),
          cards("Com n = 5, quanto vale (n < 0) ou (n > 10)?", [
            "falso",
            "verdadeiro",
            "5",
          ]),
          cards("A frase (x > 0) e (x < 0) pode ser verdadeira?", [
            "Nunca",
            "Sempre",
            "Só com x = 0",
          ]),
        ],
      },
      {
        title: "Operador NÃO e prioridade",
        summary: [
          "nao inverte: nao verdadeiro é falso.",
          "Prioridade: nao, depois e, depois ou. Parênteses vêm antes de tudo.",
          "O contrário de x > 5 é x <= 5.",
        ],
        questions: [
          cards("Quanto vale nao verdadeiro?", [
            "falso",
            "verdadeiro",
            "Dá erro",
          ]),
          cards("Quanto vale nao (3 > 5)?", ["verdadeiro", "falso", "3"]),
          cards("Quanto vale nao (3 < 5)?", ["falso", "verdadeiro", "5"]),
          cards("nao (x > 5) é o mesmo que quê?", [
            "x <= 5",
            "x < 5",
            "x >= 5",
          ]),
          cards("nao (x = 5) é o mesmo que quê?", ["x <> 5", "x > 5", "x < 5"]),
          cards("Qual operador é resolvido primeiro?", ["nao", "e", "ou"]),
          cards("Quanto vale verdadeiro ou falso e falso?", [
            "verdadeiro",
            "falso",
            "Dá erro",
          ]),
          cards("Quanto vale (verdadeiro ou falso) e falso?", [
            "falso",
            "verdadeiro",
            "Dá erro",
          ]),
          cards("Quanto vale nao falso e verdadeiro?", [
            "verdadeiro",
            "falso",
            "Dá erro",
          ]),
          cards("A variável chovendo é logico. Como testar que não chove?", [
            "nao chovendo",
            "chovendo nao",
            "chovendo = nao",
          ]),
        ],
      },
      {
        title: "Tabela verdade",
        summary: [
          "A tabela verdade mostra o resultado para todas as combinações.",
          "Com 2 variáveis há 4 linhas; com 3 há 8.",
          "Monte uma coluna para cada parte e resolva aos poucos.",
        ],
        questions: [
          cards("Quantas linhas tem a tabela com 2 variáveis lógicas?", [
            "4",
            "2",
            "8",
          ]),
          cards("Quantas linhas tem a tabela com 3 variáveis lógicas?", [
            "8",
            "6",
            "3",
          ]),
          cards("Na tabela do E, quantas linhas dão verdadeiro?", [
            "1",
            "3",
            "2",
          ]),
          cards("Na tabela do OU, quantas linhas dão verdadeiro?", [
            "3",
            "1",
            "2",
          ]),
          cards("Na tabela do NÃO, quantas linhas há?", ["2", "4", "1"]),
          cards("A = V e B = F. Quanto vale A e (nao B)?", [
            "verdadeiro",
            "falso",
            "Dá erro",
          ]),
          cards("A = F e B = F. Quanto vale (nao A) e (nao B)?", [
            "verdadeiro",
            "falso",
            "Dá erro",
          ]),
          cards("A = V e B = V. Quanto vale (nao A) ou (nao B)?", [
            "falso",
            "verdadeiro",
            "Dá erro",
          ]),
          list("nao (A e B) é igual a qual expressão?", [
            "(nao A) ou (nao B)",
            "(nao A) e (nao B)",
            "A ou B",
          ]),
          list("Para que serve a tabela verdade?", [
            "Conferir todas as combinações",
            "Contar os erros do código",
            "Guardar as notas da turma",
          ]),
        ],
      },
    ],
  },
  {
    title: "Unidade 9 · Expressões lógicas em Python",
    description: "Aulas 46 a 50",
    goal: "Usar comparações e os operadores and, or e not em Python.",
    lessons: [
      {
        title: "Operadores relacionais em Python",
        summary: [
          "> < >= <= funcionam como no Portugol. Igual é == e diferente é !=.",
          "= atribui, == compara. Confundir os dois é o erro mais comum.",
          'Textos também podem ser comparados: "a" == "A" é False.',
        ],
        questions: [
          cards("Qual operador compara igualdade em Python?", [
            "==",
            "=",
            "<>",
          ]),
          cards("Qual operador significa diferente em Python?", [
            "!=",
            "<>",
            "=!",
          ]),
          cards("O que aparece na tela?\nprint(4 == 4)", [
            "True",
            "False",
            "4",
          ]),
          cards("O que aparece na tela?\nprint(4 != 4)", [
            "False",
            "True",
            "0",
          ]),
          cards("O que aparece na tela?\nprint(3 >= 5)", [
            "False",
            "True",
            "3",
          ]),
          cards('O que aparece na tela?\nprint("a" == "A")', [
            "False",
            "True",
            "Erro",
          ]),
          cards('O que aparece na tela?\nprint("5" == 5)', [
            "False",
            "True",
            "Erro",
          ]),
          cards("O que aparece na tela?\nx = 7\nprint(x % 2 == 1)", [
            "True",
            "False",
            "1",
          ]),
          cards("O que aparece na tela?\nx = 5\nprint(1 < x < 10)", [
            "True",
            "False",
            "Erro",
          ]),
          cards("O <> do Portugol corresponde a qual em Python?", [
            "!=",
            "==",
            "<=",
          ]),
        ],
      },
      {
        title: "Operador and",
        summary: [
          "and exige que tudo seja verdadeiro.",
          "Python aceita faixas diretas: 1 <= x <= 10.",
          "Se a primeira parte é falsa, o Python nem olha a segunda.",
        ],
        questions: [
          cards("O que aparece na tela?\nprint(True and False)", [
            "False",
            "True",
            "Erro",
          ]),
          cards("O que aparece na tela?\nprint(5 > 3 and 2 > 1)", [
            "True",
            "False",
            "5",
          ]),
          cards(
            "O que aparece na tela?\nn = 7\nf = 60\nprint(n >= 6 and f >= 75)",
            ["False", "True", "7"],
          ),
          cards("Como testar se x está entre 1 e 10?", [
            "1 <= x <= 10",
            "1 >= x >= 10",
            "x == 1, 10",
          ]),
          cards("Qual é o e do Portugol em Python?", ["and", "or", "&&&"]),
          cards(
            "O que aparece na tela?\nx = 12\nprint(x > 10 and x % 2 == 0)",
            ["True", "False", "12"],
          ),
          cards(
            "O que aparece na tela?\nx = 13\nprint(x > 10 and x % 2 == 0)",
            ["False", "True", "13"],
          ),
          list("A primeira parte do and é False. O que o Python faz?", [
            "Já responde False",
            "Testa tudo de novo",
            "Mostra um erro",
          ]),
          cards("O que aparece na tela?\nprint(True and True and False)", [
            "False",
            "True",
            "Erro",
          ]),
          list("Para entrar, é preciso ingresso e documento. Qual expressão?", [
            "ingresso and documento",
            "ingresso or documento",
            "not ingresso",
          ]),
        ],
      },
      {
        title: "Operador or",
        summary: [
          "or precisa de pelo menos uma parte verdadeira.",
          "Repita a comparação completa: x == 1 or x == 2. Escrever x == 1 or 2 está errado.",
          "Também dá para usar in: x in (1, 2).",
        ],
        questions: [
          cards("O que aparece na tela?\nprint(True or False)", [
            "True",
            "False",
            "Erro",
          ]),
          cards("O que aparece na tela?\nprint(3 > 5 or 4 > 6)", [
            "False",
            "True",
            "4",
          ]),
          cards("O que aparece na tela?\nx = 2\nprint(x == 1 or x == 2)", [
            "True",
            "False",
            "2",
          ]),
          cards("Qual é o ou do Portugol em Python?", ["or", "and", "ou"]),
          list("Qual expressão testa certo se x é 1 ou 2?", [
            "x == 1 or x == 2",
            "x == 1 or 2",
            "x == 1 and x == 2",
          ]),
          cards("O que aparece na tela?\nx = 5\nprint(x in (1, 2, 3))", [
            "False",
            "True",
            "5",
          ]),
          cards("O que aparece na tela?\nx = 3\nprint(x in (1, 2, 3))", [
            "True",
            "False",
            "3",
          ]),
          cards("O que aparece na tela?\nn = 11\nprint(n < 0 or n > 10)", [
            "True",
            "False",
            "11",
          ]),
          cards(
            'O que aparece na tela?\nd = "sábado"\nprint(d == "sábado" or d == "domingo")',
            ["True", "False", "sábado"],
          ),
          list("Quando o or dá False?", [
            "Quando tudo é falso",
            "Quando uma parte é falsa",
            "Quando tudo é verdadeiro",
          ]),
        ],
      },
      {
        title: "Operador not e prioridade",
        summary: [
          "not inverte o valor.",
          "Ordem: comparações, not, and, or.",
          "Use parênteses para deixar claro.",
        ],
        questions: [
          cards("O que aparece na tela?\nprint(not True)", [
            "False",
            "True",
            "not",
          ]),
          cards("O que aparece na tela?\nprint(not 5 > 8)", [
            "True",
            "False",
            "5",
          ]),
          cards("O que aparece na tela?\nprint(True or False and False)", [
            "True",
            "False",
            "Erro",
          ]),
          cards("O que aparece na tela?\nprint((True or False) and False)", [
            "False",
            "True",
            "Erro",
          ]),
          cards("O que aparece na tela?\nprint(not False and True)", [
            "True",
            "False",
            "Erro",
          ]),
          cards("not (x >= 6) é o mesmo que quê?", [
            "x < 6",
            "x <= 6",
            "x > 6",
          ]),
          cards("not (a == b) é o mesmo que quê?", [
            "a != b",
            "a > b",
            "a = b",
          ]),
          cards("O que aparece na tela?\nlogado = False\nprint(not logado)", [
            "True",
            "False",
            "logado",
          ]),
          cards("Em Python, qual destes é resolvido por último?", [
            "or",
            "and",
            "not",
          ]),
          cards("not (A and B) é igual a qual expressão?", [
            "not A or not B",
            "not A and not B",
            "A or B",
          ]),
        ],
      },
      {
        title: "Na prática: montar condições",
        summary: [
          "Traduza a frase para o código por partes: quais são as variáveis, quais são os limites, tudo é exigido ou basta um?",
          "Teste com um valor de cada lado do limite.",
          '18, 17 e 19 são bons testes para "maior ou igual a 18".',
        ],
        questions: [
          cards("Aprovado com 6 ou mais. Qual expressão?", [
            "nota >= 6",
            "nota > 6",
            "nota == 6",
          ]),
          list("Idade para o ensino médio: de 15 a 17. Qual expressão?", [
            "15 <= idade <= 17",
            "15 < idade < 17",
            "idade == 15 or 17",
          ]),
          cards("Quem não paga: menor de 6 ou maior de 65. Qual expressão?", [
            "i < 6 or i > 65",
            "i < 6 and i > 65",
            "6 < i < 65",
          ]),
          list("Um número é múltiplo de 3 e de 5. Qual expressão?", [
            "n % 3 == 0 and n % 5 == 0",
            "n % 3 == 0 or n % 5 == 0",
            "n / 15 == 0",
          ]),
          cards("A senha deve ter 8 caracteres ou mais. Qual expressão?", [
            "len(senha) >= 8",
            "senha >= 8",
            "len(senha) == 8",
          ]),
          list("Qual teste confere o limite de nota >= 6?", [
            "Usar 5.9, 6 e 6.1",
            "Usar só 10",
            "Usar só 0",
          ]),
          cards(
            "O que aparece na tela?\na, b, c = 3, 4, 5\nprint(a < b + c and b < a + c and c < a + b)",
            ["True", "False", "12"],
          ),
          cards("O que aparece na tela?\nano = 2028\nprint(ano % 4 == 0)", [
            "True",
            "False",
            "507",
          ]),
          list(
            "O frete é grátis acima de 100 reais para quem é cliente. Qual expressão?",
            [
              "total > 100 and cliente",
              "total > 100 or cliente",
              "not cliente",
            ],
          ),
          list(
            'O que há de errado em "se nota > 6 passa", se a regra é 6 ou mais?',
            [
              "Quem tirou 6 fica de fora",
              "Quem tirou 10 fica de fora",
              "Quem tirou 5 vai passar",
            ],
          ),
        ],
      },
    ],
  },
  {
    title: "Unidade 10 · Decisões: SE e IF",
    description: "Aulas 51 a 60",
    goal: "Fazer o programa escolher caminhos com SE-ENTÃO-SENÃO e IF-ELSE, inclusive uns dentro dos outros.",
    lessons: [
      {
        title: "O que é uma estrutura de condição",
        summary: [
          "A estrutura de condição executa um trecho só se a condição for verdadeira.",
          "Simples: faz algo ou não faz nada. Composta: faz uma coisa ou outra.",
          "No fluxograma, é o losango.",
        ],
        questions: [
          list("O que faz uma estrutura de condição?", [
            "Escolhe o que executar",
            "Repete um trecho dez vezes",
            "Guarda vários valores",
          ]),
          list("Quando o bloco do SE é executado?", [
            "Quando a condição é verdadeira",
            "Quando a condição é falsa",
            "Sempre",
          ]),
          list("O que acontece se a condição do SE simples for falsa?", [
            "O bloco é pulado",
            "O programa trava",
            "O bloco roda duas vezes",
          ]),
          list("O que é uma condição composta?", [
            "Tem um caminho para cada resultado",
            "Tem duas variáveis do mesmo tipo",
            "Tem dois programas abertos",
          ]),
          cards("Qual símbolo do fluxograma representa a condição?", [
            "Losango",
            "Retângulo",
            "Oval",
          ]),
          list("Qual situação pede uma condição?", [
            "Mostrar aprovado ou reprovado",
            "Somar dois números quaisquer",
            "Mostrar o nome digitado",
          ]),
          list("Uma condição precisa resultar em quê?", [
            "Verdadeiro ou falso",
            "Um número inteiro",
            "Um texto",
          ]),
          list("Em SE-SENÃO, os dois blocos podem rodar juntos?", [
            "Não, só um deles",
            "Sim, sempre os dois",
            "Sim, se forem curtos",
          ]),
          cards(
            '"Se tiver mais de 100 reais, dê 10% de desconto" é que tipo?',
            ["Simples", "Composta", "Repetição"],
          ),
          cards('"Se for par, mostre par; senão, mostre ímpar" é que tipo?', [
            "Composta",
            "Simples",
            "Repetição",
          ]),
        ],
      },
      {
        title: "SE em Portugol",
        summary: [
          "Forma: se condição entao ... fimse",
          "O recuo não é obrigatório no VisuAlg, mas deixa o código legível.",
          "O que vem depois de fimse roda sempre.",
        ],
        questions: [
          cards("Qual palavra fecha o se?", ["fimse", "entao", "fim"]),
          list("Qual linha está correta?", [
            "se nota >= 6 entao",
            "se nota >= 6",
            "entao nota >= 6 se",
          ]),
          cards(
            'O que aparece na tela?\nx <- 8\nse x > 5 entao\n  escreval("Maior")\nfimse',
            ["Maior", "Nada", "x"],
          ),
          cards(
            'O que aparece na tela?\nx <- 5\nse x > 5 entao\n  escreval("Maior")\nfimse\nescreval("Fim")',
            ["Só Fim", "Só Maior", "Maior e Fim"],
          ),
          cards(
            'O que aparece na tela?\nx <- 9\nse x > 5 entao\n  escreval("A")\nfimse\nescreval("B")',
            ["A e B", "Só A", "Só B"],
          ),
          cards(
            "O que aparece na tela?\nv <- 200\nse v > 100 entao\n  v <- v - 20\nfimse\nescreval(v)",
            ["180", "200", "20"],
          ),
          cards(
            "O que aparece na tela?\nv <- 80\nse v > 100 entao\n  v <- v - 20\nfimse\nescreval(v)",
            ["80", "60", "100"],
          ),
          cards('O que está errado?\nse x > 5 entao\n  escreval("Oi")', [
            "Falta o fimse",
            "Falta o leia",
            "Falta a vírgula",
          ]),
          list("Qual condição usar para avisar que o estoque está baixo?", [
            "se qtd < 5 entao",
            "se qtd <- 5 entao",
            "se 5 entao qtd",
          ]),
          cards(
            'O que aparece na tela?\na <- 3\nb <- 3\nse a = b entao\n  escreval("Iguais")\nfimse',
            ["Iguais", "Nada", "3"],
          ),
        ],
      },
      {
        title: "IF em Python",
        summary: [
          "Forma: if condição: e, na linha de baixo, o bloco com 4 espaços.",
          "Os dois-pontos são obrigatórios. Não existe fimse: o recuo marca o bloco.",
          "Recuo errado muda o sentido do programa ou dá erro.",
        ],
        questions: [
          cards("O que não pode faltar no fim da linha do if?", [
            ":",
            ";",
            "then",
          ]),
          cards("Quantos espaços são usados por costume no bloco?", [
            "4",
            "1",
            "10",
          ]),
          cards('O que aparece na tela?\nx = 10\nif x > 5:\n    print("Sim")', [
            "Sim",
            "Nada",
            "10",
          ]),
          cards(
            'O que aparece na tela?\nx = 2\nif x > 5:\n    print("A")\nprint("B")',
            ["Só B", "Só A", "A e B"],
          ),
          cards(
            'O que aparece na tela?\nx = 9\nif x > 5:\n    print("A")\n    print("B")',
            ["A e B", "Só A", "Só B"],
          ),
          cards(
            'O que aparece na tela?\nx = 1\nif x > 5:\n    print("A")\n    print("B")\nprint("C")',
            ["Só C", "B e C", "A, B e C"],
          ),
          list('O que está errado?\nif x > 5\n    print("Oi")', [
            "Faltam os dois-pontos",
            "Falta o fimse",
            "Sobra um espaço",
          ]),
          list('O que está errado?\nif x > 5:\nprint("Oi")', [
            "Falta o recuo no print",
            "Falta o parêntese",
            "Falta o else",
          ]),
          cards('O que está errado?\nif x = 5:\n    print("Oi")', [
            "Devia ser ==",
            "Devia ser <-",
            "Devia ser =>",
          ]),
          cards("O que equivale ao fimse em Python?", [
            "O fim do recuo",
            "A palavra endif",
            "O sinal }",
          ]),
        ],
      },
      {
        title: "SE-ENTÃO-SENÃO em Portugol",
        summary: [
          "senao define o que fazer quando a condição é falsa.",
          "Forma: se condição entao ... senao ... fimse",
          "O senao não leva condição.",
        ],
        questions: [
          cards(
            'O que aparece na tela?\nn <- 7\nse n mod 2 = 0 entao\n  escreval("Par")\nsenao\n  escreval("Ímpar")\nfimse',
            ["Ímpar", "Par", "7"],
          ),
          cards(
            'O que aparece na tela?\nn <- 4\nse n mod 2 = 0 entao\n  escreval("Par")\nsenao\n  escreval("Ímpar")\nfimse',
            ["Par", "Ímpar", "4"],
          ),
          cards(
            'O que aparece na tela?\ni <- 16\nse i >= 18 entao\n  escreval("Maior")\nsenao\n  escreval("Menor")\nfimse',
            ["Menor", "Maior", "16"],
          ),
          cards(
            "O que aparece na tela?\na <- 9\nb <- 12\nse a > b entao\n  escreval(a)\nsenao\n  escreval(b)\nfimse",
            ["12", "9", "21"],
          ),
          cards("O senao precisa de uma condição?", [
            "Não",
            "Sim, sempre",
            "Só com números",
          ]),
          list("Quando o bloco do senao é executado?", [
            "Quando a condição é falsa",
            "Quando a condição é verdadeira",
            "Depois do fimse",
          ]),
          cards("Quantos fimse há em um se com senao?", ["1", "2", "Nenhum"]),
          cards(
            "O que aparece na tela?\ns <- 1000\nse s < 1500 entao\n  s <- s + 200\nsenao\n  s <- s + 100\nfimse\nescreval(s)",
            ["1200", "1100", "1000"],
          ),
          cards(
            'O que falta na linha marcada?\nse n >= 6 entao\n  escreval("Aprovado")\n______\n  escreval("Reprovado")\nfimse',
            ["senao", "fimse", "entao"],
          ),
          cards(
            'A senha é 123. O usuário digita 321. Qual bloco roda?\nse s = 123 entao\n  escreval("Entrou")\nsenao\n  escreval("Negado")\nfimse',
            ["O do senao", "O do entao", "Os dois"],
          ),
        ],
      },
      {
        title: "IF-ELSE em Python",
        summary: [
          "else fica no mesmo alinhamento do if e também leva dois-pontos.",
          "Só um dos blocos é executado.",
          'Forma curta: "Par" if n % 2 == 0 else "Ímpar"',
        ],
        questions: [
          cards(
            'O que aparece na tela?\nn = 5\nif n % 2 == 0:\n    print("Par")\nelse:\n    print("Ímpar")',
            ["Ímpar", "Par", "5"],
          ),
          cards(
            'O que aparece na tela?\ni = 18\nif i >= 18:\n    print("Pode")\nelse:\n    print("Não pode")',
            ["Pode", "Não pode", "18"],
          ),
          cards(
            'O que aparece na tela?\na, b = 4, 4\nif a > b:\n    print("a")\nelse:\n    print("b")',
            ["b", "a", "4"],
          ),
          cards(
            'O que aparece na tela?\nt = 15\nif t > 20:\n    print("Calor")\nelse:\n    print("Frio")\nprint("Fim")',
            ["Frio e Fim", "Só Frio", "Calor e Fim"],
          ),
          list(
            'O que está errado?\nif x > 0:\n    print("A")\nelse x <= 0:\n    print("B")',
            [
              "else não leva condição",
              "Faltam aspas no A",
              "O if não pode ter else",
            ],
          ),
          list("Onde o else deve ficar?", [
            "Alinhado com o if",
            "Dentro do bloco do if",
            "No fim do arquivo",
          ]),
          cards("O senao do Portugol é qual palavra em Python?", [
            "else",
            "elif",
            "then",
          ]),
          cards(
            'O que aparece na tela?\nn = 8\nr = "Par" if n % 2 == 0 else "Ímpar"\nprint(r)',
            ["Par", "Ímpar", "8"],
          ),
          cards(
            "O que aparece na tela?\np = 100\nif p >= 100:\n    p = p * 0.9\nelse:\n    p = p + 10\nprint(p)",
            ["90.0", "110", "100"],
          ),
          cards(
            "O que aparece na tela?\nx = 3\nif x > 5:\n    x = x + 1\nelse:\n    x = x - 1\nprint(x)",
            ["2", "4", "3"],
          ),
        ],
      },
      {
        title: "Condições aninhadas",
        summary: [
          "Aninhar é colocar um SE dentro de outro.",
          "Útil quando a segunda pergunta só faz sentido depois da primeira.",
          "Aninhar demais dificulta a leitura.",
        ],
        questions: [
          list("O que é uma condição aninhada?", [
            "Um se dentro de outro se",
            "Um se sem fimse",
            "Dois programas juntos",
          ]),
          cards(
            'O que aparece na tela?\nx <- 7\nse x > 0 entao\n  se x > 5 entao\n    escreval("A")\n  senao\n    escreval("B")\n  fimse\nsenao\n  escreval("C")\nfimse',
            ["A", "B", "C"],
          ),
          cards(
            'O que aparece na tela?\nx <- 3\nse x > 0 entao\n  se x > 5 entao\n    escreval("A")\n  senao\n    escreval("B")\n  fimse\nsenao\n  escreval("C")\nfimse',
            ["B", "A", "C"],
          ),
          cards(
            'O que aparece na tela?\nx <- -2\nse x > 0 entao\n  se x > 5 entao\n    escreval("A")\n  senao\n    escreval("B")\n  fimse\nsenao\n  escreval("C")\nfimse',
            ["C", "B", "A"],
          ),
          cards("Dois se aninhados precisam de quantos fimse?", [
            "2",
            "1",
            "3",
          ]),
          cards(
            'O que aparece na tela?\nn = 0\nif n >= 0:\n    if n == 0:\n        print("Zero")\n    else:\n        print("Positivo")\nelse:\n    print("Negativo")',
            ["Zero", "Positivo", "Negativo"],
          ),
          cards(
            'O que aparece na tela?\nidade = 20\ncarta = False\nif idade >= 18:\n    if carta:\n        print("Dirige")\n    else:\n        print("Tire a carteira")',
            ["Tire a carteira", "Dirige", "Nada"],
          ),
          cards(
            'O que aparece na tela?\nidade = 15\nif idade >= 18:\n    if idade > 60:\n        print("A")\n    else:\n        print("B")',
            ["Nada", "A", "B"],
          ),
          list("Um if dentro de outro, sem else, pode virar o quê?", [
            "Uma condição com and",
            "Uma condição com or",
            "Uma repetição",
          ]),
          list("Como saber a qual if pertence um else em Python?", [
            "Pelo alinhamento",
            "Pela cor do texto",
            "Pela ordem das letras",
          ]),
        ],
      },
      {
        title: "Na prática: decisões",
        summary: [
          "Escreva primeiro em português: se isto, então aquilo.",
          "Teste cada caminho pelo menos uma vez.",
          "Confira os valores no limite.",
        ],
        questions: [
          cards("Quantos testes, no mínimo, para um if com else?", [
            "2",
            "1",
            "10",
          ]),
          list("Qual código mostra o maior entre a e b?", [
            "if a > b: print(a)\nelse: print(b)",
            "if a > b: print(b)\nelse: print(a)",
            "print(a > b)",
          ]),
          cards(
            'O usuário digita 0. O que aparece?\nn = int(input())\nif n == 0:\n    print("Não divide")\nelse:\n    print(10 / n)',
            ["Não divide", "0", "Erro"],
          ),
          list("Por que testar se o divisor é zero?", [
            "Dividir por zero dá erro",
            "Zero deixa a conta lenta",
            "Zero vira um texto",
          ]),
          cards("Multa se a velocidade passar de 80. Qual condição?", [
            "vel > 80",
            "vel >= 80",
            "vel == 80",
          ]),
          cards(
            'O que aparece na tela?\nvel = 80\nif vel > 80:\n    print("Multa")\nelse:\n    print("Ok")',
            ["Ok", "Multa", "80"],
          ),
          cards(
            'O que aparece na tela?\nh = 14\nif h < 12:\n    print("Bom dia")\nelse:\n    print("Boa tarde")',
            ["Boa tarde", "Bom dia", "14"],
          ),
          cards(
            "O que aparece na tela?\na <- 5\nb <- 2\nse a < b entao\n  aux <- a\n  a <- b\n  b <- aux\nfimse\nescreval(a)\nescreval(b)",
            ["5 e 2", "2 e 5", "5 e 5"],
          ),
          list("O programa sempre mostra Reprovado. O que conferir?", [
            "A condição do if",
            "O nome do arquivo",
            "O tamanho da tela",
          ]),
          list("Qual versão é mais clara?", [
            "if aprovado:",
            "if aprovado == True == True:",
            "if not not aprovado:",
          ]),
        ],
      },
    ],
  },
  {
    title: "Unidade 11 · Várias opções: ELIF e ESCOLHA-CASO",
    description: "Aulas 61 a 65",
    goal: "Tratar três ou mais caminhos com elif em Python e escolha-caso em Portugol.",
    lessons: [
      {
        title: "ELIF em Python",
        summary: [
          'elif é "senão, se": testa outra condição quando a anterior foi falsa.',
          "O Python para na primeira condição verdadeira.",
          "O else final é opcional e pega o que sobrou.",
        ],
        questions: [
          cards("O que significa elif?", [
            "Senão, se",
            "Fim do se",
            "Enquanto",
          ]),
          cards(
            'O que aparece na tela?\nn = 7\nif n >= 9:\n    print("Ótimo")\nelif n >= 6:\n    print("Bom")\nelse:\n    print("Rever")',
            ["Bom", "Ótimo", "Rever"],
          ),
          cards(
            'O que aparece na tela?\nn = 9.5\nif n >= 9:\n    print("Ótimo")\nelif n >= 6:\n    print("Bom")\nelse:\n    print("Rever")',
            ["Ótimo", "Bom", "Ótimo e Bom"],
          ),
          cards(
            'O que aparece na tela?\nn = 4\nif n >= 9:\n    print("Ótimo")\nelif n >= 6:\n    print("Bom")\nelse:\n    print("Rever")',
            ["Rever", "Bom", "Nada"],
          ),
          cards("Quantos elif podem existir em um if?", [
            "Quantos precisar",
            "Só um",
            "No máximo três",
          ]),
          cards("Duas condições são verdadeiras. Qual bloco roda?", [
            "O da primeira",
            "O da última",
            "Os dois",
          ]),
          cards("O else é obrigatório?", ["Não", "Sim", "Só com elif"]),
          cards(
            'O que aparece na tela?\nx = 0\nif x > 0:\n    print("+")\nelif x < 0:\n    print("-")\nelse:\n    print("0")',
            ["0", "+", "-"],
          ),
          list(
            'O que está errado nesta ordem?\nif n >= 6:\n    print("Bom")\nelif n >= 9:\n    print("Ótimo")',
            [
              "Ótimo nunca aparece",
              "Bom nunca aparece",
              "Falta um print no fim",
            ],
          ),
          cards(
            'O que aparece na tela?\nx = 5\nif x == 1:\n    print("A")\nelif x == 2:\n    print("B")',
            ["Nada", "A", "B"],
          ),
        ],
      },
      {
        title: "Faixas de valores com ELIF",
        summary: [
          "Vá do maior para o menor ou do menor para o maior, sem pular valores.",
          "Como os testes são em ordem, não é preciso repetir o limite anterior.",
          "Confira cada fronteira.",
        ],
        questions: [
          cards(
            'O que aparece na tela?\ni = 12\nif i < 12:\n    print("Criança")\nelif i < 18:\n    print("Adolescente")\nelse:\n    print("Adulto")',
            ["Adolescente", "Criança", "Adulto"],
          ),
          cards(
            'O que aparece na tela?\ni = 18\nif i < 12:\n    print("Criança")\nelif i < 18:\n    print("Adolescente")\nelse:\n    print("Adulto")',
            ["Adulto", "Adolescente", "Criança"],
          ),
          cards(
            "O que aparece na tela?\nv = 250\nif v > 500:\n    d = 20\nelif v > 200:\n    d = 10\nelse:\n    d = 0\nprint(d)",
            ["10", "20", "0"],
          ),
          cards(
            "O que aparece na tela?\nv = 200\nif v > 500:\n    d = 20\nelif v > 200:\n    d = 10\nelse:\n    d = 0\nprint(d)",
            ["0", "10", "20"],
          ),
          cards("Em qual ordem testar 9, 7 e 5, usando >=?", [
            "9, 7, 5",
            "5, 7, 9",
            "7, 5, 9",
          ]),
          cards("Depois de if n < 0, o elif n <= 10 vale para quais valores?", [
            "De 0 a 10",
            "De -10 a 10",
            "Só o 10",
          ]),
          cards(
            'O que aparece na tela?\nh = 19\nif h < 12:\n    print("dia")\nelif h < 18:\n    print("tarde")\nelse:\n    print("noite")',
            ["noite", "tarde", "dia"],
          ),
          cards(
            'O que aparece na tela?\na, b, c = 5, 5, 8\nif a == b == c:\n    print("Equilátero")\nelif a == b or b == c or a == c:\n    print("Isósceles")\nelse:\n    print("Escaleno")',
            ["Isósceles", "Equilátero", "Escaleno"],
          ),
          list("Por que não usar vários if separados para faixas?", [
            "Mais de um poderia rodar",
            "O Python aceita um só",
            "O programa não abre",
          ]),
          cards(
            "O imposto é 0 até 1000, 10% até 2000 e 20% acima. Quantos caminhos há?",
            ["3", "2", "4"],
          ),
        ],
      },
      {
        title: "ESCOLHA-CASO em Portugol",
        summary: [
          "escolha compara uma variável com valores exatos.",
          "Forma: escolha op, caso 1 ..., caso 2 ..., outrocaso ..., fimescolha",
          "outrocaso roda quando nenhum caso combina.",
        ],
        questions: [
          list("Para que serve o escolha?", [
            "Comparar uma variável com vários valores",
            "Repetir um trecho muitas vezes",
            "Ler vários valores do teclado",
          ]),
          cards("Qual palavra fecha o escolha?", [
            "fimescolha",
            "fimcaso",
            "fimse",
          ]),
          list("Quando outrocaso é executado?", [
            "Quando nenhum caso combina",
            "Sempre, no final",
            "Quando dois casos combinam",
          ]),
          cards(
            'O que aparece na tela?\nop <- 2\nescolha op\ncaso 1\n  escreval("Suco")\ncaso 2\n  escreval("Água")\noutrocaso\n  escreval("Inválido")\nfimescolha',
            ["Água", "Suco", "Inválido"],
          ),
          cards(
            'O que aparece na tela?\nop <- 5\nescolha op\ncaso 1\n  escreval("Suco")\ncaso 2\n  escreval("Água")\noutrocaso\n  escreval("Inválido")\nfimescolha',
            ["Inválido", "Água", "Nada"],
          ),
          cards(
            'O que aparece na tela?\nd <- 7\nescolha d\ncaso 1, 7\n  escreval("Descanso")\noutrocaso\n  escreval("Aula")\nfimescolha',
            ["Descanso", "Aula", "7"],
          ),
          list("Qual situação combina com escolha?", [
            "Um menu com opções de 1 a 4",
            "Notas maiores que 6",
            "Preços entre 10 e 20",
          ]),
          list("Qual situação não combina bem com escolha?", [
            "Testar se a altura passa de 1.70",
            "Escolher o mês pelo número",
            "Escolher a operação + ou -",
          ]),
          list('O escolha pode comparar textos, como "S" e "N"?', [
            "Sim",
            "Não",
            "Só com uma letra acentuada",
          ]),
          cards("Como tratar 6 e 7 do mesmo jeito?", [
            "caso 6, 7",
            "caso 6 e caso 7",
            "caso 6 + 7",
          ]),
        ],
      },
      {
        title: "Menus e a versão em Python",
        summary: [
          "Em Python, o menu costuma ser feito com if e elif.",
          "Desde a versão 3.10 existe também match, parecido com o escolha.",
          "Sempre trate a opção inválida.",
        ],
        questions: [
          list("Como o escolha costuma ser escrito em Python?", [
            "Com if, elif e else",
            "Com for e while",
            "Com print e input",
          ]),
          cards("Qual comando novo do Python lembra o escolha?", [
            "match",
            "switch",
            "choose",
          ]),
          cards(
            'O que aparece na tela?\nop = "-"\na, b = 9, 4\nif op == "+":\n    print(a + b)\nelif op == "-":\n    print(a - b)\nelse:\n    print("Inválido")',
            ["5", "13", "Inválido"],
          ),
          cards(
            'O que aparece na tela?\nop = "x"\na, b = 9, 4\nif op == "+":\n    print(a + b)\nelif op == "-":\n    print(a - b)\nelse:\n    print("Inválido")',
            ["Inválido", "36", "Nada"],
          ),
          cards("O outrocaso do Portugol é qual em Python?", [
            "else",
            "elif",
            "if",
          ]),
          cards(
            'O usuário digita 1. O que aparece?\nop = input()\nif op == 1:\n    print("Um")\nelse:\n    print("Outro")',
            ["Outro", "Um", "1"],
          ),
          list("Por que o exemplo anterior falha?", [
            "input devolve texto, não número",
            "O if não aceita números",
            "Falta o fimse no final",
          ]),
          cards("O usuário pode digitar s ou S. Como aceitar os dois?", [
            'r.lower() == "s"',
            'r == "s" and "S"',
            "r == s",
          ]),
          list("O que não pode faltar em um menu?", [
            "A resposta para opção inválida",
            "Uma música de fundo",
            "Dez opções no mínimo",
          ]),
          cards(
            'O que aparece na tela?\nm = 2\nif m == 1: n = "Jan"\nelif m == 2: n = "Fev"\nelse: n = "?"\nprint(n)',
            ["Fev", "Jan", "?"],
          ),
        ],
      },
      {
        title: "Revisão: decisões",
        summary: [
          "Revise operadores lógicos, SE, SENÃO, ELIF e ESCOLHA.",
          "Faça o teste de mesa: anote o valor de cada variável.",
          "Volte às atividades em que você mais errou.",
        ],
        questions: [
          cards("Qual estrutura usar para dois caminhos?", [
            "if e else",
            "for",
            "input",
          ]),
          cards("Qual estrutura usar para um menu em Portugol?", [
            "escolha",
            "leia",
            "para",
          ]),
          cards(
            'O que aparece na tela?\nx <- 10\nse (x > 5) e (x < 10) entao\n  escreval("A")\nsenao\n  escreval("B")\nfimse',
            ["B", "A", "10"],
          ),
          cards(
            'O que aparece na tela?\nx <- 10\nse (x > 5) ou (x < 10) entao\n  escreval("A")\nsenao\n  escreval("B")\nfimse',
            ["A", "B", "10"],
          ),
          cards(
            'O que aparece na tela?\nx = 6\nif x % 2 == 0 and x % 3 == 0:\n    print("6")\nelif x % 2 == 0:\n    print("2")',
            ["6", "2", "6 e 2"],
          ),
          cards("Qual linha tem erro em Python?", [
            "else x > 5:",
            "elif x > 5:",
            "if x > 5:",
          ]),
          cards(
            'O que aparece na tela?\nx = 1\nif x:\n    print("Sim")\nelse:\n    print("Não")',
            ["Sim", "Não", "1"],
          ),
          cards(
            "O que aparece na tela?\na = 3\nif a > 1:\n    a = a + 1\nif a > 3:\n    a = a * 2\nprint(a)",
            ["8", "4", "6"],
          ),
          cards(
            "O que aparece na tela?\na = 3\nif a > 1:\n    a = a + 1\nelif a > 2:\n    a = a * 2\nprint(a)",
            ["4", "8", "6"],
          ),
          list("O que diferencia if seguido de if e if seguido de elif?", [
            "No elif, só um bloco roda",
            "No elif, os dois blocos rodam",
            "Não há diferença",
          ]),
        ],
      },
    ],
  },
  {
    title: "Unidade 12 · Repetição com PARA e FOR",
    description: "Aulas 66 a 70",
    goal: "Repetir comandos um número certo de vezes, usar contadores e acumuladores.",
    lessons: [
      {
        title: "O que é uma estrutura de repetição",
        summary: [
          "Repetição (laço ou loop) executa o mesmo trecho várias vezes.",
          "Se você sabe quantas vezes, use PARA (for). Se depende de uma condição, use ENQUANTO (while).",
          "Cada volta do laço chama-se iteração.",
        ],
        questions: [
          list("Para que serve a repetição?", [
            "Executar um trecho várias vezes",
            "Escolher entre dois caminhos",
            "Declarar variáveis do programa",
          ]),
          cards("Outro nome para repetição é?", [
            "Laço ou loop",
            "Classe",
            "Constante",
          ]),
          list("O que é uma iteração?", [
            "Uma volta do laço",
            "O fim do programa",
            "Um tipo de dado",
          ]),
          cards("Mostrar os números de 1 a 100 pede qual estrutura?", [
            "Repetição",
            "Condição",
            "Constante",
          ]),
          cards("Você sabe que vai repetir 10 vezes. Qual usar?", [
            "para (for)",
            "enquanto (while)",
            "se (if)",
          ]),
          cards("Você vai repetir até o usuário digitar 0. Qual usar?", [
            "enquanto (while)",
            "para (for)",
            "escolha",
          ]),
          list("O que é um laço infinito?", [
            "O que nunca termina",
            "O que roda uma vez",
            "O que conta até mil",
          ]),
          list("Sem repetição, como mostrar 100 vezes a mesma frase?", [
            "Escrevendo 100 linhas de código",
            "Mudando o tipo da variável",
            "Usando um comentário",
          ]),
          list("Qual exemplo do dia a dia é uma repetição?", [
            "Subir degraus até chegar ao topo",
            "Escolher suco ou água",
            "Escrever seu nome uma vez",
          ]),
          list("No fluxograma, a repetição aparece como quê?", [
            "Uma seta que volta",
            "Um oval no meio",
            "Uma linha apagada",
          ]),
        ],
      },
      {
        title: "PARA-FAÇA em Portugol",
        summary: [
          "Forma: para i de 1 ate 5 faca ... fimpara",
          "A variável i muda sozinha de 1 em 1. Ela deve ser inteira.",
          "passo muda o pulo: para i de 0 ate 10 passo 2 faca",
        ],
        questions: [
          cards("Qual palavra fecha o para?", ["fimpara", "fimfaca", "fimse"]),
          cards(
            "O que aparece na tela?\npara i de 1 ate 3 faca\n  escreval(i)\nfimpara",
            ["1 2 3", "0 1 2", "1 2"],
          ),
          cards(
            'Quantas vezes "Oi" aparece?\npara i de 1 ate 5 faca\n  escreval("Oi")\nfimpara',
            ["5", "4", "1"],
          ),
          cards(
            "O que aparece na tela?\npara i de 2 ate 8 passo 2 faca\n  escreval(i)\nfimpara",
            ["2 4 6 8", "2 4 6", "2 3 4 5"],
          ),
          cards(
            "O que aparece na tela?\npara i de 3 ate 1 passo -1 faca\n  escreval(i)\nfimpara",
            ["3 2 1", "1 2 3", "Nada"],
          ),
          cards(
            "Quantas vezes o laço roda?\npara i de 5 ate 10 faca\n  escreval(i)\nfimpara",
            ["6", "5", "10"],
          ),
          cards("A variável do para deve ser de qual tipo?", [
            "inteiro",
            "caractere",
            "logico",
          ]),
          list("O que o passo define?", [
            "De quanto em quanto a variável muda",
            "Quantas variáveis existem no laço",
            "O último valor do laço",
          ]),
          cards(
            "O que aparece na tela?\npara i de 1 ate 3 faca\n  escreval(i * 10)\nfimpara",
            ["10 20 30", "1 2 3", "10 10 10"],
          ),
          cards(
            'O que aparece na tela?\npara i de 1 ate 2 faca\n  escreval("A")\nfimpara\nescreval("B")',
            ["A A B", "A B A B", "A B"],
          ),
        ],
      },
      {
        title: "FOR em Python",
        summary: [
          "for i in range(5): repete 5 vezes, com i de 0 a 4.",
          "range(1, 6) vai de 1 a 5: o último número fica de fora.",
          "range(0, 10, 2) pula de 2 em 2.",
        ],
        questions: [
          cards("O que aparece na tela?\nfor i in range(3):\n    print(i)", [
            "0 1 2",
            "1 2 3",
            "0 1 2 3",
          ]),
          cards("O que aparece na tela?\nfor i in range(1, 4):\n    print(i)", [
            "1 2 3",
            "1 2 3 4",
            "0 1 2 3",
          ]),
          cards(
            "O que aparece na tela?\nfor i in range(0, 7, 3):\n    print(i)",
            ["0 3 6", "0 3 6 9", "0 3"],
          ),
          cards("Qual range vai de 1 a 10?", [
            "range(1, 11)",
            "range(1, 10)",
            "range(10)",
          ]),
          cards(
            "O que aparece na tela?\nfor i in range(3, 0, -1):\n    print(i)",
            ["3 2 1", "3 2 1 0", "0 1 2 3"],
          ),
          cards(
            'Quantas vezes o laço roda?\nfor i in range(8):\n    print("x")',
            ["8", "7", "9"],
          ),
          list("O que está errado?\nfor i in range(5)\n    print(i)", [
            "Faltam os dois-pontos",
            "Falta o fimpara",
            "Falta declarar i",
          ]),
          cards(
            'O que aparece na tela?\nfor i in range(2):\n    print("A")\nprint("B")',
            ["A A B", "A B A B", "A B"],
          ),
          cards(
            'O que aparece na tela?\nfor letra in "sol":\n    print(letra)',
            ["s o l", "sol", "0 1 2"],
          ),
          list('O equivalente de "para i de 1 ate 5" em Python é?', [
            "for i in range(1, 6)",
            "for i in range(1, 5)",
            "for i de 1 ate 5",
          ]),
        ],
      },
      {
        title: "Contadores e acumuladores",
        summary: [
          "Contador aumenta de 1 em 1: cont <- cont + 1",
          "Acumulador soma valores: soma <- soma + n",
          "Os dois começam com valor inicial, em geral 0, antes do laço.",
        ],
        questions: [
          list("O que faz um contador?", [
            "Conta quantas vezes algo ocorreu",
            "Soma os preços da lista",
            "Guarda o maior valor",
          ]),
          list("O que faz um acumulador?", [
            "Vai somando os valores",
            "Conta as linhas do código",
            "Apaga o valor anterior",
          ]),
          cards("Com qual valor uma soma costuma começar?", ["0", "1", "10"]),
          cards(
            "O que aparece na tela?\nsoma <- 0\npara i de 1 ate 4 faca\n  soma <- soma + i\nfimpara\nescreval(soma)",
            ["10", "4", "24"],
          ),
          cards(
            "O que aparece na tela?\ns = 0\nfor i in range(1, 6):\n    s = s + i\nprint(s)",
            ["15", "5", "10"],
          ),
          cards(
            "O que aparece na tela?\nc = 0\nfor i in range(1, 11):\n    if i % 2 == 0:\n        c += 1\nprint(c)",
            ["5", "10", "30"],
          ),
          cards(
            "O que aparece na tela?\np = 1\nfor i in range(1, 5):\n    p = p * i\nprint(p)",
            ["24", "10", "0"],
          ),
          cards("Para multiplicar vários números, com qual valor começar?", [
            "1",
            "0",
            "10",
          ]),
          cards(
            "O que aparece na tela?\nfor i in range(3):\n    s = 0\n    s = s + i\nprint(s)",
            ["2", "3", "0"],
          ),
          list("Qual é o erro do exemplo anterior, se a ideia era somar?", [
            "A soma volta a zero em cada volta",
            "O range deveria ser negativo",
            "O print está com recuo demais",
          ]),
        ],
      },
      {
        title: "Tabuada, médias e maior valor",
        summary: [
          "Tabuada: um laço de 1 a 10 multiplicando o número.",
          "Média de N valores: ler e somar dentro do laço, dividir depois.",
          "Maior valor: guarde o primeiro e compare com os outros.",
        ],
        questions: [
          cards(
            "O que aparece na tela?\nn = 7\nfor i in range(1, 4):\n    print(n * i)",
            ["7 14 21", "7 8 9", "1 2 3"],
          ),
          list("Na média da turma, onde fica a divisão?", [
            "Depois do laço",
            "Dentro do laço",
            "Antes de ler as notas",
          ]),
          list("Qual linha guarda o maior valor?", [
            "if n > maior: maior = n",
            "if n < maior: maior = n",
            "maior = maior + n",
          ]),
          cards(
            "O usuário digita 5, 9 e 4. O que aparece?\nmaior <- 0\npara i de 1 ate 3 faca\n  leia(n)\n  se n > maior entao\n    maior <- n\n  fimse\nfimpara\nescreval(maior)",
            ["9", "4", "18"],
          ),
          list(
            "Todos os números são negativos e maior começa em 0. O que acontece?",
            [
              "O resultado fica errado, 0",
              "O resultado é o menor número",
              "O programa não roda",
            ],
          ),
          cards(
            "O usuário digita 6, 8 e 10. O que aparece?\ns = 0\nfor i in range(3):\n    s += float(input())\nprint(s / 3)",
            ["8.0", "24.0", "10.0"],
          ),
          cards(
            "O que aparece na tela?\npara i de 1 ate 3 faca\n  escreval(5 * i)\nfimpara",
            ["5 10 15", "5 6 7", "15"],
          ),
          cards(
            "O que aparece na tela?\nc = 0\nfor n in range(1, 21):\n    if n % 5 == 0:\n        c += 1\nprint(c)",
            ["4", "5", "20"],
          ),
          cards(
            "O que aparece na tela?\nfor i in range(1, 6):\n    if i % 2 == 1:\n        print(i)",
            ["1 3 5", "2 4", "1 2 3 4 5"],
          ),
          cards(
            "Quantas notas o programa lê?\nfor i in range(30):\n    n = float(input())",
            ["30", "29", "1"],
          ),
        ],
      },
      {
        title: "Laços aninhados",
        summary: [
          "Um laço dentro de outro: para cada volta do de fora, o de dentro roda inteiro.",
          "3 voltas fora e 4 dentro dão 12 execuções.",
          "Serve para tabelas, matrizes e desenhos com caracteres.",
        ],
        questions: [
          cards(
            'Quantas vezes X aparece?\nfor i in range(3):\n    for j in range(4):\n        print("X")',
            ["12", "7", "4"],
          ),
          cards(
            'Quantas vezes X aparece?\npara i de 1 ate 2 faca\n  para j de 1 ate 5 faca\n    escreval("X")\n  fimpara\nfimpara',
            ["10", "7", "5"],
          ),
          cards(
            'O que aparece na tela?\nfor i in range(1, 4):\n    print("*" * i)',
            ["* ** ***", "*** ** *", "* * *"],
          ),
          list(
            "O que aparece na tela?\nfor i in range(2):\n    for j in range(2):\n        print(i, j)",
            ["0 0, 0 1, 1 0, 1 1", "0 0, 1 1", "0 1, 1 0"],
          ),
          cards("Qual laço muda mais rápido?", [
            "O de dentro",
            "O de fora",
            "Os dois iguais",
          ]),
          cards("Dois para aninhados precisam de quantos fimpara?", [
            "2",
            "1",
            "3",
          ]),
          cards(
            "O que aparece na tela?\nc = 0\nfor i in range(3):\n    for j in range(3):\n        if i == j:\n            c += 1\nprint(c)",
            ["3", "9", "6"],
          ),
          cards(
            "O que aparece na tela?\ns = 0\nfor i in range(1, 3):\n    for j in range(1, 3):\n        s += i * j\nprint(s)",
            ["9", "4", "6"],
          ),
          list("Mostrar as tabuadas do 1 ao 10 pede quantos laços?", [
            "Dois, um dentro do outro",
            "Um só, sem nada dentro",
            "Dez laços separados",
          ]),
          list("Cuidado comum em laços aninhados:", [
            "Usar variáveis diferentes, como i e j",
            "Usar o mesmo nome nos dois",
            "Nunca usar print",
          ]),
        ],
      },
    ],
  },
  {
    title: "Unidade 13 · Repetição com ENQUANTO e WHILE",
    description: "Aulas 71 a 75",
    goal: "Repetir enquanto uma condição for verdadeira, validar entradas e evitar laços infinitos.",
    lessons: [
      {
        title: "ENQUANTO-FAÇA em Portugol",
        summary: [
          "Forma: enquanto condição faca ... fimenquanto",
          "A condição é testada antes de cada volta. Se já começa falsa, o bloco não roda.",
          "Algo dentro do laço precisa mudar a condição.",
        ],
        questions: [
          list("Quando o enquanto repete?", [
            "Enquanto a condição é verdadeira",
            "Enquanto a condição é falsa",
            "Sempre dez vezes",
          ]),
          cards("Qual palavra fecha o enquanto?", [
            "fimenquanto",
            "fimpara",
            "fimfaca",
          ]),
          cards(
            "O que aparece na tela?\ni <- 1\nenquanto i <= 3 faca\n  escreval(i)\n  i <- i + 1\nfimenquanto",
            ["1 2 3", "1 2", "1 2 3 4"],
          ),
          cards(
            'O que aparece na tela?\ni <- 5\nenquanto i < 5 faca\n  escreval(i)\n  i <- i + 1\nfimenquanto\nescreval("Fim")',
            ["Só Fim", "5 e Fim", "Nada"],
          ),
          cards(
            "O que aparece na tela?\nx <- 10\nenquanto x > 0 faca\n  x <- x - 4\nfimenquanto\nescreval(x)",
            ["-2", "2", "0"],
          ),
          cards(
            "O que acontece?\ni <- 1\nenquanto i <= 3 faca\n  escreval(i)\nfimenquanto",
            ["Laço infinito", "Mostra 1 2 3", "Não mostra nada"],
          ),
          cards("Qual linha faltou no exemplo anterior?", [
            "i <- i + 1",
            "i <- 1",
            "leia(i)",
          ]),
          cards(
            "Quantas vezes o laço roda?\nn <- 20\nenquanto n > 5 faca\n  n <- n - 5\nfimenquanto",
            ["3", "4", "5"],
          ),
          list("Quando a condição do enquanto é testada?", [
            "Antes de cada volta",
            "Só no final do programa",
            "Depois do fimenquanto",
          ]),
          cards(
            "O que aparece na tela?\nn <- 1\nenquanto n < 20 faca\n  n <- n * 2\nfimenquanto\nescreval(n)",
            ["32", "16", "20"],
          ),
        ],
      },
      {
        title: "WHILE em Python",
        summary: [
          "Forma: while condição: e o bloco com recuo.",
          "O laço termina quando a condição fica False.",
          "Para parar um laço infinito no terminal, use Ctrl + C.",
        ],
        questions: [
          cards(
            "O que aparece na tela?\ni = 0\nwhile i < 3:\n    print(i)\n    i += 1",
            ["0 1 2", "1 2 3", "0 1 2 3"],
          ),
          cards(
            "O que aparece na tela?\ni = 3\nwhile i > 0:\n    print(i)\n    i -= 1",
            ["3 2 1", "3 2 1 0", "2 1 0"],
          ),
          cards(
            "O que aparece na tela?\nn = 100\nc = 0\nwhile n > 1:\n    n = n // 10\n    c += 1\nprint(c)",
            ["2", "3", "10"],
          ),
          list("O que acontece?\ni = 0\nwhile i < 3:\n    print(i)", [
            "Mostra 0 sem parar",
            "Mostra 0 1 2",
            "Dá erro de escrita",
          ]),
          list("O que está errado?\nwhile i < 3\n    i += 1", [
            "Faltam os dois-pontos",
            "Falta o fimenquanto",
            "Falta o range",
          ]),
          cards("Qual atalho interrompe um programa preso no terminal?", [
            "Ctrl + C",
            "Ctrl + S",
            "Ctrl + P",
          ]),
          cards(
            "O que aparece na tela?\ns = 0\ni = 1\nwhile i <= 4:\n    s += i\n    i += 1\nprint(s)",
            ["10", "4", "6"],
          ),
          cards(
            "O que aparece na tela?\nx = 7\nwhile x % 5 != 0:\n    x += 1\nprint(x)",
            ["10", "7", "5"],
          ),
          cards(
            "O que aparece na tela?\ni = 0\nwhile i < 5:\n    i += 2\nprint(i)",
            ["6", "4", "5"],
          ),
          cards("O enquanto do Portugol é qual em Python?", [
            "while",
            "for",
            "until",
          ]),
        ],
      },
      {
        title: "Repetir até um valor de parada",
        summary: [
          'Valor de parada (flag ou sentinela) avisa que acabou, como 0 ou "fim".',
          "Leia uma vez antes do laço e outra no final do bloco.",
          "O valor de parada não deve entrar na soma nem na contagem.",
        ],
        questions: [
          list("O que é um valor de parada?", [
            "O que encerra a repetição",
            "O maior valor digitado",
            "O primeiro valor digitado",
          ]),
          cards(
            "O usuário digita 4, 6 e 0. O que aparece?\ns <- 0\nleia(n)\nenquanto n <> 0 faca\n  s <- s + n\n  leia(n)\nfimenquanto\nescreval(s)",
            ["10", "0", "3"],
          ),
          cards(
            "O usuário digita 5, 5, 5 e 0. O que aparece?\nc = 0\nn = int(input())\nwhile n != 0:\n    c += 1\n    n = int(input())\nprint(c)",
            ["3", "4", "15"],
          ),
          cards(
            "O usuário digita 0 logo na primeira vez. Quantas voltas o laço dá?\nleia(n)\nenquanto n <> 0 faca\n  leia(n)\nfimenquanto",
            ["0", "1", "Infinitas"],
          ),
          list("Por que ler de novo no fim do bloco?", [
            "Para a condição poder mudar",
            "Para somar duas vezes",
            "Para limpar a tela",
          ]),
          cards(
            "Quando os números podem ser positivos ou zero, qual parada usar?",
            ["-1", "0", "1"],
          ),
          list("Média com valor de parada: como saber por quanto dividir?", [
            "Usando um contador",
            "Dividindo sempre por 10",
            "Usando o último valor",
          ]),
          cards(
            "Nenhum número foi digitado e o programa divide pela quantidade. O que acontece?",
            ["Divisão por zero", "Média igual a 1", "O laço recomeça"],
          ),
          list('"Deseja continuar? (S/N)" combina com qual condição?', [
            'enquanto resp = "S" faca',
            'para resp de "S" ate "N" faca',
            'se resp = "S" entao',
          ]),
          cards(
            'O usuário digita ana, bia e fim. O que aparece?\nn = input()\nwhile n != "fim":\n    print(n)\n    n = input()',
            ["ana bia", "ana bia fim", "fim"],
          ),
        ],
      },
      {
        title: "Validação de dados",
        summary: [
          "Validar é repetir a pergunta enquanto a resposta for inválida.",
          "A condição do laço descreve o que está errado.",
          "Avise o usuário do que se espera.",
        ],
        questions: [
          list("Para que serve a validação?", [
            "Aceitar só valores corretos",
            "Deixar o programa mais lento",
            "Traduzir os dados",
          ]),
          list("A nota vai de 0 a 10. Qual condição pede de novo?", [
            "enquanto (n < 0) ou (n > 10) faca",
            "enquanto (n < 0) e (n > 10) faca",
            "enquanto (n >= 0) e (n <= 10) faca",
          ]),
          cards(
            "O usuário digita 12, -1 e 8. Qual nota é aceita?\nn = float(input())\nwhile n < 0 or n > 10:\n    n = float(input())",
            ["8", "12", "-1"],
          ),
          cards(
            "O usuário digita 5 na primeira vez. Quantas vezes o laço roda?\nn = float(input())\nwhile n < 0 or n > 10:\n    n = float(input())",
            ["0", "1", "2"],
          ),
          list('A senha certa é "abc". Qual laço insiste até acertar?', [
            'while s != "abc":',
            'while s == "abc":',
            'if s != "abc":',
          ]),
          list("O sexo deve ser M ou F. Qual condição pede de novo?", [
            'while s != "M" and s != "F":',
            'while s != "M" or s != "F":',
            'while s == "M" and s == "F":',
          ]),
          cards('O que acontece com while s != "M" or s != "F"?', [
            "Nunca termina",
            "Nunca começa",
            "Aceita só M",
          ]),
          list("O que mostrar quando o valor é inválido?", [
            "O que está errado e o que se espera",
            "Só a palavra ERRO",
            "Nada, basta repetir",
          ]),
          list("Onde a mensagem de erro deve ficar?", [
            "Dentro do laço de validação",
            "Depois do fim do programa",
            "Antes de ler a primeira vez",
          ]),
          list("Dá para trocar o while da validação por um if?", [
            "Não, o if pede só mais uma vez",
            "Sim, funciona do mesmo jeito",
            "Sim, e fica melhor",
          ]),
        ],
      },
      {
        title: "break, continue e REPITA",
        summary: [
          "break sai do laço na hora. continue pula para a próxima volta.",
          "Em Portugol, interrompa também encerra o laço.",
          "repita ... ate condição testa no fim: roda pelo menos uma vez.",
        ],
        questions: [
          list("O que o break faz?", [
            "Sai do laço",
            "Pula uma volta",
            "Fecha o computador",
          ]),
          list("O que o continue faz?", [
            "Vai para a próxima volta",
            "Sai do laço de vez",
            "Recomeça o programa",
          ]),
          cards(
            "O que aparece na tela?\nfor i in range(1, 6):\n    if i == 3:\n        break\n    print(i)",
            ["1 2", "1 2 3", "1 2 4 5"],
          ),
          cards(
            "O que aparece na tela?\nfor i in range(1, 6):\n    if i == 3:\n        continue\n    print(i)",
            ["1 2 4 5", "1 2", "1 2 3 4 5"],
          ),
          cards(
            "O que aparece na tela?\ni <- 1\nrepita\n  escreval(i)\n  i <- i + 1\nate i > 3",
            ["1 2 3", "1 2", "1 2 3 4"],
          ),
          cards(
            "O que aparece na tela?\ni <- 9\nrepita\n  escreval(i)\n  i <- i + 1\nate i > 3",
            ["9", "Nada", "9 10 11"],
          ),
          cards("O repita-ate roda no mínimo quantas vezes?", ["1", "0", "2"]),
          cards("O repita para quando a condição é?", [
            "verdadeira",
            "falsa",
            "inválida",
          ]),
          cards(
            "O que aparece na tela?\nn = 0\nwhile True:\n    n += 1\n    if n == 4:\n        break\nprint(n)",
            ["4", "3", "5"],
          ),
          list("while True sem break é o quê?", [
            "Laço infinito",
            "Erro de escrita",
            "Laço que não roda",
          ]),
        ],
      },
      {
        title: "PARA ou ENQUANTO? Prática",
        summary: [
          "Quantidade conhecida: para (for). Quantidade desconhecida: enquanto (while).",
          "Todo para pode ser escrito como enquanto, com início, teste e passo.",
          "Se travar, mostre as variáveis a cada volta.",
        ],
        questions: [
          cards("Ler as notas de 40 alunos. Qual usar?", [
            "for",
            "while",
            "if",
          ]),
          cards("Jogo que continua até o jogador perder. Qual usar?", [
            "while",
            "for",
            "elif",
          ]),
          cards("Sacar dinheiro enquanto houver saldo. Qual usar?", [
            "enquanto",
            "para",
            "escolha",
          ]),
          list("Mostrar os pares de 2 a 100. Qual usar?", [
            "para, com passo 2",
            "enquanto, com leia",
            "se, com senao",
          ]),
          list("Qual while faz o mesmo?\nfor i in range(3):\n    print(i)", [
            "i = 0\nwhile i < 3:\n    print(i)\n    i += 1",
            "i = 1\nwhile i < 3:\n    print(i)\n    i += 1",
            "i = 0\nwhile i <= 3:\n    print(i)\n    i += 1",
          ]),
          cards(
            "O que aparece na tela?\nn = 1234\ns = 0\nwhile n > 0:\n    s += n % 10\n    n = n // 10\nprint(s)",
            ["10", "1234", "24"],
          ),
          cards(
            "O saldo é 100 e rende 10% ao mês. Em quantos meses passa de 120?\ns = 100\nm = 0\nwhile s <= 120:\n    s = s * 1.1\n    m += 1\nprint(m)",
            ["2", "3", "1"],
          ),
          list("O laço parou uma volta antes do esperado. O que conferir?", [
            "Se devia ser <= no lugar de <",
            "Se o texto tem acento",
            "Se o arquivo foi salvo",
          ]),
          list("Como descobrir por que o laço não para?", [
            "Mostrar a variável em cada volta",
            "Aumentar a memória do computador",
            "Trocar o nome do programa",
          ]),
          cards(
            "O que aparece na tela?\na, b = 0, 1\nfor i in range(6):\n    print(a)\n    a, b = b, a + b",
            ["0 1 1 2 3 5", "1 2 3 4 5 6", "0 1 2 3 4 5"],
          ),
        ],
      },
    ],
  },
  {
    title: "Unidade 14 · Procedimentos e funções em Portugol",
    description: "Aulas 76 a 85",
    goal: "Dividir o programa em subprogramas, passar parâmetros, devolver resultados e entender a recursão.",
    lessons: [
      {
        title: "O que são subprogramas",
        summary: [
          "Subprograma é um trecho com nome que faz uma tarefa e pode ser chamado quando for preciso.",
          "Vantagens: menos repetição, código organizado, correção em um só lugar.",
          "Procedimento executa uma tarefa. Função devolve um valor.",
        ],
        questions: [
          list("O que é um subprograma?", [
            "Trecho de código com nome próprio",
            "Programa que não funciona bem",
            "Versão gratuita de um programa",
          ]),
          list("Qual é a principal diferença entre função e procedimento?", [
            "A função devolve um valor",
            "O procedimento é mais rápido",
            "A função não tem nome",
          ]),
          list("Qual é uma vantagem dos subprogramas?", [
            "Evitam repetir código",
            "Dispensam variáveis",
            "Impedem erros de lógica",
          ]),
          list("O que é chamar um subprograma?", [
            "Escrever o nome dele para executar",
            "Escrever um comentário sobre ele",
            "Apagar o código dele",
          ]),
          cards("Mostrar uma linha enfeitada na tela é papel de quê?", [
            "Procedimento",
            "Função",
            "Variável",
          ]),
          cards("Calcular e devolver a média é papel de quê?", [
            "Função",
            "Procedimento",
            "Constante",
          ]),
          list("O mesmo cálculo aparece em 5 lugares. O que fazer?", [
            "Criar uma função",
            "Copiar mais uma vez",
            "Criar cinco variáveis",
          ]),
          cards(
            "Há um erro na função, usada em 5 lugares. Quantos trechos corrigir?",
            ["1", "5", "6"],
          ),
          list("Quando um subprograma é executado?", [
            "Quando é chamado",
            "Assim que é escrito",
            "Sempre no final",
          ]),
          cards("Qual nome é melhor para uma função?", [
            "calcularMedia",
            "coisa2",
            "f",
          ]),
        ],
      },
      {
        title: "Procedimentos em Portugol",
        summary: [
          "Forma: procedimento nome() ... inicio ... fimprocedimento",
          "Fica depois de var e antes do inicio principal.",
          "Para usar, escreva o nome no programa: linha()",
        ],
        questions: [
          cards("Qual palavra fecha o procedimento?", [
            "fimprocedimento",
            "fimfuncao",
            "fimalgoritmo",
          ]),
          list("Onde o procedimento é escrito no VisuAlg?", [
            "Antes do inicio principal",
            "Depois de fimalgoritmo",
            "Dentro de um leia",
          ]),
          cards(
            'O que aparece na tela?\nprocedimento ola()\ninicio\n  escreval("Oi")\nfimprocedimento\ninicio\n  ola()\n  ola()',
            ["Oi Oi", "Oi", "Nada"],
          ),
          cards(
            'O que aparece na tela?\nprocedimento ola()\ninicio\n  escreval("Oi")\nfimprocedimento\ninicio\n  escreval("Fim")',
            ["Fim", "Oi Fim", "Oi"],
          ),
          cards(
            'O que aparece na tela?\nprocedimento a()\ninicio\n  escreval("A")\nfimprocedimento\ninicio\n  escreval("B")\n  a()\n  escreval("C")',
            ["B A C", "A B C", "B C A"],
          ),
          list("O que acontece depois que o procedimento termina?", [
            "Volta para onde foi chamado",
            "O programa inteiro termina",
            "O programa recomeça",
          ]),
          cards("Um procedimento pode chamar outro?", [
            "Sim",
            "Não",
            "Só uma vez",
          ]),
          list("O procedimento foi escrito, mas nada aparece. Por quê?", [
            "Não foi chamado",
            "Tem nome curto",
            "Está em português",
          ]),
          list("Dá para usar um procedimento dentro de uma conta?", [
            "Não, ele não devolve valor",
            "Sim, como qualquer número",
            "Sim, só na soma",
          ]),
          list("Qual linha chama o procedimento linha?", [
            "linha()",
            "procedimento linha()",
            'escreva("linha")',
          ]),
        ],
      },
      {
        title: "Parâmetros",
        summary: [
          "Parâmetro é o dado que o subprograma recebe. Argumento é o valor enviado na chamada.",
          "Exemplo: procedimento saudar(nome: caractere)",
          "A ordem e o tipo dos valores precisam combinar.",
        ],
        questions: [
          list("Para que servem os parâmetros?", [
            "Enviar dados ao subprograma",
            "Fechar o subprograma",
            "Dar nome ao programa",
          ]),
          cards(
            "O que aparece na tela?\nprocedimento dobro(n: inteiro)\ninicio\n  escreval(n * 2)\nfimprocedimento\ninicio\n  dobro(6)",
            ["12", "6", "62"],
          ),
          cards(
            "O que aparece na tela?\nprocedimento sub(a, b: inteiro)\ninicio\n  escreval(a - b)\nfimprocedimento\ninicio\n  sub(10, 4)",
            ["6", "-6", "14"],
          ),
          cards(
            "O que aparece na tela?\nprocedimento sub(a, b: inteiro)\ninicio\n  escreval(a - b)\nfimprocedimento\ninicio\n  sub(4, 10)",
            ["-6", "6", "14"],
          ),
          cards('Em saudar("Ana"), o que é "Ana"?', [
            "O argumento",
            "O procedimento",
            "O retorno",
          ]),
          cards("Qual chamada está errada?\nprocedimento soma(a, b: inteiro)", [
            "soma(3)",
            "soma(3, 4)",
            "soma(0, 0)",
          ]),
          cards('O parâmetro é inteiro e você envia "dois". O que acontece?', [
            "Erro de tipo",
            "Vira 2",
            "Vira 0",
          ]),
          list("Por que usar parâmetros em vez de valores fixos?", [
            "O mesmo código serve para vários casos",
            "O código fica com menos letras maiúsculas",
            "O programa não precisa de variáveis",
          ]),
          cards(
            "Na passagem por valor, mudar o parâmetro altera a variável original?",
            ["Não, é uma cópia", "Sim, sempre", "Só se for real"],
          ),
          cards("Qual palavra indica passagem por referência no VisuAlg?", [
            "var",
            "ref",
            "leia",
          ]),
        ],
      },
      {
        title: "Variáveis locais e globais",
        summary: [
          "Global: declarada no programa principal, vale em todo lugar.",
          "Local: declarada dentro do subprograma, só existe ali.",
          "Prefira locais e parâmetros. Isso é o escopo da variável.",
        ],
        questions: [
          list("Onde uma variável local existe?", [
            "Só dentro do subprograma",
            "No programa inteiro",
            "Em outro computador",
          ]),
          list("Onde uma variável global pode ser usada?", [
            "Em todo o programa",
            "Só na primeira linha",
            "Só dentro de funções",
          ]),
          list(
            "O que acontece com a variável local quando o subprograma termina?",
            ["Deixa de existir", "Vira global", "Fica com valor 0 para sempre"],
          ),
          list("Onde fica a declaração de uma variável local?", [
            "No var do subprograma",
            "No var do programa",
            "Depois de fimalgoritmo",
          ]),
          list("Por que evitar muitas variáveis globais?", [
            "Qualquer parte pode mudar o valor",
            "Elas ocupam a tela inteira",
            "Elas não aceitam números",
          ]),
          list("O que é o escopo de uma variável?", [
            "A parte do código onde ela existe",
            "O tamanho do valor guardado",
            "O nome completo dela",
          ]),
          list(
            "Duas funções têm uma variável local x. Uma atrapalha a outra?",
            [
              "Não, são independentes",
              "Sim, sempre se misturam",
              "Sim, se forem inteiras",
            ],
          ),
          list(
            "O programa principal tenta usar uma variável local de um procedimento. O que acontece?",
            ["Erro", "Funciona normalmente", "Usa o valor 1"],
          ),
          cards(
            "O que aparece na tela?\nprocedimento muda()\ninicio\n  g <- 9\nfimprocedimento\ninicio\n  g <- 5\n  muda()\n  escreval(g)",
            ["9", "5", "14"],
          ),
          cards("No exemplo anterior, g é o quê?", [
            "Global",
            "Local",
            "Constante",
          ]),
        ],
      },
      {
        title: "Funções em Portugol",
        summary: [
          "Forma: funcao nome(a: inteiro): inteiro ... retorne valor ... fimfuncao",
          "O tipo depois dos parênteses é o tipo do resultado.",
          "O resultado pode ser guardado, mostrado ou usado em uma conta.",
        ],
        questions: [
          cards("Qual comando devolve o resultado da função?", [
            "retorne",
            "escreva",
            "leia",
          ]),
          cards("Qual palavra fecha a função?", [
            "fimfuncao",
            "fimprocedimento",
            "fimretorne",
          ]),
          cards(
            "O que aparece na tela?\nfuncao dobro(n: inteiro): inteiro\ninicio\n  retorne n * 2\nfimfuncao\ninicio\n  escreval(dobro(4))",
            ["8", "4", "42"],
          ),
          cards(
            "O que aparece na tela?\nfuncao soma(a, b: inteiro): inteiro\ninicio\n  retorne a + b\nfimfuncao\ninicio\n  escreval(soma(2, 3) * 10)",
            ["50", "32", "23"],
          ),
          cards(
            "O que aparece na tela?\nfuncao dobro(n: inteiro): inteiro\ninicio\n  retorne n * 2\nfimfuncao\ninicio\n  escreval(dobro(dobro(3)))",
            ["12", "6", "9"],
          ),
          cards(
            "Uma função que diz se o número é par deve devolver qual tipo?",
            ["logico", "real", "caractere"],
          ),
          cards("Uma função que calcula a média deve devolver qual tipo?", [
            "real",
            "logico",
            "caractere",
          ]),
          cards(
            "O que aparece na tela?\nfuncao maior(a, b: inteiro): inteiro\ninicio\n  se a > b entao\n    retorne a\n  senao\n    retorne b\n  fimse\nfimfuncao\ninicio\n  escreval(maior(8, 15))",
            ["15", "8", "23"],
          ),
          cards("Como guardar o resultado da função?", [
            "m <- media(7, 8)",
            "media(7, 8) <- m",
            "leia(media)",
          ]),
          cards(
            "O que falta nesta função?\nfuncao triplo(n: inteiro): inteiro\ninicio\n  n <- n * 3\nfimfuncao",
            ["O retorne", "O leia", "O para"],
          ),
        ],
      },
      {
        title: "Funções recursivas em Portugol",
        summary: [
          "Recursão é quando a função chama a si mesma com um problema menor.",
          "Precisa de um caso base, que para as chamadas.",
          "Fatorial: 5! = 5 x 4!, e 0! = 1 é o caso base.",
        ],
        questions: [
          list("O que é uma função recursiva?", [
            "A que chama a si mesma",
            "A que não tem parâmetros",
            "A que só mostra textos",
          ]),
          list("O que o caso base faz?", [
            "Encerra as chamadas",
            "Inicia o programa",
            "Soma os resultados",
          ]),
          list("O que acontece sem caso base?", [
            "A função se chama sem parar",
            "A função devolve 1",
            "A função vira um procedimento",
          ]),
          cards("Quanto é 4! (fatorial de 4)?", ["24", "10", "16"]),
          cards("Quanto é 0!?", ["1", "0", "Não existe"]),
          cards(
            "O que aparece na tela?\nfuncao fat(n: inteiro): inteiro\ninicio\n  se n <= 1 entao\n    retorne 1\n  senao\n    retorne n * fat(n - 1)\n  fimse\nfimfuncao\ninicio\n  escreval(fat(3))",
            ["6", "3", "9"],
          ),
          cards("Na função fat, qual é o caso base?", [
            "n <= 1",
            "n * fat(n - 1)",
            "fat(3)",
          ]),
          cards(
            "O que aparece na tela?\nfuncao s(n: inteiro): inteiro\ninicio\n  se n = 0 entao\n    retorne 0\n  senao\n    retorne n + s(n - 1)\n  fimse\nfimfuncao\ninicio\n  escreval(s(4))",
            ["10", "4", "24"],
          ),
          cards("Em cada chamada recursiva, o problema deve ficar como?", [
            "Menor",
            "Maior",
            "Igual",
          ]),
          cards("Tudo que é feito com recursão pode ser feito com quê?", [
            "Repetição",
            "Comentários",
            "Constantes",
          ]),
        ],
      },
      {
        title: "Na prática: dividir o programa",
        summary: [
          "Pergunte: que tarefas se repetem? Que contas têm nome?",
          "Cada subprograma deve fazer uma coisa só.",
          "Teste cada um separado antes de juntar.",
        ],
        questions: [
          list(
            "Um programa lê notas, calcula a média e mostra a situação. Qual parte vira função?",
            ["Calcular a média", "O nome do programa", "A palavra inicio"],
          ),
          list("O que é uma boa função?", [
            "Faz uma tarefa bem definida",
            "Faz tudo do programa",
            "Tem mais de cem linhas",
          ]),
          list(
            "Uma função lê, calcula, mostra e apaga dados. Qual é o problema?",
            ["Faz coisas demais", "Faz poucas coisas", "Tem nome bonito"],
          ),
          list("Qual função é melhor para reaproveitar?", [
            "A que recebe valores e devolve o resultado",
            "A que sempre calcula com 7 e 8",
            "A que pergunta tudo ao usuário",
          ]),
          cards("Desenhar o menu do sistema deve ser o quê?", [
            "Procedimento",
            "Função",
            "Constante",
          ]),
          cards("Calcular o desconto deve ser o quê?", [
            "Função",
            "Procedimento",
            "Comentário",
          ]),
          cards(
            "O que aparece na tela?\nfuncao desc(p: real): real\ninicio\n  retorne p * 0.5\nfimfuncao\ninicio\n  escreval(desc(80) + 10)",
            ["50", "45", "90"],
          ),
          list("A função devolve o valor errado. Como testar?", [
            "Chamar com valores conhecidos",
            "Mudar o nome dela",
            "Chamar mais vezes",
          ]),
          list("Uma equipe divide o programa em funções. Qual é a vantagem?", [
            "Cada um faz uma parte",
            "Ninguém precisa testar",
            "Só um precisa trabalhar",
          ]),
          list("Em que ordem pensar?", [
            "Tarefas, funções, programa",
            "Cores, nomes, tarefas",
            "Programa pronto, depois tarefas",
          ]),
        ],
      },
    ],
  },
  {
    title: "Unidade 15 · Funções em Python",
    description: "Aulas 86 a 90",
    goal: "Criar funções com def, usar return, valores padrão e recursão em Python.",
    lessons: [
      {
        title: "Criando funções com def",
        summary: [
          "def nome(): cria a função; o bloco fica com recuo.",
          "A função só roda quando é chamada: nome()",
          "Defina a função antes de usar.",
        ],
        questions: [
          cards("Qual palavra cria uma função em Python?", [
            "def",
            "func",
            "procedimento",
          ]),
          cards(
            'O que aparece na tela?\ndef ola():\n    print("Oi")\n\nola()\nola()',
            ["Oi Oi", "Oi", "Nada"],
          ),
          cards(
            'O que aparece na tela?\ndef ola():\n    print("Oi")\n\nprint("Fim")',
            ["Fim", "Oi Fim", "Oi"],
          ),
          list('O que está errado?\ndef ola()\n    print("Oi")', [
            "Faltam os dois-pontos",
            "Falta o return",
            "Falta o fimfuncao",
          ]),
          list('O que está errado?\nola()\n\ndef ola():\n    print("Oi")', [
            "A chamada vem antes da definição",
            "A função não tem parâmetro",
            "Falta o end no final",
          ]),
          cards(
            'O que aparece na tela?\ndef a():\n    print("A")\n\ndef b():\n    a()\n    print("B")\n\nb()',
            ["A B", "B A", "B"],
          ),
          cards("Como chamar a função menu?", [
            "menu()",
            "def menu()",
            "call menu",
          ]),
          cards(
            'O que aparece na tela?\ndef linha():\n    print("-" * 5)\n\nlinha()',
            ["-----", "-5", "- * 5"],
          ),
          list("Python separa procedimento de função?", [
            "Não, tudo é criado com def",
            "Sim, com a palavra proc",
            "Sim, com letras maiúsculas",
          ]),
          cards("Qual nome de função segue o estilo do Python?", [
            "calcular_media",
            "Calcular Media",
            "calcular-media",
          ]),
        ],
      },
      {
        title: "Parâmetros em Python",
        summary: [
          "Os parâmetros ficam entre parênteses e não precisam de tipo.",
          'Pode haver valor padrão: def saudar(nome="aluno")',
          "Dá para enviar pelo nome: area(base=3, altura=4)",
        ],
        questions: [
          cards(
            "O que aparece na tela?\ndef dobro(n):\n    print(n * 2)\n\ndobro(5)",
            ["10", "5", "52"],
          ),
          cards(
            'O que aparece na tela?\ndef oi(nome):\n    print("Oi,", nome)\n\noi("Rui")',
            ["Oi, Rui", "Oi, nome", "OiRui"],
          ),
          cards(
            'O que aparece na tela?\ndef oi(nome="aluno"):\n    print(nome)\n\noi()',
            ["aluno", "nome", "Nada"],
          ),
          cards(
            'O que aparece na tela?\ndef oi(nome="aluno"):\n    print(nome)\n\noi("Bia")',
            ["Bia", "aluno", "aluno Bia"],
          ),
          list(
            "O que acontece?\ndef soma(a, b):\n    print(a + b)\n\nsoma(3)",
            ["Erro: falta um argumento", "Mostra 3", "Mostra 30"],
          ),
          cards(
            "O que aparece na tela?\ndef sub(a, b):\n    print(a - b)\n\nsub(b=2, a=9)",
            ["7", "-7", "11"],
          ),
          cards(
            "O que aparece na tela?\ndef muda(x):\n    x = 10\n\nx = 5\nmuda(x)\nprint(x)",
            ["5", "10", "15"],
          ),
          list("No exemplo anterior, por que x não mudou?", [
            "O x da função é local",
            "O x é uma constante",
            "A função não foi chamada",
          ]),
          cards(
            'O que aparece na tela?\ndef rep(t, n):\n    print(t * n)\n\nrep("ab", 3)',
            ["ababab", "ab3", "aaabbb"],
          ),
          list("Qual é a vantagem do valor padrão?", [
            "A função roda sem enviar tudo",
            "A função fica mais rápida",
            "A função não precisa de nome",
          ]),
        ],
      },
      {
        title: "return",
        summary: [
          "return devolve um valor e encerra a função.",
          "print mostra na tela; return entrega o valor para o programa usar.",
          "Sem return, a função devolve None.",
        ],
        questions: [
          list("O que o return faz?", [
            "Devolve um valor e sai da função",
            "Mostra um valor na tela",
            "Repete a função do começo",
          ]),
          cards(
            "O que aparece na tela?\ndef soma(a, b):\n    return a + b\n\nprint(soma(2, 5))",
            ["7", "25", "None"],
          ),
          cards(
            "O que aparece na tela?\ndef soma(a, b):\n    return a + b\n\nsoma(2, 5)",
            ["Nada", "7", "None"],
          ),
          cards(
            "O que aparece na tela?\ndef f(x):\n    return x + 1\n\ny = f(3) * 2\nprint(y)",
            ["8", "7", "6"],
          ),
          cards(
            'O que aparece na tela?\ndef f():\n    return 1\n    print("A")\n\nprint(f())',
            ["1", "A 1", "1 A"],
          ),
          cards("O que aparece na tela?\ndef f(x):\n    x + 1\n\nprint(f(3))", [
            "None",
            "4",
            "3",
          ]),
          cards(
            "O que aparece na tela?\ndef par(n):\n    return n % 2 == 0\n\nprint(par(6))",
            ["True", "False", "0"],
          ),
          cards(
            'O que aparece na tela?\ndef nota(n):\n    if n >= 6:\n        return "Passou"\n    return "Ficou"\n\nprint(nota(5))',
            ["Ficou", "Passou", "Passou Ficou"],
          ),
          cards(
            "O que aparece na tela?\ndef calc(a, b):\n    return a + b, a * b\n\ns, p = calc(3, 4)\nprint(p)",
            ["12", "7", "3"],
          ),
          list("Qual é a diferença entre print e return?", [
            "print mostra; return devolve",
            "print devolve; return mostra",
            "Os dois fazem o mesmo",
          ]),
        ],
      },
      {
        title: "Recursão em Python",
        summary: [
          "A ideia é a mesma do Portugol: caso base e chamada com problema menor.",
          "Python tem limite de chamadas, cerca de 1000. Passar disso dá RecursionError.",
          "Muitas vezes um laço resolve de forma mais simples.",
        ],
        questions: [
          cards(
            "O que aparece na tela?\ndef fat(n):\n    if n <= 1:\n        return 1\n    return n * fat(n - 1)\n\nprint(fat(5))",
            ["120", "15", "5"],
          ),
          cards(
            "O que aparece na tela?\ndef conta(n):\n    if n == 0:\n        return\n    print(n)\n    conta(n - 1)\n\nconta(3)",
            ["3 2 1", "1 2 3", "3 2 1 0"],
          ),
          cards(
            "O que aparece na tela?\ndef fib(n):\n    if n < 2:\n        return n\n    return fib(n - 1) + fib(n - 2)\n\nprint(fib(6))",
            ["8", "6", "13"],
          ),
          cards(
            "O que aparece na tela?\ndef pot(b, e):\n    if e == 0:\n        return 1\n    return b * pot(b, e - 1)\n\nprint(pot(2, 5))",
            ["32", "10", "25"],
          ),
          cards("Que erro aparece quando a recursão não para?", [
            "RecursionError",
            "SyntaxError",
            "NameError",
          ]),
          cards("O que falta?\ndef f(n):\n    return n + f(n - 1)", [
            "O caso base",
            "O parâmetro",
            "Os dois-pontos",
          ]),
          cards(
            "O que aparece na tela?\ndef conta(n):\n    if n == 0:\n        return\n    conta(n - 1)\n    print(n)\n\nconta(3)",
            ["1 2 3", "3 2 1", "0 1 2 3"],
          ),
          cards(
            "Quantas vezes fat é chamada em fat(4)?\ndef fat(n):\n    if n <= 1:\n        return 1\n    return n * fat(n - 1)",
            ["4", "3", "5"],
          ),
          cards("Para somar de 1 a 5000, o que é melhor em Python?", [
            "Um laço",
            "A recursão",
            "Um input",
          ]),
          list("O caso base deve vir em qual posição?", [
            "Antes da chamada recursiva",
            "Depois da última linha",
            "Fora da função",
          ]),
        ],
      },
      {
        title: "Na prática: funções úteis",
        summary: [
          "Monte sua caixa de ferramentas: média, maior, par, desconto, conversão.",
          "Funções prontas do Python: sum, max, min, len, round, sorted.",
          "Uma função pequena e testada vale mais do que um programa gigante.",
        ],
        questions: [
          cards(
            "O que aparece na tela?\ndef media(a, b):\n    return (a + b) / 2\n\nprint(media(6, 9))",
            ["7.5", "15", "7"],
          ),
          cards(
            "O que aparece na tela?\ndef desconto(p, d=10):\n    return p - p * d / 100\n\nprint(desconto(200))",
            ["180.0", "190.0", "20.0"],
          ),
          cards(
            "O que aparece na tela?\ndef desconto(p, d=10):\n    return p - p * d / 100\n\nprint(desconto(200, 50))",
            ["100.0", "180.0", "150.0"],
          ),
          cards(
            "O que aparece na tela?\ndef maior(a, b, c):\n    m = a\n    if b > m: m = b\n    if c > m: m = c\n    return m\n\nprint(maior(4, 9, 7))",
            ["9", "7", "4"],
          ),
          cards(
            "O que aparece na tela?\ndef primo(n):\n    for d in range(2, n):\n        if n % d == 0:\n            return False\n    return True\n\nprint(primo(9))",
            ["False", "True", "3"],
          ),
          cards(
            "O que aparece na tela?\ndef primo(n):\n    for d in range(2, n):\n        if n % d == 0:\n            return False\n    return True\n\nprint(primo(7))",
            ["True", "False", "7"],
          ),
          cards("Qual função pronta soma uma lista?", [
            "sum()",
            "max()",
            "len()",
          ]),
          cards("Qual função pronta coloca em ordem?", [
            "sorted()",
            "order()",
            "round()",
          ]),
          cards(
            "O que aparece na tela?\ndef c_para_f(c):\n    return c * 9 / 5 + 32\n\nprint(c_para_f(100))",
            ["212.0", "180.0", "132.0"],
          ),
          list("Antes de criar uma função, o que conferir?", [
            "Se o Python já tem uma pronta",
            "Se o nome dela tem dez letras",
            "Se a internet está ligada",
          ]),
        ],
      },
    ],
  },
  {
    title: "Unidade 16 · Vetores e listas",
    description: "Aulas 91 a 95",
    goal: "Guardar vários valores em uma só variável, percorrer, buscar e ordenar.",
    lessons: [
      {
        title: "O que é um vetor",
        summary: [
          "Vetor guarda vários valores do mesmo tipo em uma variável, cada um em uma posição.",
          "A posição chama-se índice. No VisuAlg você escolhe o começo, em geral 1. Em Python começa em 0.",
          "É uma estrutura homogênea (mesmo tipo) e unidimensional (uma linha).",
        ],
        questions: [
          list("O que é um vetor?", [
            "Variável com vários valores do mesmo tipo",
            "Variável que guarda um único número",
            "Comando que repete um trecho",
          ]),
          list("O que é o índice?", [
            "A posição do valor no vetor",
            "O maior valor do vetor",
            "O nome do vetor",
          ]),
          list("Por que usar vetor para 40 notas?", [
            "Evita criar 40 variáveis",
            "Deixa as notas maiores",
            "Dispensa ler as notas",
          ]),
          list("O que significa homogênea?", [
            "Todos os valores do mesmo tipo",
            "Todos os valores iguais",
            "Todos os valores em ordem",
          ]),
          list("O que significa unidimensional?", [
            "Precisa de um índice só",
            "Tem um valor só",
            "Só pode ser usado uma vez",
          ]),
          list("Um vetor pode misturar inteiro e texto no VisuAlg?", [
            "Não",
            "Sim",
            "Só com três itens",
          ]),
          list("Qual exemplo do dia a dia lembra um vetor?", [
            "Armários numerados em um corredor",
            "Uma caixa com um único livro",
            "Uma porta aberta",
          ]),
          cards("v = 5, 8, 2, começando em 1. Quanto vale v[2]?", [
            "8",
            "5",
            "2",
          ]),
          cards("v = 5, 8, 2, começando em 1. Em que posição está o 2?", [
            "3",
            "2",
            "1",
          ]),
          cards(
            "v = 5, 8, 2, começando em 0 como no Python. Quanto vale v[0]?",
            ["5", "8", "2"],
          ),
        ],
      },
      {
        title: "Vetores em Portugol",
        summary: [
          "Declaração: notas: vetor[1..5] de real",
          "Uso: notas[1] <- 7.5 e escreval(notas[1])",
          "Usar uma posição que não existe dá erro.",
        ],
        questions: [
          list("Como declarar um vetor de 10 inteiros?", [
            "v: vetor[1..10] de inteiro",
            "v: inteiro[10]",
            "vetor v = 10 inteiros",
          ]),
          cards("Quantas posições tem vetor[1..8]?", ["8", "7", "9"]),
          cards("Quantas posições tem vetor[0..4]?", ["5", "4", "3"]),
          cards(
            "O que aparece na tela?\nv[1] <- 4\nv[2] <- 6\nescreval(v[1] + v[2])",
            ["10", "3", "46"],
          ),
          cards(
            "O que aparece na tela?\nv[1] <- 3\nv[2] <- v[1] * 2\nescreval(v[2])",
            ["6", "3", "2"],
          ),
          cards(
            "O que aparece na tela?\ni <- 2\nv[1] <- 10\nv[2] <- 20\nv[3] <- 30\nescreval(v[i + 1])",
            ["30", "20", "21"],
          ),
          list("O que acontece ao usar v[11] em vetor[1..10]?", [
            "Erro: a posição não existe",
            "Mostra o último valor",
            "Cria uma nova posição",
          ]),
          cards("Qual linha guarda 9 na terceira posição?", [
            "v[3] <- 9",
            "v[9] <- 3",
            "v <- [3, 9]",
          ]),
          cards("Qual linha lê um valor para a posição i?", [
            "leia(v[i])",
            "leia(v, i)",
            "leia[v(i)]",
          ]),
          cards(
            "O que aparece na tela?\nv[1] <- 1\nv[1] <- 5\nescreval(v[1])",
            ["5", "1", "6"],
          ),
        ],
      },
      {
        title: "Percorrer um vetor",
        summary: [
          "Percorrer é passar por todas as posições com um laço.",
          "Para i de 1 até o tamanho: leia ou mostre v[i].",
          "O mesmo laço soma, conta e procura o maior.",
        ],
        questions: [
          cards("Qual estrutura é usada para percorrer um vetor?", [
            "para (for)",
            "se (if)",
            "escolha",
          ]),
          cards(
            "O que aparece na tela?\npara i de 1 ate 3 faca\n  v[i] <- i * 2\nfimpara\nescreval(v[3])",
            ["6", "3", "2"],
          ),
          cards(
            "O que aparece na tela?\npara i de 1 ate 4 faca\n  v[i] <- i * i\nfimpara\nescreval(v[1] + v[4])",
            ["17", "5", "16"],
          ),
          cards(
            "O usuário digita 2, 5 e 3. O que aparece?\ns <- 0\npara i de 1 ate 3 faca\n  leia(v[i])\n  s <- s + v[i]\nfimpara\nescreval(s)",
            ["10", "3", "30"],
          ),
          cards(
            "O usuário digita 7, 1 e 9. O que aparece?\npara i de 1 ate 3 faca\n  leia(v[i])\nfimpara\npara i de 3 ate 1 passo -1 faca\n  escreval(v[i])\nfimpara",
            ["9 1 7", "7 1 9", "1 7 9"],
          ),
          cards(
            "O usuário digita 4, 8 e 6. O que aparece?\npara i de 1 ate 3 faca\n  leia(v[i])\nfimpara\nm <- v[1]\npara i de 2 ate 3 faca\n  se v[i] > m entao\n    m <- v[i]\n  fimse\nfimpara\nescreval(m)",
            ["8", "6", "4"],
          ),
          list("Por que começar o maior com v[1] e não com 0?", [
            "Funciona também com negativos",
            "Fica mais curto de escrever",
            "O zero não é inteiro",
          ]),
          list(
            "Para saber quem tirou acima da média, por que é preciso o vetor?",
            [
              "As notas são usadas de novo depois",
              "As notas são lidas duas vezes",
              "A média precisa de texto",
            ],
          ),
          list("Dois vetores: nomes e notas. Como ligar o aluno à nota?", [
            "Usando o mesmo índice",
            "Usando o mesmo valor",
            "Somando os dois",
          ]),
          cards(
            "O que falta para mostrar todos?\npara i de 1 ate 5 faca\n  escreval(______)\nfimpara",
            ["v[i]", "v", "v[5]"],
          ),
        ],
      },
      {
        title: "Listas em Python",
        summary: [
          "Em Python, o vetor é feito com lista: notas = [7, 8, 9]",
          "O primeiro índice é 0 e o último é len(lista) - 1, ou -1.",
          "append() acrescenta no fim. for x in lista: percorre os valores.",
        ],
        questions: [
          cards("O que aparece na tela?\nv = [10, 20, 30]\nprint(v[0])", [
            "10",
            "20",
            "0",
          ]),
          cards("O que aparece na tela?\nv = [10, 20, 30]\nprint(v[2])", [
            "30",
            "20",
            "2",
          ]),
          cards("O que aparece na tela?\nv = [10, 20, 30]\nprint(v[-1])", [
            "30",
            "10",
            "-1",
          ]),
          cards("O que aparece na tela?\nv = [10, 20, 30]\nprint(len(v))", [
            "3",
            "2",
            "30",
          ]),
          list("O que acontece?\nv = [10, 20, 30]\nprint(v[3])", [
            "Erro: índice fora da lista",
            "Mostra 30",
            "Mostra 0",
          ]),
          cards("O que aparece na tela?\nv = [1, 2]\nv.append(5)\nprint(v)", [
            "[1, 2, 5]",
            "[5, 1, 2]",
            "[1, 7]",
          ]),
          cards("O que aparece na tela?\nv = [4, 5, 6]\nv[1] = 9\nprint(v)", [
            "[4, 9, 6]",
            "[9, 5, 6]",
            "[4, 5, 9]",
          ]),
          cards(
            "O que aparece na tela?\nfor x in [2, 4, 6]:\n    print(x + 1)",
            ["3 5 7", "2 4 6", "0 1 2"],
          ),
          cards(
            "O que aparece na tela?\nv = []\nfor i in range(3):\n    v.append(i * 2)\nprint(v)",
            ["[0, 2, 4]", "[2, 4, 6]", "[0, 1, 2]"],
          ),
          cards(
            "O que aparece na tela?\nv = [3, 1, 2]\nprint(sum(v) / len(v))",
            ["2.0", "6", "3.0"],
          ),
        ],
      },
      {
        title: "Busca e ordenação",
        summary: [
          "Busca linear: olhar um por um até achar.",
          "Ordenar é colocar em ordem. No método bolha, vizinhos fora de ordem trocam de lugar.",
          "Em Python: x in lista, lista.index(x), lista.sort().",
        ],
        questions: [
          list("Como funciona a busca linear?", [
            "Compara um por um",
            "Começa pelo maior valor",
            "Escolhe uma posição ao acaso",
          ]),
          cards("Quantas comparações, no máximo, em um vetor de 50 posições?", [
            "50",
            "1",
            "25",
          ]),
          cards("O que aparece na tela?\nv = [4, 7, 9]\nprint(7 in v)", [
            "True",
            "False",
            "1",
          ]),
          cards("O que aparece na tela?\nv = [4, 7, 9]\nprint(v.index(9))", [
            "2",
            "3",
            "9",
          ]),
          cards("O que aparece na tela?\nv = [5, 2, 8]\nv.sort()\nprint(v)", [
            "[2, 5, 8]",
            "[8, 5, 2]",
            "[5, 2, 8]",
          ]),
          cards(
            "O que aparece na tela?\nv = [5, 2, 8]\nv.sort(reverse=True)\nprint(v)",
            ["[8, 5, 2]", "[2, 5, 8]", "[8, 2, 5]"],
          ),
          list("O que o método bolha compara?", [
            "Valores vizinhos",
            "O primeiro e o último",
            "Só os números pares",
          ]),
          list("O que é preciso para trocar dois valores no Portugol?", [
            "Uma variável auxiliar",
            "Outro vetor completo",
            "Uma função recursiva",
          ]),
          cards(
            "O que aparece na tela?\nv = [3, 8, 3, 1, 3]\nc = 0\nfor x in v:\n    if x == 3:\n        c += 1\nprint(c)",
            ["3", "9", "5"],
          ),
          cards(
            "O usuário digita 6. O que aparece?\nv = [2, 6, 4]\nn = int(input())\nachou = False\nfor x in v:\n    if x == n:\n        achou = True\nprint(achou)",
            ["True", "False", "6"],
          ),
        ],
      },
      {
        title: "Na prática: notas da turma",
        summary: [
          "Leia tudo no vetor, depois calcule: média, maior, menor, aprovados.",
          "Um laço para ler, outro para analisar.",
          "Confira o primeiro e o último índice.",
        ],
        questions: [
          cards(
            "O que aparece na tela?\nn = [5, 7, 9]\nm = sum(n) / len(n)\nprint(m)",
            ["7.0", "21", "3.0"],
          ),
          cards(
            "O que aparece na tela?\nn = [5, 7, 9]\na = 0\nfor x in n:\n    if x >= 6:\n        a += 1\nprint(a)",
            ["2", "3", "16"],
          ),
          cards(
            "O que aparece na tela?\nn = [5, 7, 9]\nprint(max(n) - min(n))",
            ["4", "9", "14"],
          ),
          cards(
            'O que aparece na tela?\nnomes = ["Ana", "Bia"]\nnotas = [6, 9]\nfor i in range(2):\n    print(nomes[i], notas[i])',
            ["Ana 6 Bia 9", "Ana Bia 6 9", "Ana 9 Bia 6"],
          ),
          list("Qual laço percorre todos os índices de v?", [
            "for i in range(len(v)):",
            "for i in range(len(v) + 1):",
            "for i in v[0]:",
          ]),
          list("O programa dá erro só na última volta. O que é provável?", [
            "O índice passou do limite",
            "O nome está sem acento",
            "A nota é muito alta",
          ]),
          cards("O que aparece na tela?\nv = [1, 2, 3, 4]\nprint(v[1:3])", [
            "[2, 3]",
            "[1, 2, 3]",
            "[2, 3, 4]",
          ]),
          list(
            "O que aparece na tela?\nv = [1, 2, 3]\nd = []\nfor x in v:\n    d.append(x * 2)\nprint(d)",
            ["[2, 4, 6]", "[1, 2, 3]", "[1, 2, 3, 1, 2, 3]"],
          ),
          cards("O que aparece na tela?\nv = [7, 8, 9]\nv.pop()\nprint(v)", [
            "[7, 8]",
            "[8, 9]",
            "[7, 9]",
          ]),
          list("Um aluno saiu da turma. O que fazer com nomes e notas?", [
            "Remover dos dois, no mesmo índice",
            "Remover só o nome",
            "Remover só a nota",
          ]),
        ],
      },
    ],
  },
  {
    title: "Unidade 17 · Matrizes e revisão final",
    description: "Aulas 96 a 100",
    goal: "Trabalhar com tabelas de linhas e colunas e revisar toda a disciplina.",
    lessons: [
      {
        title: "O que é uma matriz",
        summary: [
          "Matriz é uma tabela com linhas e colunas. Cada valor precisa de dois índices: linha e coluna.",
          "m[2,3] é linha 2, coluna 3.",
          "Uma matriz 3x4 tem 12 posições.",
        ],
        questions: [
          list("O que é uma matriz?", [
            "Tabela com linhas e colunas",
            "Lista com uma linha só",
            "Função que chama outra",
          ]),
          cards("Quantos índices indicam uma posição na matriz?", [
            "2",
            "1",
            "4",
          ]),
          cards("Quantas posições tem uma matriz 3x4?", ["12", "7", "34"]),
          cards("Em m[2,5], o que é o 2?", ["A linha", "A coluna", "O valor"]),
          cards("Em m[2,5], o que é o 5?", [
            "A coluna",
            "A linha",
            "O tamanho",
          ]),
          list("Qual exemplo lembra uma matriz?", [
            "Planilha de notas por bimestre",
            "Fila do banco",
            "Interruptor de luz",
          ]),
          list("Como guardar 4 notas de 30 alunos?", [
            "Matriz de 30 por 4",
            "Vetor de 4 posições",
            "30 constantes",
          ]),
          cards(
            "Matriz: linha 1 com 1, 2 e linha 2 com 3, 4. Quanto vale m[2,1]?",
            ["3", "2", "4"],
          ),
          cards(
            "Matriz: linha 1 com 1, 2 e linha 2 com 3, 4. Quanto vale m[1,2]?",
            ["2", "3", "1"],
          ),
          list("O que é uma matriz quadrada?", [
            "Linhas e colunas em igual número",
            "Todos os valores iguais",
            "Tem só números pares",
          ]),
        ],
      },
      {
        title: "Matrizes em Portugol",
        summary: [
          "Declaração: m: vetor[1..3,1..4] de inteiro",
          "Use dois laços: um para as linhas e outro para as colunas.",
          "m[i,j] é a posição da linha i, coluna j.",
        ],
        questions: [
          list("Como declarar uma matriz 2x3 de reais?", [
            "m: vetor[1..2,1..3] de real",
            "m: vetor[1..6] de real",
            "m: matriz 2 x 3 = real",
          ]),
          cards("Quantos laços são usados para percorrer a matriz?", [
            "2",
            "1",
            "6",
          ]),
          cards(
            "O que aparece na tela?\nm[1,1] <- 5\nm[1,2] <- 7\nescreval(m[1,1] + m[1,2])",
            ["12", "2", "57"],
          ),
          cards(
            "O que aparece na tela?\npara i de 1 ate 2 faca\n  para j de 1 ate 2 faca\n    m[i,j] <- i + j\n  fimpara\nfimpara\nescreval(m[2,2])",
            ["4", "2", "22"],
          ),
          cards(
            "O que aparece na tela?\npara i de 1 ate 2 faca\n  para j de 1 ate 3 faca\n    m[i,j] <- i * j\n  fimpara\nfimpara\nescreval(m[2,3])",
            ["6", "5", "23"],
          ),
          cards(
            "O que aparece na tela?\ns <- 0\npara i de 1 ate 2 faca\n  para j de 1 ate 2 faca\n    m[i,j] <- 3\n    s <- s + m[i,j]\n  fimpara\nfimpara\nescreval(s)",
            ["12", "3", "6"],
          ),
          cards("Qual linha lê cada posição?", [
            "leia(m[i,j])",
            "leia(m[i])",
            "leia(m, j)",
          ]),
          cards(
            "Quantos valores são lidos?\npara i de 1 ate 3 faca\n  para j de 1 ate 5 faca\n    leia(m[i,j])\n  fimpara\nfimpara",
            ["15", "8", "5"],
          ),
          cards("Para somar só a linha 2, o que fica fixo?", [
            "A linha",
            "A coluna",
            "Nada",
          ]),
          cards("A diagonal principal é formada por quais posições?", [
            "i = j",
            "i > j",
            "i + j = 1",
          ]),
        ],
      },
      {
        title: "Matrizes em Python",
        summary: [
          "Matriz em Python é uma lista de listas: m = [[1, 2], [3, 4]]",
          "m[0][1] é a primeira linha, segunda coluna.",
          "for linha in m: percorre as linhas.",
        ],
        questions: [
          cards(
            "O que aparece na tela?\nm = [[1, 2], [3, 4]]\nprint(m[0][1])",
            ["2", "1", "3"],
          ),
          cards(
            "O que aparece na tela?\nm = [[1, 2], [3, 4]]\nprint(m[1][0])",
            ["3", "2", "4"],
          ),
          cards("O que aparece na tela?\nm = [[1, 2], [3, 4]]\nprint(m[1])", [
            "[3, 4]",
            "[1, 2]",
            "3",
          ]),
          cards(
            "O que aparece na tela?\nm = [[1, 2, 3], [4, 5, 6]]\nprint(len(m))",
            ["2", "3", "6"],
          ),
          cards(
            "O que aparece na tela?\nm = [[1, 2, 3], [4, 5, 6]]\nprint(len(m[0]))",
            ["3", "2", "6"],
          ),
          cards(
            "O que aparece na tela?\nm = [[1, 2], [3, 4]]\ns = 0\nfor linha in m:\n    for x in linha:\n        s += x\nprint(s)",
            ["10", "4", "7"],
          ),
          cards(
            "O que aparece na tela?\nm = [[1, 2], [3, 4]]\nprint(m[0][0] + m[1][1])",
            ["5", "3", "10"],
          ),
          cards(
            "O que aparece na tela?\nm = [[1, 2], [3, 4]]\nm[0][0] = 9\nprint(m)",
            ["[[9, 2], [3, 4]]", "[[1, 9], [3, 4]]", "[9, 2, 3, 4]"],
          ),
          cards(
            "O que aparece na tela?\nm = [[7, 8], [5, 6]]\nfor linha in m:\n    print(sum(linha))",
            ["15 11", "12 14", "26"],
          ),
          list("O que acontece?\nm = [[1, 2], [3, 4]]\nprint(m[2][0])", [
            "Erro: a linha não existe",
            "Mostra 3",
            "Mostra 0",
          ]),
        ],
      },
      {
        title: "Na prática: tabelas",
        summary: [
          "Exemplos: notas por bimestre, assentos do cinema, jogo da velha, estoque por loja.",
          "Defina primeiro o que são as linhas e o que são as colunas.",
          "Teste com uma tabela pequena.",
        ],
        questions: [
          list(
            "Notas: linhas são alunos e colunas são bimestres. Como achar a média do aluno 1?",
            [
              "Somar a linha 1 e dividir",
              "Somar a coluna 1 e dividir",
              "Somar tudo e dividir",
            ],
          ),
          list(
            "Notas: linhas são alunos e colunas são bimestres. Como achar a média do 2º bimestre?",
            [
              "Somar a coluna 2 e dividir",
              "Somar a linha 2 e dividir",
              "Somar a diagonal",
            ],
          ),
          cards("Jogo da velha usa uma matriz de qual tamanho?", [
            "3x3",
            "9x9",
            "2x2",
          ]),
          cards("Cinema com 10 fileiras de 15 lugares. Quantos assentos?", [
            "150",
            "25",
            "1015",
          ]),
          cards(
            "O que aparece na tela?\nn = [[6, 8], [4, 5]]\nfor linha in n:\n    print(sum(linha) / 2)",
            ["7.0 4.5", "5.0 6.5", "11.5"],
          ),
          cards(
            'O que aparece na tela?\nm = [["X", "O"], ["O", "X"]]\nc = 0\nfor linha in m:\n    for x in linha:\n        if x == "X":\n            c += 1\nprint(c)',
            ["2", "4", "1"],
          ),
          cards(
            "O que aparece na tela?\nm = [[1, 2], [3, 4], [5, 6]]\ns = 0\nfor i in range(3):\n    s += m[i][1]\nprint(s)",
            ["12", "9", "21"],
          ),
          cards(
            "O que aparece na tela?\nm = [[4, 9], [2, 7]]\nmaior = m[0][0]\nfor linha in m:\n    for x in linha:\n        if x > maior:\n            maior = x\nprint(maior)",
            ["9", "4", "7"],
          ),
          cards(
            "Trocar linhas por colunas em uma matriz 2x3 dá qual tamanho?",
            ["3x2", "2x3", "6x1"],
          ),
          list("O que definir antes de programar uma tabela?", [
            "O significado das linhas e colunas",
            "A cor de cada linha",
            "O nome do computador",
          ]),
        ],
      },
      {
        title: "Revisão final: ler código",
        summary: [
          "Leia uma linha por vez e anote o valor de cada variável.",
          "Preste atenção ao recuo, aos limites e às condições.",
          "Depois confira rodando o código.",
        ],
        questions: [
          cards(
            "O que aparece na tela?\nx = 2\ny = 3\nx = x + y\ny = x - y\nprint(x, y)",
            ["5 2", "2 3", "5 3"],
          ),
          cards(
            "O que aparece na tela?\nx <- 10\nenquanto x > 3 faca\n  x <- x - 3\nfimenquanto\nescreval(x)",
            ["1", "3", "4"],
          ),
          cards(
            "O que aparece na tela?\ns = 0\nfor i in range(1, 10):\n    if i % 3 == 0:\n        s += i\nprint(s)",
            ["18", "45", "3"],
          ),
          cards(
            "O que aparece na tela?\ndef f(a, b=2):\n    return a ** b\n\nprint(f(3) + f(2, 3))",
            ["17", "15", "12"],
          ),
          cards(
            "O que aparece na tela?\nv = [2, 4, 6]\nt = 1\nfor x in v:\n    t *= x\nprint(t)",
            ["48", "12", "0"],
          ),
          cards(
            "O que aparece na tela?\nfuncao f(n: inteiro): inteiro\ninicio\n  retorne n * n\nfimfuncao\ninicio\n  escreval(f(2) + f(3))",
            ["13", "25", "10"],
          ),
          cards(
            "O que aparece na tela?\nv = [3, 6, 9]\nfor i in range(len(v)):\n    v[i] = v[i] // 3\nprint(v)",
            ["[1, 2, 3]", "[3, 6, 9]", "[1.0, 2.0, 3.0]"],
          ),
          cards(
            'O que aparece na tela?\nn = 5\nr = ""\nwhile n > 0:\n    r = str(n % 2) + r\n    n = n // 2\nprint(r)',
            ["101", "110", "5"],
          ),
          cards(
            'O que aparece na tela?\nt = "logica"\nc = 0\nfor l in t:\n    if l in "aeiou":\n        c += 1\nprint(c)',
            ["3", "6", "2"],
          ),
          cards('O que aparece na tela?\nt = "arara"\nprint(t == t[::-1])', [
            "True",
            "False",
            "arara",
          ]),
        ],
      },
      {
        title: "Revisão final: conceitos",
        summary: [
          "Revise toda a trilha e volte às atividades em que você mais errou.",
          "A lógica que você aprendeu serve para qualquer linguagem.",
          "Próximo passo: criar seus próprios programas pequenos e terminar cada um.",
        ],
        questions: [
          list("O que é um algoritmo?", [
            "Passos ordenados para resolver um problema",
            "Tipo de computador usado em empresas",
            "Nome do criador do Python",
          ]),
          cards("Qual tipo guarda verdadeiro ou falso em Python?", [
            "bool",
            "str",
            "float",
          ]),
          cards("Qual estrutura escolhe entre caminhos?", ["if", "for", "def"]),
          cards("Qual estrutura repete um número certo de vezes?", [
            "for",
            "if",
            "return",
          ]),
          cards("Qual estrutura repete enquanto a condição vale?", [
            "while",
            "elif",
            "print",
          ]),
          list("O que devolve um valor ao programa?", [
            "Função com return",
            "Comentário",
            "Procedimento",
          ]),
          cards("Qual estrutura guarda uma lista de valores?", [
            "Vetor",
            "Constante",
            "Operador",
          ]),
          cards("Qual estrutura guarda linhas e colunas?", [
            "Matriz",
            "Vetor",
            "Variável simples",
          ]),
          cards("O programa roda, mas o resultado está errado. Que erro é?", [
            "De lógica",
            "De sintaxe",
            "De instalação",
          ]),
          list("Qual hábito mais ajuda a aprender programação?", [
            "Escrever e testar código todo dia",
            "Copiar código sem ler",
            "Decorar todos os comandos",
          ]),
        ],
      },
    ],
  },
];
