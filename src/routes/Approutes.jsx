import { Routes, Route } from "react-router-dom";
import Home from "../pages/Home";
import Login from "../pages/Login";
import Dashboard from "../pages/Dashboard";
import MainLayout from "../layouts/Mainlayout";
import Users from "../pages/Users";
import AddUser from "../pages/AddUser";
import ProtectedRoutes from "./ProtectedRoutes";

export default function Approute() {
  return (
    <Routes>
      <Route path="/" element={<MainLayout />}>
        <Route index element={<Home />} />
        <Route path="dashboard" element={<Dashboard />} />
        <Route path="users" element={<Users />} />
         <Route
        path="add-user"
        element={
         
            <AddUser />
        }
      />
      </Route>
      <Route path="/login" element={<Login />}></Route>

     
    </Routes>
  );
}
