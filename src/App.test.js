import { fireEvent, render, screen } from "@testing-library/react";
import App from "./App";

test("applies arithmetic operations to the current result", () => {
  const { container } = render(<App />);
  const input = screen.getByLabelText(/enter a number/i);
  const result = container.querySelector(".result-value");

  fireEvent.change(input, { target: { value: "12" } });
  fireEvent.click(screen.getByText("Add"));
  expect(result).toHaveTextContent("12");

  fireEvent.change(input, { target: { value: "3" } });
  fireEvent.click(screen.getByText("Subtract"));
  expect(result).toHaveTextContent("9");

  fireEvent.click(screen.getByText("Multiply"));
  expect(result).toHaveTextContent("27");

  fireEvent.change(input, { target: { value: "9" } });
  fireEvent.click(screen.getByText("Divide"));
  expect(result).toHaveTextContent("3");
});

test("resets the input and result, and prevents division by zero", () => {
  const { container } = render(<App />);
  const input = screen.getByLabelText(/enter a number/i);
  const result = container.querySelector(".result-value");

  fireEvent.change(input, { target: { value: "5" } });
  fireEvent.click(screen.getByText("Add"));
  fireEvent.click(screen.getByText("Reset Input"));
  expect(input).toHaveValue(null);

  fireEvent.change(input, { target: { value: "0" } });
  const alert = jest.spyOn(window, "alert").mockImplementation(() => {});
  fireEvent.click(screen.getByText("Divide"));
  expect(alert).toHaveBeenCalledWith("Cannot divide by zero!");
  expect(result).toHaveTextContent("5");

  fireEvent.click(screen.getByText("Reset Result"));
  expect(result).toHaveTextContent("0");
  alert.mockRestore();
});
