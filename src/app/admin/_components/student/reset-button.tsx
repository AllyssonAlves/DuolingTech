import { useState } from "react";
import {
  Button,
  Confirm,
  useNotify,
  useRecordContext,
  useRefresh,
} from "react-admin";

import { resetProgress } from "../../data-provider";

export const ResetStudentButton = () => {
  const student = useRecordContext();
  const notify = useNotify();
  const refresh = useRefresh();
  const [open, setOpen] = useState(false);
  const [pending, setPending] = useState(false);

  if (!student?.enrolled) return null;

  const onConfirm = async () => {
    setPending(true);
    try {
      await resetProgress(student.id);
      notify("Progresso zerado", { type: "success" });
      refresh();
    } catch {
      notify("Não foi possível zerar o progresso", { type: "error" });
    } finally {
      setPending(false);
      setOpen(false);
    }
  };

  return (
    <>
      <Button label="Zerar progresso" onClick={() => setOpen(true)} />
      <Confirm
        isOpen={open}
        loading={pending}
        title="Zerar progresso"
        content={`${student.name} vai voltar ao início de todos os cursos, com 0 pontos e 5 corações. A conta continua existindo. Isso não pode ser desfeito.`}
        onConfirm={onConfirm}
        onClose={() => setOpen(false)}
      />
    </>
  );
};
