import { cards, list, type Unit } from "./shared";

export const course = {
  title: "Programação Orientada a Objetos",
  imageSrc: "/poo/curso.svg",
};

// Follows the 80 classes of the subject plan
export const units: Unit[] = [
  {
    title: "Unidade 1 · O paradigma orientado a objetos",
    description: "Aulas 1 a 4",
    goal: "Entender o que é POO e a diferença entre classe e objeto.",
    lessons: [
      {
        title: "O que é POO",
        summary: [
          "POO: Programação Orientada a Objetos. O programa é feito de objetos que guardam dados e fazem ações.",
          "Imita o mundo real: um carro tem cor e acelera.",
          "Python, Java e C# são linguagens que usam POO.",
        ],
        questions: [
          list("O que significa POO?", [
            "Programação Orientada a Objetos",
            "Programa Operacional On-line",
            "Processo de Organizar Objetos",
          ]),
          list("Do que é feito um programa em POO?", [
            "De objetos que têm dados e ações",
            "De uma lista única de comandos",
            "De tabelas ligadas por chaves",
          ]),
          cards("O que um objeto reúne?", [
            "Dados e ações",
            "Só números",
            "Só desenhos",
          ]),
          cards("Em um carro, o que é a cor?", [
            "Um dado",
            "Uma ação",
            "Um programa",
          ]),
          cards("Em um carro, o que é acelerar?", [
            "Uma ação",
            "Um dado",
            "Uma classe",
          ]),
          cards("Qual destas linguagens usa POO?", ["Python", "HTML", "CSS"]),
          list("O que é um paradigma de programação?", [
            "Um jeito de pensar e organizar o código",
            "Um erro que trava o programa inteiro",
            "Um tipo de computador antigo",
          ]),
          list("Qual é uma vantagem da POO?", [
            "Reaproveitar o código",
            "Dispensar os testes",
            "Não precisar de lógica",
          ]),
          list("Quem estuda POO precisa esquecer if e for?", [
            "Não, eles são usados dentro dos métodos",
            "Sim, a POO troca os dois",
            "Sim, em Python eles não existem",
          ]),
          cards("Em um jogo, qual destes seria um objeto?", [
            "O jogador",
            'A palavra "se"',
            "O sinal de mais",
          ]),
        ],
      },
      {
        title: "Estruturado e orientado a objetos",
        summary: [
          "Estruturado: o foco são os passos e as funções. Os dados ficam soltos.",
          "Orientado a objetos: dados e funções ficam juntos, no objeto.",
          "Os dois são úteis. A POO ajuda quando o sistema cresce.",
        ],
        questions: [
          list("No código estruturado, qual é o foco?", [
            "Os passos e as funções",
            "Os objetos e as classes",
            "As telas e as cores",
          ]),
          list("Na POO, onde ficam os dados?", [
            "Dentro do objeto",
            "Sempre soltos",
            "Em outro computador",
          ]),
          list("Quando a POO ajuda mais?", [
            "Em sistemas que crescem",
            "Em contas de uma linha",
            "Em textos sem código",
          ]),
          list(
            "nome1, nota1, nome2, nota2, nome3, nota3... Qual é o problema?",
            [
              "Muitos dados soltos para cuidar",
              "Os nomes são curtos demais",
              "Faltam aspas nos nomes",
            ],
          ),
          list("Como a POO melhora esse caso?", [
            "Cada aluno vira um objeto",
            "Cada nota vira um arquivo",
            "Cada nome vira um erro",
          ]),
          list("Uma calculadora simples de duas linhas precisa de classe?", [
            "Não, seria exagero",
            "Sim, senão não funciona",
            "Sim, Python obriga",
          ]),
          list(
            "Um sistema de hospital tem médicos, pacientes e consultas. Qual jeito combina?",
            [
              "Orientado a objetos",
              "Uma linha só de código",
              "Só variáveis soltas",
            ],
          ),
          list("Em Python, dá para misturar os dois jeitos?", [
            "Sim, no mesmo programa",
            "Não, é preciso escolher",
            "Não, dá erro",
          ]),
          list("Mudou a regra da nota. Na POO, onde mexer?", [
            "Na classe Aluno",
            "Em cada aluno",
            "Em todos os arquivos",
          ]),
          list("O que os dois jeitos têm em comum?", [
            "Usam variáveis, if e repetição",
            "Usam sempre banco de dados",
            "Usam só números inteiros",
          ]),
        ],
      },
      {
        title: "O que é uma classe",
        summary: [
          "Classe é o molde: diz quais dados e ações os objetos terão.",
          "Em Python: class Aluno:",
          "O nome começa com letra maiúscula e fica no singular.",
        ],
        questions: [
          list("O que é uma classe?", [
            "O molde dos objetos",
            "Um objeto pronto",
            "Um grupo de alunos",
          ]),
          cards("Qual palavra cria uma classe em Python?", [
            "class",
            "def",
            "new",
          ]),
          cards("Qual nome segue o padrão?", [
            "ContaBancaria",
            "conta_bancaria",
            "CONTA BANCARIA",
          ]),
          cards("O que falta no fim desta linha?\nclass Aluno", [
            "Dois-pontos",
            "Ponto e vírgula",
            "Ponto final",
          ]),
          cards("Uma forma de bolo e os bolos. O que é a forma?", [
            "A classe",
            "O objeto",
            "O método",
          ]),
          cards("A planta de uma casa lembra o quê?", [
            "A classe",
            "O objeto",
            "O atributo",
          ]),
          list("O que faz o pass aqui?\nclass Aluno:\n    pass", [
            "Deixa a classe vazia, sem dar erro",
            "Apaga a classe da memória",
            "Cria um aluno chamado pass",
          ]),
          list("Criar a classe já cria um aluno?", [
            "Não, só o molde",
            "Sim, um aluno vazio",
            "Sim, um para cada linha",
          ]),
          list("O que mostra quais linhas são da classe?", [
            "O recuo (espaços no início)",
            "A cor que o editor usa",
            "O número de cada linha",
          ]),
          cards("Qual linha cria a classe Livro?", [
            "class Livro:",
            "Livro = class",
            "def Livro:",
          ]),
        ],
      },
      {
        title: "Classe e objeto",
        summary: [
          "Objeto (ou instância) é o que foi criado a partir da classe.",
          "Criar: ana = Aluno(). Os parênteses são obrigatórios.",
          "Uma classe pode gerar muitos objetos, cada um com seus dados.",
        ],
        questions: [
          list("O que é um objeto?", [
            "Algo criado a partir da classe",
            "O molde que gera a classe",
            "O nome dado ao arquivo",
          ]),
          cards("Qual é outro nome para objeto?", [
            "Instância",
            "Pacote",
            "Comentário",
          ]),
          list("O que esta linha faz?\nana = Aluno()", [
            "Cria um objeto da classe Aluno",
            "Cria a classe chamada Aluno",
            "Apaga o aluno da memória",
          ]),
          cards(
            "Quantos objetos são criados?\na = Aluno()\nb = Aluno()\nc = Aluno()",
            ["3", "1", "0"],
          ),
          cards(
            "Quantas classes há neste código?\nclass Aluno:\n    pass\n\na = Aluno()\nb = Aluno()",
            ["1", "2", "3"],
          ),
          cards("Rex e Mel são cachorros. O que é Cachorro?", [
            "A classe",
            "O objeto",
            "O atributo",
          ]),
          cards("Rex e Mel são cachorros. O que é Rex?", [
            "Um objeto",
            "A classe",
            "O método",
          ]),
          list("Mudou a cor do carro1. O que ocorre com o carro2?", [
            "Nada, cada objeto tem seus dados",
            "Muda para a mesma cor na hora",
            "É apagado, pois só pode haver um",
          ]),
          cards(
            "Complete para criar um objeto.\nclass Carro:\n    pass\n\nfusca = ______",
            ["Carro()", "class Carro", "def Carro"],
          ),
          cards(
            "O que aparece na tela?\nclass Gato:\n    pass\n\na = Gato()\nb = Gato()\nprint(a is b)",
            ["False", "True", "Gato"],
          ),
        ],
      },
    ],
  },
  {
    title: "Unidade 2 · Atributos, métodos e construtor",
    description: "Aulas 5 a 8",
    goal: "Dar dados e ações aos objetos e iniciá-los com o construtor.",
    lessons: [
      {
        title: "Atributos",
        summary: [
          "Atributo é um dado do objeto. Usa-se com ponto: ana.nota.",
          "Dá para ler e mudar: ana.nota = 9.",
          "Cada objeto tem os seus valores.",
        ],
        questions: [
          list("O que é um atributo?", [
            "Um dado do objeto",
            "Uma ação do objeto",
            "Um tipo de erro",
          ]),
          cards("O que separa o objeto do atributo?", [
            "Ponto",
            "Vírgula",
            "Hífen",
          ]),
          cards("Qual destes é um atributo de Livro?", [
            "titulo",
            "emprestar",
            "devolver",
          ]),
          cards(
            "O que aparece na tela?\nclass Aluno:\n    pass\n\nana = Aluno()\nana.nota = 8\nprint(ana.nota)",
            ["8", "ana", "nota"],
          ),
          cards(
            "O que aparece na tela?\nclass Aluno:\n    pass\n\nana = Aluno()\nana.nota = 8\nana.nota = 10\nprint(ana.nota)",
            ["10", "8", "18"],
          ),
          cards(
            "O que aparece na tela?\nclass Aluno:\n    pass\n\na = Aluno()\nb = Aluno()\na.nota = 7\nb.nota = 5\nprint(a.nota)",
            ["7", "5", "12"],
          ),
          cards(
            "O que aparece na tela?\nclass Conta:\n    pass\n\nc = Conta()\nc.saldo = 100\nc.saldo = c.saldo - 30\nprint(c.saldo)",
            ["70", "100", "130"],
          ),
          cards(
            'Complete para mudar a cor.\nclass Carro:\n    cor = "azul"\n\nc = Carro()\nc.______ = "preto"\nprint(c.cor)',
            ["cor", "Carro", "preto"],
          ),
          list(
            "Qual erro aparece?\nclass Aluno:\n    pass\n\nana = Aluno()\nprint(ana.idade)",
            ["AttributeError", "SyntaxError", "ZeroDivisionError"],
          ),
          list("Por que esse erro acontece?\nprint(ana.idade)", [
            "O objeto não tem esse atributo",
            "O print não aceita objeto",
            "A idade é um número",
          ]),
        ],
      },
      {
        title: "Métodos e self",
        summary: [
          "Método é uma função dentro da classe: uma ação do objeto.",
          "O primeiro parâmetro é self: o próprio objeto.",
          "Ao chamar, não se escreve o self: ana.falar().",
        ],
        questions: [
          list("O que é um método?", [
            "Uma função dentro da classe",
            "Um dado guardado no objeto",
            "Uma cópia da classe inteira",
          ]),
          cards("O que é o self?", [
            "O próprio objeto",
            "O nome da classe",
            "O arquivo atual",
          ]),
          list("Onde o self aparece?", [
            "Na definição do método",
            "Na chamada do método",
            "No nome do arquivo",
          ]),
          cards("Qual palavra cria um método?", ["def", "class", "self"]),
          cards(
            'O que aparece na tela?\nclass Gato:\n    def miar(self):\n        print("Miau")\n\ng = Gato()\ng.miar()',
            ["Miau", "miar", "g"],
          ),
          cards(
            'Quantas vezes aparece Miau?\nclass Gato:\n    def miar(self):\n        print("Miau")\n\ng = Gato()',
            ["Nenhuma", "1", "2"],
          ),
          cards(
            'O que aparece na tela?\nclass Aluno:\n    def dizer(self):\n        print(self.nome)\n\na = Aluno()\na.nome = "Bia"\na.dizer()',
            ["Bia", "nome", "dizer"],
          ),
          cards(
            'Complete o método.\nclass Porta:\n    def abrir(______):\n        print("Aberta")\n\nPorta().abrir()',
            ["self", "def", '"porta"'],
          ),
          cards(
            'Qual erro aparece?\nclass Gato:\n    def miar():\n        print("Miau")\n\ng = Gato()\ng.miar()',
            ["TypeError", "NameError", "ValueError"],
          ),
          list("O que faltou neste método?\n    def miar():", [
            "O self entre parênteses",
            "O nome do gato",
            "Um return no final",
          ]),
        ],
      },
      {
        title: "Métodos com parâmetros e retorno",
        summary: [
          "Um método pode receber valores e devolver um resultado com return.",
          "Ele lê e muda os atributos com self.",
          "print mostra na tela. return devolve para quem chamou.",
        ],
        questions: [
          cards("O que o return faz?", [
            "Devolve um valor",
            "Mostra na tela",
            "Repete o método",
          ]),
          cards(
            "O que aparece na tela?\nclass Conta:\n    def somar(self, a, b):\n        return a + b\n\nc = Conta()\nprint(c.somar(2, 3))",
            ["5", "23", "a + b"],
          ),
          cards(
            "O que aparece na tela?\nclass Conta:\n    def depositar(self, v):\n        self.saldo = self.saldo + v\n\nc = Conta()\nc.saldo = 50\nc.depositar(20)\nprint(c.saldo)",
            ["70", "50", "20"],
          ),
          cards(
            "O que aparece na tela?\nclass Aluno:\n    def media(self):\n        return (self.n1 + self.n2) / 2\n\na = Aluno()\na.n1 = 6\na.n2 = 8\nprint(a.media())",
            ["7.0", "14", "7"],
          ),
          cards(
            "Na chamada c.depositar(20), quanto vale v?\ndef depositar(self, v):",
            ["20", "c", "self"],
          ),
          cards(
            "Complete para devolver o dobro.\nclass N:\n    def dobro(self, x):\n        ______ x * 2\n\nprint(N().dobro(4))",
            ["return", "self", "def"],
          ),
          cards(
            "O que aparece na tela?\nclass A:\n    def oi(self):\n        x = 5\n\nprint(A().oi())",
            ["None", "5", "x"],
          ),
          cards(
            "O que aparece na tela?\nclass Conta:\n    def sacar(self, v):\n        self.saldo -= v\n\nc = Conta()\nc.saldo = 100\nc.sacar(30)\nc.sacar(30)\nprint(c.saldo)",
            ["40", "70", "60"],
          ),
          list("Um método pode chamar outro da mesma classe?", [
            "Sim, com self.outro()",
            "Não, só a classe pode",
            "Não, dá erro sempre",
          ]),
          cards(
            "Preciso guardar o resultado em uma variável. O método deve usar o quê?",
            ["return", "print", "pass"],
          ),
        ],
      },
      {
        title: "Método construtor",
        summary: [
          "__init__ é chamado sozinho quando o objeto nasce.",
          "Serve para dar os valores iniciais: self.nome = nome.",
          "São dois sublinhados de cada lado.",
        ],
        questions: [
          cards("Qual é o construtor em Python?", [
            "__init__",
            "__start__",
            "_new",
          ]),
          list("Quando o construtor é executado?", [
            "Ao criar o objeto",
            "Ao fechar o programa",
            "Só quando eu o chamo",
          ]),
          list("Para que ele serve?", [
            "Dar os valores iniciais",
            "Apagar o objeto",
            "Importar um módulo",
          ]),
          cards(
            'O que aparece na tela?\nclass Aluno:\n    def __init__(self, nome):\n        self.nome = nome\n\na = Aluno("Leo")\nprint(a.nome)',
            ["Leo", "nome", "Aluno"],
          ),
          cards(
            'O que aparece na tela?\nclass Luz:\n    def __init__(self):\n        print("Criada")\n\na = Luz()\nb = Luz()',
            ["Criada, Criada", "Criada", "Nada"],
          ),
          cards(
            'O que aparece na tela?\nclass Conta:\n    def __init__(self, dono):\n        self.dono = dono\n        self.saldo = 0\n\nc = Conta("Ana")\nprint(c.saldo)',
            ["0", "Ana", "None"],
          ),
          cards(
            "O que aparece na tela?\nclass P:\n    def __init__(self, x, y):\n        self.x = x\n        self.y = y\n\np = P(3, 9)\nprint(p.y)",
            ["9", "3", "12"],
          ),
          cards(
            'Complete o construtor.\nclass Pet:\n    def ______(self, nome):\n        self.nome = nome\n\nprint(Pet("Rex").nome)',
            ["__init__", "init", "nome"],
          ),
          cards(
            "Qual erro aparece?\nclass Aluno:\n    def __init__(self, nome):\n        self.nome = nome\n\na = Aluno()",
            ["TypeError", "NameError", "IndexError"],
          ),
          list(
            "O que faltou ao criar o aluno?\ndef __init__(self, nome):\n...\na = Aluno()",
            [
              "O nome entre os parênteses",
              "O self entre os parênteses",
              "A palavra class",
            ],
          ),
        ],
      },
      {
        title: "Praticar classes completas",
        summary: [
          "Valor padrão: def __init__(self, nome, ativo=True).",
          "__str__ define o texto que aparece no print do objeto.",
          "Leia de cima para baixo e acompanhe os valores.",
        ],
        questions: [
          list("O que é um valor padrão?", [
            "Usado quando nada é informado",
            "Usado em todos os casos",
            "Um valor que não muda nunca",
          ]),
          cards(
            "O que aparece na tela?\nclass Conta:\n    def __init__(self, saldo=10):\n        self.saldo = saldo\n\nprint(Conta().saldo)",
            ["10", "0", "saldo"],
          ),
          cards(
            "O que aparece na tela?\nclass Conta:\n    def __init__(self, saldo=10):\n        self.saldo = saldo\n\nprint(Conta(50).saldo)",
            ["50", "10", "60"],
          ),
          list("Para que serve o __str__?", [
            "Definir o texto do objeto no print",
            "Transformar texto em número",
            "Criar um objeto novo",
          ]),
          cards(
            'O que aparece na tela?\nclass Livro:\n    def __init__(self, t):\n        self.t = t\n    def __str__(self):\n        return "Livro: " + self.t\n\nprint(Livro("Iracema"))',
            ["Livro: Iracema", "Iracema", "self.t"],
          ),
          cards(
            "O que aparece na tela?\nclass Bola:\n    def __init__(self):\n        self.toques = 0\n    def tocar(self):\n        self.toques += 1\n\nb = Bola()\nb.tocar()\nb.tocar()\nb.tocar()\nprint(b.toques)",
            ["3", "1", "0"],
          ),
          cards(
            "O que aparece na tela?\nclass Ret:\n    def __init__(self, b, h):\n        self.b = b\n        self.h = h\n    def area(self):\n        return self.b * self.h\n\nprint(Ret(4, 5).area())",
            ["20", "9", "45"],
          ),
          cards(
            "O que aparece na tela?\nclass Prod:\n    def __init__(self, p):\n        self.p = p\n    def desconto(self, d):\n        self.p -= d\n\nx = Prod(80)\ny = Prod(80)\nx.desconto(10)\nprint(x.p, y.p)",
            ["70 80", "70 70", "80 80"],
          ),
          cards(
            "Quais são os atributos?\nclass Pet:\n    def __init__(self, nome, peso):\n        self.nome = nome\n        self.peso = peso",
            ["nome e peso", "self e Pet", "__init__ e nome"],
          ),
          list(
            "Onde está o erro?\nclass Pet:\n    def __init__(self, nome):\n        nome = nome",
            [
              "Falta self. antes do primeiro nome",
              "Falta um print na última linha",
              "Pet deveria ser todo minúsculo",
            ],
          ),
        ],
      },
    ],
  },
  {
    title: "Unidade 3 · Abstração",
    description: "Aulas 9 a 11",
    goal: "Escolher só o que importa e criar classes abstratas e interfaces.",
    lessons: [
      {
        title: "O que é abstração",
        summary: [
          "Abstrair é ficar com o que importa para o problema e ignorar o resto.",
          "Aluno na escola: nome, matrícula, notas. Na academia: peso, altura, treino.",
          "O mesmo objeto real vira classes diferentes.",
        ],
        questions: [
          list("O que é abstração?", [
            "Ficar só com o que importa",
            "Copiar tudo da realidade",
            "Fazer um desenho sem forma",
          ]),
          list("Para o sistema de notas, o que importa no aluno?", [
            "Matrícula e notas",
            "Cor preferida",
            "Número do calçado",
          ]),
          cards("Para a academia, o que importa no aluno?", [
            "Peso e treino",
            "Nota de História",
            "Placa do carro",
          ]),
          list("A mesma pessoa pode virar classes diferentes?", [
            "Sim, depende do sistema",
            "Não, só há uma forma certa",
            "Não, daria erro",
          ]),
          cards(
            "Usar o controle da TV sem saber da placa eletrônica é exemplo de quê?",
            ["Abstração", "Herança", "Exceção"],
          ),
          cards(
            "Classe Produto da cantina com 40 atributos sem uso. O que faltou?",
            ["Abstrair", "Repetir", "Herdar"],
          ),
          list("Qual pergunta ajuda a abstrair?", [
            "O sistema vai usar esse dado?",
            "Esse dado é interessante?",
            "Quantas letras tem o nome?",
          ]),
          list("Em um sistema de entregas, o que importa no cliente?", [
            "Endereço e telefone",
            "Time do coração",
            "Filme favorito",
          ]),
          cards("O print() esconde como a tela funciona. Isso é o quê?", [
            "Abstração",
            "Um defeito",
            "Um atributo",
          ]),
          list("Abstrair demais pode causar o quê?", [
            "Faltar um dado necessário",
            "Sobrar dados na tela",
            "Deixar o nome maior",
          ]),
        ],
      },
      {
        title: "Classe abstrata",
        summary: [
          "Classe abstrata é um modelo que não gera objetos direto.",
          "Em Python: from abc import ABC, abstractmethod.",
          "O método abstrato não tem corpo pronto: a filha é obrigada a escrever.",
        ],
        questions: [
          list("O que é uma classe abstrata?", [
            "Modelo que não gera objeto direto",
            "Classe sem nome definido",
            "Classe que só tem números",
          ]),
          cards("De qual módulo vem ABC?", ["abc", "math", "random"]),
          list("O que faz o @abstractmethod?", [
            "Obriga a filha a criar o método",
            "Apaga o método da classe",
            "Deixa o método mais rápido",
          ]),
          cards(
            "Animal é abstrata, e Cachorro herda dela. Qual gera objetos?",
            ["Cachorro", "Animal", "Nenhuma"],
          ),
          list("Por que Animal faz sentido como abstrata?", [
            'Ninguém tem só "um animal" genérico',
            "Animais nunca têm nome no sistema",
            "Há poucos animais no mundo",
          ]),
          cards(
            "Qual erro aparece?\nfrom abc import ABC, abstractmethod\nclass Forma(ABC):\n    @abstractmethod\n    def area(self):\n        pass\n\nf = Forma()",
            ["TypeError", "NameError", "SyntaxError"],
          ),
          cards(
            "O que aparece na tela?\nfrom abc import ABC, abstractmethod\nclass Forma(ABC):\n    @abstractmethod\n    def area(self):\n        pass\nclass Quad(Forma):\n    def area(self):\n        return 16\n\nprint(Quad().area())",
            ["16", "None", "area"],
          ),
          cards(
            "Complete a classe abstrata.\nfrom abc import ABC, abstractmethod\nclass Veiculo(______):\n    @abstractmethod\n    def mover(self):\n        pass",
            ["ABC", "abc", "self"],
          ),
          list(
            "A filha não escreveu o método abstrato. O que ocorre ao criar o objeto?",
            ["Dá erro", "Funciona normalmente", "O método é criado sozinho"],
          ),
          list("Uma classe abstrata pode ter métodos prontos também?", [
            "Sim, e as filhas aproveitam",
            "Não, todos são abstratos",
            "Não, só atributos",
          ]),
        ],
      },
      {
        title: "Interface",
        summary: [
          "Interface é um contrato: diz o que fazer, não como.",
          "Em Python, usa-se uma classe abstrata só com métodos abstratos.",
          "Quem assina o contrato precisa cumprir todos os métodos.",
        ],
        questions: [
          list("O que é uma interface na POO?", [
            "Um contrato de métodos",
            "A tela do programa",
            "Um cabo de rede",
          ]),
          cards("O que a interface diz?", [
            "O que fazer",
            "Como fazer",
            "Quando parar",
          ]),
          list("Como se cria algo parecido com interface em Python?", [
            "Classe só com métodos abstratos",
            "Com a palavra interface",
            "Com um arquivo de texto",
          ]),
          list("Quem implementa a interface deve fazer o quê?", [
            "Escrever todos os métodos dela",
            "Escrever só um deles, à escolha",
            "Apagar os métodos que não quer",
          ]),
          cards(
            "Tomada padrão: qualquer aparelho com o plugue certo funciona. Isso lembra o quê?",
            ["Interface", "Atributo", "Construtor"],
          ),
          cards(
            "Pagamento tem o método pagar(). Pix e Cartão cumprem. O que é Pagamento?",
            ["A interface", "Um objeto", "Um atributo"],
          ),
          cards(
            "Qual erro aparece?\nfrom abc import ABC, abstractmethod\nclass Pagamento(ABC):\n    @abstractmethod\n    def pagar(self):\n        pass\nclass Pix(Pagamento):\n    pass\n\np = Pix()",
            ["TypeError", "KeyError", "ValueError"],
          ),
          list("O que faltou na classe Pix?\nclass Pix(Pagamento):\n    pass", [
            "O método pagar",
            "O método __init__",
            "O import de Pix",
          ]),
          cards(
            'O que aparece na tela?\nfrom abc import ABC, abstractmethod\nclass Pagamento(ABC):\n    @abstractmethod\n    def pagar(self):\n        pass\nclass Pix(Pagamento):\n    def pagar(self):\n        return "Pago"\n\nprint(Pix().pagar())',
            ["Pago", "pagar", "None"],
          ),
          list("Qual é a vantagem do contrato?", [
            "Trocar uma classe por outra sem surpresa",
            "Ter bem menos arquivos no projeto",
            "Não precisar mais testar o código",
          ]),
        ],
      },
      {
        title: "Modelar o mundo real",
        summary: [
          "Leia o problema: substantivos viram classes ou atributos, verbos viram métodos.",
          "Comece com poucas classes.",
          "Pergunte: esse dado é de quem?",
        ],
        questions: [
          cards("Em um texto, o que costuma virar classe?", [
            "Substantivo",
            "Verbo",
            "Vírgula",
          ]),
          cards("Em um texto, o que costuma virar método?", [
            "Verbo",
            "Substantivo",
            "Número",
          ]),
          cards('"O cliente faz um pedido." Quais são as classes?', [
            "Cliente e Pedido",
            "Fazer e Pedir",
            "Um e O",
          ]),
          cards('"A conta permite sacar." O que é sacar?', [
            "Método",
            "Classe",
            "Atributo",
          ]),
          cards('"O livro tem título e ano." O que é ano?', [
            "Atributo",
            "Método",
            "Classe",
          ]),
          cards("Em qual classe fica o método calcular_media()?", [
            "Aluno",
            "Escola",
            "Caderno",
          ]),
          cards(
            "Qual atributo está na classe errada?\nProduto: preco, nome, cpf",
            ["cpf", "preco", "nome"],
          ),
          cards("Qual destes seria um bom método de Carro?", [
            "acelerar",
            "placa",
            "modelo",
          ]),
          list("Pedido tem vários itens. Como guardar?", [
            "Em uma lista no pedido",
            "Em 50 atributos vazios",
            "Em um texto bem longo",
          ]),
          list("Quantas classes no começo de um projeto pequeno?", [
            "Poucas, só as principais",
            "O máximo possível",
            "Uma para cada linha",
          ]),
        ],
      },
    ],
  },
  {
    title: "Unidade 4 · Herança",
    description: "Aulas 10 a 12",
    goal: "Criar classes a partir de outras e reaproveitar código.",
    lessons: [
      {
        title: "O que é herança",
        summary: [
          "A classe filha recebe atributos e métodos da mãe.",
          "Em Python: class Cachorro(Animal):",
          'Teste do "é um": Cachorro é um Animal? Então pode herdar.',
        ],
        questions: [
          list("O que é herança na POO?", [
            "Uma classe recebe o que a outra tem",
            "Um objeto apaga o outro da memória",
            "Um arquivo copia o nome do outro",
          ]),
          list("Como se escreve que Gato herda de Animal?", [
            "class Gato(Animal):",
            "class Gato = Animal:",
            "class Animal(Gato):",
          ]),
          cards("Qual é outro nome para classe mãe?", [
            "Superclasse",
            "Subclasse",
            "Instância",
          ]),
          cards("Qual é outro nome para classe filha?", [
            "Subclasse",
            "Superclasse",
            "Interface",
          ]),
          list('Qual frase passa no teste "é um"?', [
            "Professor é um Funcionário",
            "Um carro é um Motor",
            "Um aluno é uma Escola",
          ]),
          list("Carro tem um Motor. Deve herdar de Motor?", [
            "Não, Motor é um atributo",
            "Sim, os dois andam juntos",
            "Sim, o motor vem antes",
          ]),
          cards(
            'O que aparece na tela?\nclass Animal:\n    def comer(self):\n        print("Nham")\nclass Gato(Animal):\n    pass\n\nGato().comer()',
            ["Nham", "Gato", "Nada"],
          ),
          cards(
            'Complete a herança.\nclass Pessoa:\n    tipo = "gente"\nclass Medico(______):\n    pass\n\nprint(Medico().tipo)',
            ["Pessoa", "tipo", "self"],
          ),
          list("Qual é a maior vantagem da herança?", [
            "Reaproveitar código",
            "Ocupar mais memória",
            "Esconder erros",
          ]),
          cards("Aluno e Professor têm nome e cpf. Qual seria a mãe?", [
            "Pessoa",
            "Escola",
            "Nota",
          ]),
        ],
      },
      {
        title: "Herdar atributos e métodos",
        summary: [
          "A filha usa o que é da mãe e acrescenta o que é só dela.",
          "A mãe não enxerga o que é da filha.",
          "Python procura primeiro na filha, depois na mãe.",
        ],
        questions: [
          list("Onde o Python procura o método primeiro?", [
            "Na classe do objeto",
            "No último arquivo",
            "Na classe mãe",
          ]),
          cards(
            "O que aparece na tela?\nclass A:\n    x = 1\nclass B(A):\n    y = 2\n\nb = B()\nprint(b.x + b.y)",
            ["3", "2", "12"],
          ),
          cards(
            "Qual erro aparece?\nclass A:\n    x = 1\nclass B(A):\n    y = 2\n\na = A()\nprint(a.y)",
            ["AttributeError", "SyntaxError", "TypeError"],
          ),
          list("Por que a.y deu erro?\nclass B(A):\n    y = 2", [
            "A mãe não tem o que é da filha",
            "y é uma letra proibida em Python",
            "A filha apagou o y da memória",
          ]),
          cards(
            'O que aparece na tela?\nclass Veiculo:\n    def ligar(self):\n        print("Ligou")\nclass Moto(Veiculo):\n    def empinar(self):\n        print("Empinou")\n\nm = Moto()\nm.ligar()\nm.empinar()',
            ["Ligou, Empinou", "Empinou", "Ligou"],
          ),
          list("Quantas filhas uma classe pode ter?", [
            "Quantas forem necessárias",
            "Só uma, sempre a primeira",
            "No máximo duas por mãe",
          ]),
          list("A é mãe de B, e B é mãe de C. C recebe algo de A?", [
            "Sim, por meio de B",
            "Não, só recebe de B",
            "Não, isso causa erro",
          ]),
          cards(
            'O que aparece na tela?\nclass A:\n    def oi(self):\n        print("A")\nclass B(A):\n    pass\nclass C(B):\n    pass\n\nC().oi()',
            ["A", "C", "B"],
          ),
          cards(
            "O que aparece na tela?\nclass Pessoa:\n    pass\nclass Aluno(Pessoa):\n    pass\n\na = Aluno()\nprint(isinstance(a, Pessoa))",
            ["True", "False", "Pessoa"],
          ),
          list("O que faz isinstance(a, Pessoa)?", [
            "Diz se o objeto é daquela classe",
            "Cria uma nova pessoa na lista",
            "Troca a classe do objeto",
          ]),
        ],
      },
      {
        title: "super() e o construtor",
        summary: [
          "super() chama a versão da mãe.",
          "No construtor da filha: super().__init__(nome).",
          "Se a filha tem __init__ e não chama o da mãe, os atributos da mãe não são criados.",
        ],
        questions: [
          list("Para que serve o super()?", [
            "Chamar o método da mãe",
            "Criar uma classe maior",
            "Acelerar o programa",
          ]),
          cards(
            'O que aparece na tela?\nclass Pessoa:\n    def __init__(self, nome):\n        self.nome = nome\nclass Aluno(Pessoa):\n    def __init__(self, nome, nota):\n        super().__init__(nome)\n        self.nota = nota\n\na = Aluno("Ana", 9)\nprint(a.nome, a.nota)',
            ["Ana 9", "Ana", "9"],
          ),
          cards(
            'Complete o código.\nclass Pessoa:\n    def __init__(self, nome):\n        self.nome = nome\nclass Aluno(Pessoa):\n    def __init__(self, nome):\n        ______.__init__(nome)\n\nprint(Aluno("Bia").nome)',
            ["super()", "self", "Aluno"],
          ),
          cards(
            'Qual erro aparece?\nclass Pessoa:\n    def __init__(self):\n        self.nome = "Leo"\nclass Aluno(Pessoa):\n    def __init__(self):\n        self.nota = 7\n\nprint(Aluno().nome)',
            ["AttributeError", "NameError", "ValueError"],
          ),
          list(
            "O que faltou no __init__ de Aluno?\ndef __init__(self):\n    self.nota = 7",
            ["super().__init__()", "return self.nome", "import Pessoa"],
          ),
          cards("A filha não tem __init__. Qual é usado?", [
            "O da mãe",
            "Nenhum",
            "O do Python 2",
          ]),
          cards(
            'O que aparece na tela?\nclass Pessoa:\n    def __init__(self, nome):\n        self.nome = nome\nclass Aluno(Pessoa):\n    pass\n\nprint(Aluno("Edu").nome)',
            ["Edu", "nome", "None"],
          ),
          cards(
            'O que aparece na tela?\nclass A:\n    def oi(self):\n        print("A")\nclass B(A):\n    def oi(self):\n        super().oi()\n        print("B")\n\nB().oi()',
            ["A, B", "B", "A"],
          ),
          list("Por que usar super() em vez de copiar o código?", [
            "Evita repetir e errar em dois lugares",
            "Copiar é proibido em Python",
            "O super() deixa a letra maior",
          ]),
          list("Onde costuma ficar o super().__init__()?", [
            "No começo do __init__ da filha",
            "Na última linha do arquivo",
            "Dentro da classe mãe",
          ]),
        ],
      },
      {
        title: "Sobrescrever métodos",
        summary: [
          "Sobrescrever: a filha escreve de novo um método da mãe, do jeito dela.",
          "O nome é o mesmo. Vale a versão da filha.",
          "A mãe continua igual.",
        ],
        questions: [
          list("O que é sobrescrever?", [
            "A filha refaz um método da mãe",
            "A mãe apaga a filha",
            "Escrever duas vezes na mesma linha",
          ]),
          cards(
            'O que aparece na tela?\nclass Animal:\n    def som(self):\n        print("...")\nclass Vaca(Animal):\n    def som(self):\n        print("Muu")\n\nVaca().som()',
            ["Muu", "...", "..., Muu"],
          ),
          cards(
            'O que aparece na tela?\nclass Animal:\n    def som(self):\n        print("...")\nclass Vaca(Animal):\n    def som(self):\n        print("Muu")\n\nAnimal().som()',
            ["...", "Muu", "Vaca"],
          ),
          list("Para sobrescrever, o que deve ser igual?", [
            "O nome do método",
            "O nome da classe",
            "O número de linhas",
          ]),
          cards(
            "O que aparece na tela?\nclass Func:\n    def bonus(self):\n        return 100\nclass Gerente(Func):\n    def bonus(self):\n        return super().bonus() + 50\n\nprint(Gerente().bonus())",
            ["150", "100", "50"],
          ),
          list("Sobrescrever muda a mãe?", [
            "Não, só a filha",
            "Sim, as duas ficam iguais",
            "Sim, a mãe some",
          ]),
          list("Gerente ganha bônus diferente. O que fazer?", [
            "Sobrescrever bonus em Gerente",
            "Mudar o bonus que está em Func",
            "Criar outro programa só para ele",
          ]),
          cards("O __str__ que escrevemos é exemplo de quê?", [
            "Sobrescrita",
            "Repetição",
            "Importação",
          ]),
          cards(
            'O que aparece na tela?\nclass A:\n    nome = "mãe"\nclass B(A):\n    nome = "filha"\n\nprint(A().nome, B().nome)',
            ["mãe filha", "filha filha", "mãe mãe"],
          ),
          cards("Qual versão roda se só a mãe tem o método?", [
            "A da mãe",
            "Nenhuma, dá erro",
            "A de object",
          ]),
        ],
      },
      {
        title: "Herança múltipla e composição",
        summary: [
          "Python permite duas mães: class Pato(Nada, Voa). Use pouco.",
          "Composição: um objeto dentro do outro. Carro tem um Motor.",
          '"É um": herança. "Tem um": composição.',
        ],
        questions: [
          list("O que é composição?", [
            "Um objeto dentro de outro",
            "Uma classe com duas filhas",
            "Um método sem nome",
          ]),
          cards('"Casa tem portas" pede o quê?', [
            "Composição",
            "Herança",
            "Exceção",
          ]),
          cards('"Ônibus é um veículo" pede o quê?', [
            "Herança",
            "Composição",
            "Exceção",
          ]),
          cards(
            "O que aparece na tela?\nclass Motor:\n    forca = 80\nclass Carro:\n    def __init__(self):\n        self.motor = Motor()\n\nprint(Carro().motor.forca)",
            ["80", "Motor", "None"],
          ),
          cards(
            'O que aparece na tela?\nclass Nada:\n    def nadar(self):\n        print("Nada")\nclass Voa:\n    def voar(self):\n        print("Voa")\nclass Pato(Nada, Voa):\n    pass\n\np = Pato()\np.voar()\np.nadar()',
            ["Voa, Nada", "Nada, Voa", "Voa"],
          ),
          list("Qual é o risco da herança múltipla?", [
            "Ficar confuso saber de onde vem cada coisa",
            "Gastar mais internet no programa",
            "Ter nomes curtos demais nas classes",
          ]),
          list("As duas mães têm o mesmo método. Qual vale?", [
            "O da primeira da lista",
            "O da última",
            "Os dois ao mesmo tempo",
          ]),
          cards(
            'O que aparece na tela?\nclass A:\n    def oi(self):\n        print("A")\nclass B:\n    def oi(self):\n        print("B")\nclass C(A, B):\n    pass\n\nC().oi()',
            ["A", "B", "A, B"],
          ),
          cards("Consulta guarda um Medico e um Paciente. O que é isso?", [
            "Composição",
            "Herança múltipla",
            "Sobrescrita",
          ]),
          list(
            "Cinco níveis de herança para uma tela simples. O que é melhor?",
            ["Simplificar", "Criar o sexto nível", "Copiar tudo"],
          ),
        ],
      },
    ],
  },
  {
    title: "Unidade 5 · Encapsulamento",
    description: "Aulas 13 a 15",
    goal: "Proteger os dados do objeto e controlar as mudanças.",
    lessons: [
      {
        title: "O que é encapsulamento",
        summary: [
          "Encapsular é proteger os dados e deixar mudar só por métodos.",
          "Conta bancária: ninguém mexe no saldo direto, só com sacar e depositar.",
          "Evita valores errados e esconde detalhes.",
        ],
        questions: [
          list("O que é encapsular?", [
            "Proteger os dados do objeto",
            "Pôr o código em um arquivo zip",
            "Criar várias classes iguais",
          ]),
          list("Por que não mudar o saldo direto?", [
            "Pode ficar com valor errado",
            "O saldo é um texto",
            "O Python proíbe números",
          ]),
          list("Como o saldo deve mudar?", [
            "Pelos métodos sacar e depositar",
            "Escrevendo conta.saldo = 999",
            "Apagando e criando a conta",
          ]),
          list("Uma cápsula de remédio lembra o quê?", [
            "O dado protegido por fora",
            "O erro do programa",
            "A repetição do código",
          ]),
          list("O que o método sacar pode conferir?", [
            "Se há saldo suficiente",
            "Se a tela está colorida",
            "Se a classe tem nome",
          ]),
          cards(
            "O que aparece na tela?\nclass Conta:\n    def __init__(self):\n        self.saldo = 50\n    def sacar(self, v):\n        if v <= self.saldo:\n            self.saldo -= v\n\nc = Conta()\nc.sacar(80)\nprint(c.saldo)",
            ["50", "-30", "80"],
          ),
          cards(
            "O que aparece na tela?\nclass Conta:\n    def __init__(self):\n        self.saldo = 50\n    def sacar(self, v):\n        if v <= self.saldo:\n            self.saldo -= v\n\nc = Conta()\nc.sacar(20)\nprint(c.saldo)",
            ["30", "50", "20"],
          ),
          list(
            "Quem usa a classe precisa saber como ela funciona por dentro?",
            [
              "Não, basta conhecer os métodos",
              "Sim, precisa ler linha por linha",
              "Sim, senão o Python dá erro",
            ],
          ),
          list("A regra do saque mudou. Onde mexer?", [
            "Só no método sacar",
            "Em todo lugar que usa conta",
            "No banco de dados",
          ]),
          list("Encapsular ajuda em quê?", [
            "Manter os dados corretos",
            "Deixar tudo público",
            "Evitar criar métodos",
          ]),
        ],
      },
      {
        title: "Público, protegido e privado",
        summary: [
          'Público: nome. Protegido: _nome, um aviso "não mexa". Privado: __nome, escondido.',
          "No privado, acessar de fora dá AttributeError.",
          "Em Python isso é um combinado, não uma tranca total.",
        ],
        questions: [
          cards("Qual destes é público?", [
            "self.nome",
            "self._nome",
            "self.__nome",
          ]),
          cards("Qual destes é protegido?", [
            "self._nome",
            "self.nome",
            "self.nome_",
          ]),
          cards("Qual destes é privado?", [
            "self.__senha",
            "self.senha",
            "self._senha",
          ]),
          list("O que um sublinhado no começo avisa?", [
            "Uso interno, evite mexer",
            "Pode apagar à vontade",
            "É um número secreto",
          ]),
          cards(
            "Qual erro aparece?\nclass Conta:\n    def __init__(self):\n        self.__saldo = 10\n\nc = Conta()\nprint(c.__saldo)",
            ["AttributeError", "SyntaxError", "ValueError"],
          ),
          cards(
            "O que aparece na tela?\nclass Conta:\n    def __init__(self):\n        self.__saldo = 10\n    def ver(self):\n        return self.__saldo\n\nprint(Conta().ver())",
            ["10", "None", "__saldo"],
          ),
          list("Quem consegue usar o atributo privado direto?", [
            "Os métodos da própria classe",
            "Qualquer parte do programa",
            "Só as classes filhas",
          ]),
          cards(
            "O que aparece na tela?\nclass A:\n    def __init__(self):\n        self._x = 5\n\nprint(A()._x)",
            ["5", "None", "_x"],
          ),
          list(
            "Por que este código funciona, mesmo com o sublinhado?\nprint(A()._x)",
            [
              "Um sublinhado só avisa, não bloqueia",
              "O Python ignora as letras com sinal",
              "O x guarda um número inteiro",
            ],
          ),
          cards("A senha do usuário deve ser qual tipo?", [
            "Privada",
            "Pública",
            "Global",
          ]),
        ],
      },
      {
        title: "Get e set",
        summary: [
          "Getter: método que lê. Setter: método que muda, com conferência.",
          "Exemplo: get_nota() e set_nota(n).",
          "O setter pode recusar valores errados.",
        ],
        questions: [
          cards("O que faz um getter?", [
            "Lê o valor",
            "Muda o valor",
            "Apaga o objeto",
          ]),
          list("O que faz um setter?", [
            "Muda o valor, com conferência",
            "Só mostra o valor na tela",
            "Cria outra classe igual",
          ]),
          cards("Qual nome é de um setter?", [
            "set_idade",
            "get_idade",
            "idade",
          ]),
          cards(
            "O que aparece na tela?\nclass Aluno:\n    def __init__(self):\n        self.__nota = 0\n    def set_nota(self, n):\n        if 0 <= n <= 10:\n            self.__nota = n\n    def get_nota(self):\n        return self.__nota\n\na = Aluno()\na.set_nota(8)\na.set_nota(15)\nprint(a.get_nota())",
            ["8", "15", "0"],
          ),
          list("Por que a nota 15 não entrou?\nif 0 <= n <= 10:", [
            "O setter conferiu e recusou",
            "O getter apagou",
            "O Python só conta até 10",
          ]),
          cards(
            "Complete o getter.\nclass A:\n    def __init__(self):\n        self.__x = 3\n    def get_x(self):\n        ______ self.__x\n\nprint(A().get_x())",
            ["return", "print", "set"],
          ),
          list("Só há getter, sem setter. O que isso quer dizer?", [
            "Pode ler, não pode mudar",
            "Pode mudar, não pode ler",
            "Não pode fazer nada",
          ]),
          cards("O setter de idade deve recusar qual valor?", [
            "-5",
            "15",
            "40",
          ]),
          list("Todo atributo precisa de get e set?", [
            "Não, só quando fizer sentido",
            "Sim, é obrigatório",
            "Sim, mesmo os públicos",
          ]),
          list('Onde se põe a regra "preço não pode ser negativo"?', [
            "No setter",
            "No print",
            "No nome da classe",
          ]),
        ],
      },
      {
        title: "@property",
        summary: [
          "@property deixa o método ser lido como atributo: aluno.nota, sem parênteses.",
          "@nota.setter controla a mudança: aluno.nota = 9.",
          "É o jeito mais comum em Python.",
        ],
        questions: [
          list("Para que serve o @property?", [
            "Usar o método como se fosse atributo",
            "Deixar o atributo mais rápido",
            "Importar uma biblioteca",
          ]),
          cards("Com @property, como se lê a nota?", [
            "aluno.nota",
            "aluno.nota()",
            "aluno.get.nota",
          ]),
          cards(
            "O que aparece na tela?\nclass Ret:\n    def __init__(self, b, h):\n        self.b = b\n        self.h = h\n    @property\n    def area(self):\n        return self.b * self.h\n\nprint(Ret(3, 4).area)",
            ["12", "7", "34"],
          ),
          cards(
            "O que aparece na tela?\nclass P:\n    def __init__(self):\n        self._preco = 10\n    @property\n    def preco(self):\n        return self._preco\n    @preco.setter\n    def preco(self, v):\n        if v > 0:\n            self._preco = v\n\np = P()\np.preco = -5\nprint(p.preco)",
            ["10", "-5", "0"],
          ),
          cards(
            "Complete o código.\nclass A:\n    ______\n    def x(self):\n        return 7\n\nprint(A().x + 1)",
            ["@property", "@setter", "@self"],
          ),
          cards(
            "Qual erro aparece?\nclass A:\n    @property\n    def x(self):\n        return 7\n\na = A()\na.x = 9",
            ["AttributeError", "NameError", "IndexError"],
          ),
          list(
            "Por que a.x = 9 não funcionou?\n@property\ndef x(self):\n    return 7",
            ["Falta o setter de x", "O número 9 é grande", "Falta um print"],
          ),
          cards("Como se chama o @ antes do método?", [
            "Decorador",
            "Operador",
            "Comentário",
          ]),
          list(
            "Dados errados entravam por aluno.nota = 99. Como resolver sem mudar quem usa?",
            [
              "Criar @property com setter",
              "Trocar o nome do aluno",
              "Tirar a nota do sistema",
            ],
          ),
          list("Qual é a ordem dos decoradores?", [
            "@property, depois @nota.setter",
            "@nota.setter, depois @property",
            "Só @nota.setter",
          ]),
        ],
      },
    ],
  },
  {
    title: "Unidade 6 · Polimorfismo",
    description: "Aulas 14 a 16",
    goal: "Usar o mesmo comando com objetos diferentes.",
    lessons: [
      {
        title: "O que é polimorfismo",
        summary: [
          "Polimorfismo: a mesma chamada, comportamentos diferentes.",
          "animal.som(): o gato mia, o cachorro late.",
          "Poli: muitas. Morfo: formas.",
        ],
        questions: [
          list("O que é polimorfismo?", [
            "Mesma chamada, resultados diferentes",
            "Classe com muitos atributos",
            "Objeto que muda de nome",
          ]),
          cards("O que a palavra quer dizer?", [
            "Muitas formas",
            "Uma só forma",
            "Sem forma",
          ]),
          cards(
            'O que aparece na tela?\nclass Gato:\n    def som(self):\n        return "Miau"\nclass Cao:\n    def som(self):\n        return "Au"\n\nfor a in [Gato(), Cao()]:\n    print(a.som())',
            ["Miau, Au", "Au, Miau", "Miau, Miau"],
          ),
          list("O que é igual entre Gato e Cao?\na.som()", [
            "O nome do método",
            "O texto devolvido",
            "O nome da classe",
          ]),
          cards('Botão "play" em música, vídeo e jogo lembra o quê?', [
            "Polimorfismo",
            "Encapsulamento",
            "Exceção",
          ]),
          list("Qual código evita saber o tipo do objeto?", [
            "forma.area()",
            'if tipo == "quadrado"',
            'if tipo == "circulo"',
          ]),
          list("Entrou um animal novo, com som(). O for precisa mudar?", [
            "Não, ele já funciona",
            "Sim, a cada animal",
            "Sim, precisa ser apagado",
          ]),
          cards(
            'O que aparece na tela?\nprint(len("casa"))\nprint(len([1, 2]))',
            ["4, 2", "2, 4", "4, 4"],
          ),
          list("Por que len() é polimórfico?", [
            "Funciona com texto, lista e outros",
            "Conta apenas letras de um texto",
            "Muda de nome conforme o uso",
          ]),
          cards('O que aparece na tela?\nprint(2 + 3)\nprint("2" + "3")', [
            "5, 23",
            "5, 5",
            "23, 23",
          ]),
        ],
      },
      {
        title: "Polimorfismo com herança",
        summary: [
          "A mãe define o método. Cada filha o refaz do seu jeito.",
          "Uma lista pode ter objetos de várias filhas.",
          "Quem usa só conhece a mãe.",
        ],
        questions: [
          cards(
            "O que aparece na tela?\nclass Func:\n    def salario(self):\n        return 1000\nclass Gerente(Func):\n    def salario(self):\n        return 3000\n\nt = 0\nfor f in [Func(), Gerente()]:\n    t += f.salario()\nprint(t)",
            ["4000", "3000", "2000"],
          ),
          list("Quem decide qual versão roda?", [
            "O tipo do objeto",
            "O nome da variável",
            "A ordem no arquivo",
          ]),
          cards(
            "O que aparece na tela?\nclass Forma:\n    def area(self):\n        return 0\nclass Quad(Forma):\n    def __init__(self, l):\n        self.l = l\n    def area(self):\n        return self.l * self.l\n\nf = Quad(5)\nprint(f.area())",
            ["25", "0", "10"],
          ),
          cards(
            "O que aparece na tela?\nclass A:\n    def x(self):\n        return 1\nclass B(A):\n    def x(self):\n        return 2\nclass C(A):\n    pass\n\nfor o in [A(), B(), C()]:\n    print(o.x())",
            ["1, 2, 1", "1, 2, 3", "1, 2, 2"],
          ),
          list("Por que C devolveu 1?\nclass C(A):\n    pass", [
            "Usou o método da mãe",
            "Usou o método de B",
            "Somou os dois",
          ]),
          list(
            "Uma função recebe qualquer Pagamento e chama pagar(). O que isso permite?",
            [
              "Usar Pix, cartão ou outro",
              "Usar somente cartão",
              "Pagar duas vezes",
            ],
          ),
          cards(
            "Pilares da POO: abstração, herança, encapsulamento e qual outro?",
            ["Polimorfismo", "Repetição", "Compilação"],
          ),
          cards(
            'Complete o código.\nclass Ave:\n    def mover(self):\n        return "voa"\nclass Pinguim(Ave):\n    def ______(self):\n        return "nada"\n\nprint(Pinguim().mover())',
            ["mover", "voar", "Ave"],
          ),
          list("O que o polimorfismo costuma eliminar?", [
            "Muitos if de tipo",
            "Os atributos",
            "Os nomes das classes",
          ]),
          list("O método da filha tem nome diferente. O que ocorre?", [
            "A chamada usa o da mãe",
            "A filha é apagada",
            "O Python corrige o nome",
          ]),
        ],
      },
      {
        title: "Duck typing",
        summary: [
          '"Se anda como pato e grasna como pato, é um pato."',
          "Em Python, importa se o objeto tem o método, não de que classe veio.",
          "Não precisa de herança para haver polimorfismo.",
        ],
        questions: [
          list("O que é duck typing?", [
            "Importa ter o método, não a classe",
            "Classe que imita os sons do pato",
            "Digitar bem rápido no teclado",
          ]),
          cards(
            'O que aparece na tela?\nclass Radio:\n    def ligar(self):\n        return "Som"\nclass Lampada:\n    def ligar(self):\n        return "Luz"\n\ndef usar(x):\n    print(x.ligar())\n\nusar(Lampada())',
            ["Luz", "Som", "ligar"],
          ),
          list(
            "Radio e Lampada têm ligar(), mas são classes separadas. Precisam ter a mesma mãe?",
            [
              "Não, basta terem o mesmo método",
              "Sim, uma classe chamada Casa",
              "Sim, senão o Python dá erro",
            ],
          ),
          cards(
            "Qual erro aparece?\nclass Pedra:\n    pass\n\ndef usar(x):\n    print(x.ligar())\n\nusar(Pedra())",
            ["AttributeError", "TypeError", "KeyError"],
          ),
          list("Por que deu erro com a Pedra?\nusar(Pedra())", [
            "Ela não tem o método ligar",
            "Ela é pesada demais para o x",
            "Falta um return na função",
          ]),
          list(
            "O que usar(x) precisa que x tenha?\ndef usar(x):\n    print(x.ligar())",
            ["O método ligar", "Uma mãe chamada x", "O atributo nome"],
          ),
          list("O que garante, por contrato, que o método exista?", [
            "Uma classe abstrata",
            "Um comentário no código",
            "Um print no final",
          ]),
          cards(
            "O que aparece na tela?\nclass Nota:\n    def __init__(self, v):\n        self.v = v\n    def __add__(self, o):\n        return self.v + o.v\n\nprint(Nota(4) + Nota(5))",
            ["9", "45", "Nota"],
          ),
          list("O que faz o método __add__?", [
            "Define o que o sinal + faz",
            "Adiciona um arquivo ao projeto",
            "Conta quantos objetos há",
          ]),
          cards(
            "Para que o print mostre um texto bom do objeto, qual método criar?",
            ["__str__", "__add__", "__init__"],
          ),
        ],
      },
      {
        title: "Revisão dos quatro pilares",
        summary: [
          "Abstração: só o que importa. Herança: reaproveitar.",
          "Encapsulamento: proteger. Polimorfismo: várias formas.",
          "Eles trabalham juntos no mesmo sistema.",
        ],
        questions: [
          cards("Atributo __senha é exemplo de qual pilar?", [
            "Encapsulamento",
            "Herança",
            "Polimorfismo",
          ]),
          cards("class Medico(Pessoa) é exemplo de qual pilar?", [
            "Herança",
            "Encapsulamento",
            "Polimorfismo",
          ]),
          cards("Escolher só CRM e nome para o médico é qual pilar?", [
            "Abstração",
            "Herança",
            "Polimorfismo",
          ]),
          cards("imprimir() funciona para PDF e foto. Qual pilar?", [
            "Polimorfismo",
            "Encapsulamento",
            "Abstração",
          ]),
          cards("Classe com @abstractmethod é qual pilar?", [
            "Abstração",
            "Encapsulamento",
            "Repetição",
          ]),
          cards("Usar @property com regra no setter é qual pilar?", [
            "Encapsulamento",
            "Herança",
            "Polimorfismo",
          ]),
          list(
            'Quais pilares há aqui?\nclass Gato(Animal):\n    def som(self):\n        return "Miau"',
            ["Herança e polimorfismo", "Só encapsulamento", "Só abstração"],
          ),
          cards(
            'O que aparece na tela?\nclass Pessoa:\n    def __init__(self, n):\n        self._n = n\n    def oi(self):\n        return "Oi, " + self._n\nclass Medico(Pessoa):\n    def oi(self):\n        return "Dr. " + self._n\n\nfor p in [Pessoa("Leo"), Medico("Rui")]:\n    print(p.oi())',
            ["Oi, Leo, Dr. Rui", "Oi, Leo, Oi, Rui", "Dr. Leo, Dr. Rui"],
          ),
          cards("Quantos são os pilares da POO?", ["4", "2", "7"]),
          list("Usar os quatro pilares em todo programa é obrigatório?", [
            "Não, use o que o problema pede",
            "Sim, senão não é Python",
            "Sim, um em cada arquivo",
          ]),
        ],
      },
    ],
  },
  {
    title: "Unidade 7 · A linguagem Python",
    description: "Aulas 17 e 18",
    goal: "Preparar o ambiente e usar variáveis, operadores e textos.",
    lessons: [
      {
        title: "Conhecer o Python",
        summary: [
          "Criado por Guido van Rossum, lançado em 1991. Nome vem do grupo Monty Python.",
          "É interpretado, simples de ler e usa o recuo para organizar.",
          "Usado em web, dados, IA, automação e ensino.",
        ],
        questions: [
          cards("Quem criou o Python?", [
            "Guido van Rossum",
            "Bill Gates",
            "Edgar Codd",
          ]),
          list("De onde vem o nome?", [
            "Do grupo de humor Monty Python",
            "De uma cobra do zoológico",
            "De uma cidade da Holanda",
          ]),
          list("O que é ser interpretado?", [
            "O código é lido e executado na hora",
            "O código é traduzido para inglês",
            "O código só roda na internet",
          ]),
          cards("O que organiza os blocos em Python?", [
            "O recuo",
            "As chaves",
            "As cores",
          ]),
          list("Python serve para quê?", [
            "Web, dados, IA e automação",
            "Só para jogos de celular",
            "Só para planilhas",
          ]),
          cards("Qual é a extensão do arquivo Python?", [".py", ".pt", ".exe"]),
          cards("Qual versão usar hoje?", ["Python 3", "Python 1", "Python 2"]),
          cards('Qual erro aparece?\nif True:\nprint("oi")', [
            "IndentationError",
            "NameError",
            "ValueError",
          ]),
          cards("Como se faz um comentário em Python?", [
            "Com # no começo",
            "Com // no começo",
            "Com <!-- -->",
          ]),
          list("Python diferencia maiúsculas?", [
            "Sim, Nome e nome são diferentes",
            "Não, para ele tanto faz a letra",
            "Só dentro dos textos com aspas",
          ]),
        ],
      },
      {
        title: "Ambiente de desenvolvimento",
        summary: [
          'Baixe do site python.org. No Windows, marque "Add python.exe to PATH".',
          "Editores: VS Code, PyCharm, IDLE. Na internet: Google Colab.",
          "No terminal: python arquivo.py. No Windows também: py arquivo.py.",
        ],
        questions: [
          list("De onde baixar o Python?", [
            "python.org",
            "Um link de vídeo",
            "Um pendrive achado",
          ]),
          list('Para que marcar "Add python.exe to PATH"?', [
            "Usar o python em qualquer pasta",
            "Deixar o Python mais bonito",
            "Instalar jogos junto",
          ]),
          cards("Qual destes é um editor de código?", [
            "VS Code",
            "MariaDB",
            "Figma",
          ]),
          cards("Qual editor já vem com o Python no Windows?", [
            "IDLE",
            "Photoshop",
            "Word",
          ]),
          cards("Qual roda no navegador, sem instalar?", [
            "Google Colab",
            "PyCharm",
            "IDLE",
          ]),
          cards("Como executar o arquivo jogo.py no terminal?", [
            "python jogo.py",
            "abrir jogo.py",
            "run python",
          ]),
          cards("Como ver a versão instalada?", [
            "python --version",
            "python jogo",
            "versao python",
          ]),
          list('"python não é reconhecido como comando." O que pode ser?', [
            "O Python não está no PATH",
            "O teclado está errado",
            "O arquivo é grande",
          ]),
          list("Para que serve o pip?", [
            "Instalar bibliotecas",
            "Formatar o disco",
            "Desenhar telas",
          ]),
          list("O que é o >>> no terminal?", [
            "O Python esperando um comando",
            "Um erro grave no comando",
            "O fim da execução",
          ]),
        ],
      },
      {
        title: "Variáveis e tipos",
        summary: [
          "int: inteiro. float: com ponto. str: texto. bool: True ou False.",
          "Não se declara o tipo: idade = 16.",
          'type(x) mostra o tipo. int("5") converte.',
        ],
        questions: [
          cards("Qual é o tipo de 10?", ["int", "str", "float"]),
          cards("Qual é o tipo de 7.5?", ["float", "int", "bool"]),
          cards('Qual é o tipo de "7"?', ["str", "int", "float"]),
          cards("Qual é o tipo de True?", ["bool", "str", "int"]),
          cards('O que aparece na tela?\nx = "5"\ny = int(x)\nprint(y + 1)', [
            "6",
            "51",
            "5",
          ]),
          cards('Qual erro aparece?\nidade = "16"\nprint(idade + 1)', [
            "TypeError",
            "NameError",
            "SyntaxError",
          ]),
          cards("Qual erro aparece?\nprint(nota)", [
            "NameError",
            "TypeError",
            "ValueError",
          ]),
          cards("Qual nome de variável é válido?", [
            "nota_final",
            "2nota",
            "nota-final",
          ]),
          cards("O que aparece na tela?\na = 3\nb = a\na = 10\nprint(b)", [
            "3",
            "10",
            "13",
          ]),
          cards(
            "O que aparece na tela?\nx, y = 1, 2\nx, y = y, x\nprint(x, y)",
            ["2 1", "1 2", "1 1"],
          ),
        ],
      },
      {
        title: "Entrada, saída e f-string",
        summary: [
          "print() mostra. input() lê e sempre devolve texto.",
          'f-string: f"Oi, {nome}". Com 2 casas: f"{x:.2f}".',
          'Para número: int(input("Idade: ")).',
        ],
        questions: [
          cards("Que tipo o input() devolve?", ["str", "int", "float"]),
          list("Como ler um número inteiro?", [
            'int(input("Idade: "))',
            'input(int("Idade: "))',
            'input.int("Idade: ")',
          ]),
          cards('O que aparece na tela?\nnome = "Ana"\nprint(f"Oi, {nome}!")', [
            "Oi, Ana!",
            "Oi, {nome}!",
            "Oi, nome!",
          ]),
          cards('O que aparece na tela?\nnome = "Ana"\nprint("Oi, {nome}!")', [
            "Oi, {nome}!",
            "Oi, Ana!",
            "Ana",
          ]),
          list(
            'Por que o nome não apareceu neste código?\nprint("Oi, {nome}!")',
            [
              "Falta o f antes das aspas",
              "Falta o input",
              "Falta um ponto final",
            ],
          ),
          cards('O que aparece na tela?\np = 3.14159\nprint(f"{p:.2f}")', [
            "3.14",
            "3.14159",
            "3",
          ]),
          cards("O que aparece na tela?\nprint(1, 2, 3)", [
            "1 2 3",
            "123",
            "6",
          ]),
          cards('O que aparece na tela?\nprint("a", "b", sep="-")', [
            "a-b",
            "a b",
            "ab",
          ]),
          cards(
            "Com dois inputs digitando 2 e 3, o que aparece?\na = input()\nb = input()\nprint(a + b)",
            ["23", "5", "2 3"],
          ),
          cards(
            'Complete para mostrar o valor.\ntotal = 50\nprint(______"Total: {total}")',
            ["f", "s", "p"],
          ),
        ],
      },
      {
        title: "Operadores e textos",
        summary: [
          "+ - * / fazem contas. // divisão inteira. % resto. ** potência.",
          "Texto: upper(), lower(), strip(), replace(), split().",
          'Posições começam em 0: "casa"[0] é "c".',
        ],
        questions: [
          cards("O que aparece na tela?\nprint(7 // 2)", ["3", "3.5", "4"]),
          cards("O que aparece na tela?\nprint(7 % 2)", ["1", "3", "0"]),
          cards("O que aparece na tela?\nprint(2 ** 3)", ["8", "6", "9"]),
          cards("O que aparece na tela?\nprint(10 / 2)", ["5.0", "5", "2"]),
          cards("O que aparece na tela?\nprint(2 + 3 * 4)", ["14", "20", "24"]),
          cards('O que aparece na tela?\nprint("casa".upper())', [
            "CASA",
            "Casa",
            "casa",
          ]),
          cards('O que aparece na tela?\nprint("python"[0])', ["p", "y", "n"]),
          cards('O que aparece na tela?\nprint("python"[0:3])', [
            "pyt",
            "pyth",
            "py",
          ]),
          cards('O que aparece na tela?\nprint("bola".replace("b", "c"))', [
            "cola",
            "bcola",
            "bola",
          ]),
          cards('O que aparece na tela?\nprint("oi " * 3)', [
            "oi oi oi",
            "oi 3",
            "oi",
          ]),
        ],
      },
    ],
  },
  {
    title: "Unidade 8 · Módulos e biblioteca padrão",
    description: "Aulas 19 e 20",
    goal: "Reaproveitar código com módulos e usar o que já vem no Python.",
    lessons: [
      {
        title: "Scripts e módulos",
        summary: [
          "Script: arquivo .py que se executa. Módulo: arquivo .py que se importa.",
          "import calculo usa o arquivo calculo.py da mesma pasta.",
          "Separe por assunto: pessoa.py, conta.py.",
        ],
        questions: [
          list("O que é um módulo?", [
            "Arquivo .py que se importa",
            "Parte de cima do computador",
            "Pasta com imagens",
          ]),
          list("O que é um script?", [
            "Arquivo .py que se executa",
            "Texto usado em um filme",
            "Lista com todos os erros",
          ]),
          list("Como usar o arquivo calculo.py?", [
            "import calculo",
            "import calculo.py",
            "open calculo",
          ]),
          list("Por que dividir em módulos?", [
            "Organizar e reaproveitar",
            "Gastar mais espaço",
            "Esconder do professor",
          ]),
          cards("calculo.py tem a função dobro. Como chamar?\nimport calculo", [
            "calculo.dobro(4)",
            "dobro.calculo(4)",
            "import dobro(4)",
          ]),
          list("Onde o módulo deve estar, no caso simples?", [
            "Na mesma pasta",
            "Na Lixeira",
            "Em outro computador",
          ]),
          list("Qual erro aparece?\nimport modulo_que_nao_existe", [
            "ModuleNotFoundError",
            "ValueError",
            "IndexError",
          ]),
          list("Você deu o nome random.py ao seu arquivo. Qual é o risco?", [
            "Confundir com o módulo random",
            "O arquivo ficar aleatório",
            "O Windows apagar",
          ]),
          list("Onde guardar a classe Pessoa de um projeto?", [
            "Em pessoa.py",
            "Em todos os arquivos",
            "No nome da pasta",
          ]),
          cards("Dois programas usam a mesma função. O que fazer?", [
            "Pôr em um módulo",
            "Copiar nos dois",
            "Apagar um deles",
          ]),
        ],
      },
      {
        title: "Formas de importar",
        summary: [
          "import math: usa-se math.sqrt(). from math import sqrt: usa-se sqrt().",
          "import datetime as dt dá um apelido.",
          "Evite from x import *: mistura nomes.",
        ],
        questions: [
          cards("O que aparece na tela?\nimport math\nprint(math.sqrt(16))", [
            "4.0",
            "8",
            "16",
          ]),
          cards(
            "O que aparece na tela?\nfrom math import sqrt\nprint(sqrt(25))",
            ["5.0", "5", "25"],
          ),
          cards("Qual erro aparece?\nimport math\nprint(sqrt(9))", [
            "NameError",
            "ValueError",
            "TypeError",
          ]),
          list("Como corrigir este código?\nimport math\nprint(sqrt(9))", [
            "Escrever math.sqrt(9)",
            'Trocar 9 por "9"',
            "Tirar o print",
          ]),
          list("O que faz o as?\nimport datetime as dt", [
            "Dá um apelido ao módulo",
            "Apaga o módulo importado",
            "Cria uma classe nova",
          ]),
          cards(
            "Complete a importação.\n______ math import pi\nprint(pi > 3)",
            ["from", "import", "as"],
          ),
          list("Por que evitar from x import *?", [
            "Nomes podem se misturar",
            "É proibido em Python 3",
            "Deixa a tela preta",
          ]),
          list("Onde ficam os import, por costume?", [
            "No começo do arquivo",
            "No fim do arquivo",
            "Dentro do print",
          ]),
          cards(
            "O que aparece na tela?\nfrom math import floor, ceil\nprint(floor(4.7), ceil(4.2))",
            ["4 5", "5 4", "4 4"],
          ),
          list("Importei a classe Conta de banco.py. Qual linha usei?", [
            "from banco import Conta",
            "import Conta from banco",
            "from Conta import banco",
          ]),
        ],
      },
      {
        title: "Biblioteca padrão",
        summary: [
          "Já vem com o Python: math, random, datetime, os, json, statistics.",
          "Bibliotecas de fora se instalam com pip.",
          "Leia a documentação em docs.python.org (há versão em português).",
        ],
        questions: [
          list("O que é a biblioteca padrão?", [
            "Módulos que já vêm com o Python",
            "Livros oficiais sobre Python",
            "Programas pagos à parte",
          ]),
          cards("Qual módulo sorteia números?", ["random", "math", "json"]),
          cards("Qual módulo trabalha com datas?", ["datetime", "os", "math"]),
          cards("Qual módulo tem raiz quadrada e pi?", [
            "math",
            "random",
            "os",
          ]),
          cards("Qual módulo lida com pastas e arquivos?", [
            "os",
            "random",
            "statistics",
          ]),
          cards("Qual módulo calcula média e mediana?", [
            "statistics",
            "json",
            "datetime",
          ]),
          cards(
            "O que aparece na tela?\nimport statistics\nprint(statistics.mean([4, 6, 8]))",
            ["6", "18", "4"],
          ),
          cards("random.randint(1, 6) pode dar qual valor?", ["6", "0", "7"]),
          list('O que faz random.choice(["a", "b"])?', [
            "Escolhe um item ao acaso",
            "Escolhe sempre o primeiro",
            "Conta os itens",
          ]),
          list("A biblioteca não vem com o Python. Como instalar?", [
            "pip install nome",
            "import install nome",
            "python nome",
          ]),
        ],
      },
      {
        title: "O bloco __main__",
        summary: [
          'if __name__ == "__main__": só roda quando o arquivo é executado direto.',
          "Quando é importado, esse bloco é ignorado.",
          "Bom lugar para testes e para iniciar o programa.",
        ],
        questions: [
          list("Quando roda o bloco __main__?", [
            "Quando o arquivo é executado direto",
            "Quando o arquivo é importado",
            "Nunca, é só comentário",
          ]),
          list("Quando importado, quanto vale __name__?", [
            "O nome do módulo",
            '"__main__"',
            "O nome do usuário",
          ]),
          cards(
            'O que aparece na tela?\nif __name__ == "__main__":\n    print("Direto")\nelse:\n    print("Importado")',
            ["Direto", "Importado", "__main__"],
          ),
          list("Importou o módulo e um teste apareceu na tela. O que faltou?", [
            "Pôr o teste no bloco __main__",
            "Apagar a função",
            "Reiniciar o computador",
          ]),
          list("O que pôr no bloco __main__?", [
            "O início do programa",
            "As classes do projeto",
            "Todos os import",
          ]),
          cards("Quantos sublinhados há de cada lado?", ["2", "1", "3"]),
          list("Em qual arquivo ele é mais comum?", [
            "No principal do programa",
            "Em uma foto",
            "Em um arquivo .txt",
          ]),
          cards(
            'O que aparece na tela?\ndef main():\n    print("Começou")\n\nif __name__ == "__main__":\n    main()',
            ["Começou", "main", "Nada"],
          ),
          list("Por que separar funções e execução?", [
            "Para importar sem rodar tudo",
            "Para ocupar mais linhas",
            "Para o Python 2 aceitar",
          ]),
          cards(
            'Complete o bloco.\nif ______ == "__main__":\n    print("ok")',
            ["__name__", "__file__", "main"],
          ),
        ],
      },
    ],
  },
  {
    title: "Unidade 9 · Condição: if e else",
    description: "Aulas 21 a 24",
    goal: "Fazer o programa tomar decisões.",
    lessons: [
      {
        title: "if e comparações",
        summary: [
          "if condição: executa o bloco se for verdade.",
          "== igual, != diferente, >, <, >=, <=.",
          "Um = guarda valor. Dois == comparam.",
        ],
        questions: [
          list("O que o if faz?", [
            "Executa se a condição for verdade",
            "Repete o bloco dez vezes seguidas",
            "Mostra um texto na tela do usuário",
          ]),
          cards("Qual sinal compara se é igual?", ["==", "=", "=>"]),
          cards(
            'O que aparece na tela?\nidade = 18\nif idade >= 18:\n    print("Maior")',
            ["Maior", "Nada", "18"],
          ),
          cards(
            'O que aparece na tela?\nx = 3\nif x > 5:\n    print("A")\nprint("B")',
            ["B", "A", "A, B"],
          ),
          cards(
            'O que aparece na tela?\nx = 9\nif x > 5:\n    print("A")\nprint("B")',
            ["A, B", "A", "B"],
          ),
          cards('Qual erro aparece?\nx = 5\nif x = 5:\n    print("ok")', [
            "SyntaxError",
            "NameError",
            "TypeError",
          ]),
          list('O que falta?\nif nota >= 6\n    print("Passou")', [
            "Dois-pontos no fim do if",
            "Um else logo no final do bloco",
            "Parênteses em volta do número 6",
          ]),
          cards('Qual condição é "diferente de zero"?', [
            "x != 0",
            "x == 0",
            "x =! 0",
          ]),
          cards("O que aparece na tela?\nprint(5 > 3)", ["True", "False", "5"]),
          list("Quais linhas fazem parte do if?", [
            "As que têm recuo",
            "Todas as de baixo",
            "Só a primeira",
          ]),
        ],
      },
      {
        title: "if e else",
        summary: [
          "else: o que fazer quando a condição é falsa.",
          "Só um dos dois blocos roda.",
          "else não tem condição.",
        ],
        questions: [
          list("Quando o else roda?", [
            "Quando o if é falso",
            "Sempre",
            "Quando o if é verdadeiro",
          ]),
          cards(
            'O que aparece na tela?\nnota = 5\nif nota >= 6:\n    print("Passou")\nelse:\n    print("Recuperação")',
            ["Recuperação", "Passou", "5"],
          ),
          cards(
            'O que aparece na tela?\nn = 8\nif n % 2 == 0:\n    print("par")\nelse:\n    print("ímpar")',
            ["par", "ímpar", "0"],
          ),
          cards(
            'O que aparece na tela?\nn = 7\nif n % 2 == 0:\n    print("par")\nelse:\n    print("ímpar")',
            ["ímpar", "par", "1"],
          ),
          cards(
            'Complete o código.\ns = 10\nif s > 50:\n    print("Rico")\n______:\n    print("Economize")',
            ["else", "if", "then"],
          ),
          cards("else pode ter condição?", [
            "Não",
            "Sim, sempre",
            "Só com número",
          ]),
          cards("Quantos blocos rodam em um if/else?", ["1", "2", "0"]),
          cards(
            "O que aparece na tela?\na = 4\nb = 9\nif a > b:\n    print(a)\nelse:\n    print(b)",
            ["9", "4", "13"],
          ),
          cards(
            'O que aparece na tela?\nx = 0\nif x:\n    print("Sim")\nelse:\n    print("Não")',
            ["Não", "Sim", "0"],
          ),
          cards(
            'O que aparece na tela?\ni = 16\nt = "maior" if i >= 18 else "menor"\nprint(t)',
            ["menor", "maior", "16"],
          ),
        ],
      },
      {
        title: "and, or e not",
        summary: [
          "and: as duas verdadeiras. or: pelo menos uma. not: inverte.",
          "Python aceita 0 <= nota <= 10.",
          "Use parênteses para deixar claro.",
        ],
        questions: [
          list("Quando and é verdadeiro?", [
            "Quando as duas são verdadeiras",
            "Quando uma é verdadeira",
            "Quando nenhuma é",
          ]),
          list("Quando or é verdadeiro?", [
            "Quando pelo menos uma é",
            "Só quando as duas são",
            "Quando nenhuma é",
          ]),
          cards("O que aparece na tela?\nprint(True and False)", [
            "False",
            "True",
            "None",
          ]),
          cards("O que aparece na tela?\nprint(True or False)", [
            "True",
            "False",
            "None",
          ]),
          cards("O que aparece na tela?\nprint(not True)", [
            "False",
            "True",
            "not",
          ]),
          cards(
            'O que aparece na tela?\ni = 17\naut = True\nif i >= 18 or aut:\n    print("Entra")\nelse:\n    print("Fora")',
            ["Entra", "Fora", "17"],
          ),
          cards("O que aparece na tela?\nn = 12\nprint(0 <= n <= 10)", [
            "False",
            "True",
            "12",
          ]),
          list("Nota entre 6 e 10. Qual condição?", [
            "n >= 6 and n <= 10",
            "n >= 6 or n <= 10",
            "n > 6 and < 10",
          ]),
          list('Qual é o erro de lógica?\nif cor == "azul" or "verde":', [
            "Falta repetir cor ==",
            "Falta um else",
            "azul sem maiúscula",
          ]),
          cards(
            'O que aparece na tela?\nu = "ana"\ns = "123"\nif u == "ana" and s == "999":\n    print("Entrou")\nelse:\n    print("Negado")',
            ["Negado", "Entrou", "ana"],
          ),
        ],
      },
      {
        title: "if dentro de if e em classes",
        summary: [
          "Um if pode ficar dentro do outro. Cuidado com o recuo.",
          "Muitos níveis confundem: tente and.",
          "Nos métodos, o if protege os dados.",
        ],
        questions: [
          cards(
            'O que aparece na tela?\ni = 20\ncnh = False\nif i >= 18:\n    if cnh:\n        print("Dirige")\n    else:\n        print("Tire a CNH")',
            ["Tire a CNH", "Dirige", "Nada"],
          ),
          cards(
            'O que aparece na tela?\ni = 15\ncnh = False\nif i >= 18:\n    if cnh:\n        print("Dirige")\n    else:\n        print("Tire a CNH")',
            ["Nada", "Tire a CNH", "Dirige"],
          ),
          cards("Como juntar dois if em um?\nif a:\n    if b:", [
            "if a and b:",
            "if a or b:",
            "if a, b:",
          ]),
          cards(
            "A qual if pertence o else?\nif a:\n    if b:\n        print(1)\n    else:\n        print(2)",
            ["Ao if b", "Ao if a", "Aos dois"],
          ),
          cards(
            'O que aparece na tela?\nclass Conta:\n    def __init__(self, s):\n        self.s = s\n    def sacar(self, v):\n        if v > self.s:\n            return "Sem saldo"\n        self.s -= v\n        return self.s\n\nprint(Conta(30).sacar(50))',
            ["Sem saldo", "-20", "30"],
          ),
          cards(
            'E com Conta(30).sacar(10)?\nif v > self.s:\n    return "Sem saldo"\nself.s -= v\nreturn self.s',
            ["20", "Sem saldo", "10"],
          ),
          cards(
            "O que aparece na tela?\nclass Lamp:\n    def __init__(self):\n        self.on = False\n    def apertar(self):\n        self.on = not self.on\n\na = Lamp()\na.apertar()\na.apertar()\na.apertar()\nprint(a.on)",
            ["True", "False", "3"],
          ),
          list("Seis níveis de if. O que fazer?", [
            "Simplificar as condições",
            "Criar o sétimo nível",
            "Tirar o recuo de todos",
          ]),
          list("O que o return faz dentro do if?", [
            "Sai do método na hora",
            "Repete o if",
            "Apaga a variável",
          ]),
          cards(
            'O que aparece na tela?\ndef f(x):\n    if x > 0:\n        return "pos"\n    return "outro"\n\nprint(f(-2))',
            ["outro", "pos", "None"],
          ),
        ],
      },
    ],
  },
  {
    title: "Unidade 10 · Condição: if e elif",
    description: "Aulas 25 a 28",
    goal: "Escolher entre várias opções.",
    lessons: [
      {
        title: "elif: várias opções",
        summary: [
          'elif quer dizer "senão, se". Testa outra condição.',
          "Python para na primeira verdadeira.",
          "Ordem: if, elif, elif..., else.",
        ],
        questions: [
          cards("O que significa elif?", [
            "Senão, se",
            "Fim do if",
            "Se e somente se",
          ]),
          cards(
            'O que aparece na tela?\nn = 7\nif n >= 9:\n    print("A")\nelif n >= 7:\n    print("B")\nelse:\n    print("C")',
            ["B", "A", "C"],
          ),
          cards(
            'O que aparece na tela?\nn = 10\nif n >= 9:\n    print("A")\nelif n >= 7:\n    print("B")\nelse:\n    print("C")',
            ["A", "A, B", "B"],
          ),
          cards(
            'O que aparece na tela?\nn = 4\nif n >= 9:\n    print("A")\nelif n >= 7:\n    print("B")\nelse:\n    print("C")',
            ["C", "B", "Nada"],
          ),
          list(
            "Por que com 10 não apareceu também o B?\nif n >= 9: ...\nelif n >= 7: ...",
            [
              "Ele para na primeira verdadeira",
              "O 10 não é maior que 7",
              "O elif estava desligado",
            ],
          ),
          cards("Quantos elif posso usar?", [
            "Quantos precisar",
            "Só 1",
            "No máximo 3",
          ]),
          cards("O else é obrigatório?", ["Não", "Sim", "Só com elif"]),
          cards("Em uma decisão, qual é a ordem certa?", [
            "if, elif, else",
            "elif, if, else",
            "else, elif, if",
          ]),
          cards(
            'Complete o código.\nt = 30\nif t > 35:\n    print("Quente")\n______ t > 25:\n    print("Agradável")',
            ["elif", "else", "then"],
          ),
          cards('Qual erro aparece?\nelif True:\n    print("oi")', [
            "SyntaxError",
            "NameError",
            "TypeError",
          ]),
        ],
      },
      {
        title: "A ordem importa",
        summary: [
          "Comece pela condição mais exigente ou mais específica.",
          "Vários if separados: todos são testados. if/elif: só um roda.",
          "Teste os valores do limite: 6, 7, 10.",
        ],
        questions: [
          list(
            'O que há de errado?\nif n >= 5: print("ok")\nelif n >= 9: print("ótimo")',
            [
              "O segundo teste nunca roda",
              "Falta um input",
              "O 9 deveria ser texto",
            ],
          ),
          cards(
            'O que aparece na tela?\nn = 10\nif n >= 5:\n    print("ok")\nelif n >= 9:\n    print("ótimo")',
            ["ok", "ótimo", "ok, ótimo"],
          ),
          cards(
            'O que aparece na tela?\nn = 10\nif n >= 5:\n    print("ok")\nif n >= 9:\n    print("ótimo")',
            ["ok, ótimo", "ok", "ótimo"],
          ),
          cards("Qual condição testar primeiro nas notas?", [
            "nota >= 9",
            "nota >= 5",
            "nota >= 0",
          ]),
          cards("Só uma opção deve rodar. O que usar?", [
            "if com elif",
            "Vários if soltos",
            "Vários print",
          ]),
          cards("Quais valores testar em nota >= 6?", [
            "5.9, 6 e 6.1",
            "Só 10",
            "Só 0",
          ]),
          cards(
            'O que aparece na tela?\nx = 15\nif x % 3 == 0 and x % 5 == 0:\n    print("ambos")\nelif x % 3 == 0:\n    print("três")\nelif x % 5 == 0:\n    print("cinco")',
            ["ambos", "três", "cinco"],
          ),
          cards(
            "E se x fosse 9 neste código?\nif x % 3 == 0 and x % 5 == 0: ambos\nelif x % 3 == 0: três\nelif x % 5 == 0: cinco",
            ["três", "ambos", "cinco"],
          ),
          cards(
            'O que aparece na tela?\nh = 14\nif h < 12:\n    print("Bom dia")\nelif h < 18:\n    print("Boa tarde")\nelse:\n    print("Boa noite")',
            ["Boa tarde", "Bom dia", "Boa noite"],
          ),
          cards(
            "Neste código, com h = 12, o que aparece?\nif h < 12: Bom dia\nelif h < 18: Boa tarde\nelse: Boa noite",
            ["Boa tarde", "Bom dia", "Boa noite"],
          ),
        ],
      },
      {
        title: "Menus e escolhas",
        summary: [
          "Menu: mostrar opções, ler e comparar com if/elif.",
          'input() devolve texto: compare com "1", não com 1.',
          "else trata a opção inválida.",
        ],
        questions: [
          list('Por que comparar com "1" e não 1?\nop = input("Opção: ")', [
            "O input devolve texto",
            "O número 1 é proibido no if",
            "O menu tem opções demais",
          ]),
          cards(
            'O que aparece na tela?\nop = "2"\nif op == "1":\n    print("Cadastrar")\nelif op == "2":\n    print("Listar")\nelse:\n    print("Inválida")',
            ["Listar", "Cadastrar", "Inválida"],
          ),
          cards(
            'O que aparece na tela?\nop = "2"\nif op == 1:\n    print("Cadastrar")\nelif op == 2:\n    print("Listar")\nelse:\n    print("Inválida")',
            ["Inválida", "Listar", "Cadastrar"],
          ),
          list("O que o else faz no menu?", [
            "Avisa que a opção não existe",
            "Encerra o Windows",
            "Repete a última opção",
          ]),
          cards(
            'O que aparece na tela?\nr = "SIM"\nif r.lower() == "sim":\n    print("ok")',
            ["ok", "SIM", "Nada"],
          ),
          list("Por que usar lower() na resposta?", [
            "Aceitar Sim, SIM e sim",
            "Diminuir a letra na tela",
            "Apagar os espaços",
          ]),
          cards("Qual método tira espaços das pontas?", [
            "strip()",
            "lower()",
            "split()",
          ]),
          cards(
            'O que aparece na tela?\na, op, b = 6, "*", 7\nif op == "+":\n    print(a + b)\nelif op == "*":\n    print(a * b)',
            ["42", "13", "67"],
          ),
          list("O que faz o match/case?", [
            "Compara um valor com vários casos",
            "Repete o bloco várias vezes",
            "Cria uma classe com casos",
          ]),
          cards(
            'O que aparece na tela?\ndia = 7\nmatch dia:\n    case 1:\n        print("domingo")\n    case 7:\n        print("sábado")\n    case _:\n        print("semana")',
            ["sábado", "domingo", "semana"],
          ),
        ],
      },
      {
        title: "Praticar decisões",
        summary: [
          "Acompanhe os valores em um papel.",
          "Refaça com outro valor e veja o que muda.",
          "Confira o limite: é > ou >=?",
        ],
        questions: [
          cards(
            "O que aparece na tela?\np = 120\nif p > 100:\n    p = p - 20\nprint(p)",
            ["100", "120", "20"],
          ),
          cards(
            'O que aparece na tela?\nimc = 22\nif imc < 18.5:\n    r = "abaixo"\nelif imc < 25:\n    r = "normal"\nelse:\n    r = "acima"\nprint(r)',
            ["normal", "abaixo", "acima"],
          ),
          cards(
            "O que aparece na tela?\na, b, c = 5, 9, 2\nm = a\nif b > m:\n    m = b\nif c > m:\n    m = c\nprint(m)",
            ["9", "5", "2"],
          ),
          cards(
            'O que aparece na tela?\nano = 2028\nif ano % 4 == 0:\n    print("bissexto")\nelse:\n    print("comum")',
            ["bissexto", "comum", "0"],
          ),
          cards("Frete grátis a partir de 100. Qual condição?", [
            "total >= 100",
            "total > 100",
            "total == 100",
          ]),
          cards(
            "O que aparece na tela?\nx = 5\nif x > 3:\n    x = x * 2\nelif x > 1:\n    x = 0\nprint(x)",
            ["10", "0", "5"],
          ),
          cards(
            'O que aparece na tela?\nclass Aluno:\n    def __init__(self, m):\n        self.m = m\n    def situacao(self):\n        if self.m >= 6:\n            return "Aprovado"\n        elif self.m >= 4:\n            return "Recuperação"\n        return "Reprovado"\n\nprint(Aluno(5).situacao())',
            ["Recuperação", "Aprovado", "Reprovado"],
          ),
          cards(
            "E com Aluno(6)?\nif self.m >= 6: Aprovado\nelif self.m >= 4: Recuperação\nsenão: Reprovado",
            ["Aprovado", "Recuperação", "Reprovado"],
          ),
          cards(
            'O que aparece na tela?\ns = "abc"\nif len(s) < 6:\n    print("curta")\nelif s.isdigit():\n    print("fraca")\nelse:\n    print("boa")',
            ["curta", "fraca", "boa"],
          ),
          list(
            "Ingresso: até 12 anos paga meia, a partir de 60 também. Qual condição?",
            ["i <= 12 or i >= 60", "i <= 12 and i >= 60", "i > 12 or i < 60"],
          ),
        ],
      },
    ],
  },
  {
    title: "Unidade 11 · Repetição: for",
    description: "Aulas 29 a 32",
    goal: "Repetir tarefas com for e range.",
    lessons: [
      {
        title: "for e range",
        summary: [
          "for i in range(3): repete 3 vezes, com i = 0, 1, 2.",
          "range(1, 4): 1, 2, 3. O fim não entra.",
          "range(0, 10, 2): de 2 em 2.",
        ],
        questions: [
          cards("Quantas vezes repete?\nfor i in range(5):", ["5", "4", "6"]),
          cards("Qual é o primeiro valor de range(5)?", ["0", "1", "5"]),
          cards("O que aparece na tela?\nfor i in range(3):\n    print(i)", [
            "0, 1, 2",
            "1, 2, 3",
            "0, 1, 2, 3",
          ]),
          cards("O que aparece na tela?\nfor i in range(1, 4):\n    print(i)", [
            "1, 2, 3",
            "1, 2, 3, 4",
            "0, 1, 2, 3",
          ]),
          cards(
            "O que aparece na tela?\nfor i in range(0, 10, 3):\n    print(i)",
            ["0, 3, 6, 9", "0, 3, 6", "3, 6, 9"],
          ),
          cards(
            "O que aparece na tela?\nfor i in range(3, 0, -1):\n    print(i)",
            ["3, 2, 1", "3, 2, 1, 0", "0, 1, 2"],
          ),
          cards("Contar de 1 a 10. Qual range?", [
            "range(1, 11)",
            "range(1, 10)",
            "range(10)",
          ]),
          cards(
            'O que aparece na tela?\nfor i in range(2):\n    print("oi")\nprint("fim")',
            ["oi, oi, fim", "oi, fim, oi, fim", "oi, fim"],
          ),
          cards(
            'Complete para repetir 4 vezes.\nfor i in ______(4):\n    print("x")',
            ["range", "repeat", "for"],
          ),
          list("Quando usar o for?", [
            "Quando sei quantas vezes repetir",
            "Quando só há números pares",
            "Só dentro de uma classe",
          ]),
        ],
      },
      {
        title: "Percorrer listas e textos",
        summary: [
          "for nome in nomes: pega um item por vez.",
          'Texto também: for letra in "oi".',
          "enumerate dá a posição e o item.",
        ],
        questions: [
          cards(
            'O que aparece na tela?\nfor n in ["Ana", "Leo"]:\n    print(n)',
            ["Ana, Leo", "0, 1", "n, n"],
          ),
          cards(
            'O que aparece na tela?\nfor letra in "sol":\n    print(letra)',
            ["s, o, l", "sol", "0, 1, 2"],
          ),
          cards("Quantas vezes repete?\nfor x in [10, 20, 30, 40]:", [
            "4",
            "40",
            "10",
          ]),
          cards(
            'O que aparece na tela?\nfor i, n in enumerate(["a", "b"]):\n    print(i, n)',
            ["0 a, 1 b", "1 a, 2 b", "a 0, b 1"],
          ),
          cards(
            "O que aparece na tela?\nfor n in [4, 7, 10]:\n    if n > 5:\n        print(n)",
            ["7, 10", "4", "4, 7, 10"],
          ),
          list("O que é n em cada volta?\nfor n in notas:", [
            "Um item da lista",
            "A lista toda",
            "O tamanho da lista",
          ]),
          cards(
            'O que aparece na tela?\nfor n in []:\n    print("x")\nprint("fim")',
            ["fim", "x, fim", "x"],
          ),
          cards(
            'O que aparece na tela?\nclass Pet:\n    def __init__(self, n):\n        self.n = n\n\nfor p in [Pet("Rex"), Pet("Mel")]:\n    print(p.n)',
            ["Rex, Mel", "Pet, Pet", "p, p"],
          ),
          list("O que o enumerate dá?", [
            "A posição e o item",
            "Só o item",
            "A soma dos itens",
          ]),
          list("Qual código mostra cada nome?", [
            "for n in nomes: print(n)",
            "for nomes in n: print(n)",
            "print(for n in nomes)",
          ]),
        ],
      },
      {
        title: "Acumular e contar",
        summary: [
          "Acumulador: total = 0 antes, total += valor dentro.",
          "Contador: cont += 1 quando a condição vale.",
          "Zerar dentro do for é um erro comum.",
        ],
        questions: [
          cards(
            "O que aparece na tela?\nt = 0\nfor n in [2, 3, 5]:\n    t += n\nprint(t)",
            ["10", "5", "0"],
          ),
          cards(
            "O que aparece na tela?\nc = 0\nfor n in [8, 5, 9, 4]:\n    if n >= 6:\n        c += 1\nprint(c)",
            ["2", "17", "4"],
          ),
          cards(
            "O que aparece na tela?\nfor n in [2, 3, 5]:\n    t = 0\n    t += n\nprint(t)",
            ["5", "10", "0"],
          ),
          list(
            "Qual é o erro deste código?\nfor n in [2, 3, 5]:\n    t = 0\n    t += n",
            [
              "O total é zerado a cada volta",
              "Falta um else no final do laço",
              "A lista tem poucos números",
            ],
          ),
          cards(
            "O que aparece na tela?\nt = 0\nfor i in range(1, 5):\n    t += i\nprint(t)",
            ["10", "15", "4"],
          ),
          cards(
            "O que aparece na tela?\nm = 0\nfor n in [4, 9, 6]:\n    if n > m:\n        m = n\nprint(m)",
            ["9", "6", "19"],
          ),
          cards(
            "O que aparece na tela?\np = 1\nfor i in range(1, 5):\n    p *= i\nprint(p)",
            ["24", "10", "0"],
          ),
          cards(
            'O que aparece na tela?\ns = ""\nfor l in "abc":\n    s = l + s\nprint(s)',
            ["cba", "abc", "c"],
          ),
          list("total += 5 é o mesmo que quê?", [
            "total = total + 5",
            "total = 5 + 5",
            "total == total + 5",
          ]),
          list("Média de uma lista com for: o que falta depois de somar?", [
            "Dividir pela quantidade",
            "Multiplicar tudo por 2",
            "Voltar o total para zero",
          ]),
        ],
      },
      {
        title: "for dentro de for, break e continue",
        summary: [
          "Um for dentro do outro: o de dentro completa a cada volta do de fora.",
          "break sai do laço. continue pula para a próxima volta.",
          "Útil para tabuada, tabelas e buscas.",
        ],
        questions: [
          list("O que o break faz?", [
            "Sai do laço",
            "Pula uma volta",
            "Fecha o computador",
          ]),
          list("O que o continue faz?", [
            "Pula para a próxima volta",
            "Sai do laço",
            "Repete a mesma volta",
          ]),
          cards(
            "O que aparece na tela?\nfor i in range(5):\n    if i == 3:\n        break\n    print(i)",
            ["0, 1, 2", "0, 1, 2, 3", "0, 1, 2, 4"],
          ),
          cards(
            "O que aparece na tela?\nfor i in range(5):\n    if i == 3:\n        continue\n    print(i)",
            ["0, 1, 2, 4", "0, 1, 2", "3"],
          ),
          cards(
            'Quantos x aparecem?\nfor i in range(3):\n    for j in range(4):\n        print("x")',
            ["12", "7", "4"],
          ),
          cards(
            "O que aparece na tela?\nfor i in range(1, 3):\n    for j in range(1, 3):\n        print(i * j)",
            ["1, 2, 2, 4", "1, 2, 3, 4", "1, 4"],
          ),
          cards(
            'O que aparece na tela?\nfor i in range(1, 4):\n    print("*" * i)',
            ["*, **, ***", "***, **, *", "*, *, *"],
          ),
          cards(
            'O que aparece na tela?\nfor n in ["Ana", "Leo", "Bia"]:\n    if n == "Leo":\n        print("Achei")\n        break',
            ["Achei", "Ana, Achei", "Nada"],
          ),
          cards("Em qual laço o break interno age?", [
            "Só no de dentro",
            "Nos dois",
            "Só no de fora",
          ]),
          list(
            'O que aparece na tela?\nfor i in range(1, 4):\n    print(f"5 x {i} = {5 * i}")',
            [
              "5 x 1 = 5, 5 x 2 = 10, 5 x 3 = 15",
              "5 x 0 = 0, 5 x 1 = 5, 5 x 2 = 10",
              "5, 10, 15",
            ],
          ),
        ],
      },
    ],
  },
  {
    title: "Unidade 12 · Repetição: while",
    description: "Aulas 33 a 36",
    goal: "Repetir enquanto uma condição for verdadeira.",
    lessons: [
      {
        title: "while",
        summary: [
          "while condição: repete enquanto for verdade.",
          "Algo dentro do bloco precisa mudar a condição.",
          "Se já começa falsa, não roda nenhuma vez.",
        ],
        questions: [
          list("Quando o while para?", [
            "Quando a condição fica falsa",
            "Depois de dar dez voltas",
            "Quando a tela fica cheia",
          ]),
          cards(
            "O que aparece na tela?\ni = 1\nwhile i <= 3:\n    print(i)\n    i += 1",
            ["1, 2, 3", "1, 2", "1, 2, 3, 4"],
          ),
          cards(
            'O que aparece na tela?\ni = 5\nwhile i < 3:\n    print(i)\nprint("fim")',
            ["fim", "5, fim", "5"],
          ),
          list("O que ocorre?\ni = 1\nwhile i <= 3:\n    print(i)", [
            "Repete para sempre",
            "Repete 3 vezes",
            "Dá erro de sintaxe",
          ]),
          list("O que faltou neste laço?\nwhile i <= 3:\n    print(i)", [
            "Mudar o i dentro do laço",
            "Pôr um else no final",
            "Usar range no while",
          ]),
          cards(
            'O que aparece na tela?\nn = 3\nwhile n > 0:\n    print(n)\n    n -= 1\nprint("Já!")',
            ["3, 2, 1, Já!", "3, 2, 1, 0, Já!", "Já!"],
          ),
          cards("Como parar um laço infinito no terminal?", [
            "Ctrl + C",
            "Ctrl + S",
            "Alt + Enter",
          ]),
          cards(
            "O que aparece na tela?\nx = 1\nwhile x < 20:\n    x = x * 2\nprint(x)",
            ["32", "16", "20"],
          ),
          cards(
            "O que aparece na tela?\nc = 0\nn = 20\nwhile n > 1:\n    n = n // 2\n    c += 1\nprint(c)",
            ["4", "5", "10"],
          ),
          cards(
            'Complete o laço.\ni = 0\n______ i < 2:\n    print("oi")\n    i += 1',
            ["while", "if", "def"],
          ),
        ],
      },
      {
        title: "while True e validação",
        summary: [
          "while True repete até um break.",
          "Bom para menus e para insistir até o valor ser válido.",
          "Sempre garanta uma saída.",
        ],
        questions: [
          cards("Como se sai de um while True?", [
            "Com break",
            "Com else",
            "Com import",
          ]),
          cards(
            "O que aparece na tela?\ni = 0\nwhile True:\n    i += 1\n    if i == 4:\n        break\nprint(i)",
            ["4", "3", "0"],
          ),
          cards("Para insistir até a nota ser válida, o que usar?", [
            "while",
            "if sozinho",
            "class",
          ]),
          cards(
            "Entradas digitadas: 15, -2, 8. O que aparece?\nn = int(input())\nwhile n < 0 or n > 10:\n    n = int(input())\nprint(n)",
            ["8", "15", "-2"],
          ),
          cards(
            "O laço insiste até a nota ser de 0 a 10. Quantas leituras?\nEntradas: 15, -2, 8",
            ["3", "1", "2"],
          ),
          list("Um menu que volta depois de cada opção usa o quê?", [
            "while True",
            "for i in range(1)",
            "return no começo",
          ]),
          cards("Qual opção do menu precisa ter o break?", [
            "Sair",
            "Cadastrar",
            "Listar",
          ]),
          list("while True sem break e sem return causa o quê?", [
            "Laço infinito",
            "Erro de digitação",
            "Fim imediato",
          ]),
          cards(
            'O que aparece na tela?\ns = ["x", "123"]\ni = 0\nwhile s[i] != "123":\n    print("Errada")\n    i += 1\nprint("Entrou")',
            ["Errada, Entrou", "Entrou", "Errada"],
          ),
          list("O que é validar uma entrada?", [
            "Conferir se o valor é aceitável",
            "Guardar no banco sem olhar",
            "Traduzir o texto",
          ]),
        ],
      },
      {
        title: "for ou while?",
        summary: [
          "for: sei quantas vezes ou tenho uma lista. while: depende de uma condição.",
          "Todo for pode virar while, mas costuma ficar maior.",
          "Escolha o mais fácil de ler.",
        ],
        questions: [
          cards("Mostrar os 30 alunos da lista. Qual usar?", [
            "for",
            "while",
            "if",
          ]),
          cards('Repetir até o usuário digitar "sair". Qual usar?', [
            "while",
            "for",
            "if",
          ]),
          cards("Tabuada do 7, de 1 a 10. Qual usar?", ["for", "while", "if"]),
          cards("Tentar a senha até acertar. Qual usar?", [
            "while",
            "for",
            "class",
          ]),
          list("Qual while equivale a for i in range(3)?", [
            "i = 0; while i < 3: i += 1",
            "i = 1; while i < 3: i += 1",
            "i = 0; while i <= 3: i += 1",
          ]),
          cards("No for, quem muda o valor de i?", [
            "O próprio for",
            "Eu, com i += 1",
            "Ninguém",
          ]),
          list("No while, quem muda o valor de i?", [
            "Eu, dentro do laço",
            "O próprio while",
            "O print",
          ]),
          cards("Qual tem mais risco de laço infinito?", [
            "while",
            "for",
            "if",
          ]),
          cards(
            "O que aparece na tela?\ns = 100\nm = 0\nwhile s < 150:\n    s += 20\n    m += 1\nprint(m)",
            ["3", "2", "50"],
          ),
          cards("Jogo que roda enquanto há vidas. Qual condição?", [
            "while vidas > 0:",
            "for vidas in 0:",
            "if vidas == 0:",
          ]),
        ],
      },
      {
        title: "Laços com objetos",
        summary: [
          "Laços chamam métodos várias vezes.",
          "Uma classe pode ter um laço em seus métodos.",
          "Acompanhe os atributos volta a volta.",
        ],
        questions: [
          cards(
            "O que aparece na tela?\nclass Conta:\n    def __init__(self):\n        self.s = 0\n    def dep(self, v):\n        self.s += v\n\nc = Conta()\nfor v in [10, 20, 30]:\n    c.dep(v)\nprint(c.s)",
            ["60", "30", "0"],
          ),
          cards(
            "O que aparece na tela?\nclass Heroi:\n    def __init__(self):\n        self.vida = 10\n    def dano(self):\n        self.vida -= 4\n\nh = Heroi()\ng = 0\nwhile h.vida > 0:\n    h.dano()\n    g += 1\nprint(g)",
            ["3", "2", "4"],
          ),
          cards(
            "Neste código, quanto vale h.vida no fim?\n10, depois 6, depois 2, depois...",
            ["-2", "0", "2"],
          ),
          cards(
            'O que aparece na tela?\nclass Turma:\n    def __init__(self):\n        self.a = []\n    def add(self, n):\n        self.a.append(n)\n    def mostrar(self):\n        for n in self.a:\n            print(n)\n\nt = Turma()\nt.add("Ana")\nt.add("Leo")\nt.mostrar()',
            ["Ana, Leo", "Leo, Ana", "a, a"],
          ),
          cards(
            "O que aparece na tela?\nclass Prod:\n    def __init__(self, p):\n        self.p = p\n\nt = 0\nfor x in [Prod(5), Prod(7)]:\n    t += x.p\nprint(t)",
            ["12", "57", "7"],
          ),
          list("Criar 3 objetos em uma lista. Qual código?", [
            "[Pet() for i in range(3)]",
            "[Pet * 3 for Pet in range()]",
            "Pet[3] = Pet(3)",
          ]),
          cards(
            "O que aparece na tela?\nclass C:\n    def __init__(self):\n        self.n = 0\n\nl = [C() for i in range(3)]\nl[0].n = 5\nprint(l[1].n)",
            ["0", "5", "3"],
          ),
          list(
            "Buscar um aluno pelo nome na lista de objetos. O que comparar?",
            ["a.nome == procurado", 'a == "procurado"', "Aluno.nome in range"],
          ),
          cards("Achou o aluno na busca. O que fazer para não continuar?", [
            "return ou break",
            "continue",
            "pass",
          ]),
          cards(
            'O que aparece na tela?\nclass Aluno:\n    def __init__(self, n, m):\n        self.n = n\n        self.m = m\n\nl = [Aluno("Ana", 8), Aluno("Leo", 4)]\nfor a in l:\n    if a.m >= 6:\n        print(a.n)',
            ["Ana", "Leo", "Ana, Leo"],
          ),
        ],
      },
    ],
  },
  {
    title: "Unidade 13 · Funções com def",
    description: "Aulas 37 a 40",
    goal: "Criar funções, usar argumentos e entender variáveis locais e globais.",
    lessons: [
      {
        title: "O que é uma função",
        summary: [
          "Função é um bloco com nome, que se usa quantas vezes quiser.",
          "def saudar(): cria. saudar() chama.",
          "Criar não executa.",
        ],
        questions: [
          cards("Qual palavra cria uma função?", ["def", "fun", "class"]),
          cards(
            'O que aparece na tela?\ndef oi():\n    print("Oi")\n\noi()\noi()',
            ["Oi, Oi", "Oi", "Nada"],
          ),
          cards(
            'O que aparece na tela?\ndef oi():\n    print("Oi")\n\nprint("Fim")',
            ["Fim", "Oi, Fim", "Oi"],
          ),
          cards("Como se chama a função mostrar?", [
            "mostrar()",
            "def mostrar",
            "call mostrar",
          ]),
          cards('Qual erro aparece?\noi()\n\ndef oi():\n    print("Oi")', [
            "NameError",
            "TypeError",
            "SyntaxError",
          ]),
          list("Por que deu erro ao chamar oi()?\noi()\n\ndef oi():", [
            "Foi chamada antes de ser criada",
            '"oi" é uma palavra proibida',
            "Falta o self nos parênteses",
          ]),
          list("Qual é a diferença entre função e método?", [
            "O método fica dentro de uma classe",
            "A função não usa parênteses",
            "O método não tem nome",
          ]),
          cards("Qual nome é melhor para uma função?", [
            "calcular_media",
            "x1",
            "Media Final",
          ]),
          list("Um trecho se repete em 5 lugares. O que fazer?", [
            "Criar uma função",
            "Criar a sexta cópia",
            "Apagar quatro",
          ]),
          list("Uma função deve fazer quantas coisas?", [
            "Uma, bem feita",
            "Todas as do programa",
            "Nenhuma",
          ]),
        ],
      },
      {
        title: "Parâmetros e argumentos",
        summary: [
          "Parâmetro: nome na definição. Argumento: valor na chamada.",
          "Pela ordem ou pelo nome: f(b=2, a=1).",
          "Valor padrão: def f(x, y=10).",
        ],
        questions: [
          list("O que é argumento?", [
            "Valor passado na chamada",
            "Nome na definição",
            "Discussão no código",
          ]),
          cards(
            "O que aparece na tela?\ndef sub(a, b):\n    return a - b\n\nprint(sub(10, 3))",
            ["7", "-7", "13"],
          ),
          cards(
            "O que aparece na tela?\ndef sub(a, b):\n    return a - b\n\nprint(sub(b=10, a=3))",
            ["-7", "7", "13"],
          ),
          cards(
            "O que aparece na tela?\ndef f(x, y=10):\n    return x + y\n\nprint(f(5))",
            ["15", "5", "10"],
          ),
          cards(
            "O que aparece na tela?\ndef f(x, y=10):\n    return x + y\n\nprint(f(5, 1))",
            ["6", "15", "16"],
          ),
          cards(
            "Qual erro aparece?\ndef f(a, b):\n    return a + b\n\nprint(f(1))",
            ["TypeError", "NameError", "ValueError"],
          ),
          cards(
            "O que aparece na tela?\ndef soma(*n):\n    return sum(n)\n\nprint(soma(1, 2, 3))",
            ["6", "123", "3"],
          ),
          list("O que o *n permite?", [
            "Passar quantos valores quiser",
            "Multiplicar tudo por n",
            "Passar somente textos",
          ]),
          cards("Qual definição dá erro?", [
            "def f(x=1, y):",
            "def f(x, y=1):",
            "def f(x, y):",
          ]),
          cards(
            "Complete a chamada.\ndef area(b, h):\n    return b * h\n\nprint(area(b=3, ______=4))",
            ["h", "b", "area"],
          ),
        ],
      },
      {
        title: "return e aplicação",
        summary: [
          "return encerra a função e devolve o valor.",
          "Sem return, a função devolve None.",
          "Dá para devolver dois valores: return a, b.",
        ],
        questions: [
          cards(
            'O que aparece na tela?\ndef f():\n    return 1\n    print("oi")\n\nprint(f())',
            ["1", "oi, 1", "1, oi"],
          ),
          list('Por que "oi" não apareceu?\nreturn 1\nprint("oi")', [
            "O return encerra a função",
            "O print está quebrado",
            "Oi é curto demais",
          ]),
          cards("O que aparece na tela?\ndef f(x):\n    x * 2\n\nprint(f(3))", [
            "None",
            "6",
            "3",
          ]),
          cards(
            "O que aparece na tela?\ndef mm(l):\n    return min(l), max(l)\n\na, b = mm([4, 9, 2])\nprint(a, b)",
            ["2 9", "4 2", "9 2"],
          ),
          cards(
            "O que aparece na tela?\ndef par(n):\n    return n % 2 == 0\n\nprint(par(6))",
            ["True", "False", "0"],
          ),
          cards(
            "O que aparece na tela?\ndef dobro(x):\n    return x * 2\n\nprint(dobro(dobro(3)))",
            ["12", "6", "9"],
          ),
          cards(
            "O que aparece na tela?\ndef media(n):\n    return sum(n) / len(n)\n\nprint(media([6, 8, 10]))",
            ["8.0", "24", "3"],
          ),
          cards(
            "Quero usar o resultado em outra conta. A função deve ter o quê?",
            ["return", "print", "input"],
          ),
          cards(
            "O que aparece na tela?\ndef mostra(x):\n    print(x)\n\nr = mostra(5)\nprint(r)",
            ["5, None", "5, 5", "5"],
          ),
          cards("O que aparece na tela?\nf = lambda x: x + 1\nprint(f(4))", [
            "5",
            "4",
            "x + 1",
          ]),
        ],
      },
      {
        title: "Variáveis locais e globais",
        summary: [
          "Local: criada dentro da função, some no fim dela. Global: criada fora.",
          "A função lê a global, mas para mudar precisa de global x.",
          "Prefira parâmetros e return.",
        ],
        questions: [
          cards("Onde nasce uma variável local?", [
            "Dentro da função",
            "Fora de tudo",
            "No Windows",
          ]),
          cards(
            "O que aparece na tela?\nx = 10\ndef f():\n    x = 5\n\nf()\nprint(x)",
            ["10", "5", "15"],
          ),
          cards(
            "O que aparece na tela?\nx = 10\ndef f():\n    global x\n    x = 5\n\nf()\nprint(x)",
            ["5", "10", "15"],
          ),
          cards("Qual erro aparece?\ndef f():\n    y = 3\n\nf()\nprint(y)", [
            "NameError",
            "TypeError",
            "SyntaxError",
          ]),
          list("Por que y não existe fora?\ndef f():\n    y = 3", [
            "É local da função",
            "y é letra proibida",
            "3 é pequeno",
          ]),
          cards(
            "O que aparece na tela?\nx = 10\ndef f():\n    print(x)\n\nf()",
            ["10", "None", "x"],
          ),
          list("O que faz a palavra global?", [
            "Permite mudar a variável de fora",
            "Publica a variável na internet",
            "Apaga a variável no final",
          ]),
          list("Por que evitar muitas globais?", [
            "É difícil saber quem mudou",
            "Elas gastam mais energia",
            "O Python 3 proíbe o uso",
          ]),
          list("Qual é a alternativa melhor?", [
            "Receber por parâmetro e devolver",
            "Usar nomes bem mais longos",
            "Copiar o código nas funções",
          ]),
          cards(
            "O que aparece na tela?\ndef f(n):\n    n = n + 1\n    return n\n\na = 5\nf(a)\nprint(a)",
            ["5", "6", "None"],
          ),
        ],
      },
      {
        title: "Praticar funções",
        summary: [
          "Siga a ordem: a chamada entra, o return volta.",
          "Dê nomes claros e teste com valores fáceis.",
          "Funções podem chamar funções.",
        ],
        questions: [
          cards(
            "O que aparece na tela?\ndef a():\n    return 2\ndef b():\n    return a() + 3\n\nprint(b())",
            ["5", "2", "3"],
          ),
          cards(
            "O que aparece na tela?\ndef desc(p, d=10):\n    return p - p * d / 100\n\nprint(desc(200))",
            ["180.0", "190.0", "20.0"],
          ),
          cards(
            'O que aparece na tela?\ndef conta(t, l):\n    c = 0\n    for x in t:\n        if x == l:\n            c += 1\n    return c\n\nprint(conta("banana", "a"))',
            ["3", "6", "1"],
          ),
          cards(
            "O que aparece na tela?\ndef maior(a, b):\n    if a > b:\n        return a\n    return b\n\nprint(maior(4, maior(9, 6)))",
            ["9", "6", "4"],
          ),
          cards(
            "O que aparece na tela?\ndef fat(n):\n    if n <= 1:\n        return 1\n    return n * fat(n - 1)\n\nprint(fat(4))",
            ["24", "10", "4"],
          ),
          list("O que é recursão?", [
            "A função chamar a si mesma",
            "A função sem nome",
            "O laço infinito do while",
          ]),
          cards(
            'O que aparece na tela?\ndef ini(nome):\n    return nome[0].upper() + "."\n\nprint(ini("ana"))',
            ["A.", "a.", "ANA."],
          ),
          list("Qual teste confere bem a função par(n)?", [
            "par(4), par(7) e par(0)",
            "par(4), par(4) e par(4)",
            "Nenhum, a função é simples",
          ]),
          list(
            "Para que serve o texto entre aspas triplas no começo da função?",
            ["Explicar o que ela faz", "Mostrar na tela", "Deixar mais lenta"],
          ),
          cards(
            'Complete a função.\ndef ola(nome):\n    ______ f"Olá, {nome}"\n\nprint(ola("Bia"))',
            ["return", "print", "def"],
          ),
        ],
      },
    ],
  },
  {
    title: "Unidade 14 · Listas e tuplas",
    description: "Aulas 41 a 44",
    goal: "Guardar vários valores em ordem.",
    lessons: [
      {
        title: "Criar e acessar listas",
        summary: [
          "Lista: vários valores em ordem, entre colchetes.",
          "A primeira posição é 0. A última é -1.",
          "len(lista) conta os itens.",
        ],
        questions: [
          cards("Quais sinais criam uma lista?", [
            "Colchetes [ ]",
            "Parênteses ( )",
            "Chaves { }",
          ]),
          cards(
            'O que aparece na tela?\nf = ["uva", "caju", "manga"]\nprint(f[0])',
            ["uva", "caju", "f"],
          ),
          cards(
            'O que aparece na tela?\nf = ["uva", "caju", "manga"]\nprint(f[2])',
            ["manga", "caju", "uva"],
          ),
          cards(
            'O que aparece na tela?\nf = ["uva", "caju", "manga"]\nprint(f[-1])',
            ["manga", "uva", "caju"],
          ),
          cards("O que aparece na tela?\nprint(len([5, 6, 7, 8]))", [
            "4",
            "3",
            "8",
          ]),
          cards('Qual erro aparece?\nf = ["uva", "caju"]\nprint(f[2])', [
            "IndexError",
            "KeyError",
            "NameError",
          ]),
          list('Por que f[2] deu erro?\nf = ["uva", "caju"]', [
            "As posições são 0 e 1",
            "Faltou o self",
            "Caju tem 4 letras",
          ]),
          cards("O que aparece na tela?\nn = [10, 20, 30, 40]\nprint(n[1:3])", [
            "[20, 30]",
            "[10, 20, 30]",
            "[20, 30, 40]",
          ]),
          cards("O que aparece na tela?\nn = [1, 2, 3]\nn[0] = 9\nprint(n)", [
            "[9, 2, 3]",
            "[1, 2, 3]",
            "[9, 1, 2, 3]",
          ]),
          cards('O que aparece na tela?\nprint("caju" in ["uva", "caju"])', [
            "True",
            "False",
            "1",
          ]),
        ],
      },
      {
        title: "Mudar listas",
        summary: [
          "append: no fim. insert(pos, x): na posição. remove(x): tira o valor. pop(): tira o último.",
          "del lista[0] apaga pela posição.",
          "remove de algo que não existe dá ValueError.",
        ],
        questions: [
          cards("O que faz o append?", [
            "Põe no fim",
            "Põe no começo",
            "Tira o último",
          ]),
          cards("O que aparece na tela?\nl = [1, 2]\nl.append(3)\nprint(l)", [
            "[1, 2, 3]",
            "[3, 1, 2]",
            "[1, 2]",
          ]),
          cards(
            "O que aparece na tela?\nl = [1, 3]\nl.insert(1, 2)\nprint(l)",
            ["[1, 2, 3]", "[2, 1, 3]", "[1, 3, 2]"],
          ),
          cards(
            'O que aparece na tela?\nl = ["a", "b", "c"]\nl.remove("b")\nprint(l)',
            ["['a', 'c']", "['a', 'b']", "['b']"],
          ),
          cards(
            "O que aparece na tela?\nl = [4, 5, 6]\nx = l.pop()\nprint(x, l)",
            ["6 [4, 5]", "4 [5, 6]", "6 [4, 5, 6]"],
          ),
          cards("O que aparece na tela?\nl = [4, 5, 6]\ndel l[0]\nprint(l)", [
            "[5, 6]",
            "[4, 5]",
            "[0, 5, 6]",
          ]),
          cards("Qual erro aparece?\nl = [1, 2]\nl.remove(9)", [
            "ValueError",
            "IndexError",
            "KeyError",
          ]),
          list("Como evitar esse erro?\nl.remove(9)", [
            "Conferir antes: if 9 in l",
            "Usar l.append(9) depois",
            'Trocar o 9 por "9"',
          ]),
          cards(
            "O que aparece na tela?\na = [1, 2]\nb = a\nb.append(3)\nprint(a)",
            ["[1, 2, 3]", "[1, 2]", "[3]"],
          ),
          cards("Como fazer uma cópia separada da lista?", [
            "b = a.copy()",
            "b = a",
            "b == a",
          ]),
        ],
      },
      {
        title: "Ordenar, somar e filtrar",
        summary: [
          "sort() ordena a própria lista. sorted() devolve uma nova.",
          "sum, max, min, count.",
          "Lista por compreensão: [n * 2 for n in lista].",
        ],
        questions: [
          cards("O que aparece na tela?\nl = [3, 1, 2]\nl.sort()\nprint(l)", [
            "[1, 2, 3]",
            "[3, 1, 2]",
            "[3, 2, 1]",
          ]),
          cards(
            "O que aparece na tela?\nl = [3, 1, 2]\nl.sort(reverse=True)\nprint(l)",
            ["[3, 2, 1]", "[1, 2, 3]", "[2, 1, 3]"],
          ),
          cards(
            "O que aparece na tela?\nl = [3, 1, 2]\nm = sorted(l)\nprint(l)",
            ["[3, 1, 2]", "[1, 2, 3]", "None"],
          ),
          cards(
            "O que aparece na tela?\nn = [6, 8, 10]\nprint(sum(n) / len(n))",
            ["8.0", "24", "3"],
          ),
          cards(
            "O que aparece na tela?\nn = [4, 9, 2]\nprint(max(n), min(n))",
            ["9 2", "2 9", "4 2"],
          ),
          cards("O que aparece na tela?\nprint([n * 2 for n in [1, 2, 3]])", [
            "[2, 4, 6]",
            "[1, 2, 3]",
            "12",
          ]),
          cards(
            "O que aparece na tela?\nn = [5, 8, 3, 9]\nprint([x for x in n if x >= 6])",
            ["[8, 9]", "[5, 3]", "[5, 8, 3, 9]"],
          ),
          cards('O que aparece na tela?\nprint(["a", "b", "a"].count("a"))', [
            "2",
            "1",
            "3",
          ]),
          cards("O que aparece na tela?\nl = [2, 1]\nx = l.sort()\nprint(x)", [
            "None",
            "[1, 2]",
            "[2, 1]",
          ]),
          cards('O que aparece na tela?\nprint("a,b,c".split(","))', [
            "['a', 'b', 'c']",
            "a b c",
            "['a,b,c']",
          ]),
        ],
      },
      {
        title: "Tuplas",
        summary: [
          "Tupla usa parênteses e não muda depois de criada.",
          "Boa para dados fixos: coordenadas, dias da semana.",
          "Desempacotar: x, y = (3, 4).",
        ],
        questions: [
          list("Qual é a diferença para a lista?", [
            "A tupla não pode ser mudada",
            "A tupla só aceita texto",
            "A tupla não tem ordem",
          ]),
          cards("Quais sinais criam uma tupla?", [
            "Parênteses",
            "Colchetes",
            "Chaves",
          ]),
          cards("O que aparece na tela?\nt = (10, 20, 30)\nprint(t[1])", [
            "20",
            "10",
            "30",
          ]),
          cards("Qual erro aparece?\nt = (1, 2, 3)\nt[0] = 9", [
            "TypeError",
            "IndexError",
            "NameError",
          ]),
          cards("Qual erro aparece?\nt = (1, 2)\nt.append(3)", [
            "AttributeError",
            "ValueError",
            "IndexError",
          ]),
          cards("O que aparece na tela?\nx, y = (3, 4)\nprint(y)", [
            "4",
            "3",
            "(3, 4)",
          ]),
          list("O que combina com tupla?", [
            "Dias da semana",
            "Carrinho de compras",
            "Fila de espera",
          ]),
          list("O que combina com lista?", [
            "Carrinho de compras",
            "Latitude e longitude",
            "Meses do ano",
          ]),
          cards("O que aparece na tela?\nt = (5)\nprint(type(t).__name__)", [
            "int",
            "tuple",
            "list",
          ]),
          cards("Como criar uma tupla de um só item?", ["(5,)", "(5)", "[5]"]),
        ],
      },
      {
        title: "Praticar listas e tuplas",
        summary: [
          "Leia o que cada método muda.",
          "Lista de tuplas: cada item tem mais de um dado.",
          "Cuidado: não remova itens da lista durante o for nela.",
        ],
        questions: [
          cards(
            'O que aparece na tela?\nfor n, i in [("Ana", 15), ("Leo", 17)]:\n    print(n, i)',
            ["Ana 15, Leo 17", "Ana Leo", "15, 17"],
          ),
          cards(
            'O que aparece na tela?\nl = [("Ana", 7), ("Leo", 9)]\nprint(l[1][0])',
            ["Leo", "9", "Ana"],
          ),
          cards(
            "O que aparece na tela?\nl = []\nfor i in range(3):\n    l.append(i * i)\nprint(l)",
            ["[0, 1, 4]", "[1, 4, 9]", "[0, 2, 4]"],
          ),
          cards(
            'O que aparece na tela?\nf = ["Ana", "Leo", "Bia"]\nf.append("Edu")\na = f.pop(0)\nprint(a, len(f))',
            ["Ana 3", "Edu 3", "Ana 4"],
          ),
          list('Este código imita o quê?\nf.append("Edu")\na = f.pop(0)', [
            "Uma fila",
            "Uma pilha de pratos",
            "Um dicionário",
          ]),
          cards(
            "O que aparece na tela?\nm = [[1, 2], [3, 4]]\nprint(m[1][0])",
            ["3", "2", "1"],
          ),
          cards("O que aparece na tela?\na = [1, 2]\nb = [3]\nprint(a + b)", [
            "[1, 2, 3]",
            "[4, 2]",
            "6",
          ]),
          cards(
            'O que aparece na tela?\nn = ["bia", "ana"]\nn.sort()\nprint(n[0])',
            ["ana", "bia", "n"],
          ),
          cards("O que aparece na tela?\nl = [1, 1, 2]\nprint(len(set(l)))", [
            "2",
            "3",
            "1",
          ]),
          list("O que o set faz com a lista?", [
            "Tira os repetidos",
            "Ordena do maior",
            "Soma os itens",
          ]),
        ],
      },
    ],
  },
  {
    title: "Unidade 15 · Dicionários",
    description: "Aulas 45 a 48",
    goal: "Guardar dados com chave e valor.",
    lessons: [
      {
        title: "Criar e acessar",
        summary: [
          "Dicionário: pares chave: valor, entre chaves.",
          'aluno["nome"] lê. aluno["nota"] = 9 cria ou muda.',
          'get("x") devolve None se não existe, sem dar erro.',
        ],
        questions: [
          list("O que um dicionário guarda?", [
            "Pares de chave e valor",
            "Só palavras em inglês",
            "Números em ordem",
          ]),
          cards("Quais sinais criam um dicionário?", [
            "Chaves { }",
            "Colchetes [ ]",
            "Aspas",
          ]),
          cards(
            'O que aparece na tela?\na = {"nome": "Ana", "nota": 9}\nprint(a["nome"])',
            ["Ana", "nome", "9"],
          ),
          cards(
            'O que aparece na tela?\na = {"nota": 7}\na["nota"] = 10\nprint(a["nota"])',
            ["10", "7", "17"],
          ),
          cards('Qual erro aparece?\na = {"nome": "Ana"}\nprint(a["idade"])', [
            "KeyError",
            "IndexError",
            "ValueError",
          ]),
          cards(
            'O que aparece na tela?\na = {"nome": "Ana"}\nprint(a.get("idade"))',
            ["None", "0", "idade"],
          ),
          cards(
            'O que aparece na tela?\na = {"nome": "Ana"}\nprint(a.get("idade", 0))',
            ["0", "None", "Ana"],
          ),
          cards(
            'O que aparece na tela?\na = {"x": 1}\na["y"] = 2\nprint(len(a))',
            ["2", "1", "3"],
          ),
          list("As chaves podem se repetir?", [
            "Não, a última vale",
            "Sim, quantas quiser",
            "Só com números",
          ]),
          cards("Agenda: nome e telefone. O que é a chave?", [
            "O nome",
            "O telefone",
            "A agenda",
          ]),
        ],
      },
      {
        title: "Percorrer dicionários",
        summary: [
          "for k in d: passa pelas chaves. d.values(): valores. d.items(): os dois.",
          '"x" in d procura na chave.',
          "A ordem é a de inserção.",
        ],
        questions: [
          cards(
            'O que aparece na tela?\nd = {"a": 1, "b": 2}\nfor k in d:\n    print(k)',
            ["a, b", "1, 2", "a 1, b 2"],
          ),
          cards(
            'O que aparece na tela?\nd = {"a": 1, "b": 2}\nfor v in d.values():\n    print(v)',
            ["1, 2", "a, b", "3"],
          ),
          cards(
            'O que aparece na tela?\nd = {"a": 1, "b": 2}\nfor k, v in d.items():\n    print(k, v)',
            ["a 1, b 2", "a b, 1 2", "1 a, 2 b"],
          ),
          cards(
            'O que aparece na tela?\nd = {"suco": 5, "bolo": 4}\nprint("suco" in d)',
            ["True", "False", "5"],
          ),
          cards(
            'O que aparece na tela?\nd = {"suco": 5, "bolo": 4}\nprint(5 in d)',
            ["False", "True", "suco"],
          ),
          list('Por que 5 in d deu False?\nd = {"suco": 5}', [
            "O in procura nas chaves",
            "O 5 foi guardado como texto",
            "Falta um print antes",
          ]),
          cards(
            'O que aparece na tela?\nd = {"suco": 5, "bolo": 4}\nprint(sum(d.values()))',
            ["9", "54", "2"],
          ),
          cards(
            'O que aparece na tela?\nd = {"Ana": 9, "Leo": 5}\nfor n, t in d.items():\n    if t >= 6:\n        print(n)',
            ["Ana", "Leo", "9"],
          ),
          cards("Qual método devolve chaves e valores juntos?", [
            "items()",
            "keys()",
            "values()",
          ]),
          cards("Qual método devolve só as chaves?", [
            "keys()",
            "items()",
            "values()",
          ]),
        ],
      },
      {
        title: "Mudar e remover",
        summary: [
          'del d["x"] apaga. pop("x") apaga e devolve.',
          "update junta outro dicionário.",
          "Contar repetidos: d[x] = d.get(x, 0) + 1.",
        ],
        questions: [
          cards(
            'O que aparece na tela?\nd = {"a": 1, "b": 2}\ndel d["a"]\nprint(d)',
            ["{'b': 2}", "{'a': 1}", "{}"],
          ),
          cards(
            'O que aparece na tela?\nd = {"a": 1, "b": 2}\nx = d.pop("b")\nprint(x)',
            ["2", "b", "None"],
          ),
          cards(
            'O que aparece na tela?\nd = {"a": 1}\nd.update({"a": 5, "c": 3})\nprint(d)',
            ["{'a': 5, 'c': 3}", "{'a': 1, 'c': 3}", "{'a': 6, 'c': 3}"],
          ),
          cards(
            'O que aparece na tela?\nc = {}\nfor l in "ovo":\n    c[l] = c.get(l, 0) + 1\nprint(c["o"])',
            ["2", "1", "3"],
          ),
          list(
            "O que o get(l, 0) faz nesse contador?\nc[l] = c.get(l, 0) + 1",
            [
              "Começa em 0 se a letra é nova",
              "Zera a conta de todas as letras",
              "Apaga a letra que se repete",
            ],
          ),
          cards('Qual erro aparece?\nd = {"a": 1}\ndel d["z"]', [
            "KeyError",
            "NameError",
            "TypeError",
          ]),
          cards(
            'O que aparece na tela?\ne = {"caneta": 10}\ne["caneta"] -= 3\nprint(e["caneta"])',
            ["7", "10", "3"],
          ),
          cards("Como esvaziar um dicionário?", [
            "d.clear()",
            "d.pop()",
            "d.sort()",
          ]),
          cards("O que não pode ser chave?", [
            "Uma lista",
            "Um texto",
            "Um número",
          ]),
          cards(
            'O que aparece na tela?\nd = {"x": 0}\nfor i in range(3):\n    d["x"] += i\nprint(d["x"])',
            ["3", "6", "0"],
          ),
        ],
      },
      {
        title: "Dicionário, lista ou classe?",
        summary: [
          "Lista de dicionários: vários registros. Classe: quando há dados e ações.",
          "Lista: em ordem. Tupla: fixa. Dicionário: busca pela chave.",
          "__dict__ mostra os atributos do objeto.",
        ],
        questions: [
          cards("Preciso achar o preço pelo nome do produto. O que usar?", [
            "Dicionário",
            "Tupla",
            "Texto",
          ]),
          cards("Preciso de uma fila de nomes. O que usar?", [
            "Lista",
            "Dicionário",
            "Número",
          ]),
          cards(
            "O cliente tem dados e também faz pedidos e paga. O que usar?",
            ["Classe", "Tupla", "Lista"],
          ),
          cards(
            'O que aparece na tela?\nt = [{"n": "Ana", "m": 8},\n     {"n": "Leo", "m": 5}]\nprint(t[1]["n"])',
            ["Leo", "Ana", "5"],
          ),
          cards(
            'O que aparece na tela?\nt = [{"m": 8}, {"m": 6}]\ns = 0\nfor a in t:\n    s += a["m"]\nprint(s / 2)',
            ["7.0", "14", "8"],
          ),
          cards(
            "O que aparece na tela?\nclass P:\n    def __init__(self):\n        self.a = 1\n\nprint(P().__dict__)",
            ["{'a': 1}", "[1]", "P"],
          ),
          cards(
            'O que aparece na tela?\nd = {"t": ["x", "y"]}\nd["t"].append("z")\nprint(len(d["t"]))',
            ["3", "2", "1"],
          ),
          cards(
            'O que aparece na tela?\nag = {"Ana": {"tel": "99"}}\nprint(ag["Ana"]["tel"])',
            ["99", "Ana", "tel"],
          ),
          list("Coordenada de um ponto que não muda. O que usar?", [
            "Tupla",
            "Lista",
            "Classe com 10 métodos",
          ]),
          list("Dados vindos de um site em JSON viram o que em Python?", [
            "Dicionários e listas",
            "Fotos e arquivos de som",
            "Somente tuplas",
          ]),
        ],
      },
    ],
  },
  {
    title: "Unidade 16 · Tratamento de exceções",
    description: "Aulas 49 a 52",
    goal: "Evitar que o programa pare quando algo dá errado.",
    lessons: [
      {
        title: "O que é uma exceção",
        summary: [
          "Exceção é um erro que ocorre com o programa rodando.",
          "Se ninguém trata, o programa para e mostra o traceback.",
          "Leia a última linha: tipo do erro e mensagem.",
        ],
        questions: [
          list("O que é uma exceção?", [
            "Erro durante a execução",
            "Aluno que não faz a prova",
            "Comentário no código",
          ]),
          list("O que ocorre se ninguém tratar?", [
            "O programa para",
            "O programa ignora",
            "O computador desliga",
          ]),
          cards("Qual linha do traceback ler primeiro?", [
            "A última",
            "A primeira",
            "A do meio",
          ]),
          list("Qual erro aparece?\nprint(10 / 0)", [
            "ZeroDivisionError",
            "ValueError",
            "TypeError",
          ]),
          cards('Qual erro aparece?\nint("abc")', [
            "ValueError",
            "NameError",
            "KeyError",
          ]),
          cards('Qual erro aparece?\n"5" + 5', [
            "TypeError",
            "ValueError",
            "IndexError",
          ]),
          cards("Qual erro aparece?\n[1, 2][5]", [
            "IndexError",
            "KeyError",
            "TypeError",
          ]),
          list('Qual erro aparece?\nopen("nao_existe_123.txt")', [
            "FileNotFoundError",
            "ValueError",
            "IndexError",
          ]),
          list("Erro de sintaxe acontece quando?", [
            "Antes de o programa rodar",
            "Só depois de um dia",
            "Só com internet",
          ]),
          list('Usuário digitou "dez" no lugar de 10. Qual erro o int() dá?', [
            "ValueError",
            "KeyError",
            "ZeroDivisionError",
          ]),
        ],
      },
      {
        title: "try e except",
        summary: [
          "try: tenta. except: o que fazer se der erro.",
          "Ao dar erro, o resto do try é pulado.",
          "Diga o tipo: except ValueError.",
        ],
        questions: [
          list("O que vai dentro do try?", [
            "O código que pode falhar",
            "A mensagem de erro",
            "O nome do programa",
          ]),
          cards(
            'O que aparece na tela?\ntry:\n    print(10 / 0)\nexcept ZeroDivisionError:\n    print("Não dá")',
            ["Não dá", "0", "10"],
          ),
          cards(
            'O que aparece na tela?\ntry:\n    print(10 / 2)\nexcept ZeroDivisionError:\n    print("Não dá")',
            ["5.0", "Não dá", "5.0, Não dá"],
          ),
          cards(
            'O que aparece na tela?\ntry:\n    x = int("oi")\n    print("A")\nexcept ValueError:\n    print("B")\nprint("C")',
            ["B, C", "A, B, C", "C"],
          ),
          list('Por que "A" não apareceu?\nx = int("oi")\nprint("A")', [
            "O resto do try foi pulado",
            "A letra A é curta demais",
            "O print estava com defeito",
          ]),
          cards(
            'Complete o código.\n______:\n    n = int("x")\nexcept ValueError:\n    print("Número inválido")',
            ["try", "if", "def"],
          ),
          list("Por que dizer o tipo do erro?", [
            "Para não esconder outros erros",
            "Para o código ficar maior",
            "Porque é proibido sem ele",
          ]),
          cards(
            'Qual erro aparece?\ntry:\n    print([1][5])\nexcept ValueError:\n    print("valor")',
            ["IndexError", "ValueError", "KeyError"],
          ),
          list(
            "Era um IndexError. Por que o except não pegou?\nexcept ValueError:",
            [
              "O erro era de outro tipo",
              "A lista era curta demais",
              "Faltou escrever o else",
            ],
          ),
          list("except sozinho, com pass, em todo lugar. Qual é o problema?", [
            "Esconde os erros",
            "Deixa mais rápido",
            "Mostra erros demais",
          ]),
        ],
      },
      {
        title: "Vários except, else e finally",
        summary: [
          "Pode haver vários except, um para cada tipo.",
          "else: roda se não houve erro. finally: roda sempre.",
          "except ValueError as e guarda a mensagem em e.",
        ],
        questions: [
          list("Quando roda o finally?", [
            "Sempre",
            "Só se der erro",
            "Só se não der erro",
          ]),
          list("Quando roda o else do try?", [
            "Se não houve erro",
            "Se houve erro",
            "Nunca",
          ]),
          cards(
            'O que aparece na tela?\ntry:\n    x = 1\nexcept ValueError:\n    print("erro")\nelse:\n    print("ok")\nfinally:\n    print("fim")',
            ["ok, fim", "erro, fim", "ok"],
          ),
          cards(
            'O que aparece na tela?\ntry:\n    int("a")\nexcept ValueError:\n    print("erro")\nelse:\n    print("ok")\nfinally:\n    print("fim")',
            ["erro, fim", "ok, fim", "erro, ok, fim"],
          ),
          cards(
            'O que aparece na tela?\ntry:\n    d = {}\n    d["x"]\nexcept IndexError:\n    print("I")\nexcept KeyError:\n    print("K")',
            ["K", "I", "I, K"],
          ),
          list("Para que serve o as e?\nexcept ValueError as e:", [
            "Guardar o erro em uma variável",
            "Apagar o erro logo depois",
            "Trocar o tipo do erro lançado",
          ]),
          cards("Onde fechar um arquivo ou conexão com segurança?", [
            "No finally",
            "No meio do try",
            "Só no else",
          ]),
          cards(
            'O que aparece na tela?\ntry:\n    raise ValueError("ruim")\nexcept ValueError as e:\n    print(e)',
            ["ruim", "ValueError", "e"],
          ),
          list("Como tratar dois tipos do mesmo jeito?", [
            "except (ValueError, TypeError):",
            "except ValueError, or TypeError:",
            "except ValueError + TypeError:",
          ]),
          list("No tratamento de erros, qual é a ordem certa?", [
            "try, except, else, finally",
            "except, try, finally, else",
            "try, finally, else, except",
          ]),
        ],
      },
      {
        title: "Lançar exceções",
        summary: [
          'raise ValueError("mensagem") lança um erro de propósito.',
          "Use quando o dado não faz sentido para a classe.",
          "Quem chama decide como tratar.",
        ],
        questions: [
          cards("Qual palavra lança uma exceção?", ["raise", "throw", "error"]),
          cards(
            'Qual erro aparece?\ndef idade(n):\n    if n < 0:\n        raise ValueError("Inválida")\n    return n\n\nidade(-3)',
            ["ValueError", "TypeError", "NameError"],
          ),
          cards(
            'O que aparece na tela?\ndef idade(n):\n    if n < 0:\n        raise ValueError("inválida")\n    return n\n\ntry:\n    idade(-3)\nexcept ValueError as e:\n    print(e)',
            ["inválida", "-3", "ValueError"],
          ),
          list("Por que lançar um erro em vez de só dar print?", [
            "Quem chamou pode tratar",
            "O print é mais lento",
            "O erro é mais bonito",
          ]),
          cards(
            'O que aparece na tela?\nclass Conta:\n    def __init__(self):\n        self.s = 10\n    def sacar(self, v):\n        if v > self.s:\n            raise ValueError("Sem saldo")\n        self.s -= v\n\nc = Conta()\ntry:\n    c.sacar(50)\nexcept ValueError:\n    print(c.s)',
            ["10", "-40", "50"],
          ),
          list(
            'O saldo mudou no saque que deu erro?\nraise ValueError("Sem saldo")\nself.s -= v',
            [
              "Não, o raise parou antes",
              "Sim, ficou negativo",
              "Sim, virou zero",
            ],
          ),
          list("Onde o setter pode usar raise?", [
            "Quando o valor é inválido",
            "Quando o valor é bom",
            "Em toda leitura",
          ]),
          cards(
            'Complete para lançar o erro.\ndef f(x):\n    if x == 0:\n        ______ ValueError("zero")\n    return 1 / x\n\ntry:\n    f(0)\nexcept ValueError as e:\n    print(e)',
            ["raise", "return", "except"],
          ),
          list("Qual mensagem ajuda mais?", [
            '"Nota deve ser de 0 a 10"',
            '"Erro inesperado no sistema"',
            '"Deu ruim aí, tente depois"',
          ]),
          list("O que ocorre com as linhas depois do raise?", [
            "Não são executadas",
            "Rodam duas vezes",
            "Rodam no final",
          ]),
        ],
      },
      {
        title: "Criar suas exceções",
        summary: [
          "class SaldoInsuficiente(Exception): pass",
          "Nome claro: diz o que houve.",
          "Junte com while para insistir até dar certo.",
        ],
        questions: [
          cards("De qual classe herdar para criar uma exceção?", [
            "Exception",
            "Error",
            "object",
          ]),
          cards(
            'O que aparece na tela?\nclass SemSaldo(Exception):\n    pass\n\ntry:\n    raise SemSaldo("Faltam 5")\nexcept SemSaldo as e:\n    print(e)',
            ["Faltam 5", "SemSaldo", "Exception"],
          ),
          list("Qual é a vantagem de uma exceção própria?", [
            "Dizer exatamente o que houve",
            "Fazer o programa rodar mais rápido",
            "Não precisar mais de try",
          ]),
          cards("Qual pilar da POO aparece aqui?\nclass SemSaldo(Exception):", [
            "Herança",
            "Encapsulamento",
            "Nenhum",
          ]),
          cards(
            'Com as entradas "a", "b" e "7", o que aparece no fim?\nwhile True:\n    try:\n        n = int(input())\n        break\n    except ValueError:\n        pass\nprint(n)',
            ["7", "a", "b"],
          ),
          list(
            "Por que há um break depois do int()?\nn = int(input())\nbreak",
            ["Sai quando deu certo", "Sai quando deu erro", "Pula a primeira"],
          ),
          list("except Exception pega o quê?", [
            "Quase todos os erros",
            "Só os de ValueError",
            "Nenhum dos erros",
          ]),
          list("Se usar except Exception, onde ele deve ficar?", [
            "Depois dos mais específicos",
            "Antes de todos os outros",
            "Dentro do bloco else",
          ]),
          cards(
            "O que aparece na tela?\ndef div(a, b):\n    try:\n        return a / b\n    except ZeroDivisionError:\n        return 0\n\nprint(div(8, 0))",
            ["0", "8", "None"],
          ),
          list("Arquivo pode não existir. Qual erro tratar?", [
            "FileNotFoundError",
            "KeyError",
            "IndexError",
          ]),
        ],
      },
    ],
  },
  {
    title: "Unidade 17 · Janelas com Tkinter",
    description: "Aulas 53 a 56",
    goal: "Criar janelas, organizar o layout e usar os componentes visuais.",
    lessons: [
      {
        title: "A primeira janela",
        summary: [
          "GUI: interface gráfica, com janelas e botões. Tkinter já vem com o Python no Windows.",
          "Passos: import tkinter as tk, criar a janela, mainloop().",
          "mainloop() mantém a janela aberta e atenta aos cliques.",
        ],
        questions: [
          list("O que é GUI?", [
            "Interface gráfica",
            "Guia do usuário interno",
            "Grupo de internet",
          ]),
          list("Preciso instalar o Tkinter no Windows?", [
            "Não, vem com o Python",
            "Sim, é um programa pago",
            "Sim, sempre com o pip",
          ]),
          cards("O que cria a janela principal?", [
            "tk.Tk()",
            "tk.Janela()",
            "tk.Open()",
          ]),
          list("O que faz o mainloop()?", [
            "Mantém a janela aberta",
            "Fecha a janela",
            "Repete a janela 10 vezes",
          ]),
          cards(
            'Complete o código.\nimport tkinter as tk\nj = tk.Tk()\nj.title("Oi")\nj.______()',
            ["mainloop", "close", "print"],
          ),
          list('O que faz j.title("Loja")?', [
            "Põe o nome na barra da janela",
            "Cria um botão chamado Loja",
            "Pinta a janela de outra cor",
          ]),
          list('O que faz j.geometry("300x200")?', [
            "Define largura e altura",
            "Desenha um retângulo",
            "Divide 300 por 200",
          ]),
          cards('Em "300x200", o que é o 300?', [
            "A largura",
            "A altura",
            "O zoom",
          ]),
          list("Onde fica o mainloop()?", [
            "No fim do código",
            "Na primeira linha",
            "Antes do import",
          ]),
          cards("A janela abre e fecha na hora. O que pode faltar?", [
            "O mainloop()",
            "O title()",
            "Um botão",
          ]),
        ],
      },
      {
        title: "Janela com orientação a objetos",
        summary: [
          "A janela vira uma classe: class App(tk.Tk).",
          "No __init__: super().__init__(), título e componentes.",
          "Os componentes são atributos: self.botao.",
        ],
        questions: [
          list("O que faz class App(tk.Tk)?", [
            "App herda da janela do Tkinter",
            "App apaga o Tkinter instalado",
            "App vira uma página de site",
          ]),
          list("Por que chamar super().__init__()?", [
            "Para preparar a janela da mãe",
            "Para fechar a janela que abriu",
            "Para mudar a cor do fundo",
          ]),
          cards(
            'Complete o código.\nimport tkinter as tk\nclass App(______):\n    def __init__(self):\n        super().__init__()\n        self.title("Clínica")\n\nApp().mainloop()',
            ["tk.Tk", "tk.Label", "self"],
          ),
          list("Por que guardar o botão em self.botao?", [
            "Para usar em outros métodos",
            "Para ele ficar azul",
            "Porque o Tkinter exige",
          ]),
          list("Qual é a vantagem de usar classe na janela?", [
            "Organiza tela, dados e ações",
            "Dispensa o uso do mainloop",
            "Faz a janela abrir maior",
          ]),
          list("Duas telas parecidas. O que a POO permite?", [
            "Herdar de uma tela base",
            "Copiar tudo de novo",
            "Ter só uma tela",
          ]),
          list("Onde criar os componentes?", [
            "No __init__ da classe",
            "No import",
            "Depois do mainloop",
          ]),
          list("Como abrir uma segunda janela?", [
            "tk.Toplevel()",
            "tk.Tk() em cada clique",
            "tk.Window()",
          ]),
          cards(
            "Quem inicia a janela?\nclass App(tk.Tk): ...\n\napp = App()\napp.mainloop()",
            ["app.mainloop()", "class App", "import tkinter"],
          ),
          cards("Que pilar da POO há em class App(tk.Tk)?", [
            "Herança",
            "Polimorfismo",
            "Abstração",
          ]),
        ],
      },
      {
        title: "Componentes visuais",
        summary: [
          "Label: texto fixo. Button: botão. Entry: caixa de uma linha. Text: várias linhas.",
          'O primeiro argumento é o pai: tk.Label(j, text="Oi").',
          "entry.get() lê o que foi digitado.",
        ],
        questions: [
          cards("Qual componente mostra um texto fixo?", [
            "Label",
            "Entry",
            "Button",
          ]),
          cards("Qual componente é uma caixa de digitar de uma linha?", [
            "Entry",
            "Label",
            "Text",
          ]),
          cards("Qual componente é uma caixa de várias linhas?", [
            "Text",
            "Entry",
            "Button",
          ]),
          cards("Qual componente é clicável e executa algo?", [
            "Button",
            "Label",
            "Frame",
          ]),
          list('O que é o primeiro argumento?\ntk.Label(janela, text="Oi")', [
            "Onde o componente fica",
            "O texto que ele mostra",
            "A cor de fundo dele",
          ]),
          cards("Como ler o que foi digitado?", [
            "entry.get()",
            "entry.read()",
            "entry.text",
          ]),
          cards("Que tipo o get() do Entry devolve?", ["str", "int", "list"]),
          cards(
            'O que aparece na tela?\nimport tkinter as tk\nj = tk.Tk()\ne = tk.Entry(j)\ne.insert(0, "Ana")\nprint(e.get())',
            ["Ana", "0", "None"],
          ),
          list("Como esconder a senha digitada?", [
            'tk.Entry(j, show="*")',
            "tk.Entry(j, hide=True)",
            'tk.Label(j, "*")',
          ]),
          cards(
            'O que aparece na tela?\nimport tkinter as tk\nj = tk.Tk()\nl = tk.Label(j, text="Oi")\nl.config(text="Tchau")\nprint(l["text"])',
            ["Tchau", "Oi", "text"],
          ),
        ],
      },
      {
        title: "Layout: pack",
        summary: [
          "Sem pack, grid ou place, o componente não aparece.",
          'pack() empilha de cima para baixo. side="left" põe lado a lado.',
          "pady e padx dão espaço.",
        ],
        questions: [
          cards("Criei o botão e ele não aparece. O que faltou?", [
            "pack() ou grid()",
            "print()",
            "return",
          ]),
          list("Como o pack() arruma por padrão?", [
            "De cima para baixo",
            "Da direita para a esquerda",
            "Em círculo",
          ]),
          cards("Como pôr dois botões lado a lado com pack?", [
            'side="left"',
            'line="same"',
            "row=1",
          ]),
          list("O que faz pady=10?", [
            "Espaço em cima e embaixo",
            "Letra de tamanho 10",
            "Cria 10 botões iguais",
          ]),
          cards("O que faz padx=10?", [
            "Espaço dos lados",
            "Espaço em cima",
            "10 linhas",
          ]),
          list('O que faz fill="x"?', [
            "Estica na largura",
            "Pinta de vermelho",
            "Fecha a janela",
          ]),
          list("Qual aparece em cima?\na.pack()\nb.pack()", [
            "a",
            "b",
            "Os dois no mesmo lugar",
          ]),
          list("Para que serve um Frame?", [
            "Agrupar componentes",
            "Mostrar uma foto",
            "Ler um arquivo",
          ]),
          cards(
            'Complete para mostrar o texto.\nimport tkinter as tk\nj = tk.Tk()\nt = tk.Label(j, text="Oi")\nt.______()',
            ["pack", "show", "print"],
          ),
          list("O que faz b.pack_forget()?", [
            "Esconde o componente",
            "Apaga o arquivo",
            "Esquece o texto",
          ]),
        ],
      },
      {
        title: "Layout: grid",
        summary: [
          "grid(row=0, column=0): linhas e colunas, começando em 0.",
          "Ótimo para formulários: rótulo na coluna 0, caixa na 1.",
          "Não misture pack e grid no mesmo pai.",
        ],
        questions: [
          cards("Em que número começam as linhas do grid?", ["0", "1", "10"]),
          cards("Formulário com rótulo e caixa lado a lado. O que combina?", [
            "grid",
            "pack puro",
            "mainloop",
          ]),
          list("Onde fica este componente?\ne.grid(row=1, column=0)", [
            "Segunda linha, primeira coluna",
            "Primeira linha, segunda coluna",
            "Linha 1 de cima, coluna 1",
          ]),
          list("O que faz columnspan=2?", [
            "Ocupa duas colunas",
            "Cria duas janelas",
            "Pula duas linhas",
          ]),
          list("Misturar pack e grid no mesmo pai causa o quê?", [
            "Erro",
            "Uma tela mais bonita",
            "Nada",
          ]),
          list("Como usar os dois na mesma janela?", [
            "Em Frames diferentes",
            "Alternando um a um",
            "Não há jeito",
          ]),
          list('O que faz sticky="w"?', [
            "Encosta à esquerda",
            "Cola na parede de cima",
            "Centraliza",
          ]),
          cards(
            "Qual fica à direita de quem?\na.grid(row=0, column=0)\nb.grid(row=0, column=1)",
            ["b à direita de a", "a à direita de b", "b embaixo de a"],
          ),
          cards(
            "Qual fica embaixo?\na.grid(row=0, column=0)\nb.grid(row=1, column=0)",
            ["b", "a", "Nenhum"],
          ),
          list("O que é o place(x=, y=)?", [
            "Posição exata em pixels",
            "Lugar dele na lista",
            "Nome dado à janela",
          ]),
        ],
      },
    ],
  },
  {
    title: "Unidade 18 · Eventos e aplicações",
    description: "Aulas 57 a 60",
    goal: "Fazer a tela responder às ações e montar pequenos programas.",
    lessons: [
      {
        title: "O modelo de eventos",
        summary: [
          "Evento: clique, tecla, movimento. O programa espera e reage.",
          "Botão: command=funcao, sem parênteses.",
          "Com parênteses, a função roda na hora em que o botão é criado.",
        ],
        questions: [
          list("O que é um evento?", [
            "Uma ação do usuário, como o clique",
            "Uma festa marcada na agenda",
            "Um erro que apaga a tela",
          ]),
          cards("O que o programa com GUI faz a maior parte do tempo?", [
            "Espera eventos",
            "Desliga",
            "Imprime",
          ]),
          cards("Como ligar a função salvar ao botão?", [
            "command=salvar",
            "command=salvar()",
            'click="salvar"',
          ]),
          list("O que ocorre com command=salvar()?", [
            "Roda na criação, não no clique",
            "Roda duas vezes no clique",
            "Não roda nunca",
          ]),
          cards(
            'O que aparece na tela?\nimport tkinter as tk\nj = tk.Tk()\ndef oi():\n    print("Oi")\nb = tk.Button(j, text="A", command=oi)\nb.invoke()',
            ["Oi", "A", "Nada"],
          ),
          list("O que faz b.invoke()?", [
            "Simula o clique no botão",
            "Apaga o botão da janela",
            "Muda o texto do botão",
          ]),
          list("Preciso passar um valor na função do botão. O que usar?", [
            "command=lambda: f(5)",
            "command=f(5), sem lambda",
            'command="f(5)" entre aspas',
          ]),
          list('O que faz bind("<Return>", f)?', [
            "Chama f ao apertar Enter",
            "Chama f ao voltar a tela",
            "Devolve f",
          ]),
          cards("O que o bind envia para a função?", [
            "O evento",
            "A senha",
            "A janela nova",
          ]),
          list("Uma função demora 30 segundos no clique. O que ocorre?", [
            "A janela trava",
            "A janela fica maior",
            "O botão some",
          ]),
        ],
      },
      {
        title: "Métodos como resposta",
        summary: [
          "Na classe, use command=self.somar.",
          "O método lê os Entry, calcula e muda o Label.",
          "Converta o texto e trate o ValueError.",
        ],
        questions: [
          list("Dentro da classe, como ligar o método somar?", [
            "command=self.somar",
            "command=somar.self",
            "command=self.somar()",
          ]),
          list("Qual é a ordem no clique?", [
            "Ler, calcular, mostrar",
            "Mostrar, ler, calcular",
            "Calcular, mostrar, ler",
          ]),
          cards(
            "O que aparece na tela?\nimport tkinter as tk\nclass App(tk.Tk):\n    def __init__(self):\n        super().__init__()\n        self.n = 0\n        self.b = tk.Button(\n            self, command=self.mais)\n    def mais(self):\n        self.n += 1\n\na = App()\na.b.invoke()\na.b.invoke()\nprint(a.n)",
            ["2", "1", "0"],
          ),
          cards(
            'O que aparece na tela?\nimport tkinter as tk\nj = tk.Tk()\ne = tk.Entry(j)\ne.insert(0, "7")\nprint(e.get() * 2)',
            ["77", "14", "7"],
          ),
          cards("Como corrigir para dar 14?\ne.get() * 2", [
            "int(e.get()) * 2",
            "e.get(int) * 2",
            "str(e.get()) * 2",
          ]),
          cards('O usuário digitou "abc" na idade. O que tratar?', [
            "ValueError",
            "KeyError",
            "IndexError",
          ]),
          list("Onde mostrar o erro ao usuário?", [
            "Em um aviso na janela",
            "Só no terminal do Python",
            "Em nenhum lugar",
          ]),
          list("Como limpar a caixa de texto?", [
            'e.delete(0, "end")',
            'e.clear("all")',
            'e.remove(0, "end")',
          ]),
          list("Como mudar o texto do Label depois do clique?", [
            'label.config(text="novo")',
            "label.text = novo()",
            'label.get("novo")',
          ]),
          list("O que faz e.focus()?", [
            "Põe o cursor na caixa",
            "Aumenta a letra da caixa",
            "Fecha a caixa de texto",
          ]),
        ],
      },
      {
        title: "Mensagens e listas na tela",
        summary: [
          "from tkinter import messagebox: showinfo, showwarning, showerror, askyesno.",
          "ttk traz componentes mais modernos: Combobox e Treeview (tabela).",
          "Listbox mostra uma lista.",
        ],
        questions: [
          list("Qual mostra um aviso de sucesso?", [
            "messagebox.showinfo",
            "messagebox.showerror",
            "messagebox.askyesno",
          ]),
          list("Qual mostra um erro?", [
            "messagebox.showerror",
            "messagebox.showinfo",
            "messagebox.askyesno",
          ]),
          list("Qual pergunta sim ou não?", [
            "messagebox.askyesno",
            "messagebox.showinfo",
            "messagebox.showwarning",
          ]),
          cards("O que o askyesno devolve?", [
            "True ou False",
            '"sim" ou "não"',
            "1 a 10",
          ]),
          cards("Antes de excluir um paciente, o que usar?", [
            "askyesno",
            "showinfo",
            "Nada",
          ]),
          cards("Qual componente mostra uma tabela?", [
            "ttk.Treeview",
            "tk.Label",
            "tk.Entry",
          ]),
          cards("Qual componente é uma lista que abre para escolher?", [
            "ttk.Combobox",
            "tk.Button",
            "tk.Text",
          ]),
          list("O que é o ttk?", [
            "Componentes com visual mais moderno",
            "Um banco de dados do Tkinter",
            "Um tipo de erro da janela",
          ]),
          cards(
            'O que aparece na tela?\nimport tkinter as tk\nj = tk.Tk()\nl = tk.Listbox(j)\nl.insert("end", "Ana")\nl.insert("end", "Leo")\nprint(l.size())',
            ["2", "1", "Leo"],
          ),
          cards(
            'O que aparece na tela?\nimport tkinter as tk\nj = tk.Tk()\nl = tk.Listbox(j)\nl.insert("end", "Ana")\nl.insert(0, "Leo")\nprint(l.get(0))',
            ["Leo", "Ana", "0"],
          ),
        ],
      },
      {
        title: "Separar a tela da lógica",
        summary: [
          "A classe Conta não deve saber que existe janela.",
          "A tela lê, chama a classe e mostra o resultado.",
          "Assim dá para testar a lógica sem abrir a janela.",
        ],
        questions: [
          list("Por que separar tela e lógica?", [
            "Testar e mudar uma sem a outra",
            "Ter mais arquivos para contar",
            "O Tkinter não aceita classes",
          ]),
          cards('Onde fica a regra "saque não passa do saldo"?', [
            "Na classe Conta",
            "No Label",
            "No título",
          ]),
          list("Onde fica a leitura do Entry?", [
            "Na classe da tela",
            "Na classe Conta",
            "No banco",
          ]),
          list("A classe Conta usa messagebox por dentro. Qual é o problema?", [
            "Só funciona com janela",
            "Fica curta demais",
            "Não tem problema",
          ]),
          list("Como a tela sabe que a Conta recusou?", [
            "Trata a exceção que ela lança",
            "Lê o código-fonte da Conta",
            "Tenta adivinhar o motivo",
          ]),
          list("Trocar a janela por um site: o que se aproveita?", [
            "As classes da lógica",
            "Os botões do Tkinter",
            "O mainloop",
          ]),
          list("Qual divisão de arquivos é boa?", [
            "conta.py e tela.py",
            "a1.py e a2.py",
            "tudo_junto.py",
          ]),
          list("Como testar a Conta sem a janela?", [
            "Criar o objeto e chamar os métodos",
            "Clicar 100 vezes no mesmo botão",
            "Não dá, a janela é obrigatória",
          ]),
          list("O método salvar da tela tem 200 linhas. O que fazer?", [
            "Dividir em métodos menores",
            "Diminuir o tamanho da letra",
            "Tirar os espaços do código",
          ]),
          list("O que a tela deve mostrar se der erro?", [
            "Uma mensagem clara",
            "O traceback inteiro",
            "Nada",
          ]),
        ],
      },
    ],
  },
  {
    title: "Unidade 19 · Consultório médico: análise",
    description: "Aulas 61 a 68",
    goal: "Entender o problema, levantar requisitos e desenhar casos de uso.",
    lessons: [
      {
        title: "O problema do consultório",
        summary: [
          "Antes de programar, entenda: quem usa, o que dói, o que precisa mudar.",
          "Consultório: agenda em papel, horários duplicados, ficha perdida.",
          "Combine o que entra na primeira versão.",
        ],
        questions: [
          list("O que fazer antes de programar?", [
            "Entender o problema",
            "Escolher as cores",
            "Criar o banco",
          ]),
          list("Dois pacientes no mesmo horário. O que é isso?", [
            "O problema a resolver",
            "Um requisito técnico",
            "Um teste",
          ]),
          list("Com quem conversar para entender?", [
            "Recepcionista, médico e pacientes",
            "Só com o melhor programador",
            "Só com o vizinho da clínica",
          ]),
          list("Qual pergunta ajuda?", [
            "Como você marca uma consulta hoje?",
            "Você gosta da linguagem Python?",
            "O sistema precisa ser bonito?",
          ]),
          list("O que é o escopo?", [
            "O que entra e o que fica de fora",
            "O tamanho da tela em pixels",
            "O nome do arquivo principal",
          ]),
          list("Qual é essencial na primeira versão?", [
            "Agendar consulta",
            "Jogo na sala de espera",
            "Previsão do tempo",
          ]),
          list("Pagamento on-line ficou para depois. Onde registrar?", [
            "No que está fora do escopo",
            "Em lugar nenhum, é óbvio",
            "Em um comentário do código",
          ]),
          list("Observar a recepção por uma manhã serve para quê?", [
            "Ver o que ocorre de verdade",
            "Descansar da programação",
            "Contar as cadeiras",
          ]),
          cards("Quem marca as consultas no sistema?", [
            "A recepcionista",
            "O DBA",
            "O carteiro",
          ]),
          list("Dados de saúde exigem qual cuidado?", [
            "Sigilo e acesso controlado",
            "Divulgação no mural da clínica",
            "Nenhum, são dados comuns",
          ]),
        ],
      },
      {
        title: "Requisitos funcionais e não funcionais",
        summary: [
          "Funcional: o que o sistema faz. Não funcional: como ele deve ser (rápido, seguro).",
          'Escreva: "O sistema deve permitir...".',
          'Regra de negócio: "médico não tem duas consultas na mesma hora".',
        ],
        questions: [
          list("O que é um requisito funcional?", [
            "O que o sistema faz",
            "Como ele deve ser",
            "Quem paga",
          ]),
          list("O que é um requisito não funcional?", [
            "Qualidade, como rapidez e segurança",
            "Função do sistema que não funciona",
            "Tela que o cliente esqueceu de pedir",
          ]),
          cards('"Cadastrar paciente" é qual tipo?', [
            "Funcional",
            "Não funcional",
            "Regra de negócio",
          ]),
          cards('"Abrir em até 3 segundos" é qual tipo?', [
            "Não funcional",
            "Funcional",
            "Regra de negócio",
          ]),
          list('"Exigir senha para ver a ficha" é, em geral, qual tipo?', [
            "Não funcional, de segurança",
            "Funcional, de cadastro",
            "Regra de layout da tela",
          ]),
          cards('"Médico não atende dois ao mesmo tempo" é o quê?', [
            "Regra de negócio",
            "Requisito de cor",
            "Um atributo",
          ]),
          list("Qual requisito está claro?", [
            "O sistema deve listar as consultas do dia",
            "O sistema deve ser muito legal e moderno",
            "O sistema deve fazer tudo que precisar",
          ]),
          list('"O sistema deve ser rápido." O que falta?', [
            "Um número para medir",
            "Um ponto final",
            "O nome do médico",
          ]),
          list("Como saber quais requisitos fazer primeiro?", [
            "Priorizar com o cliente",
            "Seguir a ordem alfabética",
            "Do mais difícil ao fácil",
          ]),
          list('"Cancelar consulta com 24 horas de antecedência." O que é?', [
            "Regra de negócio",
            "Requisito de layout",
            "Um erro",
          ]),
        ],
      },
      {
        title: "Casos de uso",
        summary: [
          "Caso de uso: o que o ator consegue fazer no sistema.",
          "Ator: boneco. Caso: elipse com verbo. Exemplo: Agendar consulta.",
          "Descreva o fluxo principal e os alternativos.",
        ],
        questions: [
          list("O que é um ator?", [
            "Quem usa o sistema",
            "Quem programa",
            "Quem apresenta",
          ]),
          cards("Como o caso de uso é desenhado?", [
            "Elipse",
            "Losango",
            "Triângulo",
          ]),
          cards("Qual nome é bom para um caso de uso?", [
            "Agendar consulta",
            "Tela azul",
            "Paciente",
          ]),
          list("Quais são atores do consultório?", [
            "Recepcionista e médico",
            "Agenda e ficha do paciente",
            "Python e PostgreSQL",
          ]),
          list("O que é o fluxo principal?", [
            "O caminho em que tudo dá certo",
            "O caminho em que ocorre um erro",
            "O código-fonte do sistema",
          ]),
          list('"Horário ocupado: escolher outro." O que é?', [
            "Fluxo alternativo",
            "Fluxo principal",
            "Um ator",
          ]),
          list("Qual vem antes no fluxo de agendar?", [
            "Escolher o paciente",
            'Mostrar "agendada"',
            "Imprimir o comprovante",
          ]),
          list("O que é include?", [
            "Um caso sempre usa outro",
            "Um ator herda outro",
            "Um import do Python",
          ]),
          cards('"Agendar" sempre exige "Fazer login". Qual ligação?', [
            "include",
            "extend",
            "Nenhuma",
          ]),
          list("O caso de uso mostra o código?", [
            "Não, mostra o que se pode fazer",
            "Sim, mostra linha por linha",
            "Sim, mas só os nomes das classes",
          ]),
        ],
      },
      {
        title: "Classes do consultório",
        summary: [
          "Pessoa é mãe de Paciente e Medico. Consulta liga os dois.",
          "Agenda guarda as consultas e confere os horários.",
          "Pense: atributos, métodos e quem conhece quem.",
        ],
        questions: [
          list("Quais classes herdam de Pessoa?", [
            "Paciente e Medico",
            "Consulta e Agenda",
            "Sala e Horário",
          ]),
          cards("Qual atributo é só do médico?", ["crm", "nome", "telefone"]),
          cards("Qual atributo é só do paciente?", [
            "convenio",
            "crm",
            "especialidade",
          ]),
          list("O que Consulta guarda?", [
            "Paciente, médico, data e hora",
            "Só o preço",
            "A lista de todos os médicos",
          ]),
          list("Consulta tem um Medico. Que relação é essa?", [
            "Composição ou associação",
            "Herança de duas mães",
            "Polimorfismo de nome",
          ]),
          cards("Quem deve conferir se o horário está livre?", [
            "Agenda",
            "Paciente",
            "Label",
          ]),
          cards("Qual método combina com Consulta?", [
            "cancelar()",
            "crm()",
            "nome()",
          ]),
          list("Por que Consulta não herda de Medico?", [
            "Consulta não é um médico",
            "Médico não tem nome",
            "Consulta é maior",
          ]),
          list("O que este código mostra?\nclass Paciente(Pessoa):", [
            "Paciente herda de Pessoa",
            "Pessoa herda de Paciente",
            "Paciente tem uma Pessoa",
          ]),
          cards("Qual atributo indica se foi cancelada?", [
            "status",
            "crm",
            "nome",
          ]),
        ],
      },
      {
        title: "Planejar a construção",
        summary: [
          "Divida em partes: classes, testes, telas, banco.",
          "Faça uma parte pequena funcionar e mostre.",
          "Use Git para guardar cada etapa.",
        ],
        questions: [
          list("O que construir primeiro?", [
            "As classes principais",
            "A tela de abertura",
            "O manual final",
          ]),
          cards("Por que entregar em partes?", [
            "Achar erros cedo",
            "Trabalhar mais",
            "Esconder atrasos",
          ]),
          list("Qual é uma boa primeira entrega?", [
            "Cadastrar e listar pacientes",
            "O sistema inteiro de uma vez",
            "Só o logotipo da clínica",
          ]),
          list("Para que serve o Git no projeto?", [
            "Guardar versões e trabalhar junto",
            "Criar as telas com o mouse",
            "Ligar o banco de dados ao Python",
          ]),
          list("Como dividir o grupo?", [
            "Cada um com uma parte e revisões",
            "Todos no mesmo arquivo e hora",
            "Só um programa, os outros olham",
          ]),
          list("Qual organização de arquivos ajuda?", [
            "modelos.py, telas.py, banco.py",
            "parte1.py, parte2.py, parte3.py",
            "tudo em um só main.py",
          ]),
          list("Um requisito mudou no meio. O que fazer?", [
            "Rever o plano com o cliente",
            "Ignorar e seguir o plano antigo",
            "Apagar o projeto e recomeçar",
          ]),
          list("O que mostrar ao cliente cedo?", [
            "Um protótipo das telas",
            "O código-fonte completo",
            "O traceback dos erros",
          ]),
          list("Como saber que uma tarefa acabou?", [
            "Funciona, foi testada e revisada",
            "O código foi todo digitado",
            "O dia de trabalho terminou",
          ]),
          list("O que anotar ao achar um erro?", [
            "Como repetir o erro",
            "O nome de quem errou",
            "Só a hora do erro",
          ]),
        ],
      },
    ],
  },
  {
    title: "Unidade 20 · Consultório médico: código e testes",
    description: "Aulas 69 a 76",
    goal: "Programar as classes, a tela e testar o sistema.",
    lessons: [
      {
        title: "Pessoa, paciente e médico",
        summary: [
          "A mãe guarda o que é comum. As filhas acrescentam.",
          "super().__init__(nome) evita repetir.",
          "__str__ facilita a listagem.",
        ],
        questions: [
          cards(
            'O que aparece na tela?\nclass Pessoa:\n    def __init__(self, nome):\n        self.nome = nome\nclass Medico(Pessoa):\n    def __init__(self, nome, esp):\n        super().__init__(nome)\n        self.esp = esp\n    def __str__(self):\n        n = self.nome\n        return f"{n} ({self.esp})"\n\nprint(Medico("Rui", "Pediatra"))',
            ["Rui (Pediatra)", "Rui", "Medico"],
          ),
          cards(
            'Complete o código.\nclass Pessoa:\n    def __init__(self, nome):\n        self.nome = nome\nclass Paciente(______):\n    pass\n\nprint(Paciente("Ana").nome)',
            ["Pessoa", "Medico", "self"],
          ),
          cards(
            'O que aparece na tela?\nclass Paciente:\n    def __init__(self, n, conv=None):\n        self.n = n\n        self.conv = conv\n    def tipo(self):\n        if self.conv:\n            return self.conv\n        return "Particular"\n\nprint(Paciente("Ana").tipo())',
            ["Particular", "None", "Ana"],
          ),
          cards(
            'E com Paciente("Ana", "SaúdeX")?\nif self.conv:\n    return self.conv\nreturn "Particular"',
            ["SaúdeX", "Particular", "None"],
          ),
          cards("Onde pôr o telefone, que os dois têm?", [
            "Em Pessoa",
            "Em Medico",
            "Em Consulta",
          ]),
          cards("Telefone deve ser guardado como quê?", [
            "Texto",
            "Número inteiro",
            "Lista de letras",
          ]),
          list("Nome vazio não pode. O que fazer no __init__?", [
            "raise ValueError",
            "print e continuar",
            "pass",
          ]),
          cards(
            'Qual erro aparece?\nclass Pessoa:\n    def __init__(self, nome):\n        if not nome:\n            raise ValueError("Vazio")\n        self.nome = nome\n\nPessoa("")',
            ["ValueError", "TypeError", "NameError"],
          ),
          cards('O que faz not nome quando nome é ""?', [
            "Dá True",
            "Dá False",
            "Dá erro",
          ]),
          list("Quantas vezes o atributo nome deve ser escrito nas classes?", [
            "Uma, na mãe",
            "Uma em cada filha",
            "Nenhuma",
          ]),
        ],
      },
      {
        title: "Consulta e agenda",
        summary: [
          "Agenda tem uma lista de consultas.",
          "Antes de marcar, percorre a lista e compara médico, data e hora.",
          "Se houver conflito, lança uma exceção.",
        ],
        questions: [
          list("Onde ficam as consultas marcadas?", [
            "Em uma lista da Agenda",
            "Em cada paciente",
            "No título da janela",
          ]),
          cards(
            'O que aparece na tela?\nclass Agenda:\n    def __init__(self):\n        self.h = []\n    def livre(self, hora):\n        return hora not in self.h\n    def marcar(self, hora):\n        if self.livre(hora):\n            self.h.append(hora)\n            return "ok"\n        return "ocupado"\n\na = Agenda()\na.marcar("9h")\nprint(a.marcar("9h"))',
            ["ocupado", "ok", "9h"],
          ),
          cards(
            'E se a última linha fosse a.marcar("10h")?\na.marcar("9h")\nprint(a.marcar("10h"))',
            ["ok", "ocupado", "10h"],
          ),
          list("O que precisa ser igual para haver conflito?", [
            "Médico, data e hora",
            "Só o nome do paciente",
            "Só o nome do médico",
          ]),
          cards(
            'Qual erro aparece?\nclass Agenda:\n    def __init__(self):\n        self.h = ["9h"]\n    def marcar(self, x):\n        if x in self.h:\n            raise ValueError("Ocupado")\n        self.h.append(x)\n\nAgenda().marcar("9h")',
            ["ValueError", "IndexError", "KeyError"],
          ),
          cards(
            'O que aparece na tela?\nclass Consulta:\n    def __init__(self):\n        self.st = "marcada"\n    def cancelar(self):\n        self.st = "cancelada"\n\nc = Consulta()\nc.cancelar()\nprint(c.st)',
            ["cancelada", "marcada", "None"],
          ),
          list("Por que marcar como cancelada em vez de apagar?", [
            "Guarda o histórico",
            "Ocupa mais espaço",
            "O Python não apaga",
          ]),
          cards(
            'O que aparece na tela?\nc = [("Ana", "8h"), ("Leo", "9h"),\n     ("Bia", "8h")]\nfor p, h in c:\n    if h == "8h":\n        print(p)',
            ["Ana, Bia", "Leo", "8h, 8h"],
          ),
          cards("Qual módulo usar para a data da consulta?", [
            "datetime",
            "random",
            "math",
          ]),
          cards(
            "O que aparece na tela?\nfrom datetime import date\na = date(2027, 3, 10)\nb = date(2027, 3, 5)\nprint(b < a)",
            ["True", "False", "5"],
          ),
        ],
      },
      {
        title: "A tela do consultório",
        summary: [
          "Formulário com grid: rótulo e caixa. Botão chama o método agendar.",
          "O método lê, tenta marcar e avisa.",
          "Atualize a lista depois de cada mudança.",
        ],
        questions: [
          cards("Qual layout combina com o formulário?", [
            "grid",
            "place com contas",
            "Nenhum",
          ]),
          cards("O que o método agendar faz primeiro?", [
            "Lê as caixas",
            "Mostra sucesso",
            "Fecha a janela",
          ]),
          list("A agenda lançou ValueError. O que a tela faz?", [
            "Mostra a mensagem do erro",
            "Fecha o programa na hora",
            "Marca a consulta assim mesmo",
          ]),
          list("O que fazer depois de salvar com sucesso?", [
            "Limpar as caixas e atualizar a lista",
            "Abrir outra janela igual a esta",
            "Reiniciar o programa inteiro",
          ]),
          list("Como escolher o médico sem digitar errado?", [
            "Combobox com os nomes",
            "Entry sem conferência",
            "Label com o nome",
          ]),
          cards("Qual componente mostra as consultas em colunas?", [
            "Treeview",
            "Entry",
            "Button",
          ]),
          list("Falta preencher o nome. O que mostrar?", [
            "Aviso dizendo o que falta",
            "O traceback do Python",
            "Nenhuma mensagem",
          ]),
          list("Onde NÃO deve ficar a regra de conflito?", [
            "No botão",
            "Na Agenda",
            "Na classe de lógica",
          ]),
          list("Botão Excluir: o que pedir antes?", [
            "Confirmação",
            "A cor preferida",
            "O CRM do paciente",
          ]),
          cards(
            'O que aparece na tela?\nimport tkinter as tk\nj = tk.Tk()\nl = tk.Listbox(j)\nfor p in ["Ana", "Leo", "Bia"]:\n    l.insert("end", p)\nl.delete(0)\nprint(l.get(0))',
            ["Leo", "Ana", "Bia"],
          ),
        ],
      },
      {
        title: "Teste de software",
        summary: [
          "Testar é procurar erros antes do usuário.",
          "Teste de unidade: uma função ou método por vez. assert confere.",
          "Teste o normal, o limite e o errado.",
        ],
        questions: [
          list("O que é teste de unidade?", [
            "Testa uma parte pequena",
            "Testa o sistema inteiro",
            "Testa o computador",
          ]),
          list("O que faz o assert?", [
            "Dá erro se a condição for falsa",
            "Mostra a condição na tela",
            "Corrige o código sozinho",
          ]),
          cards(
            "Qual erro aparece?\ndef soma(a, b):\n    return a - b\n\nassert soma(2, 2) == 4",
            ["AssertionError", "ValueError", "TypeError"],
          ),
          cards(
            'O que aparece na tela?\ndef soma(a, b):\n    return a + b\n\nassert soma(2, 2) == 4\nprint("Passou")',
            ["Passou", "4", "True"],
          ),
          cards('Quais valores testar em "nota de 0 a 10"?', [
            "0, 10, -1 e 11",
            "Só 5",
            "Só 7 e 8",
          ]),
          cards("Qual módulo de testes vem com o Python?", [
            "unittest",
            "pytestador",
            "random",
          ]),
          cards("Como deve começar o nome do teste no unittest?", [
            "test_",
            "check",
            "verifica",
          ]),
          list("O que confere self.assertEqual(a, b)?", [
            "Se a e b são iguais",
            "Se a é maior que b",
            "Se b já existe",
          ]),
          list("O que testar na Agenda?", [
            "Horário livre e horário ocupado",
            "Só o horário livre da manhã",
            "Só o nome do paciente",
          ]),
          list("Achou um erro e corrigiu. O que fazer com o teste?", [
            "Guardar para o futuro",
            "Apagar",
            "Mudar para passar sempre",
          ]),
        ],
      },
      {
        title: "Testar o sistema completo",
        summary: [
          "Teste de integração: as partes juntas. De aceitação: o cliente confere.",
          "Siga os casos de uso, um por um.",
          "Depurar: achar a causa com print ou com o depurador do editor.",
        ],
        questions: [
          list("O que é teste de integração?", [
            "Partes funcionando juntas",
            "Uma função sozinha",
            "Velocidade da internet",
          ]),
          list("Quem faz o teste de aceitação?", [
            "O cliente ou usuário",
            "O compilador da linguagem",
            "O concorrente",
          ]),
          list("De onde tirar os roteiros de teste?", [
            "Dos casos de uso",
            "Da cor da tela",
            "Do nome dos arquivos",
          ]),
          list("O que é depurar (debug)?", [
            "Achar e corrigir a causa do erro",
            "Apagar o programa com defeito",
            "Traduzir o código para inglês",
          ]),
          list("O que é um breakpoint?", [
            "Ponto onde o programa pausa",
            "Fim do arquivo de código",
            "Erro que não tem solução",
          ]),
          list("O erro só ocorre com nome acentuado. O que registrar?", [
            "Os passos e o dado usado",
            'Só "não funciona"',
            "Quem estava na sala",
          ]),
          list("Qual teste cobre um fluxo alternativo?", [
            "Marcar em horário ocupado",
            "Marcar em horário livre",
            "Abrir a janela",
          ]),
          list("Corrigiu uma parte e outra quebrou. O que evita isso?", [
            "Rodar todos os testes de novo",
            "Nunca mais corrigir nada",
            "Trocar de linguagem agora",
          ]),
          list("Usar dados reais de pacientes no teste é certo?", [
            "Não, use dados fictícios",
            "Sim, fica mais real",
            "Sim, sem avisar",
          ]),
          list("O que entregar com o sistema?", [
            "Programa, instruções e testes",
            "Só o ícone",
            "Só o código sem explicação",
          ]),
        ],
      },
    ],
  },
  {
    title: "Unidade 21 · Python com PostgreSQL",
    description: "Aulas 77 a 80",
    goal: "Guardar e consultar dados do sistema no banco.",
    lessons: [
      {
        title: "PostgreSQL e o driver",
        summary: [
          "PostgreSQL: banco relacional, livre e robusto. Porta padrão: 5432. Tela: pgAdmin.",
          "O Python fala com ele por um driver: psycopg.",
          'Instalar: pip install "psycopg[binary]". A versão antiga é o psycopg2.',
        ],
        questions: [
          list("O que é o PostgreSQL?", [
            "Banco de dados relacional",
            "Editor de código",
            "Biblioteca de janelas",
          ]),
          cards("Qual é a porta padrão do PostgreSQL?", ["5432", "3306", "80"]),
          list("Para que serve o pgAdmin?", [
            "Administrar o banco com telas",
            "Criar janelas em Python",
            "Editar fotos",
          ]),
          list("O que é o psycopg?", [
            "Driver que liga Python ao banco",
            "Vírus que ataca o banco",
            "Tipo de lista do Python",
          ]),
          cards("Como se instala uma biblioteca de fora?", [
            "Com o pip",
            "Com o print",
            "Com o input",
          ]),
          list("Por que guardar no banco e não em uma lista?", [
            "A lista some ao fechar o programa",
            "A lista não aceita guardar texto",
            "O banco deixa a tela colorida",
          ]),
          list("Quais dados a conexão pede?", [
            "Host, banco, usuário e senha",
            "Nome, idade, cidade e estado",
            "Classe, objeto e método",
          ]),
          list("Onde não se deve deixar a senha do banco?", [
            "Escrita no código do GitHub",
            "Em variável de ambiente",
            "Em arquivo fora do Git",
          ]),
          list('"connection refused" quer dizer o quê, em geral?', [
            "O banco não está ligado ou a porta está errada",
            "A tabela existe, mas está sem nenhuma linha",
            "O Python instalado é novo demais para o banco",
          ]),
          list("SERIAL no PostgreSQL faz o quê?", [
            "Gera o número do id sozinho",
            "Apaga as linhas em série",
            "Repete a tabela inteira",
          ]),
        ],
      },
      {
        title: "Conectar e criar tabelas",
        summary: [
          "with psycopg.connect(dados) as con: abre e, no fim, confirma e fecha.",
          'con.execute("SQL") envia o comando.',
          "CREATE TABLE IF NOT EXISTS evita erro na segunda vez.",
        ],
        questions: [
          list("Qual comando abre a conexão?", [
            "psycopg.connect(...)",
            "psycopg.open(...)",
            "psycopg.start(...)",
          ]),
          list("O que o with faz com a conexão?", [
            "Confirma e fecha no fim",
            "Repete a conexão três vezes",
            "Esconde a senha digitada",
          ]),
          list("O que con.execute() faz?", [
            "Envia um comando SQL",
            "Executa um arquivo .exe",
            "Fecha o banco",
          ]),
          cards(
            'O que aparece na tela?\nimport psycopg\nwith psycopg.connect(dados) as con:\n    r = con.execute("SELECT 2 + 3")\n    print(r.fetchone()[0])',
            ["5", "2 + 3", "None"],
          ),
          list("Para que serve IF NOT EXISTS?", [
            "Criar só se ainda não existe",
            "Apagar a tabela se já existe",
            "Copiar a tabela já existente",
          ]),
          cards("Qual tipo usar para o nome?", [
            "VARCHAR(100)",
            "INTEGER",
            "DATE",
          ]),
          cards("Qual tipo usar para a data da consulta?", [
            "DATE",
            "VARCHAR(2)",
            "BOOLEAN",
          ]),
          cards(
            'Complete o código.\nimport psycopg\nwith psycopg.______(dados) as con:\n    print("Conectou")',
            ["connect", "print", "class"],
          ),
          list("Onde pôr o try em volta da conexão ajuda?", [
            "Para avisar se o banco não responder",
            "Para deixar a conexão mais rápida",
            "Para criar a tabela sozinho",
          ]),
          list("A tabela já existe e o CREATE TABLE simples dá o quê?", [
            "Erro",
            "Uma segunda tabela",
            "Uma tabela vazia",
          ]),
        ],
      },
      {
        title: "Inserir com segurança",
        summary: [
          "Use %s no lugar dos valores e passe uma tupla.",
          "Nunca monte o SQL com f-string: abre a porta para injeção de SQL.",
          "Sem o with, é preciso con.commit() para gravar.",
        ],
        questions: [
          cards("Qual marca o lugar do valor no psycopg?", [
            "%s",
            "{x}",
            "$valor$",
          ]),
          list("Qual forma é segura?", [
            'execute("... VALUES (%s)", (nome,))',
            "execute(f\"... VALUES ('{nome}')\")",
            'execute("... VALUES (" + nome + ")")',
          ]),
          list("O que é injeção de SQL?", [
            "Texto digitado vira comando no banco",
            "Vacina que protege o banco",
            "Comando SQL longo demais",
          ]),
          list("Por que há uma vírgula em (nome,)?", [
            "Para ser uma tupla de um item",
            "Por um erro de digitação",
            "Para separar do ponto final",
          ]),
          list("O que o commit() faz?", [
            "Grava as mudanças",
            "Desfaz as mudanças",
            "Fecha a janela",
          ]),
          cards("Inseriu e o dado sumiu depois. O que pode ter faltado?", [
            "O commit",
            "O SELECT",
            "O import",
          ]),
          cards(
            'O que aparece na tela?\nimport psycopg\nwith psycopg.connect(dados) as con:\n    con.execute(\n      "CREATE TEMP TABLE p (n TEXT)")\n    q = "INSERT INTO p VALUES (%s)"\n    con.execute(q, ("Ana",))\n    con.execute(q, ("Leo",))\n    r = con.execute(\n      "SELECT COUNT(*) FROM p")\n    print(r.fetchone()[0])',
            ["2", "1", "Ana"],
          ),
          cards("Dois campos no INSERT. Quantos %s?", ["2", "1", "3"]),
          list("O texto D'Ávila com %s funciona?", [
            "Sim, o driver cuida das aspas",
            "Não, o apóstrofo sempre dá erro",
            "Só se eu tirar o acento antes",
          ]),
          list("Deu erro no meio do with. O que ocorre com as mudanças?", [
            "São desfeitas",
            "São gravadas pela metade",
            "São gravadas duas vezes",
          ]),
        ],
      },
      {
        title: "Consultar, atualizar e excluir",
        summary: [
          "fetchall(): lista de tuplas. fetchone(): uma linha ou None.",
          "UPDATE e DELETE sempre com WHERE.",
          "rowcount diz quantas linhas mudaram.",
        ],
        questions: [
          list("O que o fetchall() devolve?", [
            "Uma lista de tuplas",
            "Um texto com tudo junto",
            "O número de linhas",
          ]),
          cards("O que o fetchone() devolve se não achar nada?", [
            "None",
            "0",
            "Erro",
          ]),
          cards(
            'O que aparece na tela?\nimport psycopg\nwith psycopg.connect(dados) as con:\n    con.execute(\n      "CREATE TEMP TABLE m (n TEXT)")\n    con.execute(\n    "INSERT INTO m VALUES (\'Lu\'),(\'Bo\')")\n    r = con.execute(\n      "SELECT n FROM m ORDER BY n")\n    for linha in r.fetchall():\n        print(linha[0])',
            ["Bo, Lu", "Lu, Bo", "n, n"],
          ),
          list(
            "Por que usar linha[0]?\nfor linha in r.fetchall():\n    print(linha[0])",
            ["Cada linha é uma tupla", "A linha está vazia", "O 0 é o id"],
          ),
          cards(
            'O que aparece na tela?\nimport psycopg\nwith psycopg.connect(dados) as con:\n    con.execute(\n      "CREATE TEMP TABLE c (h INT)")\n    con.execute(\n    "INSERT INTO c VALUES (8),(9),(10)")\n    r = con.execute(\n      "DELETE FROM c WHERE h > 8")\n    print(r.rowcount)',
            ["2", "1", "3"],
          ),
          list("O que ocorre no UPDATE sem WHERE?", [
            "Muda todas as linhas",
            "Não muda nada",
            "Muda a primeira",
          ]),
          cards(
            'O que aparece na tela?\nimport psycopg\nwith psycopg.connect(dados) as con:\n    con.execute(\n      "CREATE TEMP TABLE t (s TEXT)")\n    con.execute(\n    "INSERT INTO t VALUES (\'marcada\')")\n    con.execute(\n      "UPDATE t SET s = \'feita\'")\n    r = con.execute("SELECT s FROM t")\n    print(r.fetchone()[0])',
            ["feita", "marcada", "s"],
          ),
          list("O que é CRUD?", [
            "Criar, ler, atualizar e excluir",
            "Conectar, rodar, usar e desligar",
            "Um tipo de tabela",
          ]),
          cards("Na sigla CRUD, qual comando SQL é o R?", [
            "SELECT",
            "DELETE",
            "UPDATE",
          ]),
          cards("Achou None e tentou None[0]. Qual erro?", [
            "TypeError",
            "KeyError",
            "IndexError",
          ]),
        ],
      },
      {
        title: "Ligar o banco ao consultório",
        summary: [
          "Uma classe cuida do banco: PacienteDAO, com salvar, listar e excluir.",
          "Tela chama a lógica, a lógica chama o DAO.",
          "Linha do banco vira objeto: Paciente(*linha).",
        ],
        questions: [
          list("O que é um DAO?", [
            "Classe que cuida do acesso ao banco",
            "Janela de cadastro do paciente",
            "Tipo de exceção do banco",
          ]),
          list("Qual é o caminho certo?", [
            "Tela, lógica, DAO, banco",
            "Banco, tela, DAO, lógica",
            "DAO, tela, banco, lógica",
          ]),
          list("Por que não pôr SQL dentro do botão?", [
            "Mistura tela com banco",
            "O botão não aceita texto",
            "O SQL fica lento",
          ]),
          cards(
            'O que aparece na tela?\nclass Paciente:\n    def __init__(self, id, nome):\n        self.id = id\n        self.nome = nome\n\nlinha = (7, "Ana")\np = Paciente(*linha)\nprint(p.nome)',
            ["Ana", "7", "linha"],
          ),
          list("O que o * faz em Paciente(*linha)?", [
            "Abre a tupla em argumentos",
            "Multiplica por linha",
            "Cria uma lista",
          ]),
          cards("Trocar o PostgreSQL por outro banco. Onde mexer mais?", [
            "No DAO",
            "Na tela",
            "Em tudo",
          ]),
          list(
            "Tabela consulta aponta para paciente. Como se chama essa coluna?",
            ["Chave estrangeira", "Chave primária", "Construtor"],
          ),
          cards("Listar consultas com o nome do paciente pede o quê no SQL?", [
            "JOIN",
            "DROP",
            "COMMIT",
          ]),
          list("O banco pode impedir dois horários iguais do mesmo médico?", [
            "Sim, com UNIQUE nas colunas",
            "Não, só o Python pode",
            "Não, nem os dois juntos",
          ]),
          list("O que fazer para não perder os dados do consultório?", [
            "Backup com frequência",
            "Print da tela",
            "Decorar os nomes",
          ]),
        ],
      },
      {
        title: "Revisão geral",
        summary: [
          "POO: classe, objeto, herança, encapsulamento, polimorfismo.",
          "Python: if, for, while, def, listas, dicionários, exceções.",
          "Projeto: requisitos, classes, tela, testes e banco.",
        ],
        questions: [
          cards("Qual método roda ao criar o objeto?", [
            "__init__",
            "__str__",
            "mainloop",
          ]),
          cards("Qual palavra chama a versão da mãe?", [
            "super()",
            "self",
            "global",
          ]),
          cards(
            "O que aparece na tela?\nclass A:\n    def f(self):\n        return 1\nclass B(A):\n    def f(self):\n        return super().f() + 1\n\nprint(B().f())",
            ["2", "1", "11"],
          ),
          cards(
            "O que aparece na tela?\np = [x for x in range(6) if x % 2 == 0]\nprint(p)",
            ["[0, 2, 4]", "[2, 4, 6]", "[1, 3, 5]"],
          ),
          cards(
            'O que aparece na tela?\ntry:\n    print({"a": 1}["b"])\nexcept KeyError:\n    print("sem chave")',
            ["sem chave", "1", "b"],
          ),
          cards("Qual estrutura não muda depois de criada?", [
            "Tupla",
            "Lista",
            "Dicionário",
          ]),
          cards("Qual laço usar com uma lista?", ["for", "while True", "if"]),
          cards("O que liga o botão ao método?", ["command", "pack", "title"]),
          list("O que evita injeção de SQL?", [
            "Usar %s com tupla",
            "Usar f-string",
            "Usar letra maiúscula",
          ]),
          cards("O que confere um resultado no teste?", [
            "assert",
            "input",
            "pass",
          ]),
        ],
      },
    ],
  },
];
