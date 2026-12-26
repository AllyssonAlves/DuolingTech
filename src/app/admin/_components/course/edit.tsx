import { Edit, required, SimpleForm, TextInput } from "react-admin";

export const CourseEdit = () => {
  return (
    <Edit>
      <SimpleForm>
        <TextInput source="id" validate={[required()]} />
        <TextInput source="title" validate={[required()]} />
        <TextInput source="imageSrc" validate={[required()]} />
      </SimpleForm>
    </Edit>
  );
};
