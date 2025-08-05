
const apiKey = "70cf30a8e2862a5c40d00283fa379b27";
const apiUrl = "https://api.openweathermap.org/data/2.5/weather?units=metric&q=";

const searchBox = document.querySelector(".search-box input");
const searchBtn = document.querySelector("#search-btn");
const weatherInfo = document.querySelector("#weather-info");
const errorMessage = document.querySelector("#error-message");

async function checkWeather(city) {
    try {
        const response = await fetch(apiUrl + city + `&appid=${apiKey}`);

        if (response.status == 404) {
            weatherInfo.style.display = "none";
            errorMessage.style.display = "block";
            errorMessage.innerHTML = "Error: City not found!";
            return;
        }

        const data = await response.json();

        errorMessage.style.display = "none";

        weatherInfo.innerHTML = `
            <h2>${data.name}</h2>
            <p>${data.weather[0].description}</p>
            <h3>${Math.round(data.main.temp)}&deg;C</h3>
            <p>Humidity: ${data.main.humidity}%</p>
            <p>Wind Speed: ${data.wind.speed}km/h</p>
        `;

        weatherInfo.style.display = "block";
    } catch (error) {
        weatherInfo.style.display = "none";
        errorMessage.style.display = "block";
        errorMessage.innerHTML = "Error: something went wrong. Please try again.";
    }
}

searchBtn.addEventListener("click", () => {
    checkWeather(searchBox.value);
});

searchBox.addEventListener("Keypress", (event) => {
    if (event.key === "Enter") {
        checkWeather(searchBox.value);
    }
});
