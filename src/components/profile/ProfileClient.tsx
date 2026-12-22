'use client';

import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

import LatestRepositories from './LatestRepositories';
import ProfileHero from './hero/ProfileHero';
import DevelopmentFocus from './focus/DevelopmentFocus';
import Achievements from './Achievements';
import ActivitySummary from './activity/ActivitySummary';
import ProfileStats from './stats/ProfileStats';
import LanguageDistribution from './languageDistribution/LanguageDistribution';
import ProfileDetails from './details/ProfileDetails';

import RepositoryCardSkeleton from '../skeletons/profile/RepositoryCardSkeleton';
import ProfileHeroSkeleton from '../skeletons/profile/ProfileHeroSkeleton';
import DevelopmentFocusSkeleton from '../skeletons/profile/DevelopmentFocusSkeleton';
import AchievementSkeleton from '../skeletons/profile/AchievementSkeleton';
import ActivitySummarySkeleton from '../skeletons/profile/activity/ActivitySummarySkeleton';
import ProfileStatsSkeleton from '../skeletons/profile/ProfileStatsSkeleton';

import { pageVariants } from '@/animations/page';
import { fadeUpVariants } from '@/animations/fade';

import { getTotalStars } from '@/utils/profile/getTotalStars';
import { getAchievements } from '@/utils/profile/getAchievements';

import { ProfileClientProps } from '@/types/profile/profile.client.type';
import { mockActivitySummary } from '@/data/profile/activity.summary.data';

import '../../styles/components/profile/ProfileClient.scss';

const ProfileClient = ({
  profile,
  languages,
  repositories,
}: ProfileClientProps) => {
  const achievements = getAchievements(profile, repositories);

  const [isLoadingUser, setIsLoadingUser] = useState(true);
  const [isLoadingRepo, setIsLoadingRepo] = useState(true);
  const [isLoadingActivity, setIsLoadingActivity] = useState(true);

  const stats = {
    followers: profile.followers,
    following: profile.following,
    repositories: profile.public_repos,
    stars: getTotalStars(repositories),
  };

  useEffect(() => {
    const timeout = setTimeout(() => setIsLoadingUser(false), 1200);
    return () => clearTimeout(timeout);
  }, []);

  useEffect(() => {
    const timeout = setTimeout(() => {
      setIsLoadingRepo(false);
      setIsLoadingActivity(false);
    }, 2000);

    return () => clearTimeout(timeout);
  }, []);

  return (
    <motion.main
      variants={pageVariants}
      initial='hidden'
      animate='visible'
      className='profile-client'
      aria-labelledby='profile-client-title'
    >
      <div className='profile-client__container'>
        <h1 id='profile-client-title' className='sr-only'>
          GitHub Profiles
        </h1>

        <motion.section
          variants={fadeUpVariants}
          className='profile-client__hero'
          aria-label='Profile Overview'
        >
          {isLoadingUser ? (
            <ProfileHeroSkeleton />
          ) : (
            <ProfileHero profile={profile} />
          )}

          {isLoadingUser ? (
            <ProfileStatsSkeleton />
          ) : (
            <ProfileStats stats={stats} />
          )}
        </motion.section>

        <motion.section
          variants={fadeUpVariants}
          className='profile-client__section'
          aria-label='Profile Information'
        >
          <ProfileDetails profile={profile} isLoading={isLoadingUser} />
        </motion.section>

        <motion.section
          variants={fadeUpVariants}
          className='profile-client__section'
          aria-label='Language Distribution'
        >
          <LanguageDistribution languages={languages} />
        </motion.section>

        {isLoadingRepo ? (
          <DevelopmentFocusSkeleton />
        ) : (
          <DevelopmentFocus repositories={repositories} />
        )}

        <motion.section
          variants={fadeUpVariants}
          className='profile-client__section'
        >
          {isLoadingActivity ? (
            <ActivitySummarySkeleton />
          ) : (
            <ActivitySummary metrics={mockActivitySummary} />
          )}
        </motion.section>

        <motion.section
          variants={fadeUpVariants}
          className='profile-client__section'
        >
          {isLoadingUser ? (
            <AchievementSkeleton />
          ) : (
            <Achievements achievements={achievements} />
          )}
        </motion.section>

        <motion.section
          variants={fadeUpVariants}
          className='profile-client__section'
        >
          {isLoadingRepo ? (
            <RepositoryCardSkeleton />
          ) : (
            <LatestRepositories repositories={repositories} />
          )}
        </motion.section>
      </div>
    </motion.main>
  );
};

export default ProfileClient;
