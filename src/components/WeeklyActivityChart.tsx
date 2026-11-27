import {
  Bar,
  CartesianGrid,
  ComposedChart,
  Line,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import type {DailyActivityEntry} from '../types/lifeos';
import {getPast7DaysChartData, type WeeklyChartPoint} from '../utils/lifeos';

interface WeeklyActivityChartProps {
  dailyActivity: Record<string, DailyActivityEntry>;
}

interface CustomTooltipProps {
  active?: boolean;
  payload?: Array<{
    payload: WeeklyChartPoint;
  }>;
}

function ChartTooltip({active, payload}: CustomTooltipProps) {
  if (!active || !payload || payload.length === 0) return null;
  const point = payload[0].payload;

  return (
    <div className="rounded-xl border border-[#2a405d] bg-[#0a1423] px-3.5 py-2.5 shadow-[0_14px_32px_rgba(0,0,0,0.5)]">
      <div className="text-xs font-semibold text-[#edf5ff] mb-1.5">
        {point.fullDate}
      </div>
      <div className="space-y-1 text-xs">
        <div className="flex items-center justify-between gap-4">
          <span className="flex items-center gap-1.5 text-[#91a4bd]">
            <span
              className="w-2 h-2 rounded-xs bg-[#48b7ff] inline-block"
              aria-hidden="true"
            />
            Study minutes
          </span>
          <span className="font-mono tabular-nums font-semibold text-[#edf5ff]">
            {point.studyMinutes} min
          </span>
        </div>
        <div className="flex items-center justify-between gap-4">
          <span className="flex items-center gap-1.5 text-[#91a4bd]">
            <span
              className="w-2 h-0.5 bg-[#54e2dc] inline-block"
              aria-hidden="true"
            />
            Tasks completed
          </span>
          <span className="font-mono tabular-nums font-semibold text-[#edf5ff]">
            {point.tasksCompleted}
          </span>
        </div>
      </div>
    </div>
  );
}

export function WeeklyActivityChart({dailyActivity}: WeeklyActivityChartProps) {
  const chartData = getPast7DaysChartData(dailyActivity);
  const totalTasks7d = chartData.reduce((s, d) => s + d.tasksCompleted, 0);
  const totalStudy7d = chartData.reduce((s, d) => s + d.studyMinutes, 0);
  const hasActivity = totalTasks7d > 0 || totalStudy7d > 0;

  return (
    <section className="rounded-2xl border border-[#1f324d] bg-[#0f1929] p-5">
      <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
        <div>
          <h3 className="text-base font-semibold text-[#edf5ff]">
            7-day activity
          </h3>
          <p className="text-xs text-[#91a4bd] mt-0.5">
            {hasActivity ? (
              <span className="font-mono tabular-nums">
                {totalTasks7d} task{totalTasks7d === 1 ? '' : 's'} completed ·{' '}
                {totalStudy7d} study min logged
              </span>
            ) : (
              'Complete tasks or log study time to build your 7-day trend.'
            )}
          </p>
        </div>

        <div className="flex items-center gap-4 text-xs text-[#a6bad1]">
          <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
            <span
              className="w-2.5 h-2.5 rounded-xs bg-[#48b7ff] inline-block"
              aria-hidden="true"
            />
            <span>Study minutes</span>
          </span>
          <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
            <span
              className="w-3 h-0.5 bg-[#54e2dc] inline-block"
              aria-hidden="true"
            />
            <span>Tasks completed</span>
          </span>
        </div>
      </div>

      <div className="h-[240px] w-full min-w-0">
        <ResponsiveContainer width="100%" height="100%">
          <ComposedChart
            data={chartData}
            margin={{top: 8, right: 4, left: -16, bottom: 0}}
          >
            <CartesianGrid
              stroke="#1b2b42"
              strokeDasharray="3 3"
              vertical={false}
            />
            <XAxis
              dataKey="label"
              tick={{fill: '#91a4bd', fontSize: 12}}
              axisLine={{stroke: '#1f324d'}}
              tickLine={false}
              dy={6}
            />
            <YAxis
              yAxisId="minutes"
              allowDecimals={false}
              domain={[0, (max: number) => Math.max(30, Math.ceil(max * 1.15))]}
              tick={{fill: '#7c92ad', fontSize: 11}}
              axisLine={false}
              tickLine={false}
            />
            <YAxis
              yAxisId="tasks"
              orientation="right"
              allowDecimals={false}
              domain={[0, (max: number) => Math.max(5, Math.ceil(max + 1))]}
              tick={{fill: '#7c92ad', fontSize: 11}}
              axisLine={false}
              tickLine={false}
            />
            <Tooltip
              content={<ChartTooltip />}
              cursor={{fill: 'rgba(72, 183, 255, 0.08)'}}
            />
            <Bar
              yAxisId="minutes"
              dataKey="studyMinutes"
              name="Study minutes"
              fill="#48b7ff"
              fillOpacity={0.82}
              radius={[6, 6, 0, 0]}
              maxBarSize={32}
            />
            <Line
              yAxisId="tasks"
              type="monotone"
              dataKey="tasksCompleted"
              name="Tasks completed"
              stroke="#54e2dc"
              strokeWidth={2.5}
              dot={{
                r: 3.5,
                fill: '#0f1929',
                stroke: '#54e2dc',
                strokeWidth: 2,
              }}
              activeDot={{
                r: 5,
                fill: '#54e2dc',
                stroke: '#080d19',
                strokeWidth: 2,
              }}
            />
          </ComposedChart>
        </ResponsiveContainer>
      </div>
    </section>
  );
}
