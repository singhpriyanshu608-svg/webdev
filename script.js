
const API_KEY = "c0d6512f5436401b9e9125257260901";


let submit = document.getElementById("submit");
let cityInput = document.getElementById("city");
let cityName = document.getElementById("cityname");


let temp_c = document.getElementById("temp_c");
let temp_f = document.getElementById("temp_f");
let is_day = document.getElementById("is_day");
let condition = document.getElementById("condition");
let wind_mph = document.getElementById("wind_mph");
let wind_kph = document.getElementById("wind_kph");
let wind_degree = document.getElementById("wind_degree");
let wind_dir = document.getElementById("wind_dir");
let pressure_mb = document.getElementById("pressure_mb");
let pressure_in = document.getElementById("pressure_in");
let precip_mm = document.getElementById("precip_mm");
let precip_in = document.getElementById("precip_in");
let humidity = document.getElementById("humidity");
let cloud = document.getElementById("cloud");
let feelslike_c = document.getElementById("feelslike_c");
let feelslike_f = document.getElementById("feelslike_f");
let windchill_c = document.getElementById("windchill_c");
let windchill_f = document.getElementById("windchill_f");
let heatindex_c = document.getElementById("heatindex_c");
let heatindex_f = document.getElementById("heatindex_f");
let dewpoint_c = document.getElementById("dewpoint_c");
let dewpoint_f = document.getElementById("dewpoint_f");
let vis_km = document.getElementById("vis_km");
let vis_miles = document.getElementById("vis_miles");
let uv = document.getElementById("uv");
let gust_mph = document.getElementById("gust_mph");
let gust_kph = document.getElementById("gust_kph");
let short_rad = document.getElementById("short_rad");
let diff_rad = document.getElementById("diff_rad");
let dni = document.getElementById("dni");
let gti = document.getElementById("gti");

async function getWeather(city) {
  const url = `https://api.weatherapi.com/v1/current.json?key=c0d6512f5436401b9e9125257260901&q=${city}`;

  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error("City not found");
    }

    const data = await response.json();
    console.log(data);

    cityName.innerHTML = city;

    temp_c.innerHTML = data.current.temp_c;
    temp_f.innerHTML = data.current.temp_f;
    is_day.innerHTML = data.current.is_day;
    condition.innerHTML = data.current.condition.text;
    wind_mph.innerHTML = data.current.wind_mph;
    wind_kph.innerHTML = data.current.wind_kph;
    wind_degree.innerHTML = data.current.wind_degree;
    wind_dir.innerHTML = data.current.wind_dir;
    pressure_mb.innerHTML = data.current.pressure_mb;
    pressure_in.innerHTML = data.current.pressure_in;
    precip_mm.innerHTML = data.current.precip_mm;
    precip_in.innerHTML = data.current.precip_in;
    humidity.innerHTML = data.current.humidity;
    cloud.innerHTML = data.current.cloud;
    feelslike_c.innerHTML = data.current.feelslike_c;
    feelslike_f.innerHTML = data.current.feelslike_f;
    windchill_c.innerHTML = data.current.windchill_c;
    windchill_f.innerHTML = data.current.windchill_f;
    heatindex_c.innerHTML = data.current.heatindex_c;
    heatindex_f.innerHTML = data.current.heatindex_f;
    dewpoint_c.innerHTML = data.current.dewpoint_c;
    dewpoint_f.innerHTML = data.current.dewpoint_f;
    vis_km.innerHTML = data.current.vis_km;
    vis_miles.innerHTML = data.current.vis_miles;
    uv.innerHTML = data.current.uv;
    gust_mph.innerHTML = data.current.gust_mph;
    gust_kph.innerHTML = data.current.gust_kph;
    short_rad.innerHTML = data.current.short_rad;
    diff_rad.innerHTML = data.current.diff_rad;
    dni.innerHTML = data.current.dni;
    gti.innerHTML = data.current.gti;

  } catch (error) {
    console.error("Error:", error.message);
  }
}

getWeather("Delhi");

submit.addEventListener("click", (e) => {
  e.preventDefault();
  getWeather(cityInput.value);
});




