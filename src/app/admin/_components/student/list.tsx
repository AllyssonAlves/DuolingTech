import {
  Datagrid,
  DateField,
  FunctionField,
  List,
  NumberField,
  SearchInput,
  TextField,
} from "react-admin";

import { ProgressBar } from "./progress-bar";

const filters = [<SearchInput key="q" source="q" alwaysOn />];

export const StudentList = () => {
  return (
    <List filters={filters} sort={{ field: "name", order: "ASC" }} perPage={50}>
      <Datagrid rowClick="show" bulkActionButtons={false}>
        <TextField source="name" />
        <TextField source="email" emptyText="Conta excluída" />
        <TextField source="course" emptyText="Ainda não escolheu" />
        <FunctionField
          source="percentage"
          render={(record) =>
            record.enrolled ? <ProgressBar value={record.percentage} /> : "—"
          }
        />
        <NumberField source="points" emptyText="—" />
        <NumberField source="hearts" emptyText="—" />
        <DateField source="createdAt" locales="pt-BR" emptyText="—" />
        <DateField source="lastSignInAt" locales="pt-BR" emptyText="Nunca" />
        <FunctionField
          source="isAdmin"
          render={(record) => (record.isAdmin ? "Administrador" : "Aluno")}
        />
      </Datagrid>
    </List>
  );
};
