import usePointerMove from '@shared/lib/hooks/ui/usePointerMove';
import { useRef } from 'react';
import { createPortal } from 'react-dom';

const Cursor = () => {
  const cursorRef = useRef<HTMLDivElement | null>(null);
  usePointerMove(cursorRef);

  return createPortal(
    <div
      className="border-accent pointer-events-none fixed top-0 left-0 z-9999 h-7 w-7 rounded-full border-4"
      id="custom-cursor"
      ref={cursorRef}
    ></div>,
    document.body,
  );
};

export default Cursor;
