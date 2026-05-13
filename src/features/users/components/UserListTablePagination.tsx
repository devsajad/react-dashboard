import { useSearchParams } from "react-router";

export default function UserListTablePagination({
  pagesCount,
}: {
  pagesCount: number;
}) {
  const [searchParams, setSearchParams] = useSearchParams();
  const currentPage = Number(searchParams.get("page")) || 1;

  function handlePageChangeClick(pageNumber: number) {
    const params = new URLSearchParams(searchParams);
    params.set("page", String(pageNumber));
    setSearchParams(params);
  }

  return (
    <div className="flex justify-center items-center gap-2">
      {Array.from({ length: pagesCount }).map((_, index) => (
        <button
          disabled={index + 1 === currentPage}
          onClick={() => handlePageChangeClick(index + 1)}
          key={index}
          className={`size-10 rounded-xl ${index + 1 === currentPage && "bg-primary text-background"}`}
        >
          {index + 1}
        </button>
      ))}
    </div>
  );
}
