import type { Lang, Localized } from '@/i18n';
import type { QA } from './services';
import type { MonthlyPackageId, OneOffServiceId } from './pricing';
import { ukCityLandingPagesFa } from './cityLandingPagesUk7';
import { ukCityLandingContentEn } from './cityLandingPagesUk7En';

export interface CityImageAsset {
  src: string;
  width: number;
  height: number;
  alt: Localized;
}

export interface CityServiceItem {
  title: string;
  paragraphs: string[];
  /** Internal service route slug (e.g. 'web-design', 'seo'). */
  hrefPath: string;
  linkLabel: string;
}

export interface CityIndustryItem {
  title: string;
  paragraphs: string[];
}

export interface CityAreaGroup {
  region: string;
  boroughs: string[];
}

export interface CityPortfolioHighlight {
  /** Slug in src/data/caseStudies.ts */
  slug: string;
  title: string;
  description: string;
}

export interface CityPricingItem {
  service: string;
  price: string;
  billingNote?: string;
  anchor: string;
  featured?: boolean;
}

export interface CityProcessStep {
  title: string;
  paragraphs: string[];
}

export interface CityWhyItem {
  title: string;
  paragraphs: string[];
}

export interface CityLandingContent {
  seo: {
    title: string;
    description: string;
    primaryKeyword: string;
    secondaryKeywords: string[];
  };
  breadcrumbLabel: string;
  eyebrow: string;
  hero: {
    h1: string;
    subtitle: string;
    paragraphs: string[];
    primaryCta: string;
    secondaryCta: string;
  };
  whyCity: {
    eyebrow: string;
    heading: string;
    paragraphsBeforeSearch: string[];
    searchExamples?: string[];
    paragraphsAfterSearch?: string[];
  };
  positioning: {
    eyebrow: string;
    heading: string;
    paragraphs: string[];
  };
  servicesSection: {
    eyebrow: string;
    heading: string;
    items: CityServiceItem[];
  };
  industriesSection: {
    eyebrow: string;
    heading: string;
    items: CityIndustryItem[];
  };
  areasSection: {
    eyebrow: string;
    heading: string;
    intro: string[];
    groups: CityAreaGroup[];
    remoteNote: string[];
  };
  portfolioSection: {
    eyebrow: string;
    heading: string;
    intro: string[];
    items: CityPortfolioHighlight[];
    disclaimer: string;
    ctaLabel: string;
  };
  pricingSection: {
    eyebrow: string;
    heading: string;
    intro: string[];
    items: CityPricingItem[];
    notes: string[];
    ctaLabel: string;
  };
  processSection: {
    eyebrow: string;
    heading: string;
    steps: CityProcessStep[];
  };
  whyDarichehSection?: {
    eyebrow: string;
    heading: string;
    items: CityWhyItem[];
  };
  faqSection: {
    heading: string;
    items: QA[];
  };
  finalCta: {
    heading: string;
    paragraphs: string[];
    primaryCta: string;
    secondaryCta: string;
    contactLinkLabel: string;
  };
}

export interface CityLandingPageData {
  id: string;
  slug: string;
  cityNameEn: string;
  cityNameFa: string;
  serviceTypeEn: string;
  /** Languages that actually exist for this city page. Never emit hreflang for missing languages. */
  availableLangs: Lang[];
  /** Language-specific hero artwork (only required for availableLangs). */
  heroImage: Partial<Record<Lang, CityImageAsset>>;
  /** Editorial section artwork distributed across key bands. */
  images: {
    whyCity: CityImageAsset;
    positioning: CityImageAsset;
    process: CityImageAsset;
  };
  /** Verified GBP starting offers for Service JSON-LD. */
  schemaOffers: {
    oneOffIds: OneOffServiceId[];
    monthlyIds: MonthlyPackageId[];
  };
  content: Partial<Record<Lang, CityLandingContent>>;
}

/**
 * Bilingual and Persian-first UK city SEO landing pages.
 * Each city added here must have genuinely unique local content and imagery —
 * never duplicate copy by swapping only the city name.
 */
