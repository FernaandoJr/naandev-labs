import { useTranslation } from "react-i18next";
import { supportTickets } from "../data/catalog";

export function OperationsView() {
  const { t } = useTranslation();
  return (
    <section className="operations-page">
      <div className="account-heading">
        <div>
          <p className="eyebrow">STAFF CONSOLE</p>
          <h1>{t("operations.title")}</h1>
          <p>{t("operations.description")}</p>
        </div>
        <button className="button">{t("operations.exportReport")}</button>
      </div>
      <div className="ops-kpis">
        <div>
          <span>{t("operations.openTickets")}</span>
          <strong>12</strong>
          <small>↑ 3 from yesterday</small>
        </div>
        <div>
          <span>{t("operations.avgResponse")}</span>
          <strong>18m</strong>
          <small>↓ 6m this week</small>
        </div>
        <div>
          <span>{t("operations.languagesActive")}</span>
          <strong>4</strong>
          <small>1 needs catalog review</small>
        </div>
      </div>
      <section className="ticket-panel">
        <div className="section-heading">
          <div>
            <h2>{t("operations.ticketQueue")}</h2>
            <p className="section-description">
              {t("operations.ticketDescription")}
            </p>
          </div>
          <button className="text-button">{t("operations.viewAll")} →</button>
        </div>
        <table>
          <thead>
            <tr>
              <th>{t("operations.ticket")}</th>
              <th>{t("operations.customer")}</th>
              <th>{t("operations.priority")}</th>
              <th>{t("operations.status")}</th>
              <th>{t("operations.assignee")}</th>
            </tr>
          </thead>
          <tbody>
            {supportTickets.map((ticket) => (
              <tr key={ticket.id}>
                <th scope="row">
                  {ticket.id}
                  <small>{ticket.subject}</small>
                </th>
                <td>{ticket.customer}</td>
                <td>
                  <span
                    className={`priority priority-${ticket.priority.toLowerCase()}`}
                  >
                    {ticket.priority}
                  </span>
                </td>
                <td>
                  <span className="status">{ticket.status}</span>
                </td>
                <td>
                  <span className="assignee">
                    {ticket.status === "Resolved" ? "LM" : "Unassigned"}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
      <div className="translation-alert">
        <span className="alert-icon">!</span>
        <div>
          <strong>{t("operations.translationAlertTitle")}</strong>
          <p>{t("operations.translationAlertDescription")}</p>
        </div>
        <button className="text-button">{t("operations.reviewCatalog")}</button>
      </div>
    </section>
  );
}
