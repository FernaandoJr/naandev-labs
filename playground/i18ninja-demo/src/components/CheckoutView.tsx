import { useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import type { MenuItem } from "../data/catalog";

type CheckoutViewProps = {
  selectedItems: MenuItem[];
  onBack: () => void;
  onComplete: () => void;
};

export function CheckoutView({
  selectedItems,
  onBack,
  onComplete,
}: CheckoutViewProps) {
  const { t, i18n } = useTranslation();
  const [paymentError, setPaymentError] = useState(false);
  const subtotal = useMemo(
    () => selectedItems.reduce((sum, item) => sum + item.price, 0),
    [selectedItems],
  );
  const tax = subtotal * 0.0825;
  const total = subtotal + tax;
  const currency = new Intl.NumberFormat(i18n.language, {
    style: "currency",
    currency: i18n.language === "pt-BR" ? "BRL" : "USD",
  });

  return (
    <section className="checkout-page">
      <button className="back-link" onClick={onBack}>
        ← {t("common.backToMenu")}
      </button>
      <div className="checkout-layout">
        <div>
          <p className="eyebrow">CHECKOUT</p>
          <h1>{t("checkout.title")}</h1>
          <div className="checkout-step">
            <span>1</span>
            <div>
              <h2>{t("checkout.pickupTitle")}</h2>
              <p>{t("checkout.pickupDescription")}</p>
              <div className="pickup-options">
                <button className="pickup-option active">
                  <strong>Today, 10:30 AM</strong>
                  <small>Ready in about 15 minutes</small>
                </button>
                <button className="pickup-option">
                  <strong>Schedule for later</strong>
                  <small>Choose a date and time</small>
                </button>
              </div>
            </div>
          </div>
          <div className="checkout-step">
            <span>2</span>
            <div>
              <h2>{t("checkout.paymentTitle")}</h2>
              <p>{t("checkout.paymentDescription")}</p>
              <label className="field-label">
                Card number
                <input placeholder="4242 4242 4242 4242" />
              </label>
              <div className="field-grid">
                <label className="field-label">
                  Expiry
                  <input placeholder="MM / YY" />
                </label>
                <label className="field-label">
                  CVC
                  <input placeholder="123" />
                </label>
              </div>
              {paymentError && (
                <p className="error">{t("errors.paymentDeclined")}</p>
              )}
            </div>
          </div>
          <button
            className="place-order"
            onClick={() => {
              if (selectedItems.length === 0) setPaymentError(true);
              else onComplete();
            }}
          >
            {t("checkout.placeOrder")} · {currency.format(total)}
          </button>
        </div>
        <aside className="order-summary">
          <h2>{t("checkout.yourOrder")}</h2>
          {selectedItems.length === 0 ? (
            <p className="empty-state">{t("cafe.noOrders")}</p>
          ) : (
            selectedItems.map((item) => (
              <div className="summary-line" key={item.id}>
                <span>
                  {item.emoji} {t(item.nameKey)}
                </span>
                <strong>{currency.format(item.price)}</strong>
              </div>
            ))
          )}
          <div className="summary-total">
            <span>{t("common.subtotal")}</span>
            <strong>{currency.format(subtotal)}</strong>
            <span>{t("common.tax")}</span>
            <strong>{currency.format(tax)}</strong>
            <span>{t("common.total")}</span>
            <strong>{currency.format(total)}</strong>
          </div>
        </aside>
      </div>
    </section>
  );
}
