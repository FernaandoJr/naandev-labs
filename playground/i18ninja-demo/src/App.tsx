import { useState } from "react";
import { useTranslation } from "react-i18next";
import { LanguageBar } from "./components/LanguageBar";
import { Storefront } from "./components/Storefront";
import { CheckoutView } from "./components/CheckoutView";
import { AccountView } from "./components/AccountView";
import { OperationsView } from "./components/OperationsView";
import { menu, type MenuItem } from "./data/catalog";
import "./i18n";

type View = "shop" | "checkout" | "orders" | "operations";

export default function App() {
  const { t } = useTranslation();
  const [view, setView] = useState<View>("shop");
  const [cart, setCart] = useState<MenuItem[]>([]);
  const [subscribed, setSubscribed] = useState(false);
  const [email, setEmail] = useState("");

  function addToCart(item: MenuItem) {
    setCart((items) => [...items, item]);
  }
  function completeOrder() {
    setCart([]);
    setView("orders");
  }

  return (
    <main className="page">
      <LanguageBar
        currentView={view}
        onNavigate={(nextView) => setView(nextView as View)}
      />
      {view === "shop" && (
        <Storefront
          menu={menu}
          orderCount={cart.length}
          onAdd={addToCart}
          onCheckout={() => setView("checkout")}
        />
      )}
      {view === "checkout" && (
        <CheckoutView
          selectedItems={cart}
          onBack={() => setView("shop")}
          onComplete={completeOrder}
        />
      )}
      {view === "orders" && <AccountView />}
      {view === "operations" && <OperationsView />}
      <section className="newsletter">
        <div>
          <p className="eyebrow">A NOTE FROM US</p>
          <h2>{t("common.newsletterTitle")}</h2>
          <p>{t("common.newsletterDescription")}</p>
        </div>
        {subscribed ? (
          <p role="status">{t("common.newsletterSuccess")}</p>
        ) : (
          <form
            onSubmit={(event) => {
              event.preventDefault();
              if (email.includes("@")) setSubscribed(true);
            }}
          >
            <label htmlFor="newsletter-email">{t("common.emailAddress")}</label>
            <div className="form-row">
              <input
                id="newsletter-email"
                type="email"
                required
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder={t("common.newsletterPlaceholder")}
              />
              <button type="submit">{t("common.subscribe")}</button>
            </div>
            <small>{t("common.newsletterConsent")}</small>
          </form>
        )}
      </section>
      <footer>
        {cart.length > 0
          ? t("cafe.orderCount", { count: cart.length })
          : t("cafe.noOrders")}
        <span>
          {t("common.copyright")}{" "}
          <a href="#privacy">{t("common.privacyPolicy")}</a>
        </span>
      </footer>
    </main>
  );
}
