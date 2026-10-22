import useScrollToTop from '@shared/lib/hooks/ui/useScrollToTop';
import Cursor from '@shared/ui/cursor/Cursor'
import usePointerMove from '@shared/ui/cursor/usePointerMove'
import { useRef } from 'react'
import { Outlet } from 'react-router-dom';

const AuthLayout = () => {
  const cursorRef = useRef<HTMLDivElement | null>(null);
  usePointerMove(cursorRef)
  useScrollToTop();

  return (
    <div className="flex flex-1 flex-col">
      <main className="flex flex-1 flex-col">
        <Outlet />
      </main>
      <Cursor ref={cursorRef}/>
    </div>
  );
};

export default AuthLayout;
