'use client'

import { useEffect, useState } from 'react'
import { Anchor, ArrowDown, ArrowRight, ChevronLeft, ChevronRight, Mail, Menu, MessageCircle, Minus, Phone, Plus, Waves, X } from 'lucide-react'
import { LanguageProvider, LanguageSwitcher, useLanguage } from '@/lib/i18n'

const serviceImages = [
  ['/images/services/base-nautique-ponton.jpg', '/images/services/renflouage-ponton-parachutes.jpg'],
  ['/images/services/renflouage-bateau-immerge.jpg', '/images/services/renflouage-bateau-vue.jpg', '/images/services/renflouage-plongeur-sac.jpg', '/images/services/renflouage-plongeur-orange.jpg', '/images/services/renflouage-bouees-3t.jpg'],
]

const partners = [
  { name: 'Marsa Maroc', logo: '/images/clients/marsa-maroc.png' },
  { name: 'Somagec', logo: '/images/clients/somagec.png' },
  { name: 'Samir Group', logo: '/images/clients/samir.png' },
  { name: 'ANP - Agence Nationale des Ports', logo: '/images/clients/anp.png' },
]

const heroVideo = '/videos/hero-accueil.mp4'
const heroPhoto = '/images/services/renflouage-ponton-parachutes.jpg'
const aboutImage = heroPhoto

const contact = { phone: '[Numéro à compléter]', email: 'imanezahri4@gmail.com', location: '[Localisation à compléter]', availability: '[Disponibilité à compléter]' }
const socialLinks = { instagram: '', facebook: '', linkedin: '', whatsapp: '' }

function Logo({ large = false }: { large?: boolean }) {
  const { t } = useLanguage()
  return (
    <a href="#accueil" className="inline-flex shrink-0 items-center gap-2.5" aria-label={t.nav.logoHome}>
      {large ? (
        <img src="/logo-protrasub.png?v=2" alt="PROTRASUB" className="h-24 w-auto" />
      ) : (
        <>
          <img src="/logo-protrasub.png?v=2" alt="" className="h-10 w-auto sm:h-11" />
          <span className="text-sm font-bold tracking-[0.16em] text-[#203068] sm:text-base">
            PROTRA<span className="text-[#e02038]">SUB</span>
          </span>
        </>
      )}
    </a>
  )
}

function Navbar() {
  const [open, setOpen] = useState(false)
  const { t } = useLanguage()
  return (
    <header className="site-nav">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-6 lg:px-10">
        <Logo />
        <nav className="nav-links hidden items-center gap-10 md:flex">
          <a href="#accueil">{t.nav.home}</a>
          <a href="#a-propos">{t.nav.about}</a>
          <a href="#services">{t.nav.services}</a>
          <a href="#projets">{t.nav.projects}</a>
          <a href="#collaborateurs">{t.nav.partners}</a>
          <a href="#contact">{t.nav.contact}</a>
        </nav>
        <div className="hidden items-center gap-3 md:flex">
          <LanguageSwitcher />
          <a className="nav-cta" href="#contact">{t.nav.cta} <ArrowRight size={15} /></a>
        </div>
        <button className="text-[#071c2c] md:hidden" onClick={() => setOpen(!open)} aria-label={open ? t.nav.closeMenu : t.nav.openMenu}>
          {open ? <X /> : <Menu />}
        </button>
      </div>
      {open && (
        <nav className="mobile-menu flex flex-col gap-5 px-6 pb-6 md:hidden">
          <LanguageSwitcher />
          <a href="#a-propos" onClick={() => setOpen(false)}>{t.nav.about}</a>
          <a href="#services" onClick={() => setOpen(false)}>{t.nav.services}</a>
          <a href="#projets" onClick={() => setOpen(false)}>{t.nav.projects}</a>
          <a href="#collaborateurs" onClick={() => setOpen(false)}>{t.nav.partners}</a>
          <a href="#contact" onClick={() => setOpen(false)}>{t.nav.contact}</a>
          <a className="nav-cta w-fit" href="#contact" onClick={() => setOpen(false)}>{t.nav.cta} <ArrowRight size={15} /></a>
        </nav>
      )}
    </header>
  )
}

