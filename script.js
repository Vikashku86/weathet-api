const apiKey = "d1845658f92b31c64bd94f06f7188c9c"; // yaha apni API key daalo
const input = document.getElementById("inp");

input.addEventListener("keypress", function (e) {
  if (e.key === "Enter") {
    getWeather(input.value);
    input.value=''
  }
});

function getWeather(city) {
  if (city === "") return;

  fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`)
    .then((res) => res.json())
    .then((data) => {
      if (data.cod !== 200) {
        document.getElementById("result").innerText = "City not found ❌";
        return;
      }

      // Temperature
      document.getElementById("temp").innerText =
        Math.round(data.main.temp) + "°";

      // Location
      document.querySelector(".weather-header span").innerText =
        `${data.name}, ${data.sys.country}`;

      // Condition
      document.querySelector(".condition span").innerText =
        data.weather[0].main;

      // Humidity
      document.querySelectorAll(".info-group span span")[0].innerText =
        data.main.humidity + "%";

      // Wind Speed
      document.querySelectorAll(".info-group span span")[1].innerText =
        data.wind.speed + " km/h";

      // Visibility
      document.querySelectorAll(".info-group span span")[2].innerText =
        (data.visibility / 1000) + " km";

      // Feels Like
      document.querySelectorAll(".info-group span span")[3].innerText =
        Math.round(data.main.feels_like) + "°";

      document.getElementById("result").innerText = "";
    })
    .catch((err) => {
      console.log(err);
    });
}
