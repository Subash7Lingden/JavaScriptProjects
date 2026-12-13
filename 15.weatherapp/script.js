// const ddlUnits = document.querySelector('#ddlUnits');
// const feelLike = document.querySelector("#feelsLike");

// async function getGeoData() {
//     let search = "los angeles, ca"
    
//     const url = `https://nominatim.openstreetmap.org/search?q=${search}&format=jsonv2`;
//     try {
//         const response = await fetch(url);
//         if (!response.ok) {
//             throw new Error(`Response status: ${response.status}`);
//         }
//         const result = await response.json();
//         console.log(result);


//         let lat = result[0].lat;
//         let lon = result[0].lon;

//         getWeatherData(lat, lon);
//     } catch (error) {
//         console.error(error.message);
//     }
// }

// async function getWeatherData(lat, lon) {
//     // default
//     let tempUnit = "celsius";
//     let windUnit = "kmh";
//     let precipUnit = "mm";

//     // if toggle value = F
//     if (ddlUnits.value === "F") {
//         let tempUnit = "fahrenheit";
//         let windUnit = "mph";
//         let precipUnit = "inch";
//     }

    
//     // temperature_unit = fahrenheit OR celsius
//     // wind_speed_unit = mph OR kmh
//     // precipitation_unit = inch OR mm

//     const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&daily=weather_code,temperature_2m_max,temperature_2m_min&hourly=temperature_2m,weather_code&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,precipitation,wind_speed_10m&wind_speed_unit=${windUnit}&temperature_unit=${tempUnit}&precipitation_unit=${precipUnit}`;
// ;   
//     console.log("Temperature unit:", tempUnit);
//     console.log("API URL:", url);
    

//     try {
//         const response = await fetch(url);

//         if (!response.ok) {
//             throw new Error('Respone status: ${response.status}');
            
//         }
        
//         const result = await response.json();
        
//         console.log(result);
//         console.log("API temperature:", result.current.temperature_2m);
//         document.querySelector("#ddlUnits").textContent =
//     `${result.current.temperature_2m}°${tempUnit === "fahrenheit" ? "F" : "C"}`;

//     } catch (error) {
//         console.log(error)
//         (error.message);

//     }

    

// }

// // ADD EVENT LISTENER HERE
// ddlUnits.addEventListener("change", () => {
//     getGeoData();
// });

// getGeoData();



const ddlUnits = document.querySelector('#ddlUnits');
const ddlDay = document.querySelector("#ddlDay");
const txtSearch = document.querySelector("#txtSearch");
const btnSearch = document.querySelector("#btnSearch"); 
const dvCityCountry = document.querySelector("#dvcityCountry");
const dvCurrentDate = document.querySelector("#dvCurrentDate");
const dvCurrentTemp = document.querySelector("#dvCurrentTemp");
const pFeelsLike = document.querySelector("#pFeelsLike");
const pHumidity = document.querySelector("#pHumidity");
const pWind = document.querySelector("#pWind");
const pPrecipitation = document.querySelector("#pPrecipitation");
 



let lat;
let lon;

let cityName, countryName, weatherData;


async function getGeoData() {
    let search = txtSearch.value;

    const url = `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(search)}&format=jsonv2&addressdetails=1`;

    try {
        const response = await fetch(url);

        if (!response.ok) {
            throw new Error(`Response status: ${response.status}`);
        }

        const result = await response.json();

        lat = result[0].lat;
        lon = result[0].lon;

        loadLocationData(result);
        getWeatherData(lat, lon);
        console.log(result);

    } catch (error) {
        console.error(error.message);
    }
}