const londonLandingPage: CityLandingPageData = {
  id: 'CITY001',
  slug: 'web-design-london',
  cityNameEn: 'London',
  cityNameFa: 'لندن',
  serviceTypeEn: 'Website Design in London',
  availableLangs: ['fa', 'en'],
    heroImage: {
      fa: {
        src: '/images/cities/london/london-hero-fa.webp',
        width: 818,
        height: 1024,
        alt: {
          fa: 'میز استودیوی طراحی سایت دریچه کنار پنجره قوسی سبز رو به بام‌های لندن با لپ‌تاپ و متن پنجره‌ای تازه برای رشد آنلاین در بریتانیا و اروپا',
          en: 'Daricheh studio desk beside a green arched window overlooking London rooftops with a laptop and Persian brand message',
        },
      },
      en: {
        src: '/images/cities/london/london-hero-en.webp',
        width: 818,
        height: 1024,
        alt: {
          fa: 'میز استودیوی طراحی سایت دریچه کنار پنجره قوسی سبز رو به بام‌های لندن با لپ‌تاپ و قهوه',
          en: 'Daricheh web design studio desk beside a green arched window overlooking London rooftops with a MacBook and coffee',
        },
      },
    },
    images: {
      whyCity: {
        src: '/images/cities/london/london-wireframe-arch.webp',
        width: 818,
        height: 1024,
        alt: {
          fa: 'وایرفریم‌های طراحی وب‌سایت روی میز سنگ تراورتن همراه با قاب قوسی سبز دریچه، قلم برنجی و پالت رنگ برند',
          en: 'Website wireframe blueprints on travertine stone beside a miniature green arched Daricheh window, brass pen and colour swatches',
        },
      },
      positioning: {
        src: '/images/cities/london/london-studio-arch.webp',
        width: 1024,
        height: 1024,
        alt: {
          fa: 'قاب پنجره قوسی سبز دریچه کنار طرح‌های چیدمان دسکتاپ و موبایل وب‌سایت، فنجان قهوه و خط‌کش برنجی',
          en: 'Standing green wooden arched Daricheh window beside desktop and mobile website layout prints, coffee mug and brass ruler',
        },
      },
      process: {
        src: '/images/cities/london/london-process-flatlay.webp',
        width: 1024,
        height: 1024,
        alt: {
          fa: 'نمای بالا از دفترچه‌های طراحی وایرفریم سایت، پالت رنگ‌های سبز و قرمز تیره دریچه، خودنویس برنجی و قهوه',
          en: 'Overhead studio flatlay of website wireframe sketchbooks, fountain pen, brass ruler, coffee and Daricheh green and deep red colour swatches',
        },
      },
    },
    schemaOffers: {
      oneOffIds: ['website', 'online-shop', 'marketplace'],
      monthlyIds: ['ruzan'],
    },
    content: {
      fa: {
        seo: {
          title: 'طراحی سایت در لندن از £399 | ویژه کسب‌وکارهای ایرانی',
          description:
            'طراحی سایت در لندن برای کسب‌وکارهای ایرانی از £399. طراحی سایت حرفه‌ای، فروشگاه اینترنتی، سئو و پشتیبانی با ارتباط مستقیم به فارسی. خدمات دریچه در لندن.',
          primaryKeyword: 'طراحی سایت در لندن',
          secondaryKeywords: [
            'طراحی سایت برای ایرانیان لندن',
            'طراحی سایت در انگلستان',
            'طراحی سایت حرفه‌ای لندن',
            'سئو سایت در لندن',
          ],
        },
        breadcrumbLabel: 'طراحی سایت در لندن',
        eyebrow: 'خدمات آنلاین دریچه برای لندن',
        hero: {
          h1: 'طراحی سایت در لندن | ویژه کسب‌وکارهای ایرانی',
          subtitle: 'زبان همدیگرو می‌فهمیم؛ برای مشتری‌های لندن سایت می‌سازیم.',
          paragraphs: [
            'توی لندن بیزینس داری و دنبال یه سایت حرفه‌ای هستی که بتونه کسب‌وکارت رو درست معرفی کنه؟',
            'فرقی نمی‌کنه یه سالن زیبایی تو فینچلی داشته باشی، یه رستوران تو ایلینگ، یه فروشگاه تو مرکز لندن یا یه شرکت خدماتی که به مشتری‌های مناطق مختلف شهر خدمات می‌ده.',
            'توی دریچه، ما به صاحبان کسب‌وکارهای ایرانی کمک می‌کنیم یه حضور دیجیتال حرفه‌ای برای بازار بریتانیا بسازن.',
            'از طراحی سایت و فروشگاه اینترنتی گرفته تا سئو، بهینه‌سازی گوگل مپ و پشتیبانی سایت.',
            'طراحی سایت از £399، با ارتباط مستقیم به فارسی و طراحی متناسب با مشتری‌های انگلیسی‌زبان.',
          ],
          primaryCta: 'درباره سایتت حرف بزنیم',
          secondaryCta: 'نمونه‌کارهای دریچه',
        },
        whyCity: {
          eyebrow: 'بازار رقابتی لندن',
          heading: 'چرا یه سایت حرفه‌ای برای بیزینست تو لندن مهمه؟',
          paragraphsBeforeSearch: [
            'لندن یه بازار بزرگ با مشتری‌هایی از فرهنگ‌ها، زبان‌ها و نیازهای مختلفه.',
            'همین تنوع می‌تونه فرصت خوبی برای رشد کسب‌وکارهای ایرانی ایجاد کنه؛ اما از طرف دیگه، مشتری‌ها معمولاً انتخاب‌های زیادی هم دارن.',
            'فرض کن یه سالن زیبایی تو شمال لندن داری.',
            'مشتری‌های ایرانی ممکنه از طریق دوست و آشنا یا اینستاگرام پیدات کنن.',
            'اما کسی که تازه به اون محله نقل مکان کرده، احتمالاً اسم بیزینست رو نمی‌دونه.',
            'ممکنه تو گوگل عبارتی مثل این رو سرچ کنه:',
          ],
          searchExamples: ['Beauty Salon Finchley', 'Hairdresser North London', 'Brow Lamination Barnet'],
          paragraphsAfterSearch: [
            'اگه سایتت اطلاعات واضحی درباره خدمات، قیمت‌ها، موقعیت و روش رزرو داشته باشه، این مشتری راحت‌تر می‌تونه درباره بیزینست تصمیم بگیره.',
            'سایت حرفه‌ای فقط برای این نیست که بگی بیزینس داری؛ باید کمک کنه مشتری جدید راحت‌تر پیدات کنه و بهت اعتماد کنه.',
          ],
        },
        positioning: {
          eyebrow: 'ارتباط راحت، طراحی استاندارد بریتانیا',
          heading: 'طراحی سایت برای ایرانیان لندن؛ فارسی صحبت می‌کنیم، برای بازار انگلیس طراحی می‌کنیم',
          paragraphs: [
            'یکی از مشکلاتی که ممکنه هنگام کار با یه شرکت طراحی سایت داشته باشی، توضیح دادن جزئیات بیزینست به زبانی باشه که باهاش راحت نیستی.',
            'شاید بخوای درباره شکل سایت، خدمات، مشتری‌های هدفت یا تغییراتی که مدنظرته صحبت کنی، ولی نتونی دقیقاً منظورت رو منتقل کنی.',
            'توی دریچه، این مسئله ساده‌تره.',
            'ما فارسی صحبت می‌کنیم و می‌تونی درباره ایده‌ها و نیازهای بیزینست راحت توضیح بدی.',
            'اما این به معنی فارسی بودن سایت مشتری‌هات نیست.',
            'اگه بیشتر مشتری‌هات تو لندن انگلیسی‌زبان هستن، سایت رو با محتوای انگلیسی و متناسب با نیاز اون‌ها طراحی می‌کنیم.',
            'اگه هم مشتری فارسی‌زبان و انگلیسی‌زبان داری، امکان طراحی سایت دو زبانه وجود داره.',
            'هدف اینه که تو راحت با طراحت ارتباط بگیری و مشتری‌هات هم راحت با بیزینست.',
          ],
        },
        servicesSection: {
          eyebrow: 'خدمات دریچه',
          heading: 'خدمات طراحی سایت دریچه در لندن',
          items: [
            {
              title: 'طراحی سایت شرکتی و خدماتی',
              paragraphs: [
                'برای بیزینس‌هایی که می‌خوان خدماتشون رو حرفه‌ای معرفی کنن و درخواست‌های بیشتری دریافت کنن.',
                'از سایت‌های چندصفحه‌ای ساده گرفته تا وب‌سایت‌هایی با صفحات اختصاصی خدمات، نمونه‌کار و فرم درخواست قیمت.',
                'طراحی سایت‌های دریچه از £399 شروع می‌شه و پکیج پایه تا ۱۵ صفحه رو پوشش می‌ده.',
              ],
              hrefPath: 'web-design',
              linkLabel: 'جزئیات طراحی سایت',
            },
            {
              title: 'طراحی فروشگاه اینترنتی',
              paragraphs: [
                'اگه تو لندن محصول می‌فروشی و می‌خوای فروش آنلاینت رو گسترش بدی، می‌تونیم یه فروشگاه اینترنتی متناسب با بیزینست طراحی کنیم.',
                'از معرفی محصولات و دسته‌بندی‌ها تا سبد خرید، پرداخت آنلاین و اطلاعات ارسال سفارش.',
                'طراحی فروشگاه اینترنتی از £699 برای حداکثر ۵۰ محصول شروع می‌شه.',
              ],
              hrefPath: 'ecommerce',
              linkLabel: 'جزئیات فروشگاه اینترنتی',
            },
            {
              title: 'بازطراحی سایت قدیمی',
              paragraphs: [
                'اگه از قبل سایت داری ولی ظاهرش قدیمی شده، روی موبایل درست کار نمی‌کنه یا پیدا کردن اطلاعات توش سخته، ممکنه وقت بازطراحی رسیده باشه.',
                'در بازطراحی، فقط ظاهر سایت رو تغییر نمی‌دیم؛ ساختار صفحات، تجربه کاربری و مسیر تماس یا خرید رو هم بررسی می‌کنیم.',
              ],
              hrefPath: 'website-redesign',
              linkLabel: 'جزئیات بازطراحی سایت',
            },
            {
              title: 'سئو سایت در لندن',
              paragraphs: [
                'داشتن سایت یه قدم مهمه، اما برای دیده‌شدن در جست‌وجوهای مرتبط باید به سئو هم توجه کنی.',
                'ما روی ساختار صفحات، کلمات کلیدی، محتوای مفید، لینک‌سازی داخلی و بهینه‌سازی فنی تمرکز می‌کنیم.',
                'هدف اینه که سایت فرصت بهتری برای دیده‌شدن توسط مشتری‌هایی داشته باشه که واقعاً دنبال خدماتت هستن.',
              ],
              hrefPath: 'seo',
              linkLabel: 'جزئیات خدمات سئو',
            },
            {
              title: 'سئو محلی و گوگل مپ',
              paragraphs: [
                'برای رستوران‌ها، سالن‌ها، آرایشگاه‌ها و بیزینس‌های محلی لندن، حضور درست در Google Maps اهمیت زیادی داره.',
                'بهینه‌سازی اطلاعات Google Business Profile، صفحات خدمات و محتوای محلی می‌تونه بخشی از برنامه سئوی بیزینست باشه.',
                'البته هیچ رتبه مشخصی در گوگل یا گوگل مپ قابل تضمین نیست.',
              ],
              hrefPath: 'local-seo',
              linkLabel: 'جزئیات سئو محلی',
            },
            {
              title: 'پشتیبانی و نگهداری سایت',
              paragraphs: [
                'بعد از راه‌اندازی سایت، ممکنه به تغییر متن‌ها، اضافه کردن صفحات، رفع مشکلات یا خدمات سئو نیاز داشته باشی.',
                'پکیج‌های ماهانه دریچه از £49 شروع می‌شن و بسته به پکیج، خدمات نگهداری، تغییرات سایت و فعالیت‌های سئو رو پوشش می‌دن.',
              ],
              hrefPath: 'website-support',
              linkLabel: 'جزئیات پشتیبانی سایت',
            },
          ],
        },
        industriesSection: {
          eyebrow: 'صنایع و کسب‌وکارها',
          heading: 'طراحی سایت برای چه کسب‌وکارهایی در لندن؟',
          items: [
            {
              title: 'سالن‌های زیبایی و آرایشگاه‌ها',
              paragraphs: [
                'اگه تو فینچلی، بارنت، ایلینگ یا هر منطقه دیگه‌ای از لندن سالن داری، یه سایت حرفه‌ای می‌تونه خدمات، نمونه‌کارها، قیمت‌ها و روش رزروت رو یکجا نمایش بده.',
                'صفحات اختصاصی برای خدماتی مثل رنگ مو، فیشیال، لیفت مژه و کوتاهی مو هم به مشتری کمک می‌کنن راحت‌تر اطلاعات موردنیازش رو پیدا کنه.',
              ],
            },
            {
              title: 'رستوران‌ها، کافه‌ها و کسب‌وکارهای غذایی',
              paragraphs: [
                'برای یه رستوران یا کافه، سایت باید منو، ساعت کاری، موقعیت، تصاویر واقعی و روش رزرو یا سفارش رو واضح نمایش بده.',
                'اگه رستوران ایرانی داری، می‌تونی هویت و فرهنگ غذایی خودت رو حفظ کنی و در عین حال تجربه‌ای مناسب مشتری‌های غیرایرانی بسازی.',
              ],
            },
            {
              title: 'فروشگاه‌ها و بیزینس‌های آنلاین',
              paragraphs: [
                'از فروش محصولات زیبایی و پوشاک تا محصولات غذایی و هدایای سفارشی، داشتن فروشگاه اینترنتی می‌تونه امکان فروش مستقیم رو فراهم کنه.',
                'یه فروشگاه خوب باید انتخاب محصول، پرداخت و دریافت اطلاعات سفارش رو برای مشتری ساده کنه.',
              ],
            },
            {
              title: 'شرکت‌های خدماتی',
              paragraphs: [
                'برای تعمیرکارها، شرکت‌های ساختمانی، خدمات نظافت، مهندسی و سایر بیزینس‌های خدماتی، سایت می‌تونه مسیر دریافت درخواست قیمت و تماس مشتری رو ساده‌تر کنه.',
                'صفحات اختصاصی خدمات و محدوده فعالیت هم به مشتری کمک می‌کنن بفهمه آیا بیزینست برای نیازش مناسبه یا نه.',
              ],
            },
          ],
        },
        areasSection: {
          eyebrow: 'مناطق لندن بزرگ',
          heading: 'طراحی سایت و سئو برای مناطق مختلف لندن',
          intro: [
            'لندن یه شهر بزرگه و رفتار جست‌وجوی مشتری‌ها می‌تونه از یه منطقه تا منطقه دیگه متفاوت باشه.',
            'برای مثال، کسی که دنبال آرایشگاه تو فینچلی می‌گرده، ممکنه اصلاً علاقه‌ای به مراجعه به یه سالن در جنوب لندن نداشته باشه.',
            'به همین دلیل، برای بیزینس‌های محلی باید محدوده واقعی خدمات رو در نظر گرفت.',
            'دریچه می‌تونه برای کسب‌وکارهای فعال در مناطق مختلف لندن، از جمله موارد زیر، خدمات طراحی سایت و سئو ارائه بده:',
          ],
          groups: [
            { region: 'شمال لندن', boroughs: ['Finchley', 'Barnet', 'Hendon', 'Golders Green'] },
            { region: 'غرب لندن', boroughs: ['Ealing', 'Acton', 'Hammersmith', 'Chiswick'] },
            { region: 'مرکز لندن', boroughs: ['Westminster', 'Kensington', 'Marylebone'] },
            { region: 'شرق لندن', boroughs: ['Stratford', 'Canary Wharf', 'Hackney'] },
            { region: 'جنوب لندن', boroughs: ['Wimbledon', 'Croydon', 'Clapham'] },
          ],
          remoteNote: [
            'این فهرست به معنی داشتن دفتر دریچه در این مناطق نیست. ما خدمات طراحی و توسعه سایت رو به‌صورت آنلاین برای بیزینس‌های سراسر لندن ارائه می‌کنیم.',
            'برای سئوی محلی هم فقط مناطقی رو هدف قرار می‌دیم که واقعاً با موقعیت یا محدوده خدمات کسب‌وکارت مرتبط باشن.',
          ],
        },
        portfolioSection: {
          eyebrow: 'پروژه‌های واقعی',
          heading: 'نمونه‌کارهای واقعی دریچه',
          intro: [
            'قبل از انتخاب طراح سایت، طبیعیه که بخوای ببینی چه پروژه‌هایی انجام داده.',
            'توی دریچه، روی پروژه‌های مختلفی برای بیزینس‌های فعال در بریتانیا کار کردیم.',
          ],
          items: [
            {
              slug: 'afsoo-beauty',
              title: 'Afsoo Beauty',
              description: 'وب‌سایت سالن زیبایی با تمرکز روی معرفی خدمات، دسترسی به اطلاعات درمان‌ها و مسیر رزرو مشتری.',
            },
            {
              slug: 'precision-barbers',
              title: 'Precision Barbers',
              description: 'وب‌سایت آرایشگاه مردانه با معرفی خدمات، اطلاعات کاربردی و دسترسی به رزرو.',
            },
            {
              slug: 'aryana-cakery',
              title: 'Aryana Cakery',
              description: 'وب‌سایت کیک و شیرینی سفارشی با تمرکز روی نمایش محصولات و ساده‌تر کردن فرایند درخواست سفارش.',
            },
            {
              slug: 'gaswise-engineering',
              title: 'Gaswise Engineering',
              description: 'وب‌سایت خدمات مهندسی و گرمایشی با صفحات اختصاصی خدمات، معرفی پروژه‌ها و مسیر درخواست قیمت.',
            },
          ],
          disclaimer: 'این‌ها نمونه‌هایی از پروژه‌های واقعی ما هستن و لزوماً در لندن قرار ندارن.',
          ctaLabel: 'دیدن همه نمونه‌کارها',
        },
        pricingSection: {
          eyebrow: 'تعرفه‌های شفاف',
          heading: 'قیمت طراحی سایت در لندن چقدره؟',
          intro: [
            'هزینه طراحی سایت به تعداد صفحات، امکانات و نیازهای بیزینست بستگی داره.',
            'توی دریچه سعی کردیم قیمت‌های اولیه رو شفاف نگه داریم.',
          ],
          items: [
            {
              service: 'طراحی سایت حرفه‌ای تا ۱۵ صفحه',
              price: '£399',
              billingNote: 'شروع قیمت',
              anchor: '#website',
              featured: true,
            },
            {
              service: 'طراحی فروشگاه اینترنتی تا ۵۰ محصول',
              price: '£699',
              billingNote: 'شروع قیمت',
              anchor: '#online-shop',
            },
            {
              service: 'راه‌اندازی فروشگاه در Shopify، Amazon یا eBay',
              price: '£199',
              billingNote: 'شروع قیمت',
              anchor: '#marketplace',
            },
            {
              service: 'سئو و پشتیبانی ماهانه',
              price: '£49',
              billingNote: 'در ماه',
              anchor: '#ruzan',
            },
          ],
          notes: ['برای امکانات اختصاصی یا پروژه‌هایی که از محدوده پکیج‌ها بزرگ‌تر هستن، قیمت جداگانه ارائه می‌شه.'],
          ctaLabel: 'مشاهده تعرفه‌های دریچه',
        },
        processSection: {
          eyebrow: 'روند همکاری',
          heading: 'مراحل طراحی سایت با دریچه',
          steps: [
            {
              title: 'اول درباره بیزینست حرف می‌زنیم',
              paragraphs: [
                'از طریق واتساپ یا تماس درباره فعالیتت، مشتری‌های هدفت و امکانات موردنیازت صحبت می‌کنیم.',
                'لازم نیست از قبل اصطلاحات فنی طراحی سایت رو بدونی.',
              ],
            },
            {
              title: 'ساختار و طراحی رو مشخص می‌کنیم',
              paragraphs: ['بر اساس نیاز بیزینست، صفحات، مسیرهای ارتباط با مشتری و سبک بصری سایت مشخص می‌شن.'],
            },
            {
              title: 'سایت رو می‌سازیم',
              paragraphs: ['طراحی رو برای دسکتاپ و موبایل پیاده‌سازی می‌کنیم و امکانات توافق‌شده رو اضافه می‌کنیم.'],
            },
            {
              title: 'بررسی و راه‌اندازی',
              paragraphs: ['قبل از انتشار، صفحات و بخش‌های اصلی سایت رو بررسی می‌کنیم و بازخوردت رو در محدوده پروژه اعمال می‌کنیم.'],
            },
            {
              title: 'پشتیبانی و رشد',
              paragraphs: ['بعد از راه‌اندازی هم می‌تونی از خدمات ماهانه پشتیبانی و سئوی دریچه استفاده کنی.'],
            },
          ],
        },
        faqSection: {
          heading: 'سؤالات متداول درباره طراحی سایت در لندن',
          items: [
            {
              q: 'آیا دریچه دفتر طراحی سایت در لندن داره؟',
              a: 'دریچه یه استودیوی طراحی سایت در بریتانیاست و خدماتش رو به‌صورت آنلاین برای کسب‌وکارهای لندن و سایر شهرها ارائه می‌ده. برای شروع پروژه نیازی به مراجعه حضوری نیست.',
            },
            {
              q: 'آیا می‌تونم تمام مراحل طراحی سایت رو به فارسی انجام بدم؟',
              a: 'بله. می‌تونی درباره نیازها، طراحی و تغییرات سایت به فارسی با ما صحبت کنی.',
            },
            {
              q: 'سایتم برای مشتری‌های انگلیسی طراحی می‌شه یا ایرانی؟',
              a: 'این موضوع به بازار هدفت بستگی داره. اگه مشتری‌های اصلیت انگلیسی‌زبان هستن، سایت رو با اولویت محتوای انگلیسی طراحی می‌کنیم. سایت دو زبانه هم قابل انجامه.',
            },
            {
              q: 'طراحی سایت در لندن چقدر هزینه داره؟',
              a: 'پکیج طراحی سایت دریچه از £399 شروع می‌شه. هزینه نهایی به تعداد صفحات، امکانات و محدوده پروژه بستگی داره.',
            },
            {
              q: 'آیا می‌تونید برای بیزینسم تو گوگل هم سئو انجام بدید؟',
              a: 'بله. دریچه خدمات سئو سایت، تولید محتوا و سئو محلی ارائه می‌ده. محدوده کار و هزینه بر اساس پکیج یا نیاز پروژه مشخص می‌شه.',
            },
            {
              q: 'آیا امکان اضافه کردن رزرو آنلاین وجود داره؟',
              a: 'بله، می‌شه بسته به نوع بیزینس، ابزار رزرو موجود رو به سایت متصل کرد یا راهکار مناسب دیگه‌ای در نظر گرفت. امکانات و هزینه احتمالی جداگانه بررسی می‌شن.',
            },
            {
              q: 'آیا بعد از طراحی سایت می‌تونم خودم محتوای سایت رو تغییر بدم؟',
              a: 'بسته به ساختار و پلتفرم انتخاب‌شده، امکان مدیریت محتوای سایت می‌تونه متفاوت باشه. این موضوع رو قبل از شروع پروژه مشخص می‌کنیم.',
            },
          ],
        },
        finalCta: {
          heading: 'برای بیزینست تو لندن یه سایت درست‌وحسابی بسازیم',
          paragraphs: [
            'فرقی نمی‌کنه تازه بیزینست رو راه انداخته باشی یا چند ساله تو لندن فعالیت می‌کنی.',
            'اگه فکر می‌کنی سایت فعلیت اون چیزی نیست که باید باشه، یا هنوز سایت نداری و می‌خوای حرفه‌ای شروع کنی، می‌تونیم درباره ایده‌ت صحبت کنیم.',
            'ما زبان همدیگرو می‌فهمیم و می‌دونیم چرا مهمه سایتت برای مشتری‌های واقعی بازار بریتانیا طراحی شده باشه.',
          ],
          primaryCta: 'بیا درباره سایتت حرف بزنیم',
          secondaryCta: 'تعرفه‌های طراحی سایت',
          contactLinkLabel: 'یا فرم تماس رو پر کن',
        },
      },

      en: {
        seo: {
          title: 'Website Design London from £399 | Daricheh',
          description:
            'Professional website design in London from £399. Daricheh creates modern websites, ecommerce stores and SEO solutions for London small businesses.',
          primaryKeyword: 'Website Design London',
          secondaryKeywords: [
            'Web Design London',
            'Small Business Website Design London',
            'Affordable Website Design London',
            'London SEO Services',
          ],
        },
        breadcrumbLabel: 'Website Design in London',
        eyebrow: 'Remote UK Studio · Serving London',
        hero: {
          h1: 'Website Design in London | For Small Businesses',
          subtitle: 'Thoughtful websites for businesses building their future in London.',
          paragraphs: [
            'Running a business in London means working in a market where customers have plenty of choices.',
            'Whether you operate a beauty salon in Finchley, a café in Ealing, an independent shop in Kensington or a service business covering several London boroughs, your website should help people understand what makes your business worth choosing.',
            'At Daricheh, we design modern, practical websites for independent businesses across London.',
            'Our work combines clean visual design, mobile-friendly development, clear customer journeys and a strong foundation for search visibility.',
            'Professional website design starts from £399.',
          ],
          primaryCta: "Let's Talk About Your Website",
          secondaryCta: 'Explore Our Work',
        },
        whyCity: {
          eyebrow: 'The London Market',
          heading: 'Your London Business Deserves More Than a Basic Website',
          paragraphsBeforeSearch: [
            'A website should do more than confirm that your business exists.',
            'It should help potential customers find the information they need, understand your services and take the next step.',
            'Consider someone looking for a beauty salon in North London.',
            'They may search for a specific treatment near their home or workplace.',
            'Someone looking for a café in West London may want to see the menu, opening hours and atmosphere before visiting.',
            'A customer looking for a local tradesperson may want to understand the services offered, check the areas covered and request a quotation.',
            'These customers have different needs, but they share one expectation: finding useful information quickly.',
            'A well-designed website brings together your services, business identity, practical details and contact options in one accessible place.',
            'It should work just as well on a smartphone as it does on a desktop computer.',
          ],
        },
        positioning: {
          eyebrow: 'Tailored Approach',
          heading: 'Web Design That Reflects Your Business',
          paragraphs: [
            'No two businesses are exactly alike.',
            'A salon website has different requirements from an online shop or engineering company.',
            'That is why we start by understanding what your business does and how customers interact with it.',
            'We consider the information visitors need, the actions they should be able to complete and the visual impression your website should create.',
            'For some businesses, the priority is appointment bookings.',
            'For others, it may be quotation requests, product sales or simply making services easier to understand.',
            'Our approach is to create a website that supports those goals without unnecessary complexity.',
          ],
        },
        servicesSection: {
          eyebrow: 'Our Services',
          heading: 'Our Website Design Services in London',
          items: [
            {
              title: 'Small Business Website Design',
              paragraphs: [
                'We create professional websites for independent businesses, service providers and growing companies.',
                'Your website can include dedicated service pages, business information, portfolios, enquiry forms and clear calls to action.',
                'Our standard website design package starts at £399 for up to 15 pages.',
              ],
              hrefPath: 'web-design',
              linkLabel: 'Explore web design',
            },
            {
              title: 'Ecommerce Website Design',
              paragraphs: [
                'If you sell products online, your website needs more than attractive product photographs.',
                'Customers should be able to browse products, understand prices, review relevant delivery information and complete purchases through a straightforward checkout.',
                'Our ecommerce website packages start at £699 for up to 50 products.',
                'We also offer setup services for platforms such as Shopify, Amazon and eBay.',
              ],
              hrefPath: 'ecommerce',
              linkLabel: 'Explore ecommerce',
            },
            {
              title: 'Website Redesign',
              paragraphs: [
                'An outdated website can make an established business appear less professional than it really is.',
                "We help businesses improve their website's visual design, navigation, mobile experience and content structure.",
                'Where an existing website has search visibility, we also consider how redesign changes may affect URLs and SEO.',
              ],
              hrefPath: 'website-redesign',
              linkLabel: 'Explore website redesign',
            },
            {
              title: 'SEO Services',
              paragraphs: [
                'A professional website provides the foundation, but search visibility requires ongoing attention.',
                'Our SEO services can include keyword research, on-page optimisation, content development, internal linking and technical improvements.',
                'We focus on relevant search opportunities rather than promising unrealistic rankings.',
              ],
              hrefPath: 'seo',
              linkLabel: 'Explore SEO services',
            },
            {
              title: 'Local SEO and Google Maps',
              paragraphs: [
                'For businesses serving customers in specific parts of London, local search can be particularly important.',
                'We help businesses develop a more consistent online presence through relevant service pages, location information and Google Business Profile optimisation.',
                'Local SEO should reflect where your business actually operates rather than targeting unrelated areas.',
              ],
              hrefPath: 'local-seo',
              linkLabel: 'Explore local SEO',
            },
            {
              title: 'Website Maintenance and Support',
              paragraphs: [
                'Your website may need updates, new content and ongoing maintenance after launch.',
                'Daricheh offers monthly packages starting from £49, with maintenance, website changes and SEO activities depending on the selected package.',
              ],
              hrefPath: 'website-support',
              linkLabel: 'Explore website support',
            },
          ],
        },
        industriesSection: {
          eyebrow: 'Industries We Serve',
          heading: 'Websites for Different London Industries',
          items: [
            {
              title: 'Beauty Salons, Barbers and Aesthetic Businesses',
              paragraphs: [
                "London's beauty and grooming businesses often need websites that clearly present their services and make appointments easier to arrange.",
                'Useful features may include treatment descriptions, pricing information, genuine galleries, booking integrations and location details.',
                'Dedicated service pages can help customers understand the difference between treatments before making an appointment.',
              ],
            },
            {
              title: 'Restaurants, Cafés and Food Businesses',
              paragraphs: [
                'A restaurant website should reflect the atmosphere of the business while making essential information easy to find.',
                'Menus, opening hours, location, photographs and reservation or ordering options should all work together.',
                'For restaurants with a distinctive cultural identity, the website can also communicate the story behind the food and the business.',
              ],
            },
            {
              title: 'Independent Retailers and Online Shops',
              paragraphs: [
                'For retailers, the website may serve as both a storefront and a sales platform.',
                'We focus on product presentation, straightforward navigation, mobile usability and a clear purchasing process.',
                'For businesses already selling through marketplaces, an independent website may provide another way to develop their brand and customer relationships.',
              ],
            },
            {
              title: 'Trades and Professional Services',
              paragraphs: [
                'Heating engineers, property services, cleaning companies and other service businesses need websites that make their capabilities clear.',
                'Customers may want to understand which services are offered, where the business operates and how to request help.',
                'Well-organised service pages and enquiry forms can make that process easier.',
              ],
            },
          ],
        },
        areasSection: {
          eyebrow: 'Greater London Coverage',
          heading: "Website Design Across London's Boroughs",
          intro: [
            'London is not one uniform local market.',
            'A business serving customers in Finchley may have different priorities from one operating in Canary Wharf or Wimbledon.',
            'Location, customer expectations and realistic service areas can influence website content and local SEO.',
            'Daricheh provides remote website design services to businesses throughout Greater London, including:',
          ],
          groups: [
            { region: 'North London', boroughs: ['Finchley', 'Barnet', 'Hendon', 'Golders Green'] },
            { region: 'West London', boroughs: ['Ealing', 'Acton', 'Hammersmith', 'Chiswick'] },
            { region: 'Central London', boroughs: ['Westminster', 'Kensington', 'Marylebone'] },
            { region: 'East London', boroughs: ['Stratford', 'Canary Wharf', 'Hackney'] },
            { region: 'South London', boroughs: ['Wimbledon', 'Croydon', 'Clapham'] },
          ],
          remoteNote: [
            "We don't claim to have physical offices in these areas.",
            'Our web design service is delivered remotely, allowing London businesses to work with us without arranging in-person meetings.',
            'Where local search optimisation is appropriate, we focus on the genuine areas your business serves.',
          ],
        },
        portfolioSection: {
          eyebrow: 'Selected Projects',
          heading: 'Explore Our Website Design Portfolio',
          intro: [
            "The best way to understand a design studio's work is to see real projects.",
            'Daricheh has worked on websites for businesses across different industries in the UK.',
          ],
          items: [
            {
              slug: 'afsoo-beauty',
              title: 'Afsoo Beauty',
              description:
                'A beauty business website designed to present treatments, provide useful customer information and make booking options accessible.',
            },
            {
              slug: 'precision-barbers',
              title: 'Precision Barbers',
              description:
                'A barbershop website focused on showcasing services and giving customers a straightforward path to booking.',
            },
            {
              slug: 'aryana-cakery',
              title: 'Aryana Cakery',
              description:
                'A bespoke cake business website built around presenting products and simplifying customer enquiries.',
            },
            {
              slug: 'gaswise-engineering',
              title: 'Gaswise Engineering',
              description:
                'A heating and engineering website with dedicated service information, project examples and quotation options.',
            },
          ],
          disclaimer:
            'These are genuine portfolio projects, although they are not presented as London-based client work.',
          ctaLabel: 'Explore Our Portfolio',
        },
        pricingSection: {
          eyebrow: 'Transparent Starting Prices',
          heading: 'How Much Does Website Design Cost in London?',
          intro: [
            'Website design prices vary depending on the size and requirements of the project.',
            'At Daricheh, we aim to keep our starting prices straightforward.',
          ],
          items: [
            {
              service: 'Business website design, up to 15 pages',
              price: '£399',
              billingNote: 'Starting price',
              anchor: '#website',
              featured: true,
            },
            {
              service: 'Ecommerce website, up to 50 products',
              price: '£699',
              billingNote: 'Starting price',
              anchor: '#online-shop',
            },
            {
              service: 'Shopify, Amazon or eBay store setup',
              price: '£199',
              billingNote: 'Starting price',
              anchor: '#marketplace',
            },
            {
              service: 'Monthly website support and SEO',
              price: '£49',
              billingNote: '/month',
              anchor: '#ruzan',
            },
          ],
          notes: [
            'Additional functionality, larger websites and bespoke integrations may require a separate quotation.',
            'Our aim is to help you understand the likely scope and cost before committing to a project.',
          ],
          ctaLabel: 'View Website Design Prices',
        },
        processSection: {
          eyebrow: 'Our Process',
          heading: 'How We Work',
          steps: [
            {
              title: 'Understanding Your Business',
              paragraphs: [
                'We begin by discussing your services, customers and website requirements.',
                'This helps us establish what the website needs to achieve.',
              ],
            },
            {
              title: 'Planning the Website',
              paragraphs: [
                'We outline the website structure, important pages, key functionality and visual direction.',
                'The aim is to create a clear customer journey before development begins.',
              ],
            },
            {
              title: 'Design and Development',
              paragraphs: [
                'We develop the website with attention to responsive layouts, readability and usability.',
                'The agreed functionality is implemented as part of the project.',
              ],
            },
            {
              title: 'Review and Launch',
              paragraphs: [
                'Before launch, we review the key pages and functionality.',
                'We incorporate feedback within the agreed project scope and prepare the website for publication.',
              ],
            },
            {
              title: 'Ongoing Support',
              paragraphs: [
                'After launch, you can choose ongoing maintenance and SEO services if your business needs them.',
              ],
            },
          ],
        },
        whyDarichehSection: {
          eyebrow: 'Why Daricheh',
          heading: 'Why Choose Daricheh for Your London Website?',
          items: [
            {
              title: 'Design with a Purpose',
              paragraphs: [
                'We believe a website should combine visual quality with practical functionality.',
                'A well-designed website should help customers understand your business, not distract them with unnecessary effects.',
              ],
            },
            {
              title: 'Clear Communication',
              paragraphs: [
                'Daricheh is a small, independent studio.',
                "You'll communicate directly with the people working on your website rather than navigating complicated agency structures.",
              ],
            },
            {
              title: 'Experience Across Different Industries',
              paragraphs: [
                'Our portfolio includes beauty, hospitality, retail and technical service businesses.',
                'Each industry requires a different approach to content, design and customer interaction.',
              ],
            },
            {
              title: 'Support for Iranian-Owned Businesses',
              paragraphs: [
                'Our team also offers a particular advantage for Iranian entrepreneurs operating in London.',
                'We can discuss your website project in Persian while developing an English-language website for your wider UK customer base.',
                'Bilingual website options are available where appropriate.',
              ],
            },
          ],
        },
        faqSection: {
          heading: 'Frequently Asked Questions',
          items: [
            {
              q: 'How much does a website cost in London?',
              a: 'Our standard website design package starts at £399 for up to 15 pages. The final cost depends on your requirements and any additional functionality.',
            },
            {
              q: 'Does Daricheh have an office in London?',
              a: 'We provide website design services remotely to London businesses. Our service does not depend on having a physical office in the city.',
            },
            {
              q: 'Can you redesign my existing website?',
              a: 'Yes. We can review an existing website and discuss a redesign that improves its layout, usability and content structure.',
            },
            {
              q: 'Do you offer SEO for London businesses?',
              a: 'Yes. We provide SEO and local SEO services, including relevant page optimisation, content planning and Google Business Profile improvements.',
            },
            {
              q: 'Can my website include online booking?',
              a: 'Yes, depending on the requirements. We can discuss integration with a suitable booking platform or an alternative solution.',
            },
            {
              q: 'Can you build an ecommerce website?',
              a: 'Yes. Our ecommerce website packages start at £699 for up to 50 products. Larger or more complex shops can be quoted separately.',
            },
            {
              q: 'Do you create bilingual websites?',
              a: 'Yes. We can create websites in English and Persian when both languages are relevant to the intended audience.',
            },
            {
              q: 'Will I be able to update my website after launch?',
              a: "This depends on the platform and agreed project requirements. We'll discuss content management options before development begins.",
            },
          ],
        },
        finalCta: {
          heading: "Let's Build a Website That Works for Your London Business",
          paragraphs: [
            "Whether you're starting something new or improving an established business, your website should reflect the quality of what you offer.",
            'At Daricheh, we create thoughtful digital experiences for independent businesses across London and the wider UK.',
            "If you're planning a new website, redesign or online shop, we'd be happy to hear about your project.",
          ],
          primaryCta: "Let's Talk About Your Website",
          secondaryCta: 'View Our Pricing',
          contactLinkLabel: 'Or use our contact form',
        },
      },
    },
};

