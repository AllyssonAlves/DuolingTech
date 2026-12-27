import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";

import { changePassword } from "@/actions/session";
import { SITE_NAME } from "@/constants";
import { getSignedInStudent } from "@/lib/auth";
import { MIN_PASSWORD_LENGTH } from "@/lib/passwords";
import { AccountForm } from "../_components/account-form";

export const metadata: Metadata = {
  title: `${SITE_NAME} | Trocar senha`,
};

const ChangePasswordPage = async () => {
  const student = await getSignedInStudent();

  if (!student || student.blocked) redirect("/entrar");

  const isFirstAccess = student.mustChangePassword;

  return (
    <>
      <h1 className="text-center text-2xl font-bold text-neutral-700">
        {isFirstAccess ? "Crie a sua senha" : "Trocar senha"}
      </h1>
      <p className="mb-6 mt-2 text-center text-muted-foreground">
        {isFirstAccess
          ? "A senha que você recebeu era provisória. Daqui em diante, use a sua."
          : "Ao trocar, você sai dos outros aparelhos em que estiver conectado."}
      </p>
      <AccountForm
        action={changePassword}
        submitLabel="Salvar senha"
        pendingLabel="Salvando..."
        fields={[
          ...(isFirstAccess
            ? []
            : [
                {
                  name: "current",
                  label: "Senha atual",
                  type: "password" as const,
                  autoComplete: "current-password",
                },
              ]),
          {
            name: "password",
            label: "Nova senha",
            type: "password",
            autoComplete: "new-password",
            hint: `Pelo menos ${MIN_PASSWORD_LENGTH} caracteres. Não use a mesma do Gmail.`,
          },
          {
            name: "confirmation",
            label: "Repita a nova senha",
            type: "password",
            autoComplete: "new-password",
          },
        ]}
      />
      {!isFirstAccess && (
        <Link
          href="/learn"
          className="mt-6 text-center font-semibold text-sky-600"
        >
          Voltar para as lições
        </Link>
      )}
    </>
  );
};

export default ChangePasswordPage;
