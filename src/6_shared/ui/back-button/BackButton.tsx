import ArrowIcon from '@shared/assets/icons/modern-arrow.svg?react';
import type { BackButtonProps } from '@shared/ui/back-button/types';
import { useNavigate } from 'react-router-dom';

const BackButton = ({ name = 'Go back' }: BackButtonProps) => {
  const navigate = useNavigate();

  return (
    <button
      className="text-primary hover:bg-accent active:bg-accent bg-bg-primary shadow-popover flex w-max items-center gap-2 rounded-2xl px-4 py-2 text-lg transition-transform duration-300 hover:text-white active:text-white"
      onClick={() => navigate(-1)}
    >
      <ArrowIcon className="h-4 w-4 rotate-180" />
      {name}
    </button>
  );
};

export default BackButton;