function HeroBackground() {
  const [videoFailed, setVideoFailed] = useState(false)
  return (
    <div className="absolute inset-0" aria-hidden="true">
      <img src={heroPhoto} alt="" className="absolute inset-0 h-full w-full object-cover" />
      {!videoFailed && (
        <video
          src={heroVideo}
          poster={heroPhoto}
          className="absolute inset-0 h-full w-full object-cover"
          autoPlay
          muted
          playsInline
          loop
          preload="auto"
          onError={() => setVideoFailed(true)}
        />
      )}
    </div>
  )
}

function Hero() {
  const { t } = useLanguage()
  return (
    <section id="accueil" className="hero">
      <HeroBackground />
      <div className="hero-overlay" />
      <div className="relative z-10 mx-auto flex min-h-[90vh] max-w-7xl items-center justify-center px-6 pb-24 pt-32 text-center lg:px-10">
        <div className="mx-auto max-w-4xl">
          <p className="eyebrow fade-up">{t.hero.eyebrow}</p>
          <h1 className="mt-6 text-4xl font-bold leading-[1.06] tracking-tight text-white fade-up delay-1 sm:text-6xl lg:text-7xl">
            {t.hero.titleBefore}<br />{t.hero.titleAfter} <em>{t.hero.titleEm}</em>
          </h1>
          <p className="mx-auto mt-7 max-w-2xl text-base leading-7 text-white/80 fade-up delay-2 sm:text-lg">{t.hero.lead}</p>
          <div className="mt-10 flex flex-wrap justify-center gap-4 fade-up delay-3">
            <a className="button-primary" href="#services">{t.hero.discover} <ArrowDown size={16} /></a>
            <a className="button-ghost" href="#contact">{t.hero.contact} <ArrowRight size={16} /></a>
          </div>
        </div>
      </div>
      <div className="absolute bottom-7 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2 text-[10px] uppercase tracking-[0.25em] text-white/50">
        <span>{t.hero.explore}</span>
        <span className="h-10 w-px bg-white/40" />
      </div>
    </section>
  )
}

