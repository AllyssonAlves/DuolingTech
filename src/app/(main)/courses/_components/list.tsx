"use client";

import { courses, userProgress } from "@/db/schema";
import { Card } from "./card";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { upsertUserProgress } from "@/actions/user-progress";
import { toast } from "sonner";

type Props = {
  courses: (typeof courses.$inferSelect & { locked: boolean })[];
  activreCourseId?: typeof userProgress.$inferSelect.activeCourseId;
};

export const List = ({ courses, activreCourseId }: Props) => {
  const router = useRouter();
  const [pending, setPending] = useState(false);

  const onClick = (id: number) => {
    if (pending) return;

    if (id === activreCourseId) {
      return router.push("/learn");
    }

    setPending(true);
    upsertUserProgress(id)
      .then((response) => {
        if (response?.error === "locked") {
          toast.error("Este curso está bloqueado para você.");
          router.refresh();
          return;
        }
        router.push("/learn");
      })
      .catch(() => toast.error("Algo deu errado. Tente de novo."))
      .finally(() => setPending(false));
  };

  return (
    <div className="grid grid-cols-2 gap-4 pt-6 lg:grid-cols-[repeat(auto-fill,minmax(210px,1fr))]">
      {courses.map((course) => (
        <Card
          key={course.id}
          id={course.id}
          imageSrc={course.imageSrc}
          onClick={onClick}
          title={course.title}
          disabled={pending}
          locked={course.locked}
          active={course.id === activreCourseId}
        />
      ))}
    </div>
  );
};
