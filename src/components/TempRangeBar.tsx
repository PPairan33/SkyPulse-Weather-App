// src/components/TempRangeBar.tsx
interface Props {
  current: number;
  min: number;
  max: number;
}

export const TempRangeBar = ({ current, min, max }: Props) => {
  // Berechne die Position des Punktes auf der Skala (0 - 100)
  const range = max - min;
  const progress = ((current - min) / (range || 1)) * 100;

  // Sicherstellen, dass der Punkt innerhalb des Balkens bleibt
  const clampedProgress = Math.min(Math.max(progress, 0), 100);

  return (
    <div className="w-full space-y-2">
      <div className="flex justify-between text-xs font-medium text-white/50">
        <span>Min: {Math.round(min)}°</span>
        <span>Max: {Math.round(max)}°</span>
      </div>

      <div className="relative h-2 w-full bg-white/10 rounded-full overflow-hidden">
        {/* Der farbige Balken (Gradient) */}
        <div
          className="absolute h-full bg-linear-to-r from-blue-400 via-yellow-400 to-orange-500 opacity-80"
          style={{ width: "100%" }}
        />

        {/* Der Indikator-Punkt für die aktuelle Temperatur */}
        <div
          className="absolute top-2.5 -translate-y-1/2 w-3 h-3 bg-white border-2 border-slate-900 rounded-full shadow-lg transition-all duration-1000"
          style={{
            left: `${clampedProgress}%`,
            transform: "translate(-50%, -50%)",
          }}
        />
      </div>

      <p className="text-center text-xs text-white/40 mt-1">
        Tagesbereich: {range.toFixed(2)}° Schwankung
      </p>
    </div>
  );
};
