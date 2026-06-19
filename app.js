// --- CONFIGURATION (No Keys Needed Required!) ---
const GEO_URL = 'https://nominatim.openstreetmap.org/search';
const WEATHER_URL = 'https://api.open-meteo.com/v1/forecast';

// --- DOM ELEMENTS ---
const searchForm = document.getElementById('search-form');
const cityInput = document.getElementById('city-input');
const errorContainer = document.getElementById('error-container');
const weatherCard = document.getElementById('weather-card');

const locEl = document.getElementById('location');
const descEl = document.getElementById('description');
const tempEl = document.getElementById('temperature');
const humidityEl = document.getElementById('humidity');
const windEl = document.getElementById('wind');
const pressureEl = document.getElementById('pressure');

// --- ASYNC API FETCH FLOW ---
const getWeatherData = async (city) => {
    try {
        // Step 1: Geocoding - City name se Latitude/Longitude nikalna
        const geoResponse = await fetch(`${GEO_URL}?q=${encodeURIComponent(city)}&format=json&limit=1`);

        if (!geoResponse.ok) throw new Error('Geocoding service failed.');

        const geoData = await geoResponse.json();

        // Agar city nahi mili
        if (geoData.length === 0) {
            throw new Error('City not found. Please check the spelling.');
        }

        const lat = geoData[0].lat;
        const lon = geoData[0].lon;
        const displayName = geoData[0].display_name.split(',')[0]; // Sirf main city ka naam nikalne ke liye
        const country = geoData[0].display_name.split(',').pop().trim();

        // Step 2: Open-Meteo API se Real-time Weather data fetch karna
        const weatherResponse = await fetch(
            `${WEATHER_URL}?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,wind_speed_10m,surface_pressure,weather_code`
        );

        if (!weatherResponse.ok) throw new Error('Weather data fetch failed.');

        const weatherData = await weatherResponse.json();

        // Dono data ko combine karke return karna
        return {
            name: displayName,
            country: country,
            current: weatherData.current
        };

    } catch (error) {
        throw error;
    }
};

// --- WEATHER CODE INTERPRETER ---
// Open-Meteo numbers (WMO codes) deta hai, hum unhe text me convert karenge
const interpretWeatherCode = (code) => {
    if (code === 0) return 'Clear Sky';
    if ([1, 2, 3].includes(code)) return 'Partly Cloudy';
    if ([45, 48].includes(code)) return 'Foggy';
    if ([51, 53, 55, 61, 63, 65].includes(code)) return 'Raining';
    if ([71, 73, 75, 77, 85, 86].includes(code)) return 'Snowing';
    if ([95, 96, 99].includes(code)) return 'Thunderstorm';
    return 'Cloudy';
};

// --- DYNAMIC RENDERING FUNCTION ---
const displayWeather = (data) => {
    // Parsing response
    const cityName = data.name;
    const country = data.country;
    const temp = Math.round(data.current.temperature_2m);
    const description = interpretWeatherCode(data.current.weather_code);
    const humidity = data.current.relative_humidity_2m;
    const windSpeed = data.current.wind_speed_10m;
    const pressure = Math.round(data.current.surface_pressure);

    // DOM Injection
    locEl.textContent = `${cityName}, ${country}`;
    descEl.textContent = description;
    tempEl.textContent = temp;
    humidityEl.textContent = `${humidity}%`;
    windEl.textContent = `${windSpeed} km/h`;
    pressureEl.textContent = `${pressure} hPa`;

    // View Toggle
    errorContainer.classList.add('hidden');
    weatherCard.classList.remove('hidden');
};

// --- ERROR DISPLAY HANDLING ---
const showError = (message) => {
    errorContainer.textContent = message;
    errorContainer.classList.remove('hidden');
    weatherCard.classList.add('hidden');
};

// --- EVENT HANDLERS ---
searchForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const city = cityInput.value.trim();
    if (!city) return;

    try {
        const weatherData = await getWeatherData(city);
        displayWeather(weatherData);
    } catch (err) {
        showError(err.message);
    }
});