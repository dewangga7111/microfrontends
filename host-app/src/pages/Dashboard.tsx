import React from 'react';
import ErrorBoundary from "../components/error-boundary";

const Dashboard = React.lazy(() => import('dashboard_app/Dashboard'));

const DashboardPage = () => {

  return (
    <ErrorBoundary componentName="Dashboard">
      <React.Suspense fallback={
        <div className="min-h-screen flex items-center justify-center bg-gray-50">
          <div className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
        </div>
      }>
        <Dashboard />
      </React.Suspense>
    </ErrorBoundary>
  );
};

export default DashboardPage;
