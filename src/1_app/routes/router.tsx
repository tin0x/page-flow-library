import AuthLayout from '@app/layouts/AuthLayout';
import Layout from '@app/layouts/Layout';
import ProtectedOnlyPublic from '@app/routes/ProtectedOnlyPublic';
import ProtectedRoute from '@app/routes/ProtectedRoute';
import HomePage from '@pages/home-page/HomePage';
import LoginPage from '@pages/login-page/LoginPage';
import RegisterPage from '@pages/register-page/RegisterPage';
import { createBrowserRouter } from 'react-router-dom';

const router = createBrowserRouter([
  {
    element: <Layout />,
    path: '/',
    children: [
      {
        element: <ProtectedRoute />,
        children: [
          {
            path: 'home',
            element: <HomePage />,
          },
        ],
      },
    ],
  },
  {
    element: <AuthLayout />,
    path: '/',
    children: [
      {
        element: <ProtectedOnlyPublic />,
        children: [
          {
            path: 'register',
            element: <RegisterPage />,
          },
          {
            path: 'login',
            element: <LoginPage />,
          },
        ],
      },
    ],
  },
]);

export default router;
