type Props = {
  code: string;
};

export const CodeBlock = ({ code }: Props) => {
  return (
    <pre
      tabIndex={0}
      aria-label="Código da questão"
      className="my-4 overflow-x-auto rounded-xl bg-slate-800 p-4 font-mono text-sm leading-relaxed text-slate-50 lg:text-base"
    >
      <code>{code}</code>
    </pre>
  );
};
