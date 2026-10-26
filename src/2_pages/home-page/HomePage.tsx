import useToggleTitle from '@shared/lib/hooks/ui/useToggleTitle';

const HomePage = () => {
  useToggleTitle('Home');

  return <div className="flex flex-col gap-12.5">Home Page</div>;
};

export default HomePage;
