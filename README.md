#  Real-Time Weather Dashboard

A sleek, modern, and responsive client-side Weather Dashboard built using asynchronous JavaScript. This application fetches real-time weather metrics dynamically from a public REST API **without requiring any API keys or registration**.

---

##  Features

* **Zero-Config API Integration**: Powered by Open-Meteo and OpenStreetMap (Nominatim) APIs—works out of the box with no API keys required!
* **Asynchronous Flow**: Uses modern JavaScript `async/await` and the `Fetch API` to handle chained network requests smoothly.
* **Comprehensive Error Handling**: Built-in graceful error capturing (using `try...catch`) for network failures or invalid city names without crashing the UI.
* **Complex JSON Parsing**: Seamlessly processes nested JSON data structures to extract location data, metrics, and weather condition codes.
* **Responsive UI/UX**: Features a beautiful glassmorphic dark-theme dashboard that adapts perfectly to desktop and mobile screens.

---

##  Project Structure (VS Code)

Make sure your project directory looks like this:

```text
weather-dashboard/
│
├── index.html     # Semantic layout and structural placeholders
├── style.css      # Modern dashboard styling and responsive grid
└── app.js         # Async API architecture and DOM rendering logic
