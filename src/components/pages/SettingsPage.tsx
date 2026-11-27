import {Download, Trash2, Upload} from 'lucide-react';
import {
  useEffect,
  useRef,
  useState,
  type ChangeEvent,
  type FormEvent,
} from 'react';
import {ConfirmModal} from '../ConfirmModal';

interface SettingsPageProps {
  name: string;
  onSaveName: (name: string) => void;
  onExport: () => void;
  onImport: (file: File) => void;
  onReset: () => void;
}

export function SettingsPage({
  name,
  onSaveName,
  onExport,
  onImport,
  onReset,
}: SettingsPageProps) {
  const [nameInput, setNameInput] = useState(name);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setNameInput(name);
  }, [name]);

  function handleProfileSubmit(e: FormEvent) {
    e.preventDefault();
    onSaveName(nameInput.trim().slice(0, 25));
  }

  function handleFileChange(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (file) {
      onImport(file);
    }
    e.target.value = '';
  }

  return (
    <div className="space-y-5">
      <div>
        <p className="text-xs font-medium text-[#54e2dc]">Make it yours</p>
        <h2 className="text-2xl font-bold text-[#edf5ff] mt-0.5">Settings</h2>
      </div>

      {/* Profile */}
      <section className="rounded-2xl border border-[#1f324d] bg-[#0f1929] p-5">
        <h3 className="text-base font-semibold text-[#edf5ff] mb-3.5">
          Your profile
        </h3>
        <form
          onSubmit={handleProfileSubmit}
          className="flex flex-col sm:flex-row gap-3"
        >
          <input
            type="text"
            value={nameInput}
            onChange={(e) => setNameInput(e.target.value)}
            placeholder="What should LIFE OS call you?"
            maxLength={25}
            aria-label="Your name"
            className="flex-1 min-w-0 px-3.5 py-2.5 rounded-xl bg-[#0a1423] border border-[#2a405d] text-sm text-[#edf5ff] placeholder:text-[#6f85a0] focus:outline-none focus:border-[#48b7ff] focus:ring-2 focus:ring-[#48b7ff]/20"
          />
          <button
            type="submit"
            className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#1689d2] to-[#18aaa9] text-sm font-bold text-[#041523] hover:brightness-110 transition-all whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#54e2dc]"
          >
            Save name
          </button>
        </form>
      </section>

      {/* Data Backup & Reset */}
      <section className="rounded-2xl border border-[#1f324d] bg-[#0f1929] p-5">
        <h3 className="text-base font-semibold text-[#edf5ff]">Your data</h3>
        <p className="mt-2 text-sm text-[#91a4bd] leading-relaxed">
          Your information is saved in this browser on this device. Clearing
          browser data may erase it. Export a backup to keep a copy.
        </p>

        <div className="mt-4 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={onExport}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-[#2d587c] bg-[#15314d] text-sm font-medium text-[#eaf7ff] hover:bg-[#1c4266] transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#48b7ff]"
          >
            <Download className="w-4 h-4 text-[#54e2dc]" />
            <span>Export backup</span>
          </button>

          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-[#2d587c] bg-[#15314d] text-sm font-medium text-[#eaf7ff] hover:bg-[#1c4266] transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#48b7ff]"
          >
            <Upload className="w-4 h-4 text-[#54e2dc]" />
            <span>Import backup</span>
          </button>

          <input
            ref={fileInputRef}
            type="file"
            accept="application/json,.json"
            onChange={handleFileChange}
            className="sr-only"
            tabIndex={-1}
          />
        </div>

        <div className="mt-5 pt-5 border-t border-[#1b2b42]">
          <button
            type="button"
            onClick={() => setConfirmOpen(true)}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-[#713d50] bg-[#3b1d2b] text-sm font-medium text-[#ffc3cb] hover:bg-[#4f2538] transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff7185]"
          >
            <Trash2 className="w-4 h-4" />
            <span>Reset all LIFE OS data</span>
          </button>
        </div>
      </section>

      <p className="text-xs text-[#72869e] leading-relaxed">
        LIFE OS is a personal organiser, not a secure vault. Avoid storing
        passwords, private documents or sensitive information.
      </p>

      <ConfirmModal
        open={confirmOpen}
        title="Reset all LIFE OS data?"
        message="This will permanently erase all LIFE OS information saved in this browser. Export a backup first if you want to keep it."
        confirmLabel="Erase all data"
        onCancel={() => setConfirmOpen(false)}
        onConfirm={() => {
          setConfirmOpen(false);
          onReset();
        }}
      />
    </div>
  );
}
