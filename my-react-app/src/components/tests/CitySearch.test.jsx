import { fireEvent, render, screen } from "@testing-library/react";
import CitySearch from "../ui/CitySearch";

describe("CitySearch", () => {
  test("вызывает onSearch с введенным городом", () => {
    const onSearch = jest.fn();
    render(<CitySearch onSearch={onSearch} />);

    const input = screen.getByPlaceholderText("Введите название города...");
    fireEvent.change(input, { target: { value: "Berlin" } });
    fireEvent.click(screen.getByRole("button", { name: "Искать" }));

    expect(onSearch).toHaveBeenCalledTimes(1);
    expect(onSearch).toHaveBeenCalledWith("Berlin");
  });

  test("очищает поле после отправки формы", () => {
    const onSearch = jest.fn();
    render(<CitySearch onSearch={onSearch} />);

    const input = screen.getByPlaceholderText("Введите название города...");
    fireEvent.change(input, { target: { value: "Paris" } });
    fireEvent.submit(input.closest("form"));

    expect(input).toHaveValue("");
  });
});
