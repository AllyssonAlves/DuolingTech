// A cell starting with these characters would run as a formula in a spreadsheet
const cell = (value: string) => {
  const safe = /^[=+\-@\t\r]/.test(value) ? `'${value}` : value;
  return `"${safe.replace(/"/g, '""')}"`;
};

export const downloadCsv = (name: string, rows: string[][]) => {
  // Semicolons and the BOM make Excel in Portuguese open it correctly
  const content =
    "\uFEFF" + rows.map((r) => r.map(cell).join(";")).join("\r\n");
  const url = URL.createObjectURL(
    new Blob([content], { type: "text/csv;charset=utf-8" }),
  );
  const link = document.createElement("a");

  link.href = url;
  link.download = `${name.replace(/[^\p{L}\d.-]+/gu, "-")}.csv`;
  link.click();
  URL.revokeObjectURL(url);
};
