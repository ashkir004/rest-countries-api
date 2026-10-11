import React from 'react';
import ReactDOM from 'react-dom/client';
import { RouterProvider } from 'react-router/dom';

import './index.css'
import './App.css'
import ThemeProvider from './components/ThemeProvider/ThemeProvider.tsx';
import { router } from './routes/routes';
import type { ClientOnErrorFunction } from 'react-router';

const onRouterError: ClientOnErrorFunction = (
  error,
  { location, params, pattern, errorInfo },
) => {
  console.error('React Router error', {
    error,
    location,
    params,
    pattern,
    errorInfo,
  });
};

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <ThemeProvider>
      <RouterProvider router={router} onError={onRouterError} />
    </ThemeProvider>
  </React.StrictMode>
)
