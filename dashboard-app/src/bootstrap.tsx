import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { HeroUIProvider } from '@heroui/system';
import { useHref, useNavigate } from 'react-router-dom';
import { ThemeProvider as NextThemesProvider } from 'next-themes';
import DashboardPage from './pages/dashboard';
import './styles/globals.css';

function Provider({ children }: { children: React.ReactNode }) {
  const navigate = useNavigate();
  return (
    <HeroUIProvider navigate={navigate} useHref={useHref}>
      <NextThemesProvider attribute="class" defaultTheme="light">
        {children}
      </NextThemesProvider>
    </HeroUIProvider>
  );
}

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <BrowserRouter>
      <Provider>
        <DashboardPage />
      </Provider>
    </BrowserRouter>
  </React.StrictMode>
);
