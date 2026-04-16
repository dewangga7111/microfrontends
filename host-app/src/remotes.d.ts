declare module 'dashboard_app/Dashboard' {
  const Dashboard: React.ComponentType;
  export default Dashboard;
}

declare module 'auth_app/LoginPage' {
  const LoginPage: React.ComponentType;
  export default LoginPage;
}

declare module 'auth_app/Page403' {
  const Page403: React.ComponentType;
  export default Page403;
}

declare module 'users_app/UsersTable' {
  const UsersTable: React.ComponentType;
  export default UsersTable;
}

declare module 'users_app/UserAdd' {
  const UserAdd: React.ComponentType;
  export default UserAdd;
}

declare module 'users_app/UserEdit' {
  const UserEdit: React.ComponentType;
  export default UserEdit;
}

declare module 'roles_app/RolesTable' {
  const RolesTable: React.ComponentType;
  export default RolesTable;
}

declare module 'roles_app/RoleAdd' {
  const RoleAdd: React.ComponentType;
  export default RoleAdd;
}

declare module 'roles_app/RoleEdit' {
  const RoleEdit: React.ComponentType;
  export default RoleEdit;
}

declare module 'roles_app/RolePermission' {
  const RolePermission: React.ComponentType;
  export default RolePermission;
}

declare module 'shared_app/ConfirmationContext' {
  export const ConfirmationProvider: React.ComponentType<{ children: React.ReactNode }>;
  export const useConfirmation: () => {
    confirm: (params: {
      message: string;
      onConfirm: () => void;
      header?: string;
      cancelText?: string;
      confirmText?: string;
    }) => void;
  };
}

declare module "shared_app/ManagedPopover" {
  export const ManagedPopover: React.ComponentType<{
    children: React.ReactNode,
    trigger: React.ReactNode,
    placement?: string
  }>;
}
