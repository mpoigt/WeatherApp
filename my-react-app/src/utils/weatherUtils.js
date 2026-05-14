export const convertTemperature = (value, targetUnit = "C") => {
  if (!Number.isFinite(value)) {
    throw new Error("Temperature value must be a finite number");
  }

  const normalizedUnit = String(targetUnit).toUpperCase();

  if (normalizedUnit === "F") {
    return Math.round((value * 9) / 5 + 32);
  }

  if (normalizedUnit === "C") {
    return Math.round(((value - 32) * 5) / 9);
  }

  throw new Error("Unsupported temperature unit");
};

export const formatWindSpeed = (speed) => {
  if (typeof speed === "string") {
    return speed.trim();
  }

  if (!Number.isFinite(speed) || speed < 0) {
    throw new Error("Wind speed must be a non-negative number");
  }

  return `${speed} м/с`;
};
