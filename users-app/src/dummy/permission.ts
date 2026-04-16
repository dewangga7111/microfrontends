export type Permission = {
  function_id: string;
  read: 'Y' | 'N';
  create: 'Y' | 'N';
  update: 'Y' | 'N';
  delete: 'Y' | 'N';
};

export const permissionList: Permission[] = [
  { function_id: "HOME_PAGE", read: "Y", create: "Y", update: "Y", delete: "Y" },
  { function_id: "USERS_PAGE", read: "Y", create: "Y", update: "Y", delete: "Y" },
  { function_id: "ROLES_PAGE", read: "Y", create: "Y", update: "Y", delete: "Y" },
];
