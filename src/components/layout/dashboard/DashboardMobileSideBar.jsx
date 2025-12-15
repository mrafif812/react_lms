import { BadgeDollarSign, BanknoteArrowDown, BookOpen, Columns3Cog, LayoutDashboard, LogOut, Menu, User } from "lucide-react";

export function DashboardMobileSideBar({ isMenuOpen, toggleMenu }) {
  return (
    <>
      <div
        className={`
          fixed inset-y-0 left-0 w-72 max-w-[80vw] bg-white shadow-2xl z-50
          transform-gpu transition-transform duration-300 ease-in-out lg:hidden block
          ${isMenuOpen ? "translate-x-0" : "-translate-x-full"}
        `}
      >
        <div className="flex flex-col h-full px-6">
          <nav className="flex-1">
            <div className="px-4 py-4 border-b border-gray-200">
              <h1 className="text-2xl font-bold text-[#FFB608]">LOGO</h1>
            </div>
            <ul className="space-y-1 mt-4">
              <li>
                <a
                  href="#"
                  className="block py-3 px-4 text-lg text-gray-700 hover:text-gray-900 hover:bg-gray-50 rounded-lg transition-colors"
                >
                  <span className="flex items-center gap-2">
                    <LayoutDashboard size={20} />
                    <span>Dashboard</span>
                  </span>
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="block py-3 px-4 text-lg text-gray-700 hover:text-gray-900 hover:bg-gray-50 rounded-lg transition-colors"
                >
                  <span className="flex items-center gap-2">
                    <BookOpen size={20} />
                    <span>Courses Manager</span>
                  </span>
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="block py-3 px-4 text-lg text-gray-700 hover:text-gray-900 hover:bg-gray-50 rounded-lg transition-colors"
                >
                  <span className="flex items-center gap-2">
                    <BadgeDollarSign size={20} />
                    <span>Sales Reports</span>
                  </span>
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="block py-3 px-4 text-lg text-gray-700 hover:text-gray-900 hover:bg-gray-50 rounded-lg transition-colors"
                >
                  <span className="flex items-center gap-2">
                    <BanknoteArrowDown size={20} />
                    <span>Payout Reports</span>
                  </span>
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="block py-3 px-4 text-lg text-gray-700 hover:text-gray-900 hover:bg-gray-50 rounded-lg transition-colors"
                >
                  <span className="flex items-center gap-2">
                    <Columns3Cog size={20} />
                    <span>Payout Settings</span>
                  </span>
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="block py-3 px-4 text-lg text-gray-700 hover:text-gray-900 hover:bg-gray-50 rounded-lg transition-colors"
                >
                  <span className="flex items-center gap-2">
                    <User size={20} />
                    <span>Manage Profile</span>
                  </span>
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="block py-3 px-4 text-lg text-gray-700 hover:text-gray-900 hover:bg-gray-50 rounded-lg transition-colors"
                >
                  <span className="flex items-center gap-2">
                    <LogOut size={20} />
                    <span>Sign Out</span>
                  </span>
                </a>
              </li>
            </ul>
          </nav>
        </div>
      </div>

      {/* Backdrop */}
      {isMenuOpen && (
        <div
          onClick={toggleMenu}
          className="fixed inset-0 bg-black/40 z-40 transition-opacity duration-300"
        />
      )}
    </>
  );
}
