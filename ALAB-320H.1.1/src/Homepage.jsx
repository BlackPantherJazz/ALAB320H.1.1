import Header from "./Header";
import SearchBar from "./SearchBar";
import EmployeeList from "./EmployeeList";

const employees = [
  {
    name: "James King",
    title: "President and CEO",
  },
  {
    name: "Julie Taylor",
    title: "VP of Marketing",
  },
  {
    name: "Eugene Lee",
    title: "CFO",
  },
  {
    name: "John Williams",
    title: "VP of Engineering",
  },
  {
    name: "Ray Moore",
    title: "VP of Sales",
  },
  {
    name: "Paul Jones",
    title: "QA Manager",
  },
];

export default function Homepage() {
  return (
    <div className="homepage">
      <Header />
      <SearchBar />
      <EmployeeList employees={employees} />
    </div>
  );
}
