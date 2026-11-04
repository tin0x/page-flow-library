import ArrowIcon from '@shared/assets/icons/modern-arrow.svg?react';
import type { BackButtonProps } from '@shared/ui/back-button/types';
import { useNavigate } from 'react-router-dom';

const BackButton = ({ name }: BackButtonProps) => {
  const navigate = useNavigate();

  return (
    <button
      className="text-primary flex w-max items-center gap-2 p-2 text-lg transition-transform duration-300 hover:scale-95"
      onClick={() => navigate(-1)}
    >
      <ArrowIcon className="h-4 w-4 rotate-180" />
      {name}
    </button>
  );
};

export default BackButton;
