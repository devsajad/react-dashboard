import { HiPlus } from "react-icons/hi";
import UserListFilters from "./UserListFilters";
import { Link } from "react-router";

export default function UserListHeader() {
  return (
    <header className="flex flex-col space-y-4 md:flex-row md:justify-between md:items-center mb-8">
      <div>
        <div className="flex items-center gap-4">
          <p className="font-bold text-3xl uppercase">Users</p>
          <Link
            to={"/users/new"}
            className="bg-primary text-background rounded-lg p-1.5"
          >
            <HiPlus />
          </Link>
        </div>
        <p className="text-muted-foreground text-subtext">
          View and manage your users
        </p>
      </div>
      <UserListFilters />
    </header>
  );
}
