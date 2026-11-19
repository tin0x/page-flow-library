import ArrowIcon from '@shared/assets/icons/modern-arrow.svg?react';
import type { BackButtonProps } from '@shared/ui/back-button/types';
import { useNavigate } from 'react-router-dom';

const BackButton = ({ name = 'Go back' }: BackButtonProps) => {
  const navigate = useNavigate();

  return (
    <button
      className="text-primary hover:bg-accent flex w-max bg-bg-primary shadow-popover items-center gap-2 py-2 px-4 text-lg transition-transform duration-300 hover:text-white rounded-2xl"
      onClick={() => navigate(-1)}
    >
      <ArrowIcon className="h-4 w-4 rotate-180" />
      {name}
    </button>
  );
};

export default BackButton;
