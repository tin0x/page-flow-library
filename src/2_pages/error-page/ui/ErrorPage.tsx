import QueryPlaceholder from '@shared/ui/query-placeholder/QueryPlaceholder';
import { useNavigate } from 'react-router-dom';

const ErrorPage = () => {
  const navigate = useNavigate();

  return (
    <section className="h-full">
      <QueryPlaceholder type="invalidPath" onClick={() => navigate('/', { replace: true })} />
    </section>
  );
};

export default ErrorPage;
