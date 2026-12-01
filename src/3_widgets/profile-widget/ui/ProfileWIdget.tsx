import { DeleteAccount } from '@features/delete-account';
import { UpdateProfile } from '@features/update-profile';
import cn from '@shared/lib/utils/cn';
import Modal from '@shared/ui/modal/Modal';
import ProfileSkeleton from '@shared/ui/skeletons/profile-skeleton/ProfileSkeleton';
import useFetchProfileInfo from '@widgets/profile-widget/model/useFetchProfileInfo';
import { useState } from 'react';

const ProfileWidget = () => {
  const [showModal, setShowModal] = useState(false);
  const { user, auth, isProfileInfoLoading } = useFetchProfileInfo();

  if (isProfileInfoLoading) {
    return <ProfileSkeleton />;
  }

  return (
    <section className="flex flex-col justify-between gap-5 md:flex-row md:gap-10 xl:gap-20">
      <UpdateProfile className="flex-1" user={user} auth={auth} />
      <div className="hidden h-full w-0.5 bg-gray-300 md:block"></div>
      <div className={cn('bg-bg-primary flex flex-1 flex-col gap-10 self-start rounded-2xl p-4')}>
        <p className="text-lg font-bold italic">
          Your account will be permanently deleted along with all your data. You will have the option to cancel this
          action before it is carried out.
        </p>
        <DeleteAccount beforeDeleteAccount={() => setShowModal(true)} />
      </div>
      {showModal && (
        <Modal
          className="w-1/3"
          customMessage="After this action, your account will be permanently deleted! Are you sure you want to do this?"
          actionSlot={<DeleteAccount />}
          onCancel={() => setShowModal(false)}
        />
      )}
    </section>
  );
};

export default ProfileWidget;
