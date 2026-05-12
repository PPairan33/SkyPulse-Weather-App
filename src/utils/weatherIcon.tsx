// src/components/WeatherIcon.tsx
import { weatherConfig } from "./weatherMapper";

interface Props {
  code: number;
  className?: string;
}

export const WeatherIcon = ({ code, className = "w-12 h-12" }: Props) => {
  // Fallback, falls ein unbekannter Code kommt
  const config =
    weatherConfig[code as keyof typeof weatherConfig] || weatherConfig[0];
  const IconComponent = config.icon;

  return (
    <div className="flex flex-col items-center gap-2">
      <IconComponent
        className={`${className} ${config.color} drop-shadow-[0_0_8px_rgba(255,255,255,0.3)]`}
      />
      <span className="text-xs font-medium text-slate-300 uppercase tracking-wider">
        {config.label}
      </span>
    </div>
  );
};
