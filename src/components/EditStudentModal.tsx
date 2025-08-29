import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import type { Student } from "../api/hook/useStudents";
import type { CreateStudentDto } from "../api/hook/useStudents";

interface EditStudentModalProps {
  student: Student | null;
  onClose: () => void;
  onSave: (data: Partial<CreateStudentDto>) => void;
}

const EditStudentModal: React.FC<EditStudentModalProps> = ({ student, onClose, onSave }) => {
  const [form, setForm] = useState<Partial<CreateStudentDto>>({});

  useEffect(() => {
    if (student) {
      setForm({
        fullName: student.fullName,
        date: student.date?.split("T")[0],
        yashashjoyi: student.yashashjoyi,
        telefonraqam: student.telefonraqam,
        pasportraqam: student.pasportraqam,
        universitetnomi: student.universitetnomi,
        fakulteti: student.fakulteti,
        guruh: student.guruh,
        parol: student.parol,
        shartnoma: student.shartnoma,
        kurs: student.kurs,
      });
    } else {
      setForm({});
    }
  }, [student]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = () => {
    onSave(form);
  };

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 bg-black/40 flex items-center justify-center z-50"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      >
        {/* Modal oynasi */}
        <motion.div
          className="bg-white p-6 rounded-2xl shadow-lg w-[500px] max-h-[90vh] overflow-y-auto"
          initial={{ y: -50, opacity: 0, scale: 0.9 }}
          animate={{ y: 0, opacity: 1, scale: 1 }}
          exit={{ y: 50, opacity: 0, scale: 0.9 }}
          transition={{ duration: 0.3, ease: "easeInOut" }}
        >
          <h2 className="text-lg font-bold mb-4">
            {student ? "Talabani tahrirlash" : "Yangi talaba qo‘shish"}
          </h2>

          <div className="grid grid-cols-2 gap-3">
            <input name="fullName" value={form.fullName || ""} onChange={handleChange} placeholder="Ism" className="border p-2 rounded" />
            <input name="date" type="date" value={form.date || ""} onChange={handleChange} className="border p-2 rounded" />
            <input name="yashashjoyi" value={form.yashashjoyi || ""} onChange={handleChange} placeholder="Yashash manzili" className="border p-2 rounded" />
            <input name="telefonraqam" value={form.telefonraqam || ""} onChange={handleChange} placeholder="Telefon raqami" className="border p-2 rounded" />
            <input name="pasportraqam" value={form.pasportraqam || ""} onChange={handleChange} placeholder="Pasport raqami" className="border p-2 rounded" />
            <input name="universitetnomi" value={form.universitetnomi || ""} onChange={handleChange} placeholder="Universitet nomi" className="border p-2 rounded" />
            <input name="fakulteti" value={form.fakulteti || ""} onChange={handleChange} placeholder="Fakultet" className="border p-2 rounded" />
            <input name="kurs" value={form.kurs || ""} onChange={handleChange} placeholder="Kurs" className="border p-2 rounded" />
            <input name="guruh" value={form.guruh || ""} onChange={handleChange} placeholder="Guruh" className="border p-2 rounded" />
            <input name="parol" value={form.parol || ""} onChange={handleChange} placeholder="Parol" className="border p-2 rounded" />
            <label className="flex items-center gap-2 col-span-2">
              <input type="checkbox" name="shartnoma" checked={!!form.shartnoma} onChange={handleChange} />
              Shartnoma mavjud
            </label>
          </div>

          <div className="flex justify-end gap-2 mt-4">
            <button onClick={onClose} className="px-4 py-2 bg-gray-300 rounded">Bekor qilish</button>
            <button onClick={handleSubmit} className="px-4 py-2 bg-blue-600 text-white rounded">
              {student ? "Saqlash" : "Qo‘shish"}
            </button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default EditStudentModal;
