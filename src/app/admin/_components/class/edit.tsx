import {
  DeleteWithConfirmButton,
  Edit,
  maxLength,
  required,
  SaveButton,
  SimpleForm,
  TextInput,
  Toolbar,
  useRecordContext,
} from "react-admin";

import { CourseBoxes } from "./course-boxes";

const EditToolbar = () => {
  const record = useRecordContext();

  return (
    <Toolbar sx={{ justifyContent: "space-between" }}>
      <SaveButton />
      {record?.students === 0 && (
        <DeleteWithConfirmButton
          mutationMode="pessimistic"
          confirmTitle="Excluir turma"
          confirmContent={`A turma ${record.name} será excluída. Isso não pode ser desfeito.`}
        />
      )}
    </Toolbar>
  );
};

export const ClassEdit = () => (
  <Edit mutationMode="pessimistic" redirect="list">
    <SimpleForm toolbar={<EditToolbar />}>
      <TextInput
        source="name"
        validate={[required(), maxLength(40)]}
        helperText="Ao trocar o nome, os alunos continuam na turma"
      />
      <CourseBoxes />
    </SimpleForm>
  </Edit>
);
