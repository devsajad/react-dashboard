import { type ReactNode } from "react";
import Spinner from "./Spinner";

type ButtonProps = {
  children: ReactNode;
  color?: "primary" | "success" | "danger";
  loading?: boolean;
  onClick?: () => void;
  type?: "button" | "submit";
  className?: string;
  disabled?: boolean;
};

export default function Button({
  children,
  color = "primary",
  loading = false,
  onClick,
  type = "button",
  className = "",
  disabled,
}: ButtonProps) {
  const colorStyles = {
    primary: "text-blue-600 bg-blue-50 border-blue-200 hover:bg-blue-100",
    success: "text-green-600 bg-green-50 border-green-200 hover:bg-green-100",
    danger: "text-red-600 bg-red-50 border-red-200 hover:bg-red-100",
  };

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={loading || disabled}
      className={`px-3 py-1 text-sm rounded border transition-colors flex items-center justify-center gap-2 disabled:opacity-60 ${colorStyles[color]} ${className}`}
    >
      {loading ? <Spinner classNames="text-sm" /> : children}
    </button>
  );
}
