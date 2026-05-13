import { createBrowserRouter, Navigate, RouterProvider } from "react-router";

import AppLayout from "./components/AppLayout";
import { DarkModeProvider } from "./context/DarkModeContext";
import UserCreatePage from "./pages/UserCreatePage";
import UserEditPage from "./pages/UserEditPage";
import UsersListPage from "./pages/UsersListPage";

const router = createBrowserRouter([
  {
    element: <AppLayout />,
    children: [
      {
        index: true,
        element: <Navigate to="users" replace />,
      },
      {
        path: "users",
        element: <UsersListPage />,
      },
      {
        path: "users/new",
        element: <UserCreatePage />,
      },
      {
        path: "users/:id/edit",
        element: <UserEditPage />,
      },
    ],
  },
]);

export default function App() {
  return (
    <DarkModeProvider>
      <RouterProvider router={router} />
    </DarkModeProvider>
  );
}
