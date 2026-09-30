import type { LogoProps } from '@shared/ui/logo/types';
import { Link } from 'react-router-dom';

const Logo = ({ path }: LogoProps) => {
  const content = (
    <p className="line-clamp-2 w-max text-center text-[30px] font-bold">
      Page Flow <span className="block text-[#FA7C54]">Library</span>
    </p>
  );

  if (path && path.trim().length > 0) {
    return <Link to={path}>{content}</Link>;
  }

  return <div>{content}</div>;
};

export default Logo;
