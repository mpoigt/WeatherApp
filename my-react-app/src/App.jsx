import CitySearch from './components/ui/CitySearch';
import WeatherCard from './components/ui/WeatherCard';
import ForecastList from './components/ui/ForecastList';
import { currentWeather, forecastData } from './data/weatherData';
import './index.css'; 

function App() {
  const handleSearch = (city) => {
    alert(`В ЛР18 здесь будет запрос к API для поиска города: ${city}`);
  };

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>🌤️ WeatherApp</h1>
        <p>Узнай погоду в любой точке мира</p>
      </header>
      
      <main className="app-main">
        <CitySearch onSearch={handleSearch} />
        <WeatherCard data={currentWeather} />
        <ForecastList forecast={forecastData} />
      </main>
    </div>
  );
}

export default App;