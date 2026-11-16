import UserSelect from '@entities/user';
import Logout from '@features/logout';
import QueryPlaceholder from '@shared/ui/query-placeholder/QueryPlaceholder';
import UserSelectSkeleton from '@shared/ui/skeletons/user-select-skeleton/UserSelectSkeleton';
import { selectNavigation } from '@widgets/user-select-widget/constants';
import useFetchUserPreview from '@widgets/user-select-widget/model/useFetchUserPreview';
import { Link } from 'react-router-dom';

const UserSelectWidget = () => {
  const { user, isLoading, isError, refetch } = useFetchUserPreview();

  if (isLoading) {
    return <UserSelectSkeleton />;
  }

  if (!user || isError) {
    return <QueryPlaceholder type="serverError" onClick={refetch} />;
  }

  const navigation = selectNavigation.map(({ path, name }) => (
    <li key={path}>
      <Link className="block text-center px-2 py-2 hover:bg-accent hover:text-white rounded-2xl" key={path} to={path}>
        {name}
      </Link>
    </li>
  ));

  return <UserSelect avatar={user.avatar} name={user.fullName} actionSlot={<Logout />} navigationSlot={navigation} />;
};

export default UserSelectWidget;
