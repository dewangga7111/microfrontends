import { rolesList } from "@/dummy/role";
import { Role } from "@/types/roles";

const simulateDelay = (ms = 500) => new Promise((resolve) => setTimeout(resolve, ms));

export const getRoles = async (params: Record<string, any> = {}, page = 1, limit = 10) => {
  await simulateDelay();
  let filtered = [...rolesList];
  if (params.role_name) {
    filtered = filtered.filter((r) =>
      r.role_name.toLowerCase().includes(params.role_name.toLowerCase())
    );
  }
  const total = filtered.length;
  const data = filtered.slice((page - 1) * limit, page * limit);
  return { data, total };
};

export const createRole = async (data: Omit<Role, "id">) => {
  await simulateDelay();
  const newRole: Role = {
    id: rolesList.length ? Math.max(...rolesList.map((r) => r.id)) + 1 : 1,
    ...data,
  };
  rolesList.push(newRole);
};

export const getRoleById = async (id: number): Promise<Role> => {
  await simulateDelay();
  const role = rolesList.find((r) => r.id === id);
  if (!role) throw new Error("Role not found");
  return role;
};

export const updateRole = async (id: number, data: Omit<Role, "id">) => {
  await simulateDelay();
  const idx = rolesList.findIndex((r) => r.id === id);
  if (idx === -1) throw new Error("Role not found");
  rolesList[idx] = { id, ...data };
};

export const deleteRole = async (_id: number) => {
  await simulateDelay();
  const idx = rolesList.findIndex((r) => r.id === _id);
  if (idx !== -1) rolesList.splice(idx, 1);
};
