import { getWeatherIcon } from "../utils/weatherCode";

export default function WeeklyForecast({ daily }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
      <h2 className="mb-2 text-2xl font-bold text-slate-800">Předpověď na 7 dní</h2>

      <div className="flex gap-2 overflow-x-auto pb-1">
        {daily.time.map((day, index) => (
          <div
            key={day}
            className="min-w-[78px] rounded-xl border border-slate-200 bg-slate-50 px-2 py-2 text-center"
          >
            <p className="text-xs font-semibold text-slate-600">
              {new Date(day).toLocaleDateString("cs-CZ", { weekday: "short" })}
            </p>
            <p className="my-1 text-2xl leading-none" aria-hidden="true">
              {getWeatherIcon(daily.weather_code?.[index] ?? 1, true)}
            </p>
            <p className="text-xs font-semibold text-slate-700">
              {Math.round(daily.temperature_2m_max[index])}° /
              {Math.round(daily.temperature_2m_min[index])}°
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}