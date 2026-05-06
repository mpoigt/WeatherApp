const WeatherIcon = ({ 
    icon,
    alt,
    isLarge = false 
}) => {
  return (
    <div className={`weather-icon ${isLarge ? 'icon-large' : 'icon-small'}`} title={alt}>
      {icon}
    </div>
  );
};

export default WeatherIcon;