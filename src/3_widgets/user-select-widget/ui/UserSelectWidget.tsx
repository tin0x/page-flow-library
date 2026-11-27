import { UserSelect } from '@entities/user';
import Logout from '@features/logout';
import Modal from '@shared/ui/modal/Modal';
import QueryPlaceholder from '@shared/ui/query-placeholder/QueryPlaceholder';
import UserSelectSkeleton from '@shared/ui/skeletons/user-select-skeleton/UserSelectSkeleton';
import { selectNavigation } from '@widgets/user-select-widget/constants';
import useFetchUserPreview from '@widgets/user-select-widget/model/useFetchUserPreview';
import type { UserSelectWidgetProps } from '@widgets/user-select-widget/types';
import { useState } from 'react';
import { Link } from 'react-router-dom';

const UserSelectWidget = ({ className }: UserSelectWidgetProps) => {
  const { user, isLoading, isError, refetch } = useFetchUserPreview();
  const [showModal, setShowModal] = useState(false);

  if (isLoading) {
    return <UserSelectSkeleton />;
  }

  if (!user || isError) {
    return <QueryPlaceholder type="serverError" onClick={refetch} />;
  }

  const navigation = selectNavigation.map(({ path, name }) => (
    <li key={path}>
      <Link className="hover:bg-accent block rounded-2xl px-2 py-2 text-center hover:text-white" key={path} to={path}>
        {name}
      </Link>
    </li>
  ));

  return (
    <>
      <UserSelect
        className={className}
        avatar={user.avatar}
        name={user.fullName}
        actionSlot={<Logout onBeforeLogout={() => setShowModal(true)} />}
        navigationSlot={navigation}
      />
      {showModal && (
        <Modal
          className="w-1/3"
          customMessage="Are you sure you want to sign out of your account?"
          actionSlot={<Logout />}
          onCancel={() => setShowModal(false)}
        />
      )}
    </>
  );
};

export default UserSelectWidget;
