import cn from '@shared/lib/utils/cn';
import Logo from '@shared/ui/logo/Logo';
import { navigationLinks } from '@widgets/aside-widget/constants';
import type { AsideWidgetProps } from '@widgets/aside-widget/types';
import { NavLink } from 'react-router-dom';

const AsideWidget = ({ className }: AsideWidgetProps) => {
  return (
    <aside
      className={cn(
        'bg-bg-primary fixed inset-x-0 bottom-0 z-40 border-t lg:sticky lg:top-0 lg:left-0 lg:flex lg:h-dvh lg:flex-col lg:justify-between lg:border-t-0 lg:py-9.5',
        className,
      )}
    >
      <div className="flex flex-col lg:gap-25 lg:px-16.5">
        <div className="hidden lg:block">
          <Logo path="/" />
        </div>

        <nav>
          <ul className="flex items-center justify-around lg:flex-col lg:items-stretch lg:text-lg">
            {navigationLinks.map((link) => (
              <li key={link.name}>
                <NavLink
                  className={({ isActive }) =>
                    cn(
                      'text-secondary hover:text-primary focus-visible:text-primary flex flex-col items-center gap-1 py-2 text-xs transition-colors outline-none lg:flex-row lg:gap-4 lg:py-5 lg:text-lg',
                      { 'text-primary': isActive },
                    )
                  }
                  to={link.path}
                >
                  {({ isActive }) => {
                    const IconComponent = link.Icon;
                    return (
                      <>
                        <IconComponent
                          className={cn('text-secondary h-5 w-5 transition-colors', {
                            'text-primary': isActive,
                          })}
                        />
                        <span>{link.name}</span>
                      </>
                    );
                  }}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <p className="text-secondary hidden px-4 text-center lg:block">
        © {new Date().getUTCFullYear()} Page Flow Library. Licensed under MIT.
      </p>
    </aside>
  );
};

export default AsideWidget;
