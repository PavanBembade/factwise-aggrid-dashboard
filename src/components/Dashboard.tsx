import { employees } from "../data/employees";
import { EmployeeGrid } from "./EmployeeGrid";
import { StatsCards } from "./StatsCards";

export const Dashboard = () => {
  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-3xl font-bold mb-6">Employee Analytics Dashboard</h1>

      <StatsCards employees={employees} />
      <EmployeeGrid rowData={employees} />
    </div>
  );
};
