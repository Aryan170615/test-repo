const weatherDiv = document.getElementById("weather");
const searchBtn = document.getElementById("searchBtn");
const locationBtn = document.getElementById("locationBtn");

searchBtn.addEventListener("click", () => {
  const city = document.getElementById("cityInput").value.trim();
  if (city) {
    fetchWeatherByCity(city);
  } else {
    weatherDiv.innerHTML = "<p>Please enter a city name.</p>";
  }
});

locationBtn.addEventListener("click", () => {
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        fetchWeatherByCoords(pos.coords.latitude, pos.coords.longitude);
      },
      () => {
        weatherDiv.innerHTML = "<p>Location access denied.</p>";
      }
    );
  } else {
    weatherDiv.innerHTML = "<p>Geolocation not supported.</p>";
  }
});

function fetchWeatherByCity(city) {
  fetch(`https://wttr.in/${city}?format=j1`)
    .then((res) => res.json())
    .then((data) => displayWeather(data))
    .catch(() => (weatherDiv.innerHTML = "<p>Error fetching data.</p>"));
}

function fetchWeatherByCoords(lat, lon) {
  fetch(`https://wttr.in/${lat},${lon}?format=j1`)
    .then((res) => res.json())
    .then((data) => displayWeather(data))
    .catch(() => (weatherDiv.innerHTML = "<p>Error fetching data.</p>"));
}

function displayWeather(data) {
  const current = data.current_condition[0];
  weatherDiv.innerHTML = `
    <h2>${data.nearest_area[0].areaName[0].value}, ${data.nearest_area[0].country[0].value}</h2>
    <p>${current.weatherDesc[0].value}</p>
    <p>🌡 Temp: ${current.temp_C}°C</p>
    <p>💧 Humidity: ${current.humidity}%</p>
    <p>🌬 Wind: ${current.windspeedKmph} km/h</p>
  `;
}
