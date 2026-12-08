'use client'

import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'

export type Locale = 'fr' | 'en'

const dictionaries = {
  fr: {
    meta: {
      title: 'PROTRASUB | Solutions maritimes et offshore',
      description: 'PROTRASUB accompagne vos projets d’installation nautique et d’interventions sur les structures immergées.',
    },
    nav: {
      home: 'Accueil',
      about: 'À propos',
      services: 'Nos services',
      projects: 'Projets',
      partners: 'Collaborateurs',
      contact: 'Contact',
      cta: 'Demander un devis',
      openMenu: 'Ouvrir le menu',
      closeMenu: 'Fermer le menu',
      logoHome: 'PROTRASUB, accueil',
    },
    hero: {
      eyebrow: 'Expertise maritime & offshore',
      titleBefore: 'L’expertise maritime',
      titleAfter: 'au service de',
      titleEm: 'vos projets.',
      lead: 'PROTRASUB vous accompagne dans vos opérations maritimes, l’installation de bases nautiques et les interventions sur les structures immergées.',
      discover: 'Découvrir nos services',
      contact: 'Nous contacter',
      explore: 'Explorer',
    },
    about: {
      eyebrow: 'À propos de nous',
      titleBefore: 'Des solutions maritimes adaptées à',
      titleEm: 'vos projets',
      body: 'PROTRASUB accompagne ses clients dans leurs projets d’installation nautique et d’interventions sur les structures immergées. Notre approche repose sur la préparation des opérations, l’adaptation aux contraintes du milieu marin et la recherche de solutions adaptées à chaque projet.',
      imageLabel: 'Au cœur du milieu marin',
      features: [
        'Approche adaptée à chaque projet.',
        'Attention portée aux contraintes du milieu marin.',
        'Accompagnement des besoins techniques.',
      ],
    },
    offerings: {
      eyebrow: 'Nos services',
      titleBefore: 'Nos',
      titleEm: 'services',
      lead: 'Quatre domaines d’intervention pour accompagner vos projets maritimes et portuaires.',
      items: [
        'Installation des bases nautiques',
        'Renflouage des bateaux et travaux sur corps immergés',
        'MARINA SYSTEM & EQUIPMENTS',
        'Équipements de quai',
      ],
    },
    expertise: {
      eyebrow: 'Projet et expertises',
      titleBefore: 'Des interventions pensées pour le',
      titleEm: 'milieu maritime',
      lead: 'Découvrez nos principaux domaines d’intervention et contactez-nous pour discuter de vos besoins.',
      quote: 'Demander un devis',
      more: 'En savoir plus',
      prevImage: 'Image précédente',
      nextImage: 'Image suivante',
      items: [
        {
          number: '01',
          title: 'Installation des bases nautiques',
          description: 'Installation et aménagement de bases nautiques selon les caractéristiques du site et les besoins du projet.',
        },
        {
          number: '02',
          title: 'Renflouage des bateaux et travaux sur corps immergés',
          description: 'Interventions destinées au renflouage des bateaux et aux travaux sur les éléments immergés, selon les contraintes et les caractéristiques de chaque opération.',
        },
      ],
    },
    partners: {
      eyebrow: 'Nos collaborateurs',
      titleBefore: 'Ils nous font',
      titleEm: 'confiance',
      aria: 'Logos de nos collaborateurs',
    },
    cta: {
      eyebrow: 'Un projet à construire',
      titleBefore: 'Vous avez un projet',
      titleEm: 'maritime ?',
      lead: 'Parlons de vos besoins et étudions ensemble les solutions adaptées à votre opération.',
      button: 'Discuter de votre projet',
    },
    contact: {
      eyebrow: 'Contact',
      titleBefore: 'Parlons de votre',
      titleEm: 'projet',
      lead: 'Vous souhaitez obtenir des informations sur nos services ou discuter d’une intervention ? Envoyez-nous votre demande.',
      fullName: 'Nom complet *',
      fullNamePlaceholder: 'Votre nom',
      company: 'Entreprise',
      companyPlaceholder: 'Votre entreprise',
      email: 'Adresse e-mail *',
      emailPlaceholder: 'vous@entreprise.com',
      phone: 'Téléphone',
      phonePlaceholder: 'Votre numéro',
      service: 'Service concerné *',
      subject: 'Objet *',
      subjectPlaceholder: 'Objet de votre demande',
      message: 'Message *',
      messagePlaceholder: 'Parlez-nous de votre projet...',
      requiredError: 'Veuillez renseigner les champs obligatoires.',
      sentStatus: 'Votre messagerie s’ouvre avec le message déjà rempli. Il reste à cliquer sur Envoyer.',
      submit: 'Ouvrir dans mon e-mail',
      mail: {
        headline: 'Nouvelle demande depuis le site',
        senderBlock: 'Information expediteur',
        requestBlock: 'Demande',
        messageBlock: 'Message',
        lastName: 'Nom',
        firstName: 'Prenom',
        email: 'E-mail',
        phone: 'Telephone',
        company: 'Entreprise',
        service: 'Service',
        subject: 'Objet',
        regards: 'Cordialement,',
      },
    },
    chat: {
      open: 'Ouvrir l’assistant',
      close: 'Fermer l’assistant',
      title: 'Assistant PROTRASUB',
      status: 'Réponse instantanée',
      welcome: 'Bonjour et bienvenue chez PROTRASUB ! Comment pouvons-nous vous aider ?',
      back: '← Revenir au menu',
      questions: [
        ['Quels sont vos services ?', 'Nous proposons l’installation de bases nautiques ainsi que le renflouage de bateaux et les travaux sur corps immergés.'],
        ['Installation des bases nautiques', 'Nous adaptons l’installation et l’aménagement des bases nautiques aux caractéristiques du site et aux besoins du projet.'],
        ['Renflouage des bateaux', 'Les modalités d’une intervention de renflouage dépendent de chaque opération et de son contexte. Contactez-nous pour en discuter.'],
        ['Comment demander un devis ?', 'Utilisez le formulaire de contact pour nous présenter votre projet. Nous pourrons ensuite échanger sur vos besoins.'],
        ['Comment vous contacter ?', 'Vous pouvez nous écrire via le formulaire ci-dessous. Les coordonnées seront complétées prochainement.'],
      ] as [string, string][],
    },
    footer: {
      tagline: 'Des solutions maritimes adaptées à vos projets nautiques et offshore.',
      navigation: 'Navigation',
      expertise: 'Expertises',
      contact: 'Contact',
      nauticalBases: 'Bases nautiques',
      submergedWorks: 'Travaux immergés',
      rights: 'Tous droits réservés.',
      backTop: 'Retour en haut',
    },
    lang: {
      switchTo: 'Switch to English',
      current: 'FR',
      other: 'EN',
    },
  },
  en: {
    meta: {
      title: 'PROTRASUB | Maritime and offshore solutions',
      description: 'PROTRASUB supports your nautical installation projects and submerged structure operations.',
    },
    nav: {
      home: 'Home',
      about: 'About',
      services: 'Services',
      projects: 'Projects',
      partners: 'Partners',
      contact: 'Contact',
      cta: 'Request a quote',
      openMenu: 'Open menu',
      closeMenu: 'Close menu',
      logoHome: 'PROTRASUB, home',
    },
    hero: {
      eyebrow: 'Maritime & offshore expertise',
      titleBefore: 'Maritime expertise',
      titleAfter: 'supporting',
      titleEm: 'your projects.',
      lead: 'PROTRASUB supports your maritime operations, nautical base installation, and interventions on submerged structures.',
      discover: 'Discover our services',
      contact: 'Contact us',
      explore: 'Explore',
    },
    about: {
      eyebrow: 'About us',
      titleBefore: 'Maritime solutions tailored to',
      titleEm: 'your projects',
      body: 'PROTRASUB supports clients on nautical installation projects and submerged structure interventions. Our approach is built on careful preparation, adaptation to marine constraints, and solutions designed for each project.',
      imageLabel: 'At the heart of the marine environment',
      features: [
        'An approach adapted to every project.',
        'Careful attention to marine constraints.',
        'Support for technical requirements.',
      ],
    },
    offerings: {
      eyebrow: 'Our services',
      titleBefore: 'Our',
      titleEm: 'services',
      lead: 'Four areas of intervention to support your maritime and port projects.',
      items: [
        'Nautical base installation',
        'Vessel salvage and submerged works',
        'MARINA SYSTEM & EQUIPMENTS',
        'Quay equipment',
      ],
    },
    expertise: {
      eyebrow: 'Projects & expertise',
      titleBefore: 'Operations designed for the',
      titleEm: 'maritime environment',
      lead: 'Explore our main areas of intervention and contact us to discuss your needs.',
      quote: 'Request a quote',
      more: 'Learn more',
      prevImage: 'Previous image',
      nextImage: 'Next image',
      items: [
        {
          number: '01',
          title: 'Nautical base installation',
          description: 'Installation and fit-out of nautical bases according to site characteristics and project requirements.',
        },
        {
          number: '02',
          title: 'Vessel salvage and submerged works',
          description: 'Operations for vessel salvage and work on submerged elements, according to the constraints and characteristics of each intervention.',
        },
      ],
    },
    partners: {
      eyebrow: 'Our partners',
      titleBefore: 'Trusted by',
      titleEm: 'industry leaders',
      aria: 'Partner logos',
    },
    cta: {
      eyebrow: 'A project to build',
      titleBefore: 'Do you have a',
      titleEm: 'maritime project?',
      lead: 'Let’s discuss your needs and study the solutions best suited to your operation.',
      button: 'Discuss your project',
    },
    contact: {
      eyebrow: 'Contact',
      titleBefore: 'Let’s talk about your',
      titleEm: 'project',
      lead: 'Looking for information about our services or ready to discuss an intervention? Send us your request.',
      fullName: 'Full name *',
      fullNamePlaceholder: 'Your name',
      company: 'Company',
      companyPlaceholder: 'Your company',
      email: 'Email address *',
      emailPlaceholder: 'you@company.com',
      phone: 'Phone',
      phonePlaceholder: 'Your phone number',
      service: 'Related service *',
      subject: 'Subject *',
      subjectPlaceholder: 'Subject of your request',
      message: 'Message *',
      messagePlaceholder: 'Tell us about your project...',
      requiredError: 'Please fill in the required fields.',
      sentStatus: 'Your email client is opening with the message already filled in. Just click Send.',
      submit: 'Open in my email',
      mail: {
        headline: 'New request from the website',
        senderBlock: 'Sender information',
        requestBlock: 'Request',
        messageBlock: 'Message',
        lastName: 'Last name',
        firstName: 'First name',
        email: 'Email',
        phone: 'Phone',
        company: 'Company',
        service: 'Service',
        subject: 'Subject',
        regards: 'Best regards,',
      },
    },
    chat: {
      open: 'Open assistant',
      close: 'Close assistant',
      title: 'PROTRASUB Assistant',
      status: 'Instant reply',
      welcome: 'Hello and welcome to PROTRASUB! How can we help you?',
      back: '← Back to menu',
      questions: [
        ['What are your services?', 'We provide nautical base installation as well as vessel salvage and submerged works.'],
        ['Nautical base installation', 'We adapt the installation and fit-out of nautical bases to site characteristics and project needs.'],
        ['Vessel salvage', 'The details of a salvage operation depend on each situation and its context. Contact us to discuss it.'],
        ['How can I request a quote?', 'Use the contact form to present your project. We can then discuss your needs.'],
        ['How can I contact you?', 'You can write to us through the form below. Contact details will be completed soon.'],
      ] as [string, string][],
    },
    footer: {
      tagline: 'Maritime solutions tailored to your nautical and offshore projects.',
      navigation: 'Navigation',
      expertise: 'Expertise',
      contact: 'Contact',
      nauticalBases: 'Nautical bases',
      submergedWorks: 'Submerged works',
      rights: 'All rights reserved.',
      backTop: 'Back to top',
    },
    lang: {
      switchTo: 'Passer en français',
      current: 'EN',
      other: 'FR',
    },
  },
} as const

