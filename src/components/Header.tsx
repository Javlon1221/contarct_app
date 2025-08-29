import { NavLink } from "react-router-dom"

const Header = () => {
  return (
    <header className="mx-auto min-h-16 p-3 flex container items-center bg-[dodgerblue] justify-between bg-dodgerblue shadow-md">
      <nav className="w-full flex justify-between items-center p-1">
        <div className="flex items-center gap-3 animate-fadeIn">
          <img
            src="https://intranet.kiut.uz/pluginfile.php/1/theme_eguru/logo/1729770964/Logo%20KIUT.png"
            alt="Logo"
            className="w-12 h-12 object-contain transition-transform duration-500 hover:scale-110"
          />
          <h2 className="w-[250px] text-white font-bold text-[18px]">
            Toshkent Kimyo Xalqaro Universiteti
          </h2>
        </div>

        <div className="flex flex-1"></div>

        <NavLink to="/login"  className="text-white border border-white px-4 py-1 rounded-lg cursor-pointer transition-all duration-300 hover:bg-white hover:text-gray-900 hover:shadow-lg hover:scale-105">
           Login
        </NavLink>
      </nav>
    </header>
  )
}

export default Header
