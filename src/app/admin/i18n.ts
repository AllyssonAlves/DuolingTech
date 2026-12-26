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
  courses: {
    name: "Curso |||| Cursos",
    fields: { title: "Título", imageSrc: "Imagem" },
  },
  units: {
    name: "Unidade |||| Unidades",
    fields: {
      title: "Título",
      description: "Descrição",
      courseId: "Curso",
      order: "Ordem",
    },
  },
  lessons: {
    name: "Lição |||| Lições",
    fields: { title: "Título", unitId: "Unidade", order: "Ordem" },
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

const messages = merge(
  merge(
    englishMessages as unknown as Messages,
    portugueseMessages as unknown as Messages,
  ),
  { resources },
);

export const i18nProvider = polyglotI18nProvider(
  () => messages as TranslationMessages,
  "pt-BR",
  {
    allowMissing: true,
  },
);
