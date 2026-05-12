import {
  Sun,
  Cloud,
  CloudRain,
  CloudLightning,
  Snowflake,
  CloudFog,
  CloudSun,
} from "lucide-react";

export const weatherConfig = {
  0: {
    label: "Klarer Himmel",
    icon: Sun,
    color: "text-yellow-400",
    bg: "from-blue-400 to-blue-600",
  },
  1: {
    label: "Überwiegend klar",
    icon: CloudSun,
    color: "text-yellow-200",
    bg: "from-blue-400 to-indigo-500",
  },
  2: {
    label: "Teilweise bewölkt",
    icon: CloudSun,
    color: "text-slate-300",
    bg: "from-blue-500 to-slate-600",
  },
  3: {
    label: "Bedeckt",
    icon: Cloud,
    color: "text-slate-400",
    bg: "from-slate-500 to-slate-700",
  },
  45: {
    label: "Nebel",
    icon: CloudFog,
    color: "text-slate-200",
    bg: "from-gray-400 to-gray-600",
  },
  61: {
    label: "Leichter Regen",
    icon: CloudRain,
    color: "text-blue-300",
    bg: "from-blue-600 to-blue-900",
  },
  71: {
    label: "Schnee",
    icon: Snowflake,
    color: "text-blue-300",
    bg: "from-blue-600 to-blue-900",
  },
  95: {
    label: "Gewitter",
    icon: CloudLightning,
    color: "text-purple-400",
    bg: "from-indigo-800 to-purple-900",
  },
};
