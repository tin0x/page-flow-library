import { createPortal } from 'react-dom';
import { ScaleLoader } from 'react-spinners';

const Loader = () => {
  const portalRoot = document.querySelector('#modal-root');

  if (!portalRoot) return null;

  return createPortal(
    <div className="bg-bg-primary fixed inset-0 z-50 flex items-center justify-center">
      <ScaleLoader
        color="#f27851"
        height={70}
        width={8}
        radius={4}
        margin={4}
      />
    </div>,
    portalRoot,
  );
};

export default Loader;