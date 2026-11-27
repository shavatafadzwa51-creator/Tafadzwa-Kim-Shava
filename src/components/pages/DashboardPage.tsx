import {
  ArrowRight,
  BookOpen,
  CheckSquare,
  Clock,
  NotebookPen,
  Plus,
  Sparkles,
  Trophy,
  Wallet,
} from 'lucide-react';
import type {LifeOSData, PageId} from '../../types/lifeos';
import {DAILY_QUOTES, formatMoney} from '../../utils/lifeos';
import {PriorityLabel} from '../PriorityLabel';
import {WeeklyActivityChart} from '../WeeklyActivityChart';

interface DashboardPageProps {
  data: LifeOSData;
  onNavigate: (page: PageId) => void;
  onToggleTask: (id: string, done: boolean) => void;
}

export function DashboardPage({
  data,
  onNavigate,
  onToggleTask,
}: DashboardPageProps) {
  const doneCount = data.tasks.filter((t) => t.done).length;
  const totalCount = data.tasks.length;
  const balance = data.money.reduce(
    (sum, item) => sum + (item.type === 'in' ? item.amount : -item.amount),
    0
  );
  const progressPct = totalCount ? Math.round((doneCount / totalCount) * 100) : 0;
  const quote = DAILY_QUOTES[new Date().getDate() % DAILY_QUOTES.length];

  const stats = [
    {
      label: 'Tasks today',
      value: `${doneCount}/${totalCount}`,
      sublabel: 'Completed',
      icon: CheckSquare,
    },
    {
      label: 'Study minutes',
      value: String(data.studyMinutes),
      sublabel: 'Total logged',
      icon: BookOpen,
    },
    {
      label: 'Saved',
      value: formatMoney(balance),
      sublabel: 'Current balance',
      icon: Wallet,
    },
    {
      label: 'Training',
      value: String(data.football.length),
      sublabel: 'Sessions logged',
      icon: Trophy,
    },
  ];

  return (
    <div className="space-y-5">
      {/* Hero Banner */}
      <section className="rounded-2xl border border-[#285477] bg-gradient-to-br from-[#12385b] via-[#10253c] to-[#123e4b] p-6 sm:p-7 flex items-center justify-between gap-6">
        <div className="min-w-0">
          <p className="text-xs font-semibold text-[#54e2dc] tracking-wide">
            Welcome back
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold text-[#edf5ff] mt-1 tracking-tight text-balance">
            {data.name.trim()
              ? `Your day, ${data.name.trim()}.`
              : 'Your day, your direction.'}
          </h2>
          <p className="text-sm sm:text-base text-[#c1d4e8] mt-1.5">
            Make today a little better than yesterday.
          </p>
        </div>
        <div
          className="hidden sm:flex w-16 h-16 rounded-2xl bg-[#102e4a]/80 border border-[#2d628a] items-center justify-center text-[#54e2dc] shrink-0"
          aria-hidden="true"
        >
          <Sparkles className="w-8 h-8" />
        </div>
      </section>

      {/* 4 KPI Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div
              key={stat.label}
              className="rounded-2xl border border-[#1f324d] bg-[#0f1929] p-5"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-sm text-[#91a4bd]">{stat.label}</span>
                <span className="w-9 h-9 rounded-xl bg-[#18314b] border border-[#25476b] grid place-items-center text-[#54e2dc] shrink-0">
                  <Icon className="w-4 h-4" />
                </span>
              </div>
              <div className="mt-3 text-2xl sm:text-[27px] font-bold font-mono tabular-nums text-[#edf5ff] tracking-tight">
                {stat.value}
              </div>
              <div className="mt-1 text-xs text-[#7c92ad]">{stat.sublabel}</div>
            </div>
          );
        })}
      </div>

      {/* Checklist + Daily Focus */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <section className="lg:col-span-7 rounded-2xl border border-[#1f324d] bg-[#0f1929] p-5 flex flex-col">
          <div className="flex items-center justify-between gap-3 mb-3">
            <h3 className="text-base font-semibold text-[#edf5ff]">
              Today&apos;s checklist
            </h3>
            <button
              type="button"
              onClick={() => onNavigate('day')}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#54e2dc] hover:text-[#86f0eb] transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#48b7ff] rounded-md px-1.5 py-1"
            >
              <span>Open my day</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="flex-1">
            {data.tasks.length > 0 ? (
              <div className="divide-y divide-[#1b2b42]">
                {data.tasks.slice(0, 5).map((task) => (
                  <label
                    key={task.id}
                    className="flex items-start gap-3 py-3 cursor-pointer group"
                  >
                    <input
                      type="checkbox"
                      checked={task.done}
                      onChange={(e) => onToggleTask(task.id, e.target.checked)}
                      className="mt-1 w-4 h-4 rounded accent-[#39c9c0] cursor-pointer shrink-0"
                    />
                    <div className="min-w-0 flex-1">
                      <div
                        className={`text-sm font-medium break-words ${
                          task.done
                            ? 'line-through text-[#71859d]'
                            : 'text-[#edf5ff] group-hover:text-white'
                        }`}
                      >
                        {task.title}
                      </div>
                      <PriorityLabel priority={task.priority} />
                    </div>
                  </label>
                ))}
              </div>
            ) : (
              <div className="py-8 text-center text-sm text-[#91a4bd]">
                No tasks yet. Add something to your day.
              </div>
            )}
          </div>
        </section>

        <section className="lg:col-span-5 rounded-2xl border border-[#1f324d] bg-[#0f1929] p-5 flex flex-col justify-between">
          <div>
            <h3 className="text-base font-semibold text-[#edf5ff]">
              Daily focus
            </h3>
            <p className="mt-2.5 text-sm text-[#a6bad1] leading-relaxed">
              {quote}
            </p>
          </div>

          <div className="mt-6">
            <div className="flex items-center justify-between text-xs text-[#91a4bd] mb-2">
              <span>Daily completion</span>
              <span className="font-mono tabular-nums text-[#edf5ff] font-medium">
                {progressPct}%
              </span>
            </div>
            <div
              className="h-2.5 w-full rounded-full bg-[#1e2f46] overflow-hidden"
              role="progressbar"
              aria-valuenow={progressPct}
              aria-valuemin={0}
              aria-valuemax={100}
            >
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#48b7ff] to-[#54e2dc] transition-[width] duration-300"
                style={{width: `${progressPct}%`}}
              />
            </div>
            <p className="mt-2 text-xs text-[#7c92ad] font-mono tabular-nums">
              {progressPct}% of tasks complete
            </p>
          </div>
        </section>
      </div>

      {/* 7-Day Activity Chart */}
      <WeeklyActivityChart dailyActivity={data.dailyActivity} />

      {/* Quick Actions */}
      <section className="rounded-2xl border border-[#1f324d] bg-[#0f1929] p-5">
        <h3 className="text-base font-semibold text-[#edf5ff] mb-3.5">
          Quick actions
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          <button
            type="button"
            onClick={() => onNavigate('day')}
            className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-[#2d587c] bg-[#15314d] text-sm font-medium text-[#eaf7ff] hover:bg-[#1c4266] transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#48b7ff]"
          >
            <Plus className="w-4 h-4 text-[#54e2dc]" />
            <span>Add a task</span>
          </button>
          <button
            type="button"
            onClick={() => onNavigate('notes')}
            className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-[#2d587c] bg-[#15314d] text-sm font-medium text-[#eaf7ff] hover:bg-[#1c4266] transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#48b7ff]"
          >
            <NotebookPen className="w-4 h-4 text-[#54e2dc]" />
            <span>Write a note</span>
          </button>
          <button
            type="button"
            onClick={() => onNavigate('study')}
            className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-[#2d587c] bg-[#15314d] text-sm font-medium text-[#eaf7ff] hover:bg-[#1c4266] transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#48b7ff]"
          >
            <Clock className="w-4 h-4 text-[#54e2dc]" />
            <span>Start studying</span>
          </button>
          <button
            type="button"
            onClick={() => onNavigate('football')}
            className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-[#2d587c] bg-[#15314d] text-sm font-medium text-[#eaf7ff] hover:bg-[#1c4266] transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#48b7ff]"
          >
            <Trophy className="w-4 h-4 text-[#54e2dc]" />
            <span>Log training</span>
          </button>
        </div>
      </section>
    </div>
  );
}
