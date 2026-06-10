import { useState } from "react";
import Header from "./components/Header";
import EmployeeList from "./components/EmployeeList";
import "./index.css";

// ✅ Your employee data — passed to components via props using .map()
const employees = [
  {
    id: 1,
    name: "Shamitha",
    email: "shamitha@company.com",
    department: "IT",
    role: "Frontend Developer",
    status: "Active"
  },
  {
    id: 2,
    name: "Akshay",
    email: "akshay@company.com",
    department: "IT",
    role: "Backend Developer",
    status: "Active"
  },
  {
    id: 3,
    name: "Priya",
    email: "priya@company.com",
    department: "HR",
    role: "HR Executive",
    status: "Inactive"
  },
  {
    id: 4,
    name: "Rahul",
    email: "rahul@company.com",
    department: "Design",
    role: "UI/UX Designer",
    status: "Active"
  },
  {
    id: 5,
    name: "Ananya",
    email: "ananya@company.com",
    department: "Management",
    role: "Project Manager",
    status: "Inactive"
  }
];

function App() {
  const [searchText, setSearchText] = useState("");
  const [selectedDept, setSelectedDept] = useState("All");
  const [selectedStatus, setSelectedStatus] = useState("All");

  // Get all unique departments
  const departments = ["All", ...new Set(employees.map((e) => e.department))];

  // Filter employees based on search + department + status
  const filteredEmployees = employees.filter((employee) => {
    const matchesSearch =
      employee.name.toLowerCase().includes(searchText.toLowerCase()) ||
      employee.role.toLowerCase().includes(searchText.toLowerCase()) ||
      employee.department.toLowerCase().includes(searchText.toLowerCase());

    const matchesDept =
      selectedDept === "All" || employee.department === selectedDept;

    const matchesStatus =
      selectedStatus === "All" || employee.status === selectedStatus;

    return matchesSearch && matchesDept && matchesStatus;
  });

  return (
    <div className="min-h-screen bg-gray-50">

      {/* Header with search bar */}
      <Header searchText={searchText} onSearch={setSearchText} />

      {/* Main content area */}
      <div className="max-w-5xl mx-auto px-4 py-6">

        {/* Department filter buttons */}
        <div className="flex flex-wrap gap-2 mb-4">
          {departments.map((dept) => (
            <button
              key={dept}
              onClick={() => setSelectedDept(dept)}
              className={`px-4 py-1.5 rounded-full text-sm font-medium border transition-colors
                ${selectedDept === dept
                  ? "bg-indigo-600 text-white border-indigo-600"
                  : "bg-white text-gray-600 border-gray-200 hover:border-indigo-400 hover:text-indigo-500"
                }`}
            >
              {dept}
            </button>
          ))}
        </div>

        {/* Status filter buttons */}
        <div className="flex gap-2 mb-6">
          {["All", "Active", "Inactive"].map((status) => (
            <button
              key={status}
              onClick={() => setSelectedStatus(status)}
              className={`px-4 py-1.5 rounded-full text-sm font-medium border transition-colors
                ${selectedStatus === status
                  ? "bg-indigo-600 text-white border-indigo-600"
                  : "bg-white text-gray-600 border-gray-200 hover:border-indigo-400 hover:text-indigo-500"
                }`}
            >
              {status}
            </button>
          ))}
        </div>

        {/* Employee cards — each card receives all 5 fields as props */}
        <EmployeeList employees={filteredEmployees} />

      </div>
    </div>
  );
}

export default App;
