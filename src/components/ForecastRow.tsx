// src/components/ForecastRow.tsx
import { WeatherIcon } from "../utils/weatherIcon";

interface Props {
  date: string;
  code: number;
  min: number;
  max: number;
}

export const ForecastRow = ({ date, code, min, max }: Props) => {
  const dateObj = new Date(date);

  // Wochentag (z.B. Mo)
  const dayName = dateObj.toLocaleDateString("de-DE", { weekday: "short" });

  // Datum im Format DD.MM (z.B. 04.05.)
  const dayMonth = dateObj.toLocaleDateString("de-DE", {
    day: "2-digit",
    month: "2-digit",
  });

  const isToday = new Date().toISOString().split("T")[0] === date;

  return (
    <div className="flex items-center justify-between py-3 border-b border-white/5 last:border-0 hover:bg-white/5 transition-colors px-2 rounded-xl group">
      {/* Datum & Wochentag Sektion */}
      <div className="flex flex-col w-16">
        <span
          className={`font-bold leading-none ${isToday ? "text-cyan-400" : "text-white"}`}
        >
          {isToday ? "Heute" : dayName}
        </span>
        <span className="text-[10px] text-white/40 mt-1 font-medium tracking-wider">
          {dayMonth}
        </span>
      </div>

      {/* Wetter Icon (zentriert) */}
      <div className="flex-1 flex justify-center">
        <WeatherIcon
          code={code}
          className="w-8 h-8 group-hover:scale-110 transition-transform"
        />
      </div>

      {/* Temperatur-Range (rechtsbündig) */}
      <div className="flex gap-4 w-24 justify-end font-mono">
        <span className="text-slate-500 text-sm">{Math.round(min)}°</span>
        <span className="text-white font-bold">{Math.round(max)}°</span>
      </div>
    </div>
  );
};
