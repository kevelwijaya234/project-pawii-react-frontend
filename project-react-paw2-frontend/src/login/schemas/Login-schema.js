import { z } from "zod";

const loginSchema = z.object({
  email: z.email("Format tidak valid (Contoh: user@example.com)"),
  password: z.string().min(8, "Password minimal 8 karakter"),
});

export default loginSchema;
