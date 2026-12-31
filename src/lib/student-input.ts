const EMAIL = /^[^\s@<>;,]+@[^\s@<>;,]+\.[^\s@<>;,]+$/;

const clean = (value: unknown) =>
  typeof value === "string" ? value.trim().replace(/\s+/g, " ") : "";

export const cleanName = (value: unknown) => {
  const name = clean(value);
  return name && name.length <= 80 ? name : null;
};

export const cleanEmail = (value: unknown) => {
  const email = clean(value).toLowerCase();
  return email.length <= 254 && EMAIL.test(email) ? email : null;
};

export const cleanClassName = (value: unknown) =>
  clean(value).slice(0, 40) || null;

const isId = (value: unknown): value is number =>
  Number.isInteger(value) && Number(value) > 0;

export const cleanIds = (value: unknown) =>
  Array.isArray(value) ? [...new Set(value.filter(isId))] : [];

// { "12": "allow", "13": "block" }. Any other value means "follow the class"
export type CourseRules = Record<string, "allow" | "block">;

export const cleanCourseRules = (value: unknown): CourseRules | undefined => {
  if (!value || typeof value !== "object" || Array.isArray(value)) return;

  return Object.fromEntries(
    Object.entries(value).filter(
      ([id, rule]) =>
        isId(Number(id)) && (rule === "allow" || rule === "block"),
    ),
  );
};

export type ParsedLine = { line: number; name: string; email: string };

// Accepts rows pasted from a spreadsheet, or typed with a comma or semicolon,
// with the name and the e-mail in any order
export const parseStudentList = (text: string) => {
  const students: ParsedLine[] = [];
  const problems: { line: number; text: string; reason: string }[] = [];
  const seen = new Set<string>();

  text.split(/\r?\n/).forEach((raw, i) => {
    if (!raw.trim()) return;

    const parts = raw.split(/[\t;,<>]+|\s+(?=\S+@)/).map((p) => p.trim());
    const email = parts.map(cleanEmail).find(Boolean);
    const name = cleanName(
      parts.filter((p) => p && !p.includes("@")).join(" "),
    );
    const add = (reason: string) =>
      problems.push({ line: i + 1, text: raw.trim(), reason });

    if (!email) {
      // The first row of a spreadsheet is usually its header
      if (i === 0 && /nome|e-?mail/i.test(raw) && !raw.includes("@")) return;
      add("não achei o e-mail");
    } else if (!name) add("falta o nome");
    else if (seen.has(email)) add("e-mail repetido na lista");
    else {
      seen.add(email);
      students.push({ line: i + 1, name, email });
    }
  });

  return { students, problems };
};
