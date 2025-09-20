import React, { useEffect, useState } from 'react'
import "./Weather.css"
import {AiOutlineSearch} from "react-icons/ai";
import {WiHumidity} from "react-icons/wi";
import {SiTailwindcss} from "react-icons/si";
import {BsFillSunFill, BsCloudyFill, BsFillCloudRainFill, BsCloudFog2Fill} from "react-icons/bs";
import {RiLoaderFill} from "react-icons/ri";
import {TiWeatherPartlySunny} from "react-icons/ti";
import axios from 'axios';

type WeatherData = {
  main: {
    temp: number;
    humidity: number;
  };
  wind: {
    speed: number;
  };
  weather: {
    main: string;
    icon: string;
  }[];
  name: string;
  sys: {
    country: string;
  };
};

const Weather = () => {
  const [currentWeather,setCurrentWeather] = useState<WeatherData | null>(null)
  const [isLoading,setIsLoading] = useState(false)
  const [search,setSearch] = useState("")
  const [error,setError] = useState("")

  const api_key = "d4dc0be4ac199a4460bc108142654a19";
  const api_Endpoint = "https://api.openweathermap.org/data/2.5/";

  const fetchWeatherData = async(lat : number,lon : number) => {
    setIsLoading(true)
    try{
    const url = `${api_Endpoint}weather?lat=${lat}&lon=${lon}&appid=${api_key}&units=metric`
    const response = await axios.get(url)
    setIsLoading(false)
    return response.data;
  }catch (error: any) {
    console.error("API ERROR:", error.response?.data || error.message);
  }
}

  useEffect(() => {
    navigator.geolocation.getCurrentPosition((position) => {
      const {latitude,longitude} = position.coords;
      Promise.all([fetchWeatherData(latitude,longitude)]).then(
        ([currentWeather]) => {
          setCurrentWeather(currentWeather)
          console.log(currentWeather)
        }
      )
    })
  }, [])

  const fetchSearchData = async(city : string) => {
    setIsLoading(true)
    try{
    const url = `${api_Endpoint}weather?q=${city}&appid=${api_key}&units=metric`
    const searchResponse = await axios.get(url)
    setIsLoading(false)
    return searchResponse.data;
  }catch (error: any) {
    console.error("API ERROR:", error.response?.data || error.message);
  }
}
  
  const handleSearch = async() => {
    try{
    const searchWeatherData : WeatherData  = await fetchSearchData(search);
    if(!searchWeatherData){
      setIsLoading(false)
      setError(`${search} Not Found`)
      setSearch("")
      return 
    }
    setCurrentWeather(searchWeatherData)
  }catch(error : any){
    console.error(error.message)
  }
  setSearch("")
  setError("")
  }

  const IconChanger = (weather : string) => {
    let Icon : string;
    let IconColor : string;
    let IconText : string;

    switch(weather){
      case "Clouds":
        Icon = "/Cloudy.png"
        IconColor='#102C57'
        IconText = "Yay! It's Cloudy🌩️⛅"
        break;
      case "Rain":
        Icon = "/raining.png"
        IconColor='#272829'
        IconText = "Gosh! It's Raining⛈️💧"
        break;
      case "Mist":
        Icon = "/misty.png"
        IconColor='#279EFF'
        IconText = "It's misty af💨☕"
        break;
      case "Clear":
        Icon = "/sunny.png"
        IconColor='#ffc436'
        IconText = "Oops! It's Sunny☀️🕶️ "
        break;
      default:
        Icon = "/misty.png"
        IconColor='#7B2869'
        IconText = ""
        
    }
    return (
      <div className='icon-iconText'>
      <div className='divIcon'>
      <img className="icon" style={{color:IconColor}} src={Icon}/>
      </div>
      <h3 className='icontext'>{IconText}</h3>
      </div>
    )
  }

  return (
    <div className='App'>
      {currentWeather && !isLoading ? (
      <div className="container">

        <div className="city-input">
          <input type="text" placeholder='Enter a city...' 
          value={search} 
          onChange={(e) => setSearch(e.target.value)}
          />
          <div className="search">
          <AiOutlineSearch size={25} onClick={handleSearch}/>
          </div>
        </div>
        {error&&
        <div className="error">
           <p>{error}</p>
        </div>}

        <div className="weather-info">

        <div className="city-country">
          <p className='country'>{currentWeather?.name}</p>
          <span className='city'>{currentWeather?.sys.country}</span>
          </div>

          <div className="icon">
            {IconChanger(currentWeather?.weather[0].main)}
          </div>

          <div className="city-country">
          <p className='temperature'>{currentWeather?.main.temp}°C</p>
          <p className='weather'>{currentWeather?.weather[0].main}</p>
          </div>

        </div>

        <div className="bottom-info">

          <div className="humidity">
            <WiHumidity size={30}/>
            <div className="humid">
              <p className='percentage'>{currentWeather?.main.humidity}%</p>
              <span>Humidity</span>
            </div>
          </div>

          <div className="humidity">
            <SiTailwindcss size={30}/>
            <div className="humid">
              <p className='speed'>{currentWeather?.wind.speed}km/h</p>
              <span>Wind Speed🌥️</span>
            </div>
          </div>
        </div>
      </div>    
      ) : (
        <div className="container">
        <div className="loading">
          <RiLoaderFill className='loadingIcon' size={40}/>
          <p>Loading</p>
        </div>
        </div>
      )
}
    </div>
  )
}

export default Weather
