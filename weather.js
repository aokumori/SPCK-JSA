const API_KEY = "22ad7f9ae85e55815580c31569560a9a";

function getWeather() {
  let city = document.getElementById("cityInput").value.trim();
  if (city === "") {
    alert("Vui lòng nhập tên thành phố!");
    return;
  }

  // không ép quốc gia, để API tự tìm
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric&lang=vi`;

  fetch(url)
    .then(response => {
      if (!response.ok) {
        document.querySelector(".glass-box").innerText = "Không tìm thấy thành phố!";
        throw new Error("Không tìm thấy thành phố");
      }
      return response.json();
    })
    .then(data => {
      document.querySelector(".glass-box").innerHTML = `
      <h2>${data.name}, ${data.sys.country}</h2>
      <p><b>Nhiệt độ:</b> ${data.main.temp} °C</p>
      <p><b>Cảm giác như:</b> ${data.main.feels_like} °C</p>
      <p><b>Thời tiết:</b> ${data.weather[0].description}</p>
      <p><b>Độ ẩm:</b> ${data.main.humidity}%</p>
      <p><b>Tốc độ gió:</b> ${data.wind.speed} m/s</p>
    `;

    })
    .catch(error => {

    });
}
