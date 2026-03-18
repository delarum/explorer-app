import { Link, Outlet } from "react-router-dom";

function Dashboard() {
  return (
    <div className="flex">
      {/* Sidebar */}
      <aside className="w-60 h-screen bg-gray-800 text-white p-5">
        <h2 className="text-3xl mb-4">Dashboard</h2>
        <nav className="flex flex-col gap-2">
          <Link to="/dashboard">Home</Link>
          <Link to="/dashboard/characters">Characters</Link>
          <Link to="/dashboard/about">About</Link>
        </nav>
      </aside>

      {/* Content */}
      <main className="p-6 flex-1">
        <Outlet />
      </main>
    </div>
  );
}

export default Dashboard;