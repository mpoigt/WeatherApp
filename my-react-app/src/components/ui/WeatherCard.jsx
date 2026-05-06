import Temperature from './Temperature';
import WeatherIcon from './WeatherIcon';

const WeatherCard = ({ data }) => {
  return (
    <div className="weather-card current-weather">
      <h2>Погода: {data.city}</h2>
      <div className="weather-main">
        <WeatherIcon icon={data.icon} alt={data.description} isLarge={true} />
        <Temperature value={data.temperature} isLarge={true} />
      </div>
      <p className="weather-desc">{data.description}</p>
      <div className="weather-details">
        <span>💧 Влажность: {data.humidity}%</span>
        <span>💨 Ветер: {data.wind}</span>
      </div>
    </div>
  );
};

export default WeatherCard;