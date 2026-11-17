import cn from '@shared/lib/utils/cn';
import type { ListOfTabsProps } from '@shared/ui/list-of-tabs/types';
import { NavLink } from 'react-router-dom';

const ListOfTabs = ({ tabs }: ListOfTabsProps) => {
  return (
    <ul className="bg-bg-primary flex w-max overflow-hidden rounded-full py-4 text-xl shadow-md">
      {tabs.map((tab) => (
        <li key={tab.path}>
          <NavLink
            to={tab.path}
            className={({ isActive }) =>
              cn('hover:bg-accent px-5 py-4 hover:text-white', { 'bg-accent text-white': isActive })
            }
          >
            {tab.name}
          </NavLink>
        </li>
      ))}
    </ul>
  );
};

export default ListOfTabs;
