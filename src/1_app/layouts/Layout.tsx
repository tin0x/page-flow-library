import PrintDate from '@features/print-date';
import SearchByName from '@features/search-by-name';
import useScrollToTop from '@shared/lib/hooks/ui/useScrollToTop';
import AsideWidget from '@widgets/aside-widget';
import HeaderWidget from '@widgets/header-widget';
import { UserSelectWidget } from '@widgets/user-select-widget';
import { Outlet } from 'react-router-dom';

const Layout = () => {
  useScrollToTop();

  return (
    <div className="grid flex-1 grid-cols-1 lg:grid-cols-[300px_1fr] lg:grid-rows-[1fr]">
      <AsideWidget />
      <div className="bg-bg-secondary grid min-w-0 grid-rows-[auto_1fr] px-4 pt-4 pb-20 lg:px-12 lg:py-9.5">
        <HeaderWidget>
          <SearchByName className='flex-2' />
          <PrintDate className='flex-1 xl:block hidden' />
          <UserSelectWidget className='lg:flex-1 flex-0' />
        </HeaderWidget>
        <main className="flex min-w-0 flex-col">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default Layout;
