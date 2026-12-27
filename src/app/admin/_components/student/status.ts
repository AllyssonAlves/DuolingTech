export const statusChoices = [
  { id: "active", name: "Ativo" },
  { id: "pending", name: "Aguardando 1º acesso" },
  { id: "blocked", name: "Bloqueado" },
];

export const statusLabel = (status: string) =>
  statusChoices.find((choice) => choice.id === status)?.name ?? status;
