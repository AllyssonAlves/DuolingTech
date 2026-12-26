import Image from "next/image";

const topics = [
  { label: "Computador", iconSrc: "/informatica/monitor.svg" },
  { label: "Sistema", iconSrc: "/informatica/sistema.svg" },
  { label: "Arquivos", iconSrc: "/informatica/pasta.svg" },
  { label: "Internet", iconSrc: "/informatica/internet.svg" },
  { label: "Segurança", iconSrc: "/informatica/seguranca.svg" },
];

export const Footer = () => {
  return (
    <footer className="hidden h-20 w-full border-t-2 border-slate-200 p-2 lg:block">
      <ul className="mx-auto flex h-full max-w-screen-lg items-center justify-evenly">
        {topics.map((topic) => (
          <li
            key={topic.label}
            className="flex items-center gap-x-3 text-sm font-bold uppercase tracking-wide text-slate-500"
          >
            <Image src={topic.iconSrc} alt="" height={32} width={32} />
            {topic.label}
          </li>
        ))}
      </ul>
    </footer>
  );
};