function loadLocationData(locationData) {
    let location = locationData[0].address;
    cityName = location.city || location.town || location.village;
    countryName = location.country_code.toUpperCase();

    let dateOptions = {
        year: "numeric",
        month: "short",
        day: "numeric",
        weekday: "long",
    };

    let currdate = new Intl.DateTimeFormat("en-US", dateOptions).format(new Date());

    console.log(location)
    console.log(currdate);


    console.log(cityName, countryName);

    dvCityCountry.textContent = `${cityName}, ${countryName}`;
    dvCurrentDate.textContent = currdate;
}
async function getWeatherData(lat, lon) {

    // Default units
    let tempUnit = "celsius";
    let windUnit = "kmh";
    let precipUnit = "mm";

    // Fahrenheit selection
    if (ddlUnits.value === "F") {
        tempUnit = "fahrenheit";
        windUnit = "mph";
        precipUnit = "inch";
    }

    const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&daily=weather_code,temperature_2m_max,temperature_2m_min&hourly=temperature_2m,weather_code&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,precipitation,wind_speed_10m&wind_speed_unit=${windUnit}&temperature_unit=${tempUnit}&precipitation_unit=${precipUnit}`;
    
    // console.log("Temperature unit:", tempUnit);
    // console.log("API URL:", url);

    try {
        const response = await fetch(url);

        if (!response.ok) {
            throw new Error(`Response status: ${response.status}`);
        }

        weatherData = await response.json();
        console.log(weatherData)

       

        // Update feels like temperature
        dvCurrentTemp.textContent =
            `${weatherData.current.temperature_2m}°${tempUnit === "fahrenheit" ? "F" : "C"}`;

        // Check returned temperature
        console.log("Current Temperature:", weatherData.current.temperature_2m);
        console.log(weatherData);

        
        loadCurrentWeather(weatherData);
        loadDailyForecast(weatherData);
        loadHourlyForecast(weatherData);
     }  catch (error) {
        console.error(error.message);
        
    }
}

function loadCurrentWeather() {
    dvCurrentTemp.textContent = Math.round(weatherData.current.temperature_2m);
    pFeelsLike.textContent = Math.round(weatherData.current.apparent_temperature);
    pHumidity.textContent = weatherData.current.relative_humidity_2m;
    pWind.textContent = `${weatherData.current.wind_speed_10m} ${weatherData.current_units.wind_speed_10m.replace("mp/h", "mph")}`;
    pPrecipitation.textContent = `${weatherData.current.precipitation} ${weatherData.current_units.precipitation.replace("inch", "in")}`;  
}


function loadDailyForecast() {
    let daily = weatherData.daily;

    for (let i = 0; i < 7; i++) {
        let date = new Date(daily.time[i]);
        let dayOfWeek = (new Intl.DateTimeFormat("en-US", {weekday: "short" }).format(date));
        let dvForecastDay = document.querySelector(`#dvForecastDay${i + 1}`)
         // Clear previous forecast
        dvForecastDay.innerHTML = "";
        let weatherCodeName = getWeatherCodeName(daily.weather_code[i]);
        let dailyHigh = Math.round(daily.temperature_2m_max[i]) + "°";
        let dailyLow = Math.round(daily.temperature_2m_min[i]) + "°";
        // console.log(dayOfWeek);

    //     // dynamically generate p.daily__day-title
    //     // create a new div element
    //     const newDayOfWeek = document.createElement("p");
    //     newDayOfWeek.setAttribute("class", "daily__day-title");

    //     // and give it some content
    //     const newContent = document.createTextNode(dayOfWeek);

    //     // add the text node to the newly created div
    //     newDayOfWeek.appendChild(newContent);

    //     // add the newly created element and its content into the DOM
    //     dvForecastDay.insertAdjacentElement("afterbegin", newDayOfWeek);

    // Add content
        addDailyElement("p", "daily__day-title", dayOfWeek, "", dvForecastDay, "afterbegin");
        addDailyElement("img", "daily__day-icon", "", weatherCodeName, dvForecastDay, "beforeend");
        addDailyElement("div", "daily__day-temps", "", "", dvForecastDay, "beforeend");

        let dvDailyTemps = dvForecastDay.querySelector(`.daily__day-temps`);
        // let dvDailyTemps = document.querySelector(`#dvForecastDay${i + 1}.daily__day-temps`);
        addDailyElement("p", "daily__day-high", dailyHigh, "", dvDailyTemps, "afterbegin");
        addDailyElement("p", "daily__day-low", dailyLow, "", dvDailyTemps, "beforeend");
    }
}

function addDailyElement(tag, className, content, weatherCodeName, parentElement, position) {
        const newElement = document.createElement(tag);
        newElement.setAttribute("class", className);
        if (content !== "") {
            const newContent = document.createTextNode(content);
        newElement.appendChild(newContent);
        };
        if (tag === "img") {
            newElement.setAttribute("src", `./assets/images/icon-${weatherCodeName}.webp`);
            newElement.setAttribute("alt", weatherCodeName);
            newElement.setAttribute("width" , "320");
            newElement.setAttribute("height", "320");
        }
        parentElement.insertAdjacentElement(position, newElement);
}

