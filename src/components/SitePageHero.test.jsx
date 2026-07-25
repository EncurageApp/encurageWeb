import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";

import { SitePageHero } from "./SitePageHero";

jest.mock("./GooglePlayBtn", () => ({
  GooglePlayBtn: () => <a href="https://play.google.com">Google Play</a>,
}));

jest.mock("./AppStoreBtn", () => ({
  AppStoreBtn: () => <a href="https://apps.apple.com">App Store</a>,
}));

test("keeps download actions at the top of each shared route hero", () => {
  render(
    <SitePageHero
      title="Existing page title"
      variant="tools"
      imageAlt="Existing page image"
    >
      <p>Existing page copy</p>
    </SitePageHero>
  );

  const heading = screen.getByRole("heading", { name: "Existing page title" });
  const actions = screen.getByLabelText("Download encurage");
  const copy = screen.getByText("Existing page copy");

  expect(heading.compareDocumentPosition(actions)).toBe(
    Node.DOCUMENT_POSITION_FOLLOWING
  );
  expect(actions.compareDocumentPosition(copy)).toBe(
    Node.DOCUMENT_POSITION_FOLLOWING
  );
  expect(screen.getByRole("img", { name: "Existing page image" })).toBeVisible();
});
