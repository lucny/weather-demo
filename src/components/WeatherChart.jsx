import {
  Bar,
  CartesianGrid,
  ComposedChart,
  Legend,
  Line,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

export default function WeatherChart({ daily }) {
  const chartData = daily.time.map((day, index) => ({
    day: new Date(day).toLocaleDateString("cs-CZ", {
      weekday: "short",
    }),
    max: daily.temperature_2m_max[index],
    rain: daily.precipitation_sum[index],
  }));

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
      <h2 className="mb-2 text-3xl font-bold text-slate-800">Graf teplot a srážek</h2>

      <ResponsiveContainer width="100%" height={240}>
        <ComposedChart data={chartData}>
          <CartesianGrid stroke="var(--color-slate-200)" strokeDasharray="3 3" />
          <XAxis dataKey="day" tick={{ fontSize: 12 }} />
          <YAxis yAxisId="temp" unit=" °C" tick={{ fontSize: 12 }} />
          <YAxis yAxisId="rain" orientation="right" unit=" mm" tick={{ fontSize: 12 }} />
          <Tooltip />
          <Legend />

          <Line
            yAxisId="temp"
            type="monotone"
            dataKey="max"
            name="Teplota (°C)"
            stroke="var(--color-amber-500)"
            strokeWidth={2}
            dot={{ r: 3 }}
          />
          <Bar
            yAxisId="rain"
            dataKey="rain"
            name="Srážky (mm)"
            fill="var(--color-blue-500)"
            radius={[4, 4, 0, 0]}
            maxBarSize={22}
          />
        </ComposedChart>
      </ResponsiveContainer>
    </div>
  );
}