import {
  Edit,
  NumberInput,
  ReferenceInput,
  required,
  SimpleForm,
  TextInput,
} from "react-admin";

export const UnitEdit = () => {
  return (
    <Edit>
      <SimpleForm>
        <NumberInput source="id" validate={[required()]} />
        <TextInput source="title" validate={[required()]} />
        <TextInput source="description" validate={[required()]} />
        <TextInput source="goal" multiline fullWidth />
        <ReferenceInput source="courseId" reference="courses" />
        <NumberInput source="order" validate={[required()]} />
      </SimpleForm>
    </Edit>
  );
};
