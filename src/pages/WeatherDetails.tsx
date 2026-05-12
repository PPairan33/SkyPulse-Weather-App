import { useParams } from "react-router-dom";
import SearchBar from "../components/SearchBar";
import { WeatherIcon } from "../utils/weatherIcon";
import { useWeather } from "../hooks/useWeather";
import { WeatherSkeleton } from "../components/WeatherSkeleton";
import { TempRangeBar } from "../components/TempRangeBar";
import { ForecastRow } from "../components/ForecastRow";

export default function WeatherDetails() {
  const { city } = useParams();
  const { data, loading, error } = useWeather(city || "Metelen");

  if (loading)
    return (
      <div className="p-10 text-white">
        <WeatherSkeleton />
      </div>
    );
  if (error)
    return (
      <div className="p-10 text-center">
        <p className="text-rose-400 font-bold">Ups! {error}</p>
        <button
          onClick={() => window.location.reload()}
          className="mt-4 text-cyan-400 underline"
        >
          Erneut Versuchen
        </button>
      </div>
    );
  if (!data) return null;

  return (
    <div className="max-w-6xl mx-auto p-6 space-y-6">
      <header className="flex flex-col md:flex-row justify-between items-center gap-6">
        <h1 className="text-3xl font-black text-cyan-400 tracking-tighter uppercase">
          SkyPulse
        </h1>
        <div className="w-full md:w-96">
          <SearchBar />
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-2 bg-white/5 border border-white/10 rounded-3xl p-8 flex justify-between items-end min-h-75 relative overflow-hidden">
          <div className="z-10">
            <p className="text-white/60 font-medium">
              {new Date().toLocaleDateString("de-DE", {
                weekday: "long",
                day: "numeric",
                month: "long",
              })}
            </p>
            <h2 className="text-7xl font-bold mt-2">{data.city}</h2>
            <p className="text-4xl text-cyan-400 mt-4 font-light">
              {data.current.temp}°C
            </p>
          </div>
          <div className="z-10">
            <WeatherIcon
              code={data.current.weatherCode}
              className="w-32 h-32"
            />
          </div>
          <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-cyan-500/20 blur-[100px] rounded-full" />
        </div>

        <div className="space-y-6">
          <div className="bg-white/5 border border-white/10 rounded-3xl p-6">
            <p className="text-white/40 text-sm uppercase tracking-widest">
              Luftfeuchtigkeit
            </p>
            <p className="text-3xl font-bold mt-2">{data.current.humidity}</p>
          </div>
          <div className="bg-white/5 border border-white/10 rounded-3xl p-6">
            <p className="text-white/40 text-sm uppercase tracking-widest">
              Windgeschwindigkeit
            </p>
            <p className="text-3xl font-bold mt-2">{data.current.windSpeed}</p>
          </div>
          <div className="bg-white/5 border border-white/10 rounded-3xl p-6">
            <p className="text-white/40 text-sm uppercase tracking-widest mb-4">
              Temperatur-Range
            </p>
            <TempRangeBar
              current={data.current.temp}
              min={data.daily.minTemp[0]}
              max={data.daily.maxTemp[0]}
            />
          </div>
        </div>
        <div className="md:col-span-3 bg-white/5 border border-white/10 rounded-3xl p-8">
          <h3 className="text-white/40 text-sm uppercase tracking-widest mb-6">
            7-Tage-Trend
          </h3>

          <div className="flex flex-col">
            {data.daily.time.map((date, index) => (
              <ForecastRow
                key={date}
                date={date}
                code={data.current.weatherCode}
                min={data.daily.minTemp[index]}
                max={data.daily.maxTemp[index]}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
