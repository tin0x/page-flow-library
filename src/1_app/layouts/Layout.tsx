import useScrollToTop from '@shared/lib/hooks/ui/useScrollToTop';
import { Outlet } from 'react-router-dom';

const Layout = () => {
  useScrollToTop();

  return (
    <div className="grid flex-1 grid-cols-[auto_1fr] grid-rows-[1fr_1fr] [grid-template-areas:'aside_main']">
      <aside className="[grid-area:aside]">{/* Sidebar content goes here */}</aside>
      <main className="[grid-area:main]">
        <Outlet />
      </main>
    </div>
  );
};

export default Layout;
