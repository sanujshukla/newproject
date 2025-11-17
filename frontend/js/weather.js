document.addEventListener("DOMContentLoaded", () => {
  const showBtn = document.getElementById("showWeatherBtn");
  const weatherContent = document.getElementById("weatherContent");
  const cityDiv = document.getElementById("weatherCity");
  const tempDiv = document.getElementById("weatherTemp");
  const descDiv = document.getElementById("weatherDesc");
  const humidityDiv = document.getElementById("weatherHumidity");
  const iconDiv = document.querySelector(".weather-icon");
  const apiKey = "73d1ec247c81b28cf30a118a53c81385"; // Replace with your OpenWeatherMap API key

  showBtn.addEventListener("click", () => {
    weatherContent.style.display = "block"; // show the weather content
    showBtn.style.display = "none"; // hide the button after click
    loadWeather();
  });

  async function loadWeather() {
    if (!("geolocation" in navigator)) {
      cityDiv.innerText = "Unknown location";
      descDiv.innerText = "Geolocation not supported.";
      tempDiv.innerText = "--°C";
      humidityDiv.innerText = "--%";
      iconDiv.innerText = "❌";
      return;
    }

    navigator.geolocation.getCurrentPosition(async (position) => {
      const lat = position.coords.latitude;
      const lon = position.coords.longitude;

      try {
        const res = await fetch(
          `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=metric&appid=${apiKey}`
        );
        if (!res.ok) throw new Error("Failed to fetch weather");

        const data = await res.json();
        const temp = Math.round(data.main.temp);
        const desc = data.weather[0].description;
        const humidity = data.main.humidity;
        const weatherId = data.weather[0].id;
        const city = data.name; // City name from API

        cityDiv.innerText = city;
        tempDiv.innerText = `${temp}°C`;
        descDiv.innerText = desc;
        humidityDiv.innerText = `Humidity: ${humidity}%`;

        // Simple icon logic
        if (weatherId >= 200 && weatherId < 300) iconDiv.innerText = "⛈️";
        else if (weatherId >= 300 && weatherId < 600) iconDiv.innerText = "🌧️";
        else if (weatherId >= 600 && weatherId < 700) iconDiv.innerText = "❄️";
        else if (weatherId >= 700 && weatherId < 800) iconDiv.innerText = "🌫️";
        else if (weatherId === 800) iconDiv.innerText = "☀️";
        else if (weatherId > 800) iconDiv.innerText = "☁️";

      } catch (err) {
        console.error(err);
        cityDiv.innerText = "Unknown location";
        descDiv.innerText = "Could not load weather.";
        tempDiv.innerText = "--°C";
        humidityDiv.innerText = "--%";
        iconDiv.innerText = "❌";
      }

    }, (err) => {
      cityDiv.innerText = "Location denied";
      descDiv.innerText = "--";
      tempDiv.innerText = "--°C";
      humidityDiv.innerText = "--%";
      iconDiv.innerText = "❌";
    });
  }
});
