import { AgGridReact } from "ag-grid-react";
import type { Employee } from "../types/employee";
import type { ColDef } from "ag-grid-community";

interface Props {
  rowData: Employee[];
}

export const EmployeeGrid = ({ rowData }: Props) => {
  const columnDefs: ColDef<Employee>[] = [
    { field: "firstName", headerName: "First Name", filter: true },
    { field: "lastName", headerName: "Last Name", filter: true },
    {
      field: "email",
      headerName: "Email",
      filter: true,

      filterParams: {
        buttons: ["reset", "apply"],
      },
    },
    { field: "department", filter: false },
    { field: "position", filter: false },
    {
      field: "salary",
      valueFormatter: (p: { value?: number }) =>
        `$${p.value?.toLocaleString()}`,
      sortable: true,
      filter: false,
    },
    {
      field: "performanceRating",
      headerName: "Rating",
      cellStyle: (params: { value: number }) => ({
        color: params.value >= 4.5 ? "green" : "black",
        fontWeight: params.value >= 4.5 ? "bold" : "normal",
      }),
      filter: false,
    },
    {
      field: "isActive",
      headerName: "Status",
      filter: false,
      cellRenderer: (params: { value: boolean }) => (
        <span
          className={`px-2 py-1 rounded text-xs font-semibold ${
            params.value
              ? "bg-green-100 text-green-700"
              : "bg-red-100 text-red-700"
          }`}
        >
          {params.value ? "Active" : "Inactive"}
        </span>
      ),
    },
    {
      field: "skills",
      headerName: "Skills",
      filter: false,
      tooltipValueGetter: (params) =>
        params.value ? params.value.join(", ") : "",
    },
  ];

  return (
    <div className="ag-theme-alpine w-full h-[600px] bg-white rounded-lg shadow">
      <AgGridReact
        rowData={rowData}
        columnDefs={columnDefs}
        pagination={true}
        paginationPageSize={20}
        animateRows={true}
        defaultColDef={{
          sortable: true,
          resizable: true,
        }}
      />
    </div>
  );
};
