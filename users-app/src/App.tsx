import { Routes, Route, Navigate } from "react-router-dom";
import UsersTable from "./pages/users/views/users-table";
import UserAdd from "./pages/users/views/user-add";
import UserEdit from "./pages/users/views/user-edit";

export default function App() {
  return (
    <Routes>
      <Route path="/users" element={<UsersTable />} />
      <Route path="/users/add" element={<UserAdd />} />
      <Route path="/users/edit/:id" element={<UserEdit />} />
      <Route path="*" element={<Navigate to="/users" replace />} />
    </Routes>
  );
}
