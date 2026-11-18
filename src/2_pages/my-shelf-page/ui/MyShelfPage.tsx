import { tabsData } from '@pages/my-shelf-page/constants';
import useToggleTitle from '@shared/lib/hooks/ui/useToggleTitle';
import ListOfTabs from '@shared/ui/list-of-tabs/ListOfTabs';
import BookShelfListWidget from '@widgets/bookshelf-list-widget/ui/BookShelfListWidget';

const MyShelfPage = () => {
  useToggleTitle('My Shelf');

  return (
    <div className="flex flex-1 flex-col gap-10">
      <h1 className="text-3xl font-bold">
        Your <span className="text-accent">Shelf</span>
      </h1>
      <ListOfTabs tabs={tabsData} />
      <BookShelfListWidget />
    </div>
  );
};

export default MyShelfPage;
