import PrintDate from '@features/print-date/ui/PrintDate';
import useScrollToTop from '@shared/lib/hooks/ui/useScrollToTop';
import Cursor from '@shared/ui/cursor/Cursor';
import usePointerMove from '@shared/ui/cursor/usePointerMove';
import AsideWidget from '@widgets/aside-widget/ui/AsideWidget';
import HeaderWidget from '@widgets/header-widget/ui/HeaderWidget';
import UserSelectWidget from '@widgets/user-select-widget/ui/UserSelectWidget';
import { useRef } from 'react';
import { Outlet } from 'react-router-dom';

const Layout = () => {
  const cursorRef = useRef<HTMLDivElement | null>(null);
  usePointerMove(cursorRef);
  useScrollToTop();

  return (
    <div className="grid flex-1 grid-cols-[auto_1fr] grid-rows-[1fr]">
      <aside>
        <AsideWidget />
      </aside>
      <div className="grid grid-rows-[auto_1fr] px-12 py-9.5">
        <HeaderWidget>
          <PrintDate />
          <UserSelectWidget />
        </HeaderWidget>
        <main>
          <Outlet />
        </main>
      </div>
      <Cursor ref={cursorRef} />
    </div>
  );
};

export default Layout;
