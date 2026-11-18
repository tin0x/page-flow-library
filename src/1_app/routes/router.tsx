import AuthLayout from '@app/layouts/AuthLayout';
import Layout from '@app/layouts/Layout';
import ProtectedOnlyPublic from '@app/routes/ProtectedOnlyPublic';
import ProtectedRoute from '@app/routes/ProtectedRoute';
import BookPage from '@pages/book-page/BookPage';
import ErrorPage from '@pages/error-page/ErrorPage';
// import ProtectedRoute from '@app/routes/ProtectedRoute';
import HomePage from '@pages/home-page/HomePage';
import LoginPage from '@pages/login-page/LoginPage';
import MyShelfPage from '@pages/my-shelf-page/ui/MyShelfPage';
import RegisterPage from '@pages/register-page/RegisterPage';
import SearchPage from '@pages/search-page/SearchPage';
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
          {
            path: 'my-shelf/:tab',
            element: <MyShelfPage />,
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
