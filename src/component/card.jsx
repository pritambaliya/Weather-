import react from "react";
import { useWeather } from "../hooks/weather"
import "@fortawesome/fontawesome-free/css/all.min.css";


const Card = () => {
    const weather = useWeather();

function formatLocalTime(localtime) {
  if (!localtime) return "";
  let date = new Date(localtime.replace(" ", "T"));
  let optionsDate = { day: "2-digit", month: "short" };  // 14-Sep
  let optionsTime = { hour: "numeric", minute: "2-digit", hour12: true }; // 2:56 PM

  let formattedDate = date.toLocaleDateString("en-US", optionsDate);
  let formattedTime = date.toLocaleTimeString("en-US", optionsTime);
  return `${formattedDate}, ${formattedTime}`;
}

    return  (
        <div class="w-full h-[70vh] flex sm:flex-row pt-10 px-10 flex-col justify-center">
        <div class="flex flex-col justify-between items-center border-r pr-4 pb-10 w-1/2">
        <div class="text-[20px] text-white self-start ml-10">{formatLocalTime(weather?.data?.location?.localtime)}</div>
        <img class="w-[200px]" src={weather?.data?.current?.condition?.icon} />

   
      <div class="text-lg m-0 font-semibold text-blue-200 text-center">
        <h1>{weather?.data?.current?.condition?.text}</h1>
      <h1>{weather?.data?.location?.name}, {weather?.data?.location?.region}, {weather?.data?.location?.country}</h1>
      </div>
    </div>

   
    <div class="flex flex-col justify-center items-center pl-4 w-1/2">
    <div>
      <div class="text-3xl text-gray-600 ml-4">TEMPERATURE</div>
      <div class="text-8xl font-bold text-white ml-4">{weather?.data?.current?.temp_c}° 
        <span class="text-lg font-normal text-6xl"><i class="fa-solid fa-temperature-three-quarters"></i></span>
      </div>
      </div>
      <div className="mt-10">
      <div class="text-2xl text-gray-600">HUMIDITY {weather?.data?.current?.humidity}%</div>
      <div class="text-2xl text-gray-600">WIND SPEED {weather?.data?.current?.wind_kph}kph</div>
      </div>
    </div>

  </div>

    )
}

export default Card;