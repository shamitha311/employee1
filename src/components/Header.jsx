
function Header({ searchText, onSearch }) {
  return (
    <div className="bg-white shadow-sm sticky top-0 z-10">
      <div className="max-w-5xl mx-auto px-4 py-4">

        
        <h1 className="text-2xl font-bold text-indigo-600 mb-3">
          Employee Directory
        </h1>

        
        <input
          type="text"
          placeholder="Search by name, role or department..."
          value={searchText}
          onChange={(e) => onSearch(e.target.value)}
          className="w-full border border-gray-300 rounded-lg px-4 py-2 text-gray-700 focus:outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100"
        />

      </div>
    </div>
  );
}

export default Header;
