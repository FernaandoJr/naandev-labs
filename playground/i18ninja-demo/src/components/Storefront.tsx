import { useState } from "react";
import { useTranslation } from "react-i18next";
import type { MenuItem } from "../data/catalog";

type StorefrontProps = {
  menu: MenuItem[];
  orderCount: number;
  onAdd: (item: MenuItem) => void;
  onCheckout: () => void;
};

export function Storefront({
  menu,
  orderCount,
  onAdd,
  onCheckout,
}: StorefrontProps) {
  const { t } = useTranslation();
  const [showAllergens, setShowAllergens] = useState(false);
  const popular = menu.filter((item) => item.popular);

  return (
    <>
      <section className="hero">
        <div>
          <p className="eyebrow">A LITTLE JOY, EVERY DAY</p>
          <h1>{t("cafe.welcome", { name: "Alex" })}</h1>
          <p>{t("cafe.overviewDescription")}</p>
          <div className="hero-actions">
            <button
              onClick={() =>
                document
                  .getElementById("menu")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
            >
              {t("cafe.viewMenu")}
            </button>
            {orderCount > 0 && (
              <button className="secondary-button" onClick={onCheckout}>
                {t("checkout.goToCheckout")} ({orderCount})
              </button>
            )}
          </div>
          <p className="hours">{t("common.openTodayHours")}</p>
        </div>
        <div className="hero-art" role="img" aria-label="Coffee and pastries">
          🥐
        </div>
      </section>
      <section className="notice" aria-live="polite">
        <strong>{t("common.holidayHours")}</strong>
        <p>{t("common.holidayHoursDescription")}</p>
        <button className="text-button">{t("common.learnMore")}</button>
      </section>
      <section className="menu-section" id="menu">
        <div className="section-heading">
          <div>
            <p className="eyebrow">MADE WITH CARE</p>
            <h2>{t("cafe.popularThisWeek")}</h2>
            <p className="section-description">
              {t("cafe.popularDescription")}
            </p>
          </div>
          <span className="menu-count">{menu.length} items</span>
        </div>
        <div className="category-row">
          <button className="category active">{t("menu.allItems")}</button>
          <button className="category">{t("menu.drinks")}</button>
          <button className="category">{t("menu.bakery")}</button>
          <button className="category">Seasonal</button>
        </div>
        <div className="cards">
          {popular.map((item, index) => (
            <article className="card" key={item.id}>
              <div className={`food food-${index}`}>{item.emoji}</div>
              <div className="card-body">
                <span className="card-category">{t(item.categoryKey)}</span>
                <h3>{t(item.nameKey)}</h3>
                <p>{t(item.detailKey)}</p>
                <div className="card-footer">
                  <strong>
                    {t("common.price", { amount: item.price.toFixed(2) })}
                  </strong>
                  <button className="small-button" onClick={() => onAdd(item)}>
                    {t("cafe.addToOrder")}
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
        <div className="allergen-toggle">
          <label>
            <input
              type="checkbox"
              checked={showAllergens}
              onChange={(event) => setShowAllergens(event.target.checked)}
            />
            {t("common.allergenInformation")}
          </label>
          {showAllergens && <p>{t("common.allergenDescription")}</p>}
        </div>
      </section>
    </>
  );
}
