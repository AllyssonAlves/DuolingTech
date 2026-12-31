import {
  Create,
  maxLength,
  required,
  SimpleForm,
  TextInput,
} from "react-admin";

import { CourseBoxes } from "./course-boxes";

export const ClassCreate = () => (
  <Create redirect="list" title="Criar turma">
    <SimpleForm defaultValues={{ courseIds: [] }}>
      <TextInput
        source="name"
        validate={[required(), maxLength(40)]}
        placeholder="DDS 2027.1"
      />
      <CourseBoxes />
    </SimpleForm>
  </Create>
);
