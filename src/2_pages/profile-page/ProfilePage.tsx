import useToggleTitle from '@shared/lib/hooks/ui/useToggleTitle';
import BackButton from '@shared/ui/back-button/BackButton';
import { ProfileWidget } from '@widgets/profile-widget';

const ProfilePage = () => {
  useToggleTitle('Profile');

  return (
    <div className="flex flex-1 flex-col gap-10">
      <h1 className="text-3xl font-bold">Profile</h1>
      <BackButton />
      <ProfileWidget />
    </div>
  );
};

export default ProfilePage;
