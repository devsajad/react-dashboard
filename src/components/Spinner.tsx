import { CgSpinner } from "react-icons/cg";

export default function Spinner({ classNames }: { classNames?: string }) {
  return (
    <div className={`w-full flex justify-center ${classNames}`}>
      <CgSpinner className="animate-spin duration-300" />
    </div>
  );
}
