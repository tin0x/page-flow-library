import type { UserPreview, UserPreviewDTO } from '@entities/user/types';

const mapUserPreview = (dto: UserPreviewDTO): UserPreview => ({
  fullName: dto.full_name,
  avatar: dto.avatar_url ?? '',
});

export default mapUserPreview;
