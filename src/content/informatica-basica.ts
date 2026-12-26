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

export const units: Unit[] = [
  {
    title: "Unidade 1",
    description: "Conheça o computador",
    lessons: [
      {
        title: "Partes do computador",
        questions: [
          cards(
            "Qual destes é o mouse?",
            ["Mouse", "Teclado", "Monitor"],
            [icon("mouse"), icon("teclado"), icon("monitor")],
          ),
          cards(
            "Qual destes você usa para digitar?",
            ["Teclado", "Impressora", "Caixa de som"],
            [icon("teclado"), icon("impressora"), icon("caixa-de-som")],
          ),
          cards(
            "Qual destes mostra as imagens do computador?",
            ["Monitor", "Mouse", "Microfone"],
            [icon("monitor"), icon("mouse"), icon("microfone")],
          ),
          cards(
            "Qual destes passa um documento para o papel?",
            ["Impressora", "Webcam", "Pen drive"],
            [icon("impressora"), icon("webcam"), icon("pen-drive")],
          ),
          cards(
            "Qual destes é um computador portátil?",
            ["Notebook", "Impressora", "Monitor"],
            [icon("notebook"), icon("impressora"), icon("monitor")],
          ),
          cards(
            "Qual destes você leva no bolso para guardar arquivos?",
            ["Pen drive", "Teclado", "Webcam"],
            [icon("pen-drive"), icon("teclado"), icon("webcam")],
          ),
        ],
      },
      {
        title: "Entrada e saída",
        questions: [
          list("O que faz um dispositivo de entrada?", [
            "Envia informações para o computador",
            "Mostra informações do computador",
            "Resfria as peças do computador",
          ]),
          cards(
            "Qual destes é um dispositivo de entrada?",
            ["Microfone", "Caixa de som", "Impressora"],
            [icon("microfone"), icon("caixa-de-som"), icon("impressora")],
          ),
          cards(
            "Qual destes é um dispositivo de saída?",
            ["Caixa de som", "Mouse", "Teclado"],
            [icon("caixa-de-som"), icon("mouse"), icon("teclado")],
          ),
          list("Para que serve a webcam?", [
            "Capturar a sua imagem em vídeo",
            "Aumentar o volume do som",
            "Guardar arquivos com segurança",
          ]),
          list("Por que a tela sensível ao toque é de entrada e de saída?", [
            "Porque mostra a imagem e recebe o toque",
            "Porque funciona com e sem energia",
            "Porque pode ser usada em pé ou deitada",
          ]),
          list("Você quer falar em uma chamada de vídeo. Do que precisa?", [
            "De um microfone",
            "De uma impressora",
            "De um pen drive",
          ]),
        ],
      },
      {
        title: "Hardware e software",
        questions: [
          list("O que é hardware?", [
            "A parte física do computador",
            "Os programas do computador",
            "A conexão com a internet",
          ]),
          list("O que é software?", [
            "Os programas e aplicativos",
            "Os cabos e as peças",
            "A mesa onde fica o computador",
          ]),
          cards("Qual destes é um software?", [
            "Navegador",
            "Teclado",
            "Monitor",
          ]),
          list("Qual peça faz os cálculos e executa as instruções?", [
            "O processador (CPU)",
            "O monitor",
            "A fonte de energia",
          ]),
          list("O que a memória RAM guarda?", [
            "O que está em uso naquele momento",
            "Seus arquivos, mesmo com o computador desligado",
            "As folhas que serão impressas",
          ]),
          list("Onde seus arquivos ficam guardados ao desligar o computador?", [
            "No SSD ou no HD",
            "Na memória RAM",
            "No processador",
          ]),
        ],
      },
    ],
  },
  {
    title: "Unidade 2",
    description: "Use o sistema operacional",
    lessons: [
      {
        title: "Área de trabalho",
        questions: [
          list("O que faz o sistema operacional?", [
            "Controla o computador e os programas",
            "Protege o computador contra quedas",
            "Conserta peças com defeito",
          ]),
          cards("Qual destes é um sistema operacional?", [
            "Windows",
            "Google",
            "Word",
          ]),
          list("O que é a área de trabalho?", [
            "A tela principal, com ícones e atalhos",
            "A pasta onde ficam os vírus",
            "O espaço em volta do teclado",
          ]),
          list("O que é um ícone?", [
            "Uma figura que representa um programa ou arquivo",
            "Um erro que aparece na tela",
            "Um tipo de cabo do computador",
          ]),
          list("No Windows, para que serve o menu Iniciar?", [
            "Encontrar e abrir programas",
            "Aumentar a memória do computador",
            "Limpar a tela do monitor",
          ]),
          list("Como abrir um arquivo da área de trabalho com o mouse?", [
            "Com dois cliques rápidos sobre ele",
            "Arrastando o arquivo para a lixeira",
            "Deixando o mouse parado sobre ele",
          ]),
        ],
      },
      {
        title: "Janelas e programas",
        questions: [
          cards("Qual botão fecha uma janela?", ["X", "–", "□"]),
          list("O que acontece ao minimizar uma janela?", [
            "Ela some da tela, mas continua aberta",
            "Ela fecha e perde o que foi feito",
            "Ela ocupa a tela inteira",
          ]),
          list("O que acontece ao maximizar uma janela?", [
            "Ela ocupa a tela inteira",
            "Ela é apagada do computador",
            "Ela vai para a lixeira",
          ]),
          list("O que o botão direito do mouse costuma abrir?", [
            "Um menu de opções",
            "A tela de desligar",
            "Uma página da internet",
          ]),
          list("Um programa travou. O que tentar primeiro?", [
            "Esperar um pouco e tentar fechá-lo",
            "Puxar o cabo da tomada",
            "Comprar outro computador",
          ]),
          list("Qual é o jeito certo de desligar o computador?", [
            "Usar a opção Desligar do sistema",
            "Tirar o cabo da tomada",
            "Apagar somente o monitor",
          ]),
        ],
      },
      {
        title: "Atalhos do teclado",
        questions: [
          cards("Qual atalho copia no Windows?", [
            "Ctrl + C",
            "Ctrl + V",
            "Ctrl + Z",
          ]),
          cards("Qual atalho cola no Windows?", [
            "Ctrl + V",
            "Ctrl + P",
            "Ctrl + C",
          ]),
          cards("Qual atalho desfaz a última ação?", [
            "Ctrl + Z",
            "Ctrl + S",
            "Ctrl + A",
          ]),
          cards("Qual atalho salva o arquivo em muitos programas?", [
            "Ctrl + S",
            "Ctrl + X",
            "Ctrl + F",
          ]),
          list("Qual é a diferença entre recortar e copiar?", [
            "Recortar tira do lugar original; copiar mantém",
            "Copiar tira do lugar original; recortar mantém",
            "Recortar serve só para fotos; copiar, para textos",
          ]),
          list("Para que serve a tecla Shift junto com uma letra?", [
            "Escrever a letra maiúscula",
            "Apagar a letra anterior",
            "Pular para outra linha",
          ]),
        ],
      },
    ],
  },
  {
    title: "Unidade 3",
    description: "Organize arquivos e pastas",
    lessons: [
      {
        title: "Pastas e lixeira",
        questions: [
          list("Para que serve uma pasta?", [
            "Organizar arquivos",
            "Deixar a internet mais rápida",
            "Aumentar o volume",
          ]),
          list("Qual nome ajuda mais a encontrar um arquivo depois?", [
            "Currículo Maria 2026",
            "Documento novo 1",
            "asdfgh",
          ]),
          list("Para onde costuma ir um arquivo excluído no Windows?", [
            "Para a Lixeira",
            "Para o e-mail",
            "Para a impressora",
          ]),
          list("Você apagou um arquivo sem querer. O que fazer?", [
            "Procurar na Lixeira e restaurar",
            "Esvaziar a Lixeira",
            "Trocar o teclado",
          ]),
          list("O que acontece ao mover um arquivo para outra pasta?", [
            "Ele sai da pasta antiga e fica na nova",
            "Ele fica guardado nas duas pastas",
            "Ele é apagado para sempre",
          ]),
          list("Uma pasta pode ter outras pastas dentro dela?", [
            "Sim, e isso ajuda a organizar",
            "Não, só pode ter arquivos",
            "Só se a internet estiver ligada",
          ]),
        ],
      },
      {
        title: "Tipos de arquivo",
        questions: [
          cards("Qual destes arquivos é uma foto?", [
            "praia.jpg",
            "musica.mp3",
            "carta.docx",
          ]),
          cards("Qual destes arquivos é uma música?", [
            "festa.mp3",
            "festa.png",
            "festa.pdf",
          ]),
          cards("Qual destes arquivos é um vídeo?", [
            "aula.mp4",
            "aula.txt",
            "aula.jpg",
          ]),
          list("O que é a extensão de um arquivo?", [
            "O final do nome, que indica o tipo",
            "O tamanho que ele ocupa",
            "A data em que foi criado",
          ]),
          list("Por que o PDF é bom para enviar documentos?", [
            "Porque costuma manter a mesma aparência",
            "Porque nunca pode conter vírus",
            "Porque só abre em celulares",
          ]),
          list("Para que serve um arquivo .zip?", [
            "Juntar e compactar arquivos",
            "Tocar músicas sem internet",
            "Aumentar a qualidade das fotos",
          ]),
        ],
      },
      {
        title: "Espaço e cópias",
        questions: [
          cards("Qual destes é o maior?", ["1 GB", "1 MB", "1 KB"]),
          list("O que normalmente ocupa mais espaço?", [
            "Um filme",
            "Uma foto",
            "Um texto curto",
          ]),
          list("O que é um backup?", [
            "Uma cópia de segurança dos arquivos",
            "Um programa que acelera o computador",
            "Uma pasta com arquivos apagados",
          ]),
          list("Qual é o melhor lugar para guardar um backup?", [
            "Fora do computador, como na nuvem ou em um HD externo",
            "Na mesma pasta do arquivo original",
            "Na Lixeira do computador",
          ]),
          list("O que é guardar um arquivo na nuvem?", [
            "Guardar pela internet, em computadores de uma empresa",
            "Guardar na memória RAM do computador",
            "Guardar em uma pasta sem nome",
          ]),
          list("O disco está quase cheio. O que ajuda?", [
            "Apagar o que não usa e esvaziar a Lixeira",
            "Diminuir o brilho da tela",
            "Criar mais pastas vazias",
          ]),
        ],
      },
    ],
  },
  {
    title: "Unidade 4",
    description: "Navegue na internet",
    lessons: [
      {
        title: "O navegador",
        questions: [
          cards("Qual destes é um navegador?", ["Chrome", "Windows", "Excel"]),
          list("Para que serve o navegador?", [
            "Abrir páginas da internet",
            "Editar as peças do computador",
            "Imprimir sem usar papel",
          ]),
          list("Onde você digita o endereço de um site?", [
            "Na barra de endereços",
            "Na Lixeira",
            "Na área de trabalho",
          ]),
          list("Para que servem as abas do navegador?", [
            "Manter várias páginas abertas",
            "Proteger o monitor contra riscos",
            "Aumentar o tamanho das letras",
          ]),
          list("O que o botão de atualizar faz?", [
            "Carrega a página de novo",
            "Fecha todas as abas",
            "Apaga o histórico",
          ]),
          list("O que é um link?", [
            "Um texto ou imagem que leva a outra página",
            "Um cabo que liga o monitor",
            "Uma senha para entrar no site",
          ]),
        ],
      },
      {
        title: "Pesquisar bem",
        questions: [
          cards("Qual destes é um site de busca?", [
            "Google",
            "Word",
            "Windows",
          ]),
          list("Qual busca encontra uma receita com mais facilidade?", [
            "receita bolo de cenoura simples",
            "quero comer uma coisa gostosa",
            "comida",
          ]),
          list("Como achar uma frase exata no Google?", [
            "Colocando a frase entre aspas",
            "Escrevendo tudo em maiúsculas",
            "Repetindo a frase três vezes",
          ]),
          list("O que indica a palavra Patrocinado em um resultado?", [
            "Que é um anúncio pago",
            "Que é o site mais confiável",
            "Que é um site do governo",
          ]),
          list("Como saber se uma notícia é verdadeira?", [
            "Conferindo em outras fontes confiáveis",
            "Vendo se muita gente compartilhou",
            "Vendo se o título chama atenção",
          ]),
          list("O que significa fazer um download?", [
            "Trazer um arquivo da internet para o aparelho",
            "Enviar um arquivo do aparelho para a internet",
            "Apagar um arquivo da internet",
          ]),
        ],
      },
      {
        title: "E-mail",
        questions: [
          cards("Qual destes é um endereço de e-mail?", [
            "ana@exemplo.com",
            "www.exemplo.com",
            "ana.exemplo",
          ]),
          list("Para que serve o campo Assunto?", [
            "Resumir o tema da mensagem",
            "Escrever a sua senha",
            "Colocar o endereço de quem recebe",
          ]),
          list("O que é um anexo?", [
            "Um arquivo enviado junto com o e-mail",
            "Um e-mail que foi apagado",
            "Uma resposta automática",
          ]),
          list("O que é spam?", [
            "Mensagem indesejada enviada em massa",
            "Mensagem de um amigo próximo",
            "Mensagem que você ainda não terminou",
          ]),
          list("O que faz o botão Encaminhar?", [
            "Envia a mensagem recebida para outra pessoa",
            "Responde a quem enviou a mensagem",
            "Apaga a mensagem recebida",
          ]),
          list("Para que serve o campo Cco?", [
            "Enviar cópia sem mostrar o endereço aos outros",
            "Enviar o e-mail com mais velocidade",
            "Corrigir os erros do texto",
          ]),
        ],
      },
    ],
  },
  {
    title: "Unidade 5",
    description: "Proteja-se no mundo digital",
    lessons: [
      {
        title: "Senhas seguras",
        questions: [
          cards("Qual destas senhas é a mais forte?", [
            "Lua7!Cafe-Trem92",
            "123456",
            "maria1990",
          ]),
          list("Por que não usar a mesma senha em tudo?", [
            "Se uma vazar, as outras contas ficam em risco",
            "Porque os sites não permitem",
            "Porque a senha perde a validade",
          ]),
          list("O que é a verificação em duas etapas?", [
            "Uma segunda confirmação além da senha",
            "Digitar a mesma senha duas vezes",
            "Ter dois e-mails diferentes",
          ]),
          list("Qual é um bom jeito de guardar muitas senhas?", [
            "Usar um gerenciador de senhas",
            "Colar um papel no monitor",
            "Mandar para um grupo de mensagens",
          ]),
          list("Alguém liga dizendo ser do banco e pede sua senha. E agora?", [
            "Não informar e ligar para o número oficial",
            "Informar só metade da senha",
            "Informar se a pessoa souber seu nome",
          ]),
          list("O que fazer se você achar que descobriram sua senha?", [
            "Trocar a senha o quanto antes",
            "Esperar para ver o que acontece",
            "Desligar o monitor",
          ]),
        ],
      },
      {
        title: "Golpes na internet",
        questions: [
          list("O que é phishing?", [
            "Um golpe que imita empresas para roubar dados",
            "Um programa que organiza fotos",
            "Um jeito de deixar a internet mais rápida",
          ]),
          list("Qual mensagem parece golpe?", [
            "Você ganhou um prêmio! Clique agora e informe seus dados",
            "Oi, a reunião de amanhã mudou para as 15h",
            "Segue a foto do almoço de domingo",
          ]),
          list("Um amigo pede dinheiro por um número novo. O que fazer?", [
            "Ligar para o número antigo e confirmar",
            "Transferir logo para ajudar",
            "Mandar seus dados do banco",
          ]),
          list("Chegou um link estranho por mensagem. O que fazer?", [
            "Não clicar e conferir com quem enviou",
            "Clicar para ver o que é",
            "Repassar para os amigos testarem",
          ]),
          list("O cadeado no navegador garante que o site é honesto?", [
            "Não, só indica que a conexão é protegida",
            "Sim, todo site com cadeado é confiável",
            "Sim, desde que o site seja bonito",
          ]),
          list("Qual sinal é comum em golpes?", [
            "Pressa para você decidir na hora",
            "Mensagem com o seu nome correto",
            "Texto sem nenhuma imagem",
          ]),
        ],
      },
      {
        title: "Cuidados no dia a dia",
        questions: [
          list("O que é um vírus de computador?", [
            "Um programa feito para causar danos",
            "Uma sujeira dentro do teclado",
            "Uma doença que passa pelo mouse",
          ]),
          list("Por que instalar as atualizações do sistema?", [
            "Porque corrigem falhas de segurança",
            "Porque apagam os arquivos antigos",
            "Porque deixam a tela maior",
          ]),
          list("De onde é mais seguro baixar programas?", [
            "Do site oficial ou da loja de aplicativos",
            "De um link recebido em um grupo",
            "Do primeiro anúncio que aparecer",
          ]),
          list("Você usou um computador público. O que fazer ao terminar?", [
            "Sair de todas as suas contas",
            "Deixar as contas abertas",
            "Salvar a senha no navegador",
          ]),
          list("O que é melhor evitar em um Wi-Fi público?", [
            "Acessar a conta do banco",
            "Ler as notícias do dia",
            "Ver a previsão do tempo",
          ]),
          list("Por que bloquear a tela ao sair de perto do computador?", [
            "Para outras pessoas não mexerem nele",
            "Para o computador ficar mais leve",
            "Para a internet não cair",
          ]),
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
