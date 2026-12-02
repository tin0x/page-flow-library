import router from '@app/routes/router';
import Toast from '@shared/slices/toast/ui/Toast';
import Cursor from '@shared/ui/cursor/Cursor';
import { RouterProvider } from 'react-router-dom';

const App = () => {
  return (
    <>
      <RouterProvider router={router} />
      <Cursor />
      <Toast />
    </>
  );
};

export default App;
