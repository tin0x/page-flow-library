import type { UserSelectProps } from '@entities/user/types';
import ProfileAvatar from '@entities/user/ui/ProfileAvatar';
import SelectMenu from '@shared/ui/select-menu/SelectMenu';

const UserSelect = ({ avatar, name, actionSlot, navigationSlot }: UserSelectProps) => {
  const content = (
    <>
      <ProfileAvatar src={avatar} />
      <span className="hidden lg:block overflow-hidden text-ellipsis whitespace-nowrap">{name}</span>
    </>
  );

  return (
    <SelectMenu className="min-w-auto lg:min-w-50 max-w-75" actionSlot={actionSlot} selectSlot={content}>
      {navigationSlot}
    </SelectMenu>
  );
};

export default UserSelect;
