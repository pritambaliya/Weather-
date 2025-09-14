import { useWeather } from "../hooks/weather"

export const Input = (props) =>{
    const weather = useWeather();
    console.log("weather",weather)
    return(
    <>
    <input className="border px-3 py-2 rounded-l-md focus:outline-none"
            placeholder="Search here"
            value={weather.searchCity}
            onChange={(e)=>weather.setSearchCity(e.target.value)}/>
    </>
)}