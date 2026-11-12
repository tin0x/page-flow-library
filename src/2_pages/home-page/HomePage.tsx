import useToggleTitle from '@shared/lib/hooks/ui/useToggleTitle';
import GreetingHeading from '@shared/ui/greeting-heading/GreetingHeading';
import BooksSliderWidget from '@widgets/books-slider-widget/ui/BooksSliderWidget';

const HomePage = () => {
  useToggleTitle('Home');

  return (
    <div className="flex flex-col gap-12.5">
      <GreetingHeading />
      <BooksSliderWidget title="Trending this Week" category={{ type: 'trending', value: 'weekly' }} />
    </div>
  );
};

export default HomePage;
