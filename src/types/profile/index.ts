import { type LucideIcon } from 'lucide-react';

export interface GitHubUser {
  id: number;
  login: string;
  name: string | null;
  email: string;
  avatar_url: string;
  html_url: string;
  bio: string | null;
  company: string | null;
  location: string | null;
  blog: string | null;
  twitter_username: string | null;
  public_repos: number;
  followers: number;
  following: number;
  created_at: string;
  updated_at: string;
}

export interface RateLimitType {
  rate: {
    limit: number;
    remaining: number;
    reset: string | number | Date;
    used: number;
  };
}

export interface RepositoryType {
  id: number;
  name: string;
  description: string | null;
  language: string;
  stargazers_count: number;
  forks_count: number;
  updated_at: string;
  html_url: string;
  topics?: string[]
}

export interface AchievementType {
  id: string;
  icon: LucideIcon | React.ComponentType;
  title: string;
  description: string;
  accentColor: string;
}