function addHourlyElement(tag, className, content, weatherCodeName, parentElement, position) {
        const newElement = document.createElement(tag);
        newElement.setAttribute("class", className);
        if (content !== "") {
            const newContent = document.createTextNode(content);
        newElement.appendChild(newContent);
        };
        if (tag === "img") {
            newElement.setAttribute("src", `./assets/images/icon-${weatherCodeName}.webp`);
            newElement.setAttribute("alt", weatherCodeName);
            newElement.setAttribute("width" , "320");
            newElement.setAttribute("height", "320");
        }
        parentElement.insertAdjacentElement(position, newElement);
}

  
function loadHourlyForecast() {
    document.querySelectorAll('[id^="dvForecastHour"]').forEach(hour => {
    hour.innerHTML = "";});
    console.log("loadHourlyForecast()");
    let dayIndex = parseInt(ddlDay.value, 10);

    
    console.log(`Day ${dayIndex + 1}`);
    let firstHour = 24 * dayIndex;
    let lastHour = 24 * (dayIndex + 1) - 1;
    let weatherCodes = weatherData.hourly.weather_code;
    let temps = weatherData.hourly.temperature_2m;
    let hours = weatherData.hourly.time;


    let id = 1;
    for (let h = firstHour; h <= lastHour; h++) {
        
        console.log(`hour = ${h}`);
        let weatherCodeName = getWeatherCodeName(weatherCodes[h]);
        let temp = Math.round(temps[h]) + "°";
        let hour = new Date(hours[h]).toLocaleString("en-US", {hour: "numeric", hour12:true });
        console.log(hour, weatherCodeName, temp);

        let dvForecastHour = document.querySelector(`#dvForecastHour${id}`);
        // console.log(`#dvForecastHour${id}`);

        // Add content
        addHourlyElement("img", "hourly__hour-icon", "", weatherCodeName, dvForecastHour, "afterbegin");
        addHourlyElement("p", "hourly__hour-time", hour, "", dvForecastHour, "beforeend");
        addHourlyElement("div", "hourly__hour-temps", temp, "", dvForecastHour, "beforeend");

        id++;
    }   
}

function getHour() {
    for (let h = 0; h <= 23; h++) {
    console.log(h); 
    }
}

function getWeatherCodeName(code) {
    const weatherCodes = {
        0: "sunny",
        1: "partly-cloudy",
        2: "partly-cloudy",
        3: "overcast",
        45: "fog",
        48: "fog",
        51: "drizzle",
        53: "drizzle",
        55: "drizzle",
        56: "drizzle",
        57: "drizzle",
        61: "rain",
        63: "rain",
        65: "rain",
        66: "rain",
        67: "rain",
        80: "rain",
        81: "rain",
        82: "rain",
        71: "snow",
        73: "snow",
        75: "snow",
        77: "snow",
        85: "snow",
        86: "snow",
        95: "strom",
        96: "strom",
        99: "strom",
       
    };

    return weatherCodes[code];
}

console.log(getWeatherCodeName(96));

function populateDayOfWeek() {

    // loop through 7 days
    // day = 0, dayOfWeek = current date but get weekday name
    // day = 1, setDate(today + 1), get weekday name
    ddlDay.innerHTML = "";
    let currDate = new Date();
    let currDay;
    
    for (i=0; i<7; i++) {
        currDay = new Intl.DateTimeFormat("en-US", {weekday: "long"}).format(currDate);
        const newOption = document.createElement("option");
        const dayOfWeek = document.createTextNode(currDay);

        newOption.setAttribute("class", "hourly__select-day");
        newOption.setAttribute("value", i);
        newOption.appendChild(dayOfWeek);  

        ddlDay.insertAdjacentElement("beforeend", newOption);

        currDate.setDate(currDate.getDate() + 1);
    }
}



// Initial weather load

populateDayOfWeek();
getGeoData();

// Celsius / Fahrenheit selection
ddlUnits.addEventListener("change", () => {
    getGeoData(lat, lon);
});

// Day selection
ddlDay.addEventListener("change", () => {
    loadHourlyForecast();
});


btnSearch.addEventListener("click", () => {
    getGeoData();
});
   




