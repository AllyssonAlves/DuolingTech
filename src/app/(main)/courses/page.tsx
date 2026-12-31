import { SITE_NAME } from "@/constants";
import { getCourses, getUserProgress } from "@/db/queries";
import { List } from "./_components/list";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: `${SITE_NAME} | Cursos`,
  description: "Escolha um curso de tecnologia e comece a aprender hoje.",
};

const CoursesPage = async () => {
  const coursesData = getCourses();
  const userProgressData = getUserProgress();

  const [courses, userProgress] = await Promise.all([
    coursesData,
    userProgressData,
  ]);

  return (
    <div className="mx-auto h-full max-w-[912px] px-3">
      <h1 className="text-2xl font-bold text-neutral-700">Cursos</h1>
      {courses.length > 0 && courses.every((course) => course.locked) && (
        <p className="mt-2 text-neutral-600">
          Nenhum curso foi liberado para você ainda. Fale com o seu professor.
        </p>
      )}
      <List courses={courses} activreCourseId={userProgress?.activeCourseId} />
    </div>
  );
};

export default CoursesPage;
