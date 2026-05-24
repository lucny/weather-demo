import { getWeatherDescription, getWeatherIcon } from "../utils/weatherCode";

export default function CurrentWeather({ data, place }) {
  const description = getWeatherDescription(data.weather_code);
  const icon = getWeatherIcon(data.weather_code, data.is_day === 1);
  const displayDate = new Date(data.time).toLocaleString("cs-CZ", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h2 className="text-xl font-semibold text-slate-900">
            {place?.name}
            {place?.country ? `, ${place.country}` : ""}
          </h2>
          <p className="text-xs text-slate-500">{displayDate}</p>
        </div>

        <div className="text-center">
          <div className="text-6xl leading-none" aria-hidden="true">
            {icon}
          </div>
        </div>
      </div>

      <div className="mt-3 flex items-end justify-between gap-3">
        <p className="text-5xl font-bold leading-none text-slate-900">
          {Math.round(data.temperature_2m)}°C
        </p>
        <p className="pb-1 text-sm font-medium text-slate-700">{description}</p>
      </div>

      <div className="mt-3 grid grid-cols-3 gap-2 border-t border-slate-100 pt-3">
        <Info icon="💧" label="Vlhkost" value={`${data.relative_humidity_2m} %`} />
        <Info icon="➹" label="Vítr" value={`${data.wind_speed_10m} km/h`} />
        <Info icon="☔" label="Srážky" value={`${data.precipitation} mm`} />
      </div>
    </div>
  );
}

function Info({ icon, label, value }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-slate-50 px-2 py-2">
      <div className="mb-0.5 flex items-center gap-1 text-xs text-slate-500">
        <span aria-hidden="true">{icon}</span>
        {label}
      </div>
      <div className="text-sm font-semibold text-slate-800">{value}</div>
    </div>
  );
}