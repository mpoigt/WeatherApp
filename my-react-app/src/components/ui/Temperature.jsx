const Temperature = ({ 
    value,
    isLarge = false 
}) => {
  const formattedValue = value > 0 ? `+${value}` : value;
  return (
    <span className={`temperature ${isLarge ? 'temp-large' : 'temp-small'}`}>
      {formattedValue}°C
    </span>
  );
};

export default Temperature;