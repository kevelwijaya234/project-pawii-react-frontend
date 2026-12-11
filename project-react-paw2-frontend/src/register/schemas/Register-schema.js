import { z } from "zod";

const registerSchema = z.object({
  username: z.string().trim().min(3, "Nama minimal 3 karakter"),
  email: z.email("Format tidak valid (Contoh: user@example.com)"),
  password: z.string().min(8, "Password minimal 8 karakter"),
});

export default registerSchema;
