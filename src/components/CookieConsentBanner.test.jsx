import { act, render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import { MemoryRouter } from "react-router-dom";

import { CookieConsentBanner } from "./CookieConsentBanner";

jest.mock("./CookieSettingsPopup", () => ({
  CookieSettingsPopup: () => null,
}));

test("links the cookie notice to the dedicated privacy policy route", () => {
  jest.useFakeTimers();

  render(
    <MemoryRouter>
      <CookieConsentBanner />
    </MemoryRouter>
  );

  act(() => {
    jest.advanceTimersByTime(5000);
  });

  expect(screen.getByRole("link", { name: "Privacy Policy" })).toHaveAttribute(
    "href",
    "/helpcenter/Privacy"
  );

  jest.useRealTimers();
});
