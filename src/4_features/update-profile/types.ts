export type UpdateUserArgs = {
  auth?: {
    email: string;
  };
  user?: {
    full_name: string;
    avatar_url?: string;
  };
};

export type UpdateProfileProps = {
  auth?: {
    email: string;
  };
  user?: {
    fullName: string;
    avatarUrl?: string;
  };
};
