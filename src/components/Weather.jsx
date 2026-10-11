import React, { useEffect, useRef, useState } from "react";
import "./Weather.css";
import Search_Icon from "../Assets/search.png";
import Clear_Icon from "../Assets/clear.png";
import Cloud_Icon from "../Assets/cloud.png";
import Drizzle_Icon from "../Assets/drizzle.png";
import Humidity_Icon from "../Assets/humidity.png";
import Rain_Icon from "../Assets/rain.png";
import Snow_Icon from "../Assets/snow.png";
import Wind_Icon from "../Assets/wind.png";

export default function Weather() {

  const inputRef=useRef();
  const [weatherData, setWeatherdata] = useState({});

  const allIcons = {
    "01d": Clear_Icon,
    "01n": Clear_Icon,
    "02d": Cloud_Icon,
    "02n": Cloud_Icon,
    "03d": Cloud_Icon,
    "03n": Cloud_Icon,
    "04d": Drizzle_Icon,
    "04n": Drizzle_Icon,
    "09d": Rain_Icon,
    "09n": Rain_Icon,
    "10d": Rain_Icon,
    "10n": Rain_Icon,
    "13d": Snow_Icon,
    "13n": Snow_Icon,
  };

  const search = async (city) => {

    if(city===""){
      alert("Please enter a city name")
      return;
    }
    try {
      const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${process.env.REACT_APP_WEATHER_API_KEY}`;

      const response = await fetch(url);
      const data = await response.json();
      console.log(data);
      
      const icon = allIcons[data.weather[0].icon] || Clear_Icon;
      setWeatherdata({
        humidity: data.main.humidity,
        windspeed: data.wind.speed,
        temperature: Math.floor(data.main.temp),
        location: data.name,
        icon: icon,
      });
    } catch (error) {
      console.log(error)
    }
  };
  useEffect(() => {
    search("Chennai");
  }, []);
  return (
    <div className="Weather">
      <div className="search-bar">
        <input ref={inputRef} type="text" placeholder="Search" />
        <img src={Search_Icon} alt="" onClick={()=>search(inputRef.current.value)} />
      </div>
      <img src={weatherData.icon} alt="" className="Weather_icon" />
      <p className="temperature">{weatherData.temperature}°C</p>
      <p className="location">{weatherData.location}</p>
      <div className="weather-data">
        <div className="col">
          <img src={Humidity_Icon} alt="" />
          <div>
            <p>{weatherData.humidity}%</p>
            <span>Humidity</span>
          </div>
        </div>
        <div className="col">
          <img src={Wind_Icon} alt="" />
          <div>
            <p>{weatherData.windspeed}km/hr</p>
            <span>Wind Speed</span>
          </div>
        </div>
      </div>
    </div>
  );
}
