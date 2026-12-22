import { defaultLocale, type Locale } from './config';

const en = {
  'contact.callUs': 'Call us',
  'contact.writeEmail': 'Write an email',
  'cookieConsent.accept': 'Accept',
  'cookieConsent.descriptionIntro': 'See our',
  'cookieConsent.essential': 'Essential',
  'cookieConsent.policyLink': 'privacy policy',
  'cookieConsent.settings': 'Cookie settings',
  'cookieConsent.title': 'Privacy and cookies',
  'pageHero.breadcrumbs': 'Breadcrumb',
  'pageHero.scrollToContent': 'Scroll to content',
  'serviceSidebar.contactText': 'Call or email us to discuss your windows, doors or installation.',
  'serviceSidebar.contactTitle': 'Not sure which service you need?',
  'serviceSidebar.navLabel': 'Our services',
  'serviceSidebar.title': 'Our services',
  'portal.showroom': 'Showroom',
  'portal.hoursShort': 'Mon to Fri 9:00 to 17:00, Sat 9:00 to 13:00',
  'portal.productsNav': 'Products and services',
  'portal.allProducts': 'All products',
  'portal.menu': 'Menu',
  'portal.measureShort': 'Measurement',
  'portal.home': 'Home page',
  'portal.heroIndex': 'Choose a product',
  'portal.heroFrame': 'Selected product',
  'portal.visit': 'Visit the showroom',
  'portal.directions': 'Get directions',
  'portal.call': 'Call',
  'portal.write': 'Email',
  'portal.hours': 'Opening hours',
  'portal.step': 'Step',
  'portal.footerProducts': 'Products',
  'portal.backToTop': 'Back to top',
};

type UiKey = keyof typeof en;

const dictionaries: Record<Locale, Partial<Record<UiKey, string>>> = {
  en,
  pl: {
    'contact.callUs': 'Zadzwoń',
    'contact.writeEmail': 'Napisz e-mail',
    'cookieConsent.accept': 'Akceptuję',
    'cookieConsent.descriptionIntro': 'Przeczytaj',
    'cookieConsent.essential': 'Niezbędne',
    'cookieConsent.policyLink': 'politykę prywatności',
    'cookieConsent.settings': 'Ustawienia cookies',
    'cookieConsent.title': 'Prywatność i cookies',
    'pageHero.breadcrumbs': 'Ścieżka nawigacji',
    'pageHero.scrollToContent': 'Przewiń do treści',
    'serviceSidebar.contactText': 'Zadzwoń lub napisz, aby omówić okna, drzwi lub montaż.',
    'serviceSidebar.contactTitle': 'Nie wiesz, której usługi potrzebujesz?',
    'serviceSidebar.navLabel': 'Nasze usługi',
    'serviceSidebar.title': 'Nasze usługi',
    'portal.showroom': 'Salon',
    'portal.hoursShort': 'pn. do pt. 9:00 do 17:00, sob. 9:00 do 13:00',
    'portal.productsNav': 'Produkty i usługi',
    'portal.allProducts': 'Cała oferta',
    'portal.menu': 'Menu',
    'portal.measureShort': 'Pomiar',
    'portal.home': 'Strona główna',
    'portal.heroIndex': 'Wybierz produkt',
    'portal.heroFrame': 'Wybrany produkt',
    'portal.visit': 'Odwiedź salon',
    'portal.directions': 'Wyznacz trasę',
    'portal.call': 'Zadzwoń',
    'portal.write': 'Napisz',
    'portal.hours': 'Godziny otwarcia',
    'portal.step': 'Krok',
    'portal.footerProducts': 'Produkty',
    'portal.backToTop': 'Do góry',
  },
};

/** Słownik krótkich tekstów interfejsu. Brakujący klucz bierze z angielskiego. */
export function useTranslations(locale: Locale) {
  return (key: UiKey): string => dictionaries[locale]?.[key] ?? dictionaries[defaultLocale]?.[key] ?? en[key];
}
