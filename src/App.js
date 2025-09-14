import './App.css';
import { useEffect } from 'react';
import Card from './component/card';
import { Input } from './component/input';
import { Button } from './component/button';
import { Weatherprovider } from './hooks/weather';
import { useWeather } from './hooks/weather';
import { Header } from './component/header';

function App() {
  const weather = useWeather();
  console.log(weather)

  useEffect(() => {
    weather.fetchLocation();
  },[])

  return (
    <div className="border border-spacing-4 bg-gradient-to-r from-blue-500 to-blue-400 w-[100%] h-[100vh] pt-10">
      <Header/>
      <div className="w-full flex justify-center items-center mt-6">
       <Input/>
       <Button onClick={weather.fetchData} value="Search"/>
       </div>
      <Card/>
    </div>
  
  );
}

export default App;
