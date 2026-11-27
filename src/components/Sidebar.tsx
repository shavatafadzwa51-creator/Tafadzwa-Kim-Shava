import {
  BookOpen,
  CheckSquare,
  LayoutDashboard,
  NotebookPen,
  Settings,
  Trophy,
  Wallet,
} from 'lucide-react';
import type {ComponentType} from 'react';
import type {PageId} from '../types/lifeos';
import {formatTimer} from '../utils/lifeos';

interface NavItem {
  id: PageId;
  label: string;
  icon: ComponentType<{className?: string}>;
}

const NAV_ITEMS: NavItem[] = [
  {id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard},
  {id: 'day', label: 'My Day', icon: CheckSquare},
  {id: 'study', label: 'Study', icon: BookOpen},
  {id: 'notes', label: 'Notes', icon: NotebookPen},
  {id: 'wallet', label: 'Savings', icon: Wallet},
  {id: 'football', label: 'Football', icon: Trophy},
  {id: 'settings', label: 'Settings', icon: Settings},
];

interface SidebarProps {
  activePage: PageId;
  onNavigate: (page: PageId) => void;
  timerRunning: boolean;
  timerSecondsLeft: number;
}

export function Sidebar({
  activePage,
  onNavigate,
  timerRunning,
  timerSecondsLeft,
}: SidebarProps) {
  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex lg:flex-col lg:w-[250px] lg:shrink-0 lg:sticky lg:top-0 lg:h-screen bg-[#091221]/90 border-r border-[#1f324d] px-4 py-6">
        <div className="flex items-center gap-3 px-2 mb-8">
          <div
            className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#48b7ff] to-[#54e2dc] grid place-items-center text-[#061321] font-bold text-lg shadow-[0_0_24px_rgba(72,183,255,0.32)] shrink-0"
            aria-hidden="true"
          >
            L
          </div>
          <div className="min-w-0">
            <div className="font-bold tracking-[0.14em] text-base text-[#edf5ff] whitespace-nowrap">
              LIFE OS
            </div>
            <div className="text-[11px] text-[#91a4bd] whitespace-nowrap">
              Your personal hub
            </div>
          </div>
        </div>

        <div className="text-[11px] font-medium text-[#6f86a4] px-3 mb-2">
          Workspace
        </div>

        <nav className="flex-1 flex flex-col gap-1" aria-label="Primary">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activePage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`flex items-center justify-between w-full px-3 py-2.5 rounded-xl text-sm font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#48b7ff] whitespace-nowrap ${
                  isActive
                    ? 'bg-[#162f4b] text-[#edf5ff] border border-[#2d5880]'
                    : 'text-[#a9bad0] border border-transparent hover:bg-[#12243a] hover:text-[#edf5ff]'
                }`}
              >
                <span className="flex items-center gap-3 min-w-0">
                  <Icon
                    className={`w-[18px] h-[18px] shrink-0 ${
                      isActive ? 'text-[#54e2dc]' : 'text-[#7e95b3]'
                    }`}
                  />
                  <span className="truncate">{item.label}</span>
                </span>
                {item.id === 'study' && timerRunning && (
                  <span className="font-mono text-xs tabular-nums text-[#54e2dc] ml-2">
                    {formatTimer(timerSecondsLeft)}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        <div className="mt-6 p-3.5 rounded-xl border border-[#1f324d] bg-[#0f1929] text-xs text-[#91a4bd] leading-relaxed">
          <div className="text-[#edf5ff] font-medium">Small steps. Every day.</div>
          <div className="mt-0.5 text-[#7c92ad]">Stored locally on this device</div>
        </div>
      </aside>

      {/* Mobile Bottom Navigation */}
      <nav
        aria-label="Primary"
        className="lg:hidden fixed bottom-0 inset-x-0 z-20 bg-[#091221]/95 backdrop-blur-md border-t border-[#1f324d] px-1.5 py-1 flex items-center justify-around gap-0.5"
      >
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = activePage === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onNavigate(item.id)}
              aria-current={isActive ? 'page' : undefined}
              className={`flex flex-col items-center justify-center gap-0.5 min-h-[44px] flex-1 min-w-0 px-1 py-1 rounded-lg transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#48b7ff] ${
                isActive
                  ? 'bg-[#162f4b] text-[#edf5ff]'
                  : 'text-[#91a4bd] hover:text-[#edf5ff]'
              }`}
            >
              <Icon
                className={`w-4 h-4 shrink-0 ${
                  isActive ? 'text-[#54e2dc]' : 'text-[#8ea3bd]'
                }`}
              />
              <span className="text-[10px] font-medium truncate max-w-full">
                {item.label}
              </span>
            </button>
          );
        })}
      </nav>
    </>
  );
}
