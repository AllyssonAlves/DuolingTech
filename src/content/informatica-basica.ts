// Course content. The first answer of each question is the correct one;
// buildOptions() mixes the order before saving.

type Question = {
  type: "SELECT" | "ASSIST";
  question: string;
  answers: [string, string, string];
  images?: [string, string, string];
};

type Lesson = {
  title: string;
  // Short study notes shown before the questions
  summary: string[];
  questions: Question[];
};
type Unit = {
  title: string;
  description: string;
  goal: string;
  lessons: Lesson[];
};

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
    goal: "Conhecer a história da informática, separar hardware de software e reconhecer os dispositivos de entrada e saída.",
    lessons: [
      {
        title: "Evolução dos computadores e da Web",
        summary: [
          "Os primeiros computadores ocupavam salas inteiras e usavam válvulas. Depois vieram os transistores e os chips, e as máquinas ficaram menores e mais rápidas.",
          "A Web 1.0 era quase só leitura, a 2.0 trouxe a participação das pessoas e a 3.0 fala em dados conectados.",
          "Informática é o tratamento da informação por meio de computadores.",
        ],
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
          cards(
            "O que os primeiros computadores eletrônicos usavam para funcionar?",
            ["Válvulas", "Chips de silício", "Telas de toque"],
          ),
          cards(
            "Qual computador eletrônico famoso ficou pronto nos anos 1940?",
            ["ENIAC", "iPhone", "Windows 95"],
          ),
          cards("O que substituiu as válvulas nos computadores?", [
            "Os transistores",
            "As pilhas comuns",
            "Os disquetes",
          ]),
          cards(
            "Publicar um vídeo e receber comentários é típico de qual fase?",
            ["Web 2.0", "Web 1.0", "Web 0.5"],
          ),
        ],
      },
      {
        title: "Nomes e empresas da tecnologia",
        summary: [
          "Bill Gates e Paul Allen fundaram a Microsoft em 1975. Steve Jobs e Steve Wozniak fundaram a Apple em 1976, com Ronald Wayne.",
          "Tim Berners-Lee criou a Web. Larry Page e Sergey Brin fundaram o Google em 1998.",
          "Ada Lovelace escreveu, no século 19, o que é considerado o primeiro programa de computador.",
        ],
        questions: [
          cards("Quem fundou a Microsoft com Paul Allen?", [
            "Bill Gates",
            "Steve Jobs",
            "Larry Page",
          ]),
          cards("Steve Jobs e Steve Wozniak estão ligados a qual empresa?", [
            "Apple",
            "Microsoft",
            "Intel",
          ]),
          cards("Quem criou a Web (World Wide Web)?", [
            "Tim Berners-Lee",
            "Bill Gates",
            "Mark Zuckerberg",
          ]),
          list("Quem fundou o Google?", [
            "Larry Page e Sergey Brin",
            "Bill Gates e Paul Allen",
            "Steve Jobs e Steve Wozniak",
          ]),
          cards(
            "Quem é lembrada como a primeira pessoa a escrever um programa?",
            ["Ada Lovelace", "Marie Curie", "Frida Kahlo"],
          ),
          cards("Qual matemático é chamado de pai da computação?", [
            "Alan Turing",
            "Isaac Newton",
            "Pitágoras",
          ]),
          list("A Intel e a AMD são conhecidas por fabricar o quê?", [
            "Processadores",
            "Impressoras",
            "Papel fotográfico",
          ]),
          cards("Qual sistema para celulares é mantido pelo Google?", [
            "Android",
            "iOS",
            "Windows 11",
          ]),
          cards("Quem criou o Linux em 1991?", [
            "Linus Torvalds",
            "Steve Jobs",
            "Alan Turing",
          ]),
          cards("Qual destes é um software livre, com código aberto?", [
            "LibreOffice",
            "Microsoft Office",
            "Adobe Photoshop",
          ]),
        ],
      },
      {
        title: "Hardware e software",
        summary: [
          "Hardware é a parte física: processador, memória, disco, teclado. Software são os programas.",
          "A memória RAM guarda o que está em uso e se apaga ao desligar. O SSD e o HD guardam os arquivos.",
          "O sistema operacional é um software. Os aplicativos rodam sobre ele.",
        ],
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
          cards("Qual destes você consegue tocar com a mão?", [
            "Placa-mãe",
            "Navegador",
            "Planilha",
          ]),
          list("O Writer é um software de que tipo?", [
            "Aplicativo",
            "Sistema operacional",
            "Peça interna",
          ]),
          list("O que acontece com a RAM quando o computador é desligado?", [
            "O conteúdo dela se apaga",
            "O conteúdo vai para a impressora",
            "O conteúdo dobra de tamanho",
          ]),
          cards("Trocar uma peça queimada é mexer em qual parte?", [
            "No hardware",
            "No software",
            "Na internet",
          ]),
        ],
      },
      {
        title: "Por dentro do computador",
        summary: [
          "O gabinete reúne a placa-mãe, o processador, a memória, o disco e a fonte.",
          "O tamanho dos arquivos é medido em KB, MB, GB e TB, do menor para o maior.",
          "O SSD é mais rápido que o HD porque não tem partes que giram.",
        ],
        questions: [
          cards("Qual peça liga todas as outras dentro do gabinete?", [
            "A placa-mãe",
            "A webcam",
            "O monitor",
          ]),
          list("O que a fonte de alimentação faz?", [
            "Fornece energia às peças",
            "Guarda os arquivos e as fotos",
            "Mostra as imagens",
          ]),
          cards("Qual destas medidas é a maior?", ["TB", "MB", "KB"]),
          cards("Um byte é formado por quantos bits?", ["8", "2", "100"]),
          list("Por que o SSD é mais rápido que o HD?", [
            "Não tem partes que giram",
            "É ligado direto na tomada",
            "É maior e mais pesado",
          ]),
          list("O que a placa de vídeo processa?", [
            "As imagens da tela",
            "O papel da impressora",
            "A senha do Wi-Fi",
          ]),
          list(
            "O computador fica lento com muitos programas abertos. O que está faltando?",
            ["Memória RAM", "Papel na impressora", "Volume no som"],
          ),
          list("O que o cooler faz?", [
            "Resfria o processador",
            "Aumenta a internet",
            "Grava os arquivos",
          ]),
          cards("Qual destes guarda arquivos e cabe no bolso?", [
            "Pen drive",
            "Gabinete",
            "Estabilizador",
          ]),
          cards("Uma foto tem 4 MB. Cerca de quantas cabem em 1 GB?", [
            "250",
            "4",
            "10 mil",
          ]),
        ],
      },
      {
        title: "Entrada e saída",
        summary: [
          "Entrada: você manda dados ao computador (teclado, mouse, microfone, webcam, scanner).",
          "Saída: o computador devolve o resultado (monitor, impressora, caixa de som).",
          "Alguns fazem os dois, como a tela sensível ao toque e a impressora multifuncional.",
        ],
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
          cards("O scanner é um dispositivo de quê?", [
            "Entrada",
            "Saída",
            "Energia",
          ]),
          cards("A impressora comum é um dispositivo de quê?", [
            "Saída",
            "Entrada",
            "Armazenamento",
          ]),
          list("O que a multifuncional faz além de imprimir?", [
            "Digitaliza documentos",
            "Resfria o computador",
            "Aumenta a memória",
          ]),
          list(
            "Para participar de uma aula por vídeo e falar, o que é preciso?",
            ["Webcam e microfone", "Impressora e scanner", "Pen drive e mouse"],
          ),
        ],
      },
      {
        title: "Na prática: escolher e usar o computador",
        summary: [
          "Antes de comprar, pense no uso: estudar pede menos do que editar vídeos.",
          "Um computador para estudo se beneficia de SSD e de memória RAM suficiente.",
          "Desligue pelo menu do sistema e evite cabos soltos, poeira e líquidos por perto.",
        ],
        questions: [
          list(
            "Um aluno vai levar o computador para a escola todo dia. O que indicar?",
            ["Notebook", "Computador de mesa", "Servidor"],
          ),
          cards("Qual item importa mais para abrir os programas rápido?", [
            "SSD",
            "Cor do gabinete",
            "Tamanho da caixa",
          ]),
          list("O som não sai. O que verificar primeiro?", [
            "O volume e o cabo da caixa",
            "A tinta da impressora",
            "A pasta da Lixeira",
          ]),
          list("O monitor está preto, mas o computador ligou. O que olhar?", [
            "O cabo e a energia do monitor",
            "A senha do seu e-mail",
            "O tamanho da fonte do texto",
          ]),
          list("Qual é a forma correta de desligar o computador?", [
            "Pelo menu Iniciar",
            "Puxando a tomada",
            "Fechando a tampa do monitor",
          ]),
          list("Por que não deixar um copo de água perto do teclado?", [
            "O líquido pode danificar as peças",
            "O líquido deixa a internet lenta",
            "O teclado muda de idioma",
          ]),
          list("Para que serve um nobreak?", [
            "Manter ligado por um tempo sem energia",
            "Aumentar a velocidade do processador",
            "Imprimir sem gastar tinta",
          ]),
          cards(
            "Você quer levar um trabalho para outro computador sem internet. O que usar?",
            ["Pen drive", "Webcam", "Microfone"],
          ),
          list("O que é um driver?", [
            "Um programa que faz a peça funcionar",
            "Um cabo que liga dois monitores",
            "Um jogo que vem no computador",
          ]),
          list("Qual destes serve de entrada em uma loja, no caixa?", [
            "Leitor de código de barras",
            "Impressora de cupom",
            "Caixa de som",
          ]),
        ],
      },
    ],
  },
  {
    title: "Unidade 2 · Windows",
    description: "Aula 4 · AV1",
    goal: "Usar a área de trabalho, o menu Iniciar, a barra de tarefas, os ícones e as janelas com segurança e rapidez.",
    lessons: [
      {
        title: "Área de trabalho",
        summary: [
          "A área de trabalho é a primeira tela depois de entrar no Windows. Nela ficam ícones, a barra de tarefas e o plano de fundo.",
          "O botão direito abre opções como Exibir, Classificar por e Personalizar.",
          "Atalho é um ícone que aponta para um programa ou arquivo guardado em outro lugar.",
        ],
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
          list("O que aparece ao clicar com o botão direito em um ícone?", [
            "Um menu com opções para ele",
            "A tela de desligar",
            "O histórico da internet",
          ]),
          list("O que acontece se você apagar um atalho?", [
            "O programa continua instalado",
            "O programa é desinstalado",
            "O computador reinicia",
          ]),
          list("Como reconhecer um ícone de atalho?", [
            "Ele tem uma pequena seta",
            "Ele fica piscando",
            "Ele é sempre vermelho",
          ]),
          list("Onde mudar o tamanho dos ícones da área de trabalho?", [
            "Botão direito e depois Exibir",
            "Botão direito e depois Colar",
            "No volume da barra de tarefas",
          ]),
        ],
      },
      {
        title: "Menu Iniciar e barra de tarefas",
        summary: [
          "O menu Iniciar abre pela tecla Windows. É só começar a digitar para pesquisar um programa.",
          "Em Ligar/Desligar você escolhe Suspender, Desligar ou Reiniciar.",
          "Programas fixados na barra de tarefas ficam sempre à mão, mesmo fechados.",
        ],
        questions: [
          cards("Qual tecla abre o menu Iniciar?", ["Windows", "Esc", "Tab"]),
          list("Qual é o jeito mais rápido de achar a Calculadora?", [
            "Abrir o Iniciar e digitar calculadora",
            "Abrir todas as pastas do disco",
            "Reiniciar o computador",
          ]),
          list("O que faz a opção Reiniciar?", [
            "Desliga e liga de novo",
            "Apaga os arquivos",
            "Fecha só o navegador",
          ]),
          list("O que faz a opção Suspender?", [
            "Economiza energia e mantém tudo aberto",
            "Fecha os programas e apaga o que não foi salvo",
            "Remove o usuário",
          ]),
          list("Para que serve fixar um programa na barra de tarefas?", [
            "Abrir com um clique",
            "Deixar o programa mais leve",
            "Bloquear o uso por outros",
          ]),
          cards("Qual atalho bloqueia o computador?", [
            "Windows + L",
            "Windows + E",
            "Windows + D",
          ]),
          list("Onde escolher a rede Wi-Fi?", [
            "Na área de notificações",
            "No menu que abre a Lixeira",
            "No Bloco de Notas",
          ]),
          list("Como deixar a barra de tarefas escondida quando não é usada?", [
            "Nas configurações da barra",
            "Apagando os ícones dela",
            "Desligando o monitor",
          ]),
          list("O relógio está errado. Onde ajustar?", [
            "Em Data e hora, nas Configurações",
            "No menu Arquivo, dentro do LibreOffice Writer",
            "Nas opções da impressora",
          ]),
          list(
            "Você vai sair da mesa por cinco minutos. O que é mais seguro fazer?",
            ["Bloquear a tela", "Deixar tudo aberto", "Desligar o monitor"],
          ),
        ],
      },
      {
        title: "Ícones e Lixeira",
        summary: [
          "Para selecionar vários ícones, clique neles com Ctrl ou arraste o mouse em volta.",
          "Em Exibir você liga Organizar automaticamente e também oculta os ícones.",
          "Arquivos excluídos vão para a Lixeira. Restaurar devolve o arquivo; Esvaziar apaga de vez.",
        ],
        questions: [
          list("Como mover um ícone na área de trabalho?", [
            "Clicar, segurar e arrastar",
            "Dar dois cliques rápidos",
            "Apertar Esc",
          ]),
          list("Como selecionar vários ícones próximos de uma vez?", [
            "Arrastar o mouse em volta deles",
            "Dar dois cliques em cada um",
            "Apertar a tecla F5",
          ]),
          list("O que faz Organizar ícones automaticamente?", [
            "Alinha os ícones em colunas",
            "Apaga os ícones repetidos",
            "Muda a cor dos ícones",
          ]),
          list(
            "Todos os ícones sumiram da área de trabalho. O que verificar?",
            [
              "Mostrar ícones, em Exibir",
              "A tinta da impressora",
              "O volume do som",
            ],
          ),
          list("O que acontece ao restaurar um arquivo da Lixeira?", [
            "Ele volta para a pasta original",
            "Ele vai para a pasta Downloads e muda de nome",
            "Ele vira um atalho",
          ]),
          list("O que acontece ao esvaziar a Lixeira?", [
            "Os arquivos saem de vez dela",
            "Os arquivos voltam às pastas",
            "Os arquivos são compactados",
          ]),
          cards("Qual atalho exclui sem passar pela Lixeira?", [
            "Shift + Delete",
            "Ctrl + Delete",
            "Alt + Tab",
          ]),
          list(
            "Você apagou um arquivo de um pen drive. O que costuma acontecer?",
            [
              "Ele não vai para a Lixeira",
              "Ele vai para a nuvem",
              "Ele fica duplicado",
            ],
          ),
          list("Como criar um atalho de uma pasta na área de trabalho?", [
            "Botão direito, Enviar para, Área de trabalho",
            "Botão direito, Propriedades, Compartilhar e OK",
            "Botão esquerdo, Imprimir, OK",
          ]),
          list("Por que manter poucos ícones na área de trabalho?", [
            "Fica mais fácil achar as coisas",
            "O monitor gasta menos energia",
            "O teclado funciona melhor",
          ]),
        ],
      },
      {
        title: "Janelas e atalhos",
        summary: [
          "Todo programa abre em uma janela, com botões para minimizar, maximizar e fechar.",
          "Alt + Tab troca de janela. Windows + D mostra a área de trabalho. Windows + E abre o Explorador.",
          "Se um programa travar, espere um pouco e use o Gerenciador de Tarefas.",
        ],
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
          cards("Qual atalho fecha a janela atual?", [
            "Alt + F4",
            "Ctrl + F",
            "Shift + F10",
          ]),
          list("Qual atalho abre direto o Gerenciador de Tarefas?", [
            "Ctrl + Shift + Esc",
            "Ctrl + Alt + P",
            "Windows + E",
          ]),
          list("Qual atalho captura uma parte da tela?", [
            "Windows + Shift + S",
            "Windows + L",
            "Alt + F4",
          ]),
          cards("Qual atalho desfaz a última ação?", [
            "Ctrl + Z",
            "Ctrl + P",
            "Ctrl + N",
          ]),
        ],
      },
      {
        title: "Componentes e organização das janelas",
        summary: [
          "A barra de título fica no topo e mostra o nome. É por ela que se arrasta a janela.",
          "A barra de rolagem aparece quando o conteúdo não cabe na tela.",
          "Windows + seta para o lado encaixa a janela em metade da tela.",
        ],
        questions: [
          list("Onde aparece o nome do programa ou arquivo aberto?", [
            "Na barra de título",
            "Na barra de rolagem",
            "No botão de fechar",
          ]),
          list("Quando a barra de rolagem aparece?", [
            "Quando o conteúdo não cabe na janela",
            "Quando há muitas janelas abertas ao mesmo tempo",
            "Quando a internet cai",
          ]),
          list("Por onde você arrasta uma janela?", [
            "Pela barra de título",
            "Pela barra de rolagem",
            "Pelo botão X",
          ]),
          list("O que faz o botão Maximizar?", [
            "A janela ocupa a tela toda",
            "A janela é fechada",
            "A janela vai para a barra",
          ]),
          list("Como mudar o tamanho de uma janela?", [
            "Arrastando a borda dela",
            "Clicando no relógio",
            "Apertando F2",
          ]),
          list("Como colocar duas janelas lado a lado?", [
            "Windows + seta para o lado",
            "Ctrl + seta para cima",
            "Shift + Delete",
          ]),
          list("Para que serve deixar duas janelas lado a lado?", [
            "Consultar uma e escrever na outra",
            "Dobrar a velocidade da internet",
            "Economizar papel",
          ]),
          list("Onde ficam os menus Arquivo e Editar em muitos programas?", [
            "Na barra de menus",
            "Na área de notificações",
            "Na Lixeira",
          ]),
          list("O que acontece ao dar dois cliques na barra de título?", [
            "Maximiza ou restaura a janela",
            "Fecha o programa e apaga o arquivo",
            "Abre a Lixeira",
          ]),
          list("O que mostra a barra de endereço no Explorador?", [
            "O caminho da pasta aberta",
            "O nome de quem criou a pasta",
            "A data de hoje",
          ]),
        ],
      },
      {
        title: "Na prática: Windows",
        summary: [
          "Faça cada situação em um computador, sempre que puder, antes de responder.",
          "Lembre dos atalhos: Windows + L, Windows + E, Alt + Tab, Ctrl + Z.",
          "Na dúvida, o botão direito do mouse mostra o que dá para fazer.",
        ],
        questions: [
          cards(
            "Você está com cinco programas abertos e quer ver a área de trabalho. O que usar?",
            ["Windows + D", "Windows + L", "Ctrl + P"],
          ),
          list("O professor pediu um print de uma parte da tela. O que usar?", [
            "Windows + Shift + S",
            "Alt + F4",
            "Ctrl + Z",
          ]),
          list("Você usa o Writer todo dia. Como deixar o acesso mais fácil?", [
            "Fixar na barra de tarefas",
            "Reinstalar toda semana",
            "Copiar o programa para o pen drive",
          ]),
          list("Alguém ocultou os ícones de brincadeira. Como resolver?", [
            "Botão direito, Exibir, Mostrar ícones",
            "Botão direito, Nova pasta, Renomear ícones",
            "Trocar o monitor",
          ]),
          cards(
            "O mouse parou de funcionar. Qual atalho fecha a janela atual?",
            ["Alt + F4", "Ctrl + A", "Windows + D"],
          ),
          list("A letra da tela está pequena demais. Onde mudar?", [
            "Em Configurações, na parte de Tela",
            "Em Configurações, na parte de Contas",
            "Na Calculadora",
          ]),
          list("Você quer escrever um resumo lendo um PDF. Como organizar?", [
            "PDF de um lado e editor do outro",
            "Fechar o PDF e lembrar de tudo",
            "Imprimir o editor de textos",
          ]),
          list(
            "O Windows pede para reiniciar após atualizar. O que fazer antes?",
            [
              "Salvar os trabalhos abertos",
              "Apagar os trabalhos abertos",
              "Tirar o cabo do monitor",
            ],
          ),
          list("Qual destes é um bom motivo para reiniciar?", [
            "O sistema está lento e estranho",
            "O papel da impressora acabou",
            "A pasta tem nome comprido",
          ]),
          list(
            "Você só quer desligar a tela para ir almoçar. O que é mais indicado?",
            [
              "Bloquear ou suspender",
              "Desinstalar os programas",
              "Esvaziar a Lixeira",
            ],
          ),
        ],
      },
    ],
  },
  {
    title: "Unidade 3 · Arquivos e programas do Windows",
    description: "Aulas 5 a 8 · AV1",
    goal: "Organizar arquivos e pastas, entender as extensões e conhecer os programas que vêm com o Windows.",
    lessons: [
      {
        title: "Arquivos e pastas",
        summary: [
          "Arquivo guarda conteúdo. Pasta (ou diretório) guarda arquivos e outras pastas.",
          "Copiar mantém o original. Recortar tira do lugar antigo. Os dois terminam com Colar.",
          "F2 renomeia, Delete exclui e Ctrl + Shift + N cria uma pasta.",
        ],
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
          list("O que uma pasta pode guardar?", [
            "Arquivos e outras pastas",
            "Somente arquivos do mesmo tipo",
            "Somente fotos",
          ]),
          cards("Qual tecla manda o arquivo selecionado para a Lixeira?", [
            "Delete",
            "F2",
            "Home",
          ]),
          cards("Qual atalho seleciona todos os arquivos da pasta?", [
            "Ctrl + A",
            "Ctrl + T",
            "Ctrl + S",
          ]),
          list("Qual nome ajuda mais a achar o arquivo depois?", [
            "trabalho-redes-2027",
            "documento1",
            "aaaaaa",
          ]),
        ],
      },
      {
        title: "Copiar, mover e selecionar",
        summary: [
          "Ctrl + C copia, Ctrl + X recorta e Ctrl + V cola.",
          "Shift seleciona uma sequência. Ctrl seleciona arquivos separados.",
          "Ao arrastar dentro do mesmo disco, o arquivo é movido. Para outro disco, é copiado.",
        ],
        questions: [
          cards("Qual atalho copia?", ["Ctrl + C", "Ctrl + V", "Ctrl + X"]),
          cards("Qual atalho recorta?", ["Ctrl + X", "Ctrl + C", "Ctrl + Z"]),
          cards("Qual atalho cola?", ["Ctrl + V", "Ctrl + P", "Ctrl + B"]),
          list("Como selecionar do primeiro ao décimo arquivo da lista?", [
            "Clicar no primeiro e, com Shift, no décimo",
            "Clicar no primeiro e, com Alt, no último da pasta",
            "Clicar no primeiro e apertar Esc",
          ]),
          cards(
            "Você copiou um arquivo e colou em outra pasta. Quantos existem agora?",
            ["2", "1", "3"],
          ),
          cards(
            "Você recortou um arquivo e colou em outra pasta. Quantos existem agora?",
            ["1", "2", "Nenhum"],
          ),
          cards(
            "Você arrasta um arquivo do computador para o pen drive. O que acontece?",
            ["Ele é copiado", "Ele é apagado", "Ele é renomeado"],
          ),
          cards(
            "Você arrasta um arquivo para outra pasta do mesmo disco. O que acontece?",
            ["Ele é movido", "Ele é compactado", "Ele é impresso"],
          ),
          cards("Você colou no lugar errado. Qual atalho ajuda?", [
            "Ctrl + Z",
            "Ctrl + C",
            "Ctrl + N",
          ]),
          list(
            "Já existe um arquivo com o mesmo nome no destino. O que o Windows faz?",
            [
              "Pergunta se quer substituir",
              "Apaga os dois arquivos na mesma hora",
              "Desliga o computador",
            ],
          ),
        ],
      },
      {
        title: "Extensões e diretórios",
        summary: [
          "A extensão vem depois do último ponto e indica o tipo: .txt, .jpg, .mp3, .mp4, .pdf, .exe.",
          "O caminho mostra onde o arquivo está, como C:\\Projetos\\Site.",
          'O Windows não aceita alguns símbolos em nomes, como \\ / : * ? " < >.',
        ],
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
          cards("Qual destes arquivos é de áudio?", [
            "entrevista.mp3",
            "entrevista.png",
            "entrevista.odt",
          ]),
          cards("Qual destes nomes o Windows não aceita?", [
            "nota 10?.txt",
            "nota-10.txt",
            "nota_10.txt",
          ]),
          list("O que é um diretório?", [
            "O mesmo que uma pasta",
            "O mesmo que um programa",
            "O mesmo que um vírus",
          ]),
          cards("Em relatorio.final.pdf, qual é a extensão?", [
            ".pdf",
            ".final",
            "relatorio",
          ]),
        ],
      },
      {
        title: "Programas do Windows",
        summary: [
          "Alguns programas citados na ementa saíram de linha: o Movie Maker e a Galeria de Fotos do Windows Live foram encerrados. O app Fotos ocupou parte dessas funções.",
          "O Teclado Virtual aparece na tela e ajuda quando o teclado falha.",
          "Cada pessoa pode ter sua conta de usuário, com arquivos e ajustes próprios.",
        ],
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
          list("Para que servia a Galeria de Fotos do Windows Live?", [
            "Organizar e ajustar fotos",
            "Fazer contas",
            "Enviar documentos à impressora",
          ]),
          cards("Qual app do Windows atual abre e edita fotos?", [
            "Fotos",
            "Calculadora",
            "Relógio",
          ]),
          cards("Qual tipo de conta pode instalar programas para todos?", [
            "Administrador",
            "Convidado",
            "Leitor",
          ]),
          list("Quem usa muito o Teclado Virtual?", [
            "Quem tem dificuldade com o teclado físico",
            "Quem precisa que o computador ligue mais rápido",
            "Quem só escuta música",
          ]),
        ],
      },
      {
        title: "Bloco de Notas, WordPad, Paint e Calculadora",
        summary: [
          "Bloco de Notas: texto simples, em .txt. WordPad: texto com formatação básica. A Microsoft retirou o WordPad das versões mais novas do Windows 11.",
          "Paint: desenhos e recortes de imagens.",
          "Calculadora: além da padrão, tem os modos científica, programador e conversores.",
        ],
        questions: [
          cards("Qual extensão o Bloco de Notas usa por padrão?", [
            ".txt",
            ".mp3",
            ".exe",
          ]),
          list("Qual é a diferença entre o WordPad e o Bloco de Notas?", [
            "O WordPad permite mais formatação",
            "O Bloco de Notas permite inserir fotos e tabelas",
            "O WordPad só faz contas",
          ]),
          list("O WordPad não aparece no seu Windows 11. Qual é o motivo?", [
            "Ele foi retirado das versões novas",
            "Ele foi apagado por um vírus",
            "Ele só funciona à noite",
          ]),
          list("Qual ferramenta do Paint escolhe a cor já usada no desenho?", [
            "Selecionador de cores",
            "Borracha",
            "Lupa",
          ]),
          list("Para cortar uma parte da imagem no Paint, o que usar?", [
            "Selecionar e Cortar",
            "Balde de tinta",
            "Texto",
          ]),
          list("O que faz o balde de tinta do Paint?", [
            "Preenche uma área com cor",
            "Apaga tudo o que foi desenhado",
            "Aumenta a imagem",
          ]),
          cards("Qual modo da Calculadora tem seno e raiz?", [
            "Científica",
            "Padrão",
            "Data",
          ]),
          list("Você precisa passar polegadas para centímetros. O que usar?", [
            "O conversor da Calculadora",
            "O balde de tinta do Paint, com a régua",
            "O Bloco de Notas",
          ]),
          list("Onde guardar uma anotação rápida, só com texto?", [
            "Bloco de Notas",
            "Windows Media Player",
            "Gerenciador de Tarefas",
          ]),
          list("Por que programadores usam editores de texto simples?", [
            "O código não pode ter formatação",
            "O código precisa de letras coloridas",
            "O código só abre no Paint",
          ]),
        ],
      },
      {
        title: "Na prática: organizar os arquivos",
        summary: [
          "Crie uma pasta por disciplina e, dentro dela, uma por bimestre.",
          'Use nomes claros, com assunto e data. Evite "novo", "final" e "final2".',
          "Antes de apagar algo, confira se há uma cópia do que importa.",
        ],
        questions: [
          list("Qual organização é melhor para os trabalhos do ano?", [
            "Uma pasta por disciplina",
            "Tudo na área de trabalho",
            "Tudo na Lixeira",
          ]),
          list("Qual nome mostra melhor a versão do trabalho?", [
            "site-v2-2027-03-10",
            "site-final-final",
            "site novo mesmo",
          ]),
          list("Você não lembra onde salvou, só parte do nome. O que fazer?", [
            "Pesquisar no Explorador",
            "Criar o trabalho de novo",
            "Reinstalar o Windows",
          ]),
          list("Você quer ver os arquivos mais novos primeiro. O que fazer?", [
            "Classificar por data",
            "Classificar por tamanho",
            "Renomear todos",
          ]),
          list("Como descobrir o tamanho de uma pasta?", [
            "Botão direito e Propriedades",
            "Botão direito e Copiar",
            "Dois cliques na barra de título",
          ]),
          list(
            "O colega recebeu trabalho.odt e não consegue abrir. O que sugerir?",
            [
              "Instalar o LibreOffice ou pedir em PDF",
              "Mudar o nome do arquivo para trabalho.docx",
              "Apagar e receber de novo",
            ],
          ),
          list("Você vai entregar três arquivos. Qual é o melhor jeito?", [
            "Juntar em uma pasta com seu nome",
            "Mandar com o nome original da câmera",
            "Mandar só o atalho deles",
          ]),
          list("Por que mandar só o atalho não funciona?", [
            "O atalho não leva o arquivo junto",
            "O atalho é grande demais",
            "O atalho tem vírus sempre",
          ]),
          list("Uma foto está em .png e o site só aceita .jpg. O que fazer?", [
            "Abrir no Paint e salvar como JPEG",
            "Mudar o nome da foto para terminar em .jpg",
            "Colocar a foto na Lixeira",
          ]),
          list("O disco está cheio. O que olhar primeiro?", [
            "Downloads e Lixeira",
            "Relógio e volume",
            "Papel de parede",
          ]),
        ],
      },
    ],
  },
  {
    title: "Unidade 4 · Writer: criar e formatar",
    description: "Aulas 9 a 13 · AV1",
    goal: "Criar, formatar, salvar e exportar documentos no LibreOffice Writer, com listas, tabelas, figuras, gráficos e links.",
    lessons: [
      {
        title: "Interface do Writer",
        summary: [
          "No topo ficam a barra de menus, a barra de ferramentas (abrir, salvar, imprimir) e a barra de formatação (fonte, tamanho, negrito).",
          "A régua mostra margens e recuos. A barra de status mostra a página, as palavras e o zoom.",
          "Você pode mostrar ou esconder barras pelo menu Exibir.",
        ],
        questions: [
          list("Onde ficam os botões de abrir, salvar e imprimir?", [
            "Na barra de ferramentas padrão",
            "Na barra de status, na parte de baixo",
            "Na régua",
          ]),
          cards("Qual menu mostra ou esconde as barras?", [
            "Exibir",
            "Tabela",
            "Ajuda",
          ]),
          list("O que a régua mostra?", [
            "As margens e os recuos",
            "A quantidade de tinta",
            "A hora certa",
          ]),
          list("Onde ver quantas palavras o texto tem?", [
            "Na barra de status",
            "Na barra de título",
            "Na régua",
          ]),
          cards("Onde fica o menu para inserir uma figura?", [
            "Em Inserir",
            "Em Janela",
            "Em Ajuda",
          ]),
          cards("Qual atalho cria um documento novo?", [
            "Ctrl + N",
            "Ctrl + S",
            "Ctrl + F4",
          ]),
          cards("Qual atalho abre um documento que já existe?", [
            "Ctrl + O",
            "Ctrl + I",
            "Ctrl + U",
          ]),
          list("O que mostram as marcas de formatação (¶)?", [
            "Onde há espaços e parágrafos",
            "Onde há erros de escrita",
            "Onde há figuras",
          ]),
          list("O LibreOffice é de que tipo?", [
            "Gratuito e de código aberto",
            "Gratuito só nos primeiros trinta dias",
            "Só para celular",
          ]),
          cards("Qual programa do LibreOffice é para textos?", [
            "Writer",
            "Calc",
            "Impress",
          ]),
        ],
      },
      {
        title: "Formatação de texto",
        summary: [
          "Primeiro selecione o trecho, depois formate.",
          "Ctrl + B deixa em negrito, Ctrl + I em itálico e Ctrl + U sublinhado.",
          "O pincel (Clonar formatação) copia o estilo de um trecho para outro.",
        ],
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
          cards("Qual atalho deixa o texto em negrito?", [
            "Ctrl + B",
            "Ctrl + I",
            "Ctrl + P",
          ]),
          cards("Qual atalho deixa o texto em itálico?", [
            "Ctrl + I",
            "Ctrl + B",
            "Ctrl + L",
          ]),
          cards("Qual alinhamento deixa os dois lados do texto retos?", [
            "Justificado",
            "À esquerda",
            "Centralizado",
          ]),
          list("Como usar o pincel em vários trechos seguidos?", [
            "Dando dois cliques nele",
            "Apertando Delete",
            "Fechando o documento",
          ]),
        ],
      },
      {
        title: "Listas, fontes e parágrafos",
        summary: [
          "Lista com marcadores serve para itens sem ordem. Lista numerada serve para sequência.",
          "Fontes sem serifa, como Arial, e com serifa, como Times New Roman, têm aparências diferentes.",
          "Em Formatar > Parágrafo você ajusta recuo, espaçamento e alinhamento.",
        ],
        questions: [
          list("Qual lista usar para os itens de uma compra?", [
            "Com marcadores",
            "Numerada",
            "Nenhuma, tudo junto",
          ]),
          cards("O que faz a tecla Tab no início de um item da lista?", [
            "Cria um subitem",
            "Apaga o item",
            "Salva o arquivo",
          ]),
          list("Como sair de uma lista ao terminar?", [
            "Apertar Enter duas vezes",
            "Apertar Tab até sair da linha",
            "Apertar Ctrl + P",
          ]),
          cards("Qual destas é uma fonte com serifa?", [
            "Times New Roman",
            "Arial",
            "Verdana",
          ]),
          list("Onde mudar o espaço entre as linhas?", [
            "Em Formatar, Parágrafo",
            "Em Arquivo, Imprimir",
            "Em Ferramentas, Ortografia",
          ]),
          list("Por que não criar recuo com vários espaços?", [
            "O texto fica desalinhado",
            "O arquivo é apagado",
            "A fonte muda sozinha",
          ]),
          list("Quantas fontes usar em um trabalho escolar?", [
            "Uma ou duas",
            "Seis ou mais",
            "Uma por parágrafo",
          ]),
          cards("Qual cor de texto é mais fácil de ler no papel?", [
            "Preta",
            "Amarela",
            "Cinza bem claro",
          ]),
          list("O que é o espaçamento entre parágrafos?", [
            "A distância entre um e outro",
            "A distância entre o texto e a margem",
            "O número de páginas",
          ]),
          list("Qual texto combina com lista numerada?", [
            "Uma receita passo a passo",
            "Os nomes dos amigos",
            "As cores preferidas",
          ]),
        ],
      },
      {
        title: "Salvar, abrir e exportar",
        summary: [
          "O Writer salva em .odt. Também abre e salva .docx, do Word.",
          "PDF mantém a aparência em qualquer aparelho e é bom para entregar trabalhos.",
          "Salve cedo e salve sempre: Ctrl + S.",
        ],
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
          cards("Em qual menu fica a opção Exportar como PDF?", [
            "Arquivo",
            "Editar",
            "Formatar",
          ]),
          cards(
            "O colega usa o Word. Em qual formato salvar para ele editar?",
            [".docx", ".mp4", ".png"],
          ),
          list("Quando dar o primeiro Ctrl + S em um trabalho novo?", [
            "Logo no começo",
            "Só no final",
            "Só depois de imprimir",
          ]),
          cards("Qual atalho só localiza uma palavra?", [
            "Ctrl + F",
            "Ctrl + B",
            "Ctrl + V",
          ]),
        ],
      },
      {
        title: "Colunas, tabelas e figuras",
        summary: [
          "Tabela organiza dados em linhas (horizontais) e colunas (verticais). Cada quadro é uma célula.",
          "Colunas de texto, como em jornal, ficam em Formatar > Colunas.",
          "Figuras entram pelo menu Inserir. Puxe pelo canto para não deformar.",
        ],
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
          cards("Em uma tabela, as linhas ficam em qual direção?", [
            "Na horizontal",
            "Na vertical",
            "Na diagonal",
          ]),
          cards("Uma tabela de 3 linhas e 4 colunas tem quantas células?", [
            "12",
            "7",
            "34",
          ]),
          cards("Qual tecla passa para a próxima célula da tabela?", [
            "Tab",
            "Esc",
            "F1",
          ]),
          list("Como aumentar uma foto sem deformar?", [
            "Puxando pelo canto",
            "Puxando só pelo lado",
            "Dando dois Enter",
          ]),
        ],
      },
      {
        title: "Gráficos, links e legendas",
        summary: [
          "Um gráfico pode ser inserido pelo menu Inserir e editado no próprio documento.",
          "Ctrl + K insere um hiperlink. Ctrl + clique abre o link.",
          'Legenda identifica figuras e tabelas: "Figura 1 – Tela inicial".',
        ],
        questions: [
          cards("Em qual menu fica a opção de inserir um gráfico?", [
            "Inserir",
            "Editar",
            "Janela",
          ]),
          cards("Qual atalho insere um hiperlink?", [
            "Ctrl + K",
            "Ctrl + J",
            "Ctrl + Z",
          ]),
          cards("Como abrir um link dentro do Writer?", [
            "Ctrl + clique",
            "Shift + Delete",
            "Dois Enter",
          ]),
          list("Um hiperlink pode levar para onde?", [
            "Um site, um arquivo ou outra parte do texto",
            "Só para páginas que foram feitas no próprio Writer",
            "Só para a Lixeira",
          ]),
          list("Como adicionar uma legenda à figura?", [
            "Botão direito e Inserir legenda",
            "Botão direito e Editar com programa externo",
            "Ctrl + Enter",
          ]),
          list("Qual é um bom texto de legenda?", [
            "Figura 1 – Tela inicial do Calc",
            "Figura",
            "Imagem bonita",
          ]),
          list("Qual texto de link é mais claro?", [
            "Edital do curso (PDF)",
            "Clique aqui para ver o arquivo",
            "Link",
          ]),
          list("Para comparar a nota de quatro bimestres, o que inserir?", [
            "Um gráfico",
            "Uma nota de rodapé",
            "Um cabeçalho",
          ]),
          list(
            "Você usou uma foto da internet no trabalho. O que não pode faltar?",
            ["A fonte da imagem", "O preço da imagem", "A senha do site"],
          ),
          list("A figura empurra o texto para longe. O que ajustar?", [
            "A quebra de texto ao redor dela",
            "O tamanho da fonte do título principal",
            "O volume do computador",
          ]),
        ],
      },
    ],
  },
  {
    title: "Unidade 5 · Writer: páginas, ABNT e mala direta",
    description: "Aulas 14 a 20 · AV1",
    goal: "Organizar páginas, revisar o texto, aplicar as normas ABNT, criar mala direta e imprimir.",
    lessons: [
      {
        title: "Organização das páginas",
        summary: [
          "Quebra de página (Ctrl + Enter) começa a próxima parte em uma folha nova.",
          "Cabeçalho fica no topo e rodapé fica embaixo. O que você escreve neles se repete.",
          "Nota de rodapé explica algo no fim da página, com um número no texto.",
        ],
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
          list("Onde colocar o número das páginas para aparecer em todas?", [
            "No cabeçalho ou no rodapé",
            "No meio do primeiro parágrafo",
            "Na legenda da figura",
          ]),
          list("O que acontece com o texto do rodapé?", [
            "Repete em todas as páginas",
            "Aparece somente na primeira página",
            "Some ao imprimir",
          ]),
          list("Como o leitor sabe que existe uma nota de rodapé?", [
            "Por um número pequeno no texto",
            "Por um som do computador",
            "Por uma página em branco",
          ]),
          list("Por que não usar vários Enter para mudar de página?", [
            "O texto sai do lugar ao editar",
            "O arquivo fica com vírus",
            "O Enter gasta a tinta",
          ]),
        ],
      },
      {
        title: "Revisar e visualizar o texto",
        summary: [
          "F7 verifica ortografia e gramática. O corretor ajuda, mas não acha tudo.",
          "Alterar caixa muda entre maiúsculas e minúsculas sem digitar de novo (Shift + F3).",
          "A visualização de impressão mostra como a folha vai sair. O zoom muda só a tela.",
        ],
        questions: [
          list("O que significa uma linha ondulada vermelha sob a palavra?", [
            "Possível erro de escrita",
            "Palavra importante para o texto",
            "Link quebrado",
          ]),
          list(
            "O texto foi digitado todo em MAIÚSCULAS. Como corrigir rápido?",
            ["Usar Alterar caixa", "Digitar tudo de novo", "Diminuir a fonte"],
          ),
          cards("Qual atalho alterna maiúsculas e minúsculas no Writer?", [
            "Shift + F3",
            "Ctrl + F9",
            "Alt + F4",
          ]),
          list("O que o zoom de 200% muda?", [
            "Só o tamanho na tela",
            "O tamanho da letra impressa",
            "A margem da folha",
          ]),
          list("Para que serve a visualização de impressão?", [
            "Conferir a folha antes de imprimir",
            "Corrigir os erros de ortografia do texto",
            "Trocar o idioma",
          ]),
          list("O corretor não marcou nada. O texto está perfeito?", [
            "Não, ainda é preciso ler",
            "Sim, com certeza",
            "Sim, se tiver uma página",
          ]),
          list("Qual erro o corretor pode não perceber?", [
            "Trocar mais por mas",
            "Escrever caza",
            "Escrever compuatdor",
          ]),
          list("Uma palavra correta aparece como erro. O que fazer?", [
            "Adicionar ao dicionário",
            "Escrever a palavra em maiúsculas",
            "Reiniciar o Writer",
          ]),
          cards(
            "O professor quer comentar seu texto sem alterar. O que usar?",
            ["Anotação", "Negrito", "Quebra de página"],
          ),
          list("Qual jeito ajuda a achar erros no próprio texto?", [
            "Ler em voz alta",
            "Diminuir o zoom para 10%",
            "Mudar a cor da folha",
          ]),
        ],
      },
      {
        title: "Normas ABNT",
        summary: [
          "Margens: 3 cm em cima e à esquerda, 2 cm embaixo e à direita. Papel A4.",
          "Fonte tamanho 12 no texto e espaço 1,5 entre linhas.",
          "Citação com mais de três linhas fica recuada (o usual é 4 cm), em letra menor e sem aspas.",
        ],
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
          cards("Na ABNT, qual é a margem esquerda?", ["3 cm", "2 cm", "1 cm"]),
          cards("Na ABNT, qual é a margem inferior?", ["2 cm", "3 cm", "4 cm"]),
          cards("Qual recuo é usado na citação longa?", [
            "4 cm",
            "1 cm",
            "10 cm",
          ]),
          list("Em qual menu do Writer se mudam as margens?", [
            "Formatar, Estilo de página",
            "Arquivo, Imprimir",
            "Ferramentas, Ortografia",
          ]),
        ],
      },
      {
        title: "ABNT: partes do trabalho",
        summary: [
          "A capa traz instituição, autor, título, cidade e ano. Depois vêm folha de rosto e sumário.",
          "O texto tem introdução, desenvolvimento e conclusão. No fim ficam as referências.",
          "Citação curta, de até três linhas, fica no próprio parágrafo, entre aspas e com a fonte.",
        ],
        questions: [
          list("O que não pode faltar na capa?", [
            "O título do trabalho",
            "O número de palavras",
            "A nota esperada",
          ]),
          list("Onde ficam as referências?", [
            "No final do trabalho",
            "Logo depois da introdução",
            "No cabeçalho",
          ]),
          list("Para que serve o sumário?", [
            "Mostrar as partes e as páginas",
            "Resumir o trabalho em poucas linhas",
            "Agradecer à família",
          ]),
          list("Como fica uma citação curta, de até três linhas?", [
            "Entre aspas, no parágrafo",
            "Recuada, em letra menor e sem aspas",
            "Toda em maiúsculas",
          ]),
          cards("Copiar um texto sem dizer de quem é chama-se como?", [
            "Plágio",
            "Sumário",
            "Citação",
          ]),
          cards("Em que ordem ficam as referências?", [
            "Alfabética",
            "Por tamanho",
            "Por cor",
          ]),
          cards("Qual parte apresenta o tema e o objetivo?", [
            "Introdução",
            "Conclusão",
            "Referências",
          ]),
          list("O que é preciso informar ao citar um site?", [
            "Endereço e data de acesso",
            "Cor e tamanho da letra",
            "Senha e usuário",
          ]),
          list("Como criar um sumário que se atualiza no Writer?", [
            "Usando estilos de título",
            "Digitando os pontinhos à mão",
            "Colando uma foto",
          ]),
          list("A partir de qual folha começa a contagem das páginas?", [
            "Da folha de rosto",
            "Da capa",
            "Das referências",
          ]),
        ],
      },
      {
        title: "Mala direta e impressão",
        summary: [
          "A mala direta junta um modelo de texto com uma fonte de dados, como uma planilha.",
          "Cada campo, como Nome, é trocado pelo dado de cada pessoa.",
          "Antes de imprimir, confira páginas, cópias, orientação e papel.",
        ],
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
          cards("Em qual menu fica o assistente de mala direta?", [
            "Ferramentas",
            "Exibir",
            "Tabela",
          ]),
          cards(
            "A planilha tem 30 alunos. Quantas cartas a mala direta gera?",
            ["30", "1", "300"],
          ),
          list("Retrato e paisagem são opções de quê?", [
            "Orientação da folha",
            "Qualidade da impressão",
            "Cor da tinta",
          ]),
          list("O que faz a impressão frente e verso?", [
            "Usa os dois lados da folha",
            "Imprime duas cores",
            "Repete a mesma página",
          ]),
        ],
      },
      {
        title: "Na prática: trabalho completo no Writer",
        summary: [
          "Siga a ordem: escrever, formatar, revisar, visualizar, exportar.",
          "Use estilos e quebras de página em vez de espaços e Enter repetidos.",
          "Guarde o .odt para editar e entregue o PDF.",
        ],
        questions: [
          list("O trabalho está pronto. O que fazer antes de gerar o PDF?", [
            "Revisar com F7 e ler tudo",
            "Apagar o arquivo .odt",
            "Aumentar todas as letras",
          ]),
          cards("Você quer as referências em uma folha nova. O que inserir?", [
            "Quebra de página",
            "Nota de rodapé",
            "Tabela",
          ]),
          list(
            "O nome da escola deve sair em todas as páginas. Onde digitar?",
            ["No cabeçalho", "No primeiro parágrafo", "Na legenda"],
          ),
          list(
            "A secretaria precisa de 200 declarações com nomes diferentes. O que usar?",
            ["Mala direta", "Copiar e colar 200 vezes", "Quebra de coluna"],
          ),
          list(
            "O título está em Arial 14 e os outros em Times 12. Como igualar?",
            ["Usar o pincel de estilo", "Imprimir de novo", "Mudar o zoom"],
          ),
          list("A tabela é larga e não cabe na folha. O que tentar?", [
            "Mudar a folha para paisagem",
            "Apagar metade dos dados",
            "Tirar as bordas",
          ]),
          cards(
            "Você precisa explicar um termo sem cortar a leitura. O que usar?",
            ["Nota de rodapé", "Marca d'água", "Colunas"],
          ),
          cards(
            "O professor pediu o arquivo que não muda de aparência. Qual enviar?",
            ["PDF", "ODT", "TXT"],
          ),
          list(
            "Você precisa corrigir o trabalho amanhã. Qual arquivo guardar?",
            ["O .odt", "Só o PDF", "Só a folha impressa"],
          ),
          list(
            "Você quer testar a impressão sem gastar muito papel. O que fazer?",
            [
              "Imprimir só a página 1",
              "Imprimir dez cópias",
              "Imprimir tudo colorido",
            ],
          ),
        ],
      },
    ],
  },
  {
    title: "Unidade 6 · Calc: planilhas",
    description: "Aulas 21 a 26 · AV1",
    goal: "Montar planilhas no LibreOffice Calc, fazer cálculos, formatar, preencher sequências e imprimir.",
    lessons: [
      {
        title: "Interface do Calc",
        summary: [
          "A planilha é uma grade de colunas (letras) e linhas (números). O arquivo do Calc tem extensão .ods.",
          "A caixa de nome mostra o endereço da célula. A linha de entrada mostra o conteúdo ou a fórmula.",
          "As abas embaixo são as planilhas do arquivo. Ctrl + Home volta para A1.",
        ],
        questions: [
          cards("Qual é a extensão padrão do Calc?", [".ods", ".odt", ".odp"]),
          cards("As colunas são identificadas por quê?", [
            "Letras",
            "Cores",
            "Símbolos",
          ]),
          cards("As linhas são identificadas por quê?", [
            "Números",
            "Letras",
            "Datas",
          ]),
          list("O que a caixa de nome mostra?", [
            "O endereço da célula",
            "O nome de quem fez a planilha",
            "O valor da soma",
          ]),
          list("Onde ver a fórmula que está em uma célula?", [
            "Na linha de entrada",
            "Na barra de status",
            "Na aba da planilha",
          ]),
          cards("Qual atalho leva para a célula A1?", [
            "Ctrl + Home",
            "Ctrl + End",
            "Alt + F4",
          ]),
          cards("Qual tecla permite editar o conteúdo da célula?", [
            "F2",
            "F9",
            "Esc",
          ]),
          list("O que acontece ao apertar Enter em uma célula?", [
            "Confirma e vai para a de baixo",
            "Apaga o conteúdo e volta para A1",
            "Fecha o arquivo",
          ]),
          list("Onde ficam as planilhas do mesmo arquivo?", [
            "Nas abas da parte de baixo",
            "Na área de notificações",
            "No menu Ajuda",
          ]),
          cards("Depois da coluna Z, qual vem?", ["AA", "Z1", "A2"]),
        ],
      },
      {
        title: "Células e intervalos",
        summary: [
          "Célula é o encontro de uma coluna com uma linha. B3 é coluna B, linha 3.",
          "Intervalo é um grupo de células. A1:A5 vai de A1 até A5.",
          "Clique na letra para selecionar a coluna e no número para selecionar a linha.",
        ],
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
          cards("Quantas células há em A1:A10?", ["10", "2", "11"]),
          cards("Quantas células há em B2:D3?", ["6", "5", "4"]),
          cards("Como selecionar a planilha inteira?", [
            "Ctrl + A",
            "Ctrl + S",
            "Ctrl + X",
          ]),
          list("Como selecionar uma linha inteira?", [
            "Clicando no número dela",
            "Clicando na letra da coluna",
            "Clicando na aba",
          ]),
        ],
      },
      {
        title: "Cálculos simples",
        summary: [
          "Toda fórmula começa com o sinal de igual.",
          "Use + para somar, - para subtrair, * para multiplicar, / para dividir e ^ para potência.",
          "Multiplicação e divisão vêm antes. Parênteses mudam a ordem.",
        ],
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
          cards("Quanto resulta em =10-4/2?", ["8", "3", "5"]),
          cards("Quanto resulta em =2^3?", ["8", "6", "5"]),
          cards("Qual fórmula calcula 10% do valor em A1?", [
            "=A1*10%",
            "=A1+10",
            "=10%A1",
          ]),
          list("Uma fórmula mostra #DIV/0!. Qual é o problema?", [
            "Há uma divisão por zero",
            "Falta papel na impressora",
            "O número é grande demais",
          ]),
        ],
      },
      {
        title: "Linhas, colunas e planilhas",
        summary: [
          "Botão direito na letra ou no número permite inserir, excluir e ajustar largura ou altura.",
          "Dois cliques entre duas letras ajustam a coluna ao conteúdo.",
          "A alça de preenchimento (quadradinho no canto) continua sequências.",
        ],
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
          list("Como inserir uma linha no meio da tabela?", [
            "Botão direito no número da linha",
            "Botão direito na aba da planilha",
            "Ctrl + P",
          ]),
          list("Como ajustar a coluna ao tamanho do texto?", [
            "Dois cliques na borda entre as letras",
            "Dois cliques dentro da célula com o texto",
            "Apertar Esc",
          ]),
          cards(
            "Você digita 2 e 4, seleciona os dois e arrasta. O que vem depois?",
            ["6, 8, 10", "2, 4, 2", "5, 6, 7"],
          ),
          cards("Como mudar a ordem das planilhas?", [
            "Arrastando a aba",
            "Apagando a aba",
            "Apertando F2",
          ]),
        ],
      },
      {
        title: "Formatar, localizar e imprimir",
        summary: [
          "Em Formatar > Células você escolhe moeda, data, porcentagem, bordas e cores.",
          "Ctrl + H localiza e substitui. Anotações deixam recados na célula.",
          "Dividir janela mostra duas partes da planilha ao mesmo tempo. Fixar mantém os títulos parados.",
        ],
        questions: [
          list("O valor 25 deve aparecer como R$ 25,00. O que mudar?", [
            "O formato para moeda",
            "A cor da célula",
            "A largura da coluna",
          ]),
          cards("Como 0,5 aparece no formato porcentagem?", [
            "50%",
            "5%",
            "0,5 R$",
          ]),
          list("Para que serve Dividir janela?", [
            "Ver duas partes da planilha juntas",
            "Dividir o conteúdo de uma célula em duas",
            "Imprimir em duas folhas",
          ]),
          cards("Em qual menu ficam Dividir janela e Fixar linhas?", [
            "Exibir",
            "Inserir",
            "Ajuda",
          ]),
          list("Como saber que uma célula tem anotação?", [
            "Há uma marca pequena no canto",
            "O texto da célula fica sublinhado",
            "A célula pisca",
          ]),
          list("O produto mudou de nome em 80 células. O que usar?", [
            "Localizar e substituir",
            "Mesclar células",
            "Classificar",
          ]),
          list("Como imprimir só uma parte da planilha?", [
            "Definindo a área de impressão",
            "Escondendo as colunas com senha",
            "Mudando a fonte",
          ]),
          list("A planilha impressa cortou uma coluna. O que tentar?", [
            "Ajustar a escala ou usar paisagem",
            "Aumentar o zoom da tela antes de imprimir",
            "Trocar o nome da aba",
          ]),
          list("O que faz a formatação condicional com notas abaixo de 6?", [
            "Pode pintar essas notas de vermelho",
            "Pode aumentar essas notas",
            "Pode apagar essas notas",
          ]),
          list("O que as bordas fazem na planilha impressa?", [
            "Mostram as linhas da tabela",
            "Impedem que alguém mude os valores",
            "Somam os valores",
          ]),
        ],
      },
      {
        title: "Na prática: planilhas",
        summary: [
          "Primeira linha com títulos, uma informação por coluna e um registro por linha.",
          "Prefira fórmulas com endereços para o resultado se atualizar.",
          "Ao copiar uma fórmula, o endereço muda junto. O $ trava: $B$1 não muda.",
        ],
        questions: [
          cards("Preço em A2 e quantidade em B2. Como calcular o total?", [
            "=A2*B2",
            "=A2:B2",
            "A2*B2",
          ]),
          cards(
            "A fórmula =A2*B2 foi arrastada para baixo. Como fica na linha 3?",
            ["=A3*B3", "=A2*B2", "=B3*C3"],
          ),
          list("Para que serve o $ em $B$1?", [
            "Travar o endereço ao copiar",
            "Mostrar o valor em dólar",
            "Esconder a célula",
          ]),
          cards("A taxa está em B1 e vale para todos. Qual fórmula copiar?", [
            "=A3*$B$1",
            "=A3*B1",
            "=$A$3*B1",
          ]),
          list("Como organizar uma lista de alunos?", [
            "Uma linha por aluno",
            "Todos em uma célula",
            "Uma planilha por letra",
          ]),
          cards("Como colocar os nomes em ordem alfabética?", [
            "Classificar",
            "Mesclar",
            "Dividir janela",
          ]),
          list("Você digitou =A1+B1, mas aparece o texto. O que pode ser?", [
            "A célula está no formato texto",
            "O computador está sem som",
            "A planilha está impressa",
          ]),
          cards("Compra em B2 e venda em C2. Como calcular o lucro?", [
            "=C2-B2",
            "=B2-C2",
            "=B2+C2",
          ]),
          cards(
            "A conta de luz foi 120 e dividida por 4 pessoas. Qual fórmula?",
            ["=120/4", "=120*4", "=4/120"],
          ),
          list("Por que evitar células mescladas em uma lista?", [
            "Atrapalham ordenar e filtrar",
            "Gastam mais tinta",
            "Apagam as fórmulas do Calc",
          ]),
        ],
      },
    ],
  },
  {
    title: "Unidade 7 · Calc: gráficos",
    description: "Aulas 27 a 30 e 46 a 49 · AV1",
    goal: "Escolher o gráfico certo, montar no Calc e ler os dados com atenção.",
    lessons: [
      {
        title: "Escolha do gráfico",
        summary: [
          "Colunas e barras comparam. Linhas mostram mudança no tempo. Pizza mostra partes de um total.",
          "Selecione os dados com os títulos antes de inserir.",
          "Um gráfico deve responder a uma pergunta de forma rápida.",
        ],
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
          list("Os nomes das categorias são longos. Qual gráfico ajuda?", [
            "Barras horizontais",
            "Pizza com efeito 3D",
            "Linhas",
          ]),
          cards("Como o orçamento da casa se divide? Qual gráfico usar?", [
            "Pizza",
            "Linhas",
            "Dispersão",
          ]),
          cards("Qual gráfico mostra a relação entre altura e peso?", [
            "Dispersão",
            "Pizza",
            "Rosca",
          ]),
          list("Quantas fatias deixam a pizza fácil de ler?", [
            "Até cinco ou seis",
            "Mais de vinte",
            "Exatamente cem",
          ]),
        ],
      },
      {
        title: "Criar o gráfico no Calc",
        summary: [
          "Selecione os dados e use Inserir > Gráfico. O assistente pede tipo, intervalo, séries e elementos.",
          "Dois cliques no gráfico abrem a edição. Botão direito mostra as opções de cada parte.",
          "O gráfico continua ligado aos dados da planilha.",
        ],
        questions: [
          list("Qual caminho cria um gráfico no Calc?", [
            "Inserir e depois Gráfico",
            "Arquivo e depois Abrir",
            "Editar e depois Colar",
          ]),
          list("O que o assistente pergunta primeiro?", [
            "O tipo do gráfico",
            "A senha do arquivo",
            "O tamanho do papel",
          ]),
          list("Como editar um gráfico já criado?", [
            "Dois cliques nele",
            "Ctrl + P",
            "Apagar e refazer",
          ]),
          list("O que é o intervalo de dados do gráfico?", [
            "As células que ele usa",
            "As cores que ele usa",
            "O tempo para ele abrir",
          ]),
          list("O que é uma série de dados?", [
            "Um conjunto de valores mostrado junto",
            "Uma lista com os gráficos do arquivo",
            "Uma cópia do gráfico",
          ]),
          list("O gráfico mostra Coluna B no lugar do nome. O que faltou?", [
            "Incluir os títulos na seleção",
            "Salvar o arquivo antes de criar",
            "Aumentar o zoom",
          ]),
          list("Como trocar de colunas para linhas sem refazer?", [
            "Mudando o tipo de gráfico",
            "Mudando o nome da aba",
            "Mudando a impressora",
          ]),
          list("Como mover o gráfico na planilha?", [
            "Clicar e arrastar",
            "Apertar Delete",
            "Dar dois cliques",
          ]),
          list("Você quer usar o gráfico no Writer. O que fazer?", [
            "Copiar e colar no documento",
            "Digitar os números",
            "Tirar foto da tela com o celular",
          ]),
          list("Onde colocar o nome dos eixos?", [
            "Em títulos, na edição do gráfico",
            "Na caixa de nome, ao lado da linha de entrada",
            "Na Lixeira",
          ]),
        ],
      },
      {
        title: "Partes do gráfico",
        summary: [
          "Título diz o assunto. Eixos mostram categorias e valores. Legenda explica as cores.",
          "Rótulos mostram o valor exato em cada ponto ou barra.",
          "Confira onde o eixo começa: cortar o eixo pode exagerar diferenças.",
        ],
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
          list("O que costuma ficar no eixo horizontal?", [
            "As categorias, como os meses",
            "Os valores mais altos",
            "O nome do autor",
          ]),
          list("Há só uma cor e uma série. A legenda é necessária?", [
            "Geralmente não",
            "Sempre, e bem grande",
            "Só em preto e branco",
          ]),
          list("Para que servem as linhas de grade?", [
            "Ajudar a ler os valores",
            "Separar os meses em páginas",
            "Esconder erros",
          ]),
          list(
            "Faltou dizer se os valores são reais ou quilos. O que incluir?",
            [
              "A unidade no eixo ou no título",
              "Mais uma cor e uma sombra nas colunas",
              "Um efeito 3D",
            ],
          ),
        ],
      },
      {
        title: "Na prática: ler e montar gráficos",
        summary: [
          "Leia primeiro o título, depois os eixos e só então os valores.",
          "Pergunte: o que aumentou, o que diminuiu, o que se destaca?",
          "Efeito 3D e muitas cores atrapalham a leitura.",
        ],
        questions: [
          list(
            "Vendas: jan 10, fev 20, mar 40. O que o gráfico de linhas mostra?",
            [
              "As vendas subiram",
              "As vendas caíram",
              "As vendas ficaram iguais",
            ],
          ),
          cards(
            "Vendas: jan 10, fev 20, mar 40. Quanto cresceu de fev para mar?",
            ["Dobrou", "Caiu pela metade", "Triplicou"],
          ),
          cards("Uma fatia ocupa metade da pizza. Quanto ela representa?", [
            "50%",
            "25%",
            "100%",
          ]),
          cards(
            "Você vai mostrar a frequência da turma por mês. Qual gráfico?",
            ["Linhas", "Pizza", "Dispersão"],
          ),
          cards(
            "Você vai comparar o número de alunos de quatro turmas. Qual gráfico?",
            ["Colunas", "Dispersão", "Rede"],
          ),
          list("Por que evitar o efeito 3D?", [
            "Ele distorce o tamanho das partes",
            "Ele não funciona no Calc",
            "Ele muda os valores da planilha",
          ]),
          cards(
            "A pesquisa deixou marcar várias opções e soma 180%. Qual gráfico evitar?",
            ["Pizza", "Barras", "Colunas"],
          ),
          list("O gráfico vai ser impresso em preto e branco. O que cuidar?", [
            "Do contraste entre as partes",
            "Do tamanho da planilha",
            "Do nome da aba",
          ]),
          list("Qual conclusão um gráfico de vendas permite?", [
            "Em março vendemos mais",
            "O cliente ficou feliz",
            "O preço foi justo",
          ]),
          list("O leitor não entendeu o gráfico. O que melhorar primeiro?", [
            "O título e os eixos",
            "A cor do fundo",
            "O efeito de sombra",
          ]),
        ],
      },
    ],
  },
  {
    title: "Unidade 8 · Calc: funções",
    description: "Aulas 31 a 45 · AV1",
    goal: "Usar funções para somar, contar, buscar, testar condições, calcular datas e analisar dados.",
    lessons: [
      {
        title: "Primeiras funções",
        summary: [
          "Função tem nome, parênteses e argumentos: =SOMA(A1:A10).",
          'Dois-pontos significa "até". Ponto e vírgula separa itens.',
          "SOMA, MÉDIA, MÁXIMO, MÍNIMO e AGORA são as mais usadas no começo.",
        ],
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
          cards("O que vai dentro dos parênteses de uma função?", [
            "Os argumentos",
            "O nome do autor",
            "A cor da célula",
          ]),
          cards("O que os dois-pontos significam em A1:A10?", [
            "Até",
            "E",
            "Ou",
          ]),
          list("Uma célula mostra #NOME?. Qual é a causa comum?", [
            "O nome da função está errado",
            "O valor da célula é muito alto",
            "A coluna é estreita",
          ]),
          cards("As vendas são 10, 20 e 30. Quanto dá a SOMA?", [
            "60",
            "20",
            "30",
          ]),
        ],
      },
      {
        title: "CONT.NÚM, CONT.SE e SOMASE",
        summary: [
          "CONT.NÚM conta números. CONT.SE conta o que atende a um critério. SOMASE soma o que atende.",
          'Critérios com texto ou sinal ficam entre aspas: ">=7", "Centro".',
          "CONT.SE tem intervalo e critério. SOMASE tem intervalo, critério e o que somar.",
        ],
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
          list("Qual fórmula conta quantas vezes aparece Sim em C2:C20?", [
            '=CONT.SE(C2:C20;"Sim")',
            '=CONT.NÚM(C2:C20;"Sim")',
            '=SOMA(C2:C20;"Sim")',
          ]),
          cards('As notas são 5, 7, 9 e 4. Quanto dá CONT.SE com ">=7"?', [
            "2",
            "16",
            "4",
          ]),
          cards(
            "Loja A vendeu 10 e 30, loja B vendeu 50. Qual é o SOMASE da loja A?",
            ["40", "2", "90"],
          ),
          list('Por que o critério ">=7" fica entre aspas?', [
            "Porque é tratado como texto",
            "Porque é um número grande",
            "Porque é o nome da célula",
          ]),
        ],
      },
      {
        title: "PROCV e CONCATENAR",
        summary: [
          "PROCV procura um valor na primeira coluna e traz o dado de outra coluna.",
          "Os argumentos são: o que procurar, onde, número da coluna e 0 para busca exata.",
          'CONCATENAR junta textos. O sinal & faz o mesmo: =A1&" "&B1.',
        ],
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
          list("Em =PROCV(E1;A2:C50;3;0), o que o 3 indica?", [
            "A terceira coluna do intervalo",
            "A terceira linha da planilha",
            "Três resultados",
          ]),
          cards("Em =PROCV(E1;A2:C50;3;0), onde está o valor procurado?", [
            "Em E1",
            "Em C50",
            "Em A2",
          ]),
          list("O PROCV mostra #N/D. O que isso costuma indicar?", [
            "O valor não foi encontrado",
            "A planilha está sem cor",
            "O arquivo está aberto",
          ]),
          cards("Qual sinal também junta textos em uma fórmula?", [
            "&",
            "%",
            "$",
          ]),
        ],
      },
      {
        title: "Funções de data e hora",
        summary: [
          "HOJE dá a data. AGORA dá a data e a hora. Os dois se atualizam.",
          "DIA, MÊS e ANO separam partes de uma data.",
          "Subtrair duas datas dá o número de dias entre elas.",
        ],
        questions: [
          cards("Qual função mostra a data e a hora?", [
            "AGORA",
            "HOJE",
            "DIA",
          ]),
          cards("A1 tem 15/03/2027. Quanto dá =ANO(A1)?", ["2027", "15", "3"]),
          cards("A1 tem 15/03/2027. Quanto dá =MÊS(A1)?", ["3", "15", "2027"]),
          cards("Como saber quantos dias faltam para a data em B1?", [
            "=B1-HOJE()",
            "=B1+HOJE()",
            "=SOMA(B1)",
          ]),
          list("Uma data aparece como 46096. O que ajustar?", [
            "O formato da célula para data",
            "A largura da coluna onde a data está",
            "A função SOMA",
          ]),
          list("O que =HOJE()+7 mostra?", [
            "A data daqui a uma semana",
            "A hora daqui a 7 minutos",
            "O sétimo dia do ano",
          ]),
          list("Por que usar HOJE em vez de digitar a data?", [
            "Ela se atualiza todo dia",
            "Ela fica colorida",
            "Ela não ocupa espaço",
          ]),
          cards("Qual função mostra só a hora de um horário completo?", [
            "HORA",
            "DIA",
            "ANO",
          ]),
          list("O que DIA.DA.SEMANA devolve?", [
            "Um número que indica o dia",
            "O nome do próximo feriado do ano",
            "A previsão do tempo",
          ]),
          cards("Entrada às 8:00 e saída às 12:00. Quanto dá a subtração?", [
            "4 horas",
            "20 horas",
            "8 horas",
          ]),
        ],
      },
      {
        title: "Funções estatísticas",
        summary: [
          "MÉDIA, MED (mediana) e MODO resumem os dados de formas diferentes.",
          "MAIOR(A1:A9;2) mostra o segundo maior valor. MENOR faz o contrário.",
          "Um valor muito fora do comum puxa a média, mas quase não mexe na mediana.",
        ],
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
          cards("Os valores são 2, 3, 3 e 9. Qual é o MODO?", [
            "3",
            "9",
            "4,25",
          ]),
          cards("Os valores são 1, 5 e 30. Qual é a mediana?", [
            "5",
            "12",
            "30",
          ]),
          list("O que =MAIOR(B2:B30;2) mostra?", [
            "A segunda maior nota",
            "As duas primeiras linhas",
            "O dobro da maior nota",
          ]),
          cards(
            "A1 tem 5, A2 tem casa e A3 está vazia. Quanto dá CONT.VALORES?",
            ["2", "1", "3"],
          ),
        ],
      },
      {
        title: "Funções lógicas e matemáticas",
        summary: [
          "SE testa uma condição e mostra um de dois resultados. E exige todos os testes; OU aceita um.",
          "Um SE dentro de outro permite mais de dois resultados.",
          "ARRED arredonda, INT tira a parte decimal, RAIZ dá a raiz quadrada.",
        ],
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
          cards("Quanto dá =RAIZ(81)?", ["9", "81", "40,5"]),
          cards("Quanto dá =INT(7,9)?", ["7", "8", "7,9"]),
          cards(
            "É preciso ter nota 6 e frequência de 75%. Qual função junta os testes?",
            ["E", "OU", "NÃO"],
          ),
          list("O que a função SEERRO faz?", [
            "Mostra outro resultado se houver erro",
            "Corrige sozinha a fórmula que está errada",
            "Apaga as células com erro",
          ]),
        ],
      },
      {
        title: "Funções de banco de dados",
        summary: [
          "Elas começam com BD: BDSOMA, BDMÉDIA, BDCONTAR, BDMÁX.",
          "Usam três partes: a tabela com títulos, o nome do campo e uma área com os critérios.",
          "São úteis quando há várias condições ao mesmo tempo.",
        ],
        questions: [
          cards("Como começam os nomes dessas funções no Calc?", [
            "Com BD",
            "Com FX",
            "Com DB2",
          ]),
          list("O que faz a função BDSOMA?", [
            "Soma os registros que atendem aos critérios",
            "Soma todos os números, mesmo fora dos critérios",
            "Soma as datas de criação",
          ]),
          list("O que faz a função BDMÉDIA?", [
            "Calcula a média dos registros filtrados",
            "Mostra o valor do meio de toda a tabela",
            "Mostra o último registro",
          ]),
          list("O que precisa existir na primeira linha da tabela?", [
            "Os títulos dos campos",
            "Uma linha em branco",
            "A soma geral",
          ]),
          list("Em uma tabela de alunos, o que é um registro?", [
            "A linha com os dados de um aluno",
            "A coluna com os nomes de todos os alunos",
            "O nome do arquivo",
          ]),
          list("Em uma tabela de alunos, o que é um campo?", [
            "Uma coluna, como Turma",
            "Uma linha inteira",
            "A planilha toda",
          ]),
          list("Onde ficam as condições usadas pela função?", [
            "Em uma área de critérios",
            "Na barra de título do programa",
            "No rodapé da página",
          ]),
          cards("Qual função conta registros com critérios?", [
            "BDCONTAR",
            "BDSOMA",
            "BDMÁX",
          ]),
          cards("Qual função acha a maior venda da loja Centro?", [
            "BDMÁX",
            "BDMÍN",
            "BDCONTAR",
          ]),
          cards("Há só uma condição simples. Qual função já resolve a soma?", [
            "SOMASE",
            "AGORA",
            "CONCATENAR",
          ]),
        ],
      },
      {
        title: "Na prática: funções",
        summary: [
          "Leia o problema e pergunte: quero somar, contar, buscar ou decidir?",
          "Teste a fórmula com poucos dados, em que você sabe a resposta.",
          "Se der erro, confira o nome da função, os parênteses e o ponto e vírgula.",
        ],
        questions: [
          cards(
            "Você quer o total gasto só com transporte. Qual função usar?",
            ["SOMASE", "CONT.SE", "PROCV"],
          ),
          cards("Você quer saber quantos alunos faltaram. Qual função usar?", [
            "CONT.SE",
            "SOMA",
            "MÁXIMO",
          ]),
          cards("Você digita o CPF e quer ver o nome. Qual função usar?", [
            "PROCV",
            "SE",
            "MÉDIA",
          ]),
          cards(
            "Você quer mostrar Estoque baixo se restarem menos de 5. Qual função?",
            ["SE", "SOMA", "HOJE"],
          ),
          cards(
            'B2 é 8. Quanto dá =SE(B2>=9;"Ótimo";SE(B2>=6;"Bom";"Rever"))?',
            ["Bom", "Ótimo", "Rever"],
          ),
          list("O que está errado em =SOMA(A1:A5?", [
            "Falta fechar o parêntese",
            "Falta o sinal de igual no final",
            "Há números demais",
          ]),
          cards("Nome em A2 e turma em B2. Como mostrar Ana - DDS?", [
            '=A2&" - "&B2',
            "=A2+B2",
            "=SOMA(A2;B2)",
          ]),
          list("A média ficou 7,3333333. Como mostrar 7,3?", [
            "Usar ARRED com 1 casa",
            "Usar MÁXIMO",
            "Usar CONT.NÚM",
          ]),
          list("O que =MÁXIMO(B2:B9)-MÍNIMO(B2:B9) mostra?", [
            "A diferença entre o maior e o menor",
            "A soma do maior valor com o menor valor",
            "A média da turma",
          ]),
          cards(
            "A fórmula está certa, mas soma a linha do total também. O que rever?",
            ["O intervalo", "A fonte", "O zoom"],
          ),
        ],
      },
      {
        title: "Revisão para a AV1",
        summary: [
          "Revise as unidades 1 a 8: conceitos, Windows, arquivos, Writer e Calc.",
          "Volte às atividades em que você mais errou.",
          "Aqui as questões misturam os assuntos, como na prova.",
        ],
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
          cards("Qual atalho copia no Windows, no Writer e no Calc?", [
            "Ctrl + C",
            "Ctrl + V",
            "Ctrl + Z",
          ]),
          cards("Na ABNT, qual margem mede 3 cm?", [
            "A esquerda",
            "A direita",
            "A inferior",
          ]),
        ],
      },
    ],
  },
  {
    title: "Unidade 9 · Impress: apresentações",
    description: "Aulas 50 a 55 · AV2",
    goal: "Criar apresentações claras no LibreOffice Impress, com layouts, mídia, efeitos e tempo de fala.",
    lessons: [
      {
        title: "Interface e modos de exibição",
        summary: [
          "À esquerda fica o painel de slides, no centro o slide atual e à direita a barra lateral.",
          "Modos: Normal para editar, Estrutura para o texto, Notas para a fala, Classificador para a ordem.",
          "O arquivo do Impress tem extensão .odp.",
        ],
        questions: [
          list("Onde aparecem as miniaturas dos slides?", [
            "No painel à esquerda",
            "Na barra de título",
            "Na área de notificações",
          ]),
          cards("Qual modo é o mais usado para editar um slide?", [
            "Normal",
            "Notas",
            "Classificador",
          ]),
          list("Para que serve o modo Notas?", [
            "Escrever lembretes para a fala",
            "Mudar a ordem dos slides mais rápido",
            "Desenhar formas",
          ]),
          cards("Qual modo mostra só os textos, em tópicos?", [
            "Estrutura",
            "Classificador",
            "Tela cheia",
          ]),
          list("As notas aparecem para o público na tela principal?", [
            "Não, são para quem apresenta",
            "Sim, em letras grandes",
            "Sim, no fim de cada slide",
          ]),
          cards("Qual atalho insere um novo slide?", [
            "Ctrl + M",
            "Ctrl + B",
            "Ctrl + Z",
          ]),
          list("Onde escolher o layout do slide?", [
            "Na barra lateral",
            "No Explorador de Arquivos",
            "Na Calculadora",
          ]),
          list("O que o Impress oferece ao ser aberto?", [
            "Uma lista de modelos",
            "Uma lista de vírus",
            "Uma planilha pronta",
          ]),
          list("Como mudar a ordem de um slide?", [
            "Arrastando a miniatura",
            "Dando dois Enter",
            "Renomeando o arquivo",
          ]),
          cards("Qual programa é parecido com o Impress?", [
            "PowerPoint",
            "Excel",
            "Bloco de Notas",
          ]),
        ],
      },
      {
        title: "Slides e layouts",
        summary: [
          "Cada slide deve ter uma ideia principal.",
          "O layout já traz os espaços para título, texto e imagem.",
          "Prefira frases curtas, letra grande e bom contraste.",
        ],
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
          list("Como excluir um slide?", [
            "Selecionar a miniatura e Delete",
            "Selecionar a miniatura e apertar Enter",
            "Apertar F5",
          ]),
          list("Qual layout usar na abertura?", [
            "Slide de título",
            "Quatro conteúdos",
            "Em branco com tabela",
          ]),
          cards("Qual tamanho de letra dá para ler do fundo da sala?", [
            "28",
            "10",
            "8",
          ]),
          list("O que fazer com um texto de 15 linhas?", [
            "Resumir em tópicos",
            "Diminuir a letra até caber",
            "Deixar como está",
          ]),
        ],
      },
      {
        title: "Tabelas, desenho e plano de fundo",
        summary: [
          "A barra de desenho tem linhas, setas, formas e caixas de texto.",
          "Shift ajuda a desenhar formas perfeitas: círculo, quadrado, linha reta.",
          "O plano de fundo pode ser cor, gradiente ou imagem, em um slide ou em todos.",
        ],
        questions: [
          cards("Qual barra tem setas e formas?", [
            "Barra de desenho",
            "Barra de rolagem",
            "Barra de status",
          ]),
          cards("Qual tecla ajuda a fazer um círculo perfeito?", [
            "Shift",
            "Tab",
            "Esc",
          ]),
          list("Como inserir uma tabela no slide?", [
            "Inserir e depois Tabela",
            "Arquivo e depois Abrir",
            "Editar e depois Desfazer",
          ]),
          list("Quando uma tabela funciona bem no slide?", [
            "Quando é pequena e direta",
            "Quando tem 50 linhas",
            "Quando a letra é minúscula",
          ]),
          list("Onde mudar o plano de fundo?", [
            "Nas propriedades do slide",
            "Na lista de impressoras",
            "No histórico do navegador",
          ]),
          list("A foto de fundo atrapalha a leitura. O que fazer?", [
            "Usar um fundo liso ou mais claro",
            "Colocar outra foto por cima",
            "Usar letra fina",
          ]),
          list("Como mover várias formas juntas?", [
            "Agrupando as formas",
            "Apagando uma por uma",
            "Salvando em PDF",
          ]),
          list("Uma forma está escondendo o texto. O que ajustar?", [
            "A ordem: enviar para trás",
            "A transição entre os slides",
            "O nome do slide",
          ]),
          list("Para mostrar as etapas de um processo, o que desenhar?", [
            "Caixas ligadas por setas",
            "Um círculo sozinho",
            "Linhas sem texto",
          ]),
          list("Onde escrever fora dos espaços do layout?", [
            "Em uma caixa de texto",
            "No nome do arquivo",
            "Na barra de título",
          ]),
        ],
      },
      {
        title: "Mídia, efeitos e exibição",
        summary: [
          "Transição acontece na troca de slides. Animação acontece com os itens do slide.",
          "F5 inicia do começo e Esc encerra.",
          "O slide mestre muda o visual de todos os slides ligados a ele.",
        ],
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
          list("O que é uma animação?", [
            "Um efeito em um item do slide",
            "A troca de um slide por outro",
            "O som do computador",
          ]),
          cards("Qual atalho inicia a partir do slide atual?", [
            "Shift + F5",
            "Ctrl + F5",
            "Alt + F4",
          ]),
          list("Como avançar para o próximo slide?", [
            "Seta para a direita",
            "Seta para a esquerda",
            "Delete",
          ]),
          list("Onde colocar o logotipo para aparecer em todos?", [
            "No slide mestre",
            "No primeiro slide",
            "Nas notas",
          ]),
        ],
      },
      {
        title: "Na prática: apresentar um trabalho",
        summary: [
          "Planeje: abertura, três ou quatro ideias e fechamento.",
          "Ensaie com o cronômetro e fale olhando para as pessoas, não lendo a tela.",
          "Leve uma cópia em PDF para o caso de o computador não abrir o arquivo.",
        ],
        questions: [
          cards(
            "Você tem 10 minutos para apresentar. Quantos slides são razoáveis?",
            ["Cerca de 8 a 10", "60", "1 por frase"],
          ),
          list("O slide deve ter o texto completo da fala?", [
            "Não, só as ideias principais",
            "Sim, para ler em voz alta",
            "Sim, em letra pequena",
          ]),
          list(
            "O vídeo precisa de internet e a sala não tem. O que fazer antes?",
            [
              "Levar o vídeo salvo no computador",
              "Levar o endereço do vídeo anotado no papel",
              "Imprimir o vídeo",
            ],
          ),
          list(
            "Os slides devem passar sozinhos em um estande. O que configurar?",
            [
              "A transição automática com tempo",
              "O slide mestre com um logotipo em cada página",
              "O plano de fundo",
            ],
          ),
          cards(
            "Você quer abrir um site durante a apresentação. O que inserir?",
            ["Um hiperlink", "Uma borda", "Uma nota"],
          ),
          list("O computador da escola não tem o Impress. O que levar?", [
            "Uma cópia em PDF",
            "Só o atalho",
            "O teclado de casa",
          ]),
          list("Quantos efeitos de animação usar?", [
            "Poucos e com motivo",
            "Um em cada letra",
            "Todos os que existirem",
          ]),
          list("A turma do fundo não enxerga. O que mudar?", [
            "Aumentar a letra e o contraste",
            "Aumentar o volume e a velocidade da fala",
            "Colocar mais texto",
          ]),
          list("O que colocar no último slide?", [
            "Um resumo ou contato",
            "O texto inteiro de novo",
            "Um slide em branco",
          ]),
          list("O que fazer um dia antes?", [
            "Ensaiar e testar o arquivo",
            "Trocar todo o conteúdo",
            "Apagar as fontes usadas",
          ]),
        ],
      },
    ],
  },
  {
    title: "Unidade 10 · Gmail",
    description: "Aulas 56 a 60 · AV2",
    goal: "Criar e usar uma conta do Gmail, enviar anexos, organizar mensagens e escrever com educação.",
    lessons: [
      {
        title: "O Google e a conta do Gmail",
        summary: [
          "O Google começou em 1998 como um buscador. O Gmail chegou em 2004, o Maps em 2005, o Chrome em 2008 e o Drive em 2012.",
          "Uma Conta Google abre todos os serviços com o mesmo e-mail e senha.",
          "Ao criar a conta, escolha um nome sério e cadastre um telefone de recuperação.",
        ],
        questions: [
          list("Como o Google começou?", [
            "Como um buscador",
            "Como uma fábrica de celulares",
            "Como uma loja de livros",
          ]),
          cards("O que veio primeiro?", [
            "O buscador",
            "O Chrome",
            "O Google Drive",
          ]),
          cards("Em que ano o Gmail foi lançado?", ["2004", "1985", "2020"]),
          list("Qual endereço é melhor para um currículo?", [
            "ana.lima@gmail.com",
            "gatinha2010@gmail.com",
            "reidozap@gmail.com",
          ]),
          list("Para que serve o telefone de recuperação?", [
            "Voltar a entrar se esquecer a senha",
            "Mostrar o seu número a quem recebe e-mails",
            "Pagar pelo e-mail",
          ]),
          list("O e-mail que você quer já existe. O que fazer?", [
            "Tentar uma variação do nome",
            "Usar a conta da outra pessoa",
            "Desistir de ter e-mail",
          ]),
          list("O que vem depois do @ em um e-mail?", [
            "O provedor, como gmail.com",
            "O nome completo da pessoa",
            "O assunto",
          ]),
          cards("Quem pode saber a senha do seu e-mail?", [
            "Só você",
            "Seu melhor amigo",
            "Toda a turma",
          ]),
          list(
            "Você entrou no Gmail em um computador da escola. O que fazer no final?",
            ["Sair da conta", "Minimizar a janela", "Salvar a senha"],
          ),
          list("Qual destas contas dá acesso ao Google Agenda e ao Drive?", [
            "A mesma Conta Google",
            "Uma conta para cada serviço",
            "Uma conta no banco",
          ]),
        ],
      },
      {
        title: "Enviar e responder",
        summary: [
          "Para: destinatário. Cc: cópia visível. Cco: cópia oculta.",
          "Escreva um assunto claro e confira o anexo antes de enviar.",
          "Responder vai só ao remetente. Responder a todos vai para todo o grupo.",
        ],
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
          list("Só o professor precisa da sua resposta. O que usar?", [
            "Responder",
            "Responder a todos",
            "Encaminhar",
          ]),
          list("Para que serve o campo Cc?", [
            "Enviar cópia que todos veem",
            "Enviar cópia escondida",
            "Enviar sem assunto",
          ]),
          list("Qual assunto é mais claro?", [
            "Trabalho de Redes - Ana Lima - DDS",
            "Oi",
            "Urgente!!!!",
          ]),
          list("O que fazer antes de clicar em Enviar?", [
            "Conferir destinatário e anexo",
            "Conferir se há curtidas na mensagem",
            "Fechar o navegador",
          ]),
        ],
      },
      {
        title: "Interface e configurações",
        summary: [
          "À esquerda ficam Caixa de entrada, Com estrela, Enviados, Rascunhos, Spam e Lixeira.",
          "A engrenagem abre as configurações: assinatura, resposta automática, filtros.",
          "A barra de pesquisa acha mensagens por nome, assunto ou anexo.",
        ],
        questions: [
          cards("Onde ficam as mensagens que você ainda não terminou?", [
            "Rascunhos",
            "Enviados",
            "Spam",
          ]),
          cards("Onde conferir se o e-mail saiu?", [
            "Enviados",
            "Lixeira",
            "Com estrela",
          ]),
          list("O que o Gmail coloca em Spam?", [
            "Mensagens suspeitas ou indesejadas",
            "Mensagens que você ainda não terminou de escrever",
            "Mensagens com foto",
          ]),
          list("O e-mail esperado não chegou. Onde olhar?", [
            "Na pasta Spam",
            "Na área de trabalho",
            "No Google Maps",
          ]),
          cards("Qual ícone abre as configurações?", [
            "A engrenagem",
            "A lixeira",
            "O clipe",
          ]),
          cards("O que o clipe indica?", [
            "Anexar arquivo",
            "Imprimir",
            "Apagar",
          ]),
          list("Para que serve a assinatura?", [
            "Colocar seu nome e contato no final",
            "Provar que a mensagem foi lida pela pessoa",
            "Marcar como lido",
          ]),
          list("Para que serve a estrela?", [
            "Destacar uma mensagem importante",
            "Avisar ao remetente que você gostou",
            "Bloquear o remetente",
          ]),
          list("Como achar um e-mail antigo da secretaria?", [
            "Pesquisar pelo nome dela",
            "Abrir todos, um por um",
            "Criar outra conta",
          ]),
          list(
            "Você enviou sem querer. O que o Gmail permite por alguns segundos?",
            [
              "Desfazer o envio",
              "Apagar do celular da pessoa",
              "Trocar o destinatário",
            ],
          ),
        ],
      },
      {
        title: "Organizar o Gmail",
        summary: [
          "Marcador é como uma etiqueta: uma mensagem pode ter vários.",
          "Filtro aplica ações sozinho, como colocar um marcador ou arquivar.",
          "A resposta automática avisa que você está ausente.",
        ],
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
          cards("Uma mensagem pode ter mais de um marcador?", [
            "Sim",
            "Não, só um",
            "Só se for curta",
          ]),
          list("O que um filtro pode usar para achar mensagens?", [
            "O remetente ou uma palavra",
            "A cor do computador de quem enviou",
            "O tamanho da tela",
          ]),
          list("O que escrever na resposta automática?", [
            "Quando volta e quem procurar",
            "Uma lista com as senhas da conta",
            "O endereço de casa",
          ]),
          cards("Por quanto tempo o Gmail guarda o que está na Lixeira?", [
            "30 dias",
            "1 hora",
            "10 anos",
          ]),
        ],
      },
      {
        title: "Na prática: e-mail profissional",
        summary: [
          "Um bom e-mail tem saudação, motivo, pedido claro, despedida e nome.",
          "Escreva como quem fala com respeito: sem gírias, sem CAIXA ALTA.",
          "Desconfie de links e anexos inesperados, mesmo de conhecidos.",
        ],
        questions: [
          list("Qual texto pede melhor um prazo?", [
            "Professor, posso entregar na sexta?",
            "Preciso de mais tempo pra terminar isso aí, tá?",
            "SEXTA EU ENTREGO",
          ]),
          list(
            "Você escreveu Segue anexo, mas esqueceu o arquivo. O que fazer?",
            [
              "Enviar de novo com o anexo e avisar",
              "Esperar a pessoa perceber e pedir o arquivo",
              "Esperar a pessoa pedir",
            ],
          ),
          cards(
            "Você vai avisar 40 pais e não quer mostrar os e-mails. Qual campo?",
            ["Cco", "Cc", "Assunto"],
          ),
          cards("Qual despedida é adequada para uma empresa?", [
            "Atenciosamente",
            "Fui!",
            "Bjs",
          ]),
          list("Como nomear o currículo em anexo?", [
            "curriculo-ana-lima.pdf",
            "doc1.pdf",
            "meu novo final.pdf",
          ]),
          list("Chegou um e-mail do banco pedindo sua senha. O que fazer?", [
            "Não responder e apagar",
            "Responder com a senha",
            "Encaminhar aos amigos",
          ]),
          list("Um colega mandou um arquivo .exe estranho. O que fazer?", [
            "Perguntar a ele antes de abrir",
            "Abrir em um computador da escola",
            "Mandar para a turma",
          ]),
          list("O e-mail trata de três assuntos. Como facilitar a leitura?", [
            "Separar em tópicos",
            "Escrever tudo junto",
            "Usar três cores fortes",
          ]),
          list("Você está com raiva da mensagem. O que é melhor?", [
            "Salvar o rascunho e reler depois",
            "Responder na hora, para não esquecer nada",
            "Responder a todos",
          ]),
          list(
            "Você respondeu a uma vaga e não teve retorno em uma semana. O que fazer?",
            [
              "Enviar uma mensagem educada",
              "Enviar dez e-mails no dia",
              "Reclamar na internet",
            ],
          ),
        ],
      },
    ],
  },
  {
    title: "Unidade 11 · Google Docs e Planilhas",
    description: "Aulas 61 a 68 · AV2",
    goal: "Trabalhar em textos e planilhas on-line, em grupo, e comparar com o Writer e o Calc.",
    lessons: [
      {
        title: "Google Docs",
        summary: [
          "O Google Docs funciona no navegador e salva sozinho no Drive.",
          "Várias pessoas editam juntas e o histórico guarda as versões.",
          "Menus lembram o Writer e o Word: Arquivo, Editar, Inserir, Formatar.",
        ],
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
          list("Onde os documentos do Google Docs ficam guardados?", [
            "No Google Drive",
            "No pen drive",
            "Na área de trabalho",
          ]),
          list("O que é preciso para acessar o Google Docs?", [
            "Uma Conta Google",
            "Um CD de instalação",
            "Uma impressora",
          ]),
          cards("Onde escolher Fazer download em PDF ou Word?", [
            "No menu Arquivo",
            "No menu Ajuda",
            "No menu Exibir",
          ]),
          list("Como saber que um colega está no documento?", [
            "O cursor dele aparece com o nome",
            "O documento fica bloqueado para você",
            "A folha muda de cor",
          ]),
        ],
      },
      {
        title: "Formatar e comparar editores",
        summary: [
          "Fonte, tamanho, cor, realce, alinhamento e listas ficam na barra do topo.",
          "Docs: melhor para trabalhar em grupo. Writer: funciona sem internet e tem mais recursos de impressão.",
          "Arquivos .docx abrem nos três: Docs, Writer e Word.",
        ],
        questions: [
          cards("Qual editor é instalado no computador e gratuito?", [
            "Writer",
            "Google Docs",
            "Word",
          ]),
          list("Qual é a vantagem do Writer sobre o Docs?", [
            "Funciona sem internet",
            "Só abre no celular",
            "Não precisa de computador",
          ]),
          cards("Qual formato os três editores abrem?", [
            ".docx",
            ".mp3",
            ".exe",
          ]),
          list("O que faz o botão Limpar formatação?", [
            "Tira cores e estilos do trecho",
            "Apaga o texto selecionado e as imagens",
            "Fecha o documento",
          ]),
          cards("Qual alinhamento usar no título da capa?", [
            "Centralizado",
            "À direita",
            "Justificado",
          ]),
          list("Como fazer o texto virar título para o índice?", [
            "Aplicando um estilo de título",
            "Escrevendo tudo em maiúsculas",
            "Digitando em maiúsculas",
          ]),
          list("Como escrever falando no Google Docs?", [
            "Com a digitação por voz",
            "Com o Paint",
            "Com o filtro",
          ]),
          list("Onde ficam os complementos?", [
            "No menu Extensões",
            "No menu Arquivo",
            "Na Lixeira",
          ]),
          list("Para que serve o modo Sugestões?", [
            "Propor mudanças para alguém aprovar",
            "Escrever sem que ninguém do grupo veja o texto",
            "Imprimir mais rápido",
          ]),
          list("O colega mandou um .docx. Como abrir no Google Docs?", [
            "Enviar ao Drive e abrir com o Docs",
            "Trocar o nome para .gdoc e dar dois cliques",
            "Mandar para a impressora",
          ]),
        ],
      },
      {
        title: "Google Planilhas",
        summary: [
          "Funciona como o Calc, no navegador, e aceita as mesmas ideias: células, intervalos, fórmulas.",
          "SUM soma, AVERAGE faz a média, COUNT conta números, MAX e MIN mostram o maior e o menor.",
          "Em português, também aceita SOMA, MÉDIA, MÁXIMO e MÍNIMO.",
        ],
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
          list("O que faz a função MIN?", [
            "Mostra o menor valor",
            "Mostra os minutos",
            "Conta as linhas",
          ]),
          list("O que faz a função MAX?", [
            "Mostra o maior valor",
            "Mostra a soma dos valores",
            "Soma tudo",
          ]),
          cards("Os valores são 4, 6 e 8. Quanto dá AVERAGE?", [
            "6",
            "18",
            "3",
          ]),
          cards("Os valores são 4, 6 e 8. Quanto dá COUNT?", ["3", "18", "8"]),
        ],
      },
      {
        title: "Formatos, filtros e gráficos",
        summary: [
          "Dá para mudar cor de fundo, bordas, formato de moeda e inserir imagem, desenho e comentário.",
          "Filtro mostra só o que interessa. Congelar mantém os títulos na tela.",
          "Inserir > Gráfico cria um gráfico e sugere o tipo.",
        ],
        questions: [
          cards("Em qual menu fica Congelar linhas?", [
            "Ver",
            "Arquivo",
            "Ajuda",
          ]),
          cards("Em qual menu fica Criar um filtro?", [
            "Dados",
            "Inserir",
            "Ajuda",
          ]),
          list("O gráfico sugerido não serve. O que fazer?", [
            "Mudar o tipo no editor",
            "Apagar a planilha",
            "Trocar de conta",
          ]),
          list("Você filtrou por turma DDS. Onde estão as outras turmas?", [
            "Escondidas pelo filtro",
            "Apagadas",
            "Em outro computador",
          ]),
          list("Como fazer um desenho simples na planilha?", [
            "Inserir e depois Desenho",
            "Dados e depois Filtro",
            "Arquivo e depois Baixar",
          ]),
          cards("Qual fórmula soma A1 até A5 no Google Planilhas?", [
            "=SUM(A1:A5)",
            "SUM A1 A5",
            "=A1:A5",
          ]),
          list("Para destacar os títulos, o que usar?", [
            "Cor de fundo e negrito",
            "Letra invisível",
            "Filtro",
          ]),
          cards("Qual formato usar para preços?", ["Moeda", "Data", "Texto"]),
          list("Qual é a diferença para o Calc?", [
            "Várias pessoas editam ao vivo",
            "Aceita somente uma planilha por arquivo",
            "Não tem colunas",
          ]),
          list("Para que serve ordenar uma coluna?", [
            "Colocar em ordem crescente ou alfabética",
            "Apagar as linhas que estão repetidas na lista",
            "Somar os números",
          ]),
        ],
      },
      {
        title: "Na prática: trabalho em grupo",
        summary: [
          "Combine quem faz cada parte antes de começar.",
          "Use comentários para conversar e o modo Sugestões para propor mudanças.",
          "Cuidado com o link de edição: quem tem o link pode alterar.",
        ],
        questions: [
          list(
            "Quatro alunos vão escrever um relatório. Qual é o melhor jeito?",
            [
              "Um só documento compartilhado",
              "Quatro arquivos por e-mail",
              "Um caderno para todos",
            ],
          ),
          list("Você quer chamar a atenção da Ana em um trecho. O que fazer?", [
            "Comentar com @ e o e-mail dela",
            "Escrever o nome dela no título do arquivo",
            "Mudar a senha",
          ]),
          list("Um trecho sumiu. Como descobrir quem apagou?", [
            "No histórico de versões",
            "Na barra de tarefas",
            "No Google Maps",
          ]),
          list("Você quer dividir as despesas de um passeio. O que usar?", [
            "Google Planilhas",
            "Google Tradutor",
            "Google Street View",
          ]),
          list("A internet caiu durante a escrita. O que ajuda?", [
            "O modo off-line, se estiver ativado",
            "O histórico de versões do documento",
            "Reiniciar o monitor",
          ]),
          cards("O professor vai só ler o trabalho. Qual acesso dar?", [
            "Leitor",
            "Editor",
            "Proprietário",
          ]),
          list("O trabalho acabou e ninguém deve mudar mais. O que fazer?", [
            "Trocar os acessos para Leitor",
            "Mudar o título para Trabalho final",
            "Mudar o título",
          ]),
          list("O colega resolveu seu comentário. O que ele clica?", [
            "Em Resolver",
            "Em Excluir documento",
            "Em Imprimir",
          ]),
          list("Você quer uma cópia só sua do arquivo do grupo. O que usar?", [
            "Arquivo e Fazer uma cópia",
            "Dados e Filtro",
            "Inserir e Imagem",
          ]),
          list("Qual atitude ajuda o grupo?", [
            "Avisar antes de apagar a parte de alguém",
            "Apagar o que não gostou e avisar só no final",
            "Mudar tudo no último minuto",
          ]),
        ],
      },
    ],
  },
  {
    title: "Unidade 12 · Forms, Drive e outras ferramentas",
    description: "Aulas 69 a 78 · AV2",
    goal: "Criar formulários, guardar e compartilhar no Drive e usar Sala de Aula, Agenda, Meet, Maps, Tradutor e Acadêmico.",
    lessons: [
      {
        title: "Google Forms",
        summary: [
          "Um formulário tem título, descrição e perguntas. Cada tipo de pergunta pede um tipo de resposta.",
          "Múltipla escolha aceita uma resposta. Caixas de seleção aceitam várias.",
          "Dá para mudar cor, fonte e imagem do topo em Personalizar tema.",
        ],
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
          cards("A resposta será um texto longo. Qual tipo usar?", [
            "Parágrafo",
            "Múltipla escolha",
            "Data",
          ]),
          cards("O que usar para uma nota de 1 a 5?", [
            "Escala linear",
            "Parágrafo",
            "Horário",
          ]),
          list("Onde mudar as cores do formulário?", [
            "Em Personalizar tema",
            "Em Respostas",
            "Na Lixeira",
          ]),
          list("Há 27 estados para escolher um. Qual tipo economiza espaço?", [
            "Lista suspensa",
            "Parágrafo",
            "Caixas de seleção",
          ]),
        ],
      },
      {
        title: "Forms: testes, envio e respostas",
        summary: [
          "Em Configurações você transforma o formulário em teste e define os pontos.",
          "O botão de enviar ou compartilhar gera o link, o e-mail ou o código para um site.",
          "A aba Respostas mostra o resumo, os gráficos e cada resposta.",
        ],
        questions: [
          list("Onde ativar a opção Transformar em teste?", [
            "Em Configurações",
            "Em Personalizar tema",
            "Em Imprimir",
          ]),
          cards("Onde ver os gráficos das respostas?", [
            "Na aba Respostas",
            "Na aba Perguntas",
            "Na Agenda",
          ]),
          list("Como mandar o formulário pelo grupo da turma?", [
            "Copiando o link",
            "Tirando uma foto",
            "Digitando as perguntas",
          ]),
          list("Onde achar um formulário criado na semana passada?", [
            "No Google Drive",
            "No Google Tradutor",
            "Na caixa de spam",
          ]),
          list("Você quer usar perguntas de outro formulário. O que fazer?", [
            "Importar perguntas",
            "Refazer todas",
            "Imprimir o antigo",
          ]),
          list("O prazo acabou. O que fazer com o formulário?", [
            "Desativar o recebimento de respostas",
            "Apagar as perguntas e deixar só o título",
            "Trocar a cor",
          ]),
          list("Cada pessoa deve responder uma vez. O que ativar?", [
            "O limite de 1 resposta",
            "O modo escuro",
            "A barra de progresso",
          ]),
          list("O que a chave de respostas define?", [
            "A resposta certa de cada pergunta",
            "A senha para abrir o formulário",
            "O nome do aluno",
          ]),
          list("Você quer dar um retorno para quem errou. O que usar?", [
            "Feedback da resposta",
            "Uma pergunta nova",
            "A imagem do topo",
          ]),
          list("Antes de enviar para a turma, o que fazer?", [
            "Responder como teste na visualização",
            "Enviar primeiro para outra turma responder",
            "Mudar o idioma",
          ]),
        ],
      },
      {
        title: "Google Drive",
        summary: [
          "O botão Novo cria pastas e documentos e envia arquivos do computador.",
          "Leitor só vê, Comentador comenta e Editor altera.",
          "O espaço gratuito é dividido entre Drive, Gmail e Fotos.",
        ],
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
          cards("Qual botão cria uma pasta ou envia um arquivo?", [
            "Novo",
            "Sair",
            "Ajuda",
          ]),
          list("Como enviar um arquivo arrastando?", [
            "Soltar na janela do Drive",
            "Soltar na barra de tarefas",
            "Soltar na Lixeira",
          ]),
          list("O que é fazer download?", [
            "Trazer o arquivo para o seu aparelho",
            "Mandar o arquivo para a nuvem",
            "Apagar o arquivo",
          ]),
          list("O espaço do Drive acabou. O que mais usa esse mesmo espaço?", [
            "Gmail e Google Fotos",
            "Calculadora e Paint",
            "Monitor e teclado",
          ]),
        ],
      },
      {
        title: "Drive: organizar e compartilhar",
        summary: [
          "Compartilhe com pessoas pelo e-mail ou crie um link e escolha quem pode abrir.",
          "Compartilhar uma pasta dá acesso a tudo o que está nela.",
          "Você pode remover o acesso a qualquer momento.",
        ],
        questions: [
          list("Você compartilhou uma pasta. O que a pessoa acessa?", [
            "Tudo o que está dentro dela",
            "Todos os arquivos do seu Drive",
            "Todo o seu Drive",
          ]),
          list("Onde ficam os arquivos que outros dividiram com você?", [
            "Em Compartilhados comigo",
            "Em Arquivos com estrela",
            "Em Armazenamento",
          ]),
          list("O link diz Restrito. Quem consegue abrir?", [
            "Só quem foi adicionado",
            "Qualquer pessoa da internet",
            "Ninguém, nem você",
          ]),
          list("Como tirar o acesso de um ex-colega de grupo?", [
            "Remover em Compartilhar",
            "Mudar a cor da pasta",
            "Trocar o nome do arquivo",
          ]),
          list(
            "Você quer que a turma toda leia, sem alterar. O que escolher?",
            [
              "Link com permissão de Leitor",
              "Link com permissão de Editor",
              "Arquivo restrito",
            ],
          ),
          list("Como achar um arquivo só pelo nome?", [
            "Usar a pesquisa do Drive",
            "Abrir cada pasta",
            "Perguntar no Meet",
          ]),
          list("Para que serve o histórico de versões?", [
            "Voltar a uma versão anterior",
            "Ver quem está on-line agora",
            "Aumentar o espaço",
          ]),
          list("Você apagou um arquivo do Drive. Onde ele fica por 30 dias?", [
            "Na Lixeira do Drive",
            "Na caixa de entrada",
            "No Google Fotos",
          ]),
          list("Por que usar o Drive em vez de só o pen drive?", [
            "O arquivo não se perde com o aparelho",
            "O arquivo não precisa de senha nem de conta",
            "O arquivo não precisa de nome",
          ]),
          list("Qual arquivo não deve ter link aberto a qualquer pessoa?", [
            "Lista com CPF dos alunos",
            "Cartaz da festa junina",
            "Cardápio da cantina",
          ]),
        ],
      },
      {
        title: "Outras ferramentas do Google",
        summary: [
          "Uma mesma Conta Google abre todas as ferramentas. Escolha pela tarefa que você precisa fazer.",
          "Aulas e tarefas: Sala de Aula. Compromissos: Agenda. Vídeo: Meet. Caminhos: Maps.",
          "Idiomas: Tradutor. Artigos: Acadêmico. O menu de nove pontinhos mostra todas.",
        ],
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
          cards("Qual ferramenta calcula o caminho até a escola?", [
            "Google Maps",
            "Google Forms",
            "Google Docs",
          ]),
          cards("Qual ferramenta traduz uma frase para o inglês?", [
            "Google Tradutor",
            "Google Agenda",
            "Google Drive",
          ]),
          list("Onde ficam reunidos os atalhos das ferramentas do Google?", [
            "No menu de nove pontinhos",
            "Na Lixeira do Windows",
            "No rodapé do Writer",
          ]),
          cards("Qual ferramenta cria uma pesquisa de opinião?", [
            "Google Forms",
            "Google Meet",
            "Google Tradutor",
          ]),
        ],
      },
      {
        title: "Sala de Aula, Agenda e Meet",
        summary: [
          "Sala de Aula: o aluno entra com um código, vê tarefas, entrega e recebe notas.",
          "Agenda: eventos com data, hora, lembrete e convidados. Um evento pode já criar o link do Meet.",
          "Meet: chegue no horário, microfone desligado quando não estiver falando.",
        ],
        questions: [
          list("Como o aluno entra em uma turma do Classroom?", [
            "Com o código da turma",
            "Com a senha do professor",
            "Com o CPF",
          ]),
          cards("Onde o aluno vê o que precisa entregar?", [
            "Em Atividades",
            "Em Pessoas",
            "No Google Maps",
          ]),
          list("O arquivo foi anexado. O que falta para entregar?", [
            "Clicar em Entregar",
            "Desligar o computador",
            "Mandar por carta",
          ]),
          list("O que um lembrete da Agenda faz?", [
            "Avisa antes do evento",
            "Remarca o evento sozinho",
            "Envia dinheiro",
          ]),
          list("Toda segunda há aula às 8h. O que configurar no evento?", [
            "A repetição semanal",
            "Uma cor diferente",
            "Um evento por minuto",
          ]),
          list("Como chamar colegas para um evento?", [
            "Adicionando convidados",
            "Mudando o fuso horário",
            "Criando outra agenda",
          ]),
          list("Há barulho na sua casa durante a aula no Meet. O que fazer?", [
            "Desligar o microfone",
            "Desligar a internet",
            "Aumentar o volume",
          ]),
          list("Você quer mostrar seu trabalho na reunião. O que usar?", [
            "Apresentar a tela",
            "Levantar a mão",
            "Sair da sala",
          ]),
          list("Como pedir a palavra sem interromper?", [
            "Levantar a mão",
            "Falar mais alto",
            "Desligar a câmera",
          ]),
          cards("Onde mandar um link durante a reunião?", [
            "No chat",
            "No título",
            "Na câmera",
          ]),
        ],
      },
      {
        title: "Maps, Tradutor, Acadêmico e links curtos",
        summary: [
          "Maps traça rotas a pé, de carro, de ônibus e de bicicleta. O Street View mostra fotos da rua.",
          "Tradutor ajuda com textos, voz e imagens, mas o resultado precisa de revisão.",
          "Acadêmico busca artigos e livros. O encurtador goo.gl acabou, mas há outros serviços.",
        ],
        questions: [
          list("Você quer ir de ônibus. O que escolher no Maps?", [
            "Transporte público",
            "Carro",
            "Avião",
          ]),
          list("O que o Maps mostra em uma rota?", [
            "Tempo e distância",
            "Preço das casas",
            "Nome dos moradores",
          ]),
          list("Como abrir o Street View no Maps?", [
            "Arrastando o bonequinho até a rua",
            "Dando dois cliques no nome do país",
            "Trocando o idioma",
          ]),
          list("As fotos do Street View são ao vivo?", [
            "Não, são de outra data",
            "Sim, em tempo real",
            "Sim, só de dia",
          ]),
          list("A tradução automática está sempre certa?", [
            "Não, é bom revisar",
            "Sim, sempre",
            "Sim, se for em inglês",
          ]),
          list("Você vê uma placa em outro idioma. O que o Tradutor permite?", [
            "Traduzir pela câmera",
            "Apagar a placa",
            "Ligar para o dono",
          ]),
          list("O que o Google Acadêmico mostra além do título?", [
            "Autores e número de citações",
            "O preço e o frete de cada livro",
            "Número de curtidas",
          ]),
          list("Para um trabalho escolar, qual fonte é mais forte?", [
            "Artigo científico",
            "Comentário em rede social",
            "Corrente de mensagens",
          ]),
          list("Qual é o risco de um link encurtado?", [
            "Não dá para ver o destino",
            "Ele gasta mais energia",
            "Ele abre só uma vez",
          ]),
          list("Quando um link curto é útil?", [
            "Em um cartaz impresso",
            "Em uma senha",
            "Em uma célula vazia",
          ]),
        ],
      },
    ],
  },
  {
    title: "Unidade 13 · Internet e utilitários",
    description: "Aulas 79 a 83 · AV2",
    goal: "Escolher e instalar navegadores, entender endereços, pesquisar bem, compactar e converter arquivos.",
    lessons: [
      {
        title: "Navegadores",
        summary: [
          "Navegador é o programa que abre páginas: Chrome, Edge, Firefox, Opera, Safari.",
          "Nos anos 1990, Netscape e Internet Explorer disputaram o mercado. Hoje o Chrome é o mais usado.",
          "O Internet Explorer foi aposentado. No lugar dele está o Edge.",
        ],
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
          cards(
            "Qual navegador disputou com o Internet Explorer nos anos 1990?",
            ["Netscape", "Chrome", "Edge"],
          ),
          cards("Qual navegador é feito pelo Google?", [
            "Chrome",
            "Safari",
            "Firefox",
          ]),
          cards("Qual navegador é mantido pela Mozilla?", [
            "Firefox",
            "Edge",
            "Opera",
          ]),
          list("Navegador e buscador são a mesma coisa?", [
            "Não, o buscador é um site",
            "Sim, são dois nomes para o mesmo",
            "Sim, só muda a cor",
          ]),
        ],
      },
      {
        title: "Instalar e usar o navegador",
        summary: [
          "Baixe do site oficial, abra o arquivo e siga os passos.",
          "Ctrl + T abre uma aba, Ctrl + W fecha e Ctrl + Shift + T reabre a última.",
          "Favoritos guardam sites. O histórico lista os visitados. Extensões acrescentam funções.",
        ],
        questions: [
          list("Qual é o primeiro passo para instalar o Firefox?", [
            "Entrar no site oficial",
            "Desligar o antivírus",
            "Apagar o Edge",
          ]),
          cards("Qual atalho abre uma nova aba?", [
            "Ctrl + T",
            "Ctrl + W",
            "Ctrl + P",
          ]),
          cards("Qual atalho reabre a aba que você fechou?", [
            "Ctrl + Shift + T",
            "Ctrl + Z",
            "Alt + F4",
          ]),
          list("Para que servem os favoritos?", [
            "Guardar sites que você usa sempre",
            "Mostrar os sites mais visitados do mundo",
            "Baixar vídeos",
          ]),
          list("O que o histórico mostra?", [
            "Os sites visitados",
            "As senhas dos amigos",
            "Os vírus encontrados",
          ]),
          list("Um site abre com erro ou versão antiga. O que tentar?", [
            "Atualizar a página ou limpar o cache",
            "Aumentar o brilho e o zoom da tela",
            "Aumentar o brilho",
          ]),
          list("Que cuidado ter com extensões?", [
            "Instalar poucas e da loja oficial",
            "Instalar todas as gratuitas",
            "Instalar pelo link de um chat",
          ]),
          list("Posso ter dois navegadores no computador?", [
            "Sim, sem problema",
            "Não, um apaga o outro",
            "Só com dois monitores",
          ]),
          list("O que é o navegador padrão?", [
            "O que abre os links sozinho",
            "O que foi instalado primeiro",
            "O único permitido",
          ]),
          cards("Qual atalho procura uma palavra na página?", [
            "Ctrl + F",
            "Ctrl + H",
            "Ctrl + D",
          ]),
        ],
      },
      {
        title: "Links e buscas",
        summary: [
          "URL é o endereço da página. O domínio mostra de quem é o site: ifce.edu.br, gov.br.",
          "Aspas buscam a frase exata, o sinal de menos exclui e site: limita a um site.",
          "Resultado patrocinado é anúncio. Confira o endereço antes de clicar.",
        ],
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
          cards("Em https://www.ceara.gov.br/educacao, qual é o domínio?", [
            "ceara.gov.br",
            "https",
            "educacao",
          ]),
          list("O que o https indica?", [
            "Conexão protegida",
            "Site famoso",
            "Página em inglês",
          ]),
          list("Qual busca mostra só páginas do IBGE?", [
            "censo site:ibge.gov.br",
            "censo no ibge por favor",
            "ibge+censo+tudo",
          ]),
          list("Qual busca é melhor para achar o edital?", [
            "edital ifce 2027 cursos técnicos",
            "edital",
            "quero achar aquele edital",
          ]),
        ],
      },
      {
        title: "Compactar e converter arquivos",
        summary: [
          "ZIP, RAR e 7Z são formatos compactados. O Windows abre ZIP sem instalar nada.",
          "7-Zip é gratuito. O WinRAR é pago, com período de teste.",
          "Converter muda o formato: DOCX para PDF, PNG para JPG, WAV para MP3.",
        ],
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
          list("Como compactar uma pasta no Windows sem instalar nada?", [
            "Botão direito e compactar em ZIP",
            "Botão direito e mudar o nome para .zip",
            "Dois cliques no relógio",
          ]),
          cards("Converter WAV para MP3 é mudar um arquivo de que tipo?", [
            "Áudio",
            "Texto",
            "Planilha",
          ]),
          cards("Converter AVI para MP4 é mudar um arquivo de que tipo?", [
            "Vídeo",
            "Imagem",
            "Texto",
          ]),
          list("Fotos JPG quase não diminuem ao virar ZIP. Por quê?", [
            "Elas já são compactadas",
            "Elas são proibidas em ZIP",
            "Elas estão sem nome",
          ]),
        ],
      },
      {
        title: "Na prática: pesquisar e entregar arquivos",
        summary: [
          "Pesquise com palavras-chave, abra mais de uma fonte e compare.",
          "Verifique autor, data e quem mantém o site.",
          "Junte, compacte e nomeie bem antes de entregar.",
        ],
        questions: [
          list("Você precisa de dados da população do Ceará. Onde buscar?", [
            "No site do IBGE",
            "Em um blog de fofocas",
            "Em um grupo de mensagens",
          ]),
          list("Dois sites dão números diferentes. O que fazer?", [
            "Procurar a fonte original",
            "Escolher o maior número",
            "Fazer a média dos dois",
          ]),
          list("O que olhar para saber se a informação é atual?", [
            "A data da publicação",
            "A cor do site",
            "O tamanho da letra",
          ]),
          list("Você vai enviar 20 fotos de um projeto. O que fazer?", [
            "Compactar em um ZIP",
            "Enviar 20 e-mails",
            "Mandar só os nomes",
          ]),
          list(
            "O site da escola só aceita PDF e você tem um .odt. O que fazer?",
            [
              "Exportar como PDF no Writer",
              "Mudar o nome para .pdf",
              "Tirar foto da tela",
            ],
          ),
          list("Por que trocar só o nome para .pdf não funciona?", [
            "O conteúdo continua no formato antigo",
            "O arquivo perde o nome do autor",
            "O PDF exige senha",
          ]),
          list(
            "Você abriu o ZIP e editou lá dentro, mas não salvou. O que faltou?",
            [
              "Extrair os arquivos antes",
              "Comprar o WinRAR",
              "Trocar o navegador",
            ],
          ),
          list(
            "O download veio de um site cheio de botões Baixar. O que é mais seguro?",
            [
              "Procurar o site oficial",
              "Clicar no botão maior",
              "Clicar em todos",
            ],
          ),
          list("O que anotar para citar o site no trabalho?", [
            "Autor, título, endereço e data",
            "Só a palavra Google e o dia da busca",
            "A cor da página",
          ]),
          list("A busca trouxe resultados demais. O que fazer?", [
            "Usar palavras mais específicas",
            "Usar menos palavras",
            "Abrir todos",
          ]),
        ],
      },
    ],
  },
  {
    title: "Unidade 14 · Proteção, desempenho e netiqueta",
    description: "Aulas 84 a 91 · AV2",
    goal: "Proteger o computador, melhorar o desempenho, cuidar dos dados e conviver bem na internet.",
    lessons: [
      {
        title: "Proteção do computador",
        summary: [
          "Antivírus remove ameaças, firewall controla a rede e antispyware combate espiões. O Windows já traz os três no Microsoft Defender e no firewall.",
          "Mantenha o sistema e os programas atualizados.",
          "Use uma conta comum no dia a dia e a de administrador só quando precisar.",
        ],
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
          list("O que faz a verificação completa do antivírus?", [
            "Examina todos os arquivos",
            "Apaga os programas antigos",
            "Aumenta a internet",
          ]),
          list(
            "O antivírus colocou um arquivo em quarentena. O que isso significa?",
            [
              "O arquivo foi isolado",
              "O arquivo foi enviado ao banco",
              "O arquivo foi impresso",
            ],
          ),
          list("Por que o antivírus precisa ser atualizado?", [
            "Surgem ameaças novas todo dia",
            "O programa muda de cor com o tempo",
            "Ele perde a senha",
          ]),
          list(
            "Um aviso no site diz que há 5 vírus e pede para baixar algo. O que é?",
            ["Provavelmente um golpe", "Um aviso do Windows", "Um presente"],
          ),
        ],
      },
      {
        title: "Antivírus e downloads seguros",
        summary: [
          "Há opções gratuitas e pagas, como Avast, AVG, Kaspersky, Bitdefender e Norton. As pagas costumam somar recursos extras.",
          "Baixe somente do site oficial ou da loja do sistema.",
          "Programa pirata é um dos jeitos mais comuns de pegar vírus.",
        ],
        questions: [
          list("O que uma versão paga costuma oferecer a mais?", [
            "Recursos extras e suporte",
            "A garantia de nunca ter vírus",
            "Um computador novo",
          ]),
          list("O Microsoft Defender é pago à parte?", [
            "Não, vem com o Windows",
            "Sim, por mês",
            "Sim, só para escolas",
          ]),
          list("De onde baixar um antivírus?", [
            "Do site oficial do fabricante",
            "De um pop-up que apareceu",
            "De um grupo de mensagens",
          ]),
          list("O que fazer antes de instalar outro antivírus?", [
            "Remover o que já está instalado",
            "Apagar todos os seus documentos",
            "Apagar os documentos",
          ]),
          list(
            "Na instalação aparecem barras e programas extras marcados. O que fazer?",
            [
              "Desmarcar o que não quer",
              "Aceitar tudo",
              "Fechar os olhos e avançar",
            ],
          ),
          list("Por que evitar programas piratas?", [
            "Podem trazer vírus e são ilegais",
            "Costumam ser grandes demais para o disco",
            "Funcionam sem internet",
          ]),
          list("Você achou um pen drive na rua. O que fazer?", [
            "Não ligar no computador",
            "Abrir para achar o dono",
            "Usar para o trabalho",
          ]),
          list("Você baixou foto.jpg.exe. O que isso sugere?", [
            "Um programa disfarçado de foto",
            "Uma foto de alta qualidade",
            "Uma foto compactada",
          ]),
          list("Qual sinal indica um site de download confiável?", [
            "É o site do próprio fabricante",
            "Tem muitos botões de baixar",
            "Pede sua senha do e-mail",
          ]),
          list("O antivírus bloqueou o arquivo de um amigo. O que fazer?", [
            "Não abrir e avisar o amigo",
            "Desativar o antivírus",
            "Mandar para outra pessoa",
          ]),
        ],
      },
      {
        title: "Desempenho",
        summary: [
          "Poucos programas na inicialização, disco com espaço livre e sistema atualizado ajudam muito.",
          "Limpeza de Disco remove temporários. Desfragmentar serve para HD, não para SSD.",
          'Desconfie de "otimizadores milagrosos": alguns trazem propaganda ou vírus.',
        ],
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
          list("Quanto espaço livre é bom manter no disco?", [
            "Uma parte, cerca de 15% ou mais",
            "Nenhuma, o disco cheio é mais rápido",
            "Exatamente metade",
          ]),
          list("Como remover um programa que você não usa?", [
            "Desinstalar em Configurações",
            "Apagar o atalho da área de trabalho",
            "Mudar o nome dele",
          ]),
          list("Há 40 abas abertas e o computador está lento. O que fazer?", [
            "Fechar as que não usa",
            "Abrir outro navegador",
            "Aumentar o volume",
          ]),
          list(
            "Um site promete deixar o PC 10 vezes mais rápido com um clique. O que fazer?",
            [
              "Desconfiar e não instalar",
              "Instalar na hora",
              "Pagar a versão completa",
            ],
          ),
        ],
      },
      {
        title: "Dados pessoais e fake news",
        summary: [
          "CPF, endereço, senha, localização e fotos de documentos são dados pessoais. A LGPD é a lei que protege esses dados no Brasil.",
          "Notícia falsa costuma ter título exagerado, sem autor, sem data e com pedido para repassar.",
          "Confira em mais de um site confiável ou em agências de checagem.",
        ],
        questions: [
          list("Qual destes é um dado pessoal?", [
            "CPF",
            "Previsão do tempo",
            "Resultado do jogo",
          ]),
          list("O que é a LGPD?", [
            "A lei de proteção de dados do Brasil",
            "Um programa que protege os dados do celular",
            "Um navegador novo",
          ]),
          list(
            "Uma promoção pede foto do seu documento para dar um prêmio. O que fazer?",
            ["Não enviar", "Enviar só a frente", "Enviar a de um parente"],
          ),
          list("Qual foto é arriscado publicar?", [
            "A do seu cartão do banco",
            "A de uma paisagem",
            "A de um prato de comida",
          ]),
          list("Qual sinal é comum em notícia falsa?", [
            "Pede para repassar com urgência",
            "Mostra o autor, a data e a fonte",
            "Cita a fonte original",
          ]),
          list("A notícia só aparece em um site desconhecido. O que pensar?", [
            "Pode ser falsa",
            "É exclusiva e verdadeira",
            "É do governo",
          ]),
          list("A foto da notícia parece antiga. O que ajuda a conferir?", [
            "A busca por imagem",
            "O corretor ortográfico",
            "A Calculadora",
          ]),
          list("Você compartilhou algo falso sem querer. O que fazer?", [
            "Apagar e avisar as pessoas",
            "Deixar como está e não comentar",
            "Compartilhar de novo",
          ]),
          list(
            "Um vídeo mostra um famoso dizendo algo absurdo. O que lembrar?",
            [
              "Pode ter sido feito com IA",
              "Vídeo nunca mente",
              "Famoso sempre fala a verdade",
            ],
          ),
          list(
            "Um aplicativo de lanterna pede acesso aos contatos. O que fazer?",
            [
              "Negar, ele não precisa disso",
              "Aceitar sempre",
              "Enviar os contatos por e-mail",
            ],
          ),
        ],
      },
      {
        title: "Netiqueta",
        summary: [
          "Trate as pessoas on-line como trataria pessoalmente.",
          "Troll quer provocar: não responda. Cyberbullying é violência: guarde provas e procure ajuda.",
          "Peça permissão antes de publicar foto de alguém.",
        ],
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
          list("Um troll provoca você em um comentário. O que é melhor?", [
            "Ignorar e bloquear",
            "Responder com ofensas",
            "Chamar amigos para brigar",
          ]),
          list("Você quer publicar a foto de um colega. O que fazer antes?", [
            "Pedir permissão",
            "Aplicar um filtro",
            "Marcar a escola",
          ]),
          list("Por que guardar prints em um caso de cyberbullying?", [
            "Servem de prova",
            "Servem para fazer piada",
            "Servem para ganhar seguidores",
          ]),
          list("Alguém tem uma opinião diferente no grupo. Como responder?", [
            "Com respeito e argumentos",
            "Com xingamentos",
            "Tirando a pessoa do grupo",
          ]),
        ],
      },
      {
        title: "Na prática: cuidar do computador",
        summary: [
          "Uma vez por semana: atualizações e limpeza da pasta Downloads.",
          "Uma vez por mês: verificação completa, programas sem uso e backup.",
          "Se algo estranho acontecer, desligue a internet e peça ajuda.",
        ],
        questions: [
          list(
            "O computador ficou lento de repente e abre anúncios sozinho. O que suspeitar?",
            [
              "De um programa malicioso",
              "De um cabo do monitor solto",
              "Do papel de parede",
            ],
          ),
          list("O que fazer primeiro nesse caso?", [
            "Verificar com o antivírus",
            "Comprar outro monitor",
            "Abrir os anúncios",
          ]),
          list("Um arquivo suspeito foi aberto. O que fazer logo?", [
            "Desligar a internet e verificar",
            "Abrir de novo para ver o que acontece",
            "Enviar aos colegas",
          ]),
          list("O notebook antigo tem HD e 4 GB de RAM. O que melhora mais?", [
            "SSD e mais memória",
            "Capa e adesivos",
            "Mouse sem fio",
          ]),
          list("A pasta Downloads tem 30 GB. O que fazer?", [
            "Guardar o útil e apagar o resto",
            "Mover tudo para a área de trabalho",
            "Desfragmentar o SSD",
          ]),
          list("O computador esquenta e desliga. O que verificar?", [
            "Poeira e ventilação",
            "Volume do som",
            "Nome dos arquivos",
          ]),
          list("O Windows avisa que há atualização. O que fazer?", [
            "Salvar tudo e atualizar",
            "Ignorar para sempre",
            "Desinstalar o Windows",
          ]),
          list("Seu irmão pequeno usa o mesmo computador. O que é melhor?", [
            "Criar uma conta para ele",
            "Dar a senha de administrador",
            "Deixar sem senha",
          ]),
          list("Qual rotina protege mais?", [
            "Atualizar, verificar e fazer backup",
            "Trocar o papel de parede e reiniciar",
            "Reiniciar dez vezes",
          ]),
          list("O técnico vai formatar o computador. O que fazer antes?", [
            "Backup dos seus arquivos",
            "Limpar a tela",
            "Esvaziar a bateria",
          ]),
        ],
      },
    ],
  },
  {
    title: "Unidade 15 · Segurança na internet e backup",
    description: "Aulas 92 a 100 · AV2",
    goal: "Reconhecer os códigos maliciosos, navegar com segurança e manter cópias do que é importante.",
    lessons: [
      {
        title: "Vírus, trojan e ransomware",
        summary: [
          "Malware é o nome geral dos programas maliciosos.",
          "Vírus precisa que alguém execute o arquivo. Trojan se disfarça. Ransomware bloqueia e pede resgate. Backdoor deixa uma porta aberta.",
          "Backup separado e atenção aos anexos são as melhores defesas.",
        ],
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
          list("Vírus e malware são a mesma coisa?", [
            "Não, vírus é um tipo de malware",
            "Sim, sempre",
            "Não, malware é um antivírus",
          ]),
          list("Por que o trojan tem esse nome?", [
            "Lembra o cavalo de madeira da história",
            "Foi feito por um criador de cavalos",
            "Só ataca jogos de corrida",
          ]),
          list(
            "Os arquivos ganharam uma extensão estranha e há um pedido de dinheiro. O que é?",
            ["Ransomware", "Adware", "Atualização do Windows"],
          ),
          list("Por que não é bom pagar o resgate?", [
            "Não há garantia de recuperar",
            "O preço é sempre baixo",
            "O computador fica mais rápido",
          ]),
        ],
      },
      {
        title: "Worm, bots e espiões",
        summary: [
          "Worm se copia sozinho pela rede. Bot obedece ordens à distância; muitos juntos formam uma botnet.",
          "Keylogger registra teclas. Adware mostra anúncios. Rootkit esconde o invasor.",
          "Atualizações fecham as brechas que os worms usam.",
        ],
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
          list("O que um worm usa para entrar nos computadores?", [
            "Falhas de segurança da rede",
            "O cabo de energia do computador",
            "O papel da impressora",
          ]),
          list("Para que criminosos usam uma botnet?", [
            "Derrubar sites e enviar spam",
            "Fazer backup dos arquivos",
            "Corrigir falhas",
          ]),
          list("De onde vem a palavra bot?", [
            "De robot, robô em inglês",
            "De bota, que pisa em outros",
            "De bota",
          ]),
          list("Por que o rootkit é difícil de achar?", [
            "Ele se esconde no sistema",
            "Ele é muito colorido",
            "Ele só existe no papel",
          ]),
        ],
      },
      {
        title: "Spyware, screenlogger e RAT",
        summary: [
          "Spyware é o nome geral dos programas que espionam.",
          "Keylogger grava teclas. Screenlogger grava a tela e onde você clica.",
          "RAT dá ao invasor controle remoto: ver arquivos, câmera e tela.",
        ],
        questions: [
          list("O que é um spyware?", [
            "Um programa que espiona você",
            "Um programa que faz backup",
            "Um programa que edita fotos",
          ]),
          cards("O que um screenlogger registra?", [
            "Imagens da tela",
            "O som da rua",
            "A temperatura",
          ]),
          list("Por que bancos usam teclado virtual que muda de lugar?", [
            "Para atrapalhar quem grava as teclas",
            "Para o cliente digitar a senha mais depressa",
            "Para gastar menos internet",
          ]),
          list("O que um RAT permite ao invasor?", [
            "Controlar o computador à distância",
            "Aumentar a memória do computador",
            "Imprimir mais rápido",
          ]),
          list("A luz da webcam acende sozinha. O que pensar?", [
            "Alguém pode estar acessando",
            "A bateria está cheia",
            "É uma atualização do Paint",
          ]),
          list("Qual cuidado simples protege a câmera?", [
            "Cobrir quando não usar",
            "Limpar com água",
            "Virar o monitor",
          ]),
          cards(
            "RAT vem de Remote Access Trojan. O que remote access quer dizer?",
            ["Acesso remoto", "Arquivo rápido", "Rato antigo"],
          ),
          list("O que um spyware costuma roubar?", [
            "Senhas e dados de navegação",
            "Peças de dentro do computador",
            "Peças do computador",
          ]),
          list("Como um espião costuma entrar?", [
            "Junto com programas de origem duvidosa",
            "Pelo cabo que liga o monitor ao computador",
            "Pelo cabo do monitor",
          ]),
          list("O que ajuda a achar um spyware?", [
            "Verificação com antivírus atualizado",
            "Limpeza do teclado e do monitor",
            "Troca do papel de parede",
          ]),
        ],
      },
      {
        title: "Navegação segura",
        summary: [
          "Senha longa e diferente para cada serviço. Um gerenciador de senhas ajuda a guardar.",
          "Ative a verificação em duas etapas.",
          "Em rede Wi-Fi pública, evite banco e compras.",
        ],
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
          list("Por que não repetir a mesma senha em vários sites?", [
            "Se uma vazar, todas ficam em risco",
            "O site aceita só senhas novas e curtas",
            "A senha perde a validade",
          ]),
          list("Como guardar muitas senhas com segurança?", [
            "Em um gerenciador de senhas",
            "Em um papel no monitor",
            "No grupo da família",
          ]),
          list("O que evitar em um Wi-Fi público?", [
            "Acessar o banco",
            "Ler notícias",
            "Ver a previsão do tempo",
          ]),
          list("Alguém pede o código que chegou por SMS. O que fazer?", [
            "Nunca passar",
            "Passar se for educado",
            "Passar só metade",
          ]),
        ],
      },
      {
        title: "Golpes na internet",
        summary: [
          "Golpes usam pressa, medo ou prêmio para você agir sem pensar.",
          "Confira o endereço do site, letra por letra, e entre digitando você mesmo.",
          "Caiu em um golpe? Troque as senhas, avise o banco e registre um boletim de ocorrência.",
        ],
        questions: [
          list("Qual endereço parece falso?", [
            "www.banc0-seguro.com",
            "www.gov.br",
            "www.ibge.gov.br",
          ]),
          list(
            "Um e-mail diz que sua conta será bloqueada em 1 hora. Qual é o truque?",
            ["Criar pressa", "Dar informação útil", "Ajudar o cliente"],
          ),
          list(
            "Um celular novo por R$ 200 em loja desconhecida. O que pensar?",
            [
              "Preço bom demais pode ser golpe",
              "É uma promoção normal de fim de ano",
              "É só hoje, corra",
            ],
          ),
          list("O boleto chegou por e-mail. O que conferir antes de pagar?", [
            "O nome de quem recebe",
            "A cor do papel",
            "O tamanho do arquivo",
          ]),
          list("Você passou a senha em um site falso. O que fazer primeiro?", [
            "Trocar a senha no site verdadeiro",
            "Apagar o histórico do navegador",
            "Apagar o navegador",
          ]),
          list("Você fez um Pix para um golpista. O que fazer?", [
            "Avisar o banco na hora",
            "Mandar outro Pix para confirmar",
            "Esquecer o caso",
          ]),
          list(
            "A vaga de emprego pede pagamento para participar. O que é provável?",
            ["Que seja golpe", "Que seja normal", "Que seja do governo"],
          ),
          list(
            "O suporte da Microsoft ligou dizendo que há vírus. O que fazer?",
            [
              "Desligar, isso é golpe",
              "Dar acesso ao computador",
              "Passar o cartão",
            ],
          ),
          list("Como entrar no site do banco com segurança?", [
            "Digitando o endereço ou pelo app oficial",
            "Pelo link que chegou no e-mail do próprio banco",
            "Pelo primeiro anúncio",
          ]),
          list("O QR Code de um cartaz abriu um site estranho. O que fazer?", [
            "Fechar e não digitar dados",
            "Preencher só o nome e o CPF",
            "Mostrar aos amigos",
          ]),
        ],
      },
      {
        title: "Backup",
        summary: [
          "Backup é uma cópia em outro lugar. Sincronizar não é o mesmo: apagar de um lado apaga do outro.",
          "Regra 3-2-1: três cópias, dois tipos de mídia, uma fora do local.",
          "Teste a restauração de vez em quando.",
        ],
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
          list("Uma cópia na mesma pasta é um bom backup?", [
            "Não, se o disco falhar perde tudo",
            "Sim, desde que o nome seja diferente",
            "Sim, se tiver outro nome",
          ]),
          list("O HD externo deve ficar sempre ligado no computador?", [
            "Não, um ransomware pode atingir",
            "Sim, para carregar",
            "Sim, para não perder a cor",
          ]),
          list("O que é restaurar um backup?", [
            "Trazer os arquivos de volta",
            "Apagar as cópias antigas",
            "Comprar outro disco",
          ]),
          cards("Qual serviço serve para guardar cópia na nuvem?", [
            "Google Drive",
            "Bloco de Notas",
            "Google Tradutor",
          ]),
        ],
      },
      {
        title: "Revisão para a AV2",
        summary: [
          "Revise as unidades 9 a 15: Impress, ferramentas do Google, internet, proteção e segurança.",
          "Volte às atividades em que você mais errou.",
          "Aqui as questões misturam os assuntos, como na prova.",
        ],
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
          list("Qual tipo de pergunta aceita várias respostas no Forms?", [
            "Caixas de seleção",
            "Múltipla escolha",
            "Lista suspensa",
          ]),
          cards("Qual ameaça grava tudo o que você digita?", [
            "Keylogger",
            "Adware",
            "Ransomware",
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
