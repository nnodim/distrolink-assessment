import { NavLink, Outlet } from "react-router";

export default function Layout() {
  return (
    <div>
      <nav className="bg-white border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <h1 className="text-xl font-bold text-gray-900">Contraktor</h1>
            <div className="flex gap-6 font-medium transition-colors">
              <NavLink
                to="/"
                className={({ isActive }) =>
                  isActive
                    ? "text-blue-600"
                    : "text-gray-600 hover:text-gray-900"
                }
              >
                Explore
              </NavLink>
              <NavLink
                to="/admin"
                className={({ isActive }) =>
                  isActive
                    ? "text-blue-600"
                    : "text-gray-600 hover:text-gray-900"
                }
              >
                Admin
              </NavLink>
            </div>
          </div>
        </div>
      </nav>
      <Outlet />
    </div>
  );
}
