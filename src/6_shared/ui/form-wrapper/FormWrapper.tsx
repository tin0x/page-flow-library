import cn from '@shared/lib/utils/cn';
import type { FormWrapperProps } from '@shared/ui/form-wrapper/types';
import Logo from '@shared/ui/logo/Logo';
import { Link } from 'react-router-dom';

const FormWrapper = ({ className, title, subtitle, hintText, linkText, hintPath, children }: FormWrapperProps) => {
  const hasHint = hintPath && hintText && linkText;

  return (
    <div
      className={cn(
        'flex h-full w-full md:w-1/2 mx-auto flex-col items-center shadow-popover gap-5 rounded-xl bg-white px-10 py-8 xl:px-17.5 xl:py-15',
        className,
      )}
    >
      <Logo className='text-[20px] md:text-[30px]' />
      <div className="flex flex-col items-center gap-4">
        <h1 className="text-xl">{title}</h1>
        <span className="text-primary">{subtitle}</span>
      </div>
      {children}
      {hasHint && (
        <div className="flex gap-2">
          <span>{hintText}</span>
          <Link className="underline" to={hintPath}>
            {linkText}
          </Link>
        </div>
      )}
    </div>
  );
};

export default FormWrapper;
