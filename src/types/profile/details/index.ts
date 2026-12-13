import { type LucideIcon } from 'lucide-react';

export interface ProfileInformationData {
  location: string | null;
  company: string | null;
  blog: string | null;
  email: string | null;
  created_at: string;
}

export interface ProfileInformationItemType {
  id: string;
  label: string;
  value: string | null;
  href?: string;
  icon: LucideIcon | React.ComponentType;
  accentColor: string;
}
