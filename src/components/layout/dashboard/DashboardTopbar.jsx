import { useState } from "react";
import { DashboardMobileSideBar } from "./DashboardMobileSideBar";
import { LogOut, Menu, User } from "lucide-react";
import { DashboardSideBar } from "./DashboardSideBar";

export function DashboardTopbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => setIsMenuOpen((prev) => !prev);

  return (
    <>
      <header className="flex items-center justify-center lg:justify-between h-16 px-4 bg-white shadow-md fixed top-0 left-0 right-0 z-10">
        <button
          onClick={toggleMenu}
          className="p-2 -ml-2 lg:hidden"
          aria-label="Toggle menu"
        >
          <Menu size={28} className="text-gray-800" />
        </button>

        <h1 className="flex-1 text-center text-2xl font-bold text-primary lg:text-left">
          LOGO
        </h1>

        <div className="hidden lg:block">
          <button className="flex items-center gap-2 p-2 rounded-full">
            <img src="/images/avatar.png" alt="User Avatar" className="w-8 h-8 rounded-full" />
          </button>
        </div>

        <div className="w-12 lg:hidden" />
      </header>

      <DashboardMobileSideBar isMenuOpen={isMenuOpen} toggleMenu={toggleMenu} />
    </>
  );
}
