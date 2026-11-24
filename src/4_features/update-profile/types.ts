export type UpdateUserArgs = {
  auth?: {
    email: string;
  };
  user?: {
    id: string;
    full_name?: string;
    avatar_url?: string;
  };
};

export type UpdateProfileProps = {
  auth?: {
    email?: string;
  };
  user?: {
    id?: string;
    fullName?: string;
    avatarUrl?: string;
  };
  isProfileInfoLoading: boolean;
};
