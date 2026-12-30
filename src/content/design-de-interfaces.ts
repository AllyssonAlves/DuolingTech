import { cards, list, type Unit } from "./shared";

export const course = {
  title: "Design de Interfaces e Usabilidade",
  imageSrc: "/design/curso.svg",
};

// Follows the 80 classes of the subject plan
export const units: Unit[] = [
  {
    title: "Unidade 1 · Conceitos gerais",
    description: "Aulas 1 a 4",
    goal: "Entender o que são AI, UX, UI e usabilidade e como é o trabalho na área.",
    lessons: [
      {
        title: "AI, UX e UI",
        summary: [
          "UI (User Interface): o que se vê e toca. UX (User Experience): tudo o que a pessoa vive ao usar.",
          "AI (Arquitetura da Informação): como o conteúdo é organizado e nomeado.",
          "Aqui, AI não é inteligência artificial.",
        ],
        questions: [
          list("O que significa UI?", [
            "Interface do usuário",
            "Internet do usuário",
            "Índice do usuário",
          ]),
          list("O que significa UX?", [
            "Experiência do usuário",
            "Extensão do usuário",
            "Exemplo do usuário",
          ]),
          list("Nesta disciplina, o que é AI?", [
            "Arquitetura da Informação",
            "Inteligência Artificial",
            "Análise de Internet",
          ]),
          cards("Cores, botões e letras são parte de quê?", [
            "UI",
            "AI",
            "Banco de dados",
          ]),
          cards(
            "Organizar o menu em grupos com nomes claros é tarefa de quê?",
            ["AI", "UI", "Backup"],
          ),
          cards(
            "A entrega atrasou e o cliente ficou bravo com o app. O que foi afetado?",
            ["UX", "Só a UI", "Só a AI"],
          ),
          cards(
            "O app é lindo, mas ninguém acha o botão de pagar. O que falhou?",
            ["UX", "Bateria", "Internet"],
          ),
          list("Em um restaurante, o que lembra a UI?", [
            "A aparência do cardápio",
            "O sabor e o atendimento",
            "A ordem das seções",
          ]),
          list("Em um restaurante, o que lembra a UX?", [
            "Tudo o que o cliente vive ali",
            "A cor da capa do cardápio",
            "A lista de pratos por tipo",
          ]),
          list("UI bonita garante boa UX?", [
            "Não, é só uma parte dela",
            "Sim, uma leva à outra",
            "Sim, as duas são iguais",
          ]),
        ],
      },
      {
        title: "O que é uma interface",
        summary: [
          "Interface é o ponto de contato entre a pessoa e o sistema.",
          "Pode ser gráfica (telas), por voz, por texto ou física (botões).",
          "Boa interface some: a pessoa pensa na tarefa, não na tela.",
        ],
        questions: [
          list("O que é uma interface?", [
            "Contato entre pessoa e sistema",
            "Cabo entre dois computadores",
            "Programa que protege a rede",
          ]),
          list("Qual destes é uma interface gráfica?", [
            "Tela de um aplicativo",
            "Assistente que só fala",
            "Botão do elevador",
          ]),
          list("O que é uma interface por voz?", [
            "Assistente que ouve comandos",
            "Tela com letras grandes",
            "Site com vídeo sem som",
          ]),
          list("O painel de um micro-ondas é o quê?", [
            "Uma interface física",
            "Um banco de dados",
            "Um sitemap",
          ]),
          list('O que quer dizer "boa interface some"?', [
            "A pessoa pensa só na tarefa",
            "A tela apaga depois do uso",
            "Os botões ficam escondidos",
          ]),
          cards("Terminal de comandos é que tipo de interface?", [
            "De texto",
            "De voz",
            "De gestos",
          ]),
          list(
            "Uma porta com puxador dos dois lados, mas que só empurra. O que há?",
            [
              "Interface que confunde",
              "Interface por texto",
              "Interface minimalista",
            ],
          ),
          cards("Quem julga se a interface é boa?", [
            "Quem usa",
            "Quem vende",
            "Quem desenhou",
          ]),
          list("Qual destes não é interface?", [
            "O processador do celular",
            "A tela de bloqueio",
            "O teclado do caixa eletrônico",
          ]),
          list("Caixa de banco usado por idosos. O que pesa mais?", [
            "Letras grandes e passos claros",
            "Animações longas e modernas",
            "Muitas opções na mesma tela",
          ]),
        ],
      },
      {
        title: "O que é usabilidade",
        summary: [
          "Usabilidade: facilidade de usar para atingir um objetivo.",
          "Pela norma ISO 9241: eficácia, eficiência e satisfação.",
          "Nielsen soma: fácil de aprender, fácil de lembrar e poucos erros.",
        ],
        questions: [
          list("O que é usabilidade?", [
            "Facilidade de usar com um objetivo",
            "Quantidade de telas do sistema",
            "Beleza das cores escolhidas",
          ]),
          cards("Conseguir terminar a tarefa é o quê?", [
            "Eficácia",
            "Satisfação",
            "Estética",
          ]),
          cards("Terminar rápido, com pouco esforço, é o quê?", [
            "Eficiência",
            "Eficácia",
            "Satisfação",
          ]),
          cards("Gostar de usar é o quê?", [
            "Satisfação",
            "Eficácia",
            "Eficiência",
          ]),
          cards("Todos compram, mas levam 15 minutos. O que está ruim?", [
            "Eficiência",
            "Eficácia",
            "Nada",
          ]),
          cards("Metade desiste sem conseguir comprar. O que está ruim?", [
            "Eficácia",
            "Estética",
            "Nada",
          ]),
          list("Ficou um mês sem usar e lembrou de tudo. Qual ponto forte?", [
            "Fácil de lembrar",
            "Fácil de vender",
            "Fácil de instalar",
          ]),
          list("Usou bem já na primeira vez. Qual ponto forte?", [
            "Fácil de aprender",
            "Fácil de programar",
            "Fácil de atualizar",
          ]),
          cards("Qual norma define usabilidade?", [
            "ISO 9241",
            "ISO 9001",
            "ABNT 6023",
          ]),
          list("Usabilidade depende do quê?", [
            "De quem usa, da tarefa e do lugar",
            "Só da marca do aparelho usado",
            "Só do gosto de quem desenhou",
          ]),
        ],
      },
      {
        title: "Fundamentos de usabilidade",
        summary: [
          "Conheça o usuário, simplifique, mantenha padrões, dê retorno e teste.",
          "Não me faça pensar: cada tela deve ser óbvia, diz Steve Krug.",
          "As pessoas passam o olho antes de ler.",
        ],
        questions: [
          list("Qual é a ideia de Steve Krug?", [
            "Não me faça pensar",
            "Quanto mais, melhor",
            "O usuário erra porque quer",
          ]),
          list("Como as pessoas costumam ler telas?", [
            "Passando o olho",
            "Palavra por palavra",
            "De baixo para cima",
          ]),
          list("O que ajuda quem passa o olho?", [
            "Títulos curtos e listas",
            "Parágrafos longos",
            "Tudo em maiúsculas",
          ]),
          list("Qual botão é mais claro?", [
            "Salvar alterações",
            "Prosseguir com a operação",
            "OK, entendi, processar",
          ]),
          list("O usuário errou o caminho três vezes. O que revisar?", [
            "A interface",
            "A inteligência dele",
            "A velocidade dele",
          ]),
          list('O link "clique aqui" é ruim por quê?', [
            "Não diz aonde leva",
            "É curto demais para tocar",
            "Não pode ficar azul",
          ]),
          list("Qual formulário tende a ser mais usado?", [
            "Com 4 campos necessários",
            "Com 20 campos por garantia",
            "Com campos sem nome",
          ]),
          list("Quem conhece melhor o usuário?", [
            "Quem conversa com ele",
            "Quem imagina como ele é",
            "Quem tem mais curtidas",
          ]),
          list("Texto sublinhado que não é link. Qual é o problema?", [
            "Parece link e engana",
            "Ocupa mais espaço",
            "Fica sem acento",
          ]),
          list("Quando testar a usabilidade?", [
            "Durante todo o projeto",
            "Só depois do lançamento",
            "Só se houver reclamação",
          ]),
        ],
      },
      {
        title: "Mercado de trabalho",
        summary: [
          "UX Designer pesquisa e planeja. UI Designer cria o visual. Product Designer cuida do todo.",
          "UX Writer escreve os textos. UX Researcher pesquisa com usuários.",
          "Portfólio pesa muito: mostre o processo, não só a tela final.",
        ],
        questions: [
          cards("Quem cuida mais do visual?", [
            "UI Designer",
            "UX Researcher",
            "DBA",
          ]),
          cards("Quem pesquisa com os usuários?", [
            "UX Researcher",
            "UX Writer",
            "Front-end",
          ]),
          cards("Quem escreve os textos da interface?", [
            "UX Writer",
            "UI Designer",
            "UX Researcher",
          ]),
          cards("Quem cuida do produto do começo ao fim?", [
            "Product Designer",
            "UX Writer",
            "Suporte técnico",
          ]),
          list("Quem transforma o design em código?", [
            "Desenvolvedor front-end",
            "Pesquisador de usuários",
            "Redator de interface",
          ]),
          list("O que mais mostra sua capacidade?", [
            "Portfólio com o processo",
            "Lista de programas usados",
            "Foto bonita no perfil",
          ]),
          list("O que pôr em um projeto do portfólio?", [
            "Problema, caminho e resultado",
            "Só a tela final, sem texto",
            "Só o nome do programa",
          ]),
          list("Copiou uma tela famosa para treinar. Como mostrar?", [
            "Dizer que é estudo",
            "Dizer que é sua criação",
            "Esconder a referência",
          ]),
          list("Ainda não teve cliente. O que pode ir no portfólio?", [
            "Projetos da escola",
            "Só trabalho pago",
            "Nada, até o emprego",
          ]),
          list("Que habilidade ajuda além do desenho?", [
            "Ouvir e explicar decisões",
            "Digitar sem olhar o teclado",
            "Decorar códigos de cores",
          ]),
        ],
      },
    ],
  },
  {
    title: "Unidade 2 · As 10 heurísticas de Nielsen",
    description: "Aula 5",
    goal: "Reconhecer e aplicar as dez heurísticas de usabilidade.",
    lessons: [
      {
        title: "Heurísticas 1 a 3",
        summary: [
          "Heurística é uma regra prática, não uma lei.",
          "1. Visibilidade do status do sistema. 2. Combinar com o mundo real.",
          "3. Controle e liberdade do usuário.",
        ],
        questions: [
          list("O que é uma heurística?", [
            "Regra prática que orienta",
            "Lei com multa prevista",
            "Programa que faz testes",
          ]),
          cards("Quem criou as 10 heurísticas?", [
            "Jakob Nielsen",
            "Donald Norman",
            "Steve Jobs",
          ]),
          list("Barra de progresso no envio de um arquivo. Qual heurística?", [
            "Visibilidade do status",
            "Prevenção de erros",
            "Ajuda e documentação",
          ]),
          list('"Digitando..." no chat atende a qual?', [
            "Visibilidade do status",
            "Controle e liberdade",
            "Consistência",
          ]),
          list("Lixeira para apagar arquivos. Qual heurística?", [
            "Combinar com o mundo real",
            "Visibilidade do status",
            "Flexibilidade",
          ]),
          list('"Erro 0x80070057" quebra qual?', [
            "Combinar com o mundo real",
            "Controle e liberdade",
            "Design minimalista",
          ]),
          list('"Desfazer envio" no e-mail atende a qual?', [
            "Controle e liberdade",
            "Combinar com o mundo real",
            "Ajuda e documentação",
          ]),
          list("Janela sem botão de fechar quebra qual?", [
            "Controle e liberdade",
            "Visibilidade do status",
            "Combinar com o mundo real",
          ]),
          cards("Clicou em Pagar e nada mudou na tela. O que falta?", [
            "Mostrar o status",
            "Mais opções",
            "Um manual",
          ]),
          cards("App para agricultores. Qual palavra usar?", [
            "Colheita",
            "Output da safra",
            "Deploy do lote",
          ]),
        ],
      },
      {
        title: "Heurísticas 4 a 6",
        summary: [
          "4. Consistência e padrões. 5. Prevenção de erros.",
          "6. Reconhecer em vez de lembrar.",
          "Prevenir é melhor do que avisar do erro.",
        ],
        questions: [
          cards(
            "Botão Salvar verde em uma tela e vermelho em outra. O que quebra?",
            ["Consistência", "Visibilidade", "Ajuda"],
          ),
          list(
            "Carrinho no canto superior direito, como em outras lojas. Qual?",
            [
              "Consistência e padrões",
              "Prevenção de erros",
              "Controle e liberdade",
            ],
          ),
          list('"Tem certeza de que quer excluir?" atende a qual?', [
            "Prevenção de erros",
            "Visibilidade do status",
            "Consistência e padrões",
          ]),
          list("Calendário que bloqueia datas passadas. Qual heurística?", [
            "Prevenção de erros",
            "Design minimalista",
            "Ajuda e documentação",
          ]),
          list("Mostrar as buscas recentes atende a qual?", [
            "Reconhecer em vez de lembrar",
            "Prevenção de erros",
            "Controle e liberdade",
          ]),
          list("Menu com ícone e nome ajuda em quê?", [
            "Reconhecer a função",
            "Prevenir vírus",
            "Esconder opções",
          ]),
          list("Decorar o código do produto para comprar quebra qual?", [
            "Reconhecer em vez de lembrar",
            "Consistência e padrões",
            "Visibilidade do status",
          ]),
          list("O que é melhor que uma boa mensagem de erro?", [
            "Evitar que o erro aconteça",
            "Uma mensagem bem maior",
            "Um som de alerta alto",
          ]),
          list(
            "Salvar, Gravar e Guardar no mesmo sistema. Qual é o problema?",
            [
              "Nomes diferentes para o mesmo",
              "Palavras curtas demais",
              "Verbos no infinitivo",
            ],
          ),
          list("CEP que completa a rua sozinho ajuda em quê?", [
            "Evita erro de digitação",
            "Aumenta o formulário",
            "Mostra o status",
          ]),
        ],
      },
      {
        title: "Heurísticas 7 a 10",
        summary: [
          "7. Flexibilidade e eficiência. 8. Estética e design minimalista.",
          "9. Ajudar a reconhecer e corrigir erros. 10. Ajuda e documentação.",
          "Atalhos servem a quem já sabe, sem atrapalhar quem começa.",
        ],
        questions: [
          list("Ctrl + C para copiar atende a qual?", [
            "Flexibilidade e eficiência",
            "Design minimalista",
            "Ajuda e documentação",
          ]),
          list("Tela com 12 banners e 4 menus quebra qual?", [
            "Design minimalista",
            "Ajuda e documentação",
            "Flexibilidade",
          ]),
          list('"Senha precisa de 8 letras ou mais" atende a qual?', [
            "Ajudar a corrigir erros",
            "Flexibilidade e eficiência",
            "Design minimalista",
          ]),
          list("Perguntas frequentes atendem a qual?", [
            "Ajuda e documentação",
            "Design minimalista",
            "Flexibilidade",
          ]),
          list("Design minimalista quer dizer o quê?", [
            "Só o que é necessário",
            "Tudo branco e cinza",
            "Nenhuma imagem",
          ]),
          list('"Algo deu errado." O que falta?', [
            "Dizer o que fazer",
            "Um ponto final",
            "Mais exclamações",
          ]),
          list("Salvar endereço para a próxima compra ajuda em quê?", [
            "Eficiência de quem volta",
            "Correção de erros graves",
            "Ajuda e documentação",
          ]),
          list("Onde a ajuda funciona melhor?", [
            "Perto da tarefa",
            "No fim do contrato",
            "Em outro site",
          ]),
          list("Qual aviso explica melhor o erro no e-mail?", [
            "E-mail sem @. Confira.",
            "Entrada inválida: revise.",
            "Erro grave no campo 3.",
          ]),
          cards("Quantas são as heurísticas de Nielsen?", ["10", "8", "6"]),
        ],
      },
      {
        title: "Achar o problema na tela",
        summary: [
          "Leia a situação, ache a heurística quebrada e proponha a correção.",
          "Um problema pode quebrar mais de uma.",
          "Anote onde ocorre e qual é a gravidade.",
        ],
        questions: [
          list(
            "Qual heurística falta?\n[ Enviar ]\n(clicou e a tela ficou parada)",
            ["Visibilidade do status", "Ajuda e documentação", "Consistência"],
          ),
          list("Qual heurística foi quebrada?\nERRO: NULL_REF 0x3F\n[ OK ]", [
            "Falar a língua do usuário",
            "Flexibilidade e eficiência",
            "Controle e liberdade",
          ]),
          list(
            "Qual heurística foi atendida?\nMensagem apagada.\n[ Desfazer ]",
            [
              "Controle e liberdade",
              "Ajuda e documentação",
              "Design minimalista",
            ],
          ),
          list(
            "Qual heurística foi quebrada?\nTela 1: [ Salvar ]\nTela 2: [ Gravar ]\nTela 3: [ Guardar ]",
            [
              "Consistência e padrões",
              "Visibilidade do status",
              "Prevenção de erros",
            ],
          ),
          list(
            "Qual heurística foi atendida?\nSenha: ****\nFaltam 2 caracteres.",
            ["Ajudar a corrigir erros", "Design minimalista", "Mundo real"],
          ),
          list("O que melhora esta tela?\nData: [__________]", [
            "Mostrar um calendário",
            "Tirar o nome do campo",
            "Aceitar qualquer texto",
          ]),
          cards("Erro que impede a compra. Qual é a gravidade?", [
            "Alta",
            "Baixa",
            "Nenhuma",
          ]),
          cards("Ícone 2 px fora do lugar. Qual é a gravidade?", [
            "Baixa",
            "Alta",
            "Impede o uso",
          ]),
          list("Depois de achar o problema, o que propor?", [
            "Uma correção clara",
            "A troca do usuário",
            "Outro computador",
          ]),
          list("Quem deve avaliar com heurísticas?", [
            "Mais de uma pessoa",
            "Só quem criou a tela",
            "Só o cliente",
          ]),
        ],
      },
    ],
  },
  {
    title: "Unidade 3 · Regras de ouro e critérios ergonômicos",
    description: "Aula 6",
    goal: "Conhecer as regras de Shneiderman e os critérios de Bastien e Scapin.",
    lessons: [
      {
        title: "Regras de ouro 1 a 4",
        summary: [
          "1. Consistência. 2. Uso por todo tipo de pessoa (e atalhos).",
          "3. Feedback informativo. 4. Diálogos com começo, meio e fim.",
          "São de Ben Shneiderman, pesquisador americano.",
        ],
        questions: [
          cards("De quem são as 8 regras de ouro?", [
            "Ben Shneiderman",
            "Jakob Nielsen",
            "Dominique Scapin",
          ]),
          cards("Mesma cor e mesmo lugar para o botão principal. Qual regra?", [
            "Consistência",
            "Fim do diálogo",
            "Feedback",
          ]),
          list('Tela "Pedido concluído!" no final. Qual regra?', [
            "Diálogo com fim claro",
            "Prevenção de erros",
            "Uso por todo tipo de pessoa",
          ]),
          list("Botão que muda de cor ao ser tocado. Qual regra?", [
            "Feedback informativo",
            "Prevenir erros",
            "Reduzir a memória",
          ]),
          list("Leitor de tela e atalhos atendem a qual regra?", [
            "Uso por todo tipo de pessoa",
            "Diálogo com fim claro",
            "Consistência",
          ]),
          list('"Passo 2 de 3" ajuda em quê?', [
            "Saber em que parte está",
            "Digitar mais rápido",
            "Mudar de idioma",
          ]),
          list(
            "A compra acabou e voltou para o início, sem aviso. O que falta?",
            ["Fim claro do processo", "Mais uma confirmação", "Outro atalho"],
          ),
          cards("Ação pequena e frequente pede qual retorno?", [
            "Discreto",
            "Tela inteira",
            "Nenhum",
          ]),
          cards("Ação grande e rara pede qual retorno?", [
            "Mais destacado",
            "Quase invisível",
            "Nenhum",
          ]),
          cards("Quantas são as regras de Shneiderman?", ["8", "10", "5"]),
        ],
      },
      {
        title: "Regras de ouro 5 a 8",
        summary: [
          "5. Prevenir erros. 6. Permitir desfazer.",
          "7. O usuário no controle. 8. Reduzir a memória de curto prazo.",
          "Lembre poucas coisas por vez: mostre na tela.",
        ],
        questions: [
          list("Campo de CPF que só aceita números. Qual regra?", [
            "Prevenir erros",
            "Permitir desfazer",
            "Reduzir a memória",
          ]),
          list("Ctrl + Z atende a qual regra?", [
            "Permitir desfazer",
            "Prevenir erros",
            "Consistência",
          ]),
          list("Vídeo que toca sozinho com som alto quebra qual?", [
            "Usuário no controle",
            "Permitir desfazer",
            "Consistência",
          ]),
          list("Resumo do pedido na tela de pagamento. Qual regra?", [
            "Reduzir a memória",
            "Permitir desfazer",
            "Usuário no controle",
          ]),
          list("Por que desfazer dá segurança?", [
            "A pessoa explora sem medo",
            "O sistema fica mais rápido",
            "A senha fica protegida",
          ]),
          list("O site abre 3 janelas sem pedir. O que quebra?", [
            "Usuário no controle",
            "Reduzir a memória",
            "Fim do diálogo",
          ]),
          list("O código do SMS some antes de digitar. O que quebra?", [
            "Reduzir a memória",
            "Consistência",
            "Fim do diálogo",
          ]),
          cards("Botão Excluir ao lado do Editar, iguais. Qual é o risco?", [
            "Clicar no errado",
            "Gastar memória",
            "Perder o wi-fi",
          ]),
          list("Como reduzir esse risco?", [
            "Separar e mudar o visual",
            "Usar letras menores",
            "Tirar o nome dos dois",
          ]),
          cards("Qual regra existe nos dois autores, Nielsen e Shneiderman?", [
            "Consistência",
            "Usar azul",
            "Ter 3 cliques",
          ]),
        ],
      },
      {
        title: "Critérios de Bastien e Scapin: parte 1",
        summary: [
          "Condução: guiar o usuário. Carga de trabalho: menos esforço de ler e agir.",
          "Controle explícito: o sistema só faz o que foi pedido.",
          "Adaptabilidade: servir a pessoas e contextos diferentes.",
        ],
        questions: [
          list("O que é condução?", [
            "Orientar o usuário na tela",
            "Levar o usuário à loja",
            "Mudar o sistema de lugar",
          ]),
          list("O que é carga de trabalho?", [
            "Esforço de ler e agir",
            "Peso do computador",
            "Número de funcionários",
          ]),
          list("O que é controle explícito?", [
            "O sistema faz o que foi pedido",
            "O chefe vê tudo o que é feito",
            "O sistema decide sozinho",
          ]),
          list("O que é adaptabilidade?", [
            "Servir a pessoas diferentes",
            "Funcionar sem energia",
            "Ter uma só forma de uso",
          ]),
          list('Texto cinza no campo: "ex.: ana@email.com". Qual critério?', [
            "Condução",
            "Adaptabilidade",
            "Controle explícito",
          ]),
          list("Encurtar um cadastro de 5 telas para 2. Qual critério?", [
            "Carga de trabalho",
            "Condução",
            "Adaptabilidade",
          ]),
          list("Trocar idioma e tamanho da letra. Qual critério?", [
            "Adaptabilidade",
            "Carga de trabalho",
            "Controle explícito",
          ]),
          list(
            "Ao escolher a cidade, o formulário é enviado sozinho. O que quebra?",
            ["Controle explícito", "Adaptabilidade", "Condução"],
          ),
          list("Agrupar campos de endereço em um bloco. Qual critério?", [
            "Condução",
            "Adaptabilidade",
            "Controle explícito",
          ]),
          cards("Quem são os autores?", [
            "Bastien e Scapin",
            "Nielsen e Molich",
            "Krug e Norman",
          ]),
        ],
      },
      {
        title: "Critérios de Bastien e Scapin: parte 2",
        summary: [
          "Gestão de erros: evitar, explicar e corrigir. Homogeneidade: manter o padrão.",
          "Significado dos códigos: nomes e símbolos claros. Compatibilidade: combinar com a pessoa e a tarefa.",
          "No total são 8 critérios. Alguns materiais usam 5.",
        ],
        questions: [
          list("O que é gestão de erros?", [
            "Evitar, explicar e corrigir",
            "Contar quantos ocorreram",
            "Esconder do usuário",
          ]),
          list("O que é homogeneidade?", [
            "Manter o mesmo padrão",
            "Usar uma só cor em tudo",
            "Ter uma tela só",
          ]),
          list("O que é significado dos códigos?", [
            "Nome ligado ao que ele indica",
            "Senha difícil de descobrir",
            "Programa bem comentado",
          ]),
          list('"CE" para Ceará é um código bom por quê?', [
            "Lembra o nome",
            "É secreto",
            "É curto e aleatório",
          ]),
          list("O que é compatibilidade?", [
            "Combinar com a pessoa e a tarefa",
            "Funcionar só em um aparelho",
            "Usar o mesmo carregador",
          ]),
          cards("Formulário na tela na mesma ordem do papel. Qual critério?", [
            "Compatibilidade",
            "Gestão de erros",
            "Adaptabilidade",
          ]),
          list('Lupa para "excluir" quebra qual?', [
            "Significado dos códigos",
            "Carga de trabalho",
            "Gestão de erros",
          ]),
          cards("Menu que muda de lugar a cada página quebra qual?", [
            "Homogeneidade",
            "Compatibilidade",
            "Gestão de erros",
          ]),
          cards("Quantos são os critérios principais no estudo completo?", [
            "8",
            "5",
            "10",
          ]),
          list("Nielsen, Shneiderman e Bastien. Qual lista usar?", [
            "A que ajuda na avaliação",
            "Só a mais antiga das três",
            "Só a que tem mais itens",
          ]),
        ],
      },
    ],
  },
  {
    title: "Unidade 4 · Princípios de Norman e avaliação",
    description: "Aulas 7 e 8",
    goal: "Aplicar os princípios de Norman e avaliar sistemas web e desktop.",
    lessons: [
      {
        title: "Visibilidade, feedback e restrições",
        summary: [
          "Visibilidade: o que dá para fazer está à vista. Feedback: resposta a cada ação.",
          "Restrições: limitar para evitar erros.",
          "São de Donald Norman, autor de O design do dia a dia.",
        ],
        questions: [
          cards("Quem escreveu O design do dia a dia?", [
            "Donald Norman",
            "Steve Krug",
            "Ben Shneiderman",
          ]),
          list("O que é visibilidade para Norman?", [
            "Ver o que dá para fazer",
            "Ter a tela bem clara",
            "Usar letras coloridas",
          ]),
          list("O que é feedback?", [
            "Resposta a cada ação",
            "Pergunta ao usuário",
            "Cópia da tela",
          ]),
          list("O que são restrições?", [
            "Limites que evitam erros",
            "Regras que proíbem o uso",
            "Senhas do sistema",
          ]),
          cards("Cabo USB-A que só entra de um jeito. Qual princípio?", [
            "Restrição",
            "Feedback",
            "Visibilidade",
          ]),
          cards("Clique do teclado com som. Qual princípio?", [
            "Feedback",
            "Restrição",
            "Visibilidade",
          ]),
          cards("Função importante escondida em 4 menus quebra qual?", [
            "Visibilidade",
            "Restrição",
            "Feedback",
          ]),
          cards("Botão cinza até preencher tudo. Qual princípio?", [
            "Restrição",
            "Mapeamento",
            "Affordance",
          ]),
          cards("Celular vibra ao confirmar. O que é?", [
            "Feedback",
            "Restrição",
            "Mapeamento",
          ]),
          cards("Elevador: apertou e a luz do botão não acende. O que falta?", [
            "Feedback",
            "Restrição",
            "Consistência",
          ]),
        ],
      },
      {
        title: "Mapeamento, consistência e affordance",
        summary: [
          "Mapeamento: relação natural entre o controle e o efeito.",
          "Consistência: coisas iguais funcionam igual.",
          "Affordance: a forma sugere o uso. Botão com relevo parece apertável.",
        ],
        questions: [
          list("O que é affordance?", [
            "A forma sugere como usar",
            "A cor combina com a marca",
            "O preço cabe no bolso",
          ]),
          list("O que é mapeamento?", [
            "Ligação entre controle e efeito",
            "Lista de páginas do site",
            "Desenho do bairro",
          ]),
          list("O que é consistência?", [
            "Igual funciona igual",
            "Tudo tem a mesma cor",
            "Nada muda nunca",
          ]),
          cards("Bocas do fogão e botões na mesma posição. Qual princípio?", [
            "Mapeamento",
            "Affordance",
            "Restrição",
          ]),
          cards("Maçaneta redonda sugere girar. Qual princípio?", [
            "Affordance",
            "Mapeamento",
            "Feedback",
          ]),
          cards("Volume que sobe ao arrastar para baixo quebra qual?", [
            "Mapeamento",
            "Affordance",
            "Restrição",
          ]),
          cards("Texto com cara de botão, mas sem ação. O que há?", [
            "Affordance falsa",
            "Bom mapeamento",
            "Restrição útil",
          ]),
          cards("Link azul em todas as páginas. Qual princípio?", [
            "Consistência",
            "Restrição",
            "Mapeamento",
          ]),
          list('Porta com placa "empurre" e puxador. Qual é o conflito?', [
            "A forma sugere puxar",
            "A placa é pequena",
            "A porta é pesada",
          ]),
          cards("Quantos princípios de Norman estudamos?", ["6", "10", "8"]),
        ],
      },
      {
        title: "Avaliação heurística",
        summary: [
          "Especialistas percorrem as telas e anotam o que quebra as heurísticas.",
          "Cada um avalia sozinho e depois juntam. De 3 a 5 pessoas já acham muito.",
          "Dê uma nota de gravidade: de 0 (não é problema) a 4 (urgente).",
        ],
        questions: [
          list("O que é avaliação heurística?", [
            "Especialistas checam as regras",
            "Usuários respondem por carta",
            "O sistema testa a si mesmo",
          ]),
          cards("Quantos avaliadores são indicados?", [
            "De 3 a 5",
            "Só 1",
            "Mais de 50",
          ]),
          list("Por que avaliar sozinho primeiro?", [
            "Para um não influenciar o outro",
            "Para acabar bem mais depressa",
            "Para esconder os problemas",
          ]),
          list("Na escala de gravidade, o que é 4?", [
            "Urgente, precisa corrigir",
            "Pequeno, se der tempo",
            "Não é um problema",
          ]),
          list("Na escala de gravidade, o que é 0?", [
            "Não é um problema",
            "É um desastre",
            "É bem grave",
          ]),
          list("O que anotar em cada problema?", [
            "Local, heurística e gravidade",
            "Só a cor usada na tela",
            "Só o nome do avaliador",
          ]),
          list("O que corrigir primeiro?", [
            "O mais grave",
            "O mais fácil de ver",
            "O mais recente",
          ]),
          list("Precisa de usuários reais?", [
            "Não, isso é o teste com usuário",
            "Sim, ao menos cem pessoas",
            "Sim, senão não tem valor",
          ]),
          list("Depois de todos avaliarem, o que fazer?", [
            "Juntar e tirar repetidos",
            "Votar na tela mais bonita",
            "Apagar as anotações",
          ]),
          list("A avaliação heurística substitui o teste com usuário?", [
            "Não, uma completa a outra",
            "Sim, por ser mais barata",
            "Sim, em qualquer projeto",
          ]),
        ],
      },
      {
        title: "Teste com usuários",
        summary: [
          "Dê uma tarefa real, observe e fale pouco. Não ajude nem explique.",
          "Peça para pensar em voz alta. Teste o sistema, não a pessoa.",
          "Com 5 pessoas já aparecem muitos problemas.",
        ],
        questions: [
          list("O que se testa?", [
            "O sistema",
            "A inteligência da pessoa",
            "A internet da escola",
          ]),
          list("Qual é uma boa tarefa?", [
            "Compre um caderno de até R$ 20",
            "Clique no botão verde do topo",
            "Diga se o site é bonito",
          ]),
          list("A pessoa travou. O que fazer?", [
            "Observar e anotar",
            "Mostrar o botão certo",
            "Rir e seguir",
          ]),
          list("O que é pensar em voz alta?", [
            "Falar o que pensa enquanto usa",
            "Ler o manual para o grupo",
            "Responder depois, por escrito",
          ]),
          cards("Quantas pessoas já revelam muito?", ["5", "500", "1"]),
          list("Quem convidar para testar?", [
            "Quem é parecido com o público",
            "Quem fez o projeto com você",
            "Quem já conhece a resposta",
          ]),
          list("Qual pergunta é neutra?", [
            "O que você esperava ver aqui?",
            "Ficou lindo, não ficou?",
            "Foi fácil, né?",
          ]),
          list("Vai gravar a tela e a voz. O que é preciso?", [
            "Pedir autorização antes",
            "Avisar só no final",
            "Nada, é um teste",
          ]),
          list("4 de 5 não acharam o menu. O que concluir?", [
            "O menu precisa mudar",
            "Os quatro são distraídos",
            "O teste deu errado",
          ]),
          list("O que medir?", [
            "Se conseguiu, tempo e erros",
            "Idade, peso e altura",
            "Número de cores da tela",
          ]),
        ],
      },
      {
        title: "Avaliar web e desktop",
        summary: [
          "Web: roda no navegador, em telas de vários tamanhos. Desktop: instalado, janela grande e atalhos.",
          "Na web, veja responsividade, tempo de carregar e botão voltar.",
          "No desktop, veja menus, atalhos e janelas.",
        ],
        questions: [
          list("O que é um sistema desktop?", [
            "Programa instalado no computador",
            "Página aberta no navegador",
            "Aplicativo só de celular",
          ]),
          list("O que avaliar mais na web?", [
            "Uso em telas de vários tamanhos",
            "Tamanho do instalador",
            "Ícone na área de trabalho",
          ]),
          list("O que é responsividade?", [
            "Adaptar-se ao tamanho da tela",
            "Responder e-mails depressa",
            "Ter muitos botões de ajuda",
          ]),
          list(
            "Sistema usado 8 horas por dia no escritório. O que ajuda mais?",
            [
              "Atalhos de teclado",
              "Animação em cada clique",
              "Letras decorativas",
            ],
          ),
          list("No celular, o texto do site fica minúsculo. O que falta?", [
            "Responsividade",
            "Atalho de teclado",
            "Instalador",
          ]),
          list("O botão Voltar do navegador apaga o formulário. O que é?", [
            "Problema de controle",
            "Boa prevenção de erro",
            "Consistência entre telas",
          ]),
          cards("Página que leva 12 segundos para abrir afeta o quê?", [
            "A eficiência",
            "O mapeamento",
            "A tipografia",
          ]),
          list("No celular, qual controle não existe?", [
            "Passar o mouse por cima",
            "Tocar duas vezes na foto",
            "Arrastar a lista com o dedo",
          ]),
          list("Dica que só aparece com o mouse por cima. Quem perde?", [
            "Quem usa tela de toque",
            "Quem usa notebook",
            "Quem usa mouse sem fio",
          ]),
          list("Como comparar dois sistemas?", [
            "Mesma tarefa nos dois",
            "Tarefas diferentes em cada um",
            "Pela cor de cada um",
          ]),
        ],
      },
    ],
  },
  {
    title: "Unidade 5 · Briefing e sitemap",
    description: "Aulas 9 e 10",
    goal: "Levantar o que o cliente precisa e organizar as páginas.",
    lessons: [
      {
        title: "O que é um briefing",
        summary: [
          "Briefing: documento com o que o cliente precisa, para quem, até quando e com quanto.",
          "Sem ele, cada um imagina uma coisa.",
          "Confirme por escrito antes de começar.",
        ],
        questions: [
          list("O que é um briefing?", [
            "Resumo do que o cliente precisa",
            "Desenho final de todas as telas",
            "Contrato de compra do sistema",
          ]),
          list("Quando fazer o briefing?", [
            "No começo do projeto",
            "Depois das telas prontas",
            "No dia da entrega",
          ]),
          list("O que não pode faltar?", [
            "Objetivo e público",
            "Signo do cliente",
            "Nome do programa",
          ]),
          list('"Quero um site bonito." O que falta?', [
            "Saber para que ele serve",
            "Escolher a fonte do título",
            "Começar a desenhar logo",
          ]),
          cards("Quem responde ao briefing?", [
            "O cliente",
            "O programador",
            "O concorrente",
          ]),
          list("Para que confirmar por escrito?", [
            "Evitar mal-entendido",
            "Gastar mais papel",
            "Atrasar o projeto",
          ]),
          list("O prazo é curto. O que combinar?", [
            "O que fica para depois",
            "Que a equipe vai dormir menos",
            "Nada, melhor fazer surpresa",
          ]),
          list("Referências que o cliente gosta ajudam em quê?", [
            "Entender o estilo esperado",
            "Copiar o site inteiro",
            "Escolher o preço",
          ]),
          list("O cliente mudou tudo no meio. O que usar para conversar?", [
            "O briefing aprovado",
            "A memória de cada um",
            "O e-mail do concorrente",
          ]),
          list("O que é público-alvo?", [
            "Quem vai usar ou comprar",
            "Quem paga o designer",
            "Todo mundo do planeta",
          ]),
        ],
      },
      {
        title: "Perguntas do briefing",
        summary: [
          "O quê? Para quem? Por quê? Quando? Quanto? Quem são os concorrentes?",
          'Pergunta aberta traz mais informação que "sim ou não".',
          "Pergunte pelo problema, não só pela solução.",
        ],
        questions: [
          list("Qual é uma pergunta aberta?", [
            "Como você vende hoje?",
            "Você vende on-line?",
            "Você gosta de azul?",
          ]),
          list('"Preciso de um app." Qual é a melhor pergunta?', [
            "Que problema ele vai resolver?",
            "Qual será a cor do ícone dele?",
            "Quantas telas você quer nele?",
          ]),
          list('"Meu público é todo mundo." O que fazer?', [
            "Pedir o cliente mais comum",
            'Anotar "todo mundo"',
            "Escolher por conta própria",
          ]),
          list("Qual pergunta descobre o sucesso?", [
            "O que deve mudar com o site?",
            "Qual é o seu número da sorte?",
            "O site terá rodapé?",
          ]),
          list("Qual pergunta mostra o limite?", [
            "Até quando e com quanto?",
            "Quem é seu melhor amigo?",
            "Qual filme você viu?",
          ]),
          list("Por que olhar os concorrentes?", [
            "Ver o que já existe",
            "Copiar o logotipo",
            "Falar mal deles",
          ]),
          cards(
            "A lanchonete quer receber pedidos por celular. O que é isso?",
            ["Objetivo", "Paleta", "Tipografia"],
          ),
          list("O cliente usa termo que você não conhece. O que fazer?", [
            "Perguntar o que significa",
            "Fingir que entendeu",
            "Trocar de assunto",
          ]),
          list("Fotos e textos: quem entrega? Quando perguntar?", [
            "No briefing",
            "Na apresentação final",
            "Depois de publicar",
          ]),
          list("Qual resposta é mais útil?", [
            "Mães de 25 a 40, do bairro",
            "Pessoas em geral, de todo tipo",
            "Quem quiser entrar",
          ]),
        ],
      },
      {
        title: "Público, persona e jornada",
        summary: [
          "Persona: personagem fictício que representa o público, feito com base em dados.",
          "Jornada: os passos da pessoa, do começo ao fim, com dúvidas e sentimentos.",
          "Ajuda a decidir por ela, não por você.",
        ],
        questions: [
          list("O que é uma persona?", [
            "Personagem que representa o público",
            "Foto do dono da empresa no site",
            "Cliente real, com nome e CPF",
          ]),
          list("A persona é feita com base em quê?", [
            "Pesquisa com pessoas reais",
            "Gosto de quem desenha",
            "Sorteio de nomes",
          ]),
          list("O que ela costuma ter?", [
            "Objetivos e dificuldades",
            "Senha e número de conta",
            "Só nome e altura",
          ]),
          list("O que é a jornada do usuário?", [
            "Passos da pessoa até o objetivo",
            "Horário de trabalho do designer",
            "Tempo de carregar a página",
          ]),
          list("A jornada mostra que o frete surpreende no fim. O que fazer?", [
            "Mostrar o frete antes",
            "Esconder o frete",
            "Tirar o carrinho",
          ]),
          list('"Eu gosto assim" é um bom argumento?', [
            "Não, importa quem vai usar",
            "Sim, o gosto decide",
            "Sim, se for o designer",
          ]),
          list("Persona de 65 anos, com pouca prática. O que muda?", [
            "Texto maior e passos simples",
            "Mais gestos e atalhos",
            "Letras claras e finas",
          ]),
          list("Pode usar dados reais de um aluno na persona?", [
            "Não, crie um personagem",
            "Sim, com nome e CPF",
            "Sim, sem avisar",
          ]),
          cards("Quantas personas um projeto da turma precisa?", [
            "1 a 3",
            "50",
            "Nenhuma",
          ]),
          list("Dúvida entre duas ideias. A quem a persona ajuda?", [
            "À equipe, na decisão",
            "Ao servidor, no acesso",
            "Ao cliente, no pagamento",
          ]),
        ],
      },
      {
        title: "Sitemap",
        summary: [
          "Sitemap: mapa das páginas e de como se ligam.",
          "Vai do geral ao específico: Início → Categorias → Produto.",
          "Poucos níveis e nomes claros ajudam a achar.",
        ],
        questions: [
          list("O que é um sitemap?", [
            "Mapa das páginas do site",
            "Mapa da rua da empresa",
            "Lista de cores do site",
          ]),
          list("Quando fazer o sitemap?", [
            "Antes do wireframe",
            "Depois do protótipo",
            "Na apresentação",
          ]),
          cards("Qual página fica no topo?", ["Início", "Contato", "Produto"]),
          cards(
            "Produto fica dentro de qual?\nInício\n├ Categorias\n│  └ Produto\n└ Contato",
            ["Categorias", "Contato", "Rodapé"],
          ),
          cards(
            "Quantos níveis há?\nInício\n├ Categorias\n│  └ Produto\n└ Contato",
            ["3", "2", "4"],
          ),
          list(
            "O que está estranho?\nInício\n├ Contato\n│  └ Pagamento\n└ Produtos",
            [
              "Pagamento dentro de Contato",
              "Produtos no segundo nível",
              "Início no topo",
            ],
          ),
          list("Menu com 15 itens. O que fazer?", [
            "Agrupar em categorias",
            "Diminuir a letra",
            "Pôr mais cinco",
          ]),
          cards("Qual nome de menu é mais claro?", [
            "Preços",
            "Soluções 360",
            "Universo",
          ]),
          list("Como descobrir onde a pessoa procura cada item?", [
            "Pedir que agrupe cartões",
            "Perguntar ao programador",
            "Pôr em ordem alfabética",
          ]),
          list("Para que o sitemap serve à equipe?", [
            "Saber todas as telas a fazer",
            "Escolher as fotos do banner",
            "Calcular o preço do servidor",
          ]),
        ],
      },
    ],
  },
  {
    title: "Unidade 6 · Esboço e wireframe",
    description: "Aulas 11 a 13",
    goal: "Passar as ideias para o papel e montar a estrutura das telas.",
    lessons: [
      {
        title: "Esboço e rabisco",
        summary: [
          "Esboço (rascunho): desenho rápido, à mão, para testar ideias.",
          "Quanto mais simples, mais fácil jogar fora e tentar de novo.",
          "Faça várias versões antes de escolher.",
        ],
        questions: [
          list("Para que serve o esboço?", [
            "Testar ideias rápido",
            "Mostrar as cores finais",
            "Entregar ao programador",
          ]),
          cards("O que é preciso para esboçar?", [
            "Papel e lápis",
            "Figma pago",
            "Tablet caro",
          ]),
          list("Precisa desenhar bem?", [
            "Não, caixas e linhas bastam",
            "Sim, com luz e sombra",
            "Sim, senão não vale",
          ]),
          cards("Quantas ideias fazer antes de escolher?", [
            "Várias",
            "Só uma",
            "Nenhuma",
          ]),
          list('O que é "Crazy 8s"?', [
            "8 ideias em 8 minutos",
            "8 cores na mesma tela",
            "8 usuários no teste",
          ]),
          list("Por que não usar cor no começo?", [
            "Para focar na estrutura",
            "Porque o lápis é cinza",
            "Porque cor é proibida",
          ]),
          cards("Um retângulo com X costuma indicar o quê?", [
            "Imagem",
            "Erro",
            "Botão fechar",
          ]),
          cards("Linhas onduladas ou retas costumam indicar o quê?", [
            "Texto",
            "Rio",
            "Menu",
          ]),
          list("O colega criticou seu rascunho. Isso é bom?", [
            "Sim, mudar agora é barato",
            "Não, o esboço está pronto",
            "Não, é falta de respeito",
          ]),
          list("O que fazer com os rascunhos?", [
            "Guardar, mostram o processo",
            "Jogar fora sem ver",
            "Publicar como tela final",
          ]),
        ],
      },
      {
        title: "O que é um wireframe",
        summary: [
          "Wireframe: esqueleto da tela, em cinza, sem estilo final.",
          "Mostra o que há, onde fica e o que é mais importante.",
          "Baixa fidelidade: simples. Alta: perto do real.",
        ],
        questions: [
          list("O que é um wireframe?", [
            "Esqueleto da tela",
            "Tela pronta e colorida",
            "Foto do produto",
          ]),
          list("O que ele mostra?", [
            "Conteúdo, lugar e importância",
            "Cores e fontes da marca",
            "Código HTML da página",
          ]),
          list("O que não precisa ter?", [
            "Cores e fotos finais",
            "Título e botões",
            "Lugar do menu",
          ]),
          list("Por que usar cinza?", [
            "Para discutir só a estrutura",
            "Porque imprime mais barato",
            "Porque o cliente prefere",
          ]),
          list("O que é baixa fidelidade?", [
            "Simples, longe do final",
            "Mal feita, com erros",
            "Com cores parecidas",
          ]),
          list("O que é alta fidelidade?", [
            "Bem perto do final",
            "Bem grande na tela",
            "Bem fácil de fazer",
          ]),
          cards("Qual vem primeiro?", ["Esboço", "Alta fidelidade", "Código"]),
          list("Cliente discute o tom de azul no wireframe. O que fazer?", [
            "Explicar que cor vem depois",
            "Trocar de azul na hora",
            "Apagar o wireframe",
          ]),
          list("O que o wireframe evita?", [
            "Refazer telas prontas",
            "Falar com o cliente",
            "Pensar no conteúdo",
          ]),
          list("Qual é a ordem comum?", [
            "Esboço, wireframe, protótipo",
            "Protótipo, esboço, wireframe",
            "Wireframe, protótipo, esboço",
          ]),
        ],
      },
      {
        title: "Wireframe para web",
        summary: [
          "Partes comuns: cabeçalho, menu, destaque, conteúdo e rodapé.",
          "Tela larga: dá para usar colunas.",
          "O mais importante aparece sem rolar.",
        ],
        questions: [
          list("O que fica no cabeçalho?", [
            "Logo e menu",
            "Direitos autorais",
            "Comentários",
          ]),
          list("O que costuma ficar no rodapé?", [
            "Contato e links úteis",
            "Botão principal da página",
            "Busca em destaque",
          ]),
          list('O que é o "hero"?', [
            "Área de destaque no topo",
            "Funcionário do mês",
            "Menu lateral",
          ]),
          cards("O que falta?\n[Logo]      [Menu]\n[  Imagem  ]\n[ Rodapé ]", [
            "O conteúdo",
            "O cabeçalho",
            "O logo",
          ]),
          list("Onde fica o botão principal?", [
            "À vista, sem rolar",
            "No rodapé",
            "Dentro do menu",
          ]),
          list("Cartões de produto na tela larga. Como dispor?", [
            "Em 3 ou 4 colunas",
            "Todos em uma linha só",
            "Um em cima do outro",
          ]),
          cards("Largura comum para desenhar no computador?", [
            "1440",
            "360",
            "100",
          ]),
          list("Texto que ocupa toda a largura da tela é ruim por quê?", [
            "A linha fica longa para ler",
            "O texto perde a cor original",
            "O menu some da página",
          ]),
          list("Onde costuma ficar o logo?", [
            "No canto superior esquerdo",
            "No meio do rodapé",
            "No canto inferior direito",
          ]),
          cards("O que o logo costuma fazer ao ser clicado?", [
            "Voltar ao início",
            "Abrir o carrinho",
            "Fechar o site",
          ]),
        ],
      },
      {
        title: "Wireframe para mobile",
        summary: [
          "Tela estreita: uma coluna, o essencial e botões grandes.",
          "O polegar alcança melhor a parte de baixo.",
          "Mobile first: comece pela tela pequena.",
        ],
        questions: [
          cards("Quantas colunas de conteúdo são comuns no celular?", [
            "1",
            "4",
            "6",
          ]),
          list("O que é mobile first?", [
            "Começar pela tela pequena",
            "Fazer só para celular",
            "Lançar antes do site",
          ]),
          cards("Que parte o polegar alcança melhor?", [
            "A de baixo",
            "O canto superior",
            "A de trás",
          ]),
          list("Onde pôr a navegação principal do app?", [
            "Barra na parte de baixo",
            "Letra miúda no topo",
            "Só no fim da página",
          ]),
          cards("Qual tamanho mínimo de toque a Apple recomenda?", [
            "44 x 44 pontos",
            "10 x 10 pontos",
            "100 x 100 pontos",
          ]),
          cards("Qual tamanho de toque o Material Design recomenda?", [
            "48 x 48 dp",
            "12 x 12 dp",
            "96 x 96 dp",
          ]),
          cards("Dois botões colados. Qual é o risco?", [
            "Tocar no errado",
            "Gastar bateria",
            "Travar o app",
          ]),
          list("O que é o menu hambúrguer?", [
            "Ícone de 3 linhas",
            "Lista de lanches",
            "Barra de busca",
          ]),
          list("Qual é um ponto fraco dele?", [
            "Esconde as opções",
            "Ocupa a tela toda",
            "Não funciona no toque",
          ]),
          list("O que cortar ao passar do computador ao celular?", [
            "O que não ajuda na tarefa",
            "O botão principal da tela",
            "O nome de cada campo",
          ]),
        ],
      },
    ],
  },
  {
    title: "Unidade 7 · Cores",
    description: "Aulas 14 a 16",
    goal: "Montar paletas, entender RGB, HEX e HSB e garantir contraste.",
    lessons: [
      {
        title: "Paleta de cores",
        summary: [
          "Paleta: conjunto de cores do projeto. Primária, secundária, neutras e de estado.",
          "Regra 60-30-10: 60% neutra, 30% secundária, 10% destaque.",
          "Poucas cores, com função definida.",
        ],
        questions: [
          list("O que é a paleta?", [
            "Conjunto de cores do projeto",
            "Lista de fontes usadas",
            "Tamanho das telas",
          ]),
          cards("Na regra 60-30-10, o que são os 10%?", [
            "Cor de destaque",
            "Cor de fundo",
            "Cor do texto",
          ]),
          list("Na regra 60-30-10, o que são os 60%?", [
            "Cor dominante, em geral neutra",
            "Cor do botão principal da tela",
            "Cor dos avisos de erro e sucesso",
          ]),
          cards("Qual elemento merece a cor de destaque?", [
            "Botão principal",
            "Fundo da página",
            "Texto longo",
          ]),
          list("Que cores são neutras?", [
            "Branco, cinza e preto",
            "Verde, azul e roxo",
            "Laranja, rosa e lima",
          ]),
          cards("Que cor costuma indicar erro?", [
            "Vermelho",
            "Verde",
            "Cinza",
          ]),
          cards("Que cor costuma indicar sucesso?", [
            "Verde",
            "Vermelho",
            "Preto",
          ]),
          list("Tela com 9 cores fortes. Qual é o efeito?", [
            "Nada se destaca",
            "Tudo fica claro",
            "O site carrega antes",
          ]),
          list("De onde pode vir a cor primária?", [
            "Da marca do cliente",
            "Do humor do dia",
            "Da cor do monitor",
          ]),
          list(
            "Usou a cor do botão também em títulos comuns. Qual é o problema?",
            ["Parecem clicáveis", "Ficam menores", "Perdem o acento"],
          ),
        ],
      },
      {
        title: "Roda de cores e sensações",
        summary: [
          "Complementares: opostas na roda, alto contraste. Análogas: vizinhas, harmonia.",
          "Monocromática: tons de uma só cor. Quentes: vermelho, laranja. Frias: azul, verde.",
          "A sensação muda com a cultura e o contexto.",
        ],
        questions: [
          list("O que são cores complementares?", [
            "Opostas na roda",
            "Vizinhas na roda",
            "Tons da mesma cor",
          ]),
          cards("O que são cores análogas?", [
            "Vizinhas na roda",
            "Opostas na roda",
            "Preto e branco",
          ]),
          list("O que é paleta monocromática?", [
            "Tons de uma só cor",
            "Só preto e branco",
            "Uma cor em cada tela",
          ]),
          cards("Qual é uma cor quente?", ["Laranja", "Azul", "Verde"]),
          cards("Qual é uma cor fria?", ["Azul", "Vermelho", "Amarelo"]),
          cards("Azul e azul-esverdeado formam qual combinação?", [
            "Análoga",
            "Complementar",
            "Neutra",
          ]),
          cards("Azul e laranja formam qual combinação?", [
            "Complementar",
            "Análoga",
            "Monocromática",
          ]),
          cards("Muitos bancos usam azul para passar o quê?", [
            "Confiança",
            "Fome",
            "Perigo",
          ]),
          list("A cor significa o mesmo em todo lugar?", [
            "Não, muda com a cultura",
            "Sim, é regra mundial",
            "Sim, se for forte",
          ]),
          list("Site de meditação. Qual paleta combina?", [
            "Tons suaves e frios",
            "Vermelho e amarelo fortes",
            "Neon em fundo preto",
          ]),
        ],
      },
      {
        title: "RGB",
        summary: [
          "RGB: Red, Green, Blue. Luz da tela. Cada canal vai de 0 a 255.",
          "Tudo no máximo dá branco. Tudo em zero dá preto.",
          "CMYK é para impressão.",
        ],
        questions: [
          list("O que significa RGB?", [
            "Vermelho, verde e azul",
            "Rosa, gelo e bege",
            "Régua, grade e borda",
          ]),
          cards("Cada canal vai de quanto a quanto?", [
            "0 a 255",
            "0 a 100",
            "1 a 10",
          ]),
          list("Para que serve o RGB?", [
            "Cores na tela",
            "Impressão em papel",
            "Medir fontes",
          ]),
          cards("Para impressão, qual modelo é comum?", ["CMYK", "RGB", "HSB"]),
          cards("Que cor é rgb(0, 0, 0)?", ["Preto", "Branco", "Azul"]),
          cards("Que cor é rgb(255, 255, 255)?", [
            "Branco",
            "Preto",
            "Amarelo",
          ]),
          cards("Que cor é rgb(255, 0, 0)?", ["Vermelho", "Verde", "Azul"]),
          cards("Que cor é rgb(255, 255, 0)?", ["Amarelo", "Roxo", "Laranja"]),
          cards("Que cor é rgb(128, 128, 128)?", ["Cinza", "Marrom", "Verde"]),
          cards("Quantos valores tem uma cor em RGB?", ["3", "2", "6"]),
        ],
      },
      {
        title: "HEX",
        summary: [
          "HEX: a mesma cor do RGB, escrita em base 16: #RRGGBB.",
          "00 é 0. FF é 255. 80 é 128.",
          "#333 é a forma curta de #333333.",
        ],
        questions: [
          cards("O que são os dois primeiros dígitos do HEX?", [
            "Vermelho",
            "Azul",
            "Verde",
          ]),
          cards("Quanto vale FF?", ["255", "100", "15"]),
          cards("Quanto vale 00?", ["0", "10", "255"]),
          cards("Qual é o RGB de #FF0000?", [
            "255, 0, 0",
            "0, 255, 0",
            "0, 0, 255",
          ]),
          cards("Qual é o RGB de #00FF00?", [
            "0, 255, 0",
            "255, 0, 0",
            "255, 255, 0",
          ]),
          cards("Qual é o HEX de rgb(0, 0, 255)?", [
            "#0000FF",
            "#FF0000",
            "#00FF00",
          ]),
          cards("Qual é o HEX de rgb(255, 255, 255)?", [
            "#FFFFFF",
            "#000000",
            "#F0F0F0",
          ]),
          cards("Qual é o RGB de #808080?", [
            "128, 128, 128",
            "80, 80, 80",
            "8, 0, 8",
          ]),
          cards("A cor #F00 é o mesmo que qual?", [
            "#FF0000",
            "#F00000",
            "#0F0000",
          ]),
          cards("Qual código HEX é válido?", ["#1A73E8", "#GG12H0", "#12345"]),
        ],
      },
      {
        title: "HSB",
        summary: [
          "H (matiz): 0 a 360 graus. S (saturação): 0 a 100. B (brilho): 0 a 100.",
          "0: vermelho. 120: verde. 240: azul.",
          "Bom para criar tons: mude S e B, mantenha H.",
        ],
        questions: [
          list("O que é o H?", [
            "Matiz, a cor na roda",
            "Altura da imagem",
            "Força do contraste",
          ]),
          cards("O que é o S?", ["Saturação", "Sombra", "Superfície"]),
          cards("O que é o B?", ["Brilho", "Borda", "Azul"]),
          cards("Até quanto vai o H?", ["360", "255", "100"]),
          cards("Que cor tem H igual a 120?", ["Verde", "Azul", "Vermelho"]),
          cards("Que cor tem H igual a 240?", ["Azul", "Verde", "Amarelo"]),
          list("S igual a 0 dá qual resultado?", [
            "Cinza, branco ou preto",
            "A cor mais viva possível",
            "Sempre um tom de vermelho",
          ]),
          cards("B igual a 0 dá qual cor?", ["Preto", "Branco", "Cinza claro"]),
          cards("Qual é o HEX de hsb(0, 100, 100)?", [
            "#FF0000",
            "#00FF00",
            "#0000FF",
          ]),
          cards("Como criar um tom mais escuro da mesma cor?", [
            "Diminuir o B",
            "Mudar o H",
            "Pôr S em 0",
          ]),
        ],
      },
      {
        title: "Contraste e acessibilidade",
        summary: [
          "WCAG, nível AA: texto normal precisa de 4,5:1. Texto grande, de 3:1.",
          "Texto grande: a partir de 24 px, ou 18,66 px em negrito.",
          "Não use só a cor para informar: some ícone ou texto.",
        ],
        questions: [
          cards("Qual é o contraste mínimo para texto normal?", [
            "4,5:1",
            "1:1",
            "2:1",
          ]),
          cards("Qual é o contraste mínimo para texto grande?", [
            "3:1",
            "4,5:1",
            "7:1",
          ]),
          cards("Qual é o contraste de #000000 com #FFFFFF?", [
            "21:1",
            "10:1",
            "4,5:1",
          ]),
          cards("Texto #777777 em fundo #FFFFFF passa para qual texto?", [
            "Só o grande",
            "Normal e grande",
            "Nenhum",
          ]),
          cards("Texto #CCCCCC em fundo #FFFFFF passa para qual texto?", [
            "Nenhum",
            "Só o grande",
            "Normal e grande",
          ]),
          cards("Texto #333333 em fundo #FFFFFF passa para qual texto?", [
            "Normal e grande",
            "Só o grande",
            "Nenhum",
          ]),
          list("O campo errado só fica vermelho. O que falta?", [
            "Ícone ou texto de erro",
            "Um vermelho mais forte",
            "Uma borda mais grossa",
          ]),
          list("Quem sofre com informação só por cor?", [
            "Quem é daltônico",
            "Quem usa óculos novos",
            "Quem digita rápido",
          ]),
          list("Como conferir o contraste?", [
            "Com um verificador",
            "Apertando os olhos",
            "Imprimindo a tela",
          ]),
          list("Texto branco sobre foto clara. O que ajuda?", [
            "Uma camada escura na foto",
            "Uma letra mais fina",
            "Uma foto mais clara",
          ]),
        ],
      },
    ],
  },
  {
    title: "Unidade 8 · Hierarquia visual e tipografia",
    description: "Aulas 16 e 17",
    goal: "Guiar o olhar e escolher fontes que se leem bem.",
    lessons: [
      {
        title: "Hierarquia visual",
        summary: [
          "Hierarquia mostra o que ver primeiro: tamanho, peso, cor, posição e espaço.",
          "Um só destaque principal por tela.",
          "Se tudo grita, nada é ouvido.",
        ],
        questions: [
          list("Para que serve a hierarquia visual?", [
            "Mostrar o que é mais importante",
            "Deixar tudo do mesmo tamanho",
            "Esconder o menos bonito",
          ]),
          list("O que chama mais atenção?", [
            "Texto grande e em negrito",
            "Texto pequeno e cinza",
            "Texto fino no rodapé",
          ]),
          cards("Quantos botões principais por tela?", ["1", "5", "8"]),
          list("Três botões iguais: Comprar, Voltar e Ajuda. O que fazer?", [
            "Destacar o Comprar",
            "Pintar todos de verde",
            "Aumentar os três",
          ]),
          list("Como dar menos peso ao botão Cancelar?", [
            "Só contorno ou texto",
            "Cor cheia e forte",
            "Tamanho dobrado",
          ]),
          list("Qual deve ser o mais visível em um produto à venda?", [
            "Nome, preço e comprar",
            "Código interno e data",
            "Política de troca",
          ]),
          list("Teste do borrão: olhar a tela desfocada mostra o quê?", [
            "O que se destaca",
            "Os erros de português",
            "A velocidade",
          ]),
          list("Ler em F quer dizer o quê?", [
            "Olhar mais o topo e a esquerda",
            "Ler só palavras com a letra F",
            "Olhar do rodapé para o topo",
          ]),
          list("Além do tamanho, o que dá destaque?", [
            "Espaço em volta",
            "Mais bordas em tudo",
            "Texto mais longo",
          ]),
          cards("Título e texto do mesmo tamanho e peso. O que falta?", [
            "Hierarquia",
            "Imagem",
            "Rodapé",
          ]),
        ],
      },
      {
        title: "Princípios de Gestalt",
        summary: [
          "Proximidade: perto parece grupo. Semelhança: igual parece do mesmo tipo.",
          "Fechamento: completamos a forma. Continuidade: seguimos a linha.",
          "Figura e fundo: separamos o objeto do que está atrás.",
        ],
        questions: [
          list("O que diz a proximidade?", [
            "O que está perto parece grupo",
            "O que é grande vem antes",
            "O que é azul é link",
          ]),
          list("O que diz a semelhança?", [
            "Iguais parecem do mesmo tipo",
            "Diferentes combinam mais",
            "Perto parece longe",
          ]),
          cards(
            "O nome do campo está mais perto do campo errado. O que quebra?",
            ["Proximidade", "Fechamento", "Continuidade"],
          ),
          cards("Todos os links azuis usam qual princípio?", [
            "Semelhança",
            "Fechamento",
            "Figura e fundo",
          ]),
          cards("Vemos um círculo mesmo com partes faltando. Qual é?", [
            "Fechamento",
            "Semelhança",
            "Proximidade",
          ]),
          list(
            "Carrossel com o último cartão cortado na borda. O que sugere?",
            [
              "Que há mais ao lado",
              "Que a imagem deu erro",
              "Que a lista acabou",
            ],
          ),
          cards("Janela com fundo escurecido atrás. Qual princípio?", [
            "Figura e fundo",
            "Semelhança",
            "Continuidade",
          ]),
          cards("Foto e nome do produto no mesmo cartão. Qual?", [
            "Proximidade",
            "Fechamento",
            "Figura e fundo",
          ]),
          list("Como separar dois grupos sem linha?", [
            "Com mais espaço entre eles",
            "Com a mesma cor nos dois",
            "Com letra menor",
          ]),
          list("Gestalt estuda o quê?", [
            "Como percebemos as formas",
            "Como imprimir cores",
            "Como vender produtos",
          ]),
        ],
      },
      {
        title: "Tipografia: famílias e pesos",
        summary: [
          "Serifa: com pontinhas, como Times. Sem serifa: lisa, como Arial e Inter.",
          "Peso: fino, regular, médio, negrito. De 100 a 900.",
          "Use até 2 famílias por projeto.",
        ],
        questions: [
          list("O que é serifa?", [
            "Pontinhas no fim das letras",
            "Espaço entre as linhas",
            "Letra inclinada",
          ]),
          cards("Qual fonte tem serifa?", [
            "Times New Roman",
            "Arial",
            "Inter",
          ]),
          cards("Qual fonte é sem serifa?", [
            "Roboto",
            "Georgia",
            "Times New Roman",
          ]),
          list("O que é peso da fonte?", [
            "Grossura do traço",
            "Tamanho do arquivo",
            "Altura da linha",
          ]),
          cards("Qual número costuma ser o negrito?", ["700", "400", "100"]),
          cards("Qual número costuma ser o regular?", ["400", "700", "900"]),
          cards("Quantas famílias usar em um projeto?", [
            "Até 2",
            "De 5 a 7",
            "Uma por tela",
          ]),
          list("Fonte manuscrita em texto longo. Qual é o problema?", [
            "Cansa para ler",
            "É pesada para baixar",
            "Não tem números",
          ]),
          list("Onde uma fonte decorativa pode funcionar?", [
            "Em um título curto",
            "Em um contrato",
            "Em um formulário",
          ]),
          cards("Onde achar fontes livres?", [
            "Google Fonts",
            "Na lixeira",
            "No BIOS",
          ]),
        ],
      },
      {
        title: "Tamanho, linha e leitura",
        summary: [
          "Texto de corpo: 16 px é um bom começo. Entrelinha: cerca de 1,5 vez a letra.",
          "Linha confortável: de 45 a 75 letras.",
          "Escala: tamanhos com relação entre si, como 16, 20, 24, 32.",
        ],
        questions: [
          cards("Qual é um bom tamanho para o texto do corpo?", [
            "16 px",
            "8 px",
            "40 px",
          ]),
          list("O que é entrelinha (line height)?", [
            "Altura de cada linha",
            "Espaço entre letras",
            "Largura da coluna",
          ]),
          cards("Texto de 16 px com entrelinha 1,5. Quanto dá a linha?", [
            "24 px",
            "17,5 px",
            "32 px",
          ]),
          cards("Texto de 20 px com entrelinha 1,2. Quanto dá a linha?", [
            "24 px",
            "21,2 px",
            "40 px",
          ]),
          cards("Quantas letras por linha são confortáveis?", [
            "45 a 75",
            "10 a 20",
            "150 a 200",
          ]),
          list("O que é uma escala tipográfica?", [
            "Tamanhos com relação entre si",
            "Régua para medir a tela",
            "Lista de fontes pagas",
          ]),
          cards("Escala com razão 1,25: 16, 20, ... Qual é o próximo?", [
            "25",
            "24",
            "32",
          ]),
          list("Texto justificado na tela estreita causa o quê?", [
            "Buracos entre as palavras",
            "Letras maiores no fim da linha",
            "Menos linhas no parágrafo",
          ]),
          list("TEXTO LONGO TODO EM MAIÚSCULAS É RUIM POR QUÊ?", [
            "É mais lento de ler",
            "Gasta mais bateria",
            "Não aceita acento",
          ]),
          cards("Para texto longo, qual alinhamento é melhor?", [
            "À esquerda",
            "Centralizado",
            "À direita",
          ]),
        ],
      },
    ],
  },
  {
    title: "Unidade 9 · Espaço, mensagens e guia de estilo",
    description: "Aulas 18 a 20",
    goal: "Dar respiro à tela, escrever boas mensagens e documentar o visual.",
    lessons: [
      {
        title: "Margem, espaçamento e área em branco",
        summary: [
          "Margin: espaço por fora. Padding: espaço por dentro.",
          "Área em branco é o espaço vazio que dá respiro. Pode ter qualquer cor.",
          "Espaço não é desperdício: organiza.",
        ],
        questions: [
          list("O que é padding?", [
            "Espaço por dentro",
            "Espaço por fora",
            "Sombra da caixa",
          ]),
          list("O que é margin?", [
            "Espaço por fora",
            "Espaço por dentro",
            "Cor da borda",
          ]),
          list("O que é área em branco?", [
            "Espaço vazio que dá respiro",
            "Parte que faltou desenhar",
            "Fundo sempre branco",
          ]),
          cards("Texto encostado na borda do botão. O que aumentar?", [
            "O padding",
            "A margin",
            "A sombra",
          ]),
          list("Dois cartões colados. O que aumentar?", [
            "O espaço entre eles",
            "O texto de dentro",
            "A borda de cada um",
          ]),
          list('"Tem espaço sobrando, põe mais um banner." O que responder?', [
            "O espaço ajuda a ler",
            "Cabem mais dois",
            "O branco é defeito",
          ]),
          cards("Muito espaço em volta de um item passa o quê?", [
            "Importância",
            "Erro",
            "Pressa",
          ]),
          list("A área em branco precisa ser branca?", [
            "Não, é só espaço vazio",
            "Sim, o nome já diz isso",
            "Sim, mas só no celular",
          ]),
          cards(
            "Botão com texto de 20 de altura e padding de 12 em cima e embaixo. Altura?",
            ["44", "32", "24"],
          ),
          cards(
            "Caixa de 200 de largura com padding de 16 dos lados. Sobra quanto?",
            ["168", "184", "232"],
          ),
        ],
      },
      {
        title: "Sistema de 8 pontos",
        summary: [
          "Use múltiplos de 8: 8, 16, 24, 32, 40, 48. O 4 serve para ajustes finos.",
          "Perto: menos espaço. Longe: mais espaço.",
          "Assim todos da equipe usam as mesmas medidas.",
        ],
        questions: [
          list("O que é o sistema de 8 pontos?", [
            "Espaços em múltiplos de 8",
            "Telas com 8 botões",
            "Fonte sempre em 8 px",
          ]),
          cards("Qual medida segue o sistema de 8?", ["24", "22", "15"]),
          cards("Qual medida não segue o sistema de 8?", ["30", "32", "40"]),
          cards("Para ajustes finos, qual valor é aceito?", ["4", "3", "5"]),
          cards("Entre ícone e texto do mesmo botão, qual espaço?", [
            "8",
            "48",
            "64",
          ]),
          cards("Entre duas seções da página, qual espaço?", ["64", "4", "8"]),
          list("Qual é a vantagem para a equipe?", [
            "Todos usam as mesmas medidas",
            "Ninguém precisa desenhar",
            "As telas ficam menores",
          ]),
          list("Você achou 13, 17 e 21 no projeto. O que fazer?", [
            "Ajustar para a escala",
            "Somar os três",
            "Deixar como está",
          ]),
          cards("Qual sequência segue o sistema de 8?", [
            "8, 16, 24, 32",
            "8, 15, 22, 29",
            "8, 12, 20, 28",
          ]),
          list(
            "Título, texto e botão. O espaço entre título e texto deve ser como?",
            [
              "Menor que o da próxima seção",
              "Maior que o da próxima seção",
              "Igual à altura da tela",
            ],
          ),
        ],
      },
      {
        title: "Mensagens e notificações",
        summary: [
          "Tipos: sucesso, erro, aviso e informação.",
          "Boa mensagem: o que houve, por que e o que fazer. Sem culpar.",
          "Toast some sozinho. Modal bloqueia até responder.",
        ],
        questions: [
          list("O que uma boa mensagem de erro diz?", [
            "O que houve e o que fazer",
            "O código interno do erro",
            "Que a culpa é do usuário",
          ]),
          list("Qual mensagem é melhor?", [
            "Sem internet. Tente de novo.",
            "Falha crítica de socket.",
            "Você fez algo errado!",
          ]),
          list("O que é um toast?", [
            "Aviso breve que some sozinho",
            "Tela que bloqueia tudo",
            "Menu lateral",
          ]),
          list("O que é um modal?", [
            "Janela que pede uma resposta",
            "Aviso que some em 3 segundos",
            "Página de ajuda",
          ]),
          cards('"Item salvo". Qual formato usar?', [
            "Toast",
            "Modal",
            "Tela cheia",
          ]),
          cards('"Excluir sua conta para sempre?" Qual formato usar?', [
            "Modal",
            "Toast",
            "Selo no ícone",
          ]),
          cards("Qual texto de botão é melhor nesse caso?", [
            "Excluir conta",
            "Sim",
            "OK",
          ]),
          cards("Onde mostrar o erro de um campo?", [
            "Perto do campo",
            "No rodapé",
            "Em outra página",
          ]),
          list("App que notifica 20 vezes por dia causa o quê?", [
            "A pessoa desliga os avisos",
            "A pessoa usa cada vez mais",
            "O aplicativo fica mais leve",
          ]),
          list("Erro grave em um toast de 2 segundos. Qual é o problema?", [
            "Some antes de ser lido",
            "Ocupa a tela toda",
            "Fica vermelho",
          ]),
        ],
      },
      {
        title: "Estados da interface",
        summary: [
          "Todo elemento tem estados: normal, passar o mouse, foco, pressionado, desativado, carregando.",
          "Toda tela também: vazia, carregando, com erro e com dados.",
          "Desenhe todos, não só o perfeito.",
        ],
        questions: [
          list("O que é o estado desativado?", [
            "Não pode ser usado agora",
            "Foi apagado do sistema",
            "Está sendo carregado",
          ]),
          list("O que é o estado de foco?", [
            "Está selecionado pelo teclado",
            "Está fora da área visível",
            "Está com erro no valor",
          ]),
          list("O que é o estado hover?", [
            "O mouse está por cima",
            "O dedo saiu da tela",
            "O botão foi apagado",
          ]),
          list("O que mostrar em uma lista vazia?", [
            "Um texto e o próximo passo",
            "Nada, só a tela em branco",
            "Um erro grande em vermelho",
          ]),
          list("Qual texto é bom para o carrinho vazio?", [
            "Seu carrinho está vazio. Ver produtos",
            "Nenhum registro encontrado (código 0)",
            "Erro: lista de itens retornou null",
          ]),
          list("O que é um skeleton?", [
            "Formas cinzas enquanto carrega",
            "Ícone de caveira no erro",
            "Lista de telas do site",
          ]),
          list("Por que não tirar a borda de foco?", [
            "Quem usa teclado se perde",
            "O botão fica bem menor",
            "A cor primária muda",
          ]),
          list("No envio, por que desativar o botão?", [
            "Evitar envio repetido",
            "Economizar tinta",
            "Esconder o preço",
          ]),
          list("Só desenhou a tela com dados perfeitos. O que falta?", [
            "Vazio, erro e carregando",
            "Mais fotos bonitas",
            "Um segundo logotipo",
          ]),
          list("Nome com 60 letras quebrou o cartão. O que faltou?", [
            "Testar com texto longo",
            "Trocar a cor",
            "Proibir nomes longos",
          ]),
        ],
      },
      {
        title: "Guia de estilo",
        summary: [
          "Guia de estilo: cores, fontes, espaços, ícones, botões e como usar.",
          "Design system: guia, componentes e regras, mantidos ao longo do tempo.",
          "Evita que cada tela tenha um botão diferente.",
        ],
        questions: [
          list("O que é um guia de estilo?", [
            "Documento com o padrão visual",
            "Manual de instalação do site",
            "Lista de clientes",
          ]),
          list("O que ele traz?", [
            "Cores, fontes e componentes",
            "Senhas e nomes de usuários",
            "Preços e prazos do projeto",
          ]),
          list("Para que serve?", [
            "Manter tudo consistente",
            "Deixar o site mais lento",
            "Substituir o briefing",
          ]),
          list("O que é um design system?", [
            "Guia, componentes e regras",
            "Computador para desenho",
            "Curso de design",
          ]),
          cards("Qual é um exemplo de design system?", [
            "Material Design",
            "Google Maps",
            "Windows Update",
          ]),
          list("Como descrever a cor do botão no guia?", [
            "Primária, #1A73E8",
            "Azulzinho, tipo céu",
            "Azul bonito e forte",
          ]),
          list("Por que mostrar o uso errado também?", [
            "Para evitar o erro",
            "Para encher páginas",
            "Para fazer graça",
          ]),
          list("Entrou um designer novo na equipe. O que ajuda?", [
            "O guia de estilo",
            "Adivinhar as cores",
            "Copiar de outro site",
          ]),
          list("A cor primária mudou. O que fazer?", [
            "Atualizar o guia e as telas",
            "Mudar só a tela inicial",
            "Mudar só o guia",
          ]),
          list("O que incluir sobre botões?", [
            "Tamanhos, cores e estados",
            "Só uma foto do botão",
            "O nome de quem fez",
          ]),
        ],
      },
    ],
  },
  {
    title: "Unidade 10 · Grids",
    description: "Aulas 21 e 22",
    goal: "Organizar a tela com colunas, margens e espaços.",
    lessons: [
      {
        title: "O que é um grid",
        summary: [
          "Grid: linhas invisíveis que alinham os elementos.",
          "Colunas: onde fica o conteúdo. Gutter: espaço entre colunas. Margem: espaço nas bordas.",
          "Dá ordem e facilita adaptar a outras telas.",
        ],
        questions: [
          list("Para que serve o grid?", [
            "Alinhar e organizar a tela",
            "Desenhar os ícones do menu",
            "Guardar as imagens do site",
          ]),
          list("O que é gutter?", [
            "Espaço entre colunas",
            "Espaço na borda da tela",
            "Linha do rodapé",
          ]),
          list("O que é a margem do grid?", [
            "Espaço nas bordas da tela",
            "Espaço entre colunas",
            "Largura do cartão",
          ]),
          list("O grid aparece para o usuário?", [
            "Não, é um guia para quem cria",
            "Sim, em linhas vermelhas",
            "Sim, só no celular",
          ]),
          cards("Grid mais comum no computador?", [
            "12 colunas",
            "5 colunas",
            "7 colunas",
          ]),
          cards("Grid comum no celular?", [
            "4 colunas",
            "12 colunas",
            "16 colunas",
          ]),
          list("Por que 12 é prático?", [
            "Divide por 2, 3, 4 e 6",
            "É o maior possível",
            "É o mês do Natal",
          ]),
          list("Onde o conteúdo deve começar?", [
            "No início de uma coluna",
            "No meio do espaço (gutter)",
            "Fora da margem da tela",
          ]),
          list("Pode quebrar o grid?", [
            "Sim, com intenção",
            "Nunca, dá erro",
            "Sempre, sem motivo",
          ]),
          cards("Elementos fora de alinhamento passam o quê?", [
            "Descuido",
            "Confiança",
            "Rapidez",
          ]),
        ],
      },
      {
        title: "Contas do grid",
        summary: [
          "Largura da coluna = (tela - margens - gutters) ÷ número de colunas.",
          "O número de gutters é o de colunas menos 1.",
          "Em 12 colunas, 3 cartões iguais ocupam 4 colunas cada.",
        ],
        questions: [
          cards(
            "Em um grid de 12, 3 cartões iguais ocupam quantas colunas cada?",
            ["4", "3", "6"],
          ),
          cards(
            "Em um grid de 12, 4 cartões iguais ocupam quantas colunas cada?",
            ["3", "4", "2"],
          ),
          cards(
            "Em um grid de 12, 2 cartões iguais ocupam quantas colunas cada?",
            ["6", "2", "4"],
          ),
          cards("Um grid de 4 colunas tem quantos gutters?", ["3", "4", "5"]),
          cards("Um grid de 12 colunas tem quantos gutters?", [
            "11",
            "12",
            "13",
          ]),
          cards(
            "Qual é a largura de cada coluna?\nTela: 360\nMargens: 16 de cada lado\nColunas: 4\nGutter: 8",
            ["76", "82", "90"],
          ),
          cards(
            "Qual é a largura de cada coluna?\nTela: 400\nMargens: 20 de cada lado\nColunas: 2\nGutter: 20",
            ["170", "180", "200"],
          ),
          cards(
            "Qual é a largura de cada coluna?\nTela: 1440\nMargens: 120 de cada lado\nColunas: 12\nGutter: 24",
            ["78", "100", "120"],
          ),
          cards(
            "Barra lateral de 3 colunas em um grid de 12. Quantas sobram?",
            ["9", "4", "12"],
          ),
          cards("A conta deu coluna de 77,3. O que ajustar?", [
            "Margem ou gutter",
            "O nome do grid",
            "A cor da coluna",
          ]),
        ],
      },
      {
        title: "Grid responsivo",
        summary: [
          "Breakpoint: largura em que o desenho muda.",
          "Exemplo: 4 colunas no celular, 8 no tablet, 12 no computador.",
          "O mesmo cartão ocupa mais ou menos colunas em cada tela.",
        ],
        questions: [
          list("O que é um breakpoint?", [
            "Largura em que o desenho muda",
            "Erro que trava a página",
            "Fim da página",
          ]),
          cards("No tablet, quantas colunas são comuns?", ["8", "2", "24"]),
          cards("4 cartões por linha no computador viram o quê no celular?", [
            "1 ou 2 por linha",
            "4 bem pequenos",
            "Nenhum",
          ]),
          list("O menu do topo não cabe no celular. O que é comum?", [
            "Virar um menu recolhido",
            "Diminuir a letra para 6",
            "Cortar metade",
          ]),
          list("Cartão ocupa 4 de 4 colunas no celular. Qual é a largura?", [
            "A tela toda, menos as margens",
            "Um quarto da tela, com as margens",
            "Metade da tela, sem as margens",
          ]),
          list("Imagem fixa de 800 no celular de 360 causa o quê?", [
            "Rolagem para o lado",
            "Texto maior que o normal",
            "Cores trocadas",
          ]),
          list("Desenhar uma versão para cada celular existente é viável?", [
            "Não, use faixas de largura",
            "Sim, são poucos modelos",
            "Sim, é obrigatório",
          ]),
          list("O que testar além do celular em pé?", [
            "O celular deitado",
            "O celular desligado",
            "O celular sem capa",
          ]),
          list("Tabela larga no celular. O que ajuda?", [
            "Virar cartões",
            "Diminuir a letra para 7",
            "Tirar os títulos",
          ]),
          list("Qual ordem mostrar no celular?", [
            "A mais importante primeiro",
            "A mais bonita primeiro",
            "A mais longa primeiro",
          ]),
        ],
      },
    ],
  },
  {
    title: "Unidade 11 · Protótipo e ferramentas",
    description: "Aulas 23 e 24",
    goal: "Entender o que é um protótipo e escolher a ferramenta.",
    lessons: [
      {
        title: "O que é um protótipo",
        summary: [
          "Protótipo: versão de teste que simula o uso, antes de programar.",
          "Pode ser de papel, de baixa ou de alta fidelidade.",
          "Errar no protótipo custa pouco.",
        ],
        questions: [
          list("O que é um protótipo?", [
            "Versão de teste que simula o uso",
            "Sistema pronto para vender",
            "Documento com os requisitos",
          ]),
          list("Qual é a diferença para o wireframe?", [
            "O protótipo tem interação",
            "O protótipo é só em cinza",
            "O wireframe é programado",
          ]),
          list("Dá para prototipar em papel?", [
            "Sim, trocando as folhas",
            "Não, só no computador",
            "Não, papel não clica",
          ]),
          list("Por que prototipar antes de programar?", [
            "Mudar é mais barato",
            "O código fica secreto",
            "O cliente não precisa ver",
          ]),
          list("O protótipo guarda dados de verdade?", [
            "Não, ele só simula",
            "Sim, no banco de dados",
            "Sim, se for bonito",
          ]),
          cards("Para testar um fluxo novo e rápido, qual fidelidade?", [
            "Baixa",
            "Alta",
            "Nenhuma",
          ]),
          cards("Para apresentar ao cliente perto do fim, qual fidelidade?", [
            "Alta",
            "Baixa",
            "De papel",
          ]),
          list(
            "O cliente achou que o sistema já estava pronto. O que faltou?",
            [
              "Avisar que é um protótipo",
              "Pôr mais telas no fluxo",
              "Usar menos cor nas telas",
            ],
          ),
          list("O que é um fluxo?", [
            "Caminho de telas até o objetivo",
            "Velocidade com que a tela abre",
            "Lista de cores do projeto",
          ]),
          list("Qual parte prototipar primeiro?", [
            "O fluxo principal",
            "A tela de termos",
            "O rodapé",
          ]),
        ],
      },
      {
        title: "Ferramentas de prototipagem",
        summary: [
          "Figma, Penpot, Sketch, Framer, Canva e Marvel são exemplos.",
          "Compare: preço, sistema, trabalho em equipe e recursos.",
          "A ferramenta não substitui o processo.",
        ],
        questions: [
          cards("Qual destas é ferramenta de prototipagem?", [
            "Figma",
            "MariaDB",
            "Excel",
          ]),
          cards("Qual destas é livre, de código aberto?", [
            "Penpot",
            "Figma",
            "Sketch",
          ]),
          cards("Qual destas funciona só no Mac para editar?", [
            "Sketch",
            "Figma",
            "Penpot",
          ]),
          cards("Qual roda direto no navegador?", ["Figma", "Sketch", "Paint"]),
          list("O que comparar ao escolher?", [
            "Preço, equipe e recursos",
            "Cor do logotipo",
            "Número de letras no nome",
          ]),
          list("A equipe trabalha em casas diferentes. O que pesa?", [
            "Edição ao mesmo tempo",
            "Uso sem internet",
            "Tamanho do ícone",
          ]),
          list("Computador simples, sem instalar nada. O que escolher?", [
            "Ferramenta no navegador",
            "Programa pesado",
            "Placa de vídeo nova",
          ]),
          list("Dominar a ferramenta basta para ser designer?", [
            "Não, falta entender o problema",
            "Sim, o resto é só detalhe técnico",
            "Sim, basta decorar os atalhos",
          ]),
          list("Quem aprende uma ferramenta se adapta a outra?", [
            "Sim, as ideias são parecidas",
            "Não, nada se aproveita",
            "Só com novo diploma",
          ]),
          list("Papel e caneta ainda servem?", [
            "Sim, para as primeiras ideias",
            "Não, o cliente não aceita papel",
            "Só para assinar o contrato",
          ]),
        ],
      },
      {
        title: "Testar o protótipo",
        summary: [
          "Dê uma tarefa e observe, como no teste com usuários.",
          "Prepare o caminho certo e alguns caminhos errados.",
          "Anote, corrija e teste outra vez.",
        ],
        questions: [
          list("O que preparar antes do teste?", [
            "Tarefa e telas ligadas",
            "Código pronto",
            "Banco de dados cheio",
          ]),
          list("O usuário tocou em algo que não funciona. O que anotar?", [
            "Onde ele esperava ação",
            "Que ele não presta atenção",
            "Nada, isso não importa",
          ]),
          list("Qual tarefa é boa para um app de delivery?", [
            "Peça uma pizza para hoje",
            "Toque no segundo ícone",
            "Diga o que achou da cor",
          ]),
          list("O que fazer entre um teste e outro?", [
            "Corrigir os problemas graves",
            "Trocar todas as cores",
            "Esconder os erros",
          ]),
          list("Todos perguntam o que é um ícone. O que fazer?", [
            "Pôr um nome nele",
            "Aumentar o preço",
            "Explicar no teste",
          ]),
          list("O protótipo só tem o caminho certo. Qual é o limite?", [
            "Não mostra o que ocorre no erro",
            "Não abre em outro computador",
            "Não pode ser apresentado",
          ]),
          cards("Onde testar um app de celular?", [
            "No celular",
            "Só no projetor",
            "Só no papel",
          ]),
          list("O que dizer no começo?", [
            "Não há certo ou errado",
            "Você tem um minuto",
            "Não pode errar",
          ]),
          list("Qual é o ciclo?", [
            "Criar, testar, melhorar",
            "Criar, vender, esquecer",
            "Testar, apagar, parar",
          ]),
          list("Quando parar de testar?", [
            "Quando a tarefa flui bem",
            "Depois do primeiro teste",
            "Quando a tela é bonita",
          ]),
        ],
      },
    ],
  },
  {
    title: "Unidade 12 · Começar no Figma",
    description: "Aulas 25 a 27",
    goal: "Criar a conta, conhecer a tela e usar frames, formas e texto.",
    lessons: [
      {
        title: "O que é o Figma",
        summary: [
          "Figma: ferramenta de design de interfaces, no navegador ou instalada.",
          "Salva sozinho, na nuvem. Várias pessoas editam juntas.",
          "O plano gratuito serve para estudar.",
        ],
        questions: [
          list("O que é o Figma?", [
            "Ferramenta de design de interfaces",
            "Editor de vídeos e de músicas",
            "Sistema de banco de dados",
          ]),
          list("Onde ele funciona?", [
            "No navegador ou instalado",
            "Só em celular Android",
            "Só no Windows 11",
          ]),
          cards("Onde ficam os arquivos?", [
            "Na nuvem",
            "No pendrive",
            "Na memória RAM",
          ]),
          list("Precisa salvar toda hora?", [
            "Não, ele salva sozinho",
            "Sim, a cada minuto",
            "Sim, senão perde tudo",
          ]),
          list("O que é preciso para começar?", [
            "Criar uma conta",
            "Comprar uma licença",
            "Saber programar",
          ]),
          list("Dois alunos podem editar juntos?", [
            "Sim, ao mesmo tempo",
            "Não, um por vez",
            "Só no mesmo computador",
          ]),
          list("Arquivos em Rascunhos (Drafts) no plano gratuito têm limite?", [
            "Não, são ilimitados",
            "Sim, só 1 arquivo",
            "Sim, no máximo 3",
          ]),
          list("O que é a Comunidade (Community)?", [
            "Arquivos e plugins de outros",
            "Grupo de suporte por telefone",
            "Lista de colegas da turma",
          ]),
          list("Para que serve o FigJam?", [
            "Quadro branco para ideias",
            "Tocar música na equipe",
            "Programar o site pronto",
          ]),
          cards("A conta é da escola. O que fazer ao sair do laboratório?", [
            "Sair da conta",
            "Deixar aberta",
            "Apagar o Figma",
          ]),
        ],
      },
      {
        title: "Instalar e entrar",
        summary: [
          "Baixe só do site oficial: figma.com.",
          "O app instalado precisa de internet para quase tudo. Fontes do computador: pelo app ou por um instalador próprio.",
          "Há app de celular para ver o protótipo.",
        ],
        questions: [
          list("De onde baixar o Figma?", [
            "figma.com",
            "Um link no comentário",
            "Um pendrive achado",
          ]),
          list("A versão do navegador faz o quê, em relação à instalada?", [
            "Quase tudo igual",
            "Só mostra imagens",
            "Só imprime",
          ]),
          list("Para que serve o app no celular?", [
            "Ver o protótipo no aparelho",
            "Editar arquivos do Windows",
            "Trocar as fontes do sistema",
          ]),
          list("Internet caiu e o arquivo está aberto. O que fazer?", [
            "Não fechar até ela voltar",
            "Formatar o computador",
            "Criar outra conta",
          ]),
          list("O laboratório não deixa instalar. O que usar?", [
            "A versão do navegador",
            "Um instalador pirata",
            "Outro sistema",
          ]),
          list("A fonte do projeto não aparece. O que pode ser?", [
            "Não está instalada aí",
            "O mouse está ruim",
            "O arquivo é antigo",
          ]),
          list("Qual senha é melhor para a conta?", [
            "Longa e só dessa conta",
            "A mesma do e-mail e do banco",
            "Seu nome e 123456",
          ]),
          list('Site pede "Figma Pro grátis, digite sua senha". O que é?', [
            "Golpe provável",
            "Promoção segura",
            "Atualização normal",
          ]),
          cards("Qual é o plano para estudar sem pagar?", [
            "Starter",
            "Enterprise",
            "Gold",
          ]),
          list("O plano educacional pede o quê ao ensino médio?", [
            "E-mail da escola",
            "Cartão de crédito",
            "Diploma da faculdade",
          ]),
        ],
      },
      {
        title: "Conhecer a interface",
        summary: [
          "Canvas: área infinita no centro. Esquerda: páginas e camadas. Direita: propriedades.",
          "Barra de ferramentas: embaixo, no centro.",
          "A tela pode mudar com as atualizações.",
        ],
        questions: [
          list("O que é o canvas?", [
            "Área de trabalho infinita",
            "Lista de todas as camadas",
            "Menu com as fontes",
          ]),
          list("O que fica à esquerda?", [
            "Páginas e camadas",
            "Cores e efeitos",
            "Botão de imprimir",
          ]),
          list("O que fica à direita?", [
            "Propriedades do que foi selecionado",
            "Lista de todos os arquivos",
            "Conversa com a equipe",
          ]),
          list("Onde fica a barra de ferramentas?", [
            "Embaixo, no centro",
            "Em outra janela",
            "Dentro do frame",
          ]),
          list("Onde mudar a cor de um botão?", [
            "No painel da direita",
            "No painel da esquerda",
            "No nome do arquivo",
          ]),
          list("Onde achar uma camada perdida?", [
            "No painel da esquerda",
            "No painel da direita",
            "Na barra de baixo",
          ]),
          list("Para que servem as páginas do arquivo?", [
            "Separar wireframe, telas e guia",
            "Publicar o site na internet",
            "Mudar o idioma",
          ]),
          list("Como mover a visão pelo canvas?", [
            "Espaço + arrastar",
            "Enter + clicar",
            "Delete + arrastar",
          ]),
          cards("Como aproximar com o teclado e o mouse?", [
            "Ctrl + rolar",
            "Alt + F4",
            "Tab + clicar",
          ]),
          cards("Atalho que mostra todos os atalhos?", [
            "Ctrl + Shift + ?",
            "Ctrl + P",
            "Alt + Tab",
          ]),
        ],
      },
      {
        title: "Frames e dispositivos",
        summary: [
          "Frame é a moldura da tela: F ou A. À direita, há tamanhos prontos de celular, tablet e computador.",
          "Frame pode conter outros frames.",
          "Dê nome a cada um: 01-Login, 02-Início.",
        ],
        questions: [
          list("O que é um frame?", [
            "Moldura que contém a tela",
            "Foto do celular aberto",
            "Tipo de letra do Figma",
          ]),
          cards("Qual tecla cria um frame?", ["F", "R", "T"]),
          list("Onde escolher o tamanho de um celular?", [
            "No painel da direita, com F ativo",
            "No menu Arquivo do navegador",
            "Nas configurações do Windows",
          ]),
          list("Frame pode ficar dentro de outro frame?", [
            "Sim",
            "Não",
            "Só na versão paga",
          ]),
          cards("Qual nome de frame ajuda mais?", [
            "02-Login",
            "Frame 4827",
            "aaa",
          ]),
          list("Diferença entre frame e grupo?", [
            "Frame tem tamanho e layout próprios",
            "Grupo é maior e aceita texto",
            "Frame só aceita imagem",
          ]),
          list('O que faz "Clip content"?', [
            "Esconde o que passa da borda",
            "Corta a imagem para sempre",
            "Copia o frame",
          ]),
          cards("O elemento sumiu ao sair do frame. O que verificar?", [
            "Clip content",
            "A internet",
            "O teclado",
          ]),
          cards("Um projeto com 8 telas usa quantos frames principais?", [
            "8",
            "1",
            "80",
          ]),
          list("Como criar o frame de um site?", [
            "Escolher um tamanho de Desktop",
            "Escolher um tamanho de relógio",
            "Desenhar um círculo",
          ]),
        ],
      },
      {
        title: "Formas e texto",
        summary: [
          "R: retângulo. O: elipse. L: linha. T: texto. V: mover.",
          "Shift mantém a proporção ao desenhar.",
          "Corner radius arredonda os cantos.",
        ],
        questions: [
          cards("Qual tecla cria um retângulo?", ["R", "O", "L"]),
          cards("Qual tecla cria uma elipse?", ["O", "E", "R"]),
          cards("Qual tecla cria um texto?", ["T", "X", "F"]),
          cards("Qual tecla volta para a ferramenta de mover?", [
            "V",
            "M",
            "T",
          ]),
          list("Como fazer um círculo perfeito?", [
            "Elipse com Shift",
            "Retângulo com Alt",
            "Linha com Ctrl",
          ]),
          list("O que é corner radius?", [
            "Arredondar os cantos",
            "Girar a forma no centro",
            "Mudar a cor da borda",
          ]),
          cards("O que é Fill?", ["Preenchimento", "Contorno", "Sombra"]),
          cards("O que é Stroke?", ["Contorno", "Preenchimento", "Texto"]),
          cards("Quadrado de 80 com raio 40 vira o quê?", [
            "Círculo",
            "Triângulo",
            "Estrela",
          ]),
          cards("Qual atalho duplica o que está selecionado?", [
            "Ctrl + D",
            "Ctrl + W",
            "Ctrl + Q",
          ]),
        ],
      },
    ],
  },
  {
    title: "Unidade 13 · Elementos no Figma",
    description: "Aulas 27 a 30",
    goal: "Trabalhar com ícones, cores, imagens, camadas e alinhamento.",
    lessons: [
      {
        title: "Ícones e imagens",
        summary: [
          "Ícone em SVG: vetor, não perde qualidade. Foto: JPG ou PNG.",
          "Use ícones da mesma família e do mesmo tamanho, como 24.",
          "Confira a licença antes de usar.",
        ],
        questions: [
          cards("Qual formato é melhor para ícones?", ["SVG", "JPG", "MP3"]),
          list("Por que SVG?", [
            "Aumenta sem perder qualidade",
            "Aceita som e movimento",
            "É uma fotografia real",
          ]),
          cards("Qual tamanho de ícone é comum?", ["24", "3", "500"]),
          list("Ícones de três estilos na mesma tela. O que há?", [
            "Falta de consistência",
            "Boa variedade visual",
            "Mais contraste de cor",
          ]),
          list("Como pôr uma imagem no Figma?", [
            "Arrastar o arquivo para o canvas",
            "Digitar o nome da foto no texto",
            "Mandar por e-mail para o frame",
          ]),
          list("Como pôr a foto dentro de um círculo?", [
            "Usar a foto como preenchimento",
            "Recortar a foto antes, com tesoura",
            "Dar à camada o nome Círculo",
          ]),
          list("A imagem achatou. O que evitar?", [
            "Esticar só um lado",
            "Usar em um frame",
            "Dar nome a ela",
          ]),
          list("Foto da internet, sem licença. O que fazer?", [
            "Usar um banco livre ou pedir",
            "Usar assim mesmo, é só estudo",
            "Apagar a assinatura do autor",
          ]),
          cards("Qual ajuste enche a forma, cortando a sobra?", [
            "Fill",
            "Fit",
            "Tile",
          ]),
          cards("Qual ajuste mostra a imagem inteira?", [
            "Fit",
            "Fill",
            "Crop",
          ]),
        ],
      },
      {
        title: "Cores e estilos",
        summary: [
          "Cor em Fill: digite o HEX ou use o seletor em HSB.",
          "Estilo (style) ou variável guarda uma cor ou texto com nome.",
          "Mudou o estilo, mudam todos os lugares.",
        ],
        questions: [
          list("Onde digitar #1A73E8?", [
            "No Fill",
            "No nome da camada",
            "No zoom",
          ]),
          list("Para que serve um estilo de cor?", [
            "Reusar e mudar tudo de uma vez",
            "Deixar a cor mais forte",
            "Proteger com senha",
          ]),
          list(
            "O cliente trocou o azul. Há 60 botões com estilo. O que fazer?",
            [
              "Mudar o estilo uma vez",
              "Mudar os 60 à mão",
              "Refazer o arquivo",
            ],
          ),
          cards("Qual nome de estilo é melhor?", [
            "primaria/500",
            "azul legal",
            "Cor 17",
          ]),
          list("O que guardar em um estilo de texto?", [
            "Fonte, tamanho e entrelinha",
            "Só a frase que foi digitada",
            "A posição do texto na tela",
          ]),
          list("O conta-gotas faz o quê?", [
            "Pega uma cor da tela",
            "Apaga uma cor",
            "Pinta o fundo todo",
          ]),
          cards("Opacidade 0% deixa o elemento como?", [
            "Invisível",
            "Preto",
            "Maior",
          ]),
          list("Opacidade 50% deixa o elemento como?", [
            "Meio transparente",
            "Pela metade do tamanho",
            "Mais escuro",
          ]),
          list("Que efeito dá sensação de altura?", [
            "Sombra (drop shadow)",
            "Texto maior",
            "Linha tracejada",
          ]),
          list("O que é um degradê (gradient)?", [
            "Passagem de uma cor a outra",
            "Lista das cores do projeto",
            "Cor que perdeu o brilho",
          ]),
        ],
      },
      {
        title: "Camadas, grupos e ordem",
        summary: [
          "Camada é cada elemento. A de cima da lista aparece na frente.",
          "Ctrl + G agrupa. Ctrl + Shift + G desagrupa.",
          "Olho: esconde. Cadeado: bloqueia.",
        ],
        questions: [
          list("O que é uma camada?", [
            "Cada elemento do desenho",
            "Cada pessoa da equipe",
            "Cada cor da paleta",
          ]),
          list("Qual camada aparece na frente?", [
            "A de cima da lista",
            "A de baixo da lista",
            "A maior",
          ]),
          list("O texto sumiu atrás da caixa. O que fazer?", [
            "Subir o texto na lista",
            "Aumentar a caixa da frente",
            "Mudar a fonte do texto",
          ]),
          cards("Qual atalho agrupa?", ["Ctrl + G", "Ctrl + D", "Ctrl + Z"]),
          list("O que faz o ícone de olho?", [
            "Esconde ou mostra",
            "Aumenta o zoom",
            "Bloqueia",
          ]),
          list("O que faz o cadeado?", [
            "Impede mexer sem querer",
            "Põe senha no arquivo",
            "Apaga a camada",
          ]),
          list("Fundo que vive saindo do lugar. O que fazer?", [
            "Bloquear a camada",
            "Apagar o fundo",
            "Mudar a cor",
          ]),
          cards("Como selecionar um item dentro do grupo?", [
            "Clique duplo",
            "Clique fora",
            "Delete",
          ]),
          list("Por que dar nome às camadas?", [
            "Achar rápido e passar ao dev",
            "Deixar o arquivo menor",
            "Mudar a cor do texto",
          ]),
          list(
            "Qual é o erro aqui?\nCamadas:\n- Rectangle 219\n- Rectangle 220\n- Rectangle 221",
            [
              "Nomes que não dizem nada",
              "Retângulos demais na tela",
              "Ordem numérica",
            ],
          ),
        ],
      },
      {
        title: "Alinhar e distribuir",
        summary: [
          "Alinhar: esquerda, centro, direita, topo, meio e base.",
          "Distribuir: deixa espaços iguais entre 3 ou mais itens.",
          "Segure Alt para ver a distância até outro elemento.",
        ],
        questions: [
          list('O que faz "alinhar à esquerda"?', [
            "Junta as bordas esquerdas",
            "Leva tudo para fora",
            "Vira o texto ao contrário",
          ]),
          list('O que faz "distribuir"?', [
            "Iguala os espaços",
            "Iguala os tamanhos",
            "Iguala as cores",
          ]),
          cards("Quantos itens são precisos para distribuir?", [
            "3 ou mais",
            "1",
            "2 no máximo",
          ]),
          cards("Qual tecla mostra a distância entre elementos?", [
            "Alt",
            "Esc",
            "Tab",
          ]),
          list("Por que usar a ferramenta em vez do olho?", [
            "O olho erra por alguns pixels",
            "A tela muda de cor sozinha",
            "O arquivo é salvo mais cedo",
          ]),
          cards("Setas do teclado movem quanto?", ["1 px", "10 px", "100 px"]),
          cards("Shift + setas movem quanto, por padrão?", [
            "10 px",
            "1 px",
            "50 px",
          ]),
          list("Como centralizar o botão no frame?", [
            "Alinhar ao centro na horizontal",
            "Dar zoom até o meio",
            "Mudar o tamanho da fonte",
          ]),
          cards(
            "Três cartões de 100 em 340 de largura, espaços iguais. Quanto cada espaço?",
            ["20", "40", "10"],
          ),
          list(
            "As linhas rosa ou vermelhas que surgem ao arrastar são o quê?",
            ["Guias de alinhamento", "Erros do arquivo", "Bordas da forma"],
          ),
        ],
      },
    ],
  },
  {
    title: "Unidade 14 · Scroll vertical e horizontal",
    description: "Aulas 31 e 32",
    goal: "Simular rolagem e fixar elementos no protótipo.",
    lessons: [
      {
        title: "Scroll vertical",
        summary: [
          "O conteúdo precisa ser maior que o frame.",
          "Em Prototype, Scroll behavior, Overflow: escolha Vertical.",
          "Só funciona ao apresentar o protótipo.",
        ],
        questions: [
          list("O que é preciso para rolar?", [
            "Conteúdo maior que o frame",
            "Frame maior que o conteúdo",
            "Dois frames iguais",
          ]),
          list("Onde fica a opção de rolagem?", [
            "Aba Prototype",
            "Aba Design, em Fill",
            "Lista de páginas",
          ]),
          cards("Qual opção rola para cima e para baixo?", [
            "Vertical",
            "Horizontal",
            "No scrolling",
          ]),
          list("Onde ver a rolagem funcionando?", [
            "Na apresentação do protótipo",
            "No painel de camadas, à esquerda",
            "No nome do frame, no canvas",
          ]),
          list("Overflow vertical, mas não rola. O que verificar?", [
            "Se o conteúdo passa da borda",
            "Se o texto tem acento",
            "Se a cor é clara",
          ]),
          cards(
            "Uma lista de 1200 em um frame de 800. Quanto fica escondido?",
            ["400", "1200", "2000"],
          ),
          cards("Que tipo de elemento aceita overflow?", [
            "Frame",
            "Texto",
            "Linha",
          ]),
          list("Por que não fazer um frame gigante, sem rolagem?", [
            "Não simula a tela real",
            "O Figma proíbe acima de 1000",
            "Os textos ficam sem cor",
          ]),
          list("O que mostra que há mais abaixo?", [
            "Item cortado na borda",
            "Tela que acaba certinha",
            "Rodapé preto",
          ]),
          cards("Conteúdo que rola para os dois lados. Qual opção?", [
            "Both directions",
            "No scrolling",
            "Vertical",
          ]),
        ],
      },
      {
        title: "Scroll horizontal",
        summary: [
          "Para carrosséis: ponha os cartões em um frame mais estreito que eles.",
          "Overflow: Horizontal. Deixe o próximo cartão aparecer pela metade.",
          "Use para itens secundários: nem todos arrastam.",
        ],
        questions: [
          list("Para que serve o scroll horizontal?", [
            "Carrossel de cartões",
            "Texto longo de leitura",
            "Formulário de login",
          ]),
          cards("Qual opção usar no Overflow?", [
            "Horizontal",
            "Vertical",
            "No scrolling",
          ]),
          list("O que mostra que há mais ao lado?", [
            "Cartão cortado na borda",
            "Cartões bem centralizados",
            "Fundo escuro",
          ]),
          cards("5 cartões de 120, com gap de 10. Qual é a largura total?", [
            "640",
            "600",
            "650",
          ]),
          cards(
            "O frame tem 360 e o conteúdo 640. Quanto fica fora da vista?",
            ["280", "360", "1000"],
          ),
          list("O que não pôr só no fim do carrossel?", [
            "Informação essencial",
            "Sugestão de outro item",
            "Foto parecida",
          ]),
          list("Os cartões estão soltos no canvas e não rolam. O que falta?", [
            "Pôr dentro de um frame",
            "Pôr sombra em cada um",
            "Mudar o nome deles",
          ]),
          list("A página rola para baixo e tem um carrossel. Como fazer?", [
            "Frame horizontal dentro do vertical",
            "Dois arquivos, um para cada rolagem",
            "Um frame vertical e zoom de 50%",
          ]),
          list("No computador, o que ajuda no carrossel?", [
            "Setas para os lados",
            "Letra menor no cartão",
            "Som a cada passagem",
          ]),
          cards(
            "Categorias: Pizza, Suco, Doce... em uma faixa. Que padrão é esse?",
            ["Lista horizontal", "Rodapé fixo", "Tabela"],
          ),
        ],
      },
      {
        title: "Fixar elementos na rolagem",
        summary: [
          "Position: Scroll with parent (rola junto), Fixed (parado) ou Sticky (gruda no topo).",
          "Barra de baixo: Fixed. Título de seção: Sticky.",
          "O fixo deve ficar na frente na lista de camadas.",
        ],
        questions: [
          list("O que faz a posição Fixed?", [
            "Fica parado enquanto o resto rola",
            "Rola duas vezes mais depressa",
            "Some depois do primeiro toque",
          ]),
          list("O que faz a posição Sticky?", [
            "Rola e gruda ao chegar no topo",
            "Fica sempre preso ao rodapé",
            "Some assim que a tela rola",
          ]),
          list("O que faz Scroll with parent?", [
            "Rola junto com a tela",
            "Fica parado no lugar",
            "Leva para outra tela",
          ]),
          list("Barra de navegação de baixo. Qual posição?", [
            "Fixed",
            "Sticky",
            "Scroll with parent",
          ]),
          list("Título da letra na lista de contatos. Qual posição?", [
            "Sticky",
            "Fixed",
            "Scroll with parent",
          ]),
          list("Parágrafo comum do texto. Qual posição?", [
            "Scroll with parent",
            "Fixed",
            "Sticky",
          ]),
          list("O conteúdo passa por cima do menu fixo. O que fazer?", [
            "Pôr o menu na frente",
            "Apagar o conteúdo",
            "Diminuir o menu",
          ]),
          list("O último item fica atrás da barra fixa. O que fazer?", [
            "Deixar espaço no fim da lista",
            "Tirar o último item da lista",
            "Subir a barra até o meio da tela",
          ]),
          list("Cabeçalho e barra fixos ocupam metade da tela. O problema?", [
            "Sobra pouco para o conteúdo",
            "O arquivo fica pesado demais",
            "A cor da barra não combina",
          ]),
          list("Qual elemento vale a pena fixar em uma loja?", [
            "Botão Comprar",
            "Texto de direitos autorais",
            "Foto do dono",
          ]),
        ],
      },
    ],
  },
  {
    title: "Unidade 15 · Auto layout",
    description: "Aulas 33 e 34",
    goal: "Criar botões, cartões e listas que se ajustam sozinhos.",
    lessons: [
      {
        title: "O que é auto layout",
        summary: [
          "Auto layout organiza os itens em linha, coluna ou grade e se ajusta ao conteúdo.",
          "Atalho: Shift + A.",
          "Mudou o texto, o botão cresce sozinho.",
        ],
        questions: [
          list("Para que serve o auto layout?", [
            "Ajustar o frame ao conteúdo",
            "Escolher cores sozinho",
            "Traduzir o texto",
          ]),
          cards("Qual é o atalho?", ["Shift + A", "Ctrl + A", "Alt + A"]),
          list("Texto do botão ficou maior. Com auto layout, o que ocorre?", [
            "O botão cresce junto",
            "O texto é cortado",
            "O botão some",
          ]),
          cards("Qual direção usar em uma lista de contatos?", [
            "Vertical",
            "Horizontal",
            "Nenhuma",
          ]),
          cards("Qual direção usar em ícone + texto do botão?", [
            "Horizontal",
            "Vertical",
            "Diagonal",
          ]),
          cards("Qual fluxo organiza em linhas e colunas?", [
            "Grid",
            "Vertical",
            "Fixed",
          ]),
          list("Apagou um item do meio da lista. O que ocorre?", [
            "Os outros se juntam",
            "Fica um buraco no lugar",
            "A lista toda some",
          ]),
          list("Como trocar a ordem dos itens?", [
            "Arrastar ou usar as setas",
            "Apagar tudo e refazer",
            "Mudar a cor de cada um",
          ]),
          cards("Auto layout lembra o quê no CSS?", [
            "Flexbox",
            "Animação",
            "Comentário",
          ]),
          list("Sem auto layout, incluir um item no meio exige o quê?", [
            "Mover os outros à mão",
            "Mudar de computador",
            "Reiniciar o Figma",
          ]),
        ],
      },
      {
        title: "Gap e padding",
        summary: [
          "Gap: espaço entre os itens. Padding: espaço entre os itens e a borda.",
          "Tamanho = padding + itens + gaps.",
          "Com n itens há n - 1 gaps.",
        ],
        questions: [
          list("O que é gap?", [
            "Espaço entre os itens",
            "Espaço até a borda",
            "Tamanho da letra",
          ]),
          list("O que é padding no auto layout?", [
            "Espaço até a borda",
            "Espaço entre os itens",
            "Cor do fundo",
          ]),
          cards("4 itens têm quantos gaps?", ["3", "4", "5"]),
          cards(
            "Qual é a altura do frame?\nVertical\nPadding: 16\nItens: 3 de 40\nGap: 8",
            ["168", "152", "160"],
          ),
          cards(
            "Qual é a altura do frame?\nVertical\nPadding: 24\nItens: 2 de 50\nGap: 12",
            ["160", "148", "136"],
          ),
          cards(
            "Qual é a largura do frame?\nHorizontal\nPadding: 12\nItens: 4 de 30\nGap: 10",
            ["174", "150", "184"],
          ),
          cards("Os itens estão grudados. O que aumentar?", [
            "Gap",
            "Padding",
            "Zoom",
          ]),
          cards("O texto encosta na borda do cartão. O que aumentar?", [
            "Padding",
            "Gap",
            "Fonte",
          ]),
          list("O que faz o gap em Auto?", [
            "Espalha os itens até as bordas",
            "Junta todos os itens no centro",
            "Remove o espaço entre os itens",
          ]),
          cards("Logo à esquerda e menu à direita. Qual gap usar?", [
            "Auto",
            "0",
            "8",
          ]),
        ],
      },
      {
        title: "Hug, Fill e Fixed",
        summary: [
          "Hug contents: abraça o conteúdo. Fill container: enche o espaço do pai.",
          "Fixed: tamanho que não muda.",
          "Campo de texto: Fill na largura. Botão pequeno: Hug.",
        ],
        questions: [
          list("O que faz Hug contents?", [
            "Fica do tamanho do conteúdo",
            "Enche o espaço do pai",
            "Não muda nunca",
          ]),
          list("O que faz Fill container?", [
            "Enche o espaço do pai",
            "Abraça o conteúdo",
            "Fica com 100 px",
          ]),
          list("O que faz Fixed?", [
            "Mantém o tamanho dado",
            "Enche o espaço do pai",
            "Segue o texto de dentro",
          ]),
          cards("Campo de busca que ocupa toda a largura. Qual usar?", [
            "Fill",
            "Hug",
            "Fixed em 50",
          ]),
          cards('Etiqueta "Novo" que segue o texto. Qual usar?', [
            "Hug",
            "Fill",
            "Fixed",
          ]),
          cards("Foto de perfil sempre de 48. Qual usar?", [
            "Fixed",
            "Fill",
            "Hug",
          ]),
          cards("O filho é Fill e o frame alarga. O que ocorre com o filho?", [
            "Alarga também",
            "Fica igual",
            "Some",
          ]),
          cards("Dois botões lado a lado, com a mesma largura. O que usar?", [
            "Fill nos dois",
            "Hug nos dois",
            "Um Fill e um Hug",
          ]),
          cards("Frame de 300, padding 20, um filho Fill. Largura do filho?", [
            "260",
            "280",
            "300",
          ]),
          cards(
            "Frame de 340, padding 20, gap 20, 2 filhos Fill. Largura de cada?",
            ["140", "150", "170"],
          ),
        ],
      },
      {
        title: "Cartões e componentes",
        summary: [
          "Auto layout dentro de auto layout monta o cartão: foto, textos e botão.",
          "Componente (Ctrl + Alt + K): original. Instância: cópia ligada a ele.",
          "Variantes guardam versões: normal, foco, desativado.",
        ],
        questions: [
          list("O que é um componente?", [
            "Peça original reutilizável",
            "Pasta com os arquivos",
            "Cor principal da paleta",
          ]),
          list("O que é uma instância?", [
            "Cópia ligada ao original",
            "Original da peça",
            "Erro no componente",
          ]),
          cards("Mudou o componente. O que ocorre nas instâncias?", [
            "Mudam também",
            "Ficam iguais",
            "São apagadas",
          ]),
          cards("Mudou o texto de uma instância. O original muda?", [
            "Não",
            "Sim",
            "Só no fim do dia",
          ]),
          cards("Qual atalho cria um componente no Windows?", [
            "Ctrl + Alt + K",
            "Ctrl + C",
            "Alt + F4",
          ]),
          list("O que são variantes?", [
            "Versões do mesmo componente",
            "Arquivos antigos do projeto",
            "Fontes muito parecidas",
          ]),
          cards("Botão normal, com foco e desativado. Como guardar?", [
            "Como variantes",
            "Em 3 arquivos",
            "Como comentários",
          ]),
          list('O que faz "Detach instance"?', [
            "Solta a cópia do original",
            "Apaga o original da peça",
            "Une duas telas em uma",
          ]),
          list("Quando criar um componente?", [
            "Quando a peça se repete",
            "Para cada texto solto",
            "Só no fim do projeto",
          ]),
          cards(
            "Cartão de produto: qual direção do frame externo?\n[  foto  ]\nNome\nR$ 20\n[ Comprar ]",
            ["Vertical", "Horizontal", "Nenhuma"],
          ),
        ],
      },
    ],
  },
  {
    title: "Unidade 16 · Prototipagem e animações",
    description: "Aulas 35 e 36",
    goal: "Ligar telas, escolher gatilhos e animar com cuidado.",
    lessons: [
      {
        title: "Ligar as telas",
        summary: [
          "Na aba Prototype, arraste a bolinha do elemento até a tela de destino.",
          "Interação = gatilho + ação + animação.",
          "Marque o começo do fluxo (Flow starting point).",
        ],
        questions: [
          list("Onde ligar as telas?", [
            "Aba Prototype",
            "Aba Design",
            "Painel de camadas",
          ]),
          list("Como criar a ligação?", [
            "Arrastar a bolinha até a tela",
            "Digitar o nome da tela no botão",
            "Agrupar as duas telas",
          ]),
          list("Quais são as partes de uma interação?", [
            "Gatilho, ação e animação",
            "Cor, fonte e tamanho",
            "Frame, grupo e linha",
          ]),
          list("O que é o ponto de início (starting point)?", [
            "Primeira tela do fluxo",
            "Tela mais bonita",
            "Última tela criada",
          ]),
          cards("Qual ação leva a outra tela?", [
            "Navigate to",
            "Close overlay",
            "Back",
          ]),
          cards("Qual ação volta à tela anterior?", [
            "Back",
            "Navigate to",
            "Open link",
          ]),
          cards("Qual ação abre uma janela por cima?", [
            "Open overlay",
            "Scroll to",
            "Back",
          ]),
          cards("Qual ação leva a um ponto da mesma página?", [
            "Scroll to",
            "Open link",
            "Back",
          ]),
          list("Botão sem ligação no teste. Qual é o efeito?", [
            "Tocar nele não faz nada",
            "O Figma fecha",
            "A tela muda de cor",
          ]),
          list("O que não esquecer em cada tela?", [
            "Um jeito de voltar",
            "Um vídeo",
            "Três destaques",
          ]),
        ],
      },
      {
        title: "Gatilhos",
        summary: [
          "On click / On tap: tocar. On drag: arrastar. While hovering: mouse por cima.",
          "After delay: depois de um tempo. While pressing: enquanto aperta.",
          "No celular não há hover.",
        ],
        questions: [
          cards("Qual gatilho é o toque no celular?", [
            "On tap",
            "While hovering",
            "Mouse enter",
          ]),
          cards("Qual gatilho é arrastar?", [
            "On drag",
            "On click",
            "After delay",
          ]),
          cards("Qual gatilho é o mouse por cima?", [
            "While hovering",
            "While pressing",
            "On drag",
          ]),
          cards("Splash que avança sozinha. Qual gatilho?", [
            "After delay",
            "On tap",
            "On drag",
          ]),
          cards("2 segundos são quantos milissegundos?", ["2000", "200", "20"]),
          cards("Qual gatilho não faz sentido no celular?", [
            "While hovering",
            "On tap",
            "On drag",
          ]),
          cards("Botão que muda de cor enquanto é apertado. Qual?", [
            "While pressing",
            "After delay",
            "On drag",
          ]),
          cards("Passar as fotos com o dedo. Qual gatilho?", [
            "On drag",
            "While hovering",
            "After delay",
          ]),
          list("Splash de 10 segundos. Qual é o problema?", [
            "Faz esperar demais",
            "É curta demais",
            "Não aceita logotipo",
          ]),
          cards("O After delay é aplicado em quê?", [
            "Em um frame",
            "Em uma letra",
            "Em uma linha",
          ]),
        ],
      },
      {
        title: "Animações e transições",
        summary: [
          "Instant: sem animação. Dissolve: aparece aos poucos. Slide e Push: deslizam.",
          "Smart animate: anima o que mudou entre telas com camadas de mesmo nome.",
          "De 200 a 300 ms costuma ser agradável.",
        ],
        questions: [
          cards("Qual não tem animação?", ["Instant", "Dissolve", "Push"]),
          cards("Qual faz a tela aparecer aos poucos?", [
            "Dissolve",
            "Instant",
            "Push",
          ]),
          list("O que faz Smart animate?", [
            "Anima o que mudou entre telas",
            "Escolhe as cores da tela",
            "Cria as telas sozinho",
          ]),
          cards("O que as camadas precisam ter para o Smart animate?", [
            "O mesmo nome",
            "A mesma cor",
            "O mesmo tamanho",
          ]),
          cards("Quanto tempo costuma ser agradável?", [
            "300 ms",
            "5000 ms",
            "1 ms",
          ]),
          list("Para que serve uma boa animação?", [
            "Mostrar o que mudou",
            "Enfeitar cada clique",
            "Atrasar o usuário",
          ]),
          list('Tela "entra" pela direita ao avançar. E ao voltar?', [
            "Sai para a direita",
            "Entra por cima",
            "Gira e some",
          ]),
          list("O que é easing?", [
            "Ritmo da aceleração",
            "Tempo de espera",
            "Cor da transição",
          ]),
          list("Animação que pisca muito rápido pode causar o quê?", [
            "Mal-estar em algumas pessoas",
            "Mais vendas para a loja",
            "Letras maiores",
          ]),
          list('Por que respeitar "reduzir movimento"?', [
            "Há quem passe mal com animação",
            "A bateria fica mais nova",
            "O texto fica mais curto",
          ]),
        ],
      },
      {
        title: "Apresentar e corrigir",
        summary: [
          "Botão de apresentar (play) mostra o protótipo. Teste no celular pelo app do Figma.",
          "Clique fora de um botão: o Figma mostra o que é clicável.",
          "Percorra todos os caminhos antes de mostrar.",
        ],
        questions: [
          list("Como ver o protótipo funcionando?", [
            "Botão de apresentar (play)",
            "Botão de imprimir a tela",
            "Tecla Delete duas vezes",
          ]),
          list("As áreas azuis que piscam no protótipo mostram o quê?", [
            "O que é clicável",
            "O que está errado",
            "O que é novo",
          ]),
          list("Como testar no celular?", [
            "Pelo app do Figma",
            "Por mensagem de voz",
            "Pela câmera",
          ]),
          cards("A apresentação começa na tela errada. O que ajustar?", [
            "Ponto de início",
            "Cor do fundo",
            "Nome do arquivo",
          ]),
          cards("Tela cortada no celular. O que conferir?", [
            "Tamanho do frame",
            "Senha da conta",
            "Nome da fonte",
          ]),
          list("O que conferir antes de mostrar ao cliente?", [
            "Todos os caminhos",
            "Só a primeira tela",
            "Só as cores",
          ]),
          cards("Chegou a uma tela sem saída. O que falta?", [
            "Voltar ou menu",
            "Mais uma imagem",
            "Outro título",
          ]),
          cards("Qual caminho testar além do certo?", [
            "O de erro",
            "O de instalação",
            "O do servidor",
          ]),
          list("Quem deve testar antes da apresentação?", [
            "Alguém de fora do grupo",
            "Só quem desenhou as telas",
            "Ninguém, para não atrasar",
          ]),
          list("O que fazer com os erros achados?", [
            "Listar e corrigir",
            "Torcer para não verem",
            "Culpar o Figma",
          ]),
        ],
      },
    ],
  },
  {
    title: "Unidade 17 · Projeto 1: app mobile",
    description: "Aulas 37 a 45",
    goal: "Criar o protótipo navegável de um aplicativo, da ideia ao compartilhamento.",
    lessons: [
      {
        title: "Referências e plugins",
        summary: [
          "Referências: Dribbble, Behance, Mobbin e os apps que você já usa.",
          "Anote o que funciona e por quê. Inspirar não é copiar.",
          "Plugins somam funções: ícones, fotos, contraste e textos de exemplo.",
        ],
        questions: [
          list("Qual destes é bom para buscar referências?", [
            "Behance",
            "Gerenciador de Tarefas",
            "Planilha de notas",
          ]),
          list("O que anotar em uma referência?", [
            "O que funciona e por quê",
            "Só o endereço da página",
            "O nome do programador",
          ]),
          list("Inspirar é diferente de copiar por quê?", [
            "Você adapta ao seu problema",
            "Você muda só o logotipo",
            "Você copia mais devagar",
          ]),
          list("O que é um mood board?", [
            "Painel com imagens e estilos",
            "Quadro de horários da equipe",
            "Lista de erros achados",
          ]),
          list("O que é um plugin do Figma?", [
            "Extensão que soma uma função",
            "Arquivo com vírus dentro",
            "Cabo para ligar o tablet",
          ]),
          cards("Qual plugin ajuda com ícones?", [
            "Iconify",
            "Unsplash",
            "Contrast",
          ]),
          cards("Qual plugin traz fotos livres?", [
            "Unsplash",
            "Iconify",
            "Contrast",
          ]),
          list("O que conferir antes de usar um plugin?", [
            "Quem fez e quantos usam",
            "A cor do ícone dele",
            "O dia da semana",
          ]),
          list("Plugin pede a senha do seu e-mail. O que fazer?", [
            "Não informar e fechar",
            "Informar uma vez só",
            "Mandar para um colega",
          ]),
          list("Uma tela linda em site de referência é sempre boa de usar?", [
            "Não, pode ser só estética",
            "Sim, senão não estaria lá",
            "Sim, se tiver curtidas",
          ]),
        ],
      },
      {
        title: "Ideia, sitemap e wireframe do app",
        summary: [
          "Projeto exemplo: app de delivery do bairro. Defina público, objetivo e telas.",
          "Telas: splash, login, início, categorias, detalhes e carrinho.",
          "Rabisque antes de abrir o Figma.",
        ],
        questions: [
          list("O que definir primeiro?", [
            "Público e objetivo",
            "Cor do ícone",
            "Animação da splash",
          ]),
          list("Qual é a ordem das telas?", [
            "Splash, login, início, detalhes",
            "Detalhes, splash, início, login",
            "Login, detalhes, splash, início",
          ]),
          list("Qual é o fluxo principal de um delivery?", [
            "Escolher e pedir a comida",
            "Trocar a foto do perfil",
            "Ler os termos de uso",
          ]),
          cards("Quantas telas para a primeira versão?", [
            "De 5 a 8",
            "Só 1",
            "De 60 a 80",
          ]),
          list(
            "Pagamento, cupom, chat e mapa: e o prazo é curto. O que fazer?",
            [
              "Escolher o essencial",
              "Fazer tudo pela metade",
              "Tirar a tela inicial",
            ],
          ),
          list("Onde fazer o wireframe?", [
            "Em uma página própria do arquivo",
            "Por cima da tela final colorida",
            "Na conversa do grupo da turma",
          ]),
          list("O que aparece na tela inicial?", [
            "Busca, categorias e destaques",
            "Só o logotipo bem grande",
            "Política de privacidade",
          ]),
          list("Onde ver os detalhes de um prato?", [
            "Ao tocar no cartão dele",
            "Ao sair do aplicativo",
            "No rodapé da splash",
          ]),
          list("O colega não entendeu o wireframe. O que fazer?", [
            "Perguntar onde travou",
            "Pôr cor para disfarçar",
            "Trocar de colega",
          ]),
          list("Qual tamanho usar no frame de celular?", [
            "Um tamanho pronto, como 390 x 844",
            "O maior possível, 5000 x 5000",
            "O tamanho da folha A4",
          ]),
        ],
      },
      {
        title: "Estilos e splash screen",
        summary: [
          "Crie primeiro os estilos: cores, textos e grid. Depois, as telas.",
          "Splash: tela rápida de abertura, com a marca.",
          "Fundo da cor primária, logo no centro, e nada mais.",
        ],
        questions: [
          list("O que criar antes das telas?", [
            "Estilos de cor e texto",
            "Animações finais",
            "O manual do usuário",
          ]),
          list("O que é a splash screen?", [
            "Tela rápida de abertura",
            "Tela de erro do sistema",
            "Tela com respingo de água",
          ]),
          cards("O que ela deve mostrar?", [
            "A marca",
            "Um formulário",
            "Três botões",
          ]),
          cards("Quanto tempo ela deve durar?", [
            "1 a 2 segundos",
            "15 segundos",
            "1 minuto",
          ]),
          cards("Como passar da splash ao login sozinha?", [
            "After delay",
            "On tap",
            "On drag",
          ]),
          cards("Qual animação combina com a saída da splash?", [
            "Dissolve",
            "Girar três vezes",
            "Piscar em neon",
          ]),
          list("Como centralizar o logo?", [
            "Alinhar ao centro nos dois eixos",
            "Arrastar e confiar no olho",
            "Aumentar até encher a tela",
          ]),
          list("Quais estilos de texto bastam no começo?", [
            "Título, corpo e legenda",
            "Um para cada palavra",
            "Só um, para tudo",
          ]),
          list("Logo claro em fundo claro. O que corrigir?", [
            "O contraste",
            "O tamanho do frame",
            "O gatilho",
          ]),
          list("Por que pôr o grid no frame?", [
            "Alinhar todas as telas igual",
            "Mostrar ao usuário final",
            "Deixar o arquivo menor",
          ]),
        ],
      },
      {
        title: "Tela de login e senha",
        summary: [
          "Campos: e-mail e senha, com nome visível. Botão Entrar.",
          "Links: esqueci a senha e criar conta. Olho para mostrar a senha.",
          "O nome do campo não deve sumir ao digitar.",
        ],
        questions: [
          list("O que não pode faltar no login?", [
            "E-mail, senha e Entrar",
            "CPF, foto e endereço",
            "Preço, frete e cupom",
          ]),
          list(
            "Só o texto dentro do campo indica o que é. Qual é o problema?",
            [
              "Some quando se digita",
              "Fica grande demais",
              "Não aceita acento",
            ],
          ),
          list("Para que serve o ícone de olho na senha?", [
            "Mostrar o que foi digitado",
            "Gravar o rosto da pessoa",
            "Apagar a conta criada",
          ]),
          list('Onde pôr "Esqueci a senha"?', [
            "Perto do campo de senha",
            "No fim dos termos de uso",
            "Na tela de splash",
          ]),
          list("Qual mensagem de erro é melhor?", [
            "E-mail ou senha incorretos.",
            "Falha 401.",
            "Você digitou errado!",
          ]),
          cards("Teclado do celular para e-mail deve ter o quê fácil?", [
            "O @",
            "Os emojis",
            "O #",
          ]),
          cards("Botão Entrar: qual altura é confortável?", ["48", "18", "12"]),
          cards("Qual ação é a principal?", [
            "Entrar",
            "Criar conta",
            "Voltar",
          ]),
          list("O teclado do celular cobre o botão. O que considerar?", [
            "Deixar campos mais acima",
            "Tirar o teclado da tela",
            "Diminuir a letra do botão",
          ]),
          list("Quer ver os produtos antes de criar conta. O que oferecer?", [
            "Entrar depois",
            "Só o cadastro longo",
            "Uma tela em branco",
          ]),
        ],
      },
      {
        title: "Cabeçalho, busca e navegação",
        summary: [
          "Cabeçalho: saudação ou título, busca e carrinho.",
          "Barra de baixo: de 3 a 5 itens, com ícone e nome.",
          "Transforme os dois em componentes.",
        ],
        questions: [
          list("O que costuma ficar no topo do app?", [
            "Título, busca e carrinho",
            "Direitos autorais e termos",
            "Mapa com todas as telas",
          ]),
          cards("Quantos itens na barra de baixo?", [
            "De 3 a 5",
            "Só 1",
            "De 9 a 12",
          ]),
          list("Ícone sozinho na barra é ruim por quê?", [
            "Nem todos entendem o desenho",
            "Ele ocupa espaço demais",
            "Ele não pode ser colorido",
          ]),
          list("Como mostrar em qual aba a pessoa está?", [
            "Destacar o item ativo",
            "Esconder os outros",
            "Tocar um som",
          ]),
          list("Por que fazer a barra como componente?", [
            "Muda em todas as telas de uma vez",
            "Fica com a cor mais forte",
            "Não aparece no protótipo",
          ]),
          list('Selo com "2" no carrinho mostra o quê?', [
            "Quantos itens há nele",
            "Quantas telas faltam",
            "O preço em reais",
          ]),
          list("O que mostrar ao tocar na busca?", [
            "Buscas recentes e o teclado",
            "Uma tela vazia e travada",
            "O login outra vez",
          ]),
          list("Busca sem resultado. O que mostrar?", [
            "Dica e outras opções",
            'Só "0"',
            "A tela de splash",
          ]),
          cards("Onde fica a barra de baixo na rolagem?", [
            "Fixa",
            "Rola junto",
            "Some no toque",
          ]),
          cards("A barra tem 5 itens em 390 de largura. Quanto para cada?", [
            "78",
            "50",
            "97",
          ]),
        ],
      },
      {
        title: "Categorias com grid e scroll",
        summary: [
          "Categorias em cartões iguais: 2 por linha ou faixa que rola para o lado.",
          "Cartão: auto layout, imagem do mesmo tamanho e nome curto.",
          "Dentro do cartão, espaço menor que entre cartões ou igual.",
        ],
        questions: [
          list("Como dispor 6 categorias no celular?", [
            "2 por linha, em 3 linhas",
            "6 em uma linha só",
            "Todas empilhadas no canto",
          ]),
          cards("Qual ferramenta garante cartões iguais?", [
            "Componente",
            "Conta-gotas",
            "Zoom",
          ]),
          cards(
            "Largura de cada cartão?\nTela: 390\nMargens: 20 de cada lado\n2 cartões, gap de 14",
            ["168", "175", "188"],
          ),
          cards("Faixa de categorias que rola para o lado. Qual overflow?", [
            "Horizontal",
            "Vertical",
            "No scrolling",
          ]),
          cards("Fotos de tamanhos diferentes nos cartões causam o quê?", [
            "Desalinhamento",
            "Mais vendas",
            "Menos cliques",
          ]),
          list('Nome "Comidas típicas nordestinas" não cabe. O que fazer?', [
            "Encurtar ou usar 2 linhas",
            "Reduzir a letra para 7",
            "Deixar passar da borda",
          ]),
          list("O cartão inteiro deve ser clicável?", [
            "Sim, facilita o toque",
            "Não, só o ícone dentro dele",
            "Não, só a borda de baixo",
          ]),
          list("Categoria escolhida. Como mostrar?", [
            "Mudar a cor do cartão",
            "Apagar as demais",
            "Não mostrar nada",
          ]),
          cards("12 cartões, 2 por linha. Quantas linhas?", ["6", "4", "12"]),
          list("Qual imagem combina com a categoria Pizza?", [
            "Foto clara de uma pizza",
            "Desenho de um garfo",
            "Logotipo do app",
          ]),
        ],
      },
      {
        title: "Tela de detalhes",
        summary: [
          "Foto grande, nome, preço, descrição, quantidade e botão Adicionar.",
          "O botão principal fica fixo embaixo, com o valor.",
          "Ofereça voltar e favoritar.",
        ],
        questions: [
          list("O que não pode faltar nos detalhes?", [
            "Nome, preço e adicionar",
            "Endereço da empresa",
            "Lista de funcionários",
          ]),
          list("Onde fixar o botão Adicionar?", [
            "Na parte de baixo",
            "Sobre a foto",
            "No menu lateral",
          ]),
          list("Qual texto de botão ajuda mais?", [
            "Adicionar - R$ 25",
            "Continuar com o processo",
            "OK, entendi",
          ]),
          list("Descrição muito longa. O que fazer?", [
            'Mostrar o começo e "ver mais"',
            "Diminuir a letra para 8",
            "Tirar o preço da tela",
          ]),
          list("Mudou a quantidade de 1 para 2. O que deve mudar?", [
            "O valor total",
            "A foto do produto",
            "O nome do prato",
          ]),
          cards("2 lanches de R$ 12,50. O que o botão mostra?", [
            "R$ 25,00",
            "R$ 12,50",
            "R$ 14,50",
          ]),
          list("Onde fica o botão de voltar?", [
            "No alto, à esquerda",
            "No meio da foto",
            "No fim da descrição",
          ]),
          list("Adicionou ao carrinho. O que mostrar?", [
            "Aviso breve de que deu certo",
            "Nada, para não incomodar",
            "Tela de login outra vez",
          ]),
          list("Produto esgotado. O que fazer com o botão?", [
            "Desativar e avisar",
            "Deixar igual",
            "Trocar por um anúncio",
          ]),
          list("Alergia a amendoim: onde avisar?", [
            "Perto da descrição",
            "Nos termos de uso",
            "Depois da compra",
          ]),
        ],
      },
      {
        title: "Navegar, compartilhar e comentar",
        summary: [
          "Ligue todas as telas e marque o início. Teste no celular.",
          "Share: escolha quem vê e quem edita. Copie o link.",
          "Comentários (tecla C) ficam presos ao lugar da tela.",
        ],
        questions: [
          list("O que fazer antes de compartilhar?", [
            "Testar todos os caminhos",
            "Apagar os wireframes",
            "Mudar a senha do wi-fi",
          ]),
          list("O cliente só precisa ver e comentar. Qual permissão?", [
            "Visualizar (can view)",
            "Editar (can edit)",
            "Dono (owner)",
          ]),
          list("O colega vai desenhar com você. Qual permissão?", [
            "Editar (can edit)",
            "Visualizar (can view)",
            "Nenhuma",
          ]),
          cards("Qual tecla abre os comentários?", ["C", "V", "R"]),
          list("Qual comentário ajuda mais?", [
            "O preço está pouco visível",
            "Não gostei dessa tela não",
            "Muda isso aí, por favor",
          ]),
          list("Como chamar alguém em um comentário?", [
            "Com @ e o nome",
            "Com # e a cor",
            "Com letras maiúsculas",
          ]),
          list("O comentário já foi atendido. O que fazer?", [
            "Marcar como resolvido",
            "Apagar a tela toda",
            "Criar outro igual",
          ]),
          list(
            'Link público com "qualquer pessoa pode editar". Qual é o risco?',
            [
              "Alguém mudar ou apagar",
              "O link ficar mais longo",
              "O arquivo ficar lento",
            ],
          ),
          list("Como entregar o projeto ao professor?", [
            "Link testado em outra conta",
            "Foto da tela do monitor",
            "Só o nome do arquivo",
          ]),
          list("O professor abriu e pediu permissão. O que faltou?", [
            "Liberar o acesso no Share",
            "Instalar um plugin de envio",
            "Trocar a fonte do título",
          ]),
        ],
      },
    ],
  },
  {
    title: "Unidade 18 · Projeto 2: landing page",
    description: "Aulas 46 a 60",
    goal: "Criar uma página com um só objetivo, para computador e celular.",
    lessons: [
      {
        title: "O que é uma landing page",
        summary: [
          "Landing page: página com um só objetivo: comprar, inscrever ou baixar.",
          "CTA (call to action): o botão ou frase que chama para agir.",
          "Conversão: quem fez a ação ÷ quem visitou.",
        ],
        questions: [
          list("O que é uma landing page?", [
            "Página com um só objetivo",
            "Página inicial de um portal",
            "Lista de todas as páginas",
          ]),
          list("O que é CTA?", [
            "Chamada para a ação",
            "Código da tela de acesso",
            "Cor do texto ativo",
          ]),
          list("O que é conversão?", [
            "Visitante que fez a ação",
            "Troca de moeda no site",
            "Mudança de JPG para PNG",
          ]),
          cards("200 visitas e 10 inscrições. Qual é a taxa de conversão?", [
            "5%",
            "10%",
            "20%",
          ]),
          cards("500 visitas e 50 compras. Qual é a taxa de conversão?", [
            "10%",
            "5%",
            "50%",
          ]),
          cards("Quantos objetivos deve ter?", ["1", "5", "10"]),
          list("Muitos links de saída na página causam o quê?", [
            "A pessoa se dispersa",
            "A página fica mais curta",
            "O CTA fica maior",
          ]),
          cards("Qual CTA é melhor?", ["Quero minha vaga", "Enviar", "Clique"]),
          list("Onde repetir o CTA em página longa?", [
            "Ao longo da página",
            "Só no fim do rodapé",
            "Só acima do título",
          ]),
          list("Curso gratuito da escola. Qual é o objetivo da página?", [
            "Receber inscrições",
            "Contar toda a história",
            "Mostrar o mapa da cidade",
          ]),
        ],
      },
      {
        title: "Estrutura da landing page",
        summary: [
          "Hero: título, frase, imagem e CTA. Depois: benefícios, prova social, dúvidas e CTA final.",
          "Prova social: depoimentos e números verdadeiros.",
          "Cada seção responde a uma dúvida.",
        ],
        questions: [
          list("O que fica no hero?", [
            "Título, frase, imagem e CTA",
            "Perguntas, mapa e endereço",
            "Todos os depoimentos e preços",
          ]),
          list("O que são benefícios?", [
            "O que a pessoa ganha",
            "O que a empresa cobra",
            "O que o código faz",
          ]),
          list("O que é prova social?", [
            "Depoimentos e números reais",
            "Teste de redes sociais",
            "Foto do dono na praia",
          ]),
          list("Qual é a ordem mais comum?", [
            "Hero, benefícios, prova, CTA",
            "Rodapé, prova, hero, CTA",
            "Dúvidas, CTA, hero, prova",
          ]),
          list("Título do hero: qual é melhor?", [
            "Aprenda a criar apps em 10 aulas",
            "Bem-vindo ao nosso site oficial",
            "Soluções inovadoras de verdade",
          ]),
          list("Inventar depoimentos no site do cliente é aceitável?", [
            "Não, engana quem lê",
            "Sim, todos fazem isso",
            "Sim, se forem curtos",
          ]),
          list("No protótipo, ainda não há depoimentos. O que fazer?", [
            "Marcar como exemplo",
            "Inventar e publicar",
            "Copiar de um rival",
          ]),
          list("Para que serve a seção de dúvidas?", [
            "Tirar o medo de decidir",
            "Deixar a página mais longa",
            "Esconder o preço do curso",
          ]),
          list('"Oferta acaba em 5 minutos", mas nunca acaba. O que é?', [
            "Pressão enganosa",
            "Boa hierarquia",
            "Prevenção de erro",
          ]),
          list("Por que pôr um CTA no final?", [
            "Quem leu tudo já pode agir",
            "O rodapé fica mais bonito",
            "O Figma exige um botão",
          ]),
        ],
      },
      {
        title: "Montar no Figma",
        summary: [
          "Frame de Desktop: 1440 de largura. Grid de 12 colunas.",
          "Cada seção é um frame com auto layout. Conteúdo com largura máxima.",
          "Use componentes para botões e cartões.",
        ],
        questions: [
          cards("Qual largura de frame é comum no computador?", [
            "1440",
            "390",
            "600",
          ]),
          list("Como montar cada seção?", [
            "Frame com auto layout",
            "Texto solto no canvas",
            "Uma imagem só",
          ]),
          cards("Três benefícios lado a lado em 12 colunas. Quantas cada?", [
            "4",
            "3",
            "6",
          ]),
          cards("Texto e imagem lado a lado, metade cada. Quantas colunas?", [
            "6 e 6",
            "10 e 2",
            "4 e 4",
          ]),
          list("Por que limitar a largura do conteúdo?", [
            "A linha de texto não fica longa",
            "O arquivo abre mais depressa",
            "O fundo precisa ser branco",
          ]),
          cards("Conteúdo de 1200 centralizado em 1440. Margem de cada lado?", [
            "120",
            "240",
            "100",
          ]),
          list("O fundo vai até a borda e o conteúdo não. Isso é certo?", [
            "Sim, é comum",
            "Não, é erro do grid",
            "Não, só no celular",
          ]),
          list("Seções muito coladas. O que aumentar?", [
            "O espaço entre elas",
            "O tamanho do logo",
            "O número de colunas",
          ]),
          list("O botão aparece 4 vezes. Como fazer?", [
            "Um componente e 4 instâncias",
            "4 botões desenhados do zero",
            "Uma foto do botão",
          ]),
          cards("O menu tem links para as seções. Qual ação usar?", [
            "Scroll to",
            "Back",
            "Close overlay",
          ]),
        ],
      },
      {
        title: "Versão para celular",
        summary: [
          "Uma coluna. Empilhe: título, imagem, CTA, benefícios.",
          "Reduza títulos: de 56 para 32, por exemplo. Botão na largura toda.",
          "Menu vira ícone.",
        ],
        questions: [
          cards("Quantas colunas de conteúdo no celular?", ["1", "3", "12"]),
          list("Os 3 benefícios lado a lado viram o quê?", [
            "Um embaixo do outro",
            "3 bem estreitos",
            "Só o primeiro",
          ]),
          list("Título de 56 no celular causa o quê?", [
            "Quebra em muitas linhas",
            "Fica pequeno demais",
            "Some da tela",
          ]),
          list("Como fica o botão principal no celular?", [
            "Largura toda, fácil de tocar",
            "Menor, no canto da tela",
            "Só com o ícone, sem nome",
          ]),
          list("Imagem ao lado do texto vira o quê?", [
            "Acima ou abaixo do texto",
            "Fundo do botão principal",
            "Ícone de 16 ao lado",
          ]),
          cards("Como o botão enche a largura no auto layout?", [
            "Fill container",
            "Hug contents",
            "Fixed em 100",
          ]),
          list("O que cortar no celular?", [
            "Enfeites que atrasam a leitura",
            "O CTA e o título principal",
            "O formulário de contato inteiro",
          ]),
          list("Formulário no celular: quantos campos?", [
            "O mínimo necessário",
            "Todos os possíveis",
            "Nenhum, nunca",
          ]),
          list("Vídeo pesado no topo pesa em quê?", [
            "No tempo de carregar",
            "No número de colunas",
            "Na cor do texto",
          ]),
          list("Como nomear as duas versões?", [
            "Landing/Desktop e Landing/Mobile",
            "Tela grande boa e tela pequena boa",
            "Frame 1 (novo) e Frame 2 (novo)",
          ]),
        ],
      },
      {
        title: "Formulário, interação e revisão",
        summary: [
          "Peça só o necessário e diga para que serve o dado (LGPD).",
          "Desenhe: vazio, preenchido, erro e sucesso.",
          "Revise: português, contraste, alinhamento e links.",
        ],
        questions: [
          list("Para enviar um e-book, o que pedir?", [
            "Nome e e-mail",
            "CPF, RG e endereço",
            "Renda da família",
          ]),
          list("Por que dizer para que serve o dado?", [
            "É direito da pessoa saber",
            "Deixa a página mais longa",
            "O Figma obriga",
          ]),
          list("Quais estados do formulário desenhar?", [
            "Vazio, erro e sucesso",
            "Só o que está preenchido",
            "Só o botão de envio",
          ]),
          list("O que mostrar depois do envio?", [
            "Confirmação e próximo passo",
            "O mesmo formulário vazio",
            "Uma tela em branco",
          ]),
          list(
            'Caixa "aceito receber e-mails" já marcada. Qual é o problema?',
            ["Decide pela pessoa", "Ocupa duas linhas", "Fica desalinhada"],
          ),
          cards("Botão muda de cor com o mouse. Qual gatilho?", [
            "While hovering",
            "After delay",
            "On drag",
          ]),
          list("O que revisar no texto?", [
            "Português e clareza",
            "Número de vírgulas",
            "Cor do monitor",
          ]),
          list("Como revisar o alinhamento?", [
            "Mostrar o grid e as distâncias",
            "Olhar de longe, uma vez",
            "Perguntar o signo",
          ]),
          list(
            "Quem não conhece o projeto olhou por 5 segundos. O que perguntar?",
            [
              "Do que é esta página?",
              "Quantos pixels tem?",
              "Qual é o HEX do azul?",
            ],
          ),
          list("Ninguém soube dizer do que se trata. O que mudar?", [
            "Título e imagem do hero",
            "Política de privacidade",
            "Cor do rodapé",
          ]),
        ],
      },
    ],
  },
  {
    title: "Unidade 19 · Projeto 3: site completo",
    description: "Aulas 61 a 70",
    goal: "Projetar um site com várias páginas e padrão único.",
    lessons: [
      {
        title: "Planejar o site",
        summary: [
          "Site tem várias páginas e objetivos. Comece por briefing e sitemap.",
          "Exemplo: site da escola: Início, Cursos, Curso, Notícias e Contato.",
          "Liste o conteúdo antes de desenhar.",
        ],
        questions: [
          list("Qual é a diferença para a landing page?", [
            "Várias páginas e objetivos",
            "Só funciona no celular",
            "Não tem botões",
          ]),
          list("O que fazer primeiro?", [
            "Briefing e sitemap",
            "Animações e som",
            "Escolher o banner",
          ]),
          list("O que é inventário de conteúdo?", [
            "Lista de textos e imagens",
            "Lista de móveis da sala",
            "Contagem de cliques",
          ]),
          cards("Curso de Informática fica dentro de qual página?", [
            "Cursos",
            "Contato",
            "Notícias",
          ]),
          list("Por que ter o texto real cedo?", [
            "O tamanho muda o desenho",
            "O site fica secreto",
            "A cor depende dele",
          ]),
          list('"Lorem ipsum" até o final. Qual é o risco?', [
            "O texto real não caber",
            "O texto ficar em português",
            "O site ser traduzido",
          ]),
          list("Páginas que se repetem, como cada notícia. O que criar?", [
            "Um modelo de página",
            "Um desenho para cada uma",
            "Uma página só com tudo",
          ]),
          list("Quem procura mais o telefone da escola?", [
            "Pais e responsáveis",
            "Buscadores de vaga em TI",
            "Designers de fora",
          ]),
          list("Então, onde pôr o telefone?", [
            "No topo e no rodapé",
            "Só na página de história",
            "Dentro de uma foto",
          ]),
          list("Dividir o trabalho no grupo: o que combinar antes?", [
            "O guia de estilo",
            "Quem termina primeiro",
            "A cor preferida",
          ]),
        ],
      },
      {
        title: "Navegação do site",
        summary: [
          "Menu: até 7 itens, com nomes claros. Marque a página atual.",
          "Breadcrumb (trilha): Início > Cursos > Informática.",
          "Rodapé: contato, endereço e links úteis.",
        ],
        questions: [
          list("O que é breadcrumb?", [
            "Trilha que mostra onde se está",
            "Migalha de texto no rodapé",
            "Menu que abre com o mouse",
          ]),
          list("O que mostra este elemento?\nInício > Cursos > Informática", [
            "Onde a pessoa está",
            "Os mais visitados",
            "A ordem das aulas",
          ]),
          list("Na trilha acima, o que faz clicar em Cursos?", [
            "Volta à página Cursos",
            "Abre o próximo curso",
            "Fecha o site",
          ]),
          list("Como marcar a página atual no menu?", [
            "Destaque no item",
            "Item apagado do menu",
            "Som ao abrir",
          ]),
          list("O menu tem 14 itens. O que fazer?", [
            "Agrupar em submenus",
            "Diminuir a letra",
            "Fazer duas linhas cheias",
          ]),
          list("Submenu que fecha ao menor desvio do mouse. O que quebra?", [
            "Controle do usuário",
            "Hierarquia de títulos",
            "Paleta de cores",
          ]),
          list("Página não encontrada (404). O que mostrar?", [
            "Aviso simples e link ao início",
            "Só o número 404 bem grande",
            "Uma tela preta, sem texto",
          ]),
          cards("Site com 300 páginas precisa de quê?", [
            "Busca",
            "Mais banners",
            "Menu com tudo",
          ]),
          list("Onde a pessoa espera achar o contato?", [
            "No menu e no rodapé",
            "Dentro do logotipo",
            "Na página de erro",
          ]),
          list("Link que abre outro site. O que é bom avisar?", [
            "Que vai sair da página",
            "O nome do servidor",
            "A cor do link",
          ]),
        ],
      },
      {
        title: "Biblioteca de componentes",
        summary: [
          "Liste as peças: botão, campo, cartão, menu, rodapé.",
          "Crie cada uma com auto layout e variantes. Só depois monte as páginas.",
          "Nome com barra organiza: Botao/Primario.",
        ],
        questions: [
          list("O que fazer antes das páginas?", [
            "Criar as peças que se repetem",
            "Ensaiar a apresentação final",
            "Publicar o site no ar",
          ]),
          list("Quais variantes o botão precisa?", [
            "Normal, foco, desativado",
            "Segunda, terça, quarta",
            "Grande, enorme, gigante",
          ]),
          list("Para que serve a barra em Botao/Primario?", [
            "Organizar em grupos",
            "Dividir o tamanho",
            "Mudar a cor",
          ]),
          list("Rodapé igual em 6 páginas. Como fazer?", [
            "1 componente, 6 instâncias",
            "6 desenhos separados",
            "1 desenho na primeira",
          ]),
          list("Precisa trocar só o título do cartão. O que mudar?", [
            "O texto da instância",
            "O componente original",
            "A cor da página",
          ]),
          cards("O cartão aceita títulos curtos e longos por quê?", [
            "Tem auto layout",
            "Tem sombra",
            "Tem borda azul",
          ]),
          list("Um colega mudou a instância com Detach. Qual é o efeito?", [
            "Ela não segue mais o original",
            "O original é apagado do arquivo",
            "Todas as outras mudam junto",
          ]),
          list("Onde guardar os componentes?", [
            "Em uma página só deles",
            "Atrás das telas",
            "Em um arquivo de texto",
          ]),
          cards("O campo de texto precisa de qual variante a mais?", [
            "Com erro",
            "Com frio",
            "Com sono",
          ]),
          list("Qual é a vantagem para o programador?", [
            "Sabe quais peças criar",
            "Não precisa ler nada",
            "O código sai sem testes",
          ]),
        ],
      },
      {
        title: "Montar as páginas",
        summary: [
          "Monte primeiro Início; depois, as outras com as mesmas peças.",
          "Mantenha margens, títulos e cabeçalho iguais em todas.",
          "Página de lista: filtro e cartões. Página de detalhe: texto e próxima ação.",
        ],
        questions: [
          cards("Qual página montar primeiro?", [
            "Início",
            "Página de erro",
            "Termos",
          ]),
          list("O que manter igual em todas?", [
            "Cabeçalho, margens e títulos",
            "A foto de destaque do topo",
            "O texto da página inteira",
          ]),
          list("O que ajuda em uma lista com 40 cursos?", [
            "Filtro e busca",
            "Letra menor",
            "Animação em cada um",
          ]),
          cards("O que pôr no fim da página do curso?", [
            "Inscreva-se",
            "Fim",
            "Volte sempre",
          ]),
          list("Notícia longa: o que facilita a leitura?", [
            "Subtítulos e parágrafos curtos",
            "Texto em duas cores alternadas",
            "Letra bem fina e bem pequena",
          ]),
          list("Título H1 e H2 indicam o quê?", [
            "Nível de importância",
            "Horário da notícia",
            "Tipo de imagem",
          ]),
          cards("Quantos títulos H1 por página é comum?", ["1", "6", "Nenhum"]),
          cards("Mapa e endereço ficam em qual página?", [
            "Contato",
            "Notícias",
            "Início, no menu",
          ]),
          list("Fotos de alunos no site: o que é preciso?", [
            "Autorização dos responsáveis",
            "Só um bom enquadramento",
            "Nada, são da escola",
          ]),
          list("As páginas de dois colegas ficaram diferentes. O que usar?", [
            "O guia e os componentes",
            "A votação da mais bonita",
            "Uma terceira versão",
          ]),
        ],
      },
      {
        title: "Entrega para o programador",
        summary: [
          "Handoff: passar o design para quem programa. Medidas, cores e textos.",
          "Exporte ícones em SVG e fotos em PNG ou JPG, em 1x e 2x.",
          "Explique o que não se vê: erros, animações e tamanhos.",
        ],
        questions: [
          list("O que é handoff?", [
            "Passar o design a quem programa",
            "Desligar o computador",
            "Aperto de mão no contrato",
          ]),
          list("O que o programador precisa saber?", [
            "Medidas, cores e estados",
            "Seu programa favorito",
            "Quantas horas você levou",
          ]),
          cards("Em que formato exportar ícones?", ["SVG", "JPG", "TXT"]),
          list("O que é exportar em 2x?", [
            "Com o dobro do tamanho",
            "Duas vezes o mesmo arquivo",
            "Com duas cores",
          ]),
          cards("Imagem de 100 x 100 exportada em 2x fica como?", [
            "200 x 200",
            "100 x 200",
            "50 x 50",
          ]),
          list("O Figma mostra CSS do elemento. Ele basta?", [
            "Não, é só um ponto de partida",
            "Sim, o site sai pronto",
            "Sim, basta colar tudo",
          ]),
          list("O programador disse que uma animação é difícil. O que fazer?", [
            "Conversar e achar outra saída",
            "Exigir do mesmo jeito, sem ouvir",
            "Trocar de programador no projeto",
          ]),
          list("Ajuste de última hora no design. O que fazer?", [
            "Avisar e marcar o que mudou",
            "Mudar em silêncio e torcer",
            "Criar outro link sem avisar",
          ]),
          cards("Quando falar com o programador?", [
            "Desde o começo",
            "Só na entrega",
            "Só se der erro",
          ]),
          list("Depois de programado, o que o designer faz?", [
            "Compara com o design",
            "Apaga o arquivo do Figma",
            "Refaz tudo do zero",
          ]),
        ],
      },
    ],
  },
  {
    title: "Unidade 20 · Projeto 4: app final e portfólio",
    description: "Aulas 71 a 80",
    goal: "Fazer o projeto final com todas as etapas, apresentar e revisar.",
    lessons: [
      {
        title: "Definir o projeto final",
        summary: [
          "Escolha um problema real perto de você: cantina, ônibus, biblioteca.",
          "Escreva: problema, público, objetivo e o que fica de fora.",
          "Converse com 3 a 5 pessoas do público.",
        ],
        questions: [
          list("Qual é um bom começo?", [
            "Um problema real de alguém",
            "Um nome bonito para o app",
            "Uma cor da moda",
          ]),
          list("Qual frase define bem o problema?", [
            "Alunos perdem tempo na fila da cantina",
            "Fazer um aplicativo bem moderno",
            "A cantina precisa ser mais azul",
          ]),
          cards("Com quantas pessoas conversar no início?", [
            "3 a 5",
            "Nenhuma",
            "200",
          ]),
          list("Qual pergunta é melhor na conversa?", [
            "Como foi a última vez na fila?",
            "Você usaria meu app incrível?",
            "Meu app é bom, não é?",
          ]),
          list("As conversas mostram outro problema. O que fazer?", [
            "Rever a ideia",
            "Ignorar as conversas",
            "Mudar as respostas",
          ]),
          list("Por que dizer o que fica de fora?", [
            "Caber no prazo",
            "Esconder do professor",
            "Aumentar a nota",
          ]),
          list("Já existe um app parecido. O que fazer?", [
            "Estudar e achar o que falta",
            "Desistir do tema na mesma hora",
            "Copiar tudo, com outro nome",
          ]),
          list("O que é MVP?", [
            "Versão mínima que já é útil",
            "Versão mais cara do produto",
            "Melhor jogador do time",
          ]),
          list("Qual é o MVP do app da cantina?", [
            "Ver o cardápio e pedir",
            "Chat, mapa e jogos",
            "Só a tela de splash",
          ]),
          list("Onde registrar tudo isso?", [
            "No briefing do projeto",
            "Na memória do grupo",
            "No nome do arquivo",
          ]),
        ],
      },
      {
        title: "Do wireframe à tela final",
        summary: [
          "Siga as etapas: sitemap, esboço, wireframe, estilos, componentes, telas, protótipo.",
          "Combine papéis e datas. Uma versão funcionando a cada semana.",
          "Teste cedo, com o wireframe.",
        ],
        questions: [
          list("Qual é a sequência certa?", [
            "Esboço, wireframe, telas, protótipo",
            "Telas, esboço, protótipo, wireframe",
            "Protótipo, telas, wireframe, esboço",
          ]),
          list("Quando fazer o primeiro teste?", [
            "Já com o wireframe",
            "Depois da apresentação",
            "Nunca, falta tempo",
          ]),
          list("O teste do wireframe reprovou o menu. Isso é bom?", [
            "Sim, mudar agora é barato",
            "Não, é perda de tempo",
            "Não, o menu era bonito",
          ]),
          list("O que fazer antes de pintar as telas?", [
            "Definir os estilos",
            "Exportar os ícones",
            "Gravar o vídeo",
          ]),
          list("Dois colegas mexem na mesma tela. O que combinar?", [
            "Quem cuida de cada parte",
            "Quem apaga mais rápido",
            "Uma senha para cada",
          ]),
          list("O grupo atrasou. O que cortar?", [
            "Telas fora do fluxo principal",
            "O teste com os usuários",
            "A tela inicial do app",
          ]),
          list("Como guardar uma versão importante do arquivo?", [
            "Pelo histórico de versões",
            "Tirando uma foto do monitor",
            "Mudando a cor do frame",
          ]),
          list("Apagaram uma tela sem querer. O que tentar?", [
            "Desfazer ou voltar a versão",
            "Criar outra conta no Figma",
            "Reinstalar o Windows todo",
          ]),
          list("Telas muito diferentes entre si indicam o quê?", [
            "Falta de guia de estilo",
            "Excesso de testes feitos",
            "Bom uso do mesmo grid",
          ]),
          list("O que mostrar ao professor toda semana?", [
            "O que já funciona",
            "Só a lista de promessas",
            "Só a capa pronta",
          ]),
        ],
      },
      {
        title: "Testar e melhorar o app",
        summary: [
          "Teste com 5 pessoas e 3 tarefas. Anote: conseguiu? quanto tempo? onde travou?",
          "Corrija o que é grave e comum. Teste de novo.",
          "Mostre o antes e o depois.",
        ],
        questions: [
          cards("4 de 5 pessoas concluíram a tarefa. Qual é a taxa?", [
            "80%",
            "45%",
            "20%",
          ]),
          cards("3 de 5 pessoas concluíram a tarefa. Qual é a taxa?", [
            "60%",
            "35%",
            "30%",
          ]),
          cards("Tempos: 20, 30 e 40 segundos. Qual é a média?", [
            "30",
            "40",
            "90",
          ]),
          list("Qual problema corrigir antes?", [
            "Ninguém acha o botão Pagar",
            "Um ícone está 1 px torto",
            "Uma pessoa prefere roxo",
          ]),
          list("Uma pessoa pediu outra cor. O que fazer?", [
            "Anotar, sem mudar já",
            "Trocar tudo na hora",
            "Tirar a pessoa do teste",
          ]),
          list("Como saber se a correção funcionou?", [
            "Testando de novo",
            "Perguntando ao grupo",
            "Esperando a nota",
          ]),
          list("O que o antes e depois prova?", [
            "Que o teste gerou melhoria",
            "Que o começo foi ruim",
            "Que o Figma é bom",
          ]),
          cards("O tempo caiu de 60 para 30 segundos. O que melhorou?", [
            "A eficiência",
            "A saturação",
            "A tipografia",
          ]),
          list("Nenhum problema apareceu. O que suspeitar?", [
            "Tarefa fácil ou ajuda demais",
            "Que o aplicativo já é perfeito",
            "Que faltou cor nas telas",
          ]),
          list("Vai publicar falas do teste. Como citar?", [
            "Sem o nome da pessoa",
            "Com nome e foto",
            "Com o telefone",
          ]),
        ],
      },
      {
        title: "Apresentar para o cliente",
        summary: [
          "Conte uma história: problema, público, solução, demonstração e resultado.",
          "Mostre o protótipo ao vivo e explique o porquê das escolhas.",
          "Tenha vídeo ou imagens como plano B.",
        ],
        questions: [
          list("Como começar a apresentação?", [
            "Pelo problema",
            "Pela lista de plugins",
            "Pelo agradecimento final",
          ]),
          list("Qual explicação convence mais?", [
            "O botão cresceu porque 3 não o viram",
            "O botão cresceu porque gostamos",
            "O botão cresceu porque deu tempo",
          ]),
          list("A internet caiu. O que ajuda?", [
            "Vídeo ou imagens salvas",
            "Pedir desculpas e sair",
            "Desenhar no quadro tudo",
          ]),
          list("O cliente não gostou da cor. O que fazer?", [
            "Perguntar o motivo e anotar",
            "Dizer que ele não entende",
            "Trocar ali, sem pensar",
          ]),
          list("Quanto mostrar de cada tela?", [
            "O que importa para a história",
            "Cada pixel, camada e atalho usado",
            "Só o nome da tela, sem abrir",
          ]),
          list("Quem do grupo fala?", [
            "Todos, cada um uma parte",
            "Só quem é mais alto",
            "Ninguém, só o slide",
          ]),
          list("Slide cheio de texto. Qual é o problema?", [
            "A turma lê e não ouve",
            "O projetor esquenta",
            "A letra fica bonita",
          ]),
          list("O que treinar antes?", [
            "Tempo e demonstração",
            "Só a roupa do grupo",
            "As piadas do começo",
          ]),
          list("Pergunta que você não sabe responder. O que dizer?", [
            "Vou verificar e retorno",
            "Inventar algo na hora",
            "Isso não importa",
          ]),
          list("Como terminar?", [
            "Resultado e próximos passos",
            "Acabou, é isso",
            "Com a lista de atalhos",
          ]),
        ],
      },
      {
        title: "Montar o portfólio",
        summary: [
          "Estudo de caso: contexto, problema, processo, solução e o que aprendeu.",
          "Poucos projetos bons valem mais que muitos rasos.",
          "Diga qual foi a sua parte no grupo.",
        ],
        questions: [
          list("O que é um estudo de caso?", [
            "História do projeto, do início ao fim",
            "Prova escrita sobre teoria do design",
            "Lista com todos os atalhos usados",
          ]),
          cards("Quantos projetos pôr no começo?", [
            "3 bons",
            "30 rápidos",
            "Nenhum",
          ]),
          list("Projeto em grupo: o que dizer?", [
            "Qual foi a sua parte",
            "Que fez tudo sozinho",
            "Só o nome da escola",
          ]),
          list("O que mostrar além da tela final?", [
            "Rascunhos, testes e mudanças",
            "Senhas usadas no projeto",
            "Conversas do grupo",
          ]),
          list("Onde publicar de graça?", [
            "Behance",
            "Banco de dados",
            "Painel do roteador",
          ]),
          list('O que escrever em "aprendizados"?', [
            "O que faria diferente",
            "Que nada deu errado",
            "O preço do Figma",
          ]),
          list("Dados do cliente são sigilosos. O que fazer?", [
            "Pedir autorização ou esconder",
            "Publicar assim mesmo, sem avisar",
            "Mudar só a cor do gráfico",
          ]),
          list("O portfólio também é uma interface. O que cuidar?", [
            "Ser fácil de ler e navegar",
            "Ter o máximo de efeitos",
            "Abrir com música",
          ]),
          cards("O recrutador tem 2 minutos. O que pôr primeiro?", [
            "O melhor projeto",
            "O mais antigo",
            "O mais longo",
          ]),
          list("Quando atualizar?", [
            "A cada bom projeto",
            "A cada dez anos",
            "Nunca",
          ]),
        ],
      },
      {
        title: "Revisão geral",
        summary: [
          "UX é a experiência, UI é a aparência, AI é a organização.",
          "Heurísticas avaliam. Wireframe estrutura. Protótipo simula. Teste confirma.",
          "Errou alguma? Volte à unidade do assunto.",
        ],
        questions: [
          cards("Organizar menus e nomes é tarefa de quê?", [
            "AI",
            "UI",
            "HSB",
          ]),
          cards("Quantas heurísticas há na lista de Nielsen?", [
            "10",
            "8",
            "3",
          ]),
          cards("Quantas regras de ouro há na lista de Shneiderman?", [
            "8",
            "10",
            "6",
          ]),
          cards("Forma que sugere o uso é o quê?", [
            "Affordance",
            "Gutter",
            "Easing",
          ]),
          cards("Mapa das páginas é o quê?", [
            "Sitemap",
            "Wireframe",
            "Briefing",
          ]),
          cards("Esqueleto da tela, sem cor, é o quê?", [
            "Wireframe",
            "Mood board",
            "Protótipo",
          ]),
          cards("Contraste mínimo do texto comum, no nível AA?", [
            "4,5:1",
            "3:1",
            "21:1",
          ]),
          cards("Espaço entre as colunas do grid é o quê?", [
            "Gutter",
            "Padding",
            "Kerning",
          ]),
          cards("Item que abraça o conteúdo no auto layout usa o quê?", [
            "Hug",
            "Fill",
            "Fixed",
          ]),
          cards("Splash que avança sozinha usa qual gatilho?", [
            "After delay",
            "On tap",
            "On drag",
          ]),
        ],
      },
    ],
  },
];
