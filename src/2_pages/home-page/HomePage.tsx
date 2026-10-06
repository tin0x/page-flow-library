import useToggleTitle from '@shared/lib/hooks/ui/useToggleTitle';

const HomePage = () => {
  useToggleTitle('Home');

  return <div>Home Page</div>;
};

export default HomePage;
