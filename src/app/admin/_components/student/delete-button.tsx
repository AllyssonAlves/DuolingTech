import { DeleteWithConfirmButton, useRecordContext } from "react-admin";

export const DeleteStudentButton = () => {
  const student = useRecordContext();

  if (!student || student.isAdmin) return null;

  return (
    <DeleteWithConfirmButton
      mutationMode="pessimistic"
      confirmTitle="Excluir aluno"
      confirmContent={`${student.name} vai perder a conta e todo o progresso. Isso não pode ser desfeito.`}
    />
  );
};
