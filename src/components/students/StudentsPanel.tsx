// components/students/StudentsPanel.tsx
import React, { useRef } from "react";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";
import { useNavigate } from "react-router-dom";
import { useStudents } from "../../api/hook/useStudents";

const StudentsPanel: React.FC = () => {
  const { getStudents } = useStudents();
  const { data: students = [], isLoading, isError } = getStudents;

  const navigate = useNavigate();
  const profileRef = useRef<HTMLDivElement | null>(null);

  const downloadPDF = () => {
    if (!profileRef.current) return;

    html2canvas(profileRef.current, { scale: 2 }).then((canvas) => {
      const imgData = canvas.toDataURL("image/png");
      const pdf = new jsPDF("p", "mm", "a4");
      const imgWidth = 210;
      const pageHeight = 297;
      const imgHeight = (canvas.height * imgWidth) / canvas.width;
      let heightLeft = imgHeight;
      let position = 0;

      pdf.addImage(imgData, "PNG", 0, position, imgWidth, imgHeight);
      heightLeft -= pageHeight;

      while (heightLeft > 0) {
        position = heightLeft - imgHeight;
        pdf.addPage();
        pdf.addImage(imgData, "PNG", 0, position, imgWidth, imgHeight);
        heightLeft -= pageHeight;
      }

      pdf.save("student-profile.pdf");
    });
  };

  if (isLoading) return <p>⏳ Yuklanmoqda...</p>;
  if (isError) return <p>❌ Xatolik yuz berdi!</p>;
  if (!students.length) return <p>⚠️ Talabalar topilmadi</p>;

  // Hozircha 1-talabani chiqaramiz
  const student = students[0];

  return (
    <div className="p-6">
      <div className="text-right mb-4">
        <button
          onClick={downloadPDF}
          className="bg-blue-600 text-white px-6 py-2 rounded-lg shadow-md hover:bg-blue-700 transition"
        >
          📄 PDF Yuklab olish
        </button>
      </div>

      <div
        ref={profileRef}
        className="max-w-4xl mx-auto bg-white shadow-xl rounded-xl p-8 border border-gray-100 animate-fadeIn"
      >
        {/* Header */}
        <div className="flex items-center gap-6 border-b pb-6 mb-6">
          <img
            src="https://intranet.kiut.uz/pluginfile.php/1/theme_eguru/logo/1729770964/Logo%20KIUT.png"
            alt="KIUT Logo"
            className="w-28 h-28 object-contain rounded-lg border-4 border-blue-500 shadow-md hover:scale-105 transition-transform duration-300"
          />
          <div>
            <h1 className="text-2xl font-bold text-gray-900">
              {student.universitetnomi}
            </h1>
            <p className="text-gray-700 mt-1">{student.fakulteti}</p>
            <p className="text-sm text-gray-500 mt-1">Talaba ID: {student.talabId}</p>
          </div>
        </div>

        {/* Talaba ma'lumotlari */}
        <div className="mb-8 animate-slideUp">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">
            Asosiy ma'lumotlar
          </h2>
          <table className="table-auto border-collapse border border-gray-300 w-full text-left text-gray-700">
            <tbody>
              <tr>
                <td className="border px-4 py-2 font-medium">F.I.SH</td>
                <td className="border px-4 py-2">{student.fullName}</td>
              </tr>
              <tr>
                <td className="border px-4 py-2 font-medium">Talaba ID</td>
                <td className="border px-4 py-2">{student.talabId}</td>
              </tr>
              <tr>
                <td className="border px-4 py-2 font-medium">Fakultet</td>
                <td className="border px-4 py-2">{student.fakulteti}</td>
              </tr>
              <tr>
                <td className="border px-4 py-2 font-medium">Yo‘nalish</td>
                <td className="border px-4 py-2">Axborot Tizimlari</td>
              </tr>
              <tr>
                <td className="border px-4 py-2 font-medium">Kurs</td>
                <td className="border px-4 py-2">{student.kurs}</td>
              </tr>
              <tr>
                <td className="border px-4 py-2 font-medium">Guruh</td>
                <td className="border px-4 py-2">{student.guruh}</td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Qo'shimcha bloklar */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div className="bg-blue-50 border p-5 text-center rounded-lg">
            <h3 className="font-bold text-lg text-blue-700 mb-2">Shartnoma</h3>
            <button
              className="text-blue-600 hover:underline"
              onClick={() => navigate("/studentprofilemain/contract")}
            >
              Yuklab olish
            </button>
          </div>

          <div className="bg-green-50 border p-5 text-center rounded-lg">
            <h3 className="font-bold text-lg text-green-700 mb-2">Baholar</h3>
            <p className="text-gray-700">
              O‘rtacha: <span className="font-semibold">89%</span>
            </p>
          </div>

          <div className="bg-purple-50 border p-5 text-center rounded-lg">
            <h3 className="font-bold text-lg text-purple-700 mb-2">Guruh</h3>
            <p className="text-gray-700">{student.guruh}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentsPanel;
