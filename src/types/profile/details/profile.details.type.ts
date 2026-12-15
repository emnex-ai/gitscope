import { GitHubUser } from '../index';

export interface ProfileDetailsProps {
  profile: GitHubUser;
  isLoading: boolean;
  className?: string;
  style?: React.CSSProperties;
}
