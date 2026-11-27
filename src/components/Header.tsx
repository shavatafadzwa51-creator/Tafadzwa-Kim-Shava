interface HeaderProps {
  name: string;
}

export function Header({name}: HeaderProps) {
  const now = new Date();
  const hour = now.getHours();
  const greeting =
    hour < 12 ? 'Good morning' : hour < 18 ? 'Good afternoon' : 'Good evening';
  const formattedDate = now.toLocaleDateString(undefined, {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
  const initial = (name.trim() || 'Y').charAt(0).toUpperCase();

  return (
    <header className="flex items-center justify-between gap-4 mb-7">
      <div className="min-w-0">
        <p className="text-xs font-medium text-[#54e2dc] tracking-wide">
          Personal space
        </p>
        <h1 className="text-2xl sm:text-[32px] font-bold tracking-tight text-[#edf5ff] mt-0.5 leading-tight text-balance">
          {greeting}
          {name.trim() ? `, ${name.trim()}` : ''}.
        </h1>
        <p className="text-sm text-[#91a4bd] mt-0.5">{formattedDate}</p>
      </div>

      <div
        className="w-10 h-10 rounded-full bg-[#173652] border border-[#2f6387] grid place-items-center text-sm font-bold text-[#edf5ff] shrink-0 select-none"
        title={name.trim() || 'Your profile'}
        aria-label={`Profile initial ${initial}`}
      >
        {initial}
      </div>
    </header>
  );
}
