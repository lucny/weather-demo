export async function searchLocation(name) {
  const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(
    name
  )}&count=5&language=cs&format=json`;

  const response = await fetch(url);
  if (!response.ok) throw new Error("Nepodařilo se načíst místo.");

  return response.json();
}

export async function getForecast(latitude, longitude) {
  const url =
    `https://api.open-meteo.com/v1/forecast` +
    `?latitude=${latitude}` +
    `&longitude=${longitude}` +
    `&current=temperature_2m,relative_humidity_2m,apparent_temperature,precipitation,weather_code,wind_speed_10m` +
    `&daily=temperature_2m_max,temperature_2m_min,precipitation_sum,weather_code` +
    `&timezone=auto`;

  const response = await fetch(url);
  if (!response.ok) throw new Error("Nepodařilo se načíst počasí.");

  return response.json();
}