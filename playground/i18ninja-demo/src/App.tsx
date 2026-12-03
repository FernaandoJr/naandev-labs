import { useState } from 'react'
import type { FormEvent } from 'react'
import { useTranslation } from 'react-i18next'
import { defaultLanguage, languages } from './i18n'

const menu = [
  { name: 'cappuccino', detail: 'espressoWithSteamedMilk', price: 4.5, icon: '☕' },
  { name: 'blueberryMuffin', detail: 'bakedEveryMorning', price: 3.25, icon: '🧁' },
  { name: 'icedMatcha', detail: 'ceremonialMatchaOverIce', price: 5.75, icon: '🍵' },
] as const

const recentOrders = [
  { id: '1048', date: new Date('2026-11-28'), status: 'orderReady', total: 9.75 },
  { id: '1047', date: new Date('2026-11-27'), status: 'orderPreparing', total: 12.5 },
] as const

const openingTime = new Date('2026-01-01T07:00:00Z')
const closingTime = new Date('2026-01-01T18:00:00Z')
const earlyCloseDate = new Date('2026-12-24')
const closedDate = new Date('2026-12-25')

export default function App() {
  const { t, i18n } = useTranslation()
  const [orderCount, setOrderCount] = useState(0)
  const [hasError] = useState(false)
  const [emailInvalid, setEmailInvalid] = useState(false)
  const [subscribed, setSubscribed] = useState(false)
  const [showAllergens, setShowAllergens] = useState(false)
  const locale = i18n.resolvedLanguage ?? defaultLanguage
  const currency = new Intl.NumberFormat(locale, { style: 'currency', currency: 'USD' })
  const date = new Intl.DateTimeFormat(locale, { year: 'numeric', month: 'numeric', day: 'numeric', timeZone: 'UTC' })
  const holiday = new Intl.DateTimeFormat(locale, { month: 'long', day: 'numeric', timeZone: 'UTC' })
  const time = new Intl.DateTimeFormat(locale, { hour: 'numeric', minute: '2-digit', timeZone: 'UTC' })
  const number = new Intl.NumberFormat(locale)
  const orderCountKey = new Intl.PluralRules(locale).select(orderCount) === 'one'
    ? 'oneItemInOrder'
    : 'itemsInOrder'

  function handleSubscribe(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const valid = event.currentTarget.checkValidity()
    setEmailInvalid(!valid)
    if (valid) setSubscribed(true)
  }

  return (
    <main className="page" id="home">
      <header className="topbar">
        <a className="brand" href="#home"><span aria-hidden="true">☕</span> {t('cafeName')}</a>
        <nav aria-label={t('mainNavigation')}>
          <a href="#menu">{t('menu')}</a>
          <a href="#about">{t('ourStory')}</a>
          <a href="#orders">{t('recentOrders')}</a>
        </nav>
        <select
          aria-label={t('language')}
          value={locale}
          onChange={(event) => i18n.changeLanguage(event.target.value)}
        >
          {languages.map((language) => (
            <option key={language.code} value={language.code} lang={language.code}>{t(language.labelKey)}</option>
          ))}
        </select>
      </header>

      <section className="hero">
        <div>
          <p className="eyebrow">{t('dailyJoy')}</p>
          <h1>{t('welcomeBack', { name: 'Alex' })}</h1>
          <p>{t('keepCafeRunning')}</p>
          <button>{t('viewMenu')}</button>
          <p className="hours">{t('openTodayHours', { openingHours: time.formatRange(openingTime, closingTime) })}</p>
        </div>
        <div className="hero-art" role="img" aria-label={t('coffeeAndPastries')}>🥐</div>
      </section>

      <section className="notice" aria-live="polite">
        <strong>{t('holidayHours')}</strong>
        <p>{t('holidayClosures', { earlyCloseDate: holiday.format(earlyCloseDate), closedDate: holiday.format(closedDate) })}</p>
        <button className="text-button">{t('learnMore')}</button>
      </section>

      {hasError && <p className="error">{t('orderPlacementFailed')}</p>}

      <section className="menu-section" id="menu">
        <div className="section-heading">
          <div>
            <p className="eyebrow">{t('madeWithCare')}</p>
            <h2>{t('popularThisWeek')}</h2>
          </div>
          <a href="#menu">{t('seeEverything')} <span aria-hidden="true">→</span></a>
        </div>
        <div className="cards">
          {menu.map((item, index) => (
            <article className="card" key={item.name}>
              <div className={`food food-${index}`} aria-hidden="true">{item.icon}</div>
              <div className="card-body">
                <h3>{t(item.name)}</h3>
                <p>{t(item.detail)}</p>
                <div className="card-footer">
                  <strong>{currency.format(item.price)}</strong>
                  <button className="small-button" onClick={() => setOrderCount((count) => count + 1)}>
                    {t('addToOrder')}
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
        <div className="allergen-toggle">
          <label>
            <input type="checkbox" checked={showAllergens} onChange={(event) => setShowAllergens(event.target.checked)} />
            {t('showAllergenInformation')}
          </label>
          {showAllergens && <p>{t('allergenNotice')}</p>}
        </div>
      </section>

      <section className="orders" id="orders">
        <div className="section-heading">
          <div><p className="eyebrow">{t('yourAccount')}</p><h2>{t('recentOrders')}</h2></div>
          <a href="#orders">{t('viewOrderHistory')} <span aria-hidden="true">→</span></a>
        </div>
        {recentOrders.length ? (
          <table>
            <thead><tr><th scope="col">{t('order')}</th><th scope="col">{t('orderDate')}</th><th scope="col">{t('status')}</th><th scope="col">{t('total')}</th></tr></thead>
            <tbody>{recentOrders.map((order) => (
              <tr key={order.id}><th scope="row">#{order.id}</th><td>{date.format(order.date)}</td><td><span className="status">{t(order.status)}</span></td><td>{currency.format(order.total)}</td></tr>
            ))}</tbody>
          </table>
        ) : <p className="empty-state">{t('noRecentOrders')}</p>}
      </section>

      <section className="newsletter">
        <div><p className="eyebrow">{t('noteFromUs')}</p><h2>{t('goodThingsOccasionally')}</h2><p>{t('seasonalSpecialsAndNews')}</p></div>
        {subscribed ? <p role="status">{t('subscriptionConfirmed')}</p> : (
          <form noValidate onSubmit={handleSubscribe}>
            <label htmlFor="newsletter-email">{t('emailAddress')}</label>
            <div className="form-row">
              <input
                id="newsletter-email"
                type="email"
                required
                autoComplete="email"
                onChange={() => setEmailInvalid(false)}
                placeholder={t('exampleEmailAddress')}
                aria-invalid={emailInvalid || undefined}
                aria-describedby={emailInvalid ? 'newsletter-email-error' : undefined}
              />
              <button type="submit">{t('subscribe')}</button>
            </div>
            {emailInvalid && <p id="newsletter-email-error" className="error" role="alert">{t('enterValidEmail')}</p>}
            <small>{t('subscriptionConsent')}</small>
          </form>
        )}
      </section>

      <section className="message-preview">
        <div className="section-heading">
          <div><p className="eyebrow">{t('translationFixture')}</p><h2>{t('orderUpdates')}</h2></div>
          <span>{t('orderPlaced')}</span>
        </div>
        <p>{t('kitchenReceivedOrder')}</p>
        <div className="message-columns">
          <div><h3>{t('activityHistory')}</h3><ul>
            <li>{t('itemAddedToOrder', { item: t('cappuccino') })}</li>
            <li>{t('itemQuantityChanged', { item: t('blueberryMuffin') })}</li>
            <li>{t('couponApplied', { code: 'WEEKEND' })}</li>
          </ul></div>
          <div><h3>{t('exampleErrors')}</h3><ul>
            <li>{t('paymentDeclined')}</li>
            <li>{t('itemUnavailable', { item: t('icedMatcha') })}</li>
            <li>{t('orderUpdateFailed')}</li>
          </ul></div>
        </div>
      </section>

      <footer>
        <span aria-live="polite">{orderCount > 0 ? t(orderCountKey, { count: number.format(orderCount) }) : t('noOrders')}</span>
        <span>{t('copyrightNotice', { year: 2026, cafeName: t('cafeName') })} <a href="#privacy">{t('privacyPolicy')}</a></span>
      </footer>
    </main>
  )
}
