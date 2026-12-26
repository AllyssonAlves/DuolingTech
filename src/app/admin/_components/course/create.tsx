import { Create, required, SimpleForm, TextInput } from "react-admin";

export const CourseCreate = () => {
  return (
    <Create>
      <SimpleForm>
        <TextInput source="title" validate={[required()]} />
        <TextInput source="imageSrc" validate={[required()]} />
      </SimpleForm>
    </Create>
  );
};
