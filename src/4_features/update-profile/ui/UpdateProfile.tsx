import useUpdateProfile from '@features/update-profile/model/useUpdateProfile';
import { UpdateProfileSchema, type UpdateProfileForm } from '@features/update-profile/schemas/UpdateProfileSchema';
import type { UpdateProfileProps } from '@features/update-profile/types';
import { zodResolver } from '@hookform/resolvers/zod';
import cn from '@shared/lib/utils/cn';
import Button from '@shared/ui/button/Button';
import Image from '@shared/ui/image/Image';
import Input from '@shared/ui/input/Input';
import { useMemo } from 'react';
import { useForm, useFormState } from 'react-hook-form';

const UpdateProfile = ({ className, user, auth }: UpdateProfileProps) => {
  const defaultValues = useMemo<UpdateProfileForm>(
    () => ({
      fullName: user?.fullName ?? '',
      avatar: user?.avatarUrl ?? '',
      email: auth?.email ?? '',
    }),
    [user?.fullName, user?.avatarUrl, auth?.email],
  );

  const { control, register, reset, setError, setValue, clearErrors, handleSubmit } = useForm<UpdateProfileForm>({
    mode: 'onChange',
    values: defaultValues,
    resetOptions: { keepDirtyValues: true },
    resolver: zodResolver(UpdateProfileSchema),
  });

  const { dirtyFields, isDirty, isValid, errors } = useFormState({ control });

  const { onSubmit, onChangeAvatar, avatar, isLoading } = useUpdateProfile({
    userId: user?.id ?? '',
    defaultValues,
    dirtyFields,
    setValue,
    setError,
    reset,
    clearErrors,
  });

  const { ref: avatarRef, name: avatarName } = register('avatar');

  return (
    <form className={cn('flex flex-col gap-2', className)} onSubmit={handleSubmit(onSubmit)}>
      <div className="flex min-h-30 flex-col items-center gap-4 font-bold">
        <label
          className="rounded-circle hover:shadow-popover shadow-accent w-max overflow-hidden border transition-shadow"
          htmlFor="avatar"
        >
          <Image className="h-60 w-60" type="avatar" src={avatar} />
        </label>
        <span>Change your avatar</span>
        <Input
          ref={avatarRef}
          name={avatarName}
          className="sr-only"
          type="file"
          accept="image/*"
          id="avatar"
          onChange={onChangeAvatar}
        />

        {errors.avatar?.message && <small className={cn('text-accent font-bold')}>{errors.avatar.message}</small>}
      </div>

      <div className="flex min-h-30 flex-col gap-2 font-bold">
        <label htmlFor="name">Full Name</label>

        <Input
          classNameInput="p-4"
          placeholder="Change your full name"
          autoComplete="name"
          id="name"
          {...register('fullName')}
        />

        {errors.fullName?.message && <small className={cn('text-accent font-bold')}>{errors.fullName.message}</small>}
      </div>

      <div className="flex min-h-30 flex-col gap-2 font-bold">
        <label htmlFor="email">Email</label>

        <Input
          classNameInput="p-4"
          placeholder="Change your email"
          autoComplete="email"
          id="email"
          {...register('email')}
        />

        {errors.email?.message && <small className={cn('text-accent font-bold')}>{errors.email.message}</small>}
      </div>

      <Button className="p-3" type="submit" variant="primary" disabled={!isDirty || !isValid || isLoading}>
        Update Profile
      </Button>
    </form>
  );
};

export default UpdateProfile;
