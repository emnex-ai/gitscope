import { type Metadata } from 'next';

import ProfileClient from '@/components/profile/ProfileClient';

import { MOCK_LANGUAGES } from '@/data/profile/languages.data';
import { MOCK_USER } from '@/data/profile/user.data';
import { MOCK_REPOSITORIES } from '@/data/profile/repositories.data';

export const metadata: Metadata = {
  title: 'User profile | GitScope Analytics',
  description:
    'Explore GitHub user profiles and analyze their repositories, contributions, and activity with GitScope Analytics.',
};

const ProfilePage = () => {
  return (
    <ProfileClient
      profile={MOCK_USER}
      languages={MOCK_LANGUAGES}
      repositories={MOCK_REPOSITORIES}
    />
  );
};

export default ProfilePage;
