import { createBrowserRouter } from "react-router-dom";
import ProtectedRouter from "../pages/auth/ProtectedRouter";
import LoginUser from "../pages/auth/LoginUserPage";
import LoginAdmin from "../pages/auth/LoginAdminPage";
import LoginCompany from "../pages/auth/LoginCompanyPage";
import RegisterUser from "../pages/auth/RegisterUserPage";
import RegisterAdmin from "../pages/auth/RegisterAdminPage";
import RegisterCompany from "../pages/auth/RegisterCompanyPage";

export const router = createBrowserRouter([
  {
    path: "/login/user",
    element: 
    (
    <ProtectedRouter>
      <LoginUser />
      </ProtectedRouter>),
  },
   {
    path: "/login/admin",
    element:
    (
    <ProtectedRouter>
    <LoginAdmin />
    </ProtectedRouter>)
  },
   {
    path: "/login/company",
    element:
    (
    <ProtectedRouter>
    <LoginCompany />
    </ProtectedRouter>),
  },
  {
    path: "/register/user",
    element: 
    (
    <ProtectedRouter>
    <RegisterUser />
    </ProtectedRouter>)
  },
  {
    path: "/register/admin",
    element: 
    (
    <ProtectedRouter>
    <RegisterAdmin />
    </ProtectedRouter>),
  },
  {
    path: "/register/company",
    element: 
    (
    <ProtectedRouter>
    <RegisterCompany />
    </ProtectedRouter>),
  }
]);
export default router;