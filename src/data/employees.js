// This is our employee data
// In a real app, this would come from a database or API

// Original employees
const originalEmployees = [
  {
    id: 1,
    name: "Alex Morgan",
    email: "alex.morgan@company.com",
    department: "Engineering",
    role: "Frontend Developer",
    status: "Active",
  },
  {
    id: 2,
    name: "Jordan Lee",
    email: "jordan.lee@company.com",
    department: "Design",
    role: "UI Designer",
    status: "Active",
  },
  {
    id: 3,
    name: "Sam Rivera",
    email: "sam.rivera@company.com",
    department: "Marketing",
    role: "Content Writer",
    status: "Inactive",
  },
  {
    id: 4,
    name: "Casey Kim",
    email: "casey.kim@company.com",
    department: "Engineering",
    role: "Backend Developer",
    status: "Active",
  },
  {
    id: 5,
    name: "Taylor Brooks",
    email: "taylor.brooks@company.com",
    department: "HR",
    role: "HR Manager",
    status: "Active",
  },
  {
    id: 6,
    name: "Morgan Chen",
    email: "morgan.chen@company.com",
    department: "Finance",
    role: "Financial Analyst",
    status: "Inactive",
  },
  {
    id: 7,
    name: "Riley Patel",
    email: "riley.patel@company.com",
    department: "Engineering",
    role: "DevOps Engineer",
    status: "Active",
  },
  {
    id: 8,
    name: "Avery Johnson",
    email: "avery.johnson@company.com",
    department: "Sales",
    role: "Sales Executive",
    status: "Active",
  },
  {
    id: 9,
    name: "Quinn Torres",
    email: "quinn.torres@company.com",
    department: "Design",
    role: "Product Designer",
    status: "Inactive",
  },
  {
    id: 10,
    name: "Blake Wilson",
    email: "blake.wilson@company.com",
    department: "Sales",
    role: "Sales Manager",
    status: "Active",
  },
];

// Employees mapped from JSONPlaceholder API data (https://jsonplaceholder.typicode.com/users)
// Mapping: company.name → department | company.catchPhrase → role | alternating status
const apiEmployees = [
  {
    id: 1,
    name: "Leanne Graham",
    email: "Sincere@april.biz",
    department: "Romaguera-Crona",
    role: "Multi-layered client-server neural-net",
    status: "Active",
  },
  {
    id: 2,
    name: "Ervin Howell",
    email: "Shanna@melissa.tv",
    department: "Deckow-Crist",
    role: "Proactive didactic contingency",
    status: "Inactive",
  },
  {
    id: 3,
    name: "Clementine Bauch",
    email: "Nathan@yesenia.net",
    department: "Romaguera-Jacobson",
    role: "Face to face bifurcated interface",
    status: "Active",
  },
  {
    id: 4,
    name: "Patricia Lebsack",
    email: "Julianne.OConner@kory.org",
    department: "Robel-Corkery",
    role: "Multi-tiered zero tolerance productivity",
    status: "Inactive",
  },
  {
    id: 5,
    name: "Chelsey Dietrich",
    email: "Lucio_Hettinger@annie.ca",
    department: "Keebler LLC",
    role: "User-centric fault-tolerant solution",
    status: "Active",
  },
  {
    id: 6,
    name: "Mrs. Dennis Schulist",
    email: "Karley_Dach@jasper.info",
    department: "Considine-Lockman",
    role: "Synchronised bottom-line interface",
    status: "Inactive",
  },
  {
    id: 7,
    name: "Kurtis Weissnat",
    email: "Telly.Hoeger@billy.biz",
    department: "Johns Group",
    role: "Configurable multimedia task-force",
    status: "Active",
  },
  {
    id: 8,
    name: "Nicholas Runolfsdottir V",
    email: "Sherwood@rosamond.me",
    department: "Abernathy Group",
    role: "Implemented secondary concept",
    status: "Inactive",
  },
  {
    id: 9,
    name: "Glenna Reichert",
    email: "Chaim_McDermott@dana.io",
    department: "Yost and Sons",
    role: "Switchable contextually-based project",
    status: "Active",
  },
  {
    id: 10,
    name: "Clementina DuBuque",
    email: "Rey.Padberg@karina.biz",
    department: "Hoeger LLC",
    role: "Centralized empowering task-force",
    status: "Inactive",
  },
];

// Combine both lists, giving API employees unique IDs starting from 11
const employees = [
  ...originalEmployees,
  ...apiEmployees.map((emp) => ({ ...emp, id: emp.id + 10 })),
];

export default employees;
