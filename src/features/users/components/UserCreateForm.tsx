import { useNavigate } from "react-router";
import { useCreateUserMutation } from "../Api/usersApi";
import { type CreateUserFormDataType } from "../schemas/user.schema";
import UserForm from "./UserForm";

export const UserCreateForm = () => {
  const [createUser, { isLoading: isCreatingUser }] = useCreateUserMutation();
  const navigate = useNavigate();

  const handleSubmit = async (data: CreateUserFormDataType) => {
    try {
      await createUser(data).unwrap();
      navigate("/users");
    } catch (error) {
      console.error("Create user failed", error);
    }
  };

  return <UserForm onSubmit={handleSubmit} isLoading={isCreatingUser} />;
};
