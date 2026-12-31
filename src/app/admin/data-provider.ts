import simpleRestProvider from "ra-data-simple-rest";
import { DataProvider, fetchUtils, RaRecord } from "react-admin";

const API = "/api";
const base = simpleRestProvider(API);

const compare = (a: unknown, b: unknown) => {
  if (a === b) return 0;
  if (a === null || a === undefined) return 1;
  if (b === null || b === undefined) return -1;
  if (typeof a === "number" && typeof b === "number") return a - b;
  return String(a).localeCompare(String(b), "pt-BR", { numeric: true });
};

// "Informática" is found by typing "informatica"
const normalize = (value: unknown) =>
  String(value)
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();

const matches = (record: RaRecord, filter: Record<string, unknown>) =>
  Object.entries(filter).every(([key, wanted]) => {
    if (wanted === undefined || wanted === null || wanted === "") return true;
    if (key === "q") {
      return Object.values(record).some(
        (value) =>
          typeof value !== "object" &&
          normalize(value).includes(normalize(wanted)),
      );
    }
    return Array.isArray(wanted)
      ? wanted.includes(record[key])
      : record[key] === wanted;
  });

// The API returns whole lists, so search, sorting and pages happen here
export const dataProvider: DataProvider = {
  ...base,
  getList: async (resource, { pagination, sort, filter }) => {
    const { json } = await fetchUtils.fetchJson(`${API}/${resource}`);
    const records = (json as RaRecord[]).filter((r) => matches(r, filter));

    if (sort) {
      const direction = sort.order === "DESC" ? -1 : 1;
      records.sort((a, b) => direction * compare(a[sort.field], b[sort.field]));
    }

    const { page, perPage } = pagination ?? { page: 1, perPage: 25 };

    return {
      data: records.slice((page - 1) * perPage, page * perPage) as never[],
      total: records.length,
    };
  },
};

const post = (path: string, body?: unknown) =>
  fetchUtils.fetchJson(`${API}/students${path}`, {
    method: "POST",
    body: body ? JSON.stringify(body) : undefined,
  });

const studentPath = (id: RaRecord["id"]) => `/${encodeURIComponent(id)}`;

export const resetProgress = (id: RaRecord["id"]) =>
  post(`${studentPath(id)}/reset`);

export const resetPassword = async (id: RaRecord["id"]): Promise<string> =>
  (await post(`${studentPath(id)}/password`)).json.password;

export type CreatedStudent = {
  name: string;
  email: string;
  password?: string;
  error?: string;
};

export const createStudents = async (
  className: string,
  students: { name: string; email: string }[],
): Promise<CreatedStudent[]> => (await post("", { className, students })).json;

export const setClassCourse = (
  classId: RaRecord["id"],
  courseId: RaRecord["id"],
  allowed: boolean,
) =>
  fetchUtils.fetchJson(`${API}/classes/${classId}/courses/${courseId}`, {
    method: "PUT",
    body: JSON.stringify({ allowed }),
  });
