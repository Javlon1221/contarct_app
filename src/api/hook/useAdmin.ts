// useAdmin.ts
import {
  useQuery,
  useMutation,
  useQueryClient,
  UseQueryResult,
  UseMutationResult,
} from "@tanstack/react-query";
import { api } from "..";

// Admin ma'lumotlari modeli
export interface Admin {
  id: string;
  name: string;
  email: string;
  role: string;
  // boshqa fieldlar bo'lsa shu yerga qo'sh
}

// Yangi admin yaratish DTO
export type CreateAdminDto = Omit<Admin, "id">;

// Admin yangilash DTO
export interface UpdateAdminDto {
  id: string;
  data: Partial<CreateAdminDto>;
}

export const key = "admin";

export const useAdmin = () => {
  const client = useQueryClient();

  // GET — Adminlar ro'yxatini olish
  const getAdmin: UseQueryResult<Admin[]> = useQuery({
    queryKey: [key],
    queryFn: async () => {
      const res = await api.get<Admin[]>("/admin");
      return res.data;
    },
  });

  // CREATE — Yangi admin yaratish
  const createAdmin: UseMutationResult<Admin, unknown, CreateAdminDto> =
    useMutation({
      mutationFn: async (data) => {
        const res = await api.post<Admin>("/admin", data);
        return res.data;
      },
      onSuccess: () => {
        client.invalidateQueries({ queryKey: [key] });
      },
    });

  // DELETE — Adminni o‘chirish
  const deleteAdmin: UseMutationResult<void, unknown, string> = useMutation({
    mutationFn: async (id) => {
      await api.delete(`/admin/${id}`);
    },
    onSuccess: () => {
      client.invalidateQueries({ queryKey: [key] });
    },
  });

  // UPDATE — Admin ma'lumotlarini yangilash
  const updateAdmin: UseMutationResult<Admin, unknown, UpdateAdminDto> =
    useMutation({
      mutationFn: async ({ id, data }) => {
        const res = await api.put<Admin>(`/admin/${id}`, data);
        return res.data;
      },
      onSuccess: () => {
        client.invalidateQueries({ queryKey: [key] });
      },
    });

  return { getAdmin, createAdmin, deleteAdmin, updateAdmin };
};
