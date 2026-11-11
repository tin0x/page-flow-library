import PrintDate from '@features/print-date/ui/PrintDate';
import SearchByName from '@features/search-by-name';
import useScrollToTop from '@shared/lib/hooks/ui/useScrollToTop';
import AsideWidget from '@widgets/aside-widget/ui/AsideWidget';
import HeaderWidget from '@widgets/header-widget/ui/HeaderWidget';
import UserSelectWidget from '@widgets/user-select-widget/ui/UserSelectWidget';
import { Outlet } from 'react-router-dom';

const Layout = () => {
  useScrollToTop();

  return (
    <div className="grid flex-1 grid-cols-[auto_1fr] grid-rows-[1fr]">
      <aside>
        <AsideWidget />
      </aside>
      <div className="bg-bg-secondary grid min-w-0 grid-rows-[auto_1fr] px-12 py-9.5">
        <HeaderWidget>
          <SearchByName />
          <PrintDate />
          <UserSelectWidget />
        </HeaderWidget>
        <main className="flex min-w-0 flex-col">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default Layout;
