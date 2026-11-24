import UpdateProfile from '@features/update-profile/ui/UpdateProfile';
import useFetchProfileInfo from '@widgets/profile-widget/model/useFetchProfileInfo';

const ProfileWidget = () => {
  const { user, auth, isProfileInfoLoading } = useFetchProfileInfo();

  return <UpdateProfile user={user} auth={auth} isProfileInfoLoading={isProfileInfoLoading} />;
};

export default ProfileWidget;
