import useToggleTitle from '@shared/lib/hooks/ui/useToggleTitle';
import QueryPlaceholder from '@shared/ui/query-placeholder/QueryPlaceholder';
import { useNavigate } from 'react-router-dom';

const ErrorPage = () => {
  const navigate = useNavigate();
  useToggleTitle('Error');

  return (
    <section className="h-full">
      <QueryPlaceholder type="invalidPath" onClick={() => navigate('/', { replace: true })} />
    </section>
  );
};

export default ErrorPage;
