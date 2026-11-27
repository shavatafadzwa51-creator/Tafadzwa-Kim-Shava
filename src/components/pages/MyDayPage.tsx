import {Trash2} from 'lucide-react';
import {useState, type FormEvent} from 'react';
import type {Task, TaskPriority} from '../../types/lifeos';
import {PriorityLabel} from '../PriorityLabel';

interface MyDayPageProps {
  tasks: Task[];
  onAddTask: (title: string, priority: TaskPriority) => void;
  onToggleTask: (id: string, done: boolean) => void;
  onDeleteTask: (id: string) => void;
  onClearCompleted: () => void;
}

export function MyDayPage({
  tasks,
  onAddTask,
  onToggleTask,
  onDeleteTask,
  onClearCompleted,
}: MyDayPageProps) {
  const [title, setTitle] = useState('');
  const [priority, setPriority] = useState<TaskPriority>('Normal');

  const doneCount = tasks.filter((t) => t.done).length;

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const trimmed = title.trim();
    if (!trimmed) return;
    onAddTask(trimmed, priority);
    setTitle('');
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-xs font-medium text-[#54e2dc]">Plan your time</p>
          <h2 className="text-2xl font-bold text-[#edf5ff] mt-0.5">My Day</h2>
        </div>
        <div className="text-sm font-mono tabular-nums text-[#91a4bd]">
          {doneCount}/{tasks.length} completed
        </div>
      </div>

      {/* Add Task Form */}
      <section className="rounded-2xl border border-[#1f324d] bg-[#0f1929] p-5">
        <h3 className="text-base font-semibold text-[#edf5ff] mb-3.5">
          Add a task
        </h3>
        <form
          onSubmit={handleSubmit}
          className="flex flex-col sm:flex-row gap-3"
        >
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="What do you need to do?"
            required
            maxLength={100}
            aria-label="Task title"
            className="flex-1 min-w-0 px-3.5 py-2.5 rounded-xl bg-[#0a1423] border border-[#2a405d] text-sm text-[#edf5ff] placeholder:text-[#6f85a0] focus:outline-none focus:border-[#48b7ff] focus:ring-2 focus:ring-[#48b7ff]/20"
          />
          <select
            value={priority}
            onChange={(e) => setPriority(e.target.value as TaskPriority)}
            aria-label="Task priority"
            className="sm:w-40 px-3.5 py-2.5 rounded-xl bg-[#0a1423] border border-[#2a405d] text-sm text-[#edf5ff] focus:outline-none focus:border-[#48b7ff] focus:ring-2 focus:ring-[#48b7ff]/20"
          >
            <option value="Normal">Normal</option>
            <option value="Important">Important</option>
            <option value="Urgent">Urgent</option>
          </select>
          <button
            type="submit"
            className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#1689d2] to-[#18aaa9] text-sm font-bold text-[#041523] hover:brightness-110 transition-all whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#54e2dc]"
          >
            Add task
          </button>
        </form>
      </section>

      {/* Checklist */}
      <section className="rounded-2xl border border-[#1f324d] bg-[#0f1929] p-5">
        <div className="flex items-center justify-between gap-3 mb-3">
          <h3 className="text-base font-semibold text-[#edf5ff]">
            Your checklist
          </h3>
          <button
            type="button"
            onClick={onClearCompleted}
            className="px-3 py-1.5 rounded-lg border border-[#2c5275] bg-[#142d47] text-xs font-medium text-[#dceeff] hover:bg-[#1b3c5e] transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#48b7ff]"
          >
            Clear completed
          </button>
        </div>

        {tasks.length > 0 ? (
          <div className="divide-y divide-[#1b2b42]">
            {tasks.map((task) => (
              <div
                key={task.id}
                className="flex items-center justify-between gap-3 py-3"
              >
                <label className="flex items-start gap-3 flex-1 min-w-0 cursor-pointer">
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
                          : 'text-[#edf5ff]'
                      }`}
                    >
                      {task.title}
                    </div>
                    <PriorityLabel priority={task.priority} />
                  </div>
                </label>

                <button
                  type="button"
                  onClick={() => onDeleteTask(task.id)}
                  aria-label={`Delete task ${task.title}`}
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
            Your task list is clear. Add your first task above.
          </div>
        )}
      </section>
    </div>
  );
}
