import {Trash2} from 'lucide-react';
import {useState, type FormEvent} from 'react';
import type {Note} from '../../types/lifeos';

interface NotesPageProps {
  notes: Note[];
  onAddNote: (title: string, body: string) => void;
  onDeleteNote: (id: string) => void;
}

export function NotesPage({notes, onAddNote, onDeleteNote}: NotesPageProps) {
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const trimmedTitle = title.trim();
    const trimmedBody = body.trim();
    if (!trimmedTitle || !trimmedBody) return;
    onAddNote(trimmedTitle, trimmedBody);
    setTitle('');
    setBody('');
  }

  return (
    <div className="space-y-5">
      <div>
        <p className="text-xs font-medium text-[#54e2dc]">Save your ideas</p>
        <h2 className="text-2xl font-bold text-[#edf5ff] mt-0.5">
          Quick Notes
        </h2>
      </div>

      <section className="rounded-2xl border border-[#1f324d] bg-[#0f1929] p-5">
        <form onSubmit={handleSubmit} className="space-y-3">
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Note title"
            required
            maxLength={70}
            aria-label="Note title"
            className="w-full px-3.5 py-2.5 rounded-xl bg-[#0a1423] border border-[#2a405d] text-sm text-[#edf5ff] placeholder:text-[#6f85a0] focus:outline-none focus:border-[#48b7ff] focus:ring-2 focus:ring-[#48b7ff]/20"
          />
          <textarea
            value={body}
            onChange={(e) => setBody(e.target.value)}
            placeholder="Write your idea, reminder or thought..."
            required
            maxLength={2000}
            rows={4}
            aria-label="Note body"
            className="w-full px-3.5 py-2.5 rounded-xl bg-[#0a1423] border border-[#2a405d] text-sm text-[#edf5ff] placeholder:text-[#6f85a0] resize-y focus:outline-none focus:border-[#48b7ff] focus:ring-2 focus:ring-[#48b7ff]/20"
          />
          <button
            type="submit"
            className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#1689d2] to-[#18aaa9] text-sm font-bold text-[#041523] hover:brightness-110 transition-all whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#54e2dc]"
          >
            Save note
          </button>
        </form>
      </section>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {notes.length > 0 ? (
          [...notes].reverse().map((note) => (
            <article
              key={note.id}
              className="rounded-2xl border border-[#1f324d] bg-[#0f1929] p-4 flex flex-col"
            >
              <div className="text-sm font-semibold text-[#edf5ff] break-words">
                {note.title}
              </div>
              <div className="text-xs text-[#7c92ad] mt-0.5 font-mono tabular-nums">
                {note.date}
              </div>
              <p className="mt-2.5 mb-4 text-sm text-[#b5c7da] whitespace-pre-wrap break-words flex-1 leading-relaxed">
                {note.body}
              </p>
              <div>
                <button
                  type="button"
                  onClick={() => onDeleteNote(note.id)}
                  aria-label={`Delete note ${note.title}`}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-[#613244] bg-[#331825] text-xs font-medium text-[#ffc3cb] hover:bg-[#472133] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff7185]"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>Delete</span>
                </button>
              </div>
            </article>
          ))
        ) : (
          <div className="col-span-full rounded-2xl border border-[#1f324d] bg-[#0f1929] py-10 px-4 text-center text-sm text-[#91a4bd]">
            Your saved notes will appear here.
          </div>
        )}
      </div>
    </div>
  );
}
