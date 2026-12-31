import { SelectInput, useGetList } from "react-admin";

export const ClassInput = () => {
  const { data = [] } = useGetList("classes", {
    pagination: { page: 1, perPage: 10_000 },
    sort: { field: "name", order: "ASC" },
  });

  return (
    <SelectInput
      source="className"
      choices={data.map(({ name }) => ({ id: name, name }))}
      emptyText="Sem turma"
      parse={(value) => value || null}
      helperText="Para uma turma nova, use o menu Turmas"
    />
  );
};
