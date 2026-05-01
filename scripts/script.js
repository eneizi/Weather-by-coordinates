const sumbitButton = document.querySelector(".sumbit");
const inputContainer = document.querySelector(".input-container");
const weatherBlock = document.querySelector(".weather-data");

sumbitButton.addEventListener("click", () => {

    weatherBlock.innerHTML = "";

    const inputLatitude = document.querySelector(".latitude").value;
    const inputLongitude = document.querySelector(".longitude").value;

    const lat = parseFloat(inputLatitude);
    const lon = parseFloat(inputLongitude);

    if (isNaN(lat) || isNaN(lon) ||
        lat === 0 || lon === 0 ||
        lat > 90 || lon > 90 ||
        lat < -90 || lon < -90
    ) {
        showError("Данные некорректны");
        return;
    }

    getWeather(lat, lon);
});

function getWeather(lat, lon) {
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,apparent_temperature,is_day,wind_speed_10m,precipitation,rain,snowfall`;

    fetch(url)
        .then(response => response.json())
        .then(data => {
            const html = `
                <p>Температура: ${data.current.temperature_2m}C</p>
                <p>Скорость ветра: ${data.current.wind_speed_10m} М/c</p>
                <p>Дождь: ${data.current.rain === 0 ? "нет" : "идет"}</p>
                <p>Снегопад: ${data.current.snowfall === 0 ? "нет" : "идет"}</p>
                <p>Осадки: ${data.current.precipitation === 0 ? "нет" : "идет"}</p>
            `;

            weatherBlock.insertAdjacentHTML("beforeend", html);
            console.log(data)
        })
        .catch(err => console.error("Ошибка запроса:", err));
}

function showError(text) {
    const inputError = document.createElement("span");
    inputError.textContent = text;
    inputError.style.color = "red";
    inputContainer.appendChild(inputError);
    setTimeout(() => inputError.remove(), 2000);
}