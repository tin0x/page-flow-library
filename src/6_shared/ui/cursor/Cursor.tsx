import type { CursorProps } from '@shared/ui/cursor/types';

const Cursor = ({ ref }: CursorProps) => {
  return (
    <div
      className="border-accent text-accent rounded-circle pointer-events-none fixed z-9999  h-7 w-7 border-4"
      id='custom-cursor'
      ref={ref}
    >
    </div>
  );
};

export default Cursor;
