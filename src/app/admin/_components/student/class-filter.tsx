import { SelectInput, SelectInputProps, useGetList } from "react-admin";

// Lists only the classes that exist, taken from the students themselves
export const ClassFilter = (props: Omit<SelectInputProps, "choices">) => {
  const { data = [] } = useGetList("students", {
    pagination: { page: 1, perPage: 10_000 },
    sort: { field: "className", order: "ASC" },
  });
  const names = [...new Set(data.map((s) => s.className).filter(Boolean))];

  return (
    <SelectInput
      {...props}
      emptyText="Todas"
      choices={names.map((name) => ({ id: name, name }))}
    />
  );
};