function About() {
  const { t } = useLanguage()
  return (
    <section id="a-propos" className="section-pad bg-white">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-6 lg:grid-cols-[1.05fr_.95fr] lg:gap-24 lg:px-10">
        <div className="about-image" style={{ backgroundImage: `linear-gradient(0deg, rgba(4,24,36,.62), transparent 50%), url('${aboutImage}')` }}>
          <div className="image-label"><Waves size={16} /> {t.about.imageLabel}</div>
        </div>
        <div>
          <p className="eyebrow dark-eyebrow">{t.about.eyebrow}</p>
          <h2 className="section-title mt-5">{t.about.titleBefore} <em>{t.about.titleEm}</em></h2>
          <p className="mt-7 text-base leading-8 text-slate-600">{t.about.body}</p>
          <div className="mt-9 grid gap-5 border-t border-slate-200 pt-7">
            {t.about.features.map((feature, i) => (
              <div className="feature" key={feature}>
                <span>0{i + 1}</span>
                <p>{feature}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function Offerings() {
  const { t } = useLanguage()
  return (
    <section id="services" className="section-pad bg-white">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="section-head">
          <p className="eyebrow dark-eyebrow">{t.offerings.eyebrow}</p>
          <h2 className="section-title mt-5">{t.offerings.titleBefore} <em>{t.offerings.titleEm}</em></h2>
          <p className="mt-5 text-base leading-7 text-slate-500">{t.offerings.lead}</p>
        </div>
        <div className="offerings-grid mt-14">
          {t.offerings.items.map((title, i) => (
            <a key={title} href="#contact" className="offering-card">
              <span className="offering-number">0{i + 1}</span>
              <h3>{title}</h3>
              <span className="offering-link">{t.expertise.quote} <ArrowRight size={14} /></span>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}

function ExpertiseCard({ index }: { index: number }) {
  const { t } = useLanguage()
  const service = t.expertise.items[index]
  const images = serviceImages[index]
  const [imageIndex, setImageIndex] = useState(0)
  return (
    <article className="service-card">
      <div className="service-image" style={{ backgroundImage: `url(${images[imageIndex]})` }}>
        <span className="service-number">{service.number}</span>
        <div className="carousel-controls">
          <button onClick={() => setImageIndex((imageIndex - 1 + images.length) % images.length)} aria-label={t.expertise.prevImage}><ChevronLeft size={17} /></button>
          <span>{imageIndex + 1} / {images.length}</span>
          <button onClick={() => setImageIndex((imageIndex + 1) % images.length)} aria-label={t.expertise.nextImage}><ChevronRight size={17} /></button>
        </div>
      </div>
      <div className="p-7 sm:p-9">
        <h3 className="text-2xl font-medium leading-tight text-slate-950">{service.title}</h3>
        <p className="mt-4 min-h-20 text-sm leading-7 text-slate-600">{service.description}</p>
        <div className="mt-7 flex items-center justify-between gap-4">
          <a href="#contact" className="service-link">{t.expertise.quote} <ArrowRight size={15} /></a>
          <span className="text-xs uppercase tracking-widest text-slate-400">{t.expertise.more}</span>
        </div>
      </div>
    </article>
  )
}

function Expertise() {
  const { t } = useLanguage()
  return (
    <section id="projets" className="section-pad services-bg">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="section-head">
          <p className="eyebrow dark-eyebrow">{t.expertise.eyebrow}</p>
          <h2 className="section-title mt-5">{t.expertise.titleBefore} <em>{t.expertise.titleEm}</em></h2>
          <p className="mt-5 text-base leading-7 text-slate-500">{t.expertise.lead}</p>
        </div>
        <div className="mt-14 grid gap-7 lg:grid-cols-2">
          <ExpertiseCard index={0} />
          <ExpertiseCard index={1} />
        </div>
      </div>
    </section>
  )
}

function Partners() {
  const { t } = useLanguage()
  const set = [...partners, ...partners, ...partners]
  return (
    <section id="collaborateurs" className="bg-white py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="mb-10 flex flex-col items-center text-center">
          <p className="eyebrow dark-eyebrow">{t.partners.eyebrow}</p>
          <h2 className="mt-4 text-2xl font-medium tracking-tight text-slate-900 sm:text-3xl">{t.partners.titleBefore} <em>{t.partners.titleEm}</em></h2>
        </div>
      </div>
      <div className="logo-marquee" aria-label={t.partners.aria}>
        <div className="logo-track">
          {[0, 1].map((copy) => (
            <div key={copy} className="flex" aria-hidden={copy === 1}>
              {set.map((p, i) => (
                <div key={`${copy}-${i}`} className="logo-item">
                  <img src={p.logo} alt={copy === 0 ? p.name : ''} loading="lazy" />
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function CTA() {
  const { t } = useLanguage()
  return (
    <section className="cta-section">
      <div className="cta-art" />
      <div className="relative z-10 mx-auto max-w-4xl px-6 text-center lg:px-10">
        <p className="eyebrow">{t.cta.eyebrow}</p>
        <h2 className="mt-5 text-4xl font-bold leading-tight text-white sm:text-5xl">{t.cta.titleBefore} <em>{t.cta.titleEm}</em></h2>
        <p className="mx-auto mt-6 max-w-lg text-base leading-7 text-white/70">{t.cta.lead}</p>
        <a href="#contact" className="button-primary mt-9">{t.cta.button} <ArrowRight size={16} /></a>
      </div>
    </section>
  )
}

function mailBold(text: string) {
  return Array.from(text).map((char) => {
    const code = char.codePointAt(0) ?? 0
    if (code >= 65 && code <= 90) return String.fromCodePoint(0x1D400 + code - 65)
    if (code >= 97 && code <= 122) return String.fromCodePoint(0x1D41A + code - 97)
    if (code >= 48 && code <= 57) return String.fromCodePoint(0x1D7CE + code - 48)
    return char
  }).join('')
}

function mailBlock(title: string, lines: string[]) {
  return [mailBold(title), '────────────────────────', ...lines].join('\n')
}

function Contact() {
  const { t } = useLanguage()
  const [sent, setSent] = useState(false)
  const [error, setError] = useState('')
  const services = t.offerings.items

  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    const name = String(data.get('name') || '').trim()
    const email = String(data.get('email') || '').trim()
    const company = String(data.get('company') || '').trim()
    const phone = String(data.get('phone') || '').trim()
    const service = String(data.get('service') || '').trim()
    const subject = String(data.get('subject') || '').trim()
    const message = String(data.get('message') || '').trim()
    if (!name || !email || !subject || !message) {
      setSent(false)
      setError(t.contact.requiredError)
      return
    }
    const words = name.split(/\s+/).filter(Boolean)
    const familyName = words.length > 1 ? words[words.length - 1] : name
    const givenName = words.length > 1 ? words.slice(0, -1).join(' ') : '—'
    const row = (label: string, value: string) => `${mailBold(label)} : ${value || '—'}`
    const mail = t.contact.mail
    const body = [
      mailBold('PROTRASUB'),
      mail.headline,
      mailBlock(mail.senderBlock, [
        row(mail.lastName, familyName),
        row(mail.firstName, givenName),
        row(mail.email, email),
        row(mail.phone, phone),
        row(mail.company, company),
      ]),
      mailBlock(mail.requestBlock, [
        row(mail.service, service),
        row(mail.subject, subject),
      ]),
      mailBlock(mail.messageBlock, [message || '—']),
      mail.regards,
      name,
    ].join('\n')
    window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    setError('')
    setSent(true)
  }

  return (
    <section id="contact" className="section-pad bg-white">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="section-head">
          <p className="eyebrow dark-eyebrow">{t.contact.eyebrow}</p>
          <h2 className="section-title mt-5">{t.contact.titleBefore} <em>{t.contact.titleEm}</em></h2>
          <p className="mt-5 text-base leading-7 text-slate-500">{t.contact.lead}</p>
        </div>
        <div className="mt-14 grid gap-12 lg:grid-cols-[.8fr_1.2fr] lg:gap-16">
          <div>
            <div className="grid gap-5 text-sm">
              <div className="contact-item"><Phone size={17} /><span>{contact.phone}</span></div>
              <div className="contact-item"><Mail size={17} /><span>{contact.email}</span></div>
              <div className="contact-item"><Waves size={17} /><span>{contact.location}</span></div>
              <div className="contact-item"><Anchor size={17} /><span>{contact.availability}</span></div>
            </div>
            <SocialLinks className="mt-10" />
          </div>
          <form onSubmit={submit} className="contact-form">
            <div className="grid gap-6 sm:grid-cols-2">
              <label>{t.contact.fullName}<input name="name" required placeholder={t.contact.fullNamePlaceholder} /></label>
              <label>{t.contact.company}<input name="company" placeholder={t.contact.companyPlaceholder} /></label>
              <label>{t.contact.email}<input name="email" type="email" required placeholder={t.contact.emailPlaceholder} /></label>
              <label>{t.contact.phone}<input name="phone" placeholder={t.contact.phonePlaceholder} /></label>
              <label>
                {t.contact.service}
                <select name="service" defaultValue={services[0]} key={services[0]}>
                  {services.map((service) => <option key={service}>{service}</option>)}
                </select>
              </label>
              <label>{t.contact.subject}<input name="subject" required placeholder={t.contact.subjectPlaceholder} /></label>
            </div>
            <label className="mt-6 block">{t.contact.message}<textarea name="message" required rows={5} placeholder={t.contact.messagePlaceholder} /></label>
            {error && <p className="mt-4 text-sm text-red-600" role="alert">{error}</p>}
            {sent && <p className="mt-4 text-sm text-[#203068]" role="status">{t.contact.sentStatus}</p>}
            <button className="button-dark mt-7" type="submit">{t.contact.submit} <ArrowRight size={16} /></button>
          </form>
        </div>
      </div>
    </section>
  )
}

const socialIcons = {
  facebook: <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18" aria-hidden="true"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" /></svg>,
  instagram: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="18" height="18" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" /></svg>,
  linkedin: <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18" aria-hidden="true"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" /></svg>,
  whatsapp: <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" /></svg>,
}

const socials = [
  { key: 'facebook', label: 'Facebook', href: socialLinks.facebook },
  { key: 'instagram', label: 'Instagram', href: socialLinks.instagram },
  { key: 'linkedin', label: 'LinkedIn', href: socialLinks.linkedin },
  { key: 'whatsapp', label: 'WhatsApp', href: socialLinks.whatsapp },
] as const

function SocialLinks({ className = '' }: { className?: string }) {
  return (
    <div className={`flex gap-3 ${className}`}>
      {socials.map((s) => (
        <a key={s.key} href={s.href || '#'} className={`social social-${s.key}`} aria-label={s.label} title={s.label} target={s.href ? '_blank' : undefined} rel="noreferrer">
          {socialIcons[s.key]}
        </a>
      ))}
    </div>
  )
}

function Chatbot() {
  const { t } = useLanguage()
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState<{ text: string; user?: boolean }[]>([])
  const ask = (q: string, a: string) => setMessages((m) => [...m, { text: q, user: true }, { text: a }])

  useEffect(() => {
    setMessages([])
    setOpen(false)
  }, [t.chat.welcome])

  return (
    <div className="chatbot">
      <button className="chat-toggle" onClick={() => setOpen(!open)} aria-label={open ? t.chat.close : t.chat.open}>
        {open ? <X /> : <MessageCircle />}
      </button>
      {open && (
        <div className="chat-window">
          <div className="chat-head">
            <div>
              <span className="chat-status" /> <strong>{t.chat.title}</strong>
              <small>{t.chat.status}</small>
            </div>
            <button onClick={() => setOpen(false)} aria-label={t.chat.close}><Minus size={18} /></button>
          </div>
          <div className="chat-body">
            <div className="chat-bubble">{t.chat.welcome}</div>
            {messages.map((m, i) => <div key={i} className={`chat-bubble ${m.user ? 'user-bubble' : ''}`}>{m.text}</div>)}
            {messages.length > 0 && <button className="chat-back" onClick={() => setMessages([])}>{t.chat.back}</button>}
            <div className="chat-questions">
              {messages.length === 0 && t.chat.questions.map(([q, a]) => (
                <button key={q} onClick={() => ask(q, a)}>{q}<ArrowRight size={14} /></button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

function Footer() {
  const { t } = useLanguage()
  return (
    <footer className="footer">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-14 lg:grid-cols-[1.5fr_1fr_1fr_1fr] lg:px-10">
        <div>
          <Logo large />
          <p className="mt-5 max-w-xs text-sm leading-6 text-white/50">{t.footer.tagline}</p>
        </div>
        <div>
          <h3>{t.footer.navigation}</h3>
          <a href="#a-propos">{t.nav.about}</a>
          <a href="#services">{t.nav.services}</a>
          <a href="#projets">{t.nav.projects}</a>
          <a href="#contact">{t.nav.contact}</a>
        </div>
        <div>
          <h3>{t.footer.expertise}</h3>
          <a href="#services">{t.footer.nauticalBases}</a>
          <a href="#services">{t.footer.submergedWorks}</a>
          <a href="#services">{t.offerings.items[2]}</a>
          <a href="#services">{t.offerings.items[3]}</a>
        </div>
        <div>
          <h3>{t.footer.contact}</h3>
          <p>{contact.email}</p>
          <p>{contact.phone}</p>
          <SocialLinks className="mt-5" />
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-3 px-6 py-5 text-xs text-white/35 sm:flex-row lg:px-10">
          <span>© {new Date().getFullYear()} PROTRASUB. {t.footer.rights}</span>
          <a href="#accueil" className="flex items-center gap-2">{t.footer.backTop} <Plus size={13} className="rotate-45" /></a>
        </div>
      </div>
    </footer>
  )
}

function Site() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Offerings />
        <Expertise />
        <Partners />
        <CTA />
        <Contact />
      </main>
      <Footer />
      <Chatbot />
    </>
  )
}

export default function Page() {
  return (
    <LanguageProvider>
      <Site />
    </LanguageProvider>
  )
}
