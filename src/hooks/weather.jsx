import { createContext, useContext, useState } from "react";
import { getData, getLocation } from "../api";

const WeatherContext = createContext(); 

export const Weatherprovider = ({ children }) => {
  const [data, setData] = useState(null);
  const [searchCity, setSearchCity] = useState();

  const fetchData = async () => {
    if (!searchCity) return;
    const response = await getData(searchCity);
    setData(response);
  };


  const fetchLocation = () => {
    navigator.geolocation.getCurrentPosition((position) =>{
        getLocation(position.coords.latitude,position.coords.longitude).then((data) => {
            setData(data);
        })
    })
  }

  return (
    <WeatherContext.Provider value={{ data, setData, searchCity, setSearchCity, fetchData, fetchLocation }}>
      {children}
    </WeatherContext.Provider>
  );
};

export const useWeather = () => useContext(WeatherContext);

