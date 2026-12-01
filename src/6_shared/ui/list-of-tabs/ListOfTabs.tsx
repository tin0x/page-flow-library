import cn from '@shared/lib/utils/cn';
import type { ListOfTabsProps } from '@shared/ui/list-of-tabs/types';
import { NavLink } from 'react-router-dom';

const ListOfTabs = ({ tabs }: ListOfTabsProps) => {
  return (
    <ul className="flex self-center text-xl sm:self-start md:w-max">
      {tabs.map((tab) => (
        <li
          className="bg-bg-primary overflow-hidden py-4 shadow-md first:rounded-l-full last:rounded-r-full"
          key={tab.path}
        >
          <NavLink
            to={tab.path}
            className={({ isActive }) =>
              cn('px-5 py-4 hover:bg-black/10 hover:text-black', {
                'bg-tab-all text-tab-all-accent hover:bg-tab-all hover:text-tab-text': isActive && tab.name === 'All',
                'bg-tab-reading hover:bg-tab-reading text-tab-reading-accent hover:text-tab-text':
                  isActive && tab.name === 'Reading',
                'bg-tab-finished text-tab-finished-accent hover:bg-tab-finished hover:text-tab-text':
                  isActive && tab.name === 'Finished',
                'bg-tab-favorites text-tab-favorites-accent hover:bg-tab-favorites hover:text-tab-text':
                  isActive && tab.name === 'Favorites',
              })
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
