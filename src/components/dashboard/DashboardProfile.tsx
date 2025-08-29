import React, { useState } from "react";
import { useAdmin } from "../../api/hook/useAdmin";
import { motion, AnimatePresence } from "framer-motion";

const DashboardProfile: React.FC = () => {
  const img =
    "https://th.bing.com/th/id/OIP.Os3dloCTc-JUqOagtZOXVAHaHr?w=193&h=199&c=7&r=0&o=7&pid=1.7&rm=3";

  const { getAdmin, updateAdmin } = useAdmin();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newPassword, setNewPassword] = useState("");

  const admin = getAdmin.data?.[0]; // agar bitta admin bo‘lsa

  const handlePasswordChange = () => {
    if (!newPassword.trim()) {
      alert("Yangi parolni kiriting!");
      return;
    }
    if (!admin?.id) {
      alert("Admin topilmadi!");
      return;
    }

    updateAdmin.mutate(
      { id: admin.id, data: { parol: newPassword } },
      {
        onSuccess: () => {
          getAdmin.refetch();
          setNewPassword("");
          setIsModalOpen(false);
          alert("Parol muvaffaqiyatli yangilandi!");
        },
        onError: () => {
          alert("Parolni yangilashda xatolik yuz berdi!");
        },
      }
    );
  };

  if (getAdmin.isLoading) {
    return <p className="text-center mt-6">Yuklanmoqda...</p>;
  }

  if (getAdmin.isError) {
    return (
      <p className="text-center mt-6 text-red-500">
        Ma'lumot yuklashda xatolik!
      </p>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="flex flex-col items-center bg-white shadow-xl rounded-2xl p-8 max-w-2xl mx-auto hover:shadow-2xl transform transition-all duration-300"
    >
      {/* Profil rasmi */}
      <motion.div
        whileHover={{ scale: 1.05 }}
        transition={{ type: "spring", stiffness: 200 }}
        className="w-40 h-40 mb-6"
      >
        <img
          src={img}
          alt="profile"
          className="w-full h-full object-cover rounded-full border-4 border-blue-500 shadow-md"
        />
      </motion.div>

      {/* Ma'lumotlar jadvali */}
      <table className="table-auto border-collapse w-full text-left text-gray-700 mb-6">
        <tbody>
          <tr className="border-b">
            <td className="py-2 font-medium w-40">Ism:</td>
            <td className="py-2">
              <strong>{admin?.fullname || "Noma'lum"}</strong>
            </td>
          </tr>
          <tr className="border-b">
            <td className="py-2 font-medium">Telefon raqami:</td>
            <td className="py-2">
              <strong>{admin?.phonenumber || "Noma'lum"}</strong>
            </td>
          </tr>
          <tr className="border-b">
            <td className="py-2 font-medium">ID:</td>
            <td className="py-2">
              <strong>{admin?.workId || "Noma'lum"}</strong>
            </td>
          </tr>
          <tr className="border-b">
            <td className="py-2 font-medium">Lavozim:</td>
            <td className="py-2">
              <strong>{admin?.lavozimi || "Noma'lum"}</strong>
            </td>
          </tr>
          <tr>
            <td className="py-2 font-medium">Paroli:</td>
            <td className="py-2">
              <strong>{admin?.parol || "Noma'lum"}</strong>
            </td>
          </tr>
        </tbody>
      </table>

      {/* Tugma */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsModalOpen(true)}
        className="bg-blue-500 hover:bg-blue-600 text-white py-2 px-6 rounded-lg shadow-md transition-all duration-300"
      >
        Edit Profile
      </motion.button>

      {/* Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 flex items-center justify-center z-50"
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="bg-white rounded-2xl shadow-2xl p-6 w-[350px]"
            >
              <h2 className="text-lg font-bold mb-4 text-gray-800">
                Parolni o'zgartirish
              </h2>
              <input
                type="password"
                placeholder="Yangi parol"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                className="border border-gray-300 rounded-lg px-3 py-2 w-full mb-4 focus:outline-none focus:ring-2 focus:ring-blue-400 transition-all"
              />
              <div className="flex justify-end gap-3">
                <button
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 rounded-lg bg-gray-300 hover:bg-gray-400 transition"
                >
                  Bekor qilish
                </button>
                <button
                  onClick={handlePasswordChange}
                  className="px-4 py-2 rounded-lg bg-blue-500 hover:bg-blue-600 text-white shadow-md transition"
                  disabled={updateAdmin.isPending}
                >
                  {updateAdmin.isPending ? "Saqlanmoqda..." : "Saqlash"}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default React.memo(DashboardProfile);
