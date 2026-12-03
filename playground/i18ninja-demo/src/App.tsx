import { useState } from 'react'
import type { FormEvent } from 'react'
import { useTranslation } from 'react-i18next'
import './i18n'

const menu = [
  { name: 'Cappuccino', detail: 'Espresso with steamed milk', price: 4.5 },
  { name: 'Blueberry muffin', detail: 'Baked fresh every morning', price: 3.25 },
  { name: 'Iced matcha', detail: 'Ceremonial green tea over ice', price: 5.75 },
]

export default function App() {
  const { t, i18n } = useTranslation()
  const [orderCount, setOrderCount] = useState(0)
  const [hasError] = useState(false)
  const languages = [
    { code: 'en-US', label: 'English' },
    { code: 'pt-BR', label: 'Português' },
    { code: 'es-ES', label: 'Español' },
  ]
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)
  const [showAllergens, setShowAllergens] = useState(false)
  const recentOrders = [
    { id: '#1048', date: new Date('2026-11-28T09:30:00'), status: 'Ready', total: 9.75 },
    { id: '#1047', date: new Date('2026-11-27T14:05:00'), status: 'Preparing', total: 12.5 },
  ]

  function handleSubscribe(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (email.includes('@')) setSubscribed(true)
  }

  return (
    <main className="page">
      <header className="topbar">
        <a className="brand" href="#home">☕ Locale Café</a>
        <nav aria-label="Main navigation">
          <a href="#menu">Menu</a>
          <a href="#about">Our story</a>
          <a href="#orders">Recent orders</a>
        </nav>
        <select
          aria-label="Language"
          value={i18n.language}
          onChange={(event) => i18n.changeLanguage(event.target.value)}
        >
          {languages.map((language) => (
            <option key={language.code} value={language.code}>{language.label}</option>
          ))}
        </select>
      </header>

      <section className="hero">
        <div>
          <p className="eyebrow">A LITTLE JOY, EVERY DAY</p>
          <h1>{t('cafe.welcome', { name: 'Alex' })}</h1>
          <p>{t('cafe.overviewDescription')}</p>
          <button>{t('cafe.viewMenu')}</button>
          <p className="hours">{t('common.openTodayHours')}</p>
        </div>
        <div className="hero-art" role="img" aria-label="Coffee and pastries">🥐</div>
      </section>

      <section className="notice" aria-live="polite">
        <strong>{t('common.holidayHours')}</strong>
        <p>{t('common.holidayHoursDescription')}</p>
        <button className="text-button">{t('common.learnMore')}</button>
      </section>

      {hasError && <p className="error">{t('errors.generic')}</p>}

      <section className="menu-section" id="menu">
        <div className="section-heading">
          <div>
            <p className="eyebrow">MADE WITH CARE</p>
            <h2>{t('cafe.popularThisWeek')}</h2>
          </div>
          <a href="#menu">See everything →</a>
        </div>
        <div className="cards">
          {menu.map((item, index) => (
            <article className="card" key={item.name}>
              <div className={`food food-${index}`} aria-hidden="true">{['☕', '🧁', '🍵'][index]}</div>
              <div className="card-body">
                <h3>{item.name}</h3>
                <p>{item.detail}</p>
                <div className="card-footer">
                  <strong>${item.price.toFixed(2)}</strong>
                  <button className="small-button" onClick={() => setOrderCount(orderCount + 1)}>
                    {t('cafe.addToOrder')}
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
        <div className="allergen-toggle">
          <label>
            <input type="checkbox" checked={showAllergens} onChange={(event) => setShowAllergens(event.target.checked)} />
            {t('common.allergenInformation')}
          </label>
          {showAllergens && <p>{t('common.allergenDescription')}</p>}
        </div>
      </section>

      <section className="orders" id="orders">
        <div className="section-heading">
          <div><p className="eyebrow">YOUR ACCOUNT</p><h2>{t('common.recentOrders')}</h2></div>
          <a href="#orders">{t('common.viewOrderHistory')} →</a>
        </div>
        {recentOrders.length ? (
          <table>
            <thead><tr><th scope="col">Order</th><th scope="col">{t('common.orderDate')}</th><th scope="col">{t('common.orderStatus')}</th><th scope="col">{t('common.orderTotal')}</th></tr></thead>
            <tbody>{recentOrders.map((order) => (
              <tr key={order.id}><th scope="row">{order.id}</th><td>{order.date.toLocaleDateString()}</td><td><span className="status">{order.status}</span></td><td>${order.total.toFixed(2)}</td></tr>
            ))}</tbody>
          </table>
        ) : <p className="empty-state">{t('common.noRecentOrders')}</p>}
      </section>

      <section className="newsletter">
        <div><p className="eyebrow">A NOTE FROM US</p><h2>{t('common.newsletterTitle')}</h2><p>{t('common.newsletterDescription')}</p></div>
        {subscribed ? <p role="status">{t('common.newsletterSuccess')}</p> : (
          <form onSubmit={handleSubscribe}>
            <label htmlFor="newsletter-email">{t('common.emailAddress')}</label>
            <div className="form-row"><input id="newsletter-email" type="email" required value={email} onChange={(event) => setEmail(event.target.value)} placeholder={t('common.newsletterPlaceholder')} /><button type="submit">{t('common.subscribe')}</button></div>
            <small>{t('common.newsletterConsent')}</small>
          </form>
        )}
      </section>

      <section className="message-preview">
        <div className="section-heading">
          <div><p className="eyebrow">TRANSLATION FIXTURE</p><h2>{t('common.orderUpdates')}</h2></div>
          <span>{t('checkout.orderPlaced')}</span>
        </div>
        <p>{t('checkout.orderPlacedDescription')}</p>
        <div className="message-columns">
          <div><h3>{t('common.activityHistory')}</h3><ul>
            <li>{t('logs.itemAdded.withName', { item: 'Cappuccino' })}</li>
            <li>{t('logs.quantityChanged.withName', { item: 'Blueberry muffin' })}</li>
            <li>{t('logs.couponApplied.withCode', { code: 'WEEKEND' })}</li>
          </ul></div>
          <div><h3>Example errors</h3><ul>
            <li>{t('errors.paymentDeclined')}</li>
            <li>{t('errors.itemUnavailable', { item: 'Iced matcha' })}</li>
            <li>{t('errors.connectionLost')}</li>
          </ul></div>
        </div>
      </section>

      <footer>
        {orderCount > 0 ? t('cafe.orderCount', { count: orderCount }) : t('cafe.noOrders')}
        <span>{t('common.copyright')} <a href="#privacy">{t('common.privacyPolicy')}</a></span>
      </footer>
    </main>
  )
}
