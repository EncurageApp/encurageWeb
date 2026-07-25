import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import { MemoryRouter } from "react-router-dom";

import { RootLayout } from "./RootLayout";

jest.mock("aos", () => ({
  __esModule: true,
  default: { init: jest.fn() },
}));

jest.mock("react-headroom", () => ({
  __esModule: true,
  default: ({ children }) => <>{children}</>,
}));

jest.mock("react-scroll-to-top", () => ({
  __esModule: true,
  default: () => null,
}));

jest.mock("../components/SubscribeBtn", () => ({
  SubscribeBtn: () => null,
}));

jest.mock("../components/GooglePlayBtn", () => ({
  GooglePlayBtn: () => null,
}));

jest.mock("../components/AppStoreBtn", () => ({
  AppStoreBtn: () => null,
}));

jest.mock("../components/SocialMediaIcons", () => ({
  SocialMediaIcons: () => null,
}));

jest.mock("../components/CookieConsentBanner", () => ({
  CookieConsentBanner: () => null,
}));

jest.mock("../components/animations/LoaderAnimation", () => ({
  LoaderAnimation: () => null,
}));

test("keeps footer compliance links on their dedicated routes", () => {
  render(
    <MemoryRouter>
      <RootLayout />
    </MemoryRouter>
  );

  expect(
    screen.getByRole("link", { name: "Terms & Conditions" })
  ).toHaveAttribute("href", "/helpcenter/Terms");
  expect(screen.getByRole("link", { name: "Privacy Policy" })).toHaveAttribute(
    "href",
    "/helpcenter/Privacy"
  );
  expect(
    screen.getByRole("link", {
      name: "Consumer Health Data Privacy Policy",
    })
  ).toHaveAttribute("href", "/helpcenter/DataPolicy");
});
