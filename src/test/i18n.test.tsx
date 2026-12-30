import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { I18nProvider, useI18n } from "@/lib/i18n";

function LanguageProbe() {
  const { setLanguage, t } = useI18n();
  return (
    <>
      <button onClick={() => setLanguage("Kannada")}>Kannada</button>
      <button onClick={() => setLanguage("Hindi")}>Hindi</button>
      <button onClick={() => setLanguage("Tamil")}>Tamil</button>
      <button onClick={() => setLanguage("Telugu")}>Telugu</button>
      <button onClick={() => setLanguage("Malayalam")}>Malayalam</button>
      <p>{t("Know your rights.")}</p>
    </>
  );
}

describe("immediate language changes", () => {
  it("renders bundled text for every supported language on the same interaction without waiting for translation requests", () => {
    render(
      <I18nProvider>
        <LanguageProbe />
      </I18nProvider>,
    );

    const translations = [
      ["Kannada", "ನಿಮ್ಮ ಹಕ್ಕುಗಳನ್ನು ತಿಳಿಯಿರಿ."],
      ["Hindi", "अपने अधिकार जानें।"],
      ["Tamil", "உங்கள் உரிமைகளை அறியுங்கள்."],
      ["Telugu", "మీ హక్కులను తెలుసుకోండి."],
      ["Malayalam", "നിങ്ങളുടെ അവകാശങ്ങൾ അറിയുക."],
    ] as const;

    for (const [language, translatedText] of translations) {
      fireEvent.click(screen.getByRole("button", { name: language }));
      expect(screen.getByText(translatedText)).toBeInTheDocument();
    }
  });
});