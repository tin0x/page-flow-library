import useToggleTitle from '@shared/lib/hooks/ui/useToggleTitle';
import GreetingHeading from '@shared/ui/greeting-heading/GreetingHeading';
import BooksSliderWidget from '@widgets/books-slider-widget/ui/BooksSliderWidget';

const HomePage = () => {
  useToggleTitle('Home');

  return (
    <div className="flex flex-col gap-12.5">
      <GreetingHeading />
      <BooksSliderWidget title="Trending this Week" category={{ type: 'trending', value: 'weekly' }} />
      <BooksSliderWidget title="Classic Fiction" category={{ type: 'subjects', value: 'fiction' }} />
      <BooksSliderWidget title="Classic Romance" category={{ type: 'subjects', value: 'romance' }} />
      <BooksSliderWidget title="Classic Mystery" category={{ type: 'subjects', value: 'mystery' }} />
      <BooksSliderWidget title="Classic Fantasy" category={{ type: 'subjects', value: 'fantasy' }} />
    </div>
  );
};

export default HomePage;
