import { useState } from "react";
import { searchLocation, getForecast } from "./api/WeatherApi";
import LocationForm from "./components/LocationForm";
import CurrentWeather from "./components/CurrentWeather";
import WeeklyForecast from "./components/WeeklyForecast";
import WeatherMap from "./components/WeatherMap";
import WeatherChart from "./components/WeatherChart";

export default function App() {
  const [place, setPlace] = useState(null);
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState("");

  async function loadByCoordinates(location) {
    setError("");
    setPlace(location);

    try {
      const data = await getForecast(location.latitude, location.longitude);
      setWeather(data);
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleSearch(query) {
    try {
      const result = await searchLocation(query);

      if (!result.results?.length) {
        setError("Místo nebylo nalezeno.");
        return;
      }

      const first = result.results[0];

      await loadByCoordinates({
        name: first.name,
        country: first.country,
        latitude: first.latitude,
        longitude: first.longitude,
      });
    } catch (err) {
      setError(err.message);
    }
  }

  function handleUseMyLocation() {
    navigator.geolocation.getCurrentPosition(
      (position) => {
        loadByCoordinates({
          name: "Moje poloha",
          country: "",
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
        });
      },
      () => setError("Nepodařilo se zjistit polohu.")
    );
  }

  return (
    <main className="min-h-screen bg-slate-100 p-4 lg:p-6">
      <div className="mx-auto grid max-w-6xl gap-4 lg:grid-cols-[420px_1fr]">
        <section className="space-y-3">
          <LocationForm
            onSearch={handleSearch}
            onUseMyLocation={handleUseMyLocation}
          />

          {error && (
            <div className="rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
              {error}
            </div>
          )}

          {weather && <CurrentWeather data={weather.current} place={place} />}
          {weather && <WeeklyForecast daily={weather.daily} />}
        </section>

        <section className="space-y-3">
          {place && <WeatherMap place={place} />}
          {weather && <WeatherChart daily={weather.daily} />}
        </section>
      </div>
    </main>
  );
}