// Site name shown on every page
export const SITE_NAME = "DuolingoTech";

// Every activity has 10 questions, so it is worth 100 XP
export const POINTS_PER_ANSWER = 10;

export const POINTS_TO_REFILL = 50;

export const quests = [100, 500, 1000, 2500, 5000, 10_000].map((value) => ({
  title: `Ganhe ${value.toLocaleString("pt-BR", { useGrouping: "always" })} XP`,
  value,
}));
