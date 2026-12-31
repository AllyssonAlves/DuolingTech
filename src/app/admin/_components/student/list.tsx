import {
  CreateButton,
  Datagrid,
  DateField,
  ExportButton,
  FunctionField,
  List,
  NumberField,
  SearchInput,
  SelectInput,
  TextField,
  TopToolbar,
} from "react-admin";

import { ClassFilter } from "./class-filter";
import { exportStudents } from "./export";
import { ProgressBar } from "./progress-bar";
import { statusChoices, statusLabel } from "./status";

const filters = [
  <SearchInput key="q" source="q" alwaysOn />,
  <ClassFilter key="className" source="className" alwaysOn />,
  <SelectInput
    key="status"
    source="status"
    choices={statusChoices}
    emptyText="Todas"
    alwaysOn
  />,
];

const Actions = () => (
  <TopToolbar>
    <CreateButton label="Cadastrar alunos" />
    <ExportButton />
  </TopToolbar>
);

export const StudentList = () => {
  return (
    <List
      filters={filters}
      actions={<Actions />}
      sort={{ field: "name", order: "ASC" }}
      perPage={50}
      exporter={exportStudents}
      empty={false}
    >
      <Datagrid rowClick="show" bulkActionButtons={false}>
        <TextField source="name" />
        <TextField source="email" />
        <TextField source="className" emptyText="—" />
        <FunctionField
          source="status"
          render={(record) => statusLabel(record.status)}
        />
        <FunctionField
          source="percentage"
          render={(record) =>
            record.enrolled ? (
              <div style={{ display: "grid", gap: 6 }}>
                {record.courses?.map(
                  (course: {
                    id: number;
                    title: string;
                    percentage: number;
                  }) => (
                    <div key={course.id}>
                      <div style={{ fontSize: 12 }}>{course.title}</div>
                      <ProgressBar value={course.percentage} />
                    </div>
                  ),
                )}
              </div>
            ) : (
              "Não começou"
            )
          }
        />
        <FunctionField
          source="openCourses"
          render={(record) => `${record.openCourses} de ${record.totalCourses}`}
        />
        <NumberField source="points" emptyText="—" />
        <DateField source="lastSignInAt" locales="pt-BR" emptyText="Nunca" />
        <FunctionField
          source="isAdmin"
          render={(record) => (record.isAdmin ? "Professor" : "Aluno")}
        />
      </Datagrid>
    </List>
  );
};
