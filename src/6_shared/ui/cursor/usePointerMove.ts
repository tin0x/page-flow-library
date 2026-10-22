import { useEffect } from 'react';

const usePointerMove = ( ref : React.RefObject<HTMLDivElement | null> ) => {
  useEffect(() => {
    const cursor = ref.current;

    if (!cursor) return;

    let x = 0;
    let y = 0;

    const handlePointerMove = (event: PointerEvent) => {
      x = event.clientX;
      y = event.clientY;

      cursor.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`;
    };

    document.addEventListener('pointermove', handlePointerMove);

    return () => document.removeEventListener('pointermove', handlePointerMove);
  }, [ref]);
};

export default usePointerMove;
