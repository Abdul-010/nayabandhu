import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { I18nProvider, useI18n } from "@/lib/i18n";

function LanguageProbe() {
  const { setLanguage, t } = useI18n();
  return (
    <>
      <button onClick={() => setLanguage("Kannada")}>Kannada</button>
      <p>{t("Know your rights.")}</p>
    </>
  );
}

describe("immediate language changes", () => {
  it("renders bundled Kannada text on the same interaction without waiting for translation requests", () => {
    render(
      <I18nProvider>
        <LanguageProbe />
      </I18nProvider>,
    );

    fireEvent.click(screen.getByRole("button", { name: "Kannada" }));

    expect(screen.getByText("ನಿಮ್ಮ ಹಕ್ಕುಗಳನ್ನು ತಿಳಿಯಿರಿ.")).toBeInTheDocument();
  });
});