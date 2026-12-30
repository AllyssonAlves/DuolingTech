import {
  BooleanInput,
  Create,
  ReferenceInput,
  required,
  SimpleForm,
  TextInput,
} from "react-admin";

export const ChallengeOptionCreate = () => {
  return (
    <Create>
      <SimpleForm>
        <TextInput source="text" validate={[required()]} multiline fullWidth />
        <BooleanInput source="correct" />
        <ReferenceInput source="challengeId" reference="challenges" />
        <TextInput source="imageSrc" />
        <TextInput source="audioSrc" />
      </SimpleForm>
    </Create>
  );
};
