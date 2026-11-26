import cn from '@shared/lib/utils/cn';
import Logo from '@shared/ui/logo/Logo';
import { navigationLinks } from '@widgets/aside-widget/constants';
import type { AsideWidgetProps } from '@widgets/aside-widget/types';
import { NavLink } from 'react-router-dom';

const AsideWidget = ({ className }: AsideWidgetProps) => {
  return (
    <div className={cn(className, 'sticky top-0 left-0 flex h-dvh flex-col justify-between py-9.5')}>
      <div className="flex flex-col gap-25 px-16.5">
        <Logo path="/" />
        <nav>
          <ul className="flex flex-col text-lg">
            {navigationLinks.map((link) => (
              <li key={link.name}>
                <NavLink
                  className={({ isActive }) =>
                    cn(
                      'text-secondary hover:text-primary focus-visible:text-primary flex items-center gap-4 py-5 transition-colors outline-none',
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
                        {link.name}
                      </>
                    );
                  }}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <p className="text-secondary px-4 text-center">{`© ${new Date().getUTCFullYear()} Page Flow Library. Licensed under MIT.`}</p>
    </div>
  );
};

export default AsideWidget;
