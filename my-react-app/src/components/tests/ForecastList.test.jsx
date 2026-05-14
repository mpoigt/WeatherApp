import { render, screen } from "@testing-library/react";
import ForecastList from "../ui/ForecastList";

describe("ForecastList", () => {
  const forecast = [
    {
      id: 1,
      day: "Завтра",
      temperature: 20,
      description: "Солнечно",
      icon: "☀️",
      humidity: 50
    },
    {
      id: 2,
      day: "Пятница",
      temperature: 16,
      description: "Дождь",
      icon: "🌧️",
      humidity: 85
    }
  ];

  test("отображает заголовок прогноза и дни", () => {
    render(<ForecastList forecast={forecast} />);

    expect(screen.getByText("Прогноз на ближайшие дни")).toBeInTheDocument();
    expect(screen.getByText("Завтра")).toBeInTheDocument();
    expect(screen.getByText("Пятница")).toBeInTheDocument();
  });

  test("рендерит температуру и влажность по каждому дню", () => {
    render(<ForecastList forecast={forecast} />);

    expect(screen.getByText("+20°C")).toBeInTheDocument();
    expect(screen.getByText("+16°C")).toBeInTheDocument();
    expect(screen.getByText("💧 50%")).toBeInTheDocument();
    expect(screen.getByText("💧 85%")).toBeInTheDocument();
  });
});
