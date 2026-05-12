import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import WeatherDetails from "./pages/WeatherDetails";
import { HomePage } from "./pages/HomePage";

function App() {
  return (
    <BrowserRouter>
      {/* Globaler Hintergrund-Container für den modernen Look */}
      <div className="min-h-screen bg-slate-950 text-slate-50 selection:bg-cyan-500/30">
        {/* Dekorativer Glow-Effekt im Hintergrund (Tailwind v4) */}
        <div className="fixed inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-cyan-900/20 blur-[120px] rounded-full"></div>
          <div className="absolute top-[40%] right-[-10%] w-[30%] h-[50%] bg-indigo-900/10 blur-[100px] rounded-full"></div>
        </div>

        {/* Das Routing-System */}
        <main className="relative z-10">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/weather/:city" element={<WeatherDetails />} />

            {/* Fallback: Wenn die URL nicht existiert, zurück zur Startseite */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>

        {/* Ein simpler Footer für das "Scheinfirma"-Feeling */}
        <footer className="relative z-10 py-8 text-center text-slate-500 text-sm border-t border-white/5">
          <p>© 2026 SkyPulse Solutions • Powered by Open-Meteo</p>
        </footer>
      </div>
    </BrowserRouter>
  );
}

export default App;
