import type {
  DailyActivityEntry,
  LifeOSData,
  TaskPriority,
} from '../types/lifeos';

export const STORAGE_KEY = 'lifeos_v1';

export const DAILY_QUOTES = [
  'Small steps, repeated daily, create big change.',
  'Focus on what you can do today.',
  'You do not need to be perfect. Just keep learning.',
  'Make time for what matters.',
] as const;

export function toLocalDateKey(date: Date = new Date()): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export interface WeeklyChartPoint {
  dateKey: string;
  label: string;
  fullDate: string;
  tasksCompleted: number;
  studyMinutes: number;
}

export function getPast7DaysChartData(
  dailyActivity: Record<string, DailyActivityEntry>
): WeeklyChartPoint[] {
  const points: WeeklyChartPoint[] = [];
  const base = new Date();
  base.setHours(12, 0, 0, 0);

  for (let offset = 6; offset >= 0; offset--) {
    const day = new Date(base);
    day.setDate(base.getDate() - offset);
    const dateKey = toLocalDateKey(day);
    const entry = dailyActivity[dateKey];
    points.push({
      dateKey,
      label:
        offset === 0
          ? 'Today'
          : day.toLocaleDateString(undefined, {weekday: 'short'}),
      fullDate: day.toLocaleDateString(undefined, {
        weekday: 'short',
        month: 'short',
        day: 'numeric',
      }),
      tasksCompleted: entry ? entry.tasksCompleted : 0,
      studyMinutes: entry ? entry.studyMinutes : 0,
    });
  }

  return points;
}

export function freshData(): LifeOSData {
  return {
    name: '',
    tasks: [],
    homework: [],
    notes: [],
    money: [],
    studyMinutes: 0,
    football: [],
    dailyActivity: {},
  };
}

export function uid(): string {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
}

export function formatMoney(value: number): string {
  const num = Number(value || 0);
  const abs = Math.abs(num);
  if (abs < 0.005) return '$0.00';
  return (num < 0 ? '-$' : '$') + abs.toFixed(2);
}

export function formatTimer(totalSeconds: number): string {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

function isValidPriority(value: unknown): value is TaskPriority {
  return value === 'Normal' || value === 'Important' || value === 'Urgent';
}

export function hydrate(raw: unknown): LifeOSData {
  const d = freshData();
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) {
    return d;
  }

  const obj = raw as Record<string, unknown>;
  d.name = typeof obj.name === 'string' ? obj.name.trim().slice(0, 25) : '';
  d.studyMinutes = Math.max(0, Math.round(Number(obj.studyMinutes) || 0));

  if (Array.isArray(obj.tasks)) {
    d.tasks = obj.tasks
      .filter((x): x is Record<string, unknown> => Boolean(x) && typeof x === 'object')
      .map((x) => {
        const done = Boolean(x.done);
        const completedDate =
          done && typeof x.completedDate === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(x.completedDate)
            ? x.completedDate
            : undefined;
        return {
          id: String(x.id ?? uid()),
          title: String(x.title ?? '').trim().slice(0, 100),
          priority: isValidPriority(x.priority) ? x.priority : 'Normal',
          done,
          ...(completedDate ? {completedDate} : {}),
        };
      })
      .filter((x) => x.title.length > 0);
  }

  if (Array.isArray(obj.homework)) {
    d.homework = obj.homework
      .filter((x): x is Record<string, unknown> => Boolean(x) && typeof x === 'object')
      .map((x) => ({
        id: String(x.id ?? uid()),
        title: String(x.title ?? '').trim().slice(0, 100),
        due: typeof x.due === 'string' ? x.due.slice(0, 20) : '',
        done: Boolean(x.done),
      }))
      .filter((x) => x.title.length > 0);
  }

  if (Array.isArray(obj.notes)) {
    d.notes = obj.notes
      .filter((x): x is Record<string, unknown> => Boolean(x) && typeof x === 'object')
      .map((x) => ({
        id: String(x.id ?? uid()),
        title: String(x.title ?? '').trim().slice(0, 70),
        body: String(x.body ?? '').slice(0, 2000),
        date: String(x.date ?? ''),
      }))
      .filter((x) => x.title.length > 0 || x.body.length > 0);
  }

  if (Array.isArray(obj.money)) {
    d.money = obj.money
      .filter((x): x is Record<string, unknown> => Boolean(x) && typeof x === 'object')
      .map((x) => ({
        id: String(x.id ?? uid()),
        type: (x.type === 'out' ? 'out' : 'in') as 'in' | 'out',
        amount: Math.max(0, Number(x.amount) || 0),
        reason: String(x.reason ?? '').trim().slice(0, 80),
        date: String(x.date ?? ''),
      }))
      .filter((x) => x.amount > 0);
  }

  if (Array.isArray(obj.football)) {
    d.football = obj.football
      .filter((x): x is Record<string, unknown> => Boolean(x) && typeof x === 'object')
      .map((x) => ({
        id: String(x.id ?? uid()),
        type: String(x.type ?? '').trim().slice(0, 80),
        minutes: Math.max(0, Math.round(Number(x.minutes) || 0)),
        goals: Math.max(0, Math.round(Number(x.goals) || 0)),
        date: String(x.date ?? ''),
      }))
      .filter((x) => x.type.length > 0);
  }

  if (obj.dailyActivity && typeof obj.dailyActivity === 'object' && !Array.isArray(obj.dailyActivity)) {
    for (const [key, val] of Object.entries(obj.dailyActivity as Record<string, unknown>)) {
      if (!/^\d{4}-\d{2}-\d{2}$/.test(key) || !val || typeof val !== 'object' || Array.isArray(val)) {
        continue;
      }
      const entry = val as Record<string, unknown>;
      d.dailyActivity[key] = {
        tasksCompleted: Math.max(0, Math.round(Number(entry.tasksCompleted) || 0)),
        studyMinutes: Math.max(0, Math.round(Number(entry.studyMinutes) || 0)),
      };
    }
  } else {
    const doneTasks = d.tasks.filter((t) => t.done).length;
    if (doneTasks > 0 || d.studyMinutes > 0) {
      d.dailyActivity[toLocalDateKey()] = {
        tasksCompleted: doneTasks,
        studyMinutes: d.studyMinutes,
      };
    }
  }

  return d;
}

export function loadData(): LifeOSData {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return freshData();
    return hydrate(JSON.parse(raw));
  } catch {
    return freshData();
  }
}

export function saveData(data: LifeOSData): boolean {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    return true;
  } catch {
    return false;
  }
}

export function playCompletionChime(): void {
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as {webkitAudioContext?: typeof AudioContext}).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(587.33, ctx.currentTime);
    osc.frequency.setValueAtTime(880, ctx.currentTime + 0.14);
    gain.gain.setValueAtTime(0.12, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.55);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.56);
    setTimeout(() => {
      ctx.close().catch(() => {});
    }, 700);
  } catch {
    // Ignore audio context restrictions
  }
}
