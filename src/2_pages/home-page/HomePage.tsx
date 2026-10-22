import useToggleTitle from '@shared/lib/hooks/ui/useToggleTitle';
import HeaderWidget from '@widgets/header-widget/ui/HeaderWidget';

const HomePage = () => {
  useToggleTitle('Home');

  return (
    <div className='flex flex-col gap-12.5'>
      <HeaderWidget />
    </div>
  );
};

export default HomePage;
