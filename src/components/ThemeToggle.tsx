import { HiOutlineMoon, HiOutlineSun } from "react-icons/hi";
import useDarkMode from "../hooks/useDarkMode";

export default function ThemeToggle() {
  const { isDarkMode, toggleDarkMode } = useDarkMode();

  return (
    <button onClick={() => toggleDarkMode((prev) => !prev)}>
      {isDarkMode ? (
        <HiOutlineMoon className="text-2xl" />
      ) : (
        <HiOutlineSun className="text-2xl" />
      )}
    </button>
  );
}
