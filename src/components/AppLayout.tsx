import { Outlet } from "react-router";
import ThemeToggle from "./ThemeToggle";

export default function AppLayout() {
  return (
    <>
      <header className="flex justify-between p-4.5 border border-border">
        <img src="/LOGO.png" alt="logo image" />
        <ThemeToggle />
      </header>
      <section className="container mx-auto p-4.5">
        <Outlet />
      </section>
    </>
  );
}
