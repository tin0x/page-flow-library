import router from '@app/routes/router';
import Cursor from '@shared/ui/cursor/Cursor';
import { RouterProvider } from 'react-router-dom';

const App = () => {
  return (
    <>
      <RouterProvider router={router} />
      <Cursor />
    </>
  );
};

export default App;
