import { getLesson } from "@/db/queries";
import { redirect } from "next/navigation";

// Opens the current lesson at its own address. Staying here would send the
// student away right after the last answer of the course, before the result.
const LessonPage = async () => {
  const lesson = await getLesson();

  redirect(lesson ? `/lesson/${lesson.id}` : "/learn");
};

export default LessonPage;
