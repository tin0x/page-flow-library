import type { UserSelectProps } from '@entities/user/types';
import ProfileAvatar from '@entities/user/ui/ProfileAvatar';
import SelectMenu from '@shared/ui/select-menu/SelectMenu';

const UserSelect = ({ avatar, name, actionSlot, navigationSlot }: UserSelectProps) => {
  return (
    <SelectMenu className="max-w-75" actionSlot={actionSlot} navigationSlot={navigationSlot}>
      <ProfileAvatar src={avatar} />
      <span className="overflow-hidden text-ellipsis whitespace-nowrap">{name}</span>
    </SelectMenu>
  );
};

export default UserSelect;
