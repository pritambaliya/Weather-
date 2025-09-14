const baseURL = "http://api.weatherapi.com/v1/current.json?key=40a3791bd74b4706a76160505250809";

export const getData = async (city) => {
    const response = await fetch(`${baseURL}&q=${city}&aqi=no`);
    return await response.json();
}

export const getLocation = async (lat,lon) => {
    const response = await fetch(`${baseURL}&q=${lat},${lon}&aqi=no`);
    return await response.json();
}

