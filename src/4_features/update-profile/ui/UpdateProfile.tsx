import useUpdateProfile from '@features/update-profile/model/useUpdateProfile';
import { UpdateProfileSchema, type UpdateProfileForm } from '@features/update-profile/schemas/UpdateProfileSchema';
import type { UpdateProfileProps } from '@features/update-profile/types';
import { zodResolver } from '@hookform/resolvers/zod';
import cn from '@shared/lib/utils/cn';
import Button from '@shared/ui/button/Button';
import Input from '@shared/ui/input/Input';
import { useForm } from 'react-hook-form';

const UpdateProfile = ({ user, auth }: UpdateProfileProps) => {
  const defaultValues = {
    fullName: user?.fullName ?? '',
    avatar: user?.avatarUrl ?? '',
    email: auth?.email ?? '',
  };

  const {
    register,
    formState: { dirtyFields, isDirty, isValid, errors },
    setError,
    setValue,
    clearErrors,
    handleSubmit,
  } = useForm<UpdateProfileForm>({
    mode: 'onSubmit',
    reValidateMode: 'onChange',
    defaultValues: { fullName: user?.fullName ?? '', avatar: user?.avatarUrl ?? '', email: auth?.email ?? '' },
    resolver: zodResolver(UpdateProfileSchema),
  });

  const { onSubmit, onChangeAvatar, avatar, isLoading } = useUpdateProfile({
    defaultValues,
    dirtyFields,
    setValue,
    setError,
    clearErrors,
  });

  const { onChange: onRegisterAvatarChange, ...avatarRegister } = register('avatar');

  console.log(avatar);

  return (
    <form className="flex flex-col gap-2" onSubmit={handleSubmit(onSubmit)}>
      <div className="flex min-h-30 flex-col gap-2 font-bold">
        <label htmlFor="avatar">Avatar</label>
        <Input
          placeholder="Change your avatar"
          onChange={(e) => {
            onRegisterAvatarChange(e);
            onChangeAvatar(e);
          }}
          id="avatar"
          {...avatarRegister}
        />
        {errors.avatar?.message && <small className={cn('text-accent font-bold')}>{errors.avatar.message}</small>}
      </div>
      <div className="flex min-h-30 flex-col gap-2 font-bold">
        <label htmlFor="name">Full Name</label>
        <Input placeholder="Change your full name" autoComplete="name" id="name" {...register('fullName')} />
        {errors.fullName?.message && <small className={cn('text-accent font-bold')}>{errors.fullName.message}</small>}
      </div>
      <div className="flex min-h-30 flex-col gap-2 font-bold">
        <label htmlFor="email">Email</label>
        <Input placeholder="Change your email" autoComplete="email" id="email" {...register('email')} />
        {errors.email?.message && <small className={cn('text-accent font-bold')}>{errors.email.message}</small>}
      </div>
      <Button type="submit" disabled={!isDirty || !isValid || isLoading}>
        Update Profile
      </Button>
    </form>
  );
};

export default UpdateProfile;
