import { useTranslation } from "react-i18next";
import { recentOrders } from "../data/catalog";

export function AccountView() {
  const { t, i18n } = useTranslation();
  const dateFormatter = new Intl.DateTimeFormat(i18n.language, {
    dateStyle: "medium",
  });
  const currencyFormatter = new Intl.NumberFormat(i18n.language, {
    style: "currency",
    currency: i18n.language === "pt-BR" ? "BRL" : "USD",
  });

  return (
    <section className="account-page">
      <div className="account-heading">
        <div>
          <p className="eyebrow">YOUR ACCOUNT</p>
          <h1>{t("account.title", { name: "Alex" })}</h1>
          <p>{t("account.description")}</p>
        </div>
        <div className="account-avatar">AM</div>
      </div>
      <div className="account-grid">
        <section className="orders" id="orders">
          <div className="section-heading">
            <div>
              <h2>{t("common.recentOrders")}</h2>
              <p className="section-description">
                {t("account.ordersDescription")}
              </p>
            </div>
            <button className="text-button">
              {t("common.viewOrderHistory")} →
            </button>
          </div>
          <table>
            <thead>
              <tr>
                <th scope="col">{t("common.orderNumberLabel")}</th>
                <th scope="col">{t("common.orderDate")}</th>
                <th scope="col">{t("common.orderStatus")}</th>
                <th scope="col">{t("common.orderTotal")}</th>
              </tr>
            </thead>
            <tbody>
              {recentOrders.map((order) => (
                <tr key={order.id}>
                  <th scope="row">
                    {order.id}
                    <small>
                      {t("common.itemCount", { count: order.items })}
                    </small>
                  </th>
                  <td>{dateFormatter.format(new Date(order.date))}</td>
                  <td>
                    <span className={`status status-${order.status}`}>
                      {t(
                        `common.status${order.status.charAt(0).toUpperCase() + order.status.slice(1)}`,
                      )}
                    </span>
                  </td>
                  <td>{currencyFormatter.format(order.total)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
        <aside className="account-card">
          <p className="eyebrow">REWARDS</p>
          <h2>{t("account.rewardsTitle")}</h2>
          <strong className="points">1,280</strong>
          <p>{t("account.rewardsDescription")}</p>
          <div className="progress">
            <i style={{ width: "72%" }} />
          </div>
          <small>{t("account.pointsToNext", { count: 220 })}</small>
          <button>{t("account.redeem")}</button>
        </aside>
      </div>
    </section>
  );
}
