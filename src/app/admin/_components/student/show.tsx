import {
  DateField,
  EditButton,
  FunctionField,
  NumberField,
  Show,
  SimpleShowLayout,
  TextField,
  TopToolbar,
} from "react-admin";

import { DeleteStudentButton } from "./delete-button";
import { PasswordButton } from "./password-button";
import { ProgressBar } from "./progress-bar";
import { ResetStudentButton } from "./reset-button";
import { statusLabel } from "./status";

type LessonProgress = {
  id: number;
  title: string;
  done: number;
  total: number;
};

type UnitProgress = {
  id: number;
  title: string;
  description: string;
  percentage: number;
  lessons: LessonProgress[];
};

type CourseProgress = {
  id: number;
  title: string;
  done: number;
  total: number;
  percentage: number;
  // Missing for a moment when the page opens from the list
  units?: UnitProgress[];
};

const lessonStatus = ({ done, total }: LessonProgress) => {
  if (total > 0 && done === total) return "✅ Concluída";
  if (done > 0) return `⏳ ${done} de ${total} perguntas`;
  return "Não iniciada";
};

const Units = ({ units }: { units: UnitProgress[] }) => (
  <div style={{ display: "grid", gap: 8, width: "100%" }}>
    {units.map((unit) => (
      <details
        key={unit.id}
        style={{
          border: "1px solid rgba(128, 128, 128, 0.35)",
          borderRadius: 8,
          padding: "10px 14px",
        }}
      >
        <summary style={{ cursor: "pointer" }}>
          <strong>{unit.title}</strong>{" "}
          <span style={{ opacity: 0.7 }}>({unit.description})</span>
          <ProgressBar value={unit.percentage} />
        </summary>
        <ul style={{ margin: "10px 0 0", paddingLeft: 20 }}>
          {unit.lessons.map((lesson) => (
            <li key={lesson.id} style={{ marginBottom: 4 }}>
              {lesson.title}: {lessonStatus(lesson)}
            </li>
          ))}
        </ul>
      </details>
    ))}
  </div>
);

const Courses = ({ courses }: { courses: CourseProgress[] }) => (
  <div style={{ display: "grid", gap: 24, width: "100%" }}>
    {courses.map((course) => (
      <section key={course.id}>
        <h3 style={{ margin: "0 0 4px" }}>{course.title}</h3>
        <ProgressBar value={course.percentage} />
        <p style={{ margin: "4px 0 10px" }}>
          {course.done} de {course.total} perguntas concluídas
        </p>
        <Units units={course.units ?? []} />
      </section>
    ))}
  </div>
);

type CourseAccess = {
  id: number;
  title: string;
  allowed: boolean;
  exception: boolean | null;
};

const OpenCourses = ({ access }: { access: CourseAccess[] }) => (
  <ul style={{ margin: 0, padding: 0, listStyle: "none" }}>
    {access.map(({ id, title, allowed, exception }) => (
      <li key={id} style={{ marginBottom: 4, opacity: allowed ? 1 : 0.65 }}>
        {allowed ? "✅" : "🔒"} {title}
        {exception !== null && " (só para este aluno)"}
      </li>
    ))}
  </ul>
);

const Actions = () => (
  <TopToolbar>
    <EditButton />
    <PasswordButton />
    <ResetStudentButton />
    <DeleteStudentButton />
  </TopToolbar>
);

export const StudentShow = () => {
  return (
    <Show actions={<Actions />}>
      <SimpleShowLayout>
        <TextField source="name" />
        <TextField source="email" />
        <TextField source="className" emptyText="—" />
        <FunctionField
          source="status"
          render={(record) => statusLabel(record.status)}
        />
        <DateField source="createdAt" showTime locales="pt-BR" emptyText="—" />
        <DateField
          source="lastSignInAt"
          showTime
          locales="pt-BR"
          emptyText="Nunca"
        />
        <TextField source="course" emptyText="Ainda não escolheu" />
        <FunctionField
          source="access"
          render={(record) => <OpenCourses access={record.access ?? []} />}
        />
        <NumberField source="points" emptyText="—" />
        <NumberField source="hearts" emptyText="—" />
        <FunctionField
          source="percentage"
          render={(record) =>
            record.enrolled ? (
              <Courses courses={record.courses ?? []} />
            ) : (
              "O aluno ainda não escolheu um curso"
            )
          }
        />
      </SimpleShowLayout>
    </Show>
  );
};
