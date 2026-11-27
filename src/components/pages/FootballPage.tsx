import {Trash2} from 'lucide-react';
import {useState, type FormEvent} from 'react';
import type {FootballSession} from '../../types/lifeos';

interface FootballPageProps {
  sessions: FootballSession[];
  onAddSession: (type: string, minutes: number, goals: number) => void;
  onDeleteSession: (id: string) => void;
}

export function FootballPage({
  sessions,
  onAddSession,
  onDeleteSession,
}: FootballPageProps) {
  const [trainingType, setTrainingType] = useState('');
  const [minutes, setMinutes] = useState('');
  const [goals, setGoals] = useState('');

  const totalMinutes = sessions.reduce((sum, s) => sum + s.minutes, 0);
  const totalGoals = sessions.reduce((sum, s) => sum + s.goals, 0);

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const trimmed = trainingType.trim();
    const mins = Math.round(Number(minutes));
    if (!trimmed || !(mins > 0)) return;
    const goalCount = Math.max(0, Math.round(Number(goals) || 0));
    onAddSession(trimmed, mins, goalCount);
    setTrainingType('');
    setMinutes('');
    setGoals('');
  }

  return (
    <div className="space-y-5">
      <div>
        <p className="text-xs font-medium text-[#54e2dc]">Keep improving</p>
        <h2 className="text-2xl font-bold text-[#edf5ff] mt-0.5">
          Football Hub
        </h2>
      </div>

      {/* 3 Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="rounded-2xl border border-[#1f324d] bg-[#0f1929] p-5">
          <div className="text-sm text-[#91a4bd]">Training sessions</div>
          <div className="mt-2 text-3xl font-bold font-mono tabular-nums text-[#edf5ff]">
            {sessions.length}
          </div>
        </div>
        <div className="rounded-2xl border border-[#1f324d] bg-[#0f1929] p-5">
          <div className="text-sm text-[#91a4bd]">Minutes trained</div>
          <div className="mt-2 text-3xl font-bold font-mono tabular-nums text-[#edf5ff]">
            {totalMinutes}
          </div>
        </div>
        <div className="rounded-2xl border border-[#1f324d] bg-[#0f1929] p-5">
          <div className="text-sm text-[#91a4bd]">Goals recorded</div>
          <div className="mt-2 text-3xl font-bold font-mono tabular-nums text-[#edf5ff]">
            {totalGoals}
          </div>
        </div>
      </div>

      {/* Log Training Form */}
      <section className="rounded-2xl border border-[#1f324d] bg-[#0f1929] p-5">
        <h3 className="text-base font-semibold text-[#edf5ff] mb-3.5">
          Log a training session
        </h3>
        <form onSubmit={handleSubmit} className="space-y-3">
          <input
            type="text"
            value={trainingType}
            onChange={(e) => setTrainingType(e.target.value)}
            placeholder="What did you practise? e.g. Passing, dribbling"
            required
            maxLength={80}
            aria-label="Training focus"
            className="w-full px-3.5 py-2.5 rounded-xl bg-[#0a1423] border border-[#2a405d] text-sm text-[#edf5ff] placeholder:text-[#6f85a0] focus:outline-none focus:border-[#48b7ff] focus:ring-2 focus:ring-[#48b7ff]/20"
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <input
              type="number"
              min="1"
              max="600"
              value={minutes}
              onChange={(e) => setMinutes(e.target.value)}
              placeholder="Minutes"
              required
              aria-label="Minutes trained"
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#0a1423] border border-[#2a405d] text-sm text-[#edf5ff] placeholder:text-[#6f85a0] font-mono tabular-nums focus:outline-none focus:border-[#48b7ff] focus:ring-2 focus:ring-[#48b7ff]/20"
            />
            <input
              type="number"
              min="0"
              max="100"
              value={goals}
              onChange={(e) => setGoals(e.target.value)}
              placeholder="Goals scored (optional)"
              aria-label="Goals scored"
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#0a1423] border border-[#2a405d] text-sm text-[#edf5ff] placeholder:text-[#6f85a0] font-mono tabular-nums focus:outline-none focus:border-[#48b7ff] focus:ring-2 focus:ring-[#48b7ff]/20"
            />
          </div>
          <button
            type="submit"
            className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#1689d2] to-[#18aaa9] text-sm font-bold text-[#041523] hover:brightness-110 transition-all whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#54e2dc]"
          >
            Save training
          </button>
        </form>
      </section>

      {/* Training History */}
      <section className="rounded-2xl border border-[#1f324d] bg-[#0f1929] p-5">
        <h3 className="text-base font-semibold text-[#edf5ff] mb-3">
          Training history
        </h3>

        {sessions.length > 0 ? (
          <div className="divide-y divide-[#1b2b42]">
            {[...sessions].reverse().map((session) => (
              <div
                key={session.id}
                className="flex items-center justify-between gap-3 py-3"
              >
                <div className="min-w-0 flex-1">
                  <div className="text-sm font-medium text-[#edf5ff] break-words">
                    {session.type}
                  </div>
                  <div className="text-xs text-[#91a4bd] mt-0.5 font-mono tabular-nums">
                    {session.date} · {session.minutes} min · {session.goals}{' '}
                    goal{session.goals === 1 ? '' : 's'}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => onDeleteSession(session.id)}
                  aria-label={`Delete training session ${session.type}`}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-[#613244] bg-[#331825] text-xs font-medium text-[#ffc3cb] hover:bg-[#472133] transition-colors shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff7185]"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>Delete</span>
                </button>
              </div>
            ))}
          </div>
        ) : (
          <div className="py-8 text-center text-sm text-[#91a4bd]">
            No training sessions logged yet.
          </div>
        )}
      </section>
    </div>
  );
}
