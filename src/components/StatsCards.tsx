import type { Employee } from "../types/employee";

interface Props {
  employees: Employee[];
}

export const StatsCards = ({ employees }: Props) => {
  const totalEmployees = employees.length;
  const activeEmployees = employees.filter((e) => e.isActive).length;
  const inactiveEmployees = employees.filter((e) => !e.isActive).length;

  //   const avgSalary =
  //     employees.reduce((sum, e) => sum + e.salary, 0) / totalEmployees;

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
      <Card title="Total Employees" value={totalEmployees} />
      <Card title="Active Employees" value={activeEmployees} />
      <Card title="InActive Employees" value={inactiveEmployees} />
    </div>
  );
};

const Card = ({ title, value }: { title: string; value: string | number }) => (
  <div className="bg-white shadow rounded-lg p-6">
    <p className="text-gray-500 text-sm">{title}</p>
    <h2 className="text-2xl font-bold mt-2">{value}</h2>
  </div>
);
