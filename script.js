const API_KEY = "d02b859d6a32f6371478afde95a68f12";

async function getWeather() {

    const city = document.getElementById("cityInput").value;

    if (!city) {
        alert("Please enter city name");
        return;
    }

    const url =
    `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`;

    try {

        const response = await fetch(url);
        const data = await response.json();

        if (data.cod !== 200) {
            document.getElementById("weatherResult").innerHTML =
            "<h3>City Not Found</h3>";
            return;
        }

        document.getElementById("weatherResult").innerHTML = `
            <h2>${data.name}</h2>
            <p>🌡 Temperature: ${data.main.temp} °C</p>
            <p>💧 Humidity: ${data.main.humidity}%</p>
            <p>🌬 Wind Speed: ${data.wind.speed} m/s</p>
            <p>☁ Condition: ${data.weather[0].description}</p>
        `;

    } catch (error) {

        document.getElementById("weatherResult").innerHTML =
        "<h3>Something went wrong!</h3>";

        console.log(error);
    }
}