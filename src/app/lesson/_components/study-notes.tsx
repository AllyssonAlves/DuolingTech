import Link from "next/link";
import { X } from "lucide-react";
import { Button } from "@/components/ui/button";

type Props = {
  title: string;
  notes: string[];
  questions: number;
  started: boolean;
  onStart: () => void;
};

export const StudyNotes = ({
  title,
  notes,
  questions,
  started,
  onStart,
}: Props) => {
  return (
    <>
      <div className="flex-1 overflow-y-auto">
        <div className="mx-auto w-full max-w-[640px] px-6 py-6 lg:py-12">
          <Link
            href="/learn"
            aria-label="Voltar para a trilha"
            className="inline-block text-slate-500 hover:opacity-75"
          >
            <X />
          </Link>
          <h1 className="mt-6 text-2xl font-bold text-neutral-700 lg:text-3xl">
            {title}
          </h1>
          <p className="mt-2 text-neutral-500">
            Leia o resumo antes de começar. São {questions} questões e até{" "}
            {questions * 10} pontos.
          </p>
          <ul className="mt-6 space-y-4 rounded-xl border-2 p-5">
            {notes.map((note) => (
              <li
                key={note}
                className="flex gap-x-3 text-base leading-relaxed text-neutral-700 lg:text-lg"
              >
                <span
                  aria-hidden
                  className="mt-2.5 h-2 w-2 shrink-0 rounded-full bg-green-500"
                />
                <span className="min-w-0 break-words">{note}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <footer className="border-t-2">
        <div className="mx-auto flex max-w-[640px] justify-end px-6 py-6">
          <Button
            size="lg"
            variant="secondary"
            className="w-full sm:w-auto"
            onClick={onStart}
          >
            {started ? "Voltar às questões" : "Começar"}
          </Button>
        </div>
      </footer>
    </>
  );
};
