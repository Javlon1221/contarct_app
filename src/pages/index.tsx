import { lazy } from "react";
import { useRoutes } from "react-router-dom";
import StudentsView from "../pages/students/StudentsView";
import StudentsPanel from "../components/students/StudentsPanel";
import Login from "./login/Login";
import Dashboard from "./dashboard/Dashboard";
import DashboardProfile from "../components/dashboard/DashboardProfile";
import ContractKIUT from "../components/students/ContractKIUT";
import StudentTable from "../components/dashboard/StudentTable";
// import StudentAdd from "../components/dashboard/StudentAdd";

const Layout = lazy(() => import("./Layout"));

const MainRoute = () => {
  return useRoutes([
    {
      path: "/",
      element: <Layout />,
      children: [
        {
          path: "studentsview",
          element: <StudentsView />,
          children: [
            {
              path: "studentmain",
              element: <StudentsPanel />,
            },
            {
              path: "contract",
              element: <ContractKIUT />,
            },
          ],
        },
      ],
    },
    {
      path: "/login",
      element: <Login />,
    },
    {
      path: "/dashboard",
      element: <Dashboard />,
      children: [
        {
          path: "profile",
          element: <DashboardProfile />,
        },
        {
          path: "table",
          element: <StudentTable />,
        },
        // {
        //   path: "add",
        //   element: <StudentAdd />,
        // }
      ],
    },
  ]);
};

export default MainRoute;
