import { useEffect } from 'react';

const usePointerMove = (ref: React.RefObject<HTMLDivElement | null>) => {
  useEffect(() => {
    const cursor = ref.current;

    if (!cursor) return;

    let x = 0;
    let y = 0;

    const handlePointerMove = (event: MouseEvent) => {
      x = event.clientX;
      y = event.clientY;

      cursor.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`;
    };

    document.addEventListener('mousemove', handlePointerMove);

    return () => document.removeEventListener('mousemove', handlePointerMove);
  }, [ref]);
};

export default usePointerMove;
