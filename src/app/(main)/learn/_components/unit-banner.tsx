import { Button } from "@/components/ui/button";
import { Check, ChevronDown, NotebookText } from "lucide-react";
import Link from "next/link";

type Props = {
  title: string;
  description: string;
  goal: string | null;
  lessons: {
    id: number;
    title: string;
    completed: boolean;
    questions: number;
  }[];
};

export const UnitBanner = ({ title, description, goal, lessons }: Props) => {
  const completed = lessons.filter((lesson) => lesson.completed).length;
  const questions = lessons.reduce((sum, lesson) => sum + lesson.questions, 0);

  return (
    <div className="w-full rounded-xl bg-green-500 p-5 text-white">
      <div className="flex items-center justify-between gap-x-4">
        <div className="space-y-2.5">
          <h3 className="text-2xl font-bold">{title}</h3>
          <p className="text-lg">{description}</p>
        </div>
        <Link href="/lesson">
          <Button
            size="lg"
            variant="secondary"
            className="hidden border-2 border-b-4 active:border-b-2 xl:flex"
          >
            <NotebookText className="mr-2" />
            Continuar
          </Button>
        </Link>
      </div>
      {goal && <p className="mt-3 leading-relaxed">{goal}</p>}
      {lessons.length > 0 && (
        <details className="group mt-4 rounded-lg bg-white text-neutral-700">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-x-4 rounded-lg px-4 py-3 font-bold [&::-webkit-details-marker]:hidden">
            <span>
              {completed} de {lessons.length} atividades concluídas, {questions}{" "}
              questões
            </span>
            <ChevronDown className="h-5 w-5 shrink-0 transition-transform group-open:rotate-180" />
          </summary>
          <ol className="border-t-2 px-4 py-2">
            {lessons.map((lesson, index) => (
              <li
                key={lesson.id}
                className="flex items-center justify-between gap-x-4 py-2"
              >
                <span>
                  {index + 1}. {lesson.title}
                </span>
                {lesson.completed ? (
                  <Check
                    aria-label="Concluída"
                    className="h-5 w-5 shrink-0 stroke-[3] text-green-600"
                  />
                ) : (
                  <span className="shrink-0 text-sm text-neutral-500">
                    {lesson.questions} questões
                  </span>
                )}
              </li>
            ))}
          </ol>
        </details>
      )}
    </div>
  );
};
