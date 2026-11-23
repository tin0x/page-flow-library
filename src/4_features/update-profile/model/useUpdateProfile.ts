import { useUpdateProfileMutation } from '@features/update-profile/api/userApi';
import type { UpdateUserArgs } from '@features/update-profile/types';
import type { AppError } from '@shared/api/supabase/createAppError';
import { useState } from 'react';
import type { FormState, UseFormClearErrors, UseFormSetError, UseFormSetValue } from 'react-hook-form';
import type { UpdateProfileForm } from './../schemas/UpdateProfileSchema';

const imageMaxSize = 2 * 1024 * 1024;
const allowedImageType = ['image/png', 'image/jpeg', 'image/webp'];

const useUpdateProfile = ({
  defaultValues,
  setError,
  setValue,
  clearErrors,
  dirtyFields,
}: {
  defaultValues: FormState<UpdateProfileForm>['defaultValues'];
  setError: UseFormSetError<UpdateProfileForm>;
  setValue: UseFormSetValue<UpdateProfileForm>;
  clearErrors: UseFormClearErrors<UpdateProfileForm>;
  dirtyFields: FormState<UpdateProfileForm>['dirtyFields'];
}) => {
  const [updateProfile, { isLoading }] = useUpdateProfileMutation();
  const [avatar, setAvatar] = useState('');

  const onChangeAvatar = (e: React.ChangeEvent<HTMLInputElement>) => {
    const initialAvatar = defaultValues?.avatar ?? '';

    setValue('avatar', initialAvatar);
    clearErrors('avatar');

    const value = e.currentTarget.files?.[0];
    if (!value) return;

    if (!allowedImageType.includes(value.type)) {
      setValue('avatar', initialAvatar);
      setError('avatar', {
        type: 'client',
        message: 'Only JPEG, PNG, or WebP images are allowed',
      });
      return;
    }

    if (value.size > imageMaxSize) {
      setValue('avatar', initialAvatar);
      setError('avatar', {
        type: 'client',
        message: 'Avatar size must be 2 MB or less',
      });
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result !== 'string') return;
      setValue('avatar', reader.result, { shouldDirty: true });
      setAvatar(reader.result);
    };

    reader.onerror = () => {
      setValue('avatar', initialAvatar, { shouldDirty: true });
      setAvatar(initialAvatar);
      setError('avatar', {
        type: 'client',
        message: 'Failed to recognize the file',
      });
    };

    reader.readAsDataURL(value);
  };

  const onSubmit = async ({ fullName, avatar, email }: UpdateProfileForm) => {
    const payload: UpdateUserArgs = {};

    if (dirtyFields.email && email) {
      payload.auth = { email };
    }

    if (dirtyFields.fullName || dirtyFields.avatar) {
      payload.user = {
        full_name: fullName ?? '',
        ...(dirtyFields.avatar && avatar ? { avatar_url: avatar } : {}),
      };
    }

    if (!payload.auth && !payload.user) return;

    try {
      await updateProfile(payload).unwrap();
    } catch (err) {
      const error = err as AppError;
      console.log(error.message);
    }
  };

  return { onSubmit, onChangeAvatar, avatar, isLoading };
};

export default useUpdateProfile;
