import { convertTemperature, formatWindSpeed } from "../weatherUtils";

describe("weatherUtils", () => {
  describe("convertTemperature", () => {
    test("конвертирует из Цельсия в Фаренгейт", () => {
      expect(convertTemperature(0, "F")).toBe(32);
      expect(convertTemperature(20, "F")).toBe(68);
    });

    test("конвертирует из Фаренгейта в Цельсий", () => {
      expect(convertTemperature(32, "C")).toBe(0);
      expect(convertTemperature(68, "C")).toBe(20);
    });

    test("выбрасывает ошибку для нечислового значения", () => {
      expect(() => convertTemperature("20", "F")).toThrow();
    });
  });

  describe("formatWindSpeed", () => {
    test("форматирует числовую скорость ветра", () => {
      expect(formatWindSpeed(4)).toBe("4 м/с");
    });

    test("возвращает строку скорости без изменений, кроме trim", () => {
      expect(formatWindSpeed(" 5 м/с ")).toBe("5 м/с");
    });

    test("выбрасывает ошибку для отрицательных значений", () => {
      expect(() => formatWindSpeed(-1)).toThrow();
    });
  });
});
