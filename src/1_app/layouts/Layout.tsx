import useScrollToTop from '@shared/lib/hooks/ui/useScrollToTop';
import Cursor from '@shared/ui/cursor/Cursor';
import usePointerMove from '@shared/ui/cursor/usePointerMove';
import AsideWidget from '@widgets/aside-widget/ui/AsideWidget';
import { useRef } from 'react';
import { Outlet } from 'react-router-dom';

const Layout = () => {
  const cursorRef = useRef<HTMLDivElement | null>(null);
  usePointerMove(cursorRef);
  useScrollToTop();

  return (
    <div className="grid flex-1 grid-cols-[auto_1fr] grid-rows-[1fr] [grid-template-areas:'aside_main']">
      <aside className="[grid-area:aside]">
        <AsideWidget />
      </aside>
      <main className="px-12 py-9.5 [grid-area:main]">
        <Outlet />
      </main>
      <Cursor ref={cursorRef} />
    </div>
  );
};

export default Layout;
