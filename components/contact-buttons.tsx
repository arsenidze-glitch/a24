import { siteConfig } from '@/lib/site'

export function ContactButtons() {
  return <div className="contact-box">
    <p className="contact-box-title">Є запитання? Напишіть нам у:</p>
    <div className="contact-box-buttons">
      <a className="messenger-button is-telegram" href={siteConfig.telegram} target="_blank" rel="noopener noreferrer"><span className="messenger-icon" style={{ '--icon': 'url(/icons/telegram.svg)' } as React.CSSProperties} aria-hidden="true" /> Telegram</a>
      <a className="messenger-button is-viber" href={siteConfig.viber}><span className="messenger-icon" style={{ '--icon': 'url(/icons/viber.svg)' } as React.CSSProperties} aria-hidden="true" /> Viber</a>
    </div>
    <p className="contact-box-phone">Або зателефонуйте: <a href={siteConfig.phoneHref}>{siteConfig.phone}</a></p>
  </div>
}
