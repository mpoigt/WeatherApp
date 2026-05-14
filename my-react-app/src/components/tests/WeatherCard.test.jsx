import { render, screen } from "@testing-library/react";
import WeatherCard from "../ui/WeatherCard";

describe("WeatherCard", () => {
  const data = {
    city: "Любек",
    temperature: 18,
    description: "Облачно с прояснениями",
    icon: "⛅",
    humidity: 65,
    wind: "4 м/с"
  };

  test("отображает город, температуру и описание", () => {
    render(<WeatherCard data={data} />);

    expect(screen.getByText("Погода: Любек")).toBeInTheDocument();
    expect(screen.getByText("+18°C")).toBeInTheDocument();
    expect(screen.getByText("Облачно с прояснениями")).toBeInTheDocument();
  });

  test("отображает детали влажности и ветра", () => {
    render(<WeatherCard data={data} />);

    expect(screen.getByText("💧 Влажность: 65%")).toBeInTheDocument();
    expect(screen.getByText("💨 Ветер: 4 м/с")).toBeInTheDocument();
  });
});
