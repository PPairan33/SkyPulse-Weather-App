import { useReducer, useEffect } from "react";
import type { WeatherData } from "../types/weather";
import { getWeatherData } from "../api/weatherService";

interface WeatherState {
  data: WeatherData | null;
  loading: boolean;
  error: string | null;
}

type WeatherAction =
  | { type: "FETCH_START" }
  | { type: "FETCH_SUCCESS"; payload: WeatherData }
  | { type: "FETCH_ERROR"; payload: string };

const weatherReducer = (
  state: WeatherState,
  action: WeatherAction,
): WeatherState => {
  switch (action.type) {
    case "FETCH_START":
      return { ...state, loading: true, error: null };
    case "FETCH_SUCCESS":
      return { loading: false, data: action.payload, error: null };
    case "FETCH_ERROR":
      return { loading: false, data: null, error: action.payload };

    default:
      return state;
  }
};

export function useWeather(city: string) {
  const [state, dispatch] = useReducer(weatherReducer, {
    data: null,
    loading: false,
    error: null,
  });

  useEffect(() => {
    if (!city) return;

    const fetchData = async () => {
      dispatch({ type: "FETCH_START" });

      try {
        const result = await getWeatherData(city);
        dispatch({ type: "FETCH_SUCCESS", payload: result });
      } catch (err) {
        const errorMessage =
          err instanceof Error
            ? err.message
            : "Ein unbekannter Fehler ist aufgetreten";
        dispatch({ type: "FETCH_ERROR", payload: errorMessage });
      }
    };

    fetchData();
  }, [city]);

  return state;
}
