"use client";

import { POINTS_PER_ANSWER } from "@/constants";
import {
  challengeOptions,
  challenges,
  lessons,
  userSubscription,
} from "@/db/schema";
import { useState } from "react";
import { BookOpen } from "lucide-react";
import { Header } from "./header";
import { CodeBlock } from "./code-block";
import { QuestionBubble } from "./question-bubble";
import { Challenge } from "./challenge";
import { Footer } from "./footer";
import { upsertChallengeProgress } from "@/actions/challenge-progress";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import Confetti from "react-confetti";
import { reduceHearts } from "@/actions/user-progress";
import { useAudio, useWindowSize, useMount } from "react-use";
import Image from "next/image";
import { ResultCard } from "./result-card";
import { StudyNotes } from "./study-notes";
import { useHeartsModal } from "@/store/use-hearts-modal";
import { usePracticeModal } from "@/store/use-practice-modal";

type Props = {
  title: string;
  summary: string | null;
  initialPercentage: number;
  initialHearts: number;
  initialLessonId: number;
  initialLessonChallenges: (typeof challenges.$inferSelect & {
    completed: boolean;
    challengeOptions: (typeof challengeOptions.$inferSelect)[];
  })[];
  userSubscription:
    | (typeof userSubscription.$inferSelect & {
        isActive: boolean;
      })
    | null;
};
export const Quiz = ({
  title: lessonTitle,
  summary,
  initialPercentage,
  initialHearts,
  initialLessonChallenges,
  initialLessonId,
  userSubscription,
}: Props) => {
  const { open: openHeartsModal } = useHeartsModal();
  const { open: openPracticeModal } = usePracticeModal();

  useMount(() => {
    if (initialPercentage === 100) {
      openPracticeModal();
    }
  });

  const { width, height } = useWindowSize();

  const router = useRouter();

  const [correctAudio, _c, correctControl] = useAudio({ src: "/correct.wav" });
  const [incorrectAudio, _i, incorrectControl] = useAudio({
    src: "/incorrect.wav",
  });
  const [finishAudio] = useAudio({ src: "/finish.mp3", autoPlay: true });

  // Tracks only the answer request, so a slow page refresh never locks the button
  const [isPending, setIsPending] = useState(false);
  const [lessonId] = useState(initialLessonId);
  const [notes] = useState(() =>
    (summary ?? "").split("\n").filter((note) => note.trim()),
  );
  // The notes open first and can be read again at any question
  const [isStudying, setIsStudying] = useState(notes.length > 0);
  const [hearts, setHearts] = useState(initialHearts);
  const [percentage, setPercentage] = useState(() => {
    return initialPercentage === 100 ? 0 : initialPercentage;
  });
  const [status, setStatus] = useState<"none" | "wrong" | "correct">("none");
  const [challenges] = useState(initialLessonChallenges);
  const [activeIndex, setActiveIndex] = useState(() => {
    const uncompletedIndex = challenges.findIndex(
      (challenge) => !challenge.completed,
    );
    return uncompletedIndex === -1 ? 0 : uncompletedIndex;
  });

  const [selectedOption, setSelectedOption] = useState<number>();

  // Questions already answered before give no new XP
  const earned =
    challenges.filter((item) => !item.completed).length * POINTS_PER_ANSWER;

  const challenge = challenges[activeIndex];
  const options = challenge?.challengeOptions ?? [];

  const onNext = () => {
    setActiveIndex((current) => current + 1);
  };

  const onSelect = (id: number) => {
    if (status !== "none") return;

    setSelectedOption(id);
  };

  // The teacher closed the course while the lesson was open
  const onLocked = () => {
    toast.error("Este curso está bloqueado para você.");
    router.push("/courses");
  };

  const onContinue = () => {
    if (!selectedOption || isPending) return;

    if (status === "wrong") {
      setStatus("none");
      setSelectedOption(undefined);
      return;
    }

    if (status === "correct") {
      onNext();
      setStatus("none");
      setSelectedOption(undefined);
      return;
    }

    const correctOption = options.find((option) => option.correct);

    if (!correctOption) return;

    setIsPending(true);

    if (correctOption.id === selectedOption) {
      upsertChallengeProgress(challenge.id)
        .then((response) => {
          if (response?.error === "hearts") {
            openHeartsModal();
            return;
          }

          if (response?.error === "locked") return onLocked();

          correctControl.play();
          setStatus("correct");
          setPercentage((prev) => prev + 100 / challenges.length);

          // This is a practise
          if (initialPercentage === 100) {
            setHearts((prev) => Math.min(prev + 1, 5));
          }
        })
        .catch(() => toast.error("Algo deu errado. Tente de novo."))
        .finally(() => setIsPending(false));
    } else {
      reduceHearts(challenge.id)
        .then((response) => {
          if (response?.error === "hearts") {
            openHeartsModal();
            return;
          }

          if (response?.error === "locked") return onLocked();

          incorrectControl.play();
          setStatus("wrong");

          if (!response?.error) {
            setHearts((prev) => Math.max(prev - 1, 0));
          }
        })
        .catch(() => toast.error("Algo deu errado. Tente de novo."))
        .finally(() => setIsPending(false));
    }
  };

  if (!challenge) {
    return (
      <>
        {finishAudio}
        <Confetti
          width={width}
          height={height}
          recycle={false}
          numberOfPieces={500}
          tweenDuration={1000}
        />
        {correctAudio}
        {incorrectAudio}
        <div
          className="mx-auto flex h-full max-w-lg flex-col items-center
         justify-center gap-y-4 text-center lg:gap-y-8"
        >
          <Image
            src="/finish.svg"
            alt=""
            height={100}
            width={100}
            className="hidden lg:block"
          />
          <Image
            src="/finish.svg"
            alt=""
            height={50}
            width={50}
            className="block lg:hidden"
          />
          <h1 className="text-xl font-bold text-neutral-700 lg:text-3xl">
            Parabéns! <br /> Você concluiu a lição.
          </h1>
          <div className="flex w-full items-center gap-x-4">
            <ResultCard variant="points" value={earned} />
            <ResultCard variant="hearts" value={hearts} />
          </div>
        </div>
        <Footer
          lessonId={lessonId}
          status="completed"
          onCheck={() => router.push("/learn")}
        />
      </>
    );
  }

  if (isStudying) {
    return (
      <StudyNotes
        title={lessonTitle}
        notes={notes}
        questions={challenges.length}
        started={activeIndex > 0}
        onStart={() => setIsStudying(false)}
      />
    );
  }

  // The first line is the question. Any other line is code
  const [question, ...codeLines] = challenge.question.split("\n");
  const title =
    challenge.type === "ASSIST" ? "Escolha a resposta correta" : question;

  return (
    <>
      <Header
        hearts={hearts}
        percentage={percentage}
        hasActiveSubscription={!!userSubscription?.isActive}
      />
      <div className="flex-1">
        <div className="flex h-full items-center justify-center">
          <div className="flex w-full flex-col gap-y-2 px-6 py-4 lg:min-h-[350px] lg:w-[600px] lg:px-0">
            <div className="flex items-center justify-between gap-x-4 text-sm font-bold text-neutral-500">
              <span>
                Questão {activeIndex + 1} de {challenges.length}
              </span>
              {notes.length > 0 && (
                <button
                  type="button"
                  onClick={() => setIsStudying(true)}
                  className="flex items-center rounded-lg px-2 py-1 text-sky-600 hover:bg-sky-50"
                >
                  <BookOpen className="mr-2 h-4 w-4" />
                  Ver resumo
                </button>
              )}
            </div>
            <h1 className="text-center text-lg font-bold text-neutral-700 lg:text-start lg:text-3xl">
              {title}
            </h1>
            <div>
              {challenge.type === "ASSIST" && (
                <QuestionBubble question={question} />
              )}
              {codeLines.length > 0 && (
                <CodeBlock code={codeLines.join("\n")} />
              )}
              <Challenge
                options={options}
                onSelect={onSelect}
                status={status}
                selectedOption={selectedOption}
                disabled={isPending}
                type={challenge.type}
              />
            </div>
          </div>
        </div>
      </div>
      <Footer
        disabled={isPending || !selectedOption}
        status={status}
        onCheck={onContinue}
      />
    </>
  );
};
