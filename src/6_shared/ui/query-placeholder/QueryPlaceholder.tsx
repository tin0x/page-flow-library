import Button from '@shared/ui/button/Button';
import { placeholderVariants } from '@shared/ui/query-placeholder/constants';
import type { QueryPlaceholderProps } from '@shared/ui/query-placeholder/types';

const QueryPlaceholder = ({ type, customMessage, customButtonText, onClick }: QueryPlaceholderProps) => {
  const Icon = placeholderVariants[type]?.icon;
  const message = customMessage ? customMessage : placeholderVariants[type]?.message;
  const buttonText = type !== 'emptyData' ? (customButtonText ?? placeholderVariants[type]?.buttonText) : null;

  return (
    <div className="flex h-full flex-col items-center justify-center gap-20">
      <Icon className="text-accent h-40 w-40" />
      <div className="text-xl">
        <p>{message}</p>
      </div>
      {buttonText && (
        <Button className="w-1/2" type="button" onClick={onClick} variant="primary">
          {buttonText}
        </Button>
      )}
    </div>
  );
};

export default QueryPlaceholder;
