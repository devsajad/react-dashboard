import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import Button from "../../../components/Button";
import {
  createUserSchema,
  type CreateUserFormDataType,
} from "../schemas/user.schema";

type UserFormProps = {
  defaultValues?: CreateUserFormDataType;
  onSubmit: (data: CreateUserFormDataType) => Promise<void>;
  isLoading?: boolean;
  submitLabel?: string;
};

export default function UserForm({
  defaultValues,
  onSubmit,
  isLoading,
  submitLabel = "Submit",
}: UserFormProps) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<CreateUserFormDataType>({
    resolver: zodResolver(createUserSchema),
    defaultValues,
  });

  const handleSubmitForm = async (data: CreateUserFormDataType) => {
    await onSubmit(data);
  };

  return (
    <form
      onSubmit={handleSubmit(handleSubmitForm)}
      className="max-w-lg space-y-5 rounded-lg bg-white p-6 shadow"
    >
      <div className="space-y-1">
        <label htmlFor="name" className="text-sm font-medium text-gray-700">
          Name
        </label>

        <input
          id="name"
          {...register("name")}
          disabled={isLoading}
          placeholder="Enter full name"
          className="w-full rounded-md border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:cursor-not-allowed disabled:bg-gray-100"
        />

        {errors.name && (
          <p className="text-sm text-red-500">{errors.name.message}</p>
        )}
      </div>

      <div className="space-y-1">
        <label htmlFor="email" className="text-sm font-medium text-gray-700">
          Email
        </label>

        <input
          id="email"
          {...register("email")}
          disabled={isLoading}
          placeholder="Enter email"
          className="w-full rounded-md border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:cursor-not-allowed disabled:bg-gray-100"
        />

        {errors.email && (
          <p className="text-sm text-red-500">{errors.email.message}</p>
        )}
      </div>

      <div className="space-y-1">
        <label htmlFor="phone" className="text-sm font-medium text-gray-700">
          Phone
        </label>

        <input
          id="phone"
          {...register("phone")}
          disabled={isLoading}
          placeholder="Enter phone number"
          className="w-full rounded-md border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:cursor-not-allowed disabled:bg-gray-100"
        />

        {errors.phone && (
          <p className="text-sm text-red-500">{errors.phone.message}</p>
        )}
      </div>

      <div className="space-y-1">
        <label htmlFor="role" className="text-sm font-medium text-gray-700">
          Role
        </label>

        <select
          id="role"
          {...register("role")}
          disabled={isLoading}
          className="w-full rounded-md border border-gray-300 bg-white px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:cursor-not-allowed disabled:bg-gray-100"
        >
          <option value="">Select role</option>
          <option value="admin">Admin</option>
          <option value="manager">Manager</option>
          <option value="user">User</option>
        </select>

        {errors.role && (
          <p className="text-sm text-red-500">{errors.role.message}</p>
        )}
      </div>

      <div className="space-y-1">
        <label htmlFor="city" className="text-sm font-medium text-gray-700">
          City
        </label>

        <input
          id="city"
          {...register("city")}
          disabled={isLoading}
          placeholder="Enter city"
          className="w-full rounded-md border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:cursor-not-allowed disabled:bg-gray-100"
        />

        {errors.city && (
          <p className="text-sm text-red-500">{errors.city.message}</p>
        )}
      </div>

      <div className="pt-2">
        <Button type="submit" color="primary" loading={isLoading}>
          {submitLabel}
        </Button>
      </div>
    </form>
  );
}
