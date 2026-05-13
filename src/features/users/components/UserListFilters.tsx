import { useEffect, useRef, useState } from "react";
import { HiSearch } from "react-icons/hi";
import { useSearchParams } from "react-router";
import { useDebounce } from "../../../hooks/useDebounce";

export default function UserListFilters() {
  const inputRef = useRef<HTMLInputElement>(null);
  const [searchParams, setSearchParams] = useSearchParams();
  const searchQuery = searchParams.get("query");
  const [searchValue, setSearchValue] = useState(() => searchQuery);
  const [isSearchSelected, setIsSearchSelected] = useState(() =>
    searchQuery ? true : false,
  );

  const debouncedSearch = useDebounce(searchValue, 500);

  useEffect(() => {
    const params = new URLSearchParams(searchParams);

    if (debouncedSearch) params.set("query", debouncedSearch);
    else params.delete("query");

    setSearchParams(params);
  }, [debouncedSearch, setSearchParams, searchParams]);

  return (
    <div className="flex items-center gap-2">
      <div
        className={`flex items-center border rounded-xl border-border transition-all duration-300 ${isSearchSelected ? "w-64" : "w-10 overflow-hidden"}`}
      >
        <button
          className="p-2.5"
          onClick={() => {
            setIsSearchSelected((prev) => !prev);
            if (inputRef.current) inputRef.current.focus();
          }}
        >
          <HiSearch />
        </button>
        {
          <input
            ref={inputRef}
            value={searchValue || ""}
            onChange={(e) => setSearchValue(e.target.value)}
            type="text"
            className={`focus:outline-0 px-2 ${
              isSearchSelected ? "w-full opacity-100" : "w-0 opacity-0 p-0"
            }`}
          />
        }
      </div>
      <div className="flex items-center gap-2">
        <span className="text-muted-foreground">Search by</span>
        <button type="button" className="text-primary">
          Dates
        </button>
        <span className="text-muted-foreground">|</span>
        <button type="button" className="text-primary">
          Status
        </button>
      </div>
    </div>
  );
}
