import {
  Edit,
  email,
  FormDataConsumer,
  maxLength,
  maxValue,
  minValue,
  NumberInput,
  required,
  SaveButton,
  SelectInput,
  SimpleForm,
  TextInput,
  Toolbar,
} from "react-admin";

import { ClassInput } from "./class-input";
import { CourseRules } from "./course-rules";
import { DeleteStudentButton } from "./delete-button";

const accessChoices = [
  { id: "active", name: "Liberado" },
  { id: "blocked", name: "Bloqueado" },
];

const EditToolbar = () => (
  <Toolbar sx={{ justifyContent: "space-between" }}>
    <SaveButton />
    <DeleteStudentButton />
  </Toolbar>
);

export const StudentEdit = () => {
  return (
    <Edit mutationMode="pessimistic" redirect="show">
      <SimpleForm toolbar={<EditToolbar />}>
        <TextInput source="name" validate={[required(), maxLength(80)]} />
        <TextInput source="email" validate={[required(), email()]} />
        <ClassInput />
        <SelectInput
          source="status"
          label="Acesso"
          choices={accessChoices}
          // Someone who never signed in is also allowed in
          format={(status) => (status === "blocked" ? "blocked" : "active")}
          validate={required()}
        />
        <FormDataConsumer>
          {({ formData }) =>
            formData.enrolled && (
              <>
                <NumberInput
                  source="points"
                  step={1}
                  validate={[required(), minValue(0)]}
                />
                <NumberInput
                  source="hearts"
                  step={1}
                  validate={[required(), minValue(0), maxValue(5)]}
                />
              </>
            )
          }
        </FormDataConsumer>
        <CourseRules />
      </SimpleForm>
    </Edit>
  );
};
