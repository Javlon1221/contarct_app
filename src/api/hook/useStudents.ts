import { useQuery, useMutation, useQueryClient, UseQueryResult } from "@tanstack/react-query";
import { api } from "..";

// Student model interfeysi
export interface Student {
  id: string;
  fullName: string;
  date: string;
  yashashjoyi: string;
  telefonraqam: string;
  pasportraqam: string;
  universitetnomi: string;
  fakulteti: string;
  guruh: string;
  talabId: string;   // string bo‘lishi yaxshiroq
  parol: string;
  shartnoma: boolean;
  kurs: string;
}

// CREATE uchun tip
export type CreateStudentDto = Omit<Student, "id" | "talabId">;

// UPDATE uchun tip
export interface UpdateStudentDto {
  id: string;
  data: Partial<CreateStudentDto>;
}

export const key = "students";

export const useStudents = () => {
  const client = useQueryClient();

  const getStudents: UseQueryResult<Student[]> = useQuery({
    queryKey: [key],
    queryFn: async () => {
      const res = await api.get<Student[]>("/students");
      return res.data;
    },
  });

  const createStudent = useMutation({
    mutationFn: async (data: CreateStudentDto) => {
      const res = await api.post<Student>("/students", data);
      return res.data;
    },
    onSuccess: () => client.invalidateQueries({ queryKey: [key] }),
  });

  const deleteStudent = useMutation({
    mutationFn: async (id: string) => {
      await api.delete(`/students/${id}`);
    },
    onSuccess: () => client.invalidateQueries({ queryKey: [key] }),
  });

  const updateStudent = useMutation({
    mutationFn: async ({ id, data }: UpdateStudentDto) => {
      const res = await api.put<Student>(`/students/${id}`, data);
      return res.data;
    },
    onSuccess: () => client.invalidateQueries({ queryKey: [key] }),
  });

  return { getStudents, createStudent, deleteStudent, updateStudent };
};

// ID bo‘yicha alohida hook
export const useStudentById = (id: string): UseQueryResult<Student> =>
  useQuery({
    queryKey: [key, id],
    queryFn: async () => {
      const res = await api.get<Student>(`/students/${id}`);
      return res.data;
    },
    enabled: !!id,
  });
