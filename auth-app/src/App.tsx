import { Routes, Route, Navigate } from 'react-router-dom';
import LoginPage from './pages/login';
import Page403 from './pages/403';

export default function App() {
  return (
    <Routes>
      <Route path="/auth/login" element={<LoginPage />} />
      <Route path="/403" element={<Page403 />} />
      <Route path="*" element={<Navigate to="/auth/login" replace />} />
    </Routes>
  );
}
