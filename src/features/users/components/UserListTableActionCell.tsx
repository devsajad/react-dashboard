import { useNavigate } from "react-router";
import Button from "../../../components/Button";
import { useDeleteUserMutation } from "../Api/usersApi";

type UserListTableActionCellProps = {
  id: number;
  page: number;
  limit: number;
};

export default function UserListTableActionCell({
  id,
  page,
  limit,
}: UserListTableActionCellProps) {
  const [deleteUser, { isLoading: isDeleting }] = useDeleteUserMutation();
  const navigate = useNavigate();

  const handleDelete = async () => {
    try {
      await deleteUser({ id, page, limit }).unwrap();
    } catch (err) {
      console.error("Delete failed", err);
    }
  };

  const handleEdit = () => {
    navigate(`/users/${id}/edit`);
  };

  return (
    <div className="flex justify-center gap-2 px-2">
      <Button color="primary" onClick={handleEdit}>
        Edit
      </Button>

      <Button color="danger" loading={isDeleting} onClick={handleDelete}>
        Delete
      </Button>
    </div>
  );
}
