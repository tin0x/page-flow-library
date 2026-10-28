import AuthLayout from '@app/layouts/AuthLayout';
import Layout from '@app/layouts/Layout';
import ProtectedOnlyPublic from '@app/routes/ProtectedOnlyPublic';
// import ProtectedRoute from '@app/routes/ProtectedRoute';
import HomePage from '@pages/home-page/HomePage';
import LoginPage from '@pages/login-page/LoginPage';
import RegisterPage from '@pages/register-page/RegisterPage';
import SearchResultPage from '@pages/search-result-page/ui/SearchResultPage';
import { createBrowserRouter } from 'react-router-dom';

const router = createBrowserRouter([
  {
    element: <Layout />,
    path: '/',
    children: [
      {
        index: true,
        element: <HomePage />,
      },
      {
        path: 'search-result',
        element: <SearchResultPage />,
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
