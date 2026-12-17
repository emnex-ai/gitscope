import { Flame, Rocket, Star, Trophy } from 'lucide-react';
import { AchievementType, GitHubUser, RepositoryType } from '@/types/profile';

export const getAchievements = (user: GitHubUser, repos: RepositoryType[]) => {
  const achievements: AchievementType[] = [];

  const totalStars = repos.reduce(
    (acc, repo) => acc + repo.stargazers_count,
    0,
  );

  const accountAge =
    new Date().getFullYear() - new Date(user.created_at).getFullYear();

  if (user.followers >= 100) {
    achievements.push({
      id: 'followers',
      icon: Flame,
      title: '100+ Followers',
      description: 'Built a growing developer audience.',
      accentColor: '#A78BFA'
    });
  }

  if (user.public_repos >= 50) {
    achievements.push({
      id: 'opensource',
      icon: Rocket,
      title: 'Open Source Explorer',
      description: 'Published over 50 repositories.',
      accentColor: '#60A5FA'
    });
  }

  if (accountAge >= 5) {
    achievements.push({
      id: 'veteran',
      icon: Trophy,
      title: 'Veteran Developer',
      description: 'GitHub member for over 5 years.',
      accentColor: '#34D399'
    });
  }

  if (totalStars >= 100) {
    achievements.push({
      id: 'stars',
      icon: Star,
      title: 'Star Collector',
      description: 'Collected 100+ stars across repositories.',
      accentColor: '#FBBF24'
    });
  }

  return achievements;
};
