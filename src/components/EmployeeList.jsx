import EmployeeCard from "./EmployeeCard";



function EmployeeList({ employees }) {

 
  if (employees.length === 0) {
    return (
      <div className="text-center py-16 text-gray-400">
        <p className="text-5xl mb-3"></p>
        <p className="text-lg font-medium">No employees found</p>
        <p className="text-sm mt-1">Try a different search term</p>
      </div>
    );
  }

  return (
    <div>
      <p className="text-gray-500 text-sm mb-4">
        Showing {employees.length} employee{employees.length !== 1 ? "s" : ""}
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {employees.map((employee) => (
          <EmployeeCard
            key={employee.id}
            name={employee.name}
            email={employee.email}
            department={employee.department}
            role={employee.role}
            status={employee.status}
          />
        ))}
      </div>
    </div>
  );
}

export default EmployeeList;
