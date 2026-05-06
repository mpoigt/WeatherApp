import Temperature from '../ui/Temperature';
import WeatherIcon from '../ui/WeatherIcon';

const ForecastList = ({ forecast }) => {
  return (
    <div className="forecast-container">
      <h3>Прогноз на ближайшие дни</h3>
      <div className="forecast-list">
        {forecast.map((day) => (
          <div key={day.id} className="forecast-item">
            <h4>{day.day}</h4>
            <WeatherIcon icon={day.icon} alt={day.description} />
            <Temperature value={day.temperature} />
            <span className="forecast-humidity">💧 {day.humidity}%</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ForecastList;