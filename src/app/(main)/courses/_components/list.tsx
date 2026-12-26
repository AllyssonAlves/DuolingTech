"use client";

import { courses, userProgress } from "@/db/schema";
import { Card } from "./card";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { upsertUserProgress } from "@/actions/user-progress";
import { toast } from "sonner";

type Props = {
  courses: (typeof courses.$inferSelect)[];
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
      .then(() => router.push("/learn"))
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
          active={course.id === activreCourseId}
        />
      ))}
    </div>
  );
};
