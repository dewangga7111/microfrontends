import { Routes, Route, Navigate } from "react-router-dom";
import RolesTable from "./pages/roles/views/roles-table";
import RoleAdd from "./pages/roles/views/role-add";
import RoleEdit from "./pages/roles/views/role-edit";
import RolePermission from "./pages/roles/views/role-permission";

export default function App() {
  return (
    <Routes>
      <Route path="/roles" element={<RolesTable />} />
      <Route path="/roles/add" element={<RoleAdd />} />
      <Route path="/roles/edit/:id" element={<RoleEdit />} />
      <Route path="/roles/permission/:id" element={<RolePermission />} />
      <Route path="*" element={<Navigate to="/roles" replace />} />
    </Routes>
  );
}
