import type { TranslationMessages } from "react-admin";
import polyglotI18nProvider from "ra-i18n-polyglot";
import englishMessages from "ra-language-english";
import portugueseMessages from "ra-language-pt-br";

type Messages = { [key: string]: Messages | string };

// Fills the few texts missing in the Portuguese package with the English ones
const merge = (base: Messages, override: Messages): Messages => {
  const result = { ...base };
  for (const [key, value] of Object.entries(override)) {
    const current = result[key];
    result[key] =
      typeof value === "object" && typeof current === "object"
        ? merge(current, value)
        : value;
  }
  return result;
};

const resources = {
  students: {
    name: "Aluno |||| Alunos",
    fields: {
      name: "Nome",
      email: "E-mail",
      className: "Turma",
      status: "Acesso",
      course: "Curso atual",
      percentage: "Progresso",
      points: "XP conquistado",
      hearts: "Corações",
      createdAt: "Cadastro",
      lastSignInAt: "Último login",
      isAdmin: "Perfil",
      openCourses: "Cursos liberados",
      access: "Cursos liberados",
    },
  },
  classes: {
    name: "Turma |||| Turmas",
    fields: { name: "Nome da turma", courseIds: "Cursos liberados" },
  },
  courses: {
    name: "Curso |||| Cursos",
    fields: { title: "Título", imageSrc: "Imagem" },
  },
  units: {
    name: "Unidade |||| Unidades",
    fields: {
      title: "Título",
      description: "Descrição",
      goal: "Objetivo da unidade",
      courseId: "Curso",
      order: "Ordem",
    },
  },
  lessons: {
    name: "Lição |||| Lições",
    fields: {
      title: "Título",
      summary: "Resumo (uma ideia por linha)",
      unitId: "Unidade",
      order: "Ordem",
    },
  },
  challenges: {
    name: "Pergunta |||| Perguntas",
    fields: {
      question: "Pergunta",
      type: "Formato",
      lessonId: "Lição",
      order: "Ordem",
    },
  },
  challengeOptions: {
    name: "Resposta |||| Respostas",
    fields: {
      text: "Texto",
      correct: "Correta",
      challengeId: "Pergunta",
      imageSrc: "Imagem",
      audioSrc: "Áudio",
    },
  },
};

const ra = {
  action: { edit: "Editar", delete: "Excluir" },
  page: {
    edit: "%{name}: %{recordRepresentation}",
    show: "%{name}: %{recordRepresentation}",
  },
};

const messages = merge(
  merge(
    englishMessages as unknown as Messages,
    portugueseMessages as unknown as Messages,
  ),
  { resources, ra },
);

export const i18nProvider = polyglotI18nProvider(
  () => messages as TranslationMessages,
  "pt-BR",
  {
    allowMissing: true,
  },
);
