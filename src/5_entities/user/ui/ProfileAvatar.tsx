import type { ProfileAvatarProps } from '@entities/user/types';
import Image from '@shared/ui/image/Image';

const ProfileAvatar = ({ src }: ProfileAvatarProps) => {
  return <Image className="rounded-circle h-10 w-10 overflow-hidden" src={src} type="avatar" alt="profile-avatar" />;
};

export default ProfileAvatar;
