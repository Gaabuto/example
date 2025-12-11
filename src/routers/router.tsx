import { createBrowserRouter } from "react-router-dom";
import ProtectedRouter from "../pages/auth/ProtectedRouter";
import LoginPage from "../pages/auth/LoginUserPage";

export const router = createBrowserRouter([
  {
    path: "/",
    element:
      <Home />
  },
  {
    path: "/home",
    element: (
      <ProtectedRouter>
        <Home />
      </ProtectedRouter>
    ),
  },
  {
    path: "/login",
    element: <Login />,
  },
  {
    path: "/register",
    element: <RegisterForm />,
  },
  {
    path: "/category",
    element: (
      <ProtectedRouter>
        <CategoryManagement />
      </ProtectedRouter>
    ),
  },
  {
    path: "/product",
    element: (
      <ProtectedRouter>
        <ProductManagement />
      </ProtectedRouter>
    ),
  },
]);
export default router;