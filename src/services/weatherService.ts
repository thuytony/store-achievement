import { WeatherData } from '../types/achievement';

const WEATHER_API_URL = 'https://api.data.gov.sg/v1/environment/air-temperature';
const HUMIDITY_API_URL = 'https://api.data.gov.sg/v1/environment/relative-humidity';

export const fetchWeatherData = async (): Promise<WeatherData | null> => {
  try {
    // Fetch temperature data
    const tempResponse = await fetch(WEATHER_API_URL);
    const tempData = await tempResponse.json();
    
    // Fetch humidity data
    const humidityResponse = await fetch(HUMIDITY_API_URL);
    const humidityData = await humidityResponse.json();
    
    if (tempData.items && tempData.items.length > 0 && 
        humidityData.items && humidityData.items.length > 0) {
      const tempItem = tempData.items[0];
      const humidityItem = humidityData.items[0];
      
      // Get the first reading from each dataset
      const temperature = tempItem.readings[0]?.value || 0;
      const humidity = humidityItem.readings[0]?.value || 0;
      
      return {
        temperature,
        humidity,
        timestamp: tempItem.timestamp || new Date().toISOString(),
      };
    }
    
    return null;
  } catch (error) {
    console.error('Error fetching weather data:', error);
    return null;
  }
};

export const fetchWeatherDataForDate = async (date: string): Promise<WeatherData | null> => {
  try {
    const dateParam = new Date(date).toISOString().split('T')[0];
    
    // Fetch temperature data for specific date
    const tempResponse = await fetch(`${WEATHER_API_URL}?date=${dateParam}`);
    const tempData = await tempResponse.json();
    
    // Fetch humidity data for specific date
    const humidityResponse = await fetch(`${HUMIDITY_API_URL}?date=${dateParam}`);
    const humidityData = await humidityResponse.json();
    
    if (tempData.items && tempData.items.length > 0 && 
        humidityData.items && humidityData.items.length > 0) {
      const tempItem = tempData.items[0];
      const humidityItem = humidityData.items[0];
      
      // Get the first reading from each dataset
      const temperature = tempItem.readings[0]?.value || 0;
      const humidity = humidityItem.readings[0]?.value || 0;
      
      return {
        temperature,
        humidity,
        timestamp: tempItem.timestamp || new Date().toISOString(),
      };
    }
    
    return null;
  } catch (error) {
    console.error('Error fetching weather data for date:', error);
    return null;
  }
}; 