const ukCityLandingPagesBilingual: CityLandingPageData[] = ukCityLandingPagesFa.map((city) => {
  const enBundle = ukCityLandingContentEn[city.slug];
  if (!enBundle) return city;
  return {
    ...city,
    availableLangs: ['fa', 'en'],
    heroImage: {
      ...city.heroImage,
      en: enBundle.heroImage,
    },
    images: {
      whyCity: { ...city.images.whyCity, alt: { ...city.images.whyCity.alt, en: enBundle.imagesAltEn.whyCity } },
      positioning: {
        ...city.images.positioning,
        alt: { ...city.images.positioning.alt, en: enBundle.imagesAltEn.positioning },
      },
      process: { ...city.images.process, alt: { ...city.images.process.alt, en: enBundle.imagesAltEn.process } },
    },
    content: {
      ...city.content,
      en: enBundle.content,
    },
  };
});

export const cityLandingPages: CityLandingPageData[] = [londonLandingPage, ...ukCityLandingPagesBilingual];

export const cityLandingPagesFor = (lang: Lang): CityLandingPageData[] =>
  cityLandingPages.filter((c) => c.availableLangs.includes(lang) && Boolean(c.content[lang]));

export const getCityLandingPage = (slug: string): CityLandingPageData => {
  const found = cityLandingPages.find((c) => c.slug === slug);
  if (!found) {
    throw new Error(`Unknown city landing page slug: ${slug}`);
  }
  return found;
};

export const cityLandingTitle = (city: CityLandingPageData, lang: Lang) =>
  city.content[lang]?.breadcrumbLabel ?? city.cityNameEn;
