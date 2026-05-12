// src/pages/HomePage.tsx
import SearchBar from "../components/SearchBar";

export const HomePage = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] px-6 text-center">
      <div className="mb-12">
        <div className="inline-block px-4 py-1.5 mb-6 text-sm font-medium tracking-wider text-cyan-400 uppercase bg-cyan-400/10 border border-cyan-400/20 rounded-full">
          Weather Intelligence
        </div>
        <h1 className="text-6xl md:text-8xl font-black tracking-tighter mb-4">
          SKY<span className="text-cyan-500">PULSE</span>
        </h1>
        <p className="text-slate-400 text-lg md:text-xl max-w-md mx-auto">
          Präzise Wetterdaten für Logistik und Planung. Geben Sie eine Stadt
          ein, um zu starten.
        </p>
      </div>

      <div className="w-full max-w-2xl">
        <SearchBar />
      </div>
    </div>
  );
};
