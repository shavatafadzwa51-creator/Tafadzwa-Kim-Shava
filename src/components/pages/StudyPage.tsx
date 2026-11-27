import {Plus, RotateCcw, Trash2} from 'lucide-react';
import {useState, type FormEvent} from 'react';
import type {Homework, TimerPreset, TimerState} from '../../types/lifeos';
import {formatTimer} from '../../utils/lifeos';

interface StudyPageProps {
  studyMinutes: number;
  homework: Homework[];
  timer: TimerState;
  onSelectPreset: (preset: TimerPreset) => void;
  onToggleTimer: () => void;
  onResetTimer: () => void;
  onAddManualStudy: () => void;
  onAddHomework: (title: string, due: string) => void;
  onToggleHomework: (id: string, done: boolean) => void;
  onDeleteHomework: (id: string) => void;
}

const PRESETS: TimerPreset[] = [15, 25, 45];

export function StudyPage({
  studyMinutes,
  homework,
  timer,
  onSelectPreset,
  onToggleTimer,
  onResetTimer,
  onAddManualStudy,
  onAddHomework,
  onToggleHomework,
  onDeleteHomework,
}: StudyPageProps) {
  const [hwTitle, setHwTitle] = useState('');
  const [hwDue, setHwDue] = useState('');

  function handleHomeworkSubmit(e: FormEvent) {
    e.preventDefault();
    const trimmed = hwTitle.trim();
    if (!trimmed) return;
    onAddHomework(trimmed, hwDue);
    setHwTitle('');
    setHwDue('');
  }

  const startButtonLabel = timer.running
    ? 'Pause'
    : timer.paused
      ? 'Resume'
      : 'Start';

  return (
    <div className="space-y-5">
      <div>
        <p className="text-xs font-medium text-[#54e2dc]">Learn something</p>
        <h2 className="text-2xl font-bold text-[#edf5ff] mt-0.5">Study Hub</h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* Focus Timer */}
        <section className="lg:col-span-6 rounded-2xl border border-[#1f324d] bg-[#0f1929] p-5">
          <h3 className="text-base font-semibold text-[#edf5ff] mb-4">
            Focus timer
          </h3>

          <div className="text-center py-2">
            <div
              className="inline-flex items-center gap-1.5 p-1 rounded-xl bg-[#0a1423] border border-[#1f324d]"
              role="group"
              aria-label="Focus session length presets"
            >
              {PRESETS.map((preset) => {
                const active = timer.presetMinutes === preset;
                return (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => onSelectPreset(preset)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#48b7ff] ${
                      active
                        ? 'bg-[#194366] text-[#edf5ff] border border-[#3a80a8]'
                        : 'text-[#91a4bd] border border-transparent hover:text-[#edf5ff]'
                    }`}
                  >
                    {preset} min
                  </button>
                );
              })}
            </div>

            <div className="mt-5 text-xs font-medium tracking-wider text-[#91a4bd]">
              Focus session
            </div>

            <div className="my-3 text-5xl sm:text-[56px] font-bold font-mono tabular-nums tracking-tight text-[#edf5ff]">
              {formatTimer(timer.secondsLeft)}
            </div>

            <div className="mt-4 flex items-center justify-center gap-3">
              <button
                type="button"
                onClick={onToggleTimer}
                className="min-w-[120px] px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#1689d2] to-[#18aaa9] text-sm font-bold text-[#041523] hover:brightness-110 transition-all whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#54e2dc]"
              >
                {startButtonLabel}
              </button>
              <button
                type="button"
                onClick={onResetTimer}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-[#2d587c] bg-[#15314d] text-sm font-medium text-[#eaf7ff] hover:bg-[#1c4266] transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#48b7ff]"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Reset</span>
              </button>
            </div>

            <p className="mt-4 text-sm text-[#91a4bd]">{timer.statusText}</p>
          </div>
        </section>

        {/* Study Log */}
        <section className="lg:col-span-6 rounded-2xl border border-[#1f324d] bg-[#0f1929] p-5 flex flex-col justify-between">
          <div>
            <h3 className="text-base font-semibold text-[#edf5ff]">
              Study log
            </h3>
            <div className="mt-4 flex items-baseline justify-between gap-4 pb-4 border-b border-[#1b2b42]">
              <span className="text-sm text-[#91a4bd]">Minutes completed</span>
              <span className="text-3xl font-bold font-mono tabular-nums text-[#edf5ff]">
                {studyMinutes}
              </span>
            </div>
            <p className="mt-4 text-sm text-[#91a4bd] leading-relaxed">
              Completed focus sessions are added here automatically. You can
              also log extra study blocks whenever you study offline.
            </p>
          </div>

          <div className="mt-6">
            <button
              type="button"
              onClick={onAddManualStudy}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-[#2d587c] bg-[#15314d] text-sm font-medium text-[#eaf7ff] hover:bg-[#1c4266] transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#48b7ff]"
            >
              <Plus className="w-4 h-4 text-[#54e2dc]" />
              <span>Add 15 minutes manually</span>
            </button>
          </div>
        </section>

        {/* Homework List */}
        <section className="lg:col-span-12 rounded-2xl border border-[#1f324d] bg-[#0f1929] p-5">
          <h3 className="text-base font-semibold text-[#edf5ff] mb-3.5">
            Homework list
          </h3>

          <form
            onSubmit={handleHomeworkSubmit}
            className="flex flex-col sm:flex-row gap-3 mb-4"
          >
            <input
              type="text"
              value={hwTitle}
              onChange={(e) => setHwTitle(e.target.value)}
              placeholder="Subject or homework task"
              required
              maxLength={100}
              aria-label="Subject or homework task"
              className="flex-1 min-w-0 px-3.5 py-2.5 rounded-xl bg-[#0a1423] border border-[#2a405d] text-sm text-[#edf5ff] placeholder:text-[#6f85a0] focus:outline-none focus:border-[#48b7ff] focus:ring-2 focus:ring-[#48b7ff]/20"
            />
            <input
              type="date"
              value={hwDue}
              onChange={(e) => setHwDue(e.target.value)}
              aria-label="Due date"
              className="sm:w-44 px-3.5 py-2.5 rounded-xl bg-[#0a1423] border border-[#2a405d] text-sm text-[#edf5ff] focus:outline-none focus:border-[#48b7ff] focus:ring-2 focus:ring-[#48b7ff]/20"
            />
            <button
              type="submit"
              className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#1689d2] to-[#18aaa9] text-sm font-bold text-[#041523] hover:brightness-110 transition-all whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#54e2dc]"
            >
              Add homework
            </button>
          </form>

          {homework.length > 0 ? (
            <div className="divide-y divide-[#1b2b42]">
              {homework.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between gap-3 py-3"
                >
                  <label className="flex items-start gap-3 flex-1 min-w-0 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={item.done}
                      onChange={(e) =>
                        onToggleHomework(item.id, e.target.checked)
                      }
                      className="mt-1 w-4 h-4 rounded accent-[#39c9c0] cursor-pointer shrink-0"
                    />
                    <div className="min-w-0 flex-1">
                      <div
                        className={`text-sm font-medium break-words ${
                          item.done
                            ? 'line-through text-[#71859d]'
                            : 'text-[#edf5ff]'
                        }`}
                      >
                        {item.title}
                      </div>
                      <div className="text-xs text-[#91a4bd] mt-0.5 font-mono tabular-nums">
                        {item.due ? `Due ${item.due}` : 'No due date'}
                      </div>
                    </div>
                  </label>

                  <button
                    type="button"
                    onClick={() => onDeleteHomework(item.id)}
                    aria-label={`Delete homework ${item.title}`}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-[#613244] bg-[#331825] text-xs font-medium text-[#ffc3cb] hover:bg-[#472133] transition-colors shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff7185]"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>Delete</span>
                  </button>
                </div>
              ))}
            </div>
          ) : (
            <div className="py-6 text-center text-sm text-[#91a4bd]">
              No homework added yet.
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
