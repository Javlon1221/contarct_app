import React, { useState } from "react";
import { useStudents } from "../../api/hook/useStudents";
import EditStudentModal from "../EditStudentModal";
import type { CreateStudentDto } from "../../api/hook/useStudents";

const StudentTable: React.FC = () => {
  const { getStudents, updateStudent, createStudent } = useStudents();
  const { data: students = [], isLoading, isError } = getStudents;

  const [selectedStudent, setSelectedStudent] = useState<any | null>(null);

  if (isLoading) return <p className="text-center p-4">Yuklanmoqda...</p>;
  if (isError) return <p className="text-center p-4 text-red-500">Xatolik yuz berdi</p>;

  return (
    <div className="overflow-x-auto p-4 bg-gray-50 min-h-screen">
      <div className="bg-white shadow-lg rounded-lg border border-gray-200 overflow-hidden">
        <button
          onClick={() => setSelectedStudent(null)} // yangi qo‘shish uchun
          className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded my-4 transition"
        >
          Qo‘shish
        </button>

        <table className="min-w-full text-sm text-gray-700">
          <thead className="bg-blue-600 text-white">
            <tr>
              {[
                "Ism", "Tug‘ilgan sana", "Yashash manzili", "Telefon raqami", "Pasport",
                "Universitet", "Fakultet", "Kurs", "Guruh", "ID", "Parol", "Shartnoma", "Amallar"
              ].map((head) => (
                <th key={head} className="px-4 py-3 text-left font-semibold">{head}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {students.map((student) => (
              <tr key={student.id} className="hover:bg-blue-50 transition-colors">
                <td className="px-4 py-3">{student.fullName}</td>
                <td className="px-4 py-3">{student.date}</td>
                <td className="px-4 py-3">{student.yashashjoyi}</td>
                <td className="px-4 py-3">{student.telefonraqam}</td>
                <td className="px-4 py-3">{student.pasportraqam}</td>
                <td className="px-4 py-3">{student.universitetnomi}</td>
                <td className="px-4 py-3">{student.fakulteti}</td>
                <td className="px-4 py-3">{student.kurs}</td>
                <td className="px-4 py-3">{student.guruh}</td>
                <td className="px-4 py-3">{student.id}</td>
                <td className="px-4 py-3">{student.parol}</td>
                <td className="px-4 py-3 text-center">
                  {student.shartnoma ? "✅" : "❌"}
                </td>
                <td className="px-4 py-3">
                  <button
                    onClick={() => setSelectedStudent(student)}
                    className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded transition"
                  >
                    Tahrirlash
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Modal */}
      {(selectedStudent !== undefined) && (
        <EditStudentModal
          student={selectedStudent} // null => create, object => update
          onClose={() => setSelectedStudent(undefined)}
          onSave={(data: Partial<CreateStudentDto>) => {
            if (selectedStudent && selectedStudent.id) {
              // update
              updateStudent.mutate({ id: selectedStudent.id, data });
            } else {
              // create
              createStudent.mutate(data as CreateStudentDto);
            }
            setSelectedStudent(undefined);
          }}
        />
      )}
    </div>
  );
};

export default StudentTable;
