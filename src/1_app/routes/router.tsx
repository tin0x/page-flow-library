import AuthLayout from '@app/layouts/AuthLayout';
import Layout from '@app/layouts/Layout';
import ProtectedOnlyPublic from '@app/routes/ProtectedOnlyPublic';
import ProtectedRoute from '@app/routes/ProtectedRoute';
import AboutPage from '@pages/about-page';
import BookPage from '@pages/book-page';
import ErrorPage from '@pages/error-page';
import HomePage from '@pages/home-page';
import LoginPage from '@pages/login-page';
import MyShelfPage from '@pages/my-shelf-page';
import ProfilePage from '@pages/profile-page';
import RegisterPage from '@pages/register-page';
import SearchPage from '@pages/search-page';
import SearchResultPage from '@pages/search-result-page';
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
          {
            path: 'profile',
            element: <ProfilePage />,
          },
          {
            path: 'about',
            element: <AboutPage />,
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
