import App from '@app/App';
import AuthProvider from '@app/providers/auth/AuthProvider';
import ReduxProvider from '@app/providers/ReduxProvider';
import '@app/styles/tailwind.css';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <AuthProvider>
      <ReduxProvider>
        <App />
      </ReduxProvider>
    </AuthProvider>
  </StrictMode>,
);
