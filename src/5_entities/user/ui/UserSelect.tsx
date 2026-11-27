import type { UserSelectProps } from '@entities/user/types';
import ProfileAvatar from '@entities/user/ui/ProfileAvatar';
import cn from '@shared/lib/utils/cn';
import SelectMenu from '@shared/ui/select-menu/SelectMenu';

const UserSelect = ({ className, avatar, name, actionSlot, navigationSlot }: UserSelectProps) => {
  const content = (
    <>
      <ProfileAvatar src={avatar} />
      <span className="hidden overflow-hidden text-ellipsis whitespace-nowrap lg:block">{name}</span>
    </>
  );

  return (
    <SelectMenu
      className={cn('max-w-75 min-w-auto lg:min-w-50', className)}
      actionSlot={actionSlot}
      selectSlot={content}
    >
      {navigationSlot}
    </SelectMenu>
  );
};

export default UserSelect;
