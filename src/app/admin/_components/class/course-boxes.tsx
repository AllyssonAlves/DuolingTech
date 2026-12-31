import { Button, CheckboxGroupInput, useGetList } from "react-admin";
import { useFormContext } from "react-hook-form";

export const CourseBoxes = () => {
  const { setValue } = useFormContext();
  const { data = [] } = useGetList("courses", {
    pagination: { page: 1, perPage: 10_000 },
    sort: { field: "id", order: "ASC" },
  });

  const mark = (ids: unknown[]) =>
    setValue("courseIds", ids, { shouldDirty: true });

  return (
    <>
      <CheckboxGroupInput
        source="courseIds"
        choices={data}
        optionText="title"
        row={false}
        helperText="O que não estiver marcado fica bloqueado para a turma"
      />
      <div style={{ display: "flex", gap: 8 }}>
        <Button
          label="Marcar todos"
          onClick={() => mark(data.map((course) => course.id))}
        />
        <Button label="Desmarcar todos" onClick={() => mark([])} />
      </div>
    </>
  );
};
