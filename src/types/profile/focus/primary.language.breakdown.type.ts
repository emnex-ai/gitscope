import { FocusItem } from './index';

export interface PrimaryLanguageBreakdownProps {
  languages: FocusItem[];
  getShare(count: number): number;
  className?: string;
  style?: React.CSSProperties;
}
