import React from "react";
// import NavBar from "./ui/Navbar";
import AppLayout from "./HomePageLayout";
import Login from "./pages/Login";
import SignUp from "./pages/SignUp";
import DashBoardLayout from "./ui/Dashboard_ui/DashBoardLayout";
import AdminLayout from "./ui/Admin_ui/AdminLayout";
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import "./App.css";

const router = createBrowserRouter([
  {
    path: "/",
    element: <AppLayout />,
  },
  { path: "login", Component: Login },
  { path: "register", Component: SignUp },
  { path: "dashboard", Component: DashBoardLayout },
  { path: "admin-dashboard", Component: AdminLayout },
]);

const App: React.FC = () => {
  return (
    <div>
      {/* <NavBar/> */}
      <RouterProvider router={router} />
    </div>
  );
};

export default App;
