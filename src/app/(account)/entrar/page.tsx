import type { Metadata } from "next";
import { redirect } from "next/navigation";

import { signIn } from "@/actions/session";
import { SITE_NAME } from "@/constants";
import { getSignedInStudent } from "@/lib/auth";
import { AccountForm } from "../_components/account-form";

export const metadata: Metadata = {
  title: `${SITE_NAME} | Entrar`,
};

const SignInPage = async () => {
  const student = await getSignedInStudent();

  if (student && !student.blocked) {
    redirect(student.mustChangePassword ? "/trocar-senha" : "/learn");
  }

  return (
    <>
      <h1 className="mb-6 text-center text-2xl font-bold text-neutral-700">
        Entre na sua conta
      </h1>
      <AccountForm
        action={signIn}
        submitLabel="Entrar"
        pendingLabel="Entrando..."
        fields={[
          {
            name: "email",
            label: "E-mail da escola",
            type: "email",
            autoComplete: "username",
          },
          {
            name: "password",
            label: "Senha da plataforma",
            type: "password",
            autoComplete: "current-password",
            hint: "Não é a senha do Gmail. No primeiro acesso, use a que o professor entregou.",
          },
        ]}
      />
      <p className="mt-6 text-center text-sm text-muted-foreground">
        Esqueceu a senha? Peça uma nova ao professor.
      </p>
    </>
  );
};

export default SignInPage;
