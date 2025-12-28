const button = document.getElementById("get-weather-btn");
const select = document.getElementById("city-select");
const container = document.getElementById("weather-container");


async function getWeather(city) {
    try {
      const response = await fetch(
        `https://weather-proxy.freecodecamp.rocks/api/city/${city}`
      );
      return await response.json();
    } catch (error) {
      console.error(error);
    }
  
}
  async function showWeather(city) {
    if (!city) return;

    try {
      const data = await getWeather(city);

      if (!data) {
        alert("Something went wrong, please try again later");
        return;
      }

      document.getElementById("weather-container").style.display = "block";

      document.getElementById("location").textContent =
        data.name ?? "N/A";

      document.getElementById("weather-main").textContent =
        data.weather?.[0]?.main ?? "N/A";

      document.getElementById("main-temperature").textContent =
        `Temperature: ${data.main?.temp ?? "N/A"} °C`;

      document.getElementById("feels-like").textContent =
        `Feels like: ${data.main?.feels_like ?? "N/A"} °C`;

      document.getElementById("humidity").textContent =
        `Humidity: ${data.main?.humidity ?? "N/A"} %`;

      document.getElementById("wind").textContent =
        `Wind speed: ${data.wind?.speed ?? "N/A"} m/s`;

      document.getElementById("wind-gust").textContent =
        `Wind gust: ${data.wind?.gust ?? "N/A"} m/s`;

      document.getElementById("weather-icon").src =
        data.weather?.[0]?.icon ?? "";

    } catch (error) {
      alert("Something went wrong, please try again later");
    }
  }


  document
    .getElementById("get-weather-btn")
    .addEventListener("click", () => {
      const city = document.getElementById("city-select").value;
      showWeather(city);
    });