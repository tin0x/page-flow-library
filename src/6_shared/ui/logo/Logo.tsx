import cn from '@shared/lib/utils/cn';
import type { LogoProps } from '@shared/ui/logo/types';
import { Link } from 'react-router-dom';

const Logo = ({ className, path }: LogoProps) => {
  const content = (
    <h1 className={cn('font-revue line-clamp-2 w-max text-center text-[30px] font-bold', className)}>
      Page Flow <span className="text-accent block">Library</span>
    </h1>
  );

  if (path && path.trim().length > 0) {
    return <Link to={path}>{content}</Link>;
  }

  return <div>{content}</div>;
};

export default Logo;
