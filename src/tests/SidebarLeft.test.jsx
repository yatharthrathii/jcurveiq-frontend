import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import { Provider } from "react-redux";
import { store } from "../store/store";
import SidebarLeft from "../components/SidebarLeft";

test("renders project names", () => {
  render(
    <Provider store={store}>
      <SidebarLeft />
    </Provider>
  );
  expect(screen.getByText("Project 1")).toBeInTheDocument();
  expect(screen.getByText("Project 2")).toBeInTheDocument();
});
