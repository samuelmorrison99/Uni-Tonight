import type { UserProfile } from '../types';

/**
 * Returns a user's dedicated profile picture, falling back to their first
 * gallery photo only for legacy profiles that have never set `profilePicture`.
 */
export const getProfilePicture = (
  profile?: Pick<UserProfile, 'profilePicture' | 'photos'> | null
): string => {
  if (!profile) return '';
  if (profile.profilePicture !== undefined) {
    return profile.profilePicture;
  }
  return profile.photos?.[0] || '';
};
