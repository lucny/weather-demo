const WEATHER_DESCRIPTIONS = {
  0: "Jasno",
  1: "Převážně jasno",
  2: "Polojasno",
  3: "Oblačno",
  45: "Mlha",
  48: "Námrazová mlha",
  51: "Slabé mrholení",
  53: "Mrholení",
  55: "Silné mrholení",
  56: "Mrznoucí mrholení",
  57: "Silné mrznoucí mrholení",
  61: "Slabý déšť",
  63: "Déšť",
  65: "Silný déšť",
  66: "Mrznoucí déšť",
  67: "Silný mrznoucí déšť",
  71: "Slabé sněžení",
  73: "Sněžení",
  75: "Silné sněžení",
  77: "Sněhová zrna",
  80: "Přeháňky",
  81: "Silnější přeháňky",
  82: "Velmi silné přeháňky",
  85: "Sněhové přeháňky",
  86: "Silné sněhové přeháňky",
  95: "Bouřka",
  96: "Bouřka s kroupami",
  99: "Silná bouřka s kroupami",
};

export function getWeatherDescription(code) {
  return WEATHER_DESCRIPTIONS[code] ?? "Počasí";
}

export function getWeatherIcon(code, isDay = true) {
  if (code === 0) return isDay ? "☀️" : "🌙";
  if (code <= 2) return isDay ? "🌤️" : "☁️";
  if (code === 3) return "☁️";
  if (code === 45 || code === 48) return "🌫️";
  if ((code >= 51 && code <= 67) || (code >= 80 && code <= 82)) return "🌧️";
  if ((code >= 71 && code <= 77) || code === 85 || code === 86) return "🌨️";
  if (code >= 95) return "⛈️";
  return "🌤️";
}