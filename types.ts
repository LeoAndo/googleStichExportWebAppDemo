
export interface SkiData {
  distance: string;
  time: string;
  maxSpeed: string;
  weeklyDistance: string;
  growth: string;
}

export interface ChartDataPoint {
  day: string;
  value: number;
}

export type TabType = 'home' | 'resorts' | 'records' | 'settings';
