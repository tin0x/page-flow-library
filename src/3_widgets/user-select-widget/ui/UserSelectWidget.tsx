import UserSelect from '@entities/user';
import Logout from '@features/logout';
import { selectNavigation } from '@widgets/user-select-widget/constants';
import { Link } from 'react-router-dom';

const UserSelectWidget = () => {
  const navigation = selectNavigation.map(({ path, name }) => (
    <li key={path}>
      <Link className='block' key={path} to={path}>
        {name}
      </Link>
    </li>
  ));

  return <UserSelect avatar={'stub'} name={'stub'} actionSlot={<Logout />} navigationSlot={navigation} />;
};

export default UserSelectWidget;
