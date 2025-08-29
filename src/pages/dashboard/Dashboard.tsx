import React, { useState, useEffect } from 'react';
import { Outlet, NavLink } from 'react-router-dom';
import { MdOutlineMenu } from "react-icons/md";

const Dashboard = () => {
  const [open, setOpen] = useState(false);
  const [isDesktop, setIsDesktop] = useState(window.innerWidth >= 768);

  // Ekran o'lchamini kuzatish
  useEffect(() => {
    const handleResize = () => setIsDesktop(window.innerWidth >= 768);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <>
      {/* Header */}
      <header className="w-full bg-[dodgerblue] h-[60px] flex items-center justify-between px-4 text-white shadow-md">
        <button
          onClick={() => setOpen(!open)}
          className="text-xl font-bold hover:scale-105 transition-transform duration-300 flex justify-center items-center gap-2"
        >
          <span className="material-icons-outlined">Dashboard</span>
          <MdOutlineMenu />
        </button>
        <NavLink to="/login">chiqish</NavLink>
      </header>

      {/* Main */}
      <main className="flex flex-col md:flex-row min-h-[calc(100vh-60px)] bg-gray-100">
        {/* Sidebar */}
        <div
          className={`flex flex-col gap-4 p-4 bg-[dodgerblue] text-white shadow-lg transition-all duration-500 ease-in-out overflow-hidden
          ${open || isDesktop ? 'w-full md:w-[250px] opacity-100' : 'w-0 opacity-0 md:w-[0] md:opacity-0'}`}
        >
          {(open || isDesktop) && (
            <>
              <NavLink to="/dashboard/profile" className={({ isActive }) =>
                `px-3 py-2 rounded hover:bg-blue-600 transition-colors duration-300 ${
                  isActive ? 'bg-blue-700 font-semibold' : ''
                }`
              }>
                Profile
              </NavLink>
              <NavLink to="/dashboard/table" className={({ isActive }) =>
                `px-3 py-2 rounded hover:bg-blue-600 transition-colors duration-300 ${
                  isActive ? 'bg-blue-700 font-semibold' : ''
                }`
              }>
                Talabalar ro'yxati
              </NavLink>
            </>
          )}
        </div>

        {/* Content */}
        <div className="flex-1 p-4 md:p-6 transition-all duration-500">
          <Outlet />
        </div>
      </main>
    </>
  );
};

export default React.memo(Dashboard);
