import AuthLayout from '@app/layouts/AuthLayout';
import Layout from '@app/layouts/Layout';
import ProtectedOnlyPublic from '@app/routes/ProtectedOnlyPublic';
import ProtectedRoute from '@app/routes/ProtectedRoute';
import BookPage from '@pages/book-page/ui/BookPage';
import ErrorPage from '@pages/error-page/ui/ErrorPage';
// import ProtectedRoute from '@app/routes/ProtectedRoute';
import HomePage from '@pages/home-page/HomePage';
import LoginPage from '@pages/login-page/LoginPage';
import RegisterPage from '@pages/register-page/RegisterPage';
import SearchPage from '@pages/search-page/ui/SearchPage';
import SearchResultPage from '@pages/search-result-page/ui/SearchResultPage';
import { createBrowserRouter } from 'react-router-dom';

const router = createBrowserRouter([
  {
    element: <Layout />,
    errorElement: <ErrorPage />,
    path: '/',
    children: [
      {
        element: <ProtectedRoute />,
        children: [
          {
            index: true,
            element: <HomePage />,
          },
          {
            path: 'search',
            element: <SearchPage />,
          },
          {
            path: 'search-result',
            element: <SearchResultPage />,
          },
          {
            path: 'book',
            element: <BookPage />,
          },
        ],
      },
    ],
  },
  {
    element: <AuthLayout />,
    errorElement: <ErrorPage />,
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
