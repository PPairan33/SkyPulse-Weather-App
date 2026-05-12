# ☁️ SkyPulse – Wetter-Intelligenz ohne API-Key-Chaos

Anstatt den klassischen Weg über OpenWeatherMap zu gehen, habe ich mich bei **SkyPulse** bewusst für die **Open-Meteo API** entschieden. Dieses Projekt demonstriert, wie man mit cleverer API-Logik (Geocoding + Wetter-Daten-Mapping) eine performante und datenschutzfreundliche App baut.

- **Tailwind CSS v4:** Volle Ausschöpfung der neuen Engine für Glasmorphismus-Effekte und dynamische Gradients.
- **TypeScript & VerbatimModuleSyntax:** Konsequente Typisierung ohne `any`, um maximale Wartbarkeit zu garantieren.
- **useReducer-Pattern:** Zentralisierte Steuerung komplexer API-Status (Loading, Error, Data) für vorhersehbare State-Transitions.

## ✨ Features

- **Echtzeit-Suche:** Nahtlose Integration der Geocoding-API zur weltweiten Standortsuche.
- **Bento-Grid Design:** Modulares Layout, das sich responsiv an jede Bildschirmgröße anpasst.
- **7-Tage-Trend:** Dynamische Visualisierung basierend auf offiziellen WMO-Wettercodes.
- **Temperatur-Skala:** Visuelle Darstellung der aktuellen Temperatur innerhalb der Tages-Min/Max-Range.
- **Skeleton Screens:** Optimierte User Experience durch animierte Platzhalter während des Datenabrufs.

## 🛠 Tech-Stack

| Bereich       | Technologie                       |
| :------------ | :-------------------------------- |
| **Framework** | React (Vite)                      |
| **Sprache**   | TypeScript                        |
| **Styling**   | Tailwind CSS v4                   |
| **Icons**     | Lucide-React                      |
| **API**       | Open-Meteo (Geocoding & Forecast) |

## 💭 Architektur-Gedanken

Mir war eine **strikte Trennung von Belangen (Separation of Concerns)** wichtig:

1.  **Logic-Layer:** Ein isolierter API-Service übernimmt den Fetch-Vorgang.
2.  **Mapping-Layer:** Wetter-Icons und WMO-Codes werden in einem dedizierten Mapper verarbeitet.
3.  **UI-Layer:** Die Komponenten bleiben "dumb" und konzentrieren sich rein auf die Darstellung.

Dies macht das System extrem erweiterbar – Features wie UV-Index-Anzeigen oder Unit-Toggles (Celsius/Fahrenheit) können ohne Refactoring des Kerns implementiert werden.

---

**Entwickelt von Pascal Pairan**  
_Präzision im Design. Leidenschaft im Code._
# Sky-Pulse-Weather-App
# SkyPulse-Weather-App
