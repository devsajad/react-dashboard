import z from "zod";

export const createUserSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.email("Invalid email address"),
  phone: z.string().min(6, "Phone is required"),
  role: z.string().min(1, "Role is required"),
  city: z.string().min(2, "City is required"),
});
export type CreateUserFormDataType = z.infer<typeof createUserSchema>;
