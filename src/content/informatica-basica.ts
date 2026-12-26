// Course content. The first answer of each question is the correct one;
// buildOptions() mixes the order before saving.

type Question = {
  type: "SELECT" | "ASSIST";
  question: string;
  answers: [string, string, string];
  images?: [string, string, string];
};

type Lesson = { title: string; questions: Question[] };
type Unit = { title: string; description: string; lessons: Lesson[] };

// Short answers, shown as cards side by side
const cards = (
  question: string,
  answers: [string, string, string],
  images?: [string, string, string],
): Question => ({ type: "SELECT", question, answers, images });

// Longer answers, shown as a list
const list = (
  question: string,
  answers: [string, string, string],
): Question => ({ type: "ASSIST", question, answers });

const icon = (name: string) => `/informatica/${name}.svg`;

export const course = {
  title: "Informática Básica",
  imageSrc: icon("curso"),
};

// Follows the class schedule: units 1 to 8 prepare for AV1, 9 to 15 for AV2.
export const units: Unit[] = [
  {
    title: "Unidade 1 · Introdução à informática",
    description: "Aulas 2 e 3 · AV1",
    lessons: [
      {
        title: "Evolução dos computadores e da Web",
        questions: [
          list("O que é informática?", [
            "O tratamento da informação por meio de computadores",
            "O conserto de aparelhos elétricos em geral",
            "A fabricação de cabos e de peças de metal",
          ]),
          list("O que mudou nos computadores com o passar do tempo?", [
            "Ficaram menores e mais rápidos",
            "Ficaram bem maiores e mais lentos",
            "Deixaram de usar eletricidade",
          ]),
          cards("Qual fase da Web tinha páginas quase só para leitura?", [
            "Web 1.0",
            "Web 2.0",
            "Web 3.0",
          ]),
          cards("Qual fase da Web ficou marcada pelas redes sociais?", [
            "Web 2.0",
            "Web 1.0",
            "Web 3.0",
          ]),
          list("Qual ideia costuma ser ligada à Web 3.0?", [
            "Dados conectados e mais controle para o usuário",
            "Páginas fixas, sem nenhuma participação",
            "Internet apenas por linha de telefone",
          ]),
          cards("Qual empresa criou o Windows?", [
            "Microsoft",
            "Apple",
            "Google",
          ]),
        ],
      },
      {
        title: "Hardware e software",
        questions: [
          list("O que é hardware?", [
            "A parte física do computador",
            "Os programas instalados no computador",
            "A conexão com a internet",
          ]),
          cards("Qual destes é um software?", [
            "Navegador",
            "Teclado",
            "Monitor",
          ]),
          list("Qual peça executa as instruções dos programas?", [
            "O processador (CPU)",
            "A fonte de energia",
            "O monitor que fica ligado a ele",
          ]),
          list("O que a memória RAM guarda?", [
            "Os dados em uso naquele momento",
            "Os arquivos após desligar o computador",
            "As folhas que estão na impressora",
          ]),
          list("Onde seu projeto fica guardado ao desligar o computador?", [
            "No SSD ou no HD",
            "Na memória RAM, que é temporária",
            "No processador",
          ]),
          list("O Windows e o LibreOffice são exemplos de quê?", [
            "De software",
            "De hardware",
            "De periférico",
          ]),
        ],
      },
      {
        title: "Entrada e saída",
        questions: [
          cards(
            "Qual destes você usa para digitar?",
            ["Teclado", "Impressora", "Caixa de som"],
            [icon("teclado"), icon("impressora"), icon("caixa-de-som")],
          ),
          cards(
            "Qual destes é um dispositivo de entrada?",
            ["Microfone", "Caixa de som", "Impressora"],
            [icon("microfone"), icon("caixa-de-som"), icon("impressora")],
          ),
          cards(
            "Qual destes é um dispositivo de saída?",
            ["Monitor", "Mouse", "Teclado"],
            [icon("monitor"), icon("mouse"), icon("teclado")],
          ),
          cards(
            "Qual destes captura a sua imagem em vídeo?",
            ["Webcam", "Monitor", "Impressora"],
            [icon("webcam"), icon("monitor"), icon("impressora")],
          ),
          list("O que é um periférico?", [
            "Um aparelho ligado ao computador",
            "Um programa que já vem junto com o Windows",
            "Um site que guarda arquivos",
          ]),
          list("Por que a tela sensível ao toque é de entrada e de saída?", [
            "Porque mostra a imagem e recebe o toque",
            "Porque funciona com ou sem energia",
            "Porque pode ser usada em pé ou deitada na mesa",
          ]),
        ],
      },
    ],
  },
  {
    title: "Unidade 2 · Windows",
    description: "Aula 4 · AV1",
    lessons: [
      {
        title: "Área de trabalho",
        questions: [
          list("O que faz o sistema operacional?", [
            "Controla o computador e os programas",
            "Protege o computador contra quedas",
            "Conserta sozinho as peças que têm defeito",
          ]),
          list("Para que serve o menu Iniciar?", [
            "Encontrar e abrir programas",
            "Aumentar a memória RAM do computador",
            "Limpar a tela do monitor",
          ]),
          list("O que a barra de tarefas mostra?", [
            "Os programas abertos e fixados",
            "Os arquivos que foram apagados",
            "As peças do computador",
          ]),
          list("Onde ficam o relógio, o volume e a rede?", [
            "Na área de notificações",
            "No menu que abre com o botão direito",
            "No plano de fundo",
          ]),
          list("O que é um atalho na área de trabalho?", [
            "Um ícone que abre algo guardado em outro lugar",
            "Uma cópia completa do programa, com todos os arquivos",
            "Uma tecla que desliga o computador",
          ]),
          list("Como trocar a imagem do fundo da área de trabalho?", [
            "Botão direito no fundo e depois Personalizar",
            "Botão direito na Lixeira e depois Esvaziar",
            "Dois cliques no relógio da barra",
          ]),
        ],
      },
      {
        title: "Janelas e atalhos",
        questions: [
          cards("Qual botão fecha uma janela?", ["X", "–", "□"]),
          list("O que acontece ao minimizar uma janela?", [
            "Ela sai da tela, mas continua aberta",
            "Ela fecha e perde o que foi feito",
            "Ela passa a ocupar a tela inteira",
          ]),
          cards("Qual atalho alterna entre as janelas abertas?", [
            "Alt + Tab",
            "Ctrl + C",
            "Shift + A",
          ]),
          cards("Qual atalho abre o Explorador de Arquivos?", [
            "Windows + E",
            "Windows + L",
            "Windows + D",
          ]),
          list("O que faz o atalho Windows + D?", [
            "Mostra a área de trabalho",
            "Apaga o arquivo selecionado",
            "Desliga o computador",
          ]),
          list("Um programa travou. O que tentar primeiro?", [
            "Esperar e fechar pelo Gerenciador de Tarefas",
            "Puxar o cabo de energia direto da tomada da parede",
            "Formatar o computador",
          ]),
        ],
      },
    ],
  },
  {
    title: "Unidade 3 · Arquivos e programas do Windows",
    description: "Aulas 5 a 8 · AV1",
    lessons: [
      {
        title: "Arquivos e pastas",
        questions: [
          list("Para que serve o Explorador de Arquivos?", [
            "Ver e organizar arquivos e pastas",
            "Pesquisar páginas e imagens na internet",
            "Editar fotos e vídeos",
          ]),
          list("Qual é a diferença entre recortar e copiar?", [
            "Recortar tira do lugar original; copiar mantém",
            "Copiar tira do lugar original; recortar mantém",
            "Recortar serve para fotos; copiar, para textos",
          ]),
          cards("Qual tecla renomeia o arquivo selecionado?", [
            "F2",
            "F5",
            "Esc",
          ]),
          cards("Qual atalho cria uma nova pasta?", [
            "Ctrl + Shift + N",
            "Ctrl + C",
            "Alt + F4",
          ]),
          list("Você apagou um trabalho sem querer. O que fazer?", [
            "Procurar na Lixeira e restaurar",
            "Esvaziar a Lixeira e abrir de novo",
            "Reiniciar o monitor",
          ]),
          list("Como selecionar vários arquivos que não estão juntos?", [
            "Clicando neles com a tecla Ctrl pressionada",
            "Clicando neles com a tecla Esc pressionada",
            "Dando dois cliques em cada um deles",
          ]),
        ],
      },
      {
        title: "Extensões e diretórios",
        questions: [
          list("No arquivo index.html, o que é o .html?", [
            "A extensão, que indica o tipo",
            "O tamanho do arquivo",
            "A pasta do computador onde ele está",
          ]),
          cards("Qual destes arquivos é uma imagem?", [
            "logo.png",
            "musica.mp3",
            "dados.txt",
          ]),
          cards("Qual destes arquivos é um vídeo?", [
            "aula.mp4",
            "aula.txt",
            "aula.jpg",
          ]),
          cards("Qual extensão é de um programa do Windows?", [
            ".exe",
            ".jpg",
            ".mp3",
          ]),
          list("No caminho C:\\Projetos\\Site, o que é Site?", [
            "Uma pasta dentro de Projetos",
            "Uma pasta que contém Projetos",
            "O nome do disco",
          ]),
          list("O que acontece se você apagar a extensão de um arquivo?", [
            "O Windows pode não saber como abri-lo",
            "O arquivo fica mais leve e rápido",
            "O arquivo vai sozinho para a sua conta na nuvem",
          ]),
        ],
      },
      {
        title: "Programas do Windows",
        questions: [
          list("Para que serve o Bloco de Notas?", [
            "Escrever textos simples, sem formatação",
            "Criar apresentações com slides e efeitos",
            "Fazer planilhas com gráficos",
          ]),
          cards("Qual programa é usado para desenhar?", [
            "Paint",
            "Calculadora",
            "Bloco de Notas",
          ]),
          cards("Qual programa toca músicas e vídeos?", [
            "Windows Media Player",
            "Bloco de Notas",
            "Calculadora",
          ]),
          list(
            "O Windows Live Movie Maker foi descontinuado. Para que servia?",
            ["Editar vídeos", "Enviar e-mails", "Proteger contra vírus"],
          ),
          list("O teclado quebrou e você precisa digitar. O que usar?", [
            "O Teclado Virtual",
            "O Paint",
            "O Gerenciador de Tarefas",
          ]),
          list("Por que criar contas de usuário separadas no computador?", [
            "Para cada pessoa ter seus arquivos e ajustes",
            "Para a internet ficar mais rápida",
            "Para o computador gastar menos energia",
          ]),
        ],
      },
    ],
  },
  {
    title: "Unidade 4 · Writer: criar e formatar",
    description: "Aulas 9 a 13 · AV1",
    lessons: [
      {
        title: "Formatação de texto",
        questions: [
          list("O que é o LibreOffice Writer?", [
            "Um editor de textos gratuito",
            "Um editor de planilhas que é pago",
            "Um navegador de internet",
          ]),
          list("Onde ficam os botões de negrito, itálico e fonte?", [
            "Na barra de formatação",
            "Na barra de tarefas do Windows",
            "Na barra de rolagem",
          ]),
          list("O que deve ser feito antes de mudar a cor de um trecho?", [
            "Selecionar o trecho",
            "Exportar o texto como PDF",
            "Fechar o documento",
          ]),
          list("Para apresentar um passo a passo, qual lista é melhor?", [
            "Lista numerada",
            "Lista com marcadores",
            "Texto em uma linha só",
          ]),
          list("O que é o recuo de um parágrafo?", [
            "A distância entre o texto e a margem",
            "A distância que existe entre duas letras",
            "O tamanho da letra do título",
          ]),
          list("O que faz a ferramenta Clonar formatação (pincel)?", [
            "Copia o estilo de um trecho para outro",
            "Pinta o fundo da página com a cor escolhida",
            "Apaga todo o texto selecionado",
          ]),
        ],
      },
      {
        title: "Salvar, abrir e exportar",
        questions: [
          cards("Qual é a extensão padrão do Writer?", [
            ".odt",
            ".ods",
            ".odp",
          ]),
          cards("Qual atalho salva o documento?", [
            "Ctrl + S",
            "Ctrl + V",
            "Ctrl + Z",
          ]),
          list("Quando usar Salvar como?", [
            "Para criar uma cópia com outro nome ou formato",
            "Para apagar a versão antiga do arquivo",
            "Para imprimir o mesmo documento mais de uma vez",
          ]),
          list("Por que exportar um trabalho como PDF?", [
            "Para manter a aparência em outros aparelhos",
            "Para que qualquer pessoa edite com facilidade",
            "Para corrigir os erros de português",
          ]),
          cards("Qual atalho abre Localizar e substituir?", [
            "Ctrl + H",
            "Ctrl + P",
            "Ctrl + C",
          ]),
          list("Você escreveu o nome do cliente errado 20 vezes. O que usar?", [
            "Localizar e substituir",
            "Verificação ortográfica",
            "Nota de rodapé",
          ]),
        ],
      },
      {
        title: "Colunas, tabelas e figuras",
        questions: [
          list("Onde é comum ver texto dividido em colunas?", [
            "Em jornais e revistas",
            "Em mensagens de celular",
            "Em senhas de banco",
          ]),
          list("Em uma tabela, o que é uma célula?", [
            "O encontro de uma linha com uma coluna",
            "A borda que fica em volta da tabela",
            "O título que fica acima da tabela",
          ]),
          list("Quando a tabela é melhor que um parágrafo?", [
            "Para comparar dados lado a lado",
            "Para contar uma história",
            "Para escrever a sua opinião sobre algo",
          ]),
          list("Para que serve a legenda de uma imagem?", [
            "Identificar e explicar a figura",
            "Diminuir o tamanho do arquivo",
            "Aumentar a qualidade e o brilho da figura",
          ]),
          list("O que é um hiperlink no documento?", [
            "Um trecho clicável que leva a outro lugar",
            "Um trecho apagado que pode voltar",
            "Um trecho escrito só com letras maiúsculas",
          ]),
          list("Qual caminho coloca uma foto do computador no texto?", [
            "Menu Inserir e depois Figura",
            "Menu Arquivo e depois Imprimir",
            "Menu Editar e depois Desfazer",
          ]),
        ],
      },
    ],
  },
  {
    title: "Unidade 5 · Writer: páginas, ABNT e mala direta",
    description: "Aulas 14 a 20 · AV1",
    lessons: [
      {
        title: "Organização das páginas",
        questions: [
          list("Como começar o próximo capítulo em uma nova página?", [
            "Inserindo uma quebra de página",
            "Apertando Enter até a página acabar",
            "Aumentando o tamanho da letra",
          ]),
          cards("Qual atalho insere uma quebra de página?", [
            "Ctrl + Enter",
            "Ctrl + A",
            "Alt + Tab",
          ]),
          list("Onde aparece o cabeçalho?", [
            "No topo das páginas",
            "No meio do texto",
            "Só na última página",
          ]),
          list("Para que serve a nota de rodapé?", [
            "Explicar algo no fim da página",
            "Dar um título para o trabalho todo",
            "Mudar a cor do texto",
          ]),
          cards("Qual tecla abre a verificação ortográfica?", [
            "F7",
            "F1",
            "F12",
          ]),
          list("Para que serve uma anotação (comentário) no Writer?", [
            "Deixar uma observação sem mudar o texto",
            "Escolher a impressora que será usada",
            "Trocar todas as letras do texto por maiúsculas",
          ]),
        ],
      },
      {
        title: "Normas ABNT",
        questions: [
          cards("Na ABNT, qual é a margem superior de um trabalho?", [
            "3 cm",
            "2 cm",
            "5 cm",
          ]),
          cards("Na ABNT, qual é a margem direita na frente da folha?", [
            "2 cm",
            "3 cm",
            "4 cm",
          ]),
          cards("Qual tamanho de fonte a ABNT recomenda para o texto?", [
            "12",
            "16",
            "9",
          ]),
          cards("Qual espaçamento entre linhas é usado no texto?", [
            "1,5",
            "3,0",
            "0,5",
          ]),
          list("Como fica uma citação direta com mais de três linhas?", [
            "Recuada, em letra menor e sem aspas",
            "Centralizada, em letra maior e negrito",
            "No rodapé, em letras maiúsculas",
          ]),
          cards("Qual papel a ABNT indica para o trabalho?", [
            "A4",
            "A3",
            "Carta",
          ]),
        ],
      },
      {
        title: "Mala direta e impressão",
        questions: [
          list("Para que serve a mala direta?", [
            "Criar o mesmo texto para várias pessoas",
            "Mandar o computador para o conserto",
            "Guardar em uma pasta os e-mails que são spam",
          ]),
          list("De onde vêm os nomes e endereços da mala direta?", [
            "De uma fonte de dados, como uma planilha",
            "Do cabeçalho e do rodapé da página",
            "Do dicionário que corrige o texto",
          ]),
          list("O que é um campo na mala direta?", [
            "O espaço que recebe o dado de cada pessoa",
            "O papel que sobra na bandeja depois da impressão",
            "A pasta onde o modelo fica guardado",
          ]),
          list("Qual destes é um bom uso da mala direta?", [
            "Certificados para todos os alunos da turma",
            "Um resumo de um livro para a escola",
            "Um desenho feito à mão para um cartaz",
          ]),
          cards("Qual atalho abre a janela de impressão?", [
            "Ctrl + P",
            "Ctrl + I",
            "Ctrl + F",
          ]),
          list("Como imprimir só as páginas 2, 3 e 4?", [
            "Informando o intervalo 2-4",
            "Informando 2 cópias em vez de 4",
            "Apagando as outras páginas do arquivo",
          ]),
        ],
      },
    ],
  },
  {
    title: "Unidade 6 · Calc: planilhas",
    description: "Aulas 21 a 26 · AV1",
    lessons: [
      {
        title: "Células e intervalos",
        questions: [
          list("Para que serve o LibreOffice Calc?", [
            "Organizar dados e fazer cálculos",
            "Editar vídeos, músicas e fotografias",
            "Criar páginas da internet",
          ]),
          list("O que indica o endereço B3?", [
            "Coluna B, linha 3",
            "Linha B, coluna 3",
            "Planilha B, página 3",
          ]),
          list("O que significa A1:A5?", [
            "O intervalo de A1 até A5",
            "Somente as células A1 e A5",
            "A divisão de A1 por A5",
          ]),
          cards("Quantas células há em A1:B2?", ["4", "2", "3"]),
          list("Como selecionar uma coluna inteira?", [
            "Clicando na letra dela, no topo",
            "Clicando na última célula que tem valor",
            "Clicando no nome da planilha",
          ]),
          list("Qual tecla apaga só o conteúdo das células selecionadas?", [
            "Delete",
            "Barra de espaço",
            "Tab",
          ]),
        ],
      },
      {
        title: "Cálculos simples",
        questions: [
          cards("Toda fórmula do Calc começa com qual sinal?", ["=", "#", "@"]),
          cards("Qual fórmula multiplica A1 por B1?", [
            "=A1*B1",
            "=A1xB1",
            "=A1:B1",
          ]),
          cards("Qual fórmula divide A1 por B1?", [
            "=A1/B1",
            "=A1:B1",
            "=A1-B1",
          ]),
          cards("Quanto resulta em =2+3*4?", ["14", "20", "24"]),
          cards("Quanto resulta em =(2+3)*4?", ["20", "14", "9"]),
          list("Por que usar =A1+B1 em vez de =5+7?", [
            "O resultado muda se os valores mudarem",
            "O arquivo fica protegido com senha",
            "O Calc não aceita números dentro de uma fórmula",
          ]),
        ],
      },
      {
        title: "Linhas, colunas e planilhas",
        questions: [
          list("Aparece ### em uma célula com número. O que fazer?", [
            "Aumentar a largura da coluna",
            "Apagar a planilha inteira e refazer",
            "Trocar a cor do texto",
          ]),
          list("O que faz a opção Mesclar células?", [
            "Junta várias células em uma só",
            "Soma o valor de várias células",
            "Apaga as células que estão vazias",
          ]),
          list(
            "Você digitou janeiro e arrastou a alça da célula. O que acontece?",
            [
              "O Calc preenche fevereiro, março...",
              "O Calc apaga o que existe nas células abaixo",
              "O Calc cria um gráfico",
            ],
          ),
          list("O que faz a formatação condicional?", [
            "Muda a aparência conforme o valor",
            "Bloqueia a célula contra mudanças",
            "Traduz o texto que está na célula",
          ]),
          list("Como renomear uma planilha?", [
            "Dois cliques no nome, na aba inferior",
            "Dois cliques na primeira célula, a A1",
            "Um clique na letra da coluna",
          ]),
          list("Por que fixar a primeira linha de uma lista grande?", [
            "Para ver os títulos ao rolar a tela",
            "Para impedir a impressão da lista",
            "Para somar os valores que estão nos títulos",
          ]),
        ],
      },
    ],
  },
  {
    title: "Unidade 7 · Calc: gráficos",
    description: "Aulas 27 a 30 e 46 a 49 · AV1",
    lessons: [
      {
        title: "Escolha do gráfico",
        questions: [
          list("Por que usar um gráfico?", [
            "Para entender os dados mais rápido",
            "Para esconder os dados da planilha",
            "Para deixar o arquivo protegido",
          ]),
          cards("Qual gráfico mostra partes de um total?", [
            "Pizza",
            "Linhas",
            "Dispersão",
          ]),
          cards("Qual gráfico mostra a evolução ao longo dos meses?", [
            "Linhas",
            "Pizza",
            "Rede",
          ]),
          cards("Qual gráfico compara as vendas de cinco lojas?", [
            "Colunas",
            "Pizza 3D",
            "Dispersão",
          ]),
          list("O que fazer antes de inserir um gráfico?", [
            "Selecionar os dados",
            "Imprimir a planilha",
            "Apagar os títulos",
          ]),
          list("Por que evitar um gráfico de pizza com 15 fatias?", [
            "Porque fica difícil comparar as partes",
            "Porque o Calc aceita no máximo dez fatias",
            "Porque a soma passa de cem por cento",
          ]),
        ],
      },
      {
        title: "Partes do gráfico",
        questions: [
          list("Para que serve a legenda do gráfico?", [
            "Dizer o que cada cor representa",
            "Dizer quem criou a planilha",
            "Dizer o dia da impressão",
          ]),
          list("Qual é um bom título para um gráfico?", [
            "Vendas por mês em 2026",
            "Gráfico 1",
            "Dados que estão na planilha",
          ]),
          list(
            "Você mudou um valor na planilha. O que acontece com o gráfico?",
            ["Ele se atualiza", "Ele é apagado", "Ele continua igual"],
          ),
          list("O que mostram os rótulos de dados?", [
            "O valor de cada ponto ou barra",
            "O nome do arquivo no computador",
            "A fonte usada em cada texto",
          ]),
          list("No gráfico de colunas, o que a altura da coluna indica?", [
            "O valor",
            "A data de criação",
            "A cor escolhida",
          ]),
          list(
            "O eixo de um gráfico de colunas começa em 90. Qual é o risco?",
            [
              "Uma diferença pequena parecer enorme",
              "O gráfico não poder ser impresso",
              "Os valores da planilha mudarem",
            ],
          ),
        ],
      },
    ],
  },
  {
    title: "Unidade 8 · Calc: funções",
    description: "Aulas 31 a 45 · AV1",
    lessons: [
      {
        title: "Primeiras funções",
        questions: [
          cards("Qual função soma um intervalo?", ["SOMA", "MÉDIA", "SE"]),
          cards("Qual fórmula soma de A1 até A10?", [
            "=SOMA(A1:A10)",
            "=SOMA(A1;A10)",
            "=A1:A10",
          ]),
          list("O que faz =SOMA(A1;A10)?", [
            "Soma apenas A1 e A10",
            "Soma tudo de A1 até A10",
            "Mostra um erro na célula",
          ]),
          cards("As notas são 6, 8 e 10. Quanto dá a MÉDIA?", [
            "8",
            "10",
            "24",
          ]),
          list("O que a função AGORA mostra?", [
            "A data e a hora atuais",
            "O último valor digitado",
            "O nome do usuário",
          ]),
          cards("Qual função mostra só a data atual?", [
            "HOJE",
            "SOMA",
            "MÁXIMO",
          ]),
        ],
      },
      {
        title: "CONT.NÚM, CONT.SE e SOMASE",
        questions: [
          list("O que a função CONT.NÚM conta?", [
            "As células que têm números",
            "As células que têm textos",
            "As células que estão vazias",
          ]),
          list("O que a função CONT.SE conta?", [
            "As células que atendem a uma condição",
            "Todas as células que existem em uma planilha",
            "As letras que existem em uma célula",
          ]),
          list("Qual fórmula conta quantas notas são 7 ou mais?", [
            '=CONT.SE(B2:B30;">=7")',
            '=SOMA(B2:B30;">=7")',
            '=MÉDIA(B2:B30;">=7")',
          ]),
          list("Qual função soma só as vendas da loja Centro?", [
            "SOMASE",
            "CONT.SE",
            "CONT.NÚM",
          ]),
          cards("As células têm 5, casa, 8 e 2. Quanto dá CONT.NÚM?", [
            "3",
            "4",
            "15",
          ]),
          list('Em =SOMASE(A2:A9;"Centro";B2:B9), o que é somado?', [
            "Os valores de B2:B9",
            "Os textos de A2:A9",
            "As duas colunas juntas",
          ]),
        ],
      },
      {
        title: "PROCV e CONCATENAR",
        questions: [
          list("Para que serve a função PROCV?", [
            "Buscar um valor em uma tabela",
            "Procurar vírus dentro da planilha",
            "Corrigir os erros de escrita",
          ]),
          list("Onde o PROCV procura o valor informado?", [
            "Na primeira coluna do intervalo",
            "Na última coluna do intervalo",
            "Em todas as planilhas do arquivo aberto",
          ]),
          list("No fim do PROCV, o que o valor 0 (FALSO) pede?", [
            "Uma correspondência exata",
            "Um valor aproximado",
            "Um resultado igual a zero",
          ]),
          list(
            "Você tem o código do produto e quer o preço. Qual função usar?",
            ["PROCV", "CONT.NÚM", "AGORA"],
          ),
          list("O que a função CONCATENAR faz?", [
            "Junta textos em uma célula",
            "Separa um texto em várias colunas",
            "Conta as letras do texto",
          ]),
          list('A1 tem Ana e B1 tem Lima. Quanto dá =CONCATENAR(A1;" ";B1)?', [
            "Ana Lima",
            "AnaLima",
            "Lima Ana",
          ]),
        ],
      },
      {
        title: "Funções estatísticas",
        questions: [
          cards("Qual função mostra a maior nota da turma?", [
            "MÁXIMO",
            "MÍNIMO",
            "MÉDIA",
          ]),
          cards("Os preços são 4, 9 e 2. Quanto dá o MÍNIMO?", [
            "2",
            "4",
            "15",
          ]),
          list("O que a função MED (mediana) mostra?", [
            "O valor do meio, com os dados em ordem",
            "O valor que aparece mais vezes",
            "A soma dos valores dividida pela quantidade",
          ]),
          list("O que a função MODO mostra?", [
            "O valor que mais se repete",
            "O valor mais alto da lista",
            "O valor do meio da lista",
          ]),
          list("O que a função CONT.VALORES conta?", [
            "As células que não estão vazias",
            "Só as células que têm números",
            "Só as células que estão vazias",
          ]),
          list(
            "Um salário altíssimo distorce a média. Qual medida ajuda mais?",
            ["A mediana", "O valor máximo", "A soma"],
          ),
        ],
      },
      {
        title: "Funções lógicas e matemáticas",
        questions: [
          list("O que a função SE faz?", [
            "Escolhe um resultado conforme um teste",
            "Soma apenas os valores positivos",
            "Repete a mesma conta em todas as linhas da planilha",
          ]),
          list(
            'A nota em B2 é 5. Quanto dá =SE(B2>=7;"Aprovado";"Recuperação")?',
            ["Recuperação", "Aprovado", "5"],
          ),
          list("Quando a função E dá VERDADEIRO?", [
            "Quando todos os testes são verdadeiros",
            "Quando pelo menos um é verdadeiro",
            "Quando nenhum teste é verdadeiro",
          ]),
          list("Quando a função OU dá VERDADEIRO?", [
            "Quando pelo menos um teste é verdadeiro",
            "Somente quando todos os testes são verdadeiros",
            "Somente quando todos são falsos",
          ]),
          cards("Quanto dá =ARRED(3,14159;2)?", ["3,14", "3,1", "3"]),
          list("O que MOD(10;3) mostra?", [
            "1, o resto da divisão",
            "3, o resultado inteiro",
            "30, a multiplicação",
          ]),
        ],
      },
      {
        title: "Revisão para a AV1",
        questions: [
          cards("Qual destes é hardware?", [
            "Processador",
            "Windows",
            "Writer",
          ]),
          list("Você moveu um arquivo para a pasta Projetos. Onde ele está?", [
            "Só na pasta Projetos",
            "Na pasta antiga e na Projetos",
            "Na Lixeira do Windows",
          ]),
          list("Qual formato enviar ao professor para manter a aparência?", [
            "PDF",
            "TXT",
            "MP3",
          ]),
          list("Convites iguais, com nomes diferentes. O que usar?", [
            "Mala direta",
            "Nota de rodapé",
            "Colunas",
          ]),
          cards("Qual fórmula calcula a média de B2 até B5?", [
            "=MÉDIA(B2:B5)",
            "=MÉDIA(B2;B5)",
            "=SOMA(B2:B5)",
          ]),
          list("Qual função conta quantos alunos têm a situação Aprovado?", [
            "CONT.SE",
            "SOMASE",
            "CONCATENAR",
          ]),
          cards("Qual gráfico mostra a temperatura ao longo do ano?", [
            "Linhas",
            "Pizza",
            "Rosca",
          ]),
          list("Qual função mostra Pago ou Pendente conforme o valor?", [
            "SE",
            "SOMA",
            "HOJE",
          ]),
        ],
      },
    ],
  },
  {
    title: "Unidade 9 · Impress: apresentações",
    description: "Aulas 50 a 55 · AV2",
    lessons: [
      {
        title: "Slides e layouts",
        questions: [
          list("Para que serve o LibreOffice Impress?", [
            "Criar apresentações de slides",
            "Calcular as notas e as médias da turma",
            "Navegar pela internet",
          ]),
          cards("Qual é a extensão padrão do Impress?", [
            ".odp",
            ".odt",
            ".ods",
          ]),
          list("O que é o layout de um slide?", [
            "A posição do título, do texto e das imagens",
            "O tempo que cada slide fica parado na tela",
            "O som que toca ao trocar de slide",
          ]),
          list("Você quer outro slide igual ao atual. O que fazer?", [
            "Duplicar o slide",
            "Excluir o slide",
            "Ocultar o slide atual",
          ]),
          list("Qual slide é mais fácil de acompanhar?", [
            "O que tem poucas palavras e uma imagem",
            "O que tem o texto completo da fala",
            "O que tem muitas cores e letras pequenas",
          ]),
          list("Qual combinação facilita a leitura?", [
            "Letra escura em fundo claro",
            "Letra amarela em fundo branco",
            "Letra azul em fundo preto",
          ]),
        ],
      },
      {
        title: "Mídia, efeitos e exibição",
        questions: [
          cards("Qual tecla inicia a apresentação?", ["F5", "F2", "F9"]),
          cards("Qual tecla encerra a apresentação?", ["Esc", "Tab", "F5"]),
          list("Para que serve o slide mestre?", [
            "Mudar o visual de vários slides de uma vez",
            "Guardar os slides que foram apagados",
            "Escolher quais pessoas podem ver a apresentação",
          ]),
          list("O que é uma transição de slides?", [
            "O efeito na passagem de um slide a outro",
            "O texto que fica abaixo de cada imagem",
            "A cópia de segurança da apresentação",
          ]),
          list("Para que serve o ensaio com cronômetro?", [
            "Medir quanto tempo cada slide leva",
            "Contar quantas pessoas estão assistindo",
            "Avisar quando a bateria acaba",
          ]),
          list("O que o modo Classificador de slides facilita?", [
            "Ver e reordenar todos os slides",
            "Corrigir a escrita das suas anotações",
            "Gravar a voz do apresentador",
          ]),
        ],
      },
    ],
  },
  {
    title: "Unidade 10 · Gmail",
    description: "Aulas 56 a 60 · AV2",
    lessons: [
      {
        title: "Enviar e responder",
        questions: [
          list("Com uma Conta Google, o que você pode acessar?", [
            "Gmail, Drive, Agenda e outros serviços",
            "Somente o Gmail e nada mais",
            "Somente os aparelhos que usam o sistema Android",
          ]),
          cards("Qual destes é um endereço de e-mail?", [
            "ana@exemplo.com",
            "www.exemplo.com",
            "ana.exemplo",
          ]),
          list("Para que serve o campo Assunto?", [
            "Resumir o tema da mensagem",
            "Informar a senha do e-mail",
            "Escolher a cor do texto",
          ]),
          list("Como anexar um arquivo de forma rápida no Gmail?", [
            "Arrastando o arquivo para a mensagem",
            "Escrevendo o nome do arquivo no campo assunto",
            "Colocando o arquivo na Lixeira",
          ]),
          list("O que faz o botão Encaminhar?", [
            "Envia a mensagem recebida a outra pessoa",
            "Responde a quem enviou a mensagem",
            "Apaga a mensagem que foi recebida",
          ]),
          list("Para que serve o campo Cco?", [
            "Enviar cópia sem mostrar o endereço",
            "Enviar a mensagem com mais velocidade",
            "Corrigir os erros do texto",
          ]),
        ],
      },
      {
        title: "Organizar o Gmail",
        questions: [
          list("Para que servem os marcadores do Gmail?", [
            "Organizar as mensagens por tema",
            "Destacar em vermelho os erros de escrita",
            "Bloquear o acesso à conta",
          ]),
          list("O que um filtro do Gmail faz?", [
            "Aplica ações automáticas às mensagens",
            "Melhora as fotos que estão em anexo",
            "Traduz para o português as mensagens recebidas",
          ]),
          list("Você vai viajar e ficar sem ler e-mails. O que ativar?", [
            "A resposta automática",
            "O modo escuro",
            "O filtro de mensagens com anexos",
          ]),
          list("Qual é a diferença entre arquivar e excluir?", [
            "Arquivar guarda; excluir manda para a Lixeira",
            "Excluir guarda; arquivar manda para a Lixeira",
            "Nenhuma, as duas apagam a mensagem na hora",
          ]),
          list("Um arquivo é grande demais para o anexo. O que fazer?", [
            "Enviar o link do Google Drive",
            "Enviar o nome do arquivo",
            "Enviar várias vezes até conseguir",
          ]),
          list("Qual saudação combina com um e-mail para a empresa?", [
            "Bom dia, tudo bem?",
            "E aí, beleza?",
            "Oieee!!!",
          ]),
        ],
      },
    ],
  },
  {
    title: "Unidade 11 · Google Docs e Planilhas",
    description: "Aulas 61 a 68 · AV2",
    lessons: [
      {
        title: "Google Docs",
        questions: [
          list("Qual é a grande vantagem do Google Docs?", [
            "Várias pessoas editam ao mesmo tempo",
            "Funciona sem criar nenhuma conta",
            "Imprime sem precisar de uma impressora ligada",
          ]),
          list("Como o Google Docs salva o documento?", [
            "Automaticamente, enquanto você escreve",
            "Só quando você aperta Ctrl + S",
            "Só quando você fecha o navegador",
          ]),
          list("O grupo apagou um trecho importante. Onde recuperar?", [
            "No histórico de versões",
            "Na Lixeira do próprio computador",
            "No dicionário pessoal",
          ]),
          list("Para que serve a cor de destaque (realce)?", [
            "Chamar atenção para um trecho",
            "Esconder um trecho do texto",
            "Trocar a fonte do texto",
          ]),
          list("O que são os complementos do Google Docs?", [
            "Recursos extras que podem ser instalados",
            "Páginas em branco no fim do texto",
            "Erros de escrita que aparecem marcados em vermelho",
          ]),
          list("O que o Docs e o Writer têm em comum?", [
            "São editores de texto",
            "São editores de vídeo",
            "São antivírus",
          ]),
        ],
      },
      {
        title: "Google Planilhas",
        questions: [
          cards("O que faz a função SUM?", ["Soma", "Conta", "Divide"]),
          cards("Qual função em inglês calcula a média?", [
            "AVERAGE",
            "COUNT",
            "MAX",
          ]),
          cards("COUNT é parecida com qual função do Calc?", [
            "CONT.NÚM",
            "MÁXIMO",
            "SE",
          ]),
          list("Para que serve congelar a primeira linha?", [
            "Manter o cabeçalho visível ao rolar",
            "Impedir que alguém edite o cabeçalho",
            "Deixar o cabeçalho em negrito",
          ]),
          list("O que o filtro faz com as linhas que não interessam?", [
            "Esconde, sem apagar",
            "Apaga para sempre",
            "Move para outra planilha",
          ]),
          list("Quer avisar um colega sobre um valor. O que usar?", [
            "Um comentário na célula",
            "Uma borda na célula",
            "Uma planilha nova com o valor",
          ]),
        ],
      },
    ],
  },
  {
    title: "Unidade 12 · Forms, Drive e outras ferramentas",
    description: "Aulas 69 a 78 · AV2",
    lessons: [
      {
        title: "Google Forms",
        questions: [
          list("Para que serve o Google Forms?", [
            "Criar formulários e pesquisas",
            "Editar fotos e vídeos",
            "Montar rotas e mapas para uma viagem",
          ]),
          list(
            "O aluno deve marcar só uma resposta. Qual tipo de pergunta usar?",
            ["Múltipla escolha", "Caixas de seleção", "Parágrafo"],
          ),
          list("O aluno pode marcar várias respostas. Qual tipo usar?", [
            "Caixas de seleção",
            "Múltipla escolha",
            "Data",
          ]),
          list("O que muda ao transformar o formulário em teste?", [
            "Dá para definir pontos e respostas certas",
            "O formulário só abre em computadores",
            "As perguntas passam a ser sorteadas para cada aluno",
          ]),
          list("Onde analisar as respostas com fórmulas?", [
            "Em uma planilha ligada ao formulário",
            "Na pasta de spam do seu e-mail",
            "No título do próprio formulário",
          ]),
          list("Como garantir que ninguém pule uma pergunta?", [
            "Marcando a pergunta como obrigatória",
            "Escrevendo a pergunta toda em letras maiúsculas",
            "Colocando a pergunta no final",
          ]),
        ],
      },
      {
        title: "Google Drive",
        questions: [
          list("O que é o Google Drive?", [
            "Um serviço para guardar arquivos na nuvem",
            "Um programa para acelerar o computador",
            "Um aplicativo para conversar por vídeo",
          ]),
          list("O que é fazer upload?", [
            "Enviar um arquivo para a internet",
            "Trazer um arquivo da internet para você",
            "Apagar um arquivo da internet",
          ]),
          cards("Qual permissão deixa apenas ver o arquivo?", [
            "Leitor",
            "Editor",
            "Comentador",
          ]),
          list("O colega precisa alterar o trabalho. Qual permissão dar?", [
            "Editor",
            "Leitor",
            "Comentador",
          ]),
          list(
            "Você deixou como Qualquer pessoa com o link. O que isso significa?",
            [
              "Quem receber o link consegue abrir",
              "Só você consegue abrir o arquivo",
              "O arquivo aparece no seu perfil público",
            ],
          ),
          list(
            "Antes de compartilhar um arquivo com dados pessoais, o que fazer?",
            [
              "Conferir quem terá acesso",
              "Trocar a cor da pasta",
              "Trocar o nome e a cor da pasta",
            ],
          ),
        ],
      },
      {
        title: "Outras ferramentas do Google",
        questions: [
          list("Qual ferramenta organiza turmas, tarefas e notas?", [
            "Google Sala de Aula (Classroom)",
            "Google Maps",
            "Google Tradutor",
          ]),
          list("Qual ferramenta mostra a rua como se você estivesse nela?", [
            "Google Street View",
            "Google Agenda",
            "Google Sala de Aula",
          ]),
          list("Onde procurar artigos científicos para um trabalho?", [
            "No Google Acadêmico",
            "No Google Agenda da escola",
            "No Google Meet",
          ]),
          list("Qual ferramenta faz reuniões por vídeo?", [
            "Google Meet",
            "Google Drive",
            "Google Planilhas",
          ]),
          list("Qual ferramenta avisa sobre a data de uma prova?", [
            "Google Agenda",
            "Google Tradutor",
            "Google Street View",
          ]),
          list(
            "O encurtador do Google (goo.gl) foi encerrado. Para que servia?",
            [
              "Transformar links longos em curtos",
              "Diminuir o tamanho das fotos",
              "Resumir em poucas linhas os textos longos",
            ],
          ),
        ],
      },
    ],
  },
  {
    title: "Unidade 13 · Internet e utilitários",
    description: "Aulas 79 a 83 · AV2",
    lessons: [
      {
        title: "Navegadores",
        questions: [
          cards("Qual destes é um navegador?", [
            "Firefox",
            "Windows",
            "Writer",
          ]),
          list("O que foi a guerra dos navegadores?", [
            "A disputa entre empresas por mais usuários",
            "Um jogo on-line que ficou muito famoso",
            "Um vírus que atacava páginas da internet",
          ]),
          list("Qual navegador da Microsoft substituiu o Internet Explorer?", [
            "Edge",
            "Opera",
            "Safari",
          ]),
          cards("Qual empresa criou o navegador Safari?", [
            "Apple",
            "Google",
            "Microsoft",
          ]),
          list("De onde baixar um navegador com segurança?", [
            "Do site oficial da empresa",
            "De um link recebido no chat",
            "De um anúncio com desconto",
          ]),
          list("O que a janela anônima evita?", [
            "Guardar o histórico no aparelho",
            "Que os sites saibam da sua visita",
            "Que o computador pegue vírus",
          ]),
        ],
      },
      {
        title: "Links e buscas",
        questions: [
          list("O que é uma URL?", [
            "O endereço de uma página na internet",
            "A senha de acesso a uma rede Wi-Fi",
            "O nome completo do dono de um computador",
          ]),
          list("O que o final .gov.br indica?", [
            "Um site do governo brasileiro",
            "Uma loja virtual de produtos brasileiros",
            "Um site de jogos on-line",
          ]),
          list("Como buscar uma frase exata no Google?", [
            "Colocando a frase entre aspas",
            "Escrevendo tudo em maiúsculas",
            "Repetindo a frase três vezes",
          ]),
          list("Qual busca mostra só arquivos PDF sobre redes?", [
            "redes filetype:pdf",
            "redes + quero em pdf",
            "PDF!!! redes",
          ]),
          list("Como excluir uma palavra da busca, como em jaguar sem carro?", [
            "jaguar -carro",
            "jaguar +carro",
            "jaguar *carro",
          ]),
          list("O que indica a palavra Patrocinado em um resultado?", [
            "Que é um anúncio pago",
            "Que é o site mais confiável",
            "Que é um site do governo",
          ]),
        ],
      },
      {
        title: "Compactar e converter arquivos",
        questions: [
          list("Por que compactar uma pasta antes de enviar?", [
            "Para juntar tudo em um arquivo menor",
            "Para deixar os arquivos com mais qualidade",
            "Para que ninguém consiga abrir a pasta",
          ]),
          cards("Qual destes é um arquivo compactado?", [
            "projeto.zip",
            "projeto.jpg",
            "projeto.txt",
          ]),
          cards("Qual destes é um compactador de arquivos?", [
            "7-Zip",
            "Paint",
            "Impress",
          ]),
          list("O que é extrair um arquivo .zip?", [
            "Tirar os arquivos de dentro dele",
            "Mandar o arquivo direto para a Lixeira",
            "Trocar a senha do arquivo",
          ]),
          list("O que faz um conversor de arquivos?", [
            "Muda o formato, como de DOCX para PDF",
            "Muda o conteúdo do texto para outro idioma",
            "Muda o arquivo de uma pasta para outra",
          ]),
          list("Que cuidado ter com conversores on-line?", [
            "Não enviar documentos pessoais",
            "Usar o serviço somente durante a noite",
            "Desligar o som do computador",
          ]),
        ],
      },
    ],
  },
  {
    title: "Unidade 14 · Proteção, desempenho e netiqueta",
    description: "Aulas 84 a 91 · AV2",
    lessons: [
      {
        title: "Proteção do computador",
        questions: [
          list("O que faz um antivírus?", [
            "Detecta e remove programas maliciosos",
            "Acelera a conexão com a internet",
            "Recupera as senhas que você acabou esquecendo",
          ]),
          list("O que faz um firewall?", [
            "Controla o que entra e sai pela rede",
            "Resfria as peças do computador",
            "Apaga os arquivos repetidos",
          ]),
          list("O que faz um antispyware?", [
            "Combate programas que espionam você",
            "Bloqueia o som dos anúncios",
            "Organiza os aplicativos em ordem alfabética",
          ]),
          cards("Qual proteção já vem no Windows?", [
            "Microsoft Defender",
            "Google Drive",
            "Paint",
          ]),
          list("Por que instalar as atualizações do sistema?", [
            "Porque corrigem falhas de segurança",
            "Porque apagam os arquivos mais antigos",
            "Porque aumentam a tela",
          ]),
          list("É bom instalar dois antivírus ao mesmo tempo?", [
            "Não, um pode atrapalhar o outro",
            "Sim, a proteção sempre dobra",
            "Sim, se os dois forem gratuitos",
          ]),
        ],
      },
      {
        title: "Desempenho",
        questions: [
          list("O computador demora para ligar. O que verificar?", [
            "Os programas que iniciam com o Windows",
            "A imagem usada como papel de parede no Windows",
            "O volume da caixa de som",
          ]),
          list("Onde ver qual programa usa mais memória?", [
            "No Gerenciador de Tarefas",
            "No Explorador de Arquivos, em Imagens",
            "Na Calculadora",
          ]),
          list("O que a Limpeza de Disco remove?", [
            "Arquivos temporários e desnecessários",
            "O pó que se acumula dentro do disco",
            "Os programas que você mais usa",
          ]),
          list("O que faz um desfragmentador?", [
            "Reorganiza os dados de um HD",
            "Divide uma foto grande em várias partes",
            "Aumenta o tamanho do HD",
          ]),
          list("É preciso desfragmentar um SSD?", [
            "Não, isso não o deixa mais rápido",
            "Sim, isso precisa ser feito todos os dias",
            "Sim, senão ele apaga os dados",
          ]),
          list("Qual troca costuma acelerar um computador antigo?", [
            "Trocar o HD por um SSD",
            "Trocar o mouse por outro",
            "Trocar o cabo do monitor",
          ]),
        ],
      },
      {
        title: "Netiqueta",
        questions: [
          list("O que é netiqueta?", [
            "Boas maneiras no uso da internet",
            "Um aplicativo para trocar mensagens",
            "A velocidade da sua conexão",
          ]),
          list("O que escrever TUDO EM MAIÚSCULAS costuma parecer?", [
            "Que você está gritando",
            "Que você está com pressa",
            "Que você está sendo gentil",
          ]),
          list("O que faz um troll na internet?", [
            "Provoca as pessoas de propósito",
            "Ajuda as pessoas que estão começando",
            "Conserta sites com erros",
          ]),
          list("Um colega é humilhado no grupo da turma. O que é isso?", [
            "Cyberbullying",
            "Liberdade de expressão",
            "Spam",
          ]),
          list("Você viu um caso de cyberbullying. O que fazer?", [
            "Não compartilhar e avisar um adulto ou a escola",
            "Compartilhar para mais pessoas ficarem sabendo",
            "Entrar na conversa e fazer uma piada parecida",
          ]),
          list("Como agir antes de repassar uma notícia?", [
            "Conferir a fonte e a data",
            "Contar quantas curtidas tem",
            "Ler somente o título",
          ]),
        ],
      },
    ],
  },
  {
    title: "Unidade 15 · Segurança na internet e backup",
    description: "Aulas 92 a 100 · AV2",
    lessons: [
      {
        title: "Vírus, trojan e ransomware",
        questions: [
          list("O que é malware?", [
            "Qualquer programa feito para causar danos",
            "Qualquer programa que é gratuito",
            "Qualquer peça do computador que veio com defeito",
          ]),
          list("Como um vírus se espalha?", [
            "Quando o arquivo infectado é executado",
            "Quando alguém espirra perto do teclado",
            "Quando o computador fica desligado",
          ]),
          list("O que faz um cavalo de Troia (trojan)?", [
            "Parece útil, mas esconde algo malicioso",
            "Apaga os vírus que já estão no computador",
            "Avisa quando a senha está fraca",
          ]),
          cards("Qual ameaça bloqueia os arquivos e pede resgate?", [
            "Ransomware",
            "Adware",
            "Firewall",
          ]),
          list("O que é um backdoor?", [
            "Uma entrada escondida para o invasor voltar",
            "Uma cópia de segurança feita na nuvem",
            "Uma aba do navegador que não fecha de jeito nenhum",
          ]),
          list(
            "Qual é a melhor defesa contra a perda causada por ransomware?",
            [
              "Ter backup separado do computador",
              "Pagar o resgate assim que ele for pedido",
              "Mudar o nome dos arquivos",
            ],
          ),
        ],
      },
      {
        title: "Worm, bots e espiões",
        questions: [
          list("O que diferencia o worm do vírus?", [
            "Ele se espalha sozinho pela rede",
            "Ele só ataca aparelhos muito antigos",
            "Ele não causa nenhum problema",
          ]),
          list("O que é um computador zumbi?", [
            "Um computador controlado à distância por invasores",
            "Um computador que está sem uso há muitos anos",
            "Um computador que liga sozinho durante a noite",
          ]),
          list("O que é uma botnet?", [
            "Uma rede de computadores infectados",
            "Uma rede social para programadores",
            "Uma rede Wi-Fi que tem senha",
          ]),
          cards("Qual programa registra tudo o que você digita?", [
            "Keylogger",
            "Adware",
            "Worm",
          ]),
          cards("Qual programa enche a tela de anúncios?", [
            "Adware",
            "Rootkit",
            "Backdoor",
          ]),
          list("O que um rootkit faz?", [
            "Esconde a presença do invasor",
            "Mostra a senha do Wi-Fi",
            "Limpa os arquivos temporários",
          ]),
        ],
      },
      {
        title: "Navegação segura",
        questions: [
          cards("Qual destas senhas é a mais forte?", [
            "Lua7!Cafe-Trem92",
            "dds2027",
            "maria1990",
          ]),
          list("O que é a verificação em duas etapas?", [
            "Uma segunda confirmação além da senha",
            "Digitar a mesma senha duas vezes seguidas",
            "Ter dois endereços de e-mail",
          ]),
          list("O que é phishing?", [
            "Um golpe que imita empresas para roubar dados",
            "Um jeito de deixar a internet mais rápida",
            "Um programa que organiza as suas fotos",
          ]),
          list("O cadeado no navegador garante que o site é honesto?", [
            "Não, só indica que a conexão é protegida",
            "Sim, todo site que tem o cadeado é confiável",
            "Sim, desde que o site seja bonito",
          ]),
          list("Você usou o computador do laboratório. O que fazer ao sair?", [
            "Sair de todas as suas contas",
            "Deixar as contas abertas",
            "Salvar as suas senhas no navegador",
          ]),
          list("Um amigo pede dinheiro por um número novo. O que fazer?", [
            "Ligar para o número antigo e confirmar",
            "Transferir logo para poder ajudar",
            "Mandar os seus dados do banco",
          ]),
        ],
      },
      {
        title: "Backup",
        questions: [
          list("O que é um backup?", [
            "Uma cópia de segurança dos arquivos",
            "Um programa que acelera o computador",
            "Uma pasta com os arquivos apagados",
          ]),
          list("Onde é melhor guardar o backup?", [
            "Na nuvem ou em um HD externo",
            "Na mesma pasta do arquivo original",
            "Na Lixeira do computador",
          ]),
          list("O que diz a regra 3-2-1?", [
            "Três cópias, em dois tipos de mídia, uma fora do local",
            "Três senhas, em dois e-mails, uma por aparelho",
            "Três pastas, em dois discos, uma por semana",
          ]),
          list("Com que frequência fazer backup de um projeto em andamento?", [
            "Com frequência, de preferência automático",
            "Uma vez, somente no fim do projeto",
            "Somente depois de perder o arquivo",
          ]),
          list("Como saber se o backup funciona?", [
            "Testando a restauração de um arquivo",
            "Olhando a cor do ícone da pasta de backup",
            "Contando quantas pastas existem",
          ]),
          list("O que ter no backup em primeiro lugar?", [
            "Trabalhos, fotos e documentos",
            "Programas que dá para baixar de novo",
            "Arquivos temporários",
          ]),
        ],
      },
      {
        title: "Revisão para a AV2",
        questions: [
          list("Qual recurso muda a fonte de todos os slides de uma vez?", [
            "Slide mestre",
            "Transição",
            "Modo de exibição",
          ]),
          list(
            "E-mails da escola devem ganhar um marcador sozinhos. O que criar?",
            ["Um filtro", "Um anexo", "Um rascunho"],
          ),
          list(
            "O colega deve sugerir, mas não alterar o texto. Qual permissão?",
            ["Comentador", "Proprietário", "Leitor"],
          ),
          list("Qual ferramenta corrige uma prova de marcar sozinha?", [
            "Google Forms, no modo teste",
            "Google Maps, no modo satélite",
            "Google Agenda, no modo semana",
          ]),
          list("Qual busca encontra apenas PDFs?", [
            "filetype:pdf",
            "arquivos-em-pdf",
            "sem:pdf",
          ]),
          cards("Qual destes controla o tráfego da rede?", [
            "Firewall",
            "Impress",
            "7-Zip",
          ]),
          list(
            "Um jogo pirata instalou um programa espião escondido. O que era o jogo?",
            ["Um cavalo de Troia", "Um antivírus gratuito", "Um backup"],
          ),
          list(
            "Seu notebook foi roubado, mas os trabalhos estão a salvo. Por quê?",
            [
              "Havia backup na nuvem",
              "Havia senha no monitor",
              "Havia um antivírus pago",
            ],
          ),
        ],
      },
    ],
  },
];

// Spreads the correct answer over the three positions, always the same way
export const buildOptions = (question: Question, position: number) => {
  const options = question.answers.map((text, i) => ({
    text,
    correct: i === 0,
    imageSrc: question.images?.[i] ?? null,
    audioSrc: null,
  }));
  const [correct, ...wrong] = options;
  wrong.splice(position % 3, 0, correct);
  return wrong;
};
