export type ProfileAvatarProps = {
  src: string;
};

export type UserSelectProps = {
  className?: string;
  avatar: string;
  name: string;
  actionSlot: React.ReactNode;
  navigationSlot: React.ReactNode;
};

export type UserPreviewDTO = {
  full_name: string;
  avatar_url: string | null;
};

export type UserPreview = {
  fullName: string;
  avatar: string;
};
