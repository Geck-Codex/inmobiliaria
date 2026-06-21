import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { RouterProvider } from 'react-router-dom';
import './index.css';
import { router } from './router';
import { StoreProvider } from './lib/store';
import { ToastProvider } from './components/shared/Toast';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ToastProvider>
      <StoreProvider>
        <RouterProvider router={router} />
      </StoreProvider>
    </ToastProvider>
  </StrictMode>
);
