import { useUpdateProfileMutation } from '@features/update-profile/api/userApi';
import type { UpdateUserArgs } from '@features/update-profile/types';
import type { AppError } from '@shared/api/supabase/createAppError';
import useAppDispatch from '@shared/lib/hooks/redux/useAppDispatch';
import { showToast } from '@shared/slices/toast/model/toastSlice';
import { useEffect, useState } from 'react';
import type { DefaultValues, FormState, UseFormClearErrors, UseFormSetError, UseFormSetValue } from 'react-hook-form';
import type { UpdateProfileForm } from './../schemas/UpdateProfileSchema';

const imageMaxSize = 2 * 1024 * 1024;
const allowedImageType = ['image/png', 'image/jpeg', 'image/webp'];

const useUpdateProfile = ({
  userId,
  defaultValues,
  setError,
  setValue,
  clearErrors,
  dirtyFields,
}: {
  userId: string;
  defaultValues: DefaultValues<UpdateProfileForm>;
  setError: UseFormSetError<UpdateProfileForm>;
  setValue: UseFormSetValue<UpdateProfileForm>;
  clearErrors: UseFormClearErrors<UpdateProfileForm>;
  dirtyFields: FormState<UpdateProfileForm>['dirtyFields'];
}) => {
  const dispatch = useAppDispatch();
  const [updateProfile, { isLoading }] = useUpdateProfileMutation();
  const [avatar, setAvatar] = useState(defaultValues?.avatar ?? '');

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setAvatar(defaultValues.avatar ?? '');
  }, [defaultValues.avatar]);

  const onChangeAvatar = (e: React.ChangeEvent<HTMLInputElement>) => {
    const input = e.currentTarget;
    const initialAvatar = defaultValues?.avatar ?? '';
    const file = input.files?.[0];

    clearErrors('avatar');

    if (!file) {
      return;
    }

    if (!allowedImageType.includes(file.type)) {
      setValue('avatar', initialAvatar, { shouldDirty: true });
      setAvatar(initialAvatar);
      setError('avatar', {
        type: 'client',
        message: 'Only JPEG, PNG, or WebP images are allowed',
      });
      input.value = '';
      return;
    }

    if (file.size > imageMaxSize) {
      setValue('avatar', initialAvatar, { shouldDirty: true });
      setAvatar(initialAvatar);
      setError('avatar', {
        type: 'client',
        message: 'Avatar size must be 2 MB or less',
      });
      input.value = '';
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result !== 'string') return;
      setValue('avatar', reader.result, { shouldDirty: true, shouldValidate: true });
      setAvatar(reader.result);
      input.value = '';
    };

    reader.onerror = () => {
      setValue('avatar', initialAvatar, { shouldDirty: true });
      setAvatar(initialAvatar);
      setError('avatar', {
        type: 'client',
        message: 'Failed to recognize the file',
      });
      input.value = '';
    };

    reader.readAsDataURL(file);
  };

  const onSubmit = async ({ fullName, avatar: formAvatar, email }: UpdateProfileForm) => {
    const payload: UpdateUserArgs = {};

    if (dirtyFields.email && email) {
      payload.auth = { email };
    }

    const userPayload: NonNullable<UpdateUserArgs['user']> = {
      id: userId,
    };

    if (dirtyFields.fullName && fullName !== undefined) {
      userPayload.full_name = fullName;
    }

    const nextAvatar = formAvatar || avatar;

    if (dirtyFields.avatar && nextAvatar) {
      userPayload.avatar_url = nextAvatar;
    }

    if (Object.keys(userPayload).length > 1) {
      payload.user = userPayload;
    }

    if (!payload.auth && !payload.user) return;

    try {
      await updateProfile(payload).unwrap();
    } catch (err) {
      const apiError = err as AppError;
      dispatch(showToast({ type: 'error', customMessage: apiError.message }));
    }
  };

  return { onSubmit, onChangeAvatar, avatar, isLoading };
};

export default useUpdateProfile;
