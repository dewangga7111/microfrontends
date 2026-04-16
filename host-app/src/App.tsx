import { lazy, Suspense } from "react";
import { Route, Routes } from "react-router-dom";

// Layouts
import DashboardLayout from "@/layouts/dashboard";
import ErrorBoundary from "./components/error-boundary";

// Remote: Dashboard from dashboard_app
const Dashboard = lazy(() => import('dashboard_app/Dashboard'));

// Remote: Auth pages from auth_app
const Login = lazy(() => import('auth_app/LoginPage'));
const Page403 = lazy(() => import('auth_app/Page403'));

// Remote: Users pages from users_app
const UsersTable = lazy(() => import('users_app/UsersTable'));
const UserAdd = lazy(() => import('users_app/UserAdd'));
const UserEdit = lazy(() => import('users_app/UserEdit'));

// Remote: Roles pages from roles_app
const RolesTable = lazy(() => import('roles_app/RolesTable'));
const RoleAdd = lazy(() => import('roles_app/RoleAdd'));
const RoleEdit = lazy(() => import('roles_app/RoleEdit'));
const RolePermission = lazy(() => import('roles_app/RolePermission'));

function App() {
  return (
    <Routes>
      {/* Dashboard Routes */}
      <Route element={<DashboardLayout />}>
        <Route path="/" element={<ErrorBoundary componentName="Dashboard"><Suspense fallback={null}><Dashboard /></Suspense></ErrorBoundary>} />

        {/* Users Module — remote */}
        <Route path="/users" element={<ErrorBoundary componentName="UsersTable"><Suspense fallback={null}><UsersTable /></Suspense></ErrorBoundary>} />
        <Route path="/users/add" element={<ErrorBoundary componentName="UserAdd"><Suspense fallback={null}><UserAdd /></Suspense></ErrorBoundary>} />
        <Route path="/users/edit/:id" element={<ErrorBoundary componentName="UserEdit"><Suspense fallback={null}><UserEdit /></Suspense></ErrorBoundary>} />

        {/* Roles Module — remote */}
        <Route path="/roles" element={<ErrorBoundary componentName="RolesTable"><Suspense fallback={null}><RolesTable /></Suspense></ErrorBoundary>} />
        <Route path="/roles/add" element={<ErrorBoundary componentName="RoleAdd"><Suspense fallback={null}><RoleAdd /></Suspense></ErrorBoundary>} />
        <Route path="/roles/edit/:id" element={<ErrorBoundary componentName="RoleEdit"><Suspense fallback={null}><RoleEdit /></Suspense></ErrorBoundary>} />
        <Route path="/roles/permission/:id" element={<ErrorBoundary componentName="RolePermission"><Suspense fallback={null}><RolePermission /></Suspense></ErrorBoundary>} />
      </Route>

      {/* Auth Routes — remote */}
      <Route path="/auth/login" element={<ErrorBoundary componentName="Login"><Suspense fallback={null}><Login /></Suspense></ErrorBoundary>} />
      <Route path="/403" element={<ErrorBoundary componentName="Page403"><Suspense fallback={null}><Page403 /></Suspense></ErrorBoundary>} />

      {/* 404 */}
      <Route path="*" element={<div className="flex min-h-screen items-center justify-center"><h1 className="text-4xl">404 - Page Not Found</h1></div>} />
    </Routes>
  );
}

export default App;
