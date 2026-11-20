import { z } from 'zod'

export const emailSchema = z.string().email({ message: 'Format email tidak valid' })

export const passwordSchema = z
  .string()
  .min(8, { message: 'Password minimal 8 karakter' })

export const phoneSchema = z
  .string()
  .regex(/^(\+62|62|0)[0-9]{8,13}$/, { message: 'Format nomor telepon tidak valid' })

export const registerSchema = z.object({
  nama_lengkap: z.string().min(1, { message: 'Field ini wajib diisi' }),
  email: emailSchema,
  password: passwordSchema,
  setuju: z.boolean().refine(v => v, { message: 'Anda harus menyetujui syarat layanan' }),
})

export const loginSchema = z.object({
  email: emailSchema,
  password: z.string().min(1, { message: 'Field ini wajib diisi' }),
  remember: z.boolean().optional(),
})

export type LoginInput = z.infer<typeof loginSchema>
export type RegisterInput = z.infer<typeof registerSchema>
export type ForgotPasswordInput = z.infer<typeof forgotPasswordSchema>

export const forgotPasswordSchema = z.object({
  email: emailSchema,
})

export const medicalProfileSchema = z.object({
  tanggal_lahir: z.string().optional(),
  jenis_kelamin: z.enum(['L', 'P']).nullable().optional(),
  golongan_darah: z.enum(['A', 'B', 'AB', 'O', 'tidak_tahu']),
  rhesus: z.enum(['+', '-']).nullable().optional(),
  catatan_penting: z.string().optional(),
})

export const allergySchema = z.object({
  tipe: z.enum(['drug', 'food']),
  nama: z.string().min(1, { message: 'Field ini wajib diisi' }),
  reaksi: z.string().optional(),
  keparahan: z.enum(['ringan', 'sedang', 'berat']).optional(),
})

export const emergencyContactSchema = z.object({
  nama: z.string().min(1, { message: 'Field ini wajib diisi' }),
  hubungan: z.string().min(1, { message: 'Field ini wajib diisi' }),
  telepon: phoneSchema,
  prioritas: z.union([z.literal(1), z.literal(2), z.literal(3)]),
})
