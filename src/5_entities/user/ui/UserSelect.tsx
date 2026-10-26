import type { UserSelectProps } from '@entities/user/types';
import ProfileAvatar from '@entities/user/ui/ProfileAvatar';
import SelectMenu from '@shared/ui/select-menu/SelectMenu';

const UserSelect = ({ avatar, name, actionSlot, navigationSlot }: UserSelectProps) => {
  return (
    <SelectMenu actionSlot={actionSlot} navigationSlot={navigationSlot}>
      <ProfileAvatar src={avatar} />
      <span>{name}</span>
    </SelectMenu>
  );
};

export default UserSelect;