export type Dictionary = (typeof dictionaries)[Locale]

type LanguageContextValue = {
  locale: Locale
  t: Dictionary
  setLocale: (locale: Locale) => void
  toggleLocale: () => void
}

const LanguageContext = createContext<LanguageContextValue | null>(null)
const STORAGE_KEY = 'protrasub-locale'

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>('fr')

  useEffect(() => {
    const saved = window.localStorage.getItem(STORAGE_KEY)
    if (saved === 'fr' || saved === 'en') setLocaleState(saved)
  }, [])

  useEffect(() => {
    document.documentElement.lang = locale
    document.title = dictionaries[locale].meta.title
    window.localStorage.setItem(STORAGE_KEY, locale)
  }, [locale])

  const setLocale = (next: Locale) => setLocaleState(next)
  const toggleLocale = () => setLocaleState((current) => (current === 'fr' ? 'en' : 'fr'))

  return (
    <LanguageContext.Provider value={{ locale, t: dictionaries[locale], setLocale, toggleLocale }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const ctx = useContext(LanguageContext)
  if (!ctx) throw new Error('useLanguage must be used within LanguageProvider')
  return ctx
}

export function LanguageSwitcher({ className = '' }: { className?: string }) {
  const { locale, setLocale, t } = useLanguage()
  return (
    <div className={`lang-switch ${className}`} role="group" aria-label="Language">
      <button type="button" className={locale === 'fr' ? 'is-active' : ''} onClick={() => setLocale('fr')} aria-pressed={locale === 'fr'}>
        FR
      </button>
      <button type="button" className={locale === 'en' ? 'is-active' : ''} onClick={() => setLocale('en')} aria-pressed={locale === 'en'} title={t.lang.switchTo}>
        EN
      </button>
    </div>
  )
}
