import {useCallback, useEffect, useRef, useState} from 'react';
import {Header} from './components/Header';
import {Sidebar} from './components/Sidebar';
import {Toast} from './components/Toast';
import {DashboardPage} from './components/pages/DashboardPage';
import {FootballPage} from './components/pages/FootballPage';
import {MyDayPage} from './components/pages/MyDayPage';
import {NotesPage} from './components/pages/NotesPage';
import {SavingsPage} from './components/pages/SavingsPage';
import {SettingsPage} from './components/pages/SettingsPage';
import {StudyPage} from './components/pages/StudyPage';
import type {
  LifeOSData,
  MoneyType,
  PageId,
  TaskPriority,
  TimerPreset,
  TimerState,
} from './types/lifeos';
import {
  freshData,
  hydrate,
  loadData,
  playCompletionChime,
  saveData,
  toLocalDateKey,
  uid,
} from './utils/lifeos';

export default function App() {
  const [data, setData] = useState<LifeOSData>(() => loadData());
  const [activePage, setActivePage] = useState<PageId>('dashboard');
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const [timer, setTimer] = useState<TimerState>({
    presetMinutes: 25,
    secondsLeft: 25 * 60,
    running: false,
    paused: false,
    endAt: 0,
    statusText: 'Ready when you are. Take a short break after a session.',
  });

  const showToast = useCallback((message: string) => {
    setToastMsg(message);
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMsg(null);
      toastTimerRef.current = null;
    }, 2400);
  }, []);

  const updateData = useCallback(
    (updater: (prev: LifeOSData) => LifeOSData) => {
      setData((prev) => {
        const next = updater(prev);
        if (!saveData(next)) {
          showToast('Could not save to browser storage');
        }
        return next;
      });
    },
    [showToast]
  );

  // Background-safe timestamp-based focus timer
  useEffect(() => {
    if (!timer.running) return;

    const id = window.setInterval(() => {
      const remaining = Math.max(
        0,
        Math.round((timer.endAt - Date.now()) / 1000)
      );

      if (remaining <= 0) {
        window.clearInterval(id);
        const completedMinutes = timer.presetMinutes;
        const todayKey = toLocalDateKey();
        playCompletionChime();
        updateData((prev) => {
          const prevDay = prev.dailyActivity[todayKey] ?? {
            tasksCompleted: 0,
            studyMinutes: 0,
          };
          return {
            ...prev,
            studyMinutes: prev.studyMinutes + completedMinutes,
            dailyActivity: {
              ...prev.dailyActivity,
              [todayKey]: {
                ...prevDay,
                studyMinutes: prevDay.studyMinutes + completedMinutes,
              },
            },
          };
        });
        setTimer((prev) => ({
          ...prev,
          running: false,
          paused: false,
          endAt: 0,
          secondsLeft: prev.presetMinutes * 60,
          statusText: 'Session complete! Take a short break.',
        }));
        showToast(`Great work — ${completedMinutes} study minutes logged!`);
      } else {
        setTimer((prev) =>
          prev.secondsLeft === remaining
            ? prev
            : {...prev, secondsLeft: remaining}
        );
      }
    }, 250);

    return () => window.clearInterval(id);
  }, [timer.running, timer.endAt, timer.presetMinutes, showToast, updateData]);

  function handleNavigate(page: PageId) {
    setActivePage(page);
    window.scrollTo({top: 0, behavior: 'smooth'});
  }

  // Task handlers
  function handleAddTask(title: string, priority: TaskPriority) {
    updateData((prev) => ({
      ...prev,
      tasks: [...prev.tasks, {id: uid(), title, priority, done: false}],
    }));
    showToast('Task added');
  }

  function handleToggleTask(id: string, done: boolean) {
    const todayKey = toLocalDateKey();
    updateData((prev) => {
      const target = prev.tasks.find((t) => t.id === id);
      if (!target || target.done === done) return prev;

      const nextDaily = {...prev.dailyActivity};
      if (done) {
        const entry = nextDaily[todayKey] ?? {
          tasksCompleted: 0,
          studyMinutes: 0,
        };
        nextDaily[todayKey] = {
          ...entry,
          tasksCompleted: entry.tasksCompleted + 1,
        };
      } else {
        const dateKey = target.completedDate ?? todayKey;
        const entry = nextDaily[dateKey];
        if (entry) {
          nextDaily[dateKey] = {
            ...entry,
            tasksCompleted: Math.max(0, entry.tasksCompleted - 1),
          };
        }
      }

      return {
        ...prev,
        tasks: prev.tasks.map((t) => {
          if (t.id !== id) return t;
          if (done) {
            return {...t, done: true, completedDate: todayKey};
          }
          const {completedDate: _removed, ...rest} = t;
          return {...rest, done: false};
        }),
        dailyActivity: nextDaily,
      };
    });
  }

  function handleDeleteTask(id: string) {
    updateData((prev) => ({
      ...prev,
      tasks: prev.tasks.filter((t) => t.id !== id),
    }));
    showToast('Task deleted');
  }

  function handleClearCompleted() {
    const hasDone = data.tasks.some((t) => t.done);
    if (!hasDone) {
      showToast('No completed tasks to clear');
      return;
    }
    updateData((prev) => ({
      ...prev,
      tasks: prev.tasks.filter((t) => !t.done),
    }));
    showToast('Completed tasks cleared');
  }

  // Study & Timer handlers
  function handleSelectPreset(preset: TimerPreset) {
    setTimer({
      presetMinutes: preset,
      secondsLeft: preset * 60,
      running: false,
      paused: false,
      endAt: 0,
      statusText: `Ready for a ${preset}-minute session.`,
    });
  }

  function handleToggleTimer() {
    if (timer.running) {
      const remaining = Math.max(
        0,
        Math.round((timer.endAt - Date.now()) / 1000)
      );
      setTimer((prev) => ({
        ...prev,
        running: false,
        paused: true,
        secondsLeft: remaining,
        endAt: 0,
        statusText: 'Paused.',
      }));
    } else {
      const endAt = Date.now() + timer.secondsLeft * 1000;
      setTimer((prev) => ({
        ...prev,
        running: true,
        paused: false,
        endAt,
        statusText: 'Focus time. You can do this.',
      }));
    }
  }

  function handleResetTimer() {
    setTimer((prev) => ({
      ...prev,
      running: false,
      paused: false,
      endAt: 0,
      secondsLeft: prev.presetMinutes * 60,
      statusText: 'Timer reset.',
    }));
  }

  function handleAddManualStudy() {
    const todayKey = toLocalDateKey();
    updateData((prev) => {
      const prevDay = prev.dailyActivity[todayKey] ?? {
        tasksCompleted: 0,
        studyMinutes: 0,
      };
      return {
        ...prev,
        studyMinutes: prev.studyMinutes + 15,
        dailyActivity: {
          ...prev.dailyActivity,
          [todayKey]: {
            ...prevDay,
            studyMinutes: prevDay.studyMinutes + 15,
          },
        },
      };
    });
    showToast('15 minutes added');
  }

  function handleAddHomework(title: string, due: string) {
    updateData((prev) => ({
      ...prev,
      homework: [...prev.homework, {id: uid(), title, due, done: false}],
    }));
    showToast('Homework added');
  }

  function handleToggleHomework(id: string, done: boolean) {
    updateData((prev) => ({
      ...prev,
      homework: prev.homework.map((h) => (h.id === id ? {...h, done} : h)),
    }));
  }

  function handleDeleteHomework(id: string) {
    updateData((prev) => ({
      ...prev,
      homework: prev.homework.filter((h) => h.id !== id),
    }));
    showToast('Homework deleted');
  }

  // Notes handlers
  function handleAddNote(title: string, body: string) {
    const date = new Date().toLocaleDateString();
    updateData((prev) => ({
      ...prev,
      notes: [...prev.notes, {id: uid(), title, body, date}],
    }));
    showToast('Note saved');
  }

  function handleDeleteNote(id: string) {
    updateData((prev) => ({
      ...prev,
      notes: prev.notes.filter((n) => n.id !== id),
    }));
    showToast('Note deleted');
  }

  // Savings handlers
  function handleAddMoney(type: MoneyType, amount: number, reason: string) {
    const date = new Date().toLocaleDateString();
    updateData((prev) => ({
      ...prev,
      money: [...prev.money, {id: uid(), type, amount, reason, date}],
    }));
    showToast('Record saved');
  }

  function handleDeleteMoney(id: string) {
    updateData((prev) => ({
      ...prev,
      money: prev.money.filter((m) => m.id !== id),
    }));
    showToast('Record deleted');
  }

  // Football handlers
  function handleAddFootball(type: string, minutes: number, goals: number) {
    const date = new Date().toLocaleDateString();
    updateData((prev) => ({
      ...prev,
      football: [
        ...prev.football,
        {id: uid(), type, minutes, goals, date},
      ],
    }));
    showToast('Training saved');
  }

  function handleDeleteFootball(id: string) {
    updateData((prev) => ({
      ...prev,
      football: prev.football.filter((f) => f.id !== id),
    }));
    showToast('Training deleted');
  }

  // Settings handlers
  function handleSaveName(name: string) {
    updateData((prev) => ({...prev, name}));
    showToast('Profile updated');
  }

  function handleExport() {
    const blob = new Blob([JSON.stringify(data, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'life-os-backup.json';
    link.click();
    URL.revokeObjectURL(url);
    showToast('Backup exported');
  }

  async function handleImport(file: File) {
    try {
      const parsed: unknown = JSON.parse(await file.text());
      if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
        throw new Error('Invalid backup structure');
      }
      const hydrated = hydrate(parsed);
      setData(hydrated);
      if (!saveData(hydrated)) {
        showToast('Could not save to browser storage');
      } else {
        showToast('Backup imported');
      }
    } catch {
      showToast('That backup file could not be read');
    }
  }

  function handleReset() {
    const blank = freshData();
    setData(blank);
    if (!saveData(blank)) {
      showToast('Could not save to browser storage');
    } else {
      showToast('LIFE OS reset');
    }
  }

  return (
    <div className="min-h-screen flex flex-col lg:flex-row">
      <Sidebar
        activePage={activePage}
        onNavigate={handleNavigate}
        timerRunning={timer.running}
        timerSecondsLeft={timer.secondsLeft}
      />

      <main className="flex-1 min-w-0 w-full max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 pt-6 sm:pt-8 pb-24 lg:pb-12">
        <Header name={data.name} />

        {activePage === 'dashboard' && (
          <DashboardPage
            data={data}
            onNavigate={handleNavigate}
            onToggleTask={handleToggleTask}
          />
        )}

        {activePage === 'day' && (
          <MyDayPage
            tasks={data.tasks}
            onAddTask={handleAddTask}
            onToggleTask={handleToggleTask}
            onDeleteTask={handleDeleteTask}
            onClearCompleted={handleClearCompleted}
          />
        )}

        {activePage === 'study' && (
          <StudyPage
            studyMinutes={data.studyMinutes}
            homework={data.homework}
            timer={timer}
            onSelectPreset={handleSelectPreset}
            onToggleTimer={handleToggleTimer}
            onResetTimer={handleResetTimer}
            onAddManualStudy={handleAddManualStudy}
            onAddHomework={handleAddHomework}
            onToggleHomework={handleToggleHomework}
            onDeleteHomework={handleDeleteHomework}
          />
        )}

        {activePage === 'notes' && (
          <NotesPage
            notes={data.notes}
            onAddNote={handleAddNote}
            onDeleteNote={handleDeleteNote}
          />
        )}

        {activePage === 'wallet' && (
          <SavingsPage
            records={data.money}
            onAddRecord={handleAddMoney}
            onDeleteRecord={handleDeleteMoney}
          />
        )}

        {activePage === 'football' && (
          <FootballPage
            sessions={data.football}
            onAddSession={handleAddFootball}
            onDeleteSession={handleDeleteFootball}
          />
        )}

        {activePage === 'settings' && (
          <SettingsPage
            name={data.name}
            onSaveName={handleSaveName}
            onExport={handleExport}
            onImport={handleImport}
            onReset={handleReset}
          />
        )}
      </main>

      <Toast message={toastMsg} />
    </div>
  );
}
