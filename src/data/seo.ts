import type { Localized } from '@/i18n';
import type { ServiceSlug } from './services';

/**
 * SEO metadata for fixed pages. Service pages keep theirs in services.ts,
 * blog posts in blogArticles*.ts, and SEO landing pages in landingPages.ts.
 *
 * FINGLISH STRATEGY
 * Finglish (Persian written in Latin letters) is a search behaviour, not a site language.
 * There is no /finglish/ version and no Finglish hreflang. Phrases are kept here for
 * editorial planning and natural FAQ/article usage (not emitted as <meta name="keywords">).
 */
export const finglishPhrases: Partial<Record<ServiceSlug | 'home', string[]>> = {
  home: ['tarahi site', 'tarahi site dar UK', 'tarahi site irani', 'web designer irani uk'],
  'web-design': ['tarahi site', 'tarahi site irani', 'tarahi website england', 'tarahi site dar UK', 'web designer irani uk'],
  seo: ['seo irani', 'seo irani london', 'seo site irani'],
  'local-seo': ['google map irani', 'seo mahali', 'seo irani london'],
  ecommerce: ['forooshgah interneti', 'tarahi forooshgah online uk'],
  'website-redesign': ['baz tarahi site', 'tarahi site jadid'],
  'website-support': ['poshtibani site', 'negahdari website'],
};

export type PageKey = 'home' | 'services' | 'work' | 'pricing' | 'about' | 'blog' | 'contact';

export const pageSeo: Record<PageKey, { title: Localized; description: Localized }> = {
  home: {
    title: {
      fa: 'طراحی سایت و سئو برای بیزینس‌های ایرانی در انگلیس | دریچه',
      en: 'Web Design & SEO for UK Small Businesses | Daricheh',
    },
    description: {
      fa: 'دریچه، استودیوی طراحی سایت و سئو برای کسب‌وکارهای ایرانی در بریتانیا. طراحی سایت حرفه‌ای از £399، فروشگاه اینترنتی، سئو و پشتیبانی با ارتباط مستقیم به فارسی.',
      en: 'Daricheh creates professional websites and provides SEO services for UK businesses. Website design from £399, ecommerce development and ongoing support.',
    },
  },
  services: {
    title: {
      fa: 'خدمات طراحی سایت، سئو و دیجیتال مارکتینگ در انگلیس | دریچه',
      en: 'Web Design, SEO & Digital Services UK | Daricheh',
    },
    description: {
      fa: 'از طراحی سایت و فروشگاه اینترنتی تا سئو، گوگل مپ، بازطراحی و پشتیبانی سایت. خدمات دیجیتال دریچه برای بیزینس‌های ایرانی در سراسر بریتانیا.',
      en: 'Explore web design, ecommerce development, SEO, local SEO, website redesign and ongoing support from Daricheh, a creative digital studio serving UK businesses.',
    },
  },
  work: {
    title: {
      fa: 'نمونه‌کارهای طراحی سایت در انگلیس | پروژه‌های واقعی دریچه',
      en: 'Web Design Portfolio & Real UK Projects | Daricheh',
    },
    description: {
      fa: 'نمونه‌کارهای واقعی طراحی سایت دریچه رو ببین؛ از سالن زیبایی و آرایشگاه تا کافه، کیک‌پزی و خدمات مهندسی. طراحی سایت متناسب با هر بیزینس.',
      en: "Explore Daricheh's website design portfolio, featuring real UK businesses across beauty, hospitality, engineering and retail. See our recent website projects.",
    },
  },
  pricing: {
    title: {
      fa: 'قیمت طراحی سایت در انگلیس از £399 | تعرفه‌های دریچه',
      en: 'Website Design Prices UK from £399 | Daricheh',
    },
    description: {
      fa: 'قیمت طراحی سایت از £399، فروشگاه اینترنتی از £699 و پکیج‌های ماهانه سئو و پشتیبانی از £49. تعرفه‌های شفاف دریچه برای بیزینس‌های ایرانی در انگلیس.',
      en: 'Explore transparent website design prices from £399, ecommerce websites from £699 and monthly SEO and website support packages starting at £49.',
    },
  },
  about: {
    title: {
      fa: 'درباره دریچه | استودیوی طراحی سایت ایرانی در بریتانیا',
      en: 'About Daricheh | Independent UK Web Design Studio',
    },
    description: {
      fa: 'با امیر و علیرضا، بنیان‌گذارهای دریچه آشنا شو. دو طراح ساکن بریتانیا که به کسب‌وکارهای ایرانی کمک می‌کنن سایت حرفه‌ای و حضور دیجیتال قوی‌تری داشته باشن.',
      en: 'Meet Amir and Alireza, the designers behind Daricheh. Discover our approach to creating thoughtful, modern websites and digital experiences for UK businesses.',
    },
  },
  blog: {
    title: {
      fa: 'مقالات طراحی سایت، سئو و بازاریابی در انگلیس | دریچه',
      en: 'Web Design, SEO & Small Business Blog UK | Daricheh',
    },
    description: {
      fa: 'مقالات کاربردی درباره طراحی سایت، سئو، گوگل مپ، تبلیغات و رشد بیزینس در بریتانیا. راهنماهای فارسی برای صاحبان کسب‌وکارهای ایرانی در انگلیس.',
      en: 'Explore practical articles on website design, SEO, Google Maps, online marketing and growing a small business in the UK. Insights and guides from Daricheh.',
    },
  },
  contact: {
    title: {
      fa: 'تماس با دریچه | مشاوره طراحی سایت و سئو در انگلیس',
      en: 'Contact Daricheh | UK Web Design & SEO Enquiries',
    },
    description: {
      fa: 'برای طراحی سایت، سئو، فروشگاه اینترنتی یا پشتیبانی بیزینست با دریچه صحبت کن. ارتباط مستقیم به فارسی از طریق واتساپ، تلفن یا فرم تماس.',
      en: 'Need a new website, ecommerce store, SEO or ongoing support? Contact Daricheh through WhatsApp, phone or our enquiry form to discuss your UK business.',
    },
  },
};
