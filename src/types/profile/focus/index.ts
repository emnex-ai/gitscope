export interface DevelopmentFocusRepository {
  language: string | null;
  topics?: string[];
}

export interface FocusItem {
  name: string;
  count: number;
}
