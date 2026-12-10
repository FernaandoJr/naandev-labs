import type { ChangeEvent } from "react";
import { useTranslation } from "react-i18next";

type LanguageBarProps = {
  onNavigate: (view: string) => void;
  currentView: string;
};

export function LanguageBar({ onNavigate, currentView }: LanguageBarProps) {
  const { i18n, t } = useTranslation();
  const languages = [
    { code: "en-US", label: "English" },
    { code: "pt-BR", label: "Português" },
    { code: "es-ES", label: "Español" },
    { code: "fr-FR", label: "Français" },
  ];

  function changeLanguage(event: ChangeEvent<HTMLSelectElement>) {
    void i18n.changeLanguage(event.target.value);
  }

  return (
    <header className="topbar">
      <button className="brand brand-button" onClick={() => onNavigate("shop")}>
        ☕ Locale Café
      </button>
      <nav aria-label={t("common.mainNavigation")}>
        <button
          className={currentView === "shop" ? "active" : ""}
          onClick={() => onNavigate("shop")}
        >
          {t("common.menu")}
        </button>
        <button
          className={currentView === "orders" ? "active" : ""}
          onClick={() => onNavigate("orders")}
        >
          {t("common.recentOrders")}
        </button>
        <button
          className={currentView === "operations" ? "active" : ""}
          onClick={() => onNavigate("operations")}
        >
          Operations
        </button>
      </nav>
      <div className="language-controls">
        <span className="locale-badge">
          {i18n.resolvedLanguage ?? i18n.language}
        </span>
        <select
          aria-label={t("common.language")}
          value={i18n.resolvedLanguage ?? i18n.language}
          onChange={changeLanguage}
        >
          {languages.map((language) => (
            <option key={language.code} value={language.code}>
              {language.label}
            </option>
          ))}
        </select>
      </div>
    </header>
  );
}
