import EmployeeListItem from "./EmployeeListItem";

export default function EmployeeList({ employees }) {
  return (
    <div>
      {employees.map((employee) => (
        <EmployeeListItem key={employee.name} employee={employee} />
      ))}
    </div>
  );
}
