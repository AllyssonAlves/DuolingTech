import { useState } from "react";
import {
  Button,
  Confirm,
  useNotify,
  useRecordContext,
  useRefresh,
} from "react-admin";

import { resetPassword } from "../../data-provider";

export const PasswordButton = () => {
  const student = useRecordContext();
  const notify = useNotify();
  const refresh = useRefresh();
  const [open, setOpen] = useState(false);
  const [pending, setPending] = useState(false);
  const [password, setPassword] = useState<string>();

  if (!student) return null;

  const close = () => {
    setOpen(false);
    if (password) refresh();
    setPassword(undefined);
  };

  const onConfirm = async () => {
    if (password) return close();

    setPending(true);
    try {
      setPassword(await resetPassword(student.id));
    } catch {
      notify("Não foi possível gerar a senha", { type: "error" });
      setOpen(false);
    } finally {
      setPending(false);
    }
  };

  return (
    <>
      <Button label="Gerar nova senha" onClick={() => setOpen(true)} />
      <Confirm
        isOpen={open}
        loading={pending}
        title={password ? "Senha provisória" : "Gerar nova senha"}
        content={
          password ? (
            <>
              Entregue esta senha a {student.name}. Ela não aparece de novo:
              <br />
              <strong
                style={{
                  display: "block",
                  marginTop: 12,
                  fontFamily: "monospace",
                  fontSize: 24,
                }}
              >
                {password}
              </strong>
            </>
          ) : (
            `A senha atual de ${student.name} deixa de funcionar, e a conta sai de todos os aparelhos. O progresso continua.`
          )
        }
        confirm={password ? "Já anotei" : "Gerar senha"}
        onConfirm={onConfirm}
        onClose={close}
      />
    </>
  );
};
