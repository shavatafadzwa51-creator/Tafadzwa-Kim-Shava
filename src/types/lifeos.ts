export type PageId =
  | 'dashboard'
  | 'day'
  | 'study'
  | 'notes'
  | 'wallet'
  | 'football'
  | 'settings';

export type TaskPriority = 'Normal' | 'Important' | 'Urgent';

export type MoneyType = 'in' | 'out';

export interface Task {
  id: string;
  title: string;
  priority: TaskPriority;
  done: boolean;
  completedDate?: string;
}

export interface Homework {
  id: string;
  title: string;
  due: string;
  done: boolean;
}

export interface Note {
  id: string;
  title: string;
  body: string;
  date: string;
}

export interface MoneyRecord {
  id: string;
  type: MoneyType;
  amount: number;
  reason: string;
  date: string;
}

export interface FootballSession {
  id: string;
  type: string;
  minutes: number;
  goals: number;
  date: string;
}

export interface DailyActivityEntry {
  tasksCompleted: number;
  studyMinutes: number;
}

export interface LifeOSData {
  name: string;
  tasks: Task[];
  homework: Homework[];
  notes: Note[];
  money: MoneyRecord[];
  studyMinutes: number;
  football: FootballSession[];
  dailyActivity: Record<string, DailyActivityEntry>;
}

export type TimerPreset = 15 | 25 | 45;

export interface TimerState {
  presetMinutes: TimerPreset;
  secondsLeft: number;
  running: boolean;
  paused: boolean;
  endAt: number;
  statusText: string;
}
