import {
  Edit,
  FormDataConsumer,
  maxLength,
  maxValue,
  minValue,
  NumberInput,
  required,
  SaveButton,
  SimpleForm,
  TextInput,
  Toolbar,
} from "react-admin";

import { DeleteStudentButton } from "./delete-button";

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
        <TextInput source="email" disabled />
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
      </SimpleForm>
    </Edit>
  );
};
