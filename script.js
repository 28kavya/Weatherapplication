
function setBackground(weatherCode) {
    console.log("Weather code:", weatherCode);

    const day = isDaytime();
    let image = "/images/clear-day.jpg";

    if (weatherCode === 800) {
        image = day ? "/images/clear-day.jpg" : "/images/clear-night.jpg";
    }
    else if (weatherCode >= 801 && weatherCode <= 804) {
        image = day ? "/images/cloudy-day.jpg" : "/images/cloudy-night.jpg";
    }
    else if (weatherCode >= 500 && weatherCode <= 531) {
        image = "/images/rain.jpg";
    }
    else if (weatherCode >= 200 && weatherCode <= 232) {
        image = "/images/thunder.jpg";
    }
    else if (weatherCode >= 600 && weatherCode <= 622) {
        image = "/images/snow.jpg";
    }
    else if (weatherCode >= 701 && weatherCode <= 781) {
        image = "/images/fog.jpg";
    }

    document.body.style.background =
        `url(${image}) no-repeat center / cover`;
}function isDaytime() {
    const hour = new Date().getHours();
    return hour >= 6 && hour < 18;
}


function getWeather() {
    const location = document.getElementById("Location").value;

   fetch(`https://weatherapplication-rc72.onrender.com/api/weather/${encodeURIComponent(location)}`)
        .then(response => response.json())
        .then(data => {
            document.getElementById("res").innerHTML =
                `<h3>Temp: ${data.temperature}°C</h3>
                 <h3>Description: ${data.description} in ${encodeURIComponent(location)}</h3>`;
                 setBackground(data.weatherCode);
        })
        .catch(error => console.error(error));
    }