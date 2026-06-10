// EmployeeCard receives all 5 props via .map() in EmployeeList

function EmployeeCard({ name, email, department, role, status }) {

  const isActive = status === "Active";

  // Generate initials from name for the avatar
  const initials = name
    .split(" ")
    .map((word) => word[0])
    .join("");

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5 hover:shadow-md transition-shadow">

      {/* Avatar + Name + Role */}
      <div className="flex items-center gap-3 mb-4">
        <div className="w-12 h-12 rounded-full bg-indigo-100 text-indigo-600 font-bold text-lg flex items-center justify-center flex-shrink-0">
          {initials}
        </div>
        <div>
          <h2 className="font-semibold text-gray-800 text-base">{name}</h2>
          <p className="text-gray-500 text-sm">{role}</p>
        </div>
      </div>

      <hr className="border-gray-100 mb-4" />

      {/* Email, Department, Status */}
      <div className="space-y-2 text-sm text-gray-600">

        {/* Email */}
        <div className="flex items-center gap-2">
          <span></span>
          <span className="truncate">{email}</span>
        </div>

        {/* Department */}
        <div className="flex items-center gap-2">
          <span></span>
          <span>{department}</span>
        </div>

      </div>

      {/* Status badge */}
      <div className="mt-4">
        {isActive ? (
          <span className="bg-green-100 text-green-700 text-xs font-semibold px-3 py-1 rounded-full">
             Active
          </span>
        ) : (
          <span className="bg-red-100 text-red-600 text-xs font-semibold px-3 py-1 rounded-full">
             Inactive
          </span>
        )}
      </div>

    </div>
  );
}

export default EmployeeCard;
