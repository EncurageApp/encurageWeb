import { fireEvent, render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import { HelmetProvider } from "react-helmet-async";
import { MemoryRouter } from "react-router-dom";

import { Home } from "./Home";

jest.mock("react-ga4", () => ({
  send: jest.fn(),
  event: jest.fn(),
}));

jest.mock("../components/AppStoreBtn", () => ({
  AppStoreBtn: () => <a href="https://apps.apple.com">App Store</a>,
}));

jest.mock("../components/GooglePlayBtn", () => ({
  GooglePlayBtn: () => <a href="https://play.google.com">Google Play</a>,
}));

const renderHome = () =>
  render(
    <HelmetProvider>
      <MemoryRouter>
        <Home />
      </MemoryRouter>
    </HelmetProvider>
  );

test("preserves the homepage hero and primary section copy", () => {
  renderHome();

  expect(
    screen.getByRole("heading", {
      name: "Manage and track your child's health.",
    })
  ).toBeInTheDocument();
  expect(screen.getByText("Easily.")).toBeInTheDocument();
  expect(screen.getByText("Safely.")).toBeInTheDocument();
  expect(screen.getByText("Effectively.")).toBeInTheDocument();
  expect(
    screen.getByRole("heading", { name: "Always Here For You" })
  ).toBeInTheDocument();
  expect(
    screen.getByRole("heading", { name: "What Parents Say" })
  ).toBeInTheDocument();
  expect(
    screen.getByRole("link", { name: "Terms & Conditions" })
  ).toHaveAttribute("href", "/helpcenter/Terms");
});

test("lets keyboard and pointer users explore the feature constellation", () => {
  renderHome();

  const easyToUseTab = screen.getByRole("tab", { name: "Easy to Use" });
  fireEvent.click(easyToUseTab);

  expect(easyToUseTab).toHaveAttribute("aria-selected", "true");
  expect(
    screen.getByRole("tabpanel", { name: "Easy to Use" })
  ).toHaveTextContent(
    "A few taps and you’re done, so you can focus on caring."
  );
});
