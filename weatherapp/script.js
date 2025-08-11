async function getWeather() {
  const city = document.getElementById('cityInput').value.trim();
  const apiKey = 'd751d8f13090000d3b6b5e0c23bb47ea'; 
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${apiKey}&units=metric`;

  const weatherDiv = document.getElementById('weatherResult');
  weatherDiv.innerHTML = "⏳ Loading...";

  if(city === '' && !city)//city validation
  {
    alert("Please Enter City Name");
  }

  try {
        const response = await fetch(url); // fetch the url
        const data = await response.json(); // parse the response as JSON
        
    if (response.ok && data.cod === 200) {  // here code means it shows the code status
      const temp = data.main.temp; // it shows the temperature
      const condition = data.weather[0].main; // it shows the condition of the weather
      const description = data.weather[0].description;  //it shosws the condition

      // output
      weatherDiv.innerHTML = `    
        <h3>📍 Weather in ${city}</h3>
        <p>🌡️ Temperature: ${temp}°C</p>
        <p>🌥️ Condition: ${condition} (${description})</p>
      `;
    } else {
      weatherDiv.innerHTML = `<p>❌ City not found!</p>`;
    }

  } catch (error) {
    console.error('Error:', error);
    weatherDiv.innerHTML = `<p>❌ Error fetching weather data. Please try again.</p>`;
  }
}

// Capitalize word
// function capitalize(str) {
//   return str.split(' ').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
// }
