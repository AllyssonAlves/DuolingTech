import {
  Edit,
  NumberInput,
  ReferenceInput,
  required,
  SelectInput,
  SimpleForm,
  TextInput,
} from "react-admin";

export const ChallengeEdit = () => {
  return (
    <Edit>
      <SimpleForm>
        <TextInput
          source="question"
          validate={[required()]}
          multiline
          fullWidth
        />
        <SelectInput
          source="type"
          choices={[
            {
              id: "SELECT",
              name: "Cartões (respostas curtas)",
            },
            {
              id: "ASSIST",
              name: "Lista (respostas longas)",
            },
          ]}
          validate={[required()]}
        />
        <ReferenceInput source="lessonId" reference="lessons" />
        <NumberInput source="order" validate={[required()]} />
      </SimpleForm>
    </Edit>
  );
};
