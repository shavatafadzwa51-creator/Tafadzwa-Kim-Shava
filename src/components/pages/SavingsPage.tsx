import {Trash2} from 'lucide-react';
import {useState, type FormEvent} from 'react';
import type {MoneyRecord, MoneyType} from '../../types/lifeos';
import {formatMoney} from '../../utils/lifeos';

interface SavingsPageProps {
  records: MoneyRecord[];
  onAddRecord: (type: MoneyType, amount: number, reason: string) => void;
  onDeleteRecord: (id: string) => void;
}

export function SavingsPage({
  records,
  onAddRecord,
  onDeleteRecord,
}: SavingsPageProps) {
  const [type, setType] = useState<MoneyType>('in');
  const [amount, setAmount] = useState('');
  const [reason, setReason] = useState('');

  const balance = records.reduce(
    (sum, item) => sum + (item.type === 'in' ? item.amount : -item.amount),
    0
  );

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const parsed = Math.round(Number(amount) * 100) / 100;
    if (!(parsed > 0)) return;
    onAddRecord(type, parsed, reason.trim());
    setAmount('');
    setReason('');
  }

  return (
    <div className="space-y-5">
      <div>
        <p className="text-xs font-medium text-[#54e2dc]">Personal records</p>
        <h2 className="text-2xl font-bold text-[#edf5ff] mt-0.5">
          Savings Tracker
        </h2>
      </div>

      {/* Balance Card */}
      <section className="rounded-2xl border border-[#1f324d] bg-[#0f1929] p-5">
        <div className="text-xs font-medium text-[#54e2dc]">
          Current balance
        </div>
        <div
          className={`mt-1.5 text-3xl font-bold font-mono tabular-nums ${
            balance < 0 ? 'text-[#ff7185]' : 'text-[#edf5ff]'
          }`}
        >
          {formatMoney(balance)}
        </div>
        <p className="mt-1.5 text-sm text-[#91a4bd]">
          A private record of money you choose to track. This does not move
          real money.
        </p>
      </section>

      {/* Record Form */}
      <section className="rounded-2xl border border-[#1f324d] bg-[#0f1929] p-5">
        <h3 className="text-base font-semibold text-[#edf5ff] mb-3.5">
          Record an amount
        </h3>
        <form onSubmit={handleSubmit} className="space-y-3">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <select
              value={type}
              onChange={(e) => setType(e.target.value as MoneyType)}
              aria-label="Transaction type"
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#0a1423] border border-[#2a405d] text-sm text-[#edf5ff] focus:outline-none focus:border-[#48b7ff] focus:ring-2 focus:ring-[#48b7ff]/20"
            >
              <option value="in">Money received / saved</option>
              <option value="out">Money spent</option>
            </select>
            <input
              type="number"
              min="0.01"
              step="0.01"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="Amount"
              required
              aria-label="Amount"
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#0a1423] border border-[#2a405d] text-sm text-[#edf5ff] placeholder:text-[#6f85a0] font-mono tabular-nums focus:outline-none focus:border-[#48b7ff] focus:ring-2 focus:ring-[#48b7ff]/20"
            />
          </div>
          <input
            type="text"
            value={reason}
            onChange={(e) => setReason(e.target.value)}
            placeholder="What was it for? (optional)"
            maxLength={80}
            aria-label="Reason"
            className="w-full px-3.5 py-2.5 rounded-xl bg-[#0a1423] border border-[#2a405d] text-sm text-[#edf5ff] placeholder:text-[#6f85a0] focus:outline-none focus:border-[#48b7ff] focus:ring-2 focus:ring-[#48b7ff]/20"
          />
          <button
            type="submit"
            className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#1689d2] to-[#18aaa9] text-sm font-bold text-[#041523] hover:brightness-110 transition-all whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#54e2dc]"
          >
            Save record
          </button>
        </form>
      </section>

      {/* Recent Activity */}
      <section className="rounded-2xl border border-[#1f324d] bg-[#0f1929] p-5">
        <h3 className="text-base font-semibold text-[#edf5ff] mb-3">
          Recent activity
        </h3>

        {records.length > 0 ? (
          <div className="divide-y divide-[#1b2b42]">
            {[...records]
              .reverse()
              .slice(0, 30)
              .map((item) => {
                const label =
                  item.reason ||
                  (item.type === 'in' ? 'Money received' : 'Money spent');
                return (
                  <div
                    key={item.id}
                    className="flex items-center justify-between gap-3 py-3"
                  >
                    <div className="min-w-0 flex-1">
                      <div className="text-sm font-medium text-[#edf5ff] break-words">
                        {label}
                      </div>
                      <div className="text-xs text-[#91a4bd] mt-0.5 font-mono tabular-nums">
                        {item.date}
                      </div>
                    </div>

                    <div className="flex items-center gap-3 shrink-0">
                      <span
                        className={`text-sm font-bold font-mono tabular-nums ${
                          item.type === 'in'
                            ? 'text-[#56d69a]'
                            : 'text-[#ff7185]'
                        }`}
                      >
                        {item.type === 'in' ? '+' : '−'}
                        {formatMoney(item.amount)}
                      </span>
                      <button
                        type="button"
                        onClick={() => onDeleteRecord(item.id)}
                        aria-label={`Delete record ${label}`}
                        className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-[#613244] bg-[#331825] text-xs font-medium text-[#ffc3cb] hover:bg-[#472133] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff7185]"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>Delete</span>
                      </button>
                    </div>
                  </div>
                );
              })}
          </div>
        ) : (
          <div className="py-8 text-center text-sm text-[#91a4bd]">
            No money records yet.
          </div>
        )}
      </section>
    </div>
  );
}
