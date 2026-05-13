import { useSearchParams } from "react-router";
import Spinner from "../../../components/Spinner";
import type { UserModel } from "../Api/userApiTypes";
import { useGetUsersQuery } from "../Api/usersApi";
import UserListTableActionCell from "./UserListTableActionCell";
import UserListTablePagination from "./UserListTablePagination";

export default function UserListTable() {
  const limit = 5;

  const [searchParams] = useSearchParams();
  const currentPage = Number(searchParams.get("page")) || 1;
  const search = searchParams.get("query") || "";

  const { data, isFetching } = useGetUsersQuery({
    limit,
    page: currentPage,
    search,
  });

  const userListData = data?.data;

  const tableColumns: Array<keyof UserModel> =
    userListData && userListData.length > 0
      ? (Object.keys(userListData[0]) as Array<keyof UserModel>)
      : [];

  if (isFetching) return <Spinner classNames="text-4xl" />;

  if (!data) return null;

  const gridTemplate = `repeat(${tableColumns.length + 1}, 1fr)`;

  return (
    <div className="w-full text-center overflow-x-auto space-y-3">
      {/* HEADER */}
      <div
        className="grid min-w-150 bg-gray-100 border-border text-[#727272] font-medium py-3 rounded-md border"
        style={{ gridTemplateColumns: gridTemplate }}
      >
        {tableColumns.map((column) => (
          <div key={column} className="capitalize">
            <span>{column}</span>
          </div>
        ))}
        {/* Manual Actions Header */}
        <div>Actions</div>
      </div>

      {/* ROWS */}
      {userListData?.map((user) => (
        <div
          key={user.id}
          className="grid min-w-150 border-border py-3 rounded-md border items-center hover:bg-gray-50 transition-colors"
          style={{ gridTemplateColumns: gridTemplate }}
        >
          {tableColumns.map((column) => (
            <div key={column} className="truncate px-4">
              {column === "createdAt"
                ? new Date(user[column]).toLocaleDateString()
                : String(user[column])}
            </div>
          ))}

          {/* ACTION BUTTONS */}
          <UserListTableActionCell
            id={user.id}
            page={currentPage}
            limit={limit}
          />
        </div>
      ))}

      <UserListTablePagination pagesCount={data.pages} />
    </div>
  );
}
