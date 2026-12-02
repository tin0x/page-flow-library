import useAppDispatch from '@shared/lib/hooks/redux/useAppDispatch'
import useAppSelector from '@shared/lib/hooks/redux/useAppSelector'
import cn from '@shared/lib/utils/cn'
import { toastData } from '@shared/slices/toast/constants'
import { getToastState } from '@shared/slices/toast/model/selectors'
import { hiddenToast } from '@shared/slices/toast/model/toastSlice'
import { useEffect } from 'react'
import { createPortal } from 'react-dom'

const MS_DELAY = 4000;

const Toast = () => {
  const dispatch = useAppDispatch();
  const { type, customMessage, isOpen } = useAppSelector(getToastState);

  const title = toastData?.[type].title;
  const Icon = toastData?.[type].Icon;

  useEffect(() => {
    if (!isOpen) return;

    const id = setTimeout(() => {
      dispatch(hiddenToast());
    }, MS_DELAY);

    return () => clearTimeout(id);
  }, [dispatch, isOpen]);

  return createPortal(
    <div
      className={cn(
        'bg-bg-primary pointer-events-none fixed top-0 lg:top-auto mx-2 mt-2 right-0 lg:bottom-0 lg:mr-5 lg:mb-5 w-[calc(100%-1rem)] flex min-h-30 lg:w-120 translate-y-20 items-center gap-5 rounded-2xl p-4 opacity-0 duration-300 transition-all',
        {
          'pointer-events-auto translate-y-0 opacity-100': isOpen,
          'shadow-[inset_0px_0px_30px_rgba(34,197,94,0.5)]': type === 'success',
          'shadow-[inset_0_0_20px_rgba(239,68,68,0.5)]': type === 'error',
          'shadow-[inset_0_0_30px_rgba(234,179,8,0.5)]': type === 'warning',
        },
      )}
    >
      <Icon
        className={cn('h-14 w-14 shrink-0', {
          'text-green-500': type === 'success',
          'text-red-500': type === 'error',
          'text-yellow-500': type === 'warning',
        })}
      />
      <div className="flex flex-col gap-2 min-w-0">
        <span className="text-2xl">{title}</span>
        {customMessage && <p className="text-lg text-ellipsis overflow-hidden">{customMessage}</p>}
      </div>
    </div>,
    document.querySelector('#modal-root')!,
  );
};

export default Toast;
