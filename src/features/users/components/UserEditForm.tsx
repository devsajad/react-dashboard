import { useParams } from "react-router";
import Spinner from "../../../components/Spinner";
import { useGetUserByIdQuery, useUpdateUserMutation } from "../Api/usersApi";
import { type CreateUserFormDataType } from "../schemas/user.schema";
import UserForm from "./UserForm";

type UserEditParamsType = {
  id: string;
};

export const UserEditForm = () => {
  const params = useParams<UserEditParamsType>();
  const { data: userData, isFetching } = useGetUserByIdQuery(
    Number(params.id),
    {
      skip: !params.id,
    },
  );
  const [UpdateUser, { isLoading: isUpdatingUser }] = useUpdateUserMutation();

  const handleSubmit = async (data: CreateUserFormDataType) => {
    try {
      if (!params.id) return;
      await UpdateUser({ id: parseInt(params.id, 10), ...data }).unwrap();
    } catch (error) {
      console.error("Update user failed", error);
    }
  };

  if (isFetching) return <Spinner classNames="size-8" />;

  return (
    <UserForm
      onSubmit={handleSubmit}
      isLoading={isUpdatingUser || isFetching}
      defaultValues={userData}
    />
  );
};
