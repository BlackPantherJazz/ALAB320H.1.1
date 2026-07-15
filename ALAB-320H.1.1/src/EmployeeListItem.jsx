export default function EmployeeListItem({ employee }) {
  return (
    <div className="employee-item">
      <div className="avatar-pic"></div>
      <div className="name">{employee.name}</div>
      <div className="title">{employee.title}</div>
    </div>
  );
}
