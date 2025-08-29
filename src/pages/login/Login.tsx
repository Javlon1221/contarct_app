import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useStudents } from "../../api/hook/useStudents";
import { useAdmin } from "../../api/hook/useAdmin";

const Login = () => {
  const [username, setUsername] = useState(""); // talabId yoki workId
  const [password, setPassword] = useState(""); // parol
  const [error, setError] = useState("");

  const { getStudents } = useStudents();
  const { getAdmin } = useAdmin();
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    // Talabani tekshirish
    const student = getStudents.data?.find(
      (s) => s.talabId?.toString() === username && s.parol === password
    );

    if (student) {
      navigate("/studentsview/studentmain");
      return;
    }

    // Adminni tekshirish
    const admin = getAdmin.data?.find(
      (a) => a.workId?.toString() === username && a.parol === password
    );

    if (admin) {
      navigate("/dashboard/profile");
      return;
    }

    // Xato
    setError("ID yoki Parol noto‘g‘ri!");
  };

  return (
    <div className="min-h-screen flex flex-col lg:flex-row">
      {/* Chap qism */}
      <div
        className="hidden lg:flex w-1/2 bg-cover bg-center relative"
        style={{
          backgroundImage:
            "url('https://kiut.uz/assets/images/slider/slide1.jpg')",
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-[dodgerblue]/70 to-[dodgerblue]/50 flex items-center justify-center">
          <img
            src="https://intranet.kiut.uz/pluginfile.php/1/theme_eguru/logo/1729770964/Logo%20KIUT.png"
            alt="KIUT Logo"
            className="w-40 h-40 object-contain bg-white rounded-lg p-4 shadow-xl"
          />
        </div>
      </div>

      {/* O'ng qism */}
      <div className="flex w-full lg:w-1/2 items-center justify-center bg-gray-50 p-6 sm:p-10">
        <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-8 sm:p-10 border border-gray-200">
          <div className="flex flex-col items-center mb-6">
            <img
              src="https://intranet.kiut.uz/pluginfile.php/1/theme_eguru/logo/1729770964/Logo%20KIUT.png"
              alt="KIUT Logo"
              className="w-20 h-20 object-contain"
            />
            <h1 className="mt-4 text-2xl sm:text-3xl font-bold text-gray-800 text-center">
              KIUT Kirish
            </h1>
          </div>

          {/* Forma */}
          <form className="space-y-5" onSubmit={handleSubmit}>
            <input
              type="text"
              placeholder="TalabId yoki WorkId"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg outline-none focus:border-[dodgerblue] focus:ring-2 focus:ring-[dodgerblue]"
            />

            <input
              type="password"
              placeholder="Parol"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg outline-none focus:border-[dodgerblue] focus:ring-2 focus:ring-[dodgerblue]"
            />

            {error && <p className="text-red-500 text-sm">{error}</p>}

            <button
              type="submit"
              className="w-full bg-gradient-to-r from-[dodgerblue] to-blue-600 text-white py-3 rounded-lg font-semibold shadow-md hover:scale-[1.02] transition-all"
            >
              Kirish
            </button>
          </form>

          <p className="text-sm text-gray-500 text-center mt-5">
            Parolni unutdingizmi?{" "}
            <a href="#" className="text-[dodgerblue] hover:underline">
              Tiklash
            </a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default React.memo(Login);
