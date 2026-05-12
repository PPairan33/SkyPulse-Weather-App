export interface WeatherData {
  city: string;
  current: {
    temp: number;
    windSpeed: number;
    humidity: number;
    weatherCode: number; // Open-Meteo nutzt WMO Codes (0 = Klar, 3 = Bewölkt etc.)
  };
  daily: {
    time: string[];
    maxTemp: number[];
    minTemp: number[];
  };
}
