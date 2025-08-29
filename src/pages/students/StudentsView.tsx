import React from 'react';
import { NavLink, Outlet } from 'react-router-dom';
import { FaHome, FaUser } from 'react-icons/fa';

const StudentsView = () => {
  return (
    <div className="flex min-h-screen bg-gray-100">
      {/* Sidebar */}
      <aside className="w-72 bg-[dodgerblue] text-white flex flex-col py-8 shadow-lg">
        {/* Logo */}
        <div className="flex flex-col items-center mb-8">
          <img
            src="https://intranet.kiut.uz/pluginfile.php/1/theme_eguru/logo/1729770964/Logo%20KIUT.png"
            alt="KIUT Logo"
            className="w-20 h-20 object-contain rounded-lg border-2 border-white shadow-md"
          />
          <h2 className="mt-4 text-lg font-bold text-center">
            KIUT Talaba Paneli
          </h2>
        </div>

        {/* Navigation links */}
        <nav className="flex flex-col gap-4 w-full px-6">
          <NavLink
            to="studentmain"
            className="flex items-center gap-3 p-2 rounded-md hover:bg-white hover:text-[dodgerblue] transition"
          >
            <FaHome size={18} />
            <span>Student Main</span>
          </NavLink>

          <NavLink
            to="contract"
            className="flex items-center gap-3 p-2 rounded-md hover:bg-white hover:text-[dodgerblue] transition"
          >
            <FaUser size={18} />
            <span>Contract</span>
          </NavLink>
        </nav>

        {/* Footer */}
        <div className="mt-auto text-sm opacity-75 px-6">
          © 2025 KIUT
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8">
        <Outlet /> 
      </main>
    </div>
  );
};

export default React.memo(StudentsView);
