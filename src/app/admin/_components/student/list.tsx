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
              <ProgressBar value={record.percentage} />
            ) : (
              "Não começou"
            )
          }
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
