import type { Lang, Localized } from '@/i18n';
import type { QA, ServiceSlug } from './services';
import type { MonthlyPackageId, OneOffServiceId } from './pricing';

export type LandingSlug =
  | 'web-design-iranian-businesses-uk'
  | 'restaurant-website-design-uk'
  | 'beauty-salon-website-design-uk'
  | 'ecommerce-website-design-uk'
  | 'google-maps-seo-uk';

export type LandingSection =
  | {
      kind: 'prose';
      heading: string;
      paragraphs: string[];
    }
  | {
      kind: 'bullets';
      heading: string;
      intro?: string[];
      items: { title?: string; text: string }[];
    }
  | {
      kind: 'cards';
      heading: string;
      intro?: string[];
      items: { heading: string; paragraphs: string[] }[];
    }
  | {
      kind: 'portfolio';
      heading: string;
      paragraphs: string[];
      caseStudySlugs: string[];
    }
  | {
      kind: 'pricing';
      heading: string;
      paragraphs: string[];
    }
  | {
      kind: 'process';
      heading: string;
      steps: { title?: string; text: string }[];
    };

export interface LandingLocaleContent {
  seo: {
    title: string;
    description: string;
    primaryKeyword: string;
    relatedPhrases: string[];
  };
  breadcrumbLabel: string;
  eyebrow: string;
  hero: {
    h1: string;
    lead: string;
    primaryCta: string;
    secondaryCta: string;
  };
  sections: LandingSection[];
  faqHeading: string;
  faqs: QA[];
  finalCta: {
    heading: string;
    text: string;
    button: string;
  };
  relatedLinks: {
    label: string;
    description: string;
    path: string;
  }[];
}

export interface LandingPageData {
  id: 'LP001' | 'LP002' | 'LP003' | 'LP004' | 'LP005';
  slug: LandingSlug;
  parentService: ServiceSlug;
  serviceTypeEn: string;
  secondaryCtaPath: string;
  heroImage: {
    src: string;
    width: number;
    height: number;
    alt: Localized;
  };
  pricingHighlights: {
    oneOff?: OneOffServiceId[];
    monthly?: MonthlyPackageId[];
  };
  /** Services that should link contextually to this landing page */
  linkedFromServices: ServiceSlug[];
  /** Portfolio case studies that should link contextually to this landing page */
  linkedFromCaseStudies: string[];
  content: Record<Lang, LandingLocaleContent>;
}

export const landingPages: LandingPageData[] = [
  /* ==========================================================================
     LP001 — Website Design for Iranian Businesses
     ========================================================================== */
  {
    id: 'LP001',
    slug: 'web-design-iranian-businesses-uk',
    parentService: 'web-design',
    serviceTypeEn: 'Website Design for Iranian-Owned Businesses in the UK',
    secondaryCtaPath: 'work',
    heroImage: {
      src: '/images/blog/instagram-vs-website-small-business-uk.webp',
      width: 1200,
      height: 800,
      alt: {
        fa: 'طراحی وب‌سایت حرفه‌ای برای کسب‌وکارهای ایرانی در بریتانیا',
        en: 'Small business owners reviewing a modern website interface for their UK business',
      },
    },
    pricingHighlights: {
      oneOff: ['website', 'online-shop', 'marketplace'],
    },
    linkedFromServices: ['web-design', 'website-redesign'],
    linkedFromCaseStudies: ['precision-barbers', 'gaswise-engineering'],
    content: {
      fa: {
        seo: {
          title: 'طراحی سایت برای کسب‌وکارهای ایرانی در انگلیس | دریچه',
          description:
            'طراحی سایت برای کسب‌وکارهای ایرانی در بریتانیا؛ ارتباط به فارسی، وب‌سایت مناسب مشتری انگلیسی‌زبان، شروع قیمت از £399. با دریچه حرف بزن.',
          primaryKeyword: 'طراحی سایت در انگلیس',
          relatedPhrases: [
            'طراحی سایت برای ایرانیان در انگلیس',
            'طراحی وب‌سایت در بریتانیا',
            'طراح سایت فارسی زبان',
          ],
        },
        breadcrumbLabel: 'طراحی سایت برای کسب‌وکارهای ایرانی',
        eyebrow: 'طراحی سایت در بریتانیا',
        hero: {
          h1: 'طراحی سایت برای کسب‌وکارهای ایرانی در انگلیس',
          lead: 'با ما فارسی حرف بزن، برای مشتری‌های بریتانیایی حرفه‌ای دیده شو. دریچه به کسب‌وکارهای ایرانی در بریتانیا کمک می‌کنه سایتی داشته باشن که هم شخصیت برندشون رو نشان بده و هم مسیر تماس و خرید رو برای مشتری ساده کنه.',
          primaryCta: 'درباره سایتت تو واتساپ حرف بزنیم',
          secondaryCta: 'نمونه‌کارها رو ببین',
        },
        sections: [
          {
            kind: 'prose',
            heading: 'برای شروع، لازم نیست همه‌چیز رو از قبل بدونی',
            paragraphs: [
              'شاید تازه مغازه، سالن، رستوران یا کسب‌وکار خدماتی‌ات رو راه انداختی. شاید هم چند ساله مشتری داری، ولی آدرس سایتت هنوز روی کارت ویزیت نیست. بعضی‌ها هم سایت دارن، اما ظاهرش قدیمی شده، روی موبایل خوب کار نمی‌کنه یا هیچ‌کس از طریقش پیام نمی‌ده.',
              'ما ازت انتظار نداریم اصطلاحات فنی مثل هاست، دامنه، سئو یا سرعت بارگذاری رو بلد باشی. اول درباره خود بیزینست حرف می‌زنیم: مشتری‌هات کی هستن؟ بیشتر تلفنی تماس می‌گیرن یا آنلاین سفارش می‌دن؟ کدوم خدمات برات سودآورترن؟ بعد بر اساس همین جواب‌ها پیشنهاد می‌دیم چه سایتی واقعاً به کارت میاد؛ نه سایتی با امکانات اضافی که فقط هزینه رو بالا ببره.',
            ],
          },
          {
            kind: 'prose',
            heading: 'سایت باید برای مشتری اصلی تو ساخته بشه',
            paragraphs: [
              'اینکه صاحب کسب‌وکار ایرانیه، به این معنی نیست که سایت حتماً باید فارسی باشه. اگر مخاطبت مردم بریتانیا هستن، در بیشتر پروژه‌ها نسخه انگلیسیِ روان و مناسب بازار UK انتخاب منطقی‌تریه. اگر بخش مهمی از مشتری‌هات فارسی‌زبانن، می‌تونیم نسخه فارسی رو هم در نظر بگیریم. زبان سایت رو بر اساس مشتری واقعی انتخاب می‌کنیم، نه صرفاً زبان خودمون.',
              'وب‌سایت خوب باید تو چند ثانیه جواب این سؤال‌ها رو بده: چه کاری انجام می‌دی؟ کجا هستی یا کجا خدمات می‌دی؟ چرا باید بهت اعتماد کرد؟ و چطوری می‌شه باهات تماس گرفت؟ بقیه طراحی باید به همین چهار جواب کمک کنه.',
            ],
          },
          {
            kind: 'bullets',
            heading: 'چه نوع سایتی می‌تونیم برات بسازیم؟',
            items: [
              {
                title: 'سایت معرفی خدمات',
                text: 'برای سالن، تعمیرکار، مشاور، آتلیه، کافه یا هر کسب‌وکاری که می‌خواد خدمات، قیمت‌های قابل ارائه و راه ارتباطی مشخص داشته باشه.',
              },
              {
                title: 'بازطراحی سایت موجود',
                text: 'وقتی سایت فعلی کند، شلوغ یا قدیمیه و مشتری به‌سختی اطلاعات مهم رو پیدا می‌کنه.',
              },
              {
                title: 'فروشگاه اینترنتی',
                text: 'برای معرفی محصول، سبد خرید، پرداخت و مدیریت سفارش؛ امکانات دقیق با توجه به مدل فروش مشخص می‌شه.',
              },
              {
                title: 'سایت دوزبانه',
                text: 'وقتی واقعاً دو گروه مشتری با زبان‌های متفاوت داری؛ با مسیر و محتوای مناسب هر زبان، نه ترجمه ماشینی عجولانه.',
              },
            ],
          },
          {
            kind: 'cards',
            heading: 'توی طراحی به چه چیزهایی توجه می‌کنیم؟',
            items: [
              {
                heading: 'موبایل اول، چون خیلی از مشتری‌ها از گوشی میان',
                paragraphs: [
                  'صفحه‌ها باید روی موبایل راحت خوانده بشن، دکمه تماس دیده بشه و فرم‌ها وقت مشتری رو نگیرن. عکس‌های خیلی سنگین و انیمیشن‌های بی‌دلیل، تجربه کاربر رو خراب می‌کنن.',
                ],
              },
              {
                heading: 'محتوایی که برای مشتری قابل فهم باشه',
                paragraphs: [
                  'تیترهای روشن، معرفی خدمات بدون اصطلاحات نامفهوم، عکس‌های واقعی و پاسخ به سؤال‌های معمول، از ده‌ها جمله تبلیغاتی اثرگذارترن. اطلاعات واقعی کسب‌وکارت رو از خودت می‌گیریم؛ چیزی درباره نتایج یا سابقه‌ات اختراع نمی‌کنیم.',
                ],
              },
              {
                heading: 'زیرساخت مناسب برای رشد بعدی',
                paragraphs: [
                  'از اول به ساختار صفحه‌ها، لینک‌ها، عنوان‌های سئو و امکان اضافه‌کردن خدمات جدید فکر می‌کنیم. داشتن سایت به‌تنهایی رتبه گوگل رو تضمین نمی‌کنه، ولی زیرساخت درست باعث می‌شه سئوی بعدی روی پایه بهتری انجام بشه.',
                ],
              },
            ],
          },
          {
            kind: 'portfolio',
            heading: 'چند نمونه از کارهایی که می‌تونی ببینی',
            paragraphs: [
              'پروژه‌های Precision Barbers، Afsoo Beauty، GasWise Engineering و Bella Café نمونه‌هایی از نوع کسب‌وکارهایی هستن که با طراحی وب می‌شه به نیازهای متفاوت‌شون پاسخ داد. برای قضاوت بهتر، صفحه نمونه‌کار هر پروژه رو ببین و درباره ساختار، تجربه موبایل و مسیر تماسش سؤال بپرس؛ بدون اینکه صرفاً به تصویر اول سایت اکتفا کنی.',
            ],
            caseStudySlugs: ['precision-barbers', 'afsoo-beauty', 'gaswise-engineering', 'bella-cafe'],
          },
          {
            kind: 'pricing',
            heading: 'قیمت طراحی سایت چقدره؟',
            paragraphs: [
              'قیمت پایه طراحی یا بازطراحی سایت در دریچه £399 برای حداکثر ۱۵ صفحه است و هر صفحه اضافه £10 هزینه دارد. طراحی فروشگاه اینترنتی از £699 برای حداکثر ۵۰ محصول شروع می‌شود. راه‌اندازی فروش در پلتفرم‌هایی مثل Shopify، Amazon یا eBay هم از £199 است. امکانات اختصاصی، اتصال سرویس‌های پولی و هزینه‌های طرف سوم پس از بررسی نیازها مشخص می‌شوند.',
              'اگر بعد از راه‌اندازی به محتوا، سئو و نگهداری نیاز داشته باشی، طرح‌های ماهانه از £49 شروع می‌شن. قرار نیست بدون نیاز واقعی، پکیج ماهانه بهت تحمیل کنیم.',
            ],
          },
          {
            kind: 'process',
            heading: 'همکاری با دریچه چه مراحلی داره؟',
            steps: [
              { title: 'گفت‌وگوی اولیه', text: 'کسب‌وکار، مخاطب و هدف سایتت رو می‌شناسیم.' },
              { title: 'ساختار و پیشنهاد', text: 'صفحه‌های لازم، مسیر کاربر و امکانات رو مشخص می‌کنیم.' },
              { title: 'طراحی و بازبینی', text: 'نسخه اولیه رو بررسی می‌کنی و بازخورد می‌دی.' },
              { title: 'انتشار و قدم بعدی', text: 'سایت رو پس از تأیید آماده انتشار می‌کنیم و درباره نگهداری و رشدش تصمیم می‌گیریم.' },
            ],
          },
        ],
        faqHeading: 'سؤال‌های پرتکرار',
        faqs: [
          {
            q: 'حتماً باید سایتم فارسی و انگلیسی باشه؟',
            a: 'نه. برای خیلی از کسب‌وکارهای ایرانی در UK یک سایت انگلیسیِ درست از یک سایت دوزبانه نیمه‌کاره مفیدتره. اگر مخاطب فارسی‌زبان هم داری، نسخه دوم رو با برنامه اضافه می‌کنیم.',
          },
          {
            q: 'اگر متن و عکس آماده نداشته باشم چی؟',
            a: 'می‌تونیم کمک کنیم فهرست اطلاعات موردنیاز رو مشخص کنی. برای ادعاها، نمونه‌کارها، مجوزها و عکس‌های کسب‌وکار، اطلاعات و تأیید نهایی باید از طرف خودت باشه.',
          },
          {
            q: 'سایت جدیدم حتماً تو صفحه اول گوگل میاد؟',
            a: 'خیر. طراحی خوب، سرعت مناسب و ساختار فنی به دیده‌شدن کمک می‌کنن، اما رتبه و زمان رسیدن به نتیجه به رقابت، محتوا، موقعیت و عوامل متعدد بستگی داره.',
          },
          {
            q: 'بعد از انتشار می‌تونم سایت رو تغییر بدم؟',
            a: 'بله. قبل از شروع درباره روش مدیریت محتوا و نوع پشتیبانی توافق می‌کنیم. تغییرات بزرگ یا امکانات جدید ممکنه هزینه جدا داشته باشن.',
          },
          {
            q: 'فقط با کسب‌وکارهای ایرانی کار می‌کنین؟',
            a: 'تمرکز این صفحه روی کسب‌وکارهای ایرانیه، چون می‌تونیم تمام روند پروژه رو به فارسی پیش ببریم؛ اما طراحی سایت برای مشتریان انگلیسی‌زبان هم بخش اصلی کارمونه.',
          },
        ],
        finalCta: {
          heading: 'بیایم درباره سایت تو حرف بزنیم',
          text: 'لازم نیست همین الان بدونی چند صفحه می‌خوای یا کدوم تکنولوژی بهتره. فقط بگو کسب‌وکارت چیه، الان سایت داری یا نه و دوست داری مشتری بعد از دیدن سایت چه کاری انجام بده. از همون‌جا شروع می‌کنیم.',
          button: 'پیام دادن به دریچه در واتساپ',
        },
        relatedLinks: [
          {
            label: 'خدمات طراحی سایت دریچه',
            description: 'جزئیات کامل خدمات طراحی سایت، امکانات و روند کار.',
            path: 'web-design',
          },
          {
            label: 'نمونه‌کارهای دریچه',
            description: 'ساختار، تجربه موبایل و مسیر تماس پروژه‌های واقعی را بررسی کن.',
            path: 'work',
          },
          {
            label: 'تعرفه‌ها و پکیج‌ها',
            description: 'مقایسه شفاف هزینه‌های یک‌باره و پکیج‌های ماهانه.',
            path: 'pricing',
          },
          {
            label: 'طراحی سایت در لندن برای کسب‌وکارهای ایرانی',
            description: 'خدمات طراحی سایت، فروشگاه اینترنتی، سئو و پشتیبانی برای بیزینس‌های فعال در مناطق مختلف لندن.',
            path: 'web-design-london',
          },
          {
            label: 'طراحی سایت در منچستر برای کسب‌وکارهای ایرانی',
            description: 'طراحی سایت حرفه‌ای، فروشگاه آنلاین و سئو محلی برای بیزینس‌های منچستر بزرگ.',
            path: 'web-design-manchester',
          },
          {
            label: 'طراحی سایت در بیرمنگام برای کسب‌وکارهای ایرانی',
            description: 'وب‌سایت شرکتی، فروشگاهی و سئوی محلی برای کسب‌وکارهای بیرمنگام.',
            path: 'web-design-birmingham',
          },
          {
            label: 'طراحی سایت در لیدز برای کسب‌وکارهای ایرانی',
            description: 'طراحی سایت، فروشگاه اینترنتی و سئوی محلی برای بیزینس‌های لیدز.',
            path: 'web-design-leeds',
          },
          {
            label: 'طراحی سایت در لیورپول برای کسب‌وکارهای ایرانی',
            description: 'طراحی سایت مدرن و سئوی محلی ویژه کسب‌وکارهای ایرانی در لیورپول.',
            path: 'web-design-liverpool',
          },
          {
            label: 'طراحی سایت در شفیلد برای کسب‌وکارهای ایرانی',
            description: 'طراحی سایت، بازطراحی و پشتیبانی ماهانه برای بیزینس‌های شفیلد.',
            path: 'web-design-sheffield',
          },
          {
            label: 'طراحی سایت در نیوکاسل برای کسب‌وکارهای ایرانی',
            description: 'طراحی سایت و سئوی محلی برای کسب‌وکارهای فعال در Newcastle upon Tyne.',
            path: 'web-design-newcastle',
          },
          {
            label: 'طراحی سایت در کاردیف برای کسب‌وکارهای ایرانی',
            description: 'طراحی سایت حرفه‌ای و سئوی محلی برای بیزینس‌های ایرانی در کاردیف.',
            path: 'web-design-cardiff',
          },
          {
            label: 'اینستاگرام دارم؛ واقعاً به سایت هم نیاز دارم؟',
            description: 'بررسی نقش سایت در کنار اینستاگرام برای کسب‌وکارهای کوچک در بریتانیا.',
            path: 'blog/instagram-vs-website-small-business-uk',
          },
        ],
      },
      en: {
        seo: {
          title: 'Website Design for Iranian Businesses in the UK | Daricheh',
          description:
            'Speak to us in Persian, connect with your UK customers through a well-designed website. Daricheh builds service websites, redesigns and online shops from £399.',
          primaryKeyword: 'website design for Iranian businesses UK',
          relatedPhrases: [
            'Persian-speaking web designer UK',
            'website design UK',
            'small business web design',
          ],
        },
        breadcrumbLabel: 'Website Design for Iranian Businesses',
        eyebrow: 'UK Web Design',
        hero: {
          h1: 'Website Design for Iranian-Owned Businesses in the UK',
          lead: 'Tell us about your business in Persian. Give your customers a website that feels right for the British market. Daricheh combines straightforward communication with thoughtful design, clear content and practical ways for people to enquire or buy.',
          primaryCta: 'Talk to us about your website on WhatsApp',
          secondaryCta: 'Explore our work',
        },
        sections: [
          {
            kind: 'prose',
            heading: "You run the business. You shouldn't have to learn web jargon first.",
            paragraphs: [
              "Perhaps you're opening a café, salon or specialist shop. Maybe your business is established, but your only online presence is Instagram. Or perhaps you already have a website and know it isn't doing your work justice: the mobile experience is frustrating, the services are hard to find and enquiries are inconsistent.",
              "You don't need a technical specification to get started. We begin with how your business actually works. Who are you trying to reach? What do customers ask before getting in touch? Do they want a booking link, a phone number, a quote or a checkout? We use those answers to shape an appropriate website rather than filling it with features you may never use.",
            ],
          },
          {
            kind: 'prose',
            heading: "An Iranian-owned business doesn't necessarily need a Persian-language website",
            paragraphs: [
              'This is one of the most important decisions to get right. If most of your customers live in the UK and search in English, your main website should normally be written in natural British English. If you serve a meaningful Persian-speaking audience as well, a carefully planned Persian version may be worthwhile.',
              "The advantage of working with Daricheh is that we can discuss the project in Persian while designing for the people who will use the finished site. The aim is not to translate everything automatically. It's to make every visitor feel that they've arrived in the right place.",
            ],
          },
          {
            kind: 'bullets',
            heading: 'What kind of website suits your business?',
            items: [
              {
                title: 'Service website',
                text: 'A clear home for your treatments, services, opening hours, location and contact details.',
              },
              {
                title: 'Website redesign',
                text: 'A more credible and usable experience when your existing site has become dated or difficult to maintain.',
              },
              {
                title: 'Online shop',
                text: 'Product pages, basket, checkout and order workflows defined around the way you sell.',
              },
              {
                title: 'Bilingual website',
                text: "Separate language experiences where there's a genuine audience need, supported by sensible navigation and SEO foundations.",
              },
            ],
          },
          {
            kind: 'cards',
            heading: 'Designed around real customer decisions',
            items: [
              {
                heading: "A mobile experience that doesn't get in the way",
                paragraphs: [
                  'Customers should be able to scan your offer, tap to call, find an address or send an enquiry without zooming, guessing or waiting through unnecessary animations. Readable type, accessible buttons and sensibly compressed images matter more than decorative effects.',
                ],
              },
              {
                heading: 'Content that answers questions',
                paragraphs: [
                  'A potential customer usually wants to know what you do, where you operate, what to expect and what to do next. We favour clear service descriptions, genuine photography and straightforward calls to action. Any claims about qualifications, reviews or outcomes must be supported by information you approve.',
                ],
              },
              {
                heading: 'A structure you can build on',
                paragraphs: [
                  "We consider page hierarchy, internal links, metadata and room for future services from the start. A properly built website isn't a promise of instant Google rankings, but it provides a better foundation for later content and search optimisation.",
                ],
              },
            ],
          },
          {
            kind: 'portfolio',
            heading: 'Relevant projects to explore',
            paragraphs: [
              "You can explore our work across different types of business, including Precision Barbers, Afsoo Beauty, GasWise Engineering and Bella Café. The most useful question isn't simply whether you like the colours. It's whether a visitor can quickly understand each business and take the next step. Ask us about the thinking behind a layout or how a particular feature works.",
            ],
            caseStudySlugs: ['precision-barbers', 'afsoo-beauty', 'gaswise-engineering', 'bella-cafe'],
          },
          {
            kind: 'pricing',
            heading: 'Straightforward starting prices',
            paragraphs: [
              'A new website or redesign starts at £399 for up to 15 pages, with additional pages at £10 each. Online shops start at £699 for up to 50 products. Shopify, Amazon and eBay store setup starts at £199. Bespoke functionality, paid integrations and other third-party costs are scoped separately.',
              "For businesses that want ongoing content, SEO and website care, monthly plans start at £49. You don't have to sign up to ongoing marketing simply to discuss a new website.",
            ],
          },
          {
            kind: 'process',
            heading: 'How we work together',
            steps: [
              { title: 'Conversation', text: 'We learn about your business, audience and immediate priorities.' },
              { title: 'Plan', text: 'We agree on the pages, customer journeys and functionality that make sense.' },
              { title: 'Design and feedback', text: 'You review the proposed direction and provide input.' },
              { title: 'Launch and next steps', text: 'Once approved, we prepare the site for launch and discuss any ongoing support you need.' },
            ],
          },
        ],
        faqHeading: 'Frequently asked questions',
        faqs: [
          {
            q: 'Does my website need to be in both Persian and English?',
            a: 'Not automatically. If your customers primarily search and buy in English, a well-written English website may be the best starting point. We recommend a second language when it has a clear purpose.',
          },
          {
            q: "What if I haven't prepared my copy and photos?",
            a: "We can help you identify what's needed and organise the content. Business-specific facts, licensing claims, portfolio permissions and photography still need your confirmation.",
          },
          {
            q: 'Will a new website put my business at the top of Google?',
            a: 'No agency can responsibly guarantee that. Technical quality, content and user experience help, but search visibility also depends on competition, relevance and ongoing work.',
          },
          {
            q: 'Can I change the site after launch?',
            a: 'Yes. We agree how content updates and support will work before a project starts. Significant new functionality may need a separate quote.',
          },
          {
            q: 'Do you only work with Iranian-owned businesses?',
            a: 'No. This page is for business owners who value discussing their project in Persian. The websites themselves are often designed for a much wider English-speaking UK audience.',
          },
        ],
        finalCta: {
          heading: "Let's make the next step simple",
          text: "Tell us what your business does, whether you already have a site and what you'd like customers to do when they visit. We'll start with that conversation, not a pile of technical questions.",
          button: 'Message Daricheh on WhatsApp',
        },
        relatedLinks: [
          {
            label: 'Web Design Service',
            description: 'Explore our core web design service, process and inclusions.',
            path: 'web-design',
          },
          {
            label: 'Our Portfolio',
            description: 'See how our projects structure navigation, mobile layout and enquiries.',
            path: 'work',
          },
          {
            label: 'Pricing & Packages',
            description: 'Clear one-off pricing and optional monthly support packages.',
            path: 'pricing',
          },
          {
            label: 'Website Design in London',
            description: 'Remote website design, ecommerce and local SEO tailored for independent businesses across London.',
            path: 'web-design-london',
          },
          {
            label: 'Website Design in Manchester',
            description: 'Modern small-business websites, online shops and local SEO across Greater Manchester.',
            path: 'web-design-manchester',
          },
          {
            label: 'Website Design in Birmingham',
            description: 'Responsive websites, ecommerce stores and SEO support for independent Birmingham businesses.',
            path: 'web-design-birmingham',
          },
          {
            label: 'Website Design in Leeds',
            description: 'Affordable web design, online shops and local SEO tailored for Leeds small businesses.',
            path: 'web-design-leeds',
          },
          {
            label: 'Website Design in Liverpool',
            description: 'Clean, mobile-friendly websites and local SEO for independent businesses in Liverpool.',
            path: 'web-design-liverpool',
          },
          {
            label: 'Website Design in Sheffield',
            description: 'Modern business websites, ecommerce development and SEO support across Sheffield.',
            path: 'web-design-sheffield',
          },
          {
            label: 'Website Design in Newcastle',
            description: 'Professional web design, online shops and local SEO for Newcastle upon Tyne businesses.',
            path: 'web-design-newcastle',
          },
          {
            label: 'Website Design in Cardiff',
            description: 'Thoughtful small-business websites, ecommerce stores and SEO solutions across Cardiff.',
            path: 'web-design-cardiff',
          },
          {
            label: 'Instagram vs Website: Does Your Small Business Really Need Both?',
            description: 'Understand when a website adds value alongside an active Instagram profile.',
            path: 'blog/instagram-vs-website-small-business-uk',
          },
        ],
      },
    },
  },

  /* ==========================================================================
     LP002 — Restaurant & Café Website Design
     ========================================================================== */
  {
    id: 'LP002',
    slug: 'restaurant-website-design-uk',
    parentService: 'web-design',
    serviceTypeEn: 'Restaurant & Café Website Design in the UK',
    secondaryCtaPath: 'work',
    heroImage: {
      src: '/images/work/bella-cafe.webp',
      width: 1489,
      height: 998,
      alt: {
        fa: 'نمونه‌کار وب‌سایت کافه بلا — طراحی سایت رستوران و کافه در بریتانیا',
        en: 'Bella Café website homepage — hospitality web design example by Daricheh',
      },
    },
    pricingHighlights: {
      oneOff: ['website'],
      monthly: ['ruzan'],
    },
    linkedFromServices: ['web-design', 'local-seo'],
    linkedFromCaseStudies: ['bella-cafe', 'aryana-cakery'],
    content: {
      fa: {
        seo: {
          title: 'طراحی سایت رستوران و کافه در انگلیس | دریچه',
          description:
            'طراحی سایت رستوران، کافه، قنادی و تیک‌اوی در بریتانیا؛ منوی موبایل، مسیر، رزرو و سفارش با ساختار روشن. قیمت طراحی از £399.',
          primaryKeyword: 'طراحی سایت رستوران در انگلیس',
          relatedPhrases: ['طراحی سایت کافه', 'طراحی سایت قنادی', 'سایت رستوران در UK'],
        },
        breadcrumbLabel: 'طراحی سایت رستوران و کافه',
        eyebrow: 'طراحی سایت رستوران و کافه',
        hero: {
          h1: 'طراحی سایت رستوران و کافه در انگلیس',
          lead: 'منو، ساعت کاری، مسیر رسیدن و راه رزرو یا سفارش باید برای مشتری راحت پیدا بشه. دریچه برای رستوران‌ها، کافه‌ها، قنادی‌ها و کسب‌وکارهای غذایی در بریتانیا سایت‌هایی طراحی می‌کنه که هم خوش‌ظاهر باشن، هم استفاده ازشون ساده باشه.',
          primaryCta: 'درباره سایت رستورانت حرف بزنیم',
          secondaryCta: 'نمونه‌کارهای دریچه',
        },
        sections: [
          {
            kind: 'prose',
            heading: 'مشتری قبل از ورود به رستوران، آنلاین تصمیم می‌گیره',
            paragraphs: [
              'فردی که برای شام دنبال رستوران می‌گرده، احتمالاً اول منو، عکس غذاها، ساعت کاری و لوکیشن رو می‌بینه. کسی هم که دنبال کیک تولد یا قهوه نزدیک محل کارشه، نمی‌خواد بین استوری‌های قدیمی بگرده تا بالاخره شماره تماس رو پیدا کنه.',
              'اینستاگرام برای نشان‌دادن حال‌وهوای کافه خوبه، ولی جای یک صفحه منوی مرتب، اطلاعات به‌روز و مسیر واضح تماس رو نمی‌گیره. یک سایت مناسب، شبکه اجتماعی و صفحه Google Business Profile رو به هم وصل می‌کنه و نقطه ثابتی برای اطلاعات اصلی کسب‌وکار می‌سازه.',
            ],
          },
          {
            kind: 'bullets',
            heading: 'چه چیزهایی رو باید سریع پیدا کرد؟',
            items: [
              {
                title: 'منوی خوانا و قابل به‌روزرسانی',
                text: 'دسته‌بندی غذا و نوشیدنی، توضیح کوتاه و قیمت‌های تأییدشده؛ بدون مجبورکردن مشتری به دانلود فایل سنگین.',
              },
              {
                title: 'ساعت کاری و آدرس',
                text: 'همراه با لینک مسیریابی، شماره قابل کلیک و اطلاعات هر شعبه.',
              },
              {
                title: 'رزرو یا سفارش',
                text: 'لینک یا اتصال به سرویس رزرو، سفارش آنلاین یا تحویل غذا، بر اساس پلتفرمی که واقعاً استفاده می‌کنی.',
              },
              {
                title: 'عکس‌های واقعی',
                text: 'نمایش محیط، غذاها و جزئیاتی که به تصمیم‌گیری مشتری کمک می‌کنن.',
              },
              {
                title: 'سؤالات مهم',
                text: 'گزینه‌های گیاهی، اطلاعات آلرژن، امکان برگزاری مراسم یا خدمات بیرون‌بر؛ فقط بر پایه اطلاعاتی که کسب‌وکار تأیید می‌کنه.',
              },
              {
                title: 'نمایش خوب روی موبایل',
                text: 'چون خیلی از بازدیدکننده‌ها زمانی وارد سایت می‌شن که بیرون از خونه‌ان.',
              },
            ],
          },
          {
            kind: 'prose',
            heading: 'برای کافه، رستوران یا قنادی، یک قالب ثابت جواب نمی‌ده',
            paragraphs: [
              'کافه محلی شاید بیشتر به منو، لوکیشن و ساعات خلوت نیاز داشته باشه. رستوران با ظرفیت محدود باید رزرو رو برجسته‌تر نشون بده. قنادی ممکنه به فرم سفارش کیک، زمان تحویل و گالری نمونه‌ها احتیاج داشته باشه. برای یک تیک‌اوی هم مشخص‌بودن محدوده تحویل، مسیر سفارش و شماره تماس مهم‌تره.',
              'ما قبل از طراحی مشخص می‌کنیم کار اصلی مشتری بعد از دیدن سایت چیه. بعد منو، دکمه‌ها و بخش‌های صفحه رو بر اساس همون هدف مرتب می‌کنیم.',
            ],
          },
          {
            kind: 'prose',
            heading: 'یک منوی خوب فقط PDF نیست',
            paragraphs: [
              'فایل PDF گاهی برای دانلود یا چاپ مفیده، اما اگر تنها راه دیدن منو باشه، روی بعضی موبایل‌ها کار رو سخت می‌کنه. می‌شه منویی طراحی کرد که داخل خود سایت خوانا باشه و در صورت نیاز نسخه دانلودی هم داشته باشه. برای قیمت‌ها، ترکیبات و اطلاعات آلرژن، مسئولیت صحت و به‌روزرسانی اطلاعات با خود کسب‌وکاره؛ ما ساختار مناسبی برای نمایش اون‌ها فراهم می‌کنیم.',
            ],
          },
          {
            kind: 'prose',
            heading: 'مشتری‌های اطراف چطور پیدات می‌کنن؟',
            paragraphs: [
              'وقتی کسی «کافه نزدیک من» یا اسم غذا و محله رو جست‌وجو می‌کنه، اطلاعات درست سایت و Google Business Profile کمک می‌کنن کسب‌وکارت بهتر معرفی بشه. صفحه تماس، آدرس واقعی، ساعات کاری، منوی واضح و توضیح خدمات خاص می‌تونن تجربه کاربر رو بهتر کنن. با این حال، هیچ‌کس نمی‌تونه رتبه مشخصی در گوگل مپ تضمین کنه.',
              'اگر چند شعبه داری، بهتره برای هر شعبه اطلاعات اختصاصی و واقعی داشته باشی؛ نه چند صفحه کپی‌شده که فقط اسم شهرشون فرق کرده.',
            ],
          },
          {
            kind: 'portfolio',
            heading: 'طراحی مناسب برند غذایی تو',
            paragraphs: [
              'رنگ، تصویر، فاصله‌ها و تایپوگرافی باید با شخصیت برندت هماهنگ باشن. یک قنادی خاص، یک کافه مینیمال و یک رستوران خانوادگی لزوماً ظاهر یکسانی نمی‌خوان. می‌تونیم برای بررسی نوع نمایش عکس، منو و اطلاعات تماس از پروژه‌هایی مثل Bella Café به‌عنوان نمونه بصری استفاده کنیم، بدون اینکه درباره نتایج تجاری اون‌ها ادعای تأییدنشده داشته باشیم.',
            ],
            caseStudySlugs: ['bella-cafe'],
          },
          {
            kind: 'pricing',
            heading: 'قیمت و محدوده کار',
            paragraphs: [
              'طراحی سایت معرفی رستوران یا کافه از £399 برای حداکثر ۱۵ صفحه شروع می‌شه و صفحه‌های اضافه هرکدوم £10 هستن. امکانات اختصاصی مثل سیستم سفارش داخلی، پرداخت آنلاین، اتصال رزرو یا پلتفرم‌های بیرونی، پس از مشخص‌شدن جزئیات قیمت‌گذاری می‌شن. هزینه اشتراک سرویس‌های رزرو و سفارش نیز، اگر وجود داشته باشه، جداست.',
              'برای سایت‌هایی که به به‌روزرسانی، تولید محتوا یا سئو نیاز دارن، خدمات ماهانه از £49 شروع می‌شه؛ اینکه کدوم طرح مناسب باشه به کار واقعی موردنیاز بستگی داره.',
            ],
          },
          {
            kind: 'process',
            heading: 'روند طراحی سایت رستوران چطوره؟',
            steps: [
              { text: 'اطلاعات منو، شعبه‌ها، رزرو و هدف اصلی سایت رو جمع می‌کنیم.' },
              { text: 'مسیرهای مهم مشتری مثل «دیدن منو»، «پیداکردن آدرس» و «رزرو» رو طراحی می‌کنیم.' },
              { text: 'ظاهر سایت رو با هویت برند و عکس‌های تأییدشده هماهنگ می‌کنیم.' },
              { text: 'قبل از انتشار، نسخه موبایل، لینک‌ها، فرم‌ها و اطلاعات عملیاتی رو بررسی می‌کنیم.' },
            ],
          },
        ],
        faqHeading: 'سؤال‌های پرتکرار',
        faqs: [
          {
            q: 'می‌شه منو رو خودمون بعداً تغییر بدیم؟',
            a: 'بسته به سیستم مدیریت محتوا و توافق پروژه، راه مدیریت منو رو مشخص می‌کنیم. نیاز به به‌روزرسانی مداوم باید از اول در طراحی در نظر گرفته بشه.',
          },
          {
            q: 'رزرو آنلاین هم می‌ذارین؟',
            a: 'می‌تونیم لینک یا اتصال به سرویس رزروی که استفاده می‌کنی رو بررسی کنیم. ساخت سامانه اختصاصی رزرو، اگر لازم باشه، در محدوده کار جداگانه تعریف می‌شه.',
          },
          {
            q: 'برای سفارش بیرون‌بر چطور؟',
            a: 'می‌تونیم دکمه سفارش به پلتفرم موجود وصل کنیم یا درباره فروشگاه و سفارش‌گیری مستقل صحبت کنیم. انتخاب مناسب به حجم سفارش، کارمزدها و فرایند تحویل بستگی داره.',
          },
          {
            q: 'اگر دو شعبه داشته باشیم چی؟',
            a: 'برای هر شعبه می‌شه آدرس، ساعت، تماس و اطلاعات اختصاصی نمایش داد. تعداد صفحه‌ها و نیازهای چندشعبه‌ای در پیشنهاد نهایی روشن می‌شن.',
          },
          {
            q: 'سایت دوزبانه برای رستوران ایرانی لازمه؟',
            a: 'اگر بیشتر مشتری‌ها انگلیسی‌زبانن، نسخه انگلیسی باید اولویت داشته باشه. فارسی رو وقتی اضافه می‌کنیم که برای مشتری واقعی ارزش داشته باشه.',
          },
        ],
        finalCta: {
          heading: 'بذار مشتری منو و راه رسیدن بهت رو راحت پیدا کنه',
          text: 'اسم رستوران یا کافه‌ات، شهر، لینک اینستاگرام و روش رزرو یا سفارش فعلی رو بفرست. درباره سایتی حرف می‌زنیم که به کار روزمره‌ات کمک کنه.',
          button: 'گفت‌وگو در واتساپ',
        },
        relatedLinks: [
          {
            label: 'خدمات طراحی سایت دریچه',
            description: 'آشنایی با استاندارد طراحی، سرعت و سئوی پایه سایت‌های دریچه.',
            path: 'web-design',
          },
          {
            label: 'نمونه‌کار کافه بلا (Bella Café)',
            description: 'بررسی طراحی، معرفی منو و مسیر سفارش آنلاین در پروژه کافه بلا.',
            path: 'work/bella-cafe',
          },
          {
            label: 'تعرفه‌ها و پکیج‌ها',
            description: 'مشاهده قیمت طراحی سایت و پکیج‌های نگهداری و سئو.',
            path: 'pricing',
          },
          {
            label: 'سئو محلی و گوگل مپ در انگلیس',
            description: 'راهنمای بهبود دیده‌شدن رستوران و کافه در جست‌وجوهای محلی.',
            path: 'google-maps-seo-uk',
          },
        ],
      },
      en: {
        seo: {
          title: 'Restaurant & Café Website Design UK | Daricheh',
          description:
            'Restaurant and café websites designed around menus, bookings, ordering links and local discovery. Clear mobile experiences for UK hospitality businesses, from £399.',
          primaryKeyword: 'restaurant website design UK',
          relatedPhrases: [
            'café website design UK',
            'bakery website design',
            'takeaway website design',
          ],
        },
        breadcrumbLabel: 'Restaurant & Café Website Design',
        eyebrow: 'Hospitality Web Design',
        hero: {
          h1: 'Restaurant & Café Website Design in the UK',
          lead: 'Make your menu, opening hours, location and booking or ordering options easy to find. Daricheh designs thoughtful websites for restaurants, cafés, bakeries and independent food businesses that need to look inviting and work beautifully on a phone.',
          primaryCta: 'Talk about your restaurant website',
          secondaryCta: 'View our work',
        },
        sections: [
          {
            kind: 'prose',
            heading: 'Your customer often decides before reaching the door',
            paragraphs: [
              "Someone looking for dinner wants to scan a menu, check where you are and know whether a table is available. A customer ordering a celebration cake wants examples, lead times and a simple way to ask a question. A commuter looking for coffee may need nothing more than today's hours and accurate directions.",
              "Social media is useful for showing atmosphere and sharing updates, but stories and posts aren't an ideal permanent home for your essential information. A well-designed website gives customers one reliable place to find what they need, while working alongside Instagram, Google Maps and your existing booking or delivery platforms.",
            ],
          },
          {
            kind: 'bullets',
            heading: 'The essentials of a hospitality website',
            items: [
              {
                title: 'A readable menu',
                text: 'Clear categories, current prices and useful descriptions that work on mobile without requiring a heavy download.',
              },
              {
                title: 'Location and opening hours',
                text: 'Tap-to-call details, directions and accurate information for each genuine branch.',
              },
              {
                title: 'Booking or ordering options',
                text: 'Prominent links or approved integrations with the services your business actually uses.',
              },
              {
                title: 'Quality photography',
                text: 'Real food, premises and team images that reflect the experience customers can expect.',
              },
              {
                title: 'Useful practical details',
                text: 'Dietary options, allergen information, private hire or takeaway arrangements, based on information you confirm.',
              },
              {
                title: 'Fast, accessible pages',
                text: 'Navigation and buttons that remain simple when customers are browsing on the move.',
              },
            ],
          },
          {
            kind: 'prose',
            heading: "A bakery isn't a bistro, and a café isn't a takeaway",
            paragraphs: [
              'Different hospitality businesses need different customer journeys. A neighbourhood café may prioritise hours, directions and a concise menu. A restaurant with limited seating may place bookings first. A bakery might need an enquiry form for custom cakes, while a takeaway needs clear collection or delivery instructions.',
              'We map the main action customers should take and build the structure around it. That keeps the site useful instead of cluttering it with every possible feature.',
            ],
          },
          {
            kind: 'prose',
            heading: 'Give your menu its own proper home',
            paragraphs: [
              "A downloadable PDF can still be handy, but it shouldn't be the only way to see your menu. An HTML menu is often easier to browse on smaller screens and gives you room for descriptions, links and useful information. Where you supply allergen, ingredient or pricing details, your team remains responsible for keeping that business information accurate and current.",
              'If menu updates happen every week, tell us early. The editing workflow is part of the brief, not something to discover after launch.',
            ],
          },
          {
            kind: 'prose',
            heading: 'Support local discovery without making unrealistic promises',
            paragraphs: [
              'A useful website can reinforce your presence in local search by clearly describing your business, its real location, menus and relevant services. It should align with your Google Business Profile rather than contradict it. For multi-branch businesses, each location should have distinct, accurate information instead of a page with only the town name changed.',
              "Google Maps visibility depends on several factors, including relevance, distance and prominence. We won't promise a particular position. Our focus is to make your information complete, credible and easy for customers to act on.",
            ],
          },
          {
            kind: 'portfolio',
            heading: 'Design that feels like your venue',
            paragraphs: [
              "A minimalist coffee shop, a family-run restaurant and a premium patisserie shouldn't all look identical. Photography, typography, page rhythm and calls to action need to reflect the experience you're offering. Explore Bella Café in our portfolio for an example of the hospitality sector, and talk to us about the functionality that matters for your own operation.",
            ],
            caseStudySlugs: ['bella-cafe'],
          },
          {
            kind: 'pricing',
            heading: 'Starting prices and what affects the quote',
            paragraphs: [
              'A brochure-style restaurant or café website starts at £399 for up to 15 pages, with further pages at £10 each. Custom ordering systems, payments, booking integrations or more complex multi-location needs are assessed separately. Any subscription fees charged by booking, delivery or payment platforms are additional.',
              'Ongoing website care, content and SEO plans start at £49 per month, with the right package determined by the tasks you actually need.',
            ],
          },
          {
            kind: 'process',
            heading: 'Our process',
            steps: [
              { title: 'Discover', text: 'We gather your menu, locations, brand material and booking or ordering requirements.' },
              { title: 'Structure', text: 'We map the key journeys: view the menu, get directions, enquire, book or order.' },
              { title: 'Design', text: 'We create a visual direction that fits your venue and approved photography.' },
              { title: 'Check and launch', text: 'We test mobile layouts, links, forms and operational details before publishing.' },
            ],
          },
        ],
        faqHeading: 'Frequently asked questions',
        faqs: [
          {
            q: 'Can we update the menu ourselves?',
            a: "We can plan for an appropriate editing workflow based on the content management setup and the project's agreed scope. Frequent changes should be identified from the beginning.",
          },
          {
            q: 'Can the website take reservations?',
            a: 'We can review a link or integration with your existing reservation service. A custom booking platform would be a separately scoped feature.',
          },
          {
            q: 'What about takeaway orders?',
            a: 'You can link to a platform you already use or explore a more independent ordering setup. The best approach depends on order volume, fees and your delivery process.',
          },
          {
            q: 'We have more than one branch. Is that a problem?',
            a: 'No. We can structure location-specific information, such as contact details and hours, around your real branches. The scope depends on the number of locations and features required.',
          },
          {
            q: 'Should an Iranian restaurant have a bilingual website?',
            a: 'Only if both audiences need one. For venues serving predominantly English-speaking customers, clear British English content is usually the priority; Persian can be added where it improves the customer experience.',
          },
        ],
        finalCta: {
          heading: 'Help customers find the important information first',
          text: "Send us your venue name, town, Instagram profile and current booking or ordering method. We'll start with what customers need, then work out the right website.",
          button: 'Message Daricheh on WhatsApp',
        },
        relatedLinks: [
          {
            label: 'Web Design Service',
            description: 'Explore how Daricheh plans, designs and builds bespoke UK websites.',
            path: 'web-design',
          },
          {
            label: 'Bella Café Case Study',
            description: 'See how menu presentation and ordering come together for a Leeds café.',
            path: 'work/bella-cafe',
          },
          {
            label: 'Pricing & Packages',
            description: 'Transparent one-off pricing and optional monthly care plans.',
            path: 'pricing',
          },
          {
            label: 'Google Maps & Local SEO',
            description: 'Keep your venue details consistent across Google Maps and your website.',
            path: 'google-maps-seo-uk',
          },
        ],
      },
    },
  },

  /* ==========================================================================
     LP003 — Beauty Salon & Clinic Website Design
     ========================================================================== */
  {
    id: 'LP003',
    slug: 'beauty-salon-website-design-uk',
    parentService: 'web-design',
    serviceTypeEn: 'Beauty Salon & Aesthetic Clinic Website Design in the UK',
    secondaryCtaPath: 'work',
    heroImage: {
      src: '/images/work/afsoo-beauty.webp',
      width: 1391,
      height: 996,
      alt: {
        fa: 'نمونه‌کار وب‌سایت افسون بیوتی — طراحی سایت سالن زیبایی در بریتانیا',
        en: 'Afsoo Beauty website homepage — beauty salon web design example by Daricheh',
      },
    },
    pricingHighlights: {
      oneOff: ['website'],
      monthly: ['ruzan'],
    },
    linkedFromServices: ['web-design'],
    linkedFromCaseStudies: ['afsoo-beauty', 'tara-beauty'],
    content: {
      fa: {
        seo: {
          title: 'طراحی سایت سالن زیبایی و کلینیک در انگلیس | دریچه',
          description:
            'طراحی سایت سالن، آرایشگاه و کلینیک زیبایی در بریتانیا؛ صفحه خدمات، نمونه‌کار، رزرو و تجربه مناسب موبایل. شروع از £399.',
          primaryKeyword: 'طراحی سایت سالن زیبایی در انگلیس',
          relatedPhrases: [
            'طراحی سایت کلینیک زیبایی',
            'سایت آرایشگاه',
            'طراحی سایت خدمات پوست و زیبایی',
          ],
        },
        breadcrumbLabel: 'طراحی سایت سالن زیبایی و کلینیک',
        eyebrow: 'طراحی سایت زیبایی و کلینیک',
        hero: {
          h1: 'طراحی سایت سالن زیبایی و کلینیک در انگلیس',
          lead: 'مشتری قبل از رزرو می‌خواد خدماتت رو بشناسه، نمونه‌کار واقعی ببینه و بدونه چطور می‌تونه وقت بگیره. دریچه برای سالن‌های زیبایی، آرایشگاه‌ها و کلینیک‌های زیبایی در بریتانیا سایت‌هایی طراحی می‌کنه که شفاف، خوش‌ساخت و مناسب موبایل باشن.',
          primaryCta: 'درباره سایت سالن یا کلینیکت حرف بزنیم',
          secondaryCta: 'نمونه‌کارهای زیبایی رو ببین',
        },
        sections: [
          {
            kind: 'prose',
            heading: 'اعتماد از اولین بازدید شروع می‌شه',
            paragraphs: [
              'وقتی یک مشتری جدید دنبال خدمات ناخن، مو، پوست یا یک درمان زیبایی می‌گرده، فقط ظاهر صفحه رو قضاوت نمی‌کنه. می‌خواد بدونه دقیقاً چه خدماتی ارائه می‌دی، کجا فعالیت می‌کنی، قیمت‌ها از کجا شروع می‌شن، چه کسانی کار رو انجام می‌دن و برای گرفتن وقت باید چه کاری بکنه.',
              'اگر همه این اطلاعات بین پست‌ها، هایلایت‌ها و چند لینک پراکنده باشن، پیدا کردن جواب سخت می‌شه. یک سایت مرتب اطلاعات کلیدی رو کنار هم قرار می‌ده و به مشتری کمک می‌کنه قبل از تماس، تصویر روشن‌تری از کسب‌وکارت داشته باشه.',
            ],
          },
          {
            kind: 'bullets',
            heading: 'هر سالن و کلینیکی به چه صفحه‌هایی نیاز داره؟',
            items: [
              {
                title: 'صفحه خدمات یا درمان‌ها',
                text: 'شرح قابل‌فهم هر خدمت، مناسب چه کسانیه، مدت تقریبی و نکات آماده‌سازی؛ براساس اطلاعات تأییدشده کسب‌وکار.',
              },
              {
                title: 'صفحه تیم',
                text: 'معرفی افراد، نقش‌ها و فقط مدارک یا صلاحیت‌هایی که قابل اثبات هستن.',
              },
              {
                title: 'گالری',
                text: 'عکس‌های واقعی با اجازه استفاده؛ در صورت نمایش قبل و بعد، رعایت استانداردهای تبلیغاتی و توضیح مناسب.',
              },
              {
                title: 'قیمت و رزرو',
                text: 'قیمت‌های روشن یا شیوه درخواست قیمت، همراه با لینک سیستم رزرو فعلی.',
              },
              {
                title: 'تماس و لوکیشن',
                text: 'آدرس، ساعت، شماره تلفن، مسیر دسترسی و امکاناتی مثل دسترسی بدون پله، در صورت تأیید.',
              },
              {
                title: 'سؤال‌های پرتکرار',
                text: 'قوانین کنسلی، مشاوره اولیه، مراقبت بعد از خدمت و شرایط رزرو در حد اطلاعات مجاز و تأییدشده.',
              },
            ],
          },
          {
            kind: 'prose',
            heading: 'طراحی سایت آرایشگاه با کلینیک زیبایی یکسان نیست',
            paragraphs: [
              'برای سالن مو یا ناخن، گالری، خدمات، قیمت و رزرو معمولاً محور اصلی طراحی هستن. برای کلینیک زیبایی، دقت اطلاعات درمانی، معرفی افراد واجد صلاحیت، روش مشاوره و پرهیز از ادعاهای اغراق‌آمیز اهمیت بیشتری پیدا می‌کنه. کلینیک نباید تنها با یک دکمه «همین حالا رزرو کن» درباره تصمیم حساس درمانی فشار ایجاد کنه.',
              'ما ساختار و ظاهر سایت رو طراحی می‌کنیم، اما صحت اطلاعات تخصصی، مجوزها، تأییدهای بالینی و رعایت قوانین تبلیغات بر عهده صاحب کسب‌وکار و مشاوران متخصص اونه. برای خدمات زیبایی و درمانی، متن و تصویر نهایی باید پیش از انتشار بررسی بشن.',
            ],
          },
          {
            kind: 'prose',
            heading: 'مسیر رزرو رو کوتاه کن، نه مبهم',
            paragraphs: [
              'اگر الان با Fresha، Booksy یا ابزار دیگه‌ای کار می‌کنی، لازم نیست فقط به خاطر داشتن سایت سیستم رزروت رو عوض کنی. می‌شه لینک یا راه اتصال مناسب رو بررسی کرد تا مشتری بعد از خواندن اطلاعات درمان، بدون سردرگمی به صفحه رزرو برسه. اتصال‌ها و هزینه سرویس‌های بیرونی به نیاز و پلتفرم انتخابی بستگی دارن.',
              'همه مشتری‌ها هم آماده رزرو نیستن. برای بعضی خدمات، یک فرم سؤال یا درخواست مشاوره مفیدتر از رزرو مستقیمه. این مسیر رو با توجه به نوع خدمات طراحی می‌کنیم.',
            ],
          },
          {
            kind: 'prose',
            heading: 'صفحات اختصاصی خدمات به دیده‌شدن کمک می‌کنن',
            paragraphs: [
              'اگر فقط یک صفحه با فهرست بلند خدمات داشته باشی، توضیح هر خدمت ممکنه خیلی کوتاه بمونه. صفحه‌های اختصاصی برای خدمات اصلی می‌تونن به مشتری جواب‌های دقیق‌تری بدن: چه خدمتی ارائه می‌شه، کجا انجام می‌شه و قبل از تماس باید چی بدونه.',
              'برای جست‌وجوهای محلی، آدرس واقعی، اطلاعات تماس هماهنگ و Google Business Profile به‌اندازه محتوای سایت مهمن. ساخت صفحه‌های تکراری با اسم شهرهای مختلف بدون ارزش واقعی، روش درستی برای سئو نیست. هیچ رتبه یا تعداد رزروی تضمین نمی‌شه.',
            ],
          },
          {
            kind: 'portfolio',
            heading: 'ظاهر برندت باید توی سایت ادامه پیدا کنه',
            paragraphs: [
              'سایت نباید حس یک قالب آماده بی‌ربط به سالن رو بده. رنگ‌ها، تایپوگرافی، فاصله‌ها و نوع نمایش تصاویر باید با کیفیت تجربه حضوری هماهنگ باشن. می‌تونی نمونه‌های Afsoo Beauty و Tara Beauty رو در بخش نمونه‌کارها بررسی کنی و درباره گالری، ساختار خدمات و مسیر تماس ایده بگیری.',
            ],
            caseStudySlugs: ['afsoo-beauty', 'tara-beauty'],
          },
          {
            kind: 'pricing',
            heading: 'هزینه طراحی سایت سالن و کلینیک',
            paragraphs: [
              'سایت معرفی خدمات از £399 برای حداکثر ۱۵ صفحه شروع می‌شه و هر صفحه بیشتر £10 است. اگر به بخش‌های اختصاصی زیاد، ادغام پیچیده رزرو، فرم‌های تخصصی یا قابلیت‌های خاص نیاز باشه، هزینه آن‌ها جداگانه بررسی می‌شه. سئو، محتوای ماهانه و نگهداری هم در صورت نیاز از طرح‌های £49 در ماه قابل بررسی‌ان.',
            ],
          },
          {
            kind: 'process',
            heading: 'روند همکاری',
            steps: [
              { text: 'خدمات، مخاطبان، نرم‌افزار رزرو و اولویت‌های سایت رو می‌شنویم.' },
              { text: 'ساختار صفحه‌های درمان، تیم، گالری و تماس رو مشخص می‌کنیم.' },
              { text: 'ظاهر سایت رو با هویت بصری و محتوای تأییدشده هماهنگ می‌کنیم.' },
              { text: 'لینک‌ها، موبایل، فرم‌ها و مسیر رزرو رو بررسی می‌کنیم؛ بعد از تأیید منتشر می‌کنیم.' },
            ],
          },
        ],
        faqHeading: 'سؤال‌های پرتکرار',
        faqs: [
          {
            q: 'می‌تونم سیستم رزرو فعلیم رو نگه دارم؟',
            a: 'در بسیاری از موارد می‌شه با لینک یا اتصال مناسب از همون سیستم استفاده کرد. قبل از شروع، سازگاری و هزینه‌ها رو بررسی می‌کنیم.',
          },
          {
            q: 'می‌شه برای هر درمان یک صفحه جدا داشت؟',
            a: 'بله. برای خدمات اصلی و متمایز، صفحه اختصاصی می‌تونه اطلاعات مفیدتری ارائه کنه. تعداد صفحه‌ها در محدوده پروژه مشخص می‌شه.',
          },
          {
            q: 'می‌تونین عکس قبل و بعد منتشر کنین؟',
            a: 'فقط در صورت داشتن رضایت و مجوز لازم، رعایت الزامات حریم خصوصی و قواعد تبلیغات، و تأیید نهایی صاحب کسب‌وکار. از نتیجه درمان یا ظاهر افراد ادعای تضمینی نمی‌سازیم.',
          },
          {
            q: 'برای کلینیک باید اطلاعات تخصصی رو شما بنویسین؟',
            a: 'می‌تونیم متن‌ها رو از نظر ساختار و خوانایی تنظیم کنیم، اما محتوای درمانی و ادعاهای تخصصی باید توسط فرد واجد صلاحیت بررسی و تأیید بشن.',
          },
          {
            q: 'آیا سایت به‌تنهایی رزروها رو بیشتر می‌کنه؟',
            a: 'سایت خوب مسیر آشنایی و تماس رو ساده‌تر می‌کنه، اما تعداد رزرو به عوامل زیادی مثل تقاضا، رقابت، خدمات و بازاریابی بستگی داره.',
          },
        ],
        finalCta: {
          heading: 'یه سایت هم‌سطح کیفیت کارت داشته باش',
          text: 'اسم سالن یا کلینیک، شهر، خدمات اصلی و لینک رزرو فعلیت رو برای دریچه بفرست. با هم مشخص می‌کنیم کدوم صفحه‌ها و امکانات واقعاً به کارت میان.',
          button: 'گفت‌وگو در واتساپ',
        },
        relatedLinks: [
          {
            label: 'خدمات طراحی سایت دریچه',
            description: 'بررسی جزئیات طراحی اختصاصی و تجربه موبایل سایت‌های دریچه.',
            path: 'web-design',
          },
          {
            label: 'نمونه‌کار افسون بیوتی (Afsoo Beauty)',
            description: 'معرفی خدمات زیبایی با تصاویر بزرگ و دسترسی مستقیم به رزرو.',
            path: 'work/afsoo-beauty',
          },
          {
            label: 'نمونه‌کار تارا بیوتی (Tara Beauty)',
            description: 'طراحی مینیمال برای خدمات زیبایی و دوره‌های آموزشی.',
            path: 'work/tara-beauty',
          },
          {
            label: 'تعرفه‌ها و پکیج‌ها',
            description: 'مشاهده قیمت طراحی سایت و پکیج‌های ماهانه سئو و نگهداری.',
            path: 'pricing',
          },
        ],
      },
      en: {
        seo: {
          title: 'Beauty Salon & Aesthetic Clinic Website Design UK | Daricheh',
          description:
            'Thoughtful websites for UK salons and aesthetic clinics, with clear treatment pages, approved galleries and easy enquiry or booking routes. Website design from £399.',
          primaryKeyword: 'beauty salon website design UK',
          relatedPhrases: [
            'aesthetic clinic website design UK',
            'salon booking website',
            'treatment pages',
          ],
        },
        breadcrumbLabel: 'Beauty Salon & Clinic Website Design',
        eyebrow: 'Beauty & Aesthetics Web Design',
        hero: {
          h1: 'Beauty Salon & Aesthetic Clinic Website Design in the UK',
          lead: "Give potential clients the clarity they need before making an enquiry: what you offer, who provides it, where you're based and how appointments work. Daricheh designs distinctive, mobile-friendly websites for beauty salons, hair businesses and aesthetic clinics across the UK.",
          primaryCta: 'Discuss your salon or clinic website',
          secondaryCta: 'See beauty-sector projects',
        },
        sections: [
          {
            kind: 'prose',
            heading: 'A professional first impression should also be useful',
            paragraphs: [
              'A new client researching a salon or clinic is rarely looking at design alone. They want to understand the treatment, check the location, see genuine work, learn about the team and find an appropriate next step. Some are ready to book. Others need a consultation or a question answered first.',
              'When essential information is scattered across social posts and booking links, it becomes harder to make an informed decision. A considered website brings those details together and makes the experience feel consistent with the care your business provides in person.',
            ],
          },
          {
            kind: 'bullets',
            heading: 'The pages that matter most',
            items: [
              {
                title: 'Service and treatment information',
                text: 'Clear descriptions, practical expectations and approved preparation or aftercare information where appropriate.',
              },
              {
                title: 'Meet the team',
                text: 'Real roles, verified qualifications and relevant professional details that your business can substantiate.',
              },
              {
                title: 'Gallery',
                text: 'Authentic work and imagery used with appropriate permission, especially where client images are involved.',
              },
              {
                title: 'Prices and appointments',
                text: 'Transparent prices or an enquiry route, with sensible integration into your existing booking process.',
              },
              {
                title: 'Location and contact',
                text: 'Accurate hours, directions, phone details and verified accessibility information.',
              },
              {
                title: 'Helpful questions',
                text: 'Booking policies, consultations, cancellations and other information clients genuinely need.',
              },
            ],
          },
          {
            kind: 'prose',
            heading: 'A hair salon and an aesthetic clinic need different approaches',
            paragraphs: [
              'For a hair or nail business, a strong gallery, easy service menu and straightforward booking journey may be the priorities. For an aesthetic clinic, accuracy about treatment providers, consultation expectations and clinical claims matters more. Website content must not trivialise procedures or suggest guaranteed results.',
              'We design the information architecture and presentation, but the clinic remains responsible for verifying medical or professional claims, relevant qualifications and compliance with applicable advertising rules. Specialist treatment content should receive appropriate professional approval before publishing.',
            ],
          },
          {
            kind: 'prose',
            heading: 'Work with your existing booking software',
            paragraphs: [
              'Already using Fresha, Booksy or another appointment service? You may not need to change it. We can explore an appropriate link or integration so clients can move from reading about a service to choosing an appointment with less friction. Any integration constraints and third-party fees are scoped separately.',
              'Not every service should go straight to a booking screen. A consultation request or simple enquiry form may make more sense for a treatment where individual suitability has to be discussed first.',
            ],
          },
          {
            kind: 'prose',
            heading: 'Give important services room to breathe',
            paragraphs: [
              'A single page with a long list of treatments can leave visitors with more questions than answers. Dedicated pages for distinct core services make it easier to explain what is offered, what customers should know and how to enquire.',
              "For local visibility, the fundamentals still matter: accurate location details, a consistent Google Business Profile and genuinely helpful content. Mass-producing near-identical pages for different towns isn't a useful strategy. No agency can guarantee search rankings or booking numbers.",
            ],
          },
          {
            kind: 'portfolio',
            heading: 'A visual identity that carries through',
            paragraphs: [
              'Your website should feel like a natural extension of the salon or clinic, not an unrelated generic template. Photography, type, colour and layout should all support a calm, credible customer experience. Explore Afsoo Beauty and Tara Beauty in our portfolio to see relevant beauty-sector work, then talk to us about what would suit your brand.',
            ],
            caseStudySlugs: ['afsoo-beauty', 'tara-beauty'],
          },
          {
            kind: 'pricing',
            heading: 'Pricing and scope',
            paragraphs: [
              'Service-led websites start at £399 for up to 15 pages, with further pages at £10 each. Extensive treatment libraries, bespoke appointment integrations, specialist forms and other custom functionality are assessed separately. Optional content, SEO and maintenance plans start at £49 per month.',
            ],
          },
          {
            kind: 'process',
            heading: 'How the project works',
            steps: [
              { title: 'Discover', text: 'We review your services, audience, current booking system and business priorities.' },
              { title: 'Plan', text: 'We map the treatment pages, team information, gallery and contact routes.' },
              { title: 'Design', text: 'We apply your brand to a clear layout using approved content and photography.' },
              { title: 'Test', text: 'We check mobile usability, enquiry forms, booking links and core page details before launch.' },
            ],
          },
        ],
        faqHeading: 'Frequently asked questions',
        faqs: [
          {
            q: 'Can we keep our current booking platform?',
            a: 'Often, yes. We check the practical linking or integration options and any fees before agreeing the scope.',
          },
          {
            q: 'Can every treatment have its own page?',
            a: 'Yes, where a separate page provides meaningful information. We agree the number and depth of pages as part of the project.',
          },
          {
            q: 'Can we show before-and-after pictures?',
            a: "Only where you have appropriate permissions and the images and claims comply with relevant privacy and advertising requirements. We don't invent or guarantee treatment outcomes.",
          },
          {
            q: 'Will you write clinical treatment information?',
            a: 'We can help structure and edit content for readability, but technical treatment descriptions and regulated claims need review and sign-off from appropriately qualified people at your business.',
          },
          {
            q: 'Will the site increase bookings?',
            a: 'A clearer website can reduce friction, but outcomes depend on demand, competition, services, pricing, marketing and the customer experience beyond the website.',
          },
        ],
        finalCta: {
          heading: 'A website that reflects the care you put into your work',
          text: "Tell us your business name, town, priority treatments and current booking method. We'll help work out what the site needs and what it doesn't.",
          button: 'Message Daricheh on WhatsApp',
        },
        relatedLinks: [
          {
            label: 'Web Design Service',
            description: 'See how we design clean, mobile-first service websites in the UK.',
            path: 'web-design',
          },
          {
            label: 'Afsoo Beauty Case Study',
            description: 'An image-led beauty salon website with direct online booking access.',
            path: 'work/afsoo-beauty',
          },
          {
            label: 'Tara Beauty Case Study',
            description: 'Minimal aesthetics and training website with clear consultation routes.',
            path: 'work/tara-beauty',
          },
          {
            label: 'Pricing & Packages',
            description: 'Review one-off website design pricing and monthly support plans.',
            path: 'pricing',
          },
        ],
      },
    },
  },

  /* ==========================================================================
     LP004 — E-commerce Website Design
     ========================================================================== */
  {
    id: 'LP004',
    slug: 'ecommerce-website-design-uk',
    parentService: 'ecommerce',
    serviceTypeEn: 'E-commerce Website Design in the UK',
    secondaryCtaPath: 'pricing',
    heroImage: {
      src: '/images/blog/shopify-vs-amazon-vs-own-website-uk.webp',
      width: 1200,
      height: 800,
      alt: {
        fa: 'طراحی فروشگاه اینترنتی و مقایسه مسیرهای فروش آنلاین در بریتانیا',
        en: 'Minimal e-commerce illustration showing product cards, parcel and online store options',
      },
    },
    pricingHighlights: {
      oneOff: ['online-shop', 'marketplace', 'website'],
    },
    linkedFromServices: ['ecommerce'],
    linkedFromCaseStudies: [],
    content: {
      fa: {
        seo: {
          title: 'طراحی فروشگاه اینترنتی در انگلیس | از £699 | دریچه',
          description:
            'طراحی فروشگاه اینترنتی در بریتانیا از £699 تا ۵۰ محصول؛ انتخاب فروشگاه شخصی، Shopify، Amazon یا eBay و طراحی مسیر خرید روشن.',
          primaryKeyword: 'طراحی فروشگاه اینترنتی در انگلیس',
          relatedPhrases: ['ساخت فروشگاه آنلاین در UK', 'Shopify انگلیس', 'راه‌اندازی فروش در آمازون'],
        },
        breadcrumbLabel: 'طراحی فروشگاه اینترنتی در انگلیس',
        eyebrow: 'فروشگاه اینترنتی و فروش آنلاین',
        hero: {
          h1: 'طراحی فروشگاه اینترنتی در انگلیس',
          lead: 'می‌خوای محصولت رو آنلاین بفروشی، ولی نمی‌دونی فروشگاه مستقل بهتره یا Shopify، Amazon و eBay؟ دریچه کمکت می‌کنه مسیر فروش رو بر اساس نوع محصول، بودجه و کار روزمره‌ات انتخاب کنی؛ بعد فروشگاه رو طوری طراحی می‌کنیم که مشتری راحت محصول رو پیدا کنه و سفارش بده.',
          primaryCta: 'درباره فروشگاه اینترنتی‌ات حرف بزنیم',
          secondaryCta: 'تعرفه طراحی فروشگاه رو ببین',
        },
        sections: [
          {
            kind: 'prose',
            heading: 'فروش آنلاین فقط گذاشتن چندتا عکس محصول نیست',
            paragraphs: [
              'مشتری باید بتونه محصول مناسب رو پیدا کنه، قیمت و گزینه‌های تحویل رو بفهمه، قبل از پرداخت به سؤال‌هاش جواب بگیره و از امن‌بودن مسیر سفارش مطمئن بشه. پشت صحنه هم تو به روشی برای مدیریت محصول، موجودی، سفارش و ارتباط با مشتری نیاز داری.',
              'اگر این بخش‌ها از اول درست تعریف نشن، حتی یک فروشگاه خیلی زیبا ممکنه برای مشتری گیج‌کننده و برای صاحب کسب‌وکار پرزحمت باشه. ما طراحی رو از مدل فروش شروع می‌کنیم: چی می‌فروشی، چند محصول داری، ارسال چطوری انجام می‌شه و چه کسی سفارش‌ها رو مدیریت می‌کنه؟',
            ],
          },
          {
            kind: 'cards',
            heading: 'فروشگاه مستقل، Shopify یا مارکت‌پلیس؟',
            items: [
              {
                heading: 'فروشگاه با برند خودت',
                paragraphs: [
                  'فروشگاه مستقل دستت رو برای طراحی تجربه مشتری، معرفی داستان برند، ساخت دسته‌بندی‌ها و ارتباط مستقیم با خریدار بازتر می‌ذاره. در مقابل، جذب بازدیدکننده، مدیریت محتوا و رسیدگی به عملیات فروش هم باید برنامه داشته باشن.',
                ],
              },
              {
                heading: 'فروش روی Shopify',
                paragraphs: [
                  'Shopify می‌تونه برای کسب‌وکارهایی مناسب باشه که به یک بستر فروشگاهی میزبانی‌شده و ابزارهای آماده علاقه دارن. امکانات، اشتراک، اپ‌ها و کارمزدهای مرتبط باید متناسب با شرایط روز و نیاز فروشگاه بررسی بشن؛ یک قیمت ثابت برای همه کسب‌وکارها وجود نداره.',
                ],
              },
              {
                heading: 'فروش روی Amazon یا eBay',
                paragraphs: [
                  'مارکت‌پلیس‌ها ممکنه به مشتریانی دسترسی بدن که از قبل برای خرید وارد پلتفرم شدن، اما کنترل تجربه برند، قوانین فروش و هزینه‌های پلتفرم با فروشگاه شخصی فرق داره. برای بعضی کسب‌وکارها ترکیب فروشگاه مستقل و یک کانال مارکت‌پلیس منطقی‌تره.',
                ],
              },
            ],
          },
          {
            kind: 'bullets',
            heading: 'امکانات مهمی که باید درباره‌شون تصمیم بگیری',
            items: [
              {
                title: 'صفحه محصول',
                text: 'عکس‌های واضح، توضیح کاربردی، قیمت، گزینه‌ها و موجودی قابل اعتماد.',
              },
              {
                title: 'دسته‌بندی و جست‌وجو',
                text: 'مسیر کوتاه برای رسیدن از دسته محصول به انتخاب نهایی.',
              },
              {
                title: 'سبد خرید و پرداخت',
                text: 'تجربه ساده با ارائه‌دهنده پرداخت مناسب و نمایش شفاف هزینه‌ها.',
              },
              {
                title: 'ارسال و تحویل',
                text: 'منطقه پوشش، هزینه ارسال، زمان‌های تخمینی و گزینه‌های دریافت سفارش.',
              },
              {
                title: 'قوانین خرید',
                text: 'اطلاعات تماس، شرایط فروش، بازگشت کالا و اطلاعات لازم برای مشتری بریتانیایی.',
              },
              {
                title: 'مدیریت سفارش',
                text: 'روند عملی برای بررسی، پردازش و پاسخ‌دادن به سفارش‌ها.',
              },
            ],
          },
          {
            kind: 'prose',
            heading: 'چه نوع فروشگاهی می‌سازی؟',
            paragraphs: [
              'فروشگاه لباس و اکسسوری به سایزبندی و عکس دقیق نیاز داره. فروش محصولات زیبایی باید اطلاعات محصول و محدودیت‌های ادعاها رو روشن نشون بده. برای قنادی و محصولات سفارشی، انتخاب تاریخ تحویل یا دریافت، محدوده سرویس و روش تأیید سفارش اهمیت بیشتری داره. فروش کالاهای شکننده یا سنگین هم ممکنه محاسبه ارسال متفاوتی بخواد.',
              'به‌جای اینکه یک قالب ثابت روی همه این مدل‌ها بگذاریم، اول چالش واقعی سفارش‌گیری رو مشخص می‌کنیم؛ بعد ویژگی‌ها رو اولویت‌بندی می‌کنیم.',
            ],
          },
          {
            kind: 'prose',
            heading: 'بازار UK چند نکته مهم داره',
            paragraphs: [
              'قبل از راه‌اندازی، کسب‌وکار باید اطلاعات لازم درباره هویت فروشنده، قیمت‌ها و هزینه‌های قابل پرداخت، تحویل، حق انصراف یا بازگشت کالا در موارد قابل اعمال، حریم خصوصی و شرایط فروش رو بررسی کنه. قوانین بسته به نوع کالا و مدل فروش متفاوتن. دریچه می‌تونه جای مناسب این اطلاعات رو در تجربه خرید طراحی کنه، ولی مشاوره حقوقی یا مالیاتی ارائه نمی‌ده و متن‌های قانونی باید به تأیید صاحب کسب‌وکار یا مشاور مربوط برسن.',
              'برای ردیابی، ایمیل‌های بازاریابی و کوکی‌های غیرضروری هم باید تنظیمات و رضایت‌های لازم متناسب با روش استفاده بررسی بشه. درگاه پرداخت و ابزارهای بیرونی ممکنه هزینه اشتراک یا کارمزد جداگانه داشته باشن.',
            ],
          },
          {
            kind: 'pricing',
            heading: 'چقدر هزینه داره؟',
            paragraphs: [
              'طراحی فروشگاه اینترنتی در دریچه از £699 برای حداکثر ۵۰ محصول شروع می‌شه. اگر محصولات، گزینه‌های انتخاب، ارسال، پرداخت یا اتصال‌های بیشتری داشته باشی، محدوده کار و قیمت بر اساس نیاز واقعی تعیین می‌شه. راه‌اندازی فروش در Shopify، Amazon یا eBay از £199 شروع می‌شه؛ کارمزد و اشتراک خود پلتفرم‌ها جداست.',
              'اگر به سایت معرفی غیر فروشگاهی نیاز داری، طراحی سایت از £399 برای حداکثر ۱۵ صفحه است. خدمات نگهداری و سئو هم در صورت نیاز از £49 در ماه شروع می‌شن.',
            ],
          },
          {
            kind: 'process',
            heading: 'مراحل ساخت فروشگاه',
            steps: [
              { title: 'مدل فروش', text: 'تعداد محصول، مخاطب، کانال فروش و روش ارسال رو روشن می‌کنیم.' },
              { title: 'مسیر خرید', text: 'دسته‌بندی‌ها، صفحه محصول، سبد خرید و پرداخت رو برنامه‌ریزی می‌کنیم.' },
              { title: 'ساخت و ورود اطلاعات', text: 'ظاهر و محتوای محصولات موردتوافق رو پیاده می‌کنیم.' },
              { title: 'آزمایش', text: 'سفارش آزمایشی، پیام‌ها، پرداخت آزمایشی در محیط مناسب و نمایش موبایل رو بررسی می‌کنیم.' },
              { title: 'آماده‌سازی انتشار', text: 'بعد از تأیید اطلاعات، قوانین و تنظیمات ضروری، فروشگاه رو برای راه‌اندازی آماده می‌کنیم.' },
            ],
          },
        ],
        faqHeading: 'سؤال‌های پرتکرار',
        faqs: [
          {
            q: 'با ۱۰ تا محصول هم فروشگاه به‌صرفه است؟',
            a: 'ممکنه بله، ولی اول باید تعداد سفارش، حاشیه سود و روشی که الان می‌فروشی رو بررسی کنیم. همیشه لازم نیست کار رو با بزرگ‌ترین فروشگاه شروع کنی.',
          },
          {
            q: 'حتماً باید Shopify داشته باشم؟',
            a: 'نه. گزینه مناسب به بودجه، نوع محصول، نیازهای مدیریت و میزان کنترل دلخواهت بستگی داره.',
          },
          {
            q: 'هزینه درگاه پرداخت داخل قیمت طراحی حساب می‌شه؟',
            a: 'هزینه اشتراک و کارمزد ارائه‌دهندگان پرداخت یا پلتفرم‌های بیرونی معمولاً جداست و باید پیش از شروع شفاف بشه.',
          },
          {
            q: 'می‌تونم بعداً محصول اضافه کنم؟',
            a: 'بله، اگر سیستم و روند مدیریت درست انتخاب شده باشه. نحوه افزودن کالا و هر پشتیبانی موردنیاز رو قبل از تحویل مشخص می‌کنیم.',
          },
          {
            q: 'برای فروش در Amazon و سایت خودم باید یکی رو انتخاب کنم؟',
            a: 'نه لزوماً. می‌شه چند کانال داشت، اما هماهنگی موجودی، قیمت و سفارش‌ها مهمه و ممکنه به ابزار یا فرایند اضافی نیاز داشته باشه.',
          },
        ],
        finalCta: {
          heading: 'از ایده فروش تا یک مسیر خرید روشن',
          text: 'بگو چه محصولی می‌فروشی، الان کجا سفارش می‌گیری و حدوداً چند محصول داری. از همین سه جواب می‌تونیم درباره بهترین قدم بعدی حرف بزنیم.',
          button: 'صحبت درباره فروش آنلاین در واتساپ',
        },
        relatedLinks: [
          {
            label: 'خدمات فروشگاه اینترنتی دریچه',
            description: 'جزئیات طراحی فروشگاه آنلاین، پرداخت امن و تنظیم ارسال در بریتانیا.',
            path: 'ecommerce',
          },
          {
            label: 'تعرفه‌ها و پکیج‌ها',
            description: 'مقایسه هزینه طراحی فروشگاه آنلاین، راه‌اندازی پلتفرم‌ها و خدمات ماهانه.',
            path: 'pricing',
          },
          {
            label: 'سایت بهتره یا Shopify و Amazon؟',
            description: 'مقایسه کاربردی سه مسیر اصلی فروش آنلاین برای کسب‌وکارهای کوچک در بریتانیا.',
            path: 'blog/shopify-vs-amazon-vs-own-website-uk',
          },
          {
            label: 'تماس با دریچه',
            description: 'ثبت درخواست مشاوره یا پیام مستقیم برای بررسی مدل فروش آنلاینت.',
            path: 'contact',
          },
        ],
      },
      en: {
        seo: {
          title: 'E-commerce Website Design UK | Online Shops from £699',
          description:
            'Build a UK online shop with clear product pages, checkout and practical order workflows. Daricheh offers e-commerce design from £699 and marketplace setup from £199.',
          primaryKeyword: 'ecommerce website design UK',
          relatedPhrases: [
            'online shop design UK',
            'Shopify store setup UK',
            'Amazon seller setup',
          ],
        },
        breadcrumbLabel: 'E-commerce Website Design',
        eyebrow: 'UK E-commerce & Online Shops',
        hero: {
          h1: 'E-commerce Website Design for UK Small Businesses',
          lead: 'Sell through a shop that customers can understand and you can manage. Daricheh helps independent UK businesses choose between a branded online store, Shopify and marketplace channels, then designs a practical route from product discovery to checkout.',
          primaryCta: 'Discuss your online shop',
          secondaryCta: 'Explore our e-commerce pricing',
        },
        sections: [
          {
            kind: 'prose',
            heading: 'An online shop is a process, not just a product grid',
            paragraphs: [
              "Your customer needs to find the right item, understand the options, see the full cost and feel confident about placing an order. Behind the screen, you need reliable ways to manage products, stock, fulfilment and customer messages. A site can look beautiful and still be exhausting to operate if those details aren't planned.",
              'We start with your business model. What do you sell? How many products and variations are involved? Where do you ship? Are orders made to measure, collected locally or dispatched by a courier? And who will update the store after launch? The answers shape the platform and the design.',
            ],
          },
          {
            kind: 'cards',
            heading: 'Your own shop, Shopify or a marketplace?',
            items: [
              {
                heading: 'A branded independent shop',
                paragraphs: [
                  'Your own storefront gives you more control over presentation, product education and the overall customer journey. It can become a long-term home for your brand. The trade-off is that you need a plan for attracting visitors and operating the store, rather than expecting a new site to create demand automatically.',
                ],
              },
              {
                heading: 'Shopify',
                paragraphs: [
                  'A hosted commerce platform such as Shopify can suit businesses that want established store-management tools and an app ecosystem. Subscription costs, payment charges, app fees and limitations vary, so the fit needs to be evaluated against your specific requirements rather than a generic platform ranking.',
                ],
              },
              {
                heading: 'Amazon and eBay',
                paragraphs: [
                  'Marketplaces may provide access to shoppers who are already browsing those platforms. In return, you operate within their rules, fees and customer experience. Some businesses do best with a marketplace first; others benefit from their own shop alongside it. Channel choice is a commercial decision, not just a web design preference.',
                ],
              },
            ],
          },
          {
            kind: 'bullets',
            heading: 'What your customers and team will need',
            items: [
              {
                title: 'Strong product pages',
                text: 'Useful descriptions, relevant variations, accurate pricing and clear imagery.',
              },
              {
                title: 'Logical categories',
                text: 'Simple navigation and search so people can find the right products without endless scrolling.',
              },
              {
                title: 'Checkout that makes sense',
                text: 'A considered basket, payment flow and transparent costs using suitable payment services.',
              },
              {
                title: 'Delivery information',
                text: 'Straightforward shipping charges, coverage, estimates and collection choices.',
              },
              {
                title: 'Customer information',
                text: 'Accessible policies, contact details and buying terms relevant to the goods you sell.',
              },
              {
                title: 'Manageable operations',
                text: 'A realistic process for updating stock, checking orders and communicating with buyers.',
              },
            ],
          },
          {
            kind: 'prose',
            heading: 'Different products create different challenges',
            paragraphs: [
              'Fashion products often need sizing, colour variations and dependable photography. Beauty products need precise descriptions and substantiated claims. A bakery selling made-to-order goods may need collection times and order cut-offs. Fragile or bulky items can raise different delivery questions.',
              'Rather than promising every feature to every client, we identify the essential buying decisions and build around those first. Extra integrations can be introduced when there is a clear operational reason for them.',
            ],
          },
          {
            kind: 'prose',
            heading: 'Selling online in the UK: design for transparency',
            paragraphs: [
              "A UK-facing store should make appropriate seller information, prices, delivery details, terms and relevant cancellation or returns information easy to find. The exact obligations depend on what you sell and how you sell it. You'll also need to consider privacy information and how any analytics or marketing technologies are used.",
              "Daricheh can design places for this information and implement agreed technical elements, but we don't replace legal, tax or regulatory advice. Your business should approve the final policies and product claims. Payment providers and other services may apply separate subscription or transaction charges.",
            ],
          },
          {
            kind: 'pricing',
            heading: 'Clear starting prices',
            paragraphs: [
              'Online shop design starts at £699 for up to 50 products. More complex catalogues, unusual product options, fulfilment rules and custom integrations are quoted after a review of requirements. Shopify, Amazon and eBay store setup starts at £199; any charges from those platforms are separate.',
              'If you need a simple business website rather than a shop, site design starts at £399 for up to 15 pages. Optional monthly SEO and maintenance plans start at £49.',
            ],
          },
          {
            kind: 'process',
            heading: 'How we build your store',
            steps: [
              { title: 'Discovery', text: 'Products, customers, sales channels and shipping requirements.' },
              { title: 'Customer journey', text: 'Categories, product information, basket and checkout planning.' },
              { title: 'Build', text: 'The agreed design, content structure and product setup.' },
              { title: 'Testing', text: 'Mobile browsing, test orders and appropriate payment test flows.' },
              { title: 'Launch readiness', text: 'A final review of business details, store settings and approved policies.' },
            ],
          },
        ],
        faqHeading: 'Frequently asked questions',
        faqs: [
          {
            q: 'Is an online shop worth it if I only have ten products?',
            a: 'It can be, but it depends on your margins, order volume and current selling process. A smaller, well-run store may be a better first step than an ambitious catalogue.',
          },
          {
            q: 'Do I have to use Shopify?',
            a: "No. The decision depends on your business's operational needs, budget, technical preferences and the level of control you want.",
          },
          {
            q: 'Are payment-provider fees included in the website price?',
            a: 'Third-party subscriptions and transaction fees are normally separate and should be made clear before work begins.',
          },
          {
            q: 'Can I add products myself later?',
            a: "Yes, provided the chosen setup supports the intended workflow. We'll agree how product updates and any training or support work before handover.",
          },
          {
            q: 'Can I sell on Amazon as well as my own website?',
            a: 'Potentially, yes. Multi-channel selling can work well, but stock, pricing and order management need a joined-up process and may involve additional tools.',
          },
        ],
        finalCta: {
          heading: "Let's choose the right way to sell",
          text: "Tell us what you're selling, where you take orders now and roughly how many products you have. We'll start with those practical details before recommending a setup.",
          button: 'Talk to Daricheh on WhatsApp',
        },
        relatedLinks: [
          {
            label: 'E-commerce Service',
            description: 'Explore our online shop builds, payments, UK shipping and product SEO.',
            path: 'ecommerce',
          },
          {
            label: 'Pricing & Packages',
            description: 'See online shop pricing, marketplace setup and optional monthly plans.',
            path: 'pricing',
          },
          {
            label: 'Shopify vs Amazon vs Your Own Website',
            description: 'Compare selling channels for UK small businesses before choosing.',
            path: 'blog/shopify-vs-amazon-vs-own-website-uk',
          },
          {
            label: 'Contact Daricheh',
            description: 'Send us your product range and selling goals to start the conversation.',
            path: 'contact',
          },
        ],
      },
    },
  },

  /* ==========================================================================
     LP005 — Google Maps & Local SEO
     ========================================================================== */
  {
    id: 'LP005',
    slug: 'google-maps-seo-uk',
    parentService: 'local-seo',
    serviceTypeEn: 'Google Maps & Local SEO for UK Businesses',
    secondaryCtaPath: 'seo',
    heroImage: {
      src: '/images/blog/google-maps-local-seo-uk.webp',
      width: 1200,
      height: 800,
      alt: {
        fa: 'سئو محلی و بهینه‌سازی گوگل مپ برای کسب‌وکارها در بریتانیا',
        en: 'Google Maps and local search interface illustration for UK small businesses',
      },
    },
    pricingHighlights: {
      monthly: ['ruzan', 'jaam-khane', 'ersi'],
    },
    linkedFromServices: ['local-seo', 'seo'],
    linkedFromCaseStudies: [],
    content: {
      fa: {
        seo: {
          title: 'سئو محلی و گوگل مپ برای کسب‌وکارها در انگلیس | دریچه',
          description:
            'سئو محلی و بهینه‌سازی گوگل مپ برای کسب‌وکارهای بریتانیا؛ اطلاعات درست، صفحات خدمات و مدیریت پروفایل در پلن مناسب. از £49 ماهانه.',
          primaryKeyword: 'سئو گوگل مپ در انگلیس',
          relatedPhrases: [
            'سئو محلی در بریتانیا',
            'بهینه‌سازی Google Business Profile',
            'سئو نقشه گوگل',
          ],
        },
        breadcrumbLabel: 'سئو محلی و گوگل مپ در انگلیس',
        eyebrow: 'سئو محلی و گوگل مپ',
        hero: {
          h1: 'سئو محلی و بهینه‌سازی گوگل مپ برای کسب‌وکارها در انگلیس',
          lead: 'مشتری‌های نزدیکت باید اطلاعات درست کسب‌وکارت رو راحت پیدا کنن؛ از ساعت کاری و مسیر گرفته تا خدمات و راه تماس. دریچه به کسب‌وکارهای محلی در بریتانیا کمک می‌کنه سایت و حضورشون در Google Maps رو منظم‌تر، واضح‌تر و قابل پیگیری‌تر کنن.',
          primaryCta: 'درباره دیده‌شدن کسب‌وکارت حرف بزنیم',
          secondaryCta: 'خدمات سئوی دریچه رو ببین',
        },
        sections: [
          {
            kind: 'prose',
            heading: 'وقتی مشتری اسم خدمت و محله رو سرچ می‌کنه، چی می‌بینه؟',
            paragraphs: [
              'تصور کن کسی دنبال آرایشگاه، کافه، تعمیرکار یا خدمات محلی می‌گرده. ممکنه اول نتایج نقشه رو ببینه، چند پروفایل رو باز کنه، ساعت و نظرها رو بخونه و بعد وارد سایت یا تماس بشه. اگر آدرس اشتباه باشه، ساعت کاری با سایت نخونه یا صفحه خدمت اطلاعات کافی نداشته باشه، احتمال داره قبل از تماس منصرف بشه.',
              'سئوی محلی فقط تکرار اسم شهر در صفحه‌ها نیست. موضوع اینه که اطلاعات واقعی کسب‌وکار در جاهای مهم هماهنگ باشه و مشتری سریع بفهمه چه خدمتی، در کجا و به چه روشی دریافت می‌کنه.',
            ],
          },
          {
            kind: 'cards',
            heading: 'سئو محلی دقیقاً چه بخش‌هایی داره؟',
            items: [
              {
                heading: 'پروفایل Google Business Profile',
                paragraphs: [
                  'نام واقعی کسب‌وکار، دسته‌بندی مناسب، ساعت کاری، شماره تماس، وب‌سایت و خدمات باید درست و به‌روز باشن. عکس‌های واقعی و پاسخ حرفه‌ای به نظرهای مشتری‌ها هم می‌تونن تجربه کاربران رو بهتر کنن. برای ساخت و مدیریت پروفایل باید قوانین اهلیت و نمایش کسب‌وکار گوگل رعایت بشه؛ آدرس یا دفتر مجازی ساختگی راه‌حل نیست.',
                ],
              },
              {
                heading: 'صفحه‌های کاربردی داخل سایت',
                paragraphs: [
                  'صفحه اصلی باید مشخص کنه چه کاری انجام می‌دی و کجا خدمات می‌دی. برای خدمات اصلی، صفحه‌هایی با توضیح مفید، سؤال‌های پرتکرار، عکس مرتبط و مسیر تماس می‌تونن به مشتری کمک کنن. اگر چند شعبه واقعی یا محدوده خدمت‌رسانی مشخص داری، این اطلاعات باید دقیق و بدون اغراق بیان بشن.',
                ],
              },
              {
                heading: 'هماهنگی اطلاعات کسب‌وکار',
                paragraphs: [
                  'وقتی شماره، آدرس یا نام کسب‌وکار در سایت، نقشه و دایرکتوری‌های معتبر با هم فرق دارن، مشتری سردرگم می‌شه. بررسی و اصلاح اطلاعات پراکنده بخشی از پایه‌سازی حضور محلیه. لازم نیست در هر دایرکتوری بی‌ربط ثبت‌نام کنی؛ کیفیت و تناسب مهم‌تر از تعداد خامه.',
                ],
              },
              {
                heading: 'سنجش تماس‌ها و درخواست‌ها',
                paragraphs: [
                  'فقط دیدن نمودار بازدید کافی نیست. بهتره معلوم باشه چند نفر روی تماس یا مسیر کلیک می‌کنن، چه درخواست‌هایی از فرم می‌رسه و کدوم صفحه‌ها بیشتر مورد استفاده‌ان. ابزار سنجش هم باید با تنظیمات حریم خصوصی و رضایت‌های لازم به کار بره.',
                ],
              },
            ],
          },
          {
            kind: 'prose',
            heading: 'گوگل مپ رتبه رو بر چه اساسی تعیین می‌کنه؟',
            paragraphs: [
              'گوگل سه عامل کلی رو برای نتایج محلی توضیح می‌ده: ارتباط کسب‌وکار با جست‌وجو، فاصله نسبت به جست‌وجوکننده و شناخته‌شدن یا برجستگی کسب‌وکار. بعضی عوامل، مثل فاصله فیزیکی، با تولید محتوا قابل تغییر نیستن. هیچ متخصص سئویی نمی‌تونه جایگاه اول نقشه رو برای همه کاربران و جست‌وجوها تضمین کنه.',
              'هدف ما به‌جای ادعای «رتبه یک فوری»، بهترکردن اطلاعات، تجربه مشتری و بخش‌هایی از حضور آنلاین کسب‌وکاره که واقعاً می‌شه روی اون‌ها کار کرد.',
            ],
          },
          {
            kind: 'prose',
            heading: 'چه کسب‌وکارهایی از این خدمات استفاده می‌کنن؟',
            paragraphs: [
              'سالن‌های زیبایی، کافه‌ها، رستوران‌ها، آرایشگاه‌ها، تعمیرکارها، خدمات خانگی و کسب‌وکارهای دارای شعبه محلی، هرکدوم مسیر تصمیم‌گیری متفاوتی دارن. مثلاً مشتری کافه احتمالاً دنبال ساعت کاری و مسیر می‌گرده؛ مشتری خدمات ساختمانی شاید اول محدوده پوشش، نوع کار و امکان درخواست قیمت رو بررسی کنه.',
              'برنامه سئو باید با همین نیازها شروع بشه، نه با یک فهرست ثابت از کلمات کلیدی که برای هر کسب‌وکاری تکرار می‌شه.',
            ],
          },
          {
            kind: 'process',
            heading: 'برنامه پیشنهادی از کجا شروع می‌شه؟',
            steps: [
              { title: 'بررسی اولیه', text: 'وضعیت سایت، پروفایل گوگل، اطلاعات تماس و صفحه‌های خدمات رو مرور می‌کنیم.' },
              { title: 'اولویت‌بندی', text: 'خطاهای مهم و فرصت‌های قابل اجرا رو از کارهای تزئینی جدا می‌کنیم.' },
              { title: 'بهبود محتوا و اطلاعات', text: 'بر اساس محدوده توافق‌شده، صفحه‌ها و اطلاعات واقعی رو اصلاح می‌کنیم.' },
              { title: 'پیگیری', text: 'تغییرات قابل اندازه‌گیری رو می‌بینیم و درباره قدم‌های بعدی تصمیم می‌گیریم.' },
            ],
          },
          {
            kind: 'pricing',
            heading: 'خدمات و تعرفه‌های دریچه',
            paragraphs: [
              'طرح‌های ماهانه دریچه با روزن (Ruzan) £49 در ماه شروع می‌شن که روی سئوی داخلی سایت، ۲ مقاله، ۳ بک‌لینک و نگهداری پایه تمرکز داره. جامخانه (Jaam Khane) £129 در ماه شامل کار گسترده‌تر روی محتوا، صفحه‌های فرود، بهینه‌سازی برای جست‌وجوی هوش مصنوعی و پشتیبانی وب‌سایته. ارسی (Ersi) £329 در ماه سطح گسترده‌تری از محتوا و تبلیغات و مدیریت Google Business Profile رو در محدوده توافق‌شده اضافه می‌کنه. هزینه بودجه تبلیغاتی و سرویس‌های بیرونی جداست.',
              'نکته مهم: مدیریت کامل گوگل مپ رو نباید جزو طرح‌های پایین‌تر فرض کرد. اول نیازت رو مشخص می‌کنیم تا ببینیم کدوم خدمات واقعاً لازمه.',
            ],
          },
          {
            kind: 'prose',
            heading: 'چه نتیجه‌ای رو باید بررسی کنیم؟',
            paragraphs: [
              'پیشرفت لزوماً هر هفته به شکل افزایش رتبه دیده نمی‌شه. کامل‌ترشدن اطلاعات، بهترشدن صفحه‌ها، ورودی‌های مرتبط، کلیک برای تماس و درخواست‌های واقعی از شاخص‌هایی هستن که می‌شه با توجه به دسترسی و ابزار موجود بررسی‌شون کرد. فصل، رقابت و تغییر رفتار جست‌وجو هم ممکنه روی نتایج اثر بذارن.',
            ],
          },
        ],
        faqHeading: 'سؤال‌های پرتکرار',
        faqs: [
          {
            q: 'چقدر طول می‌کشه سئو نتیجه بده؟',
            a: 'زمان ثابتی وجود نداره. وضعیت فعلی سایت، رقابت منطقه، نوع خدمت و حجم کار در نتیجه نقش دارن. هیچ زمان یا رتبه مشخصی تضمین نمی‌کنیم.',
          },
          {
            q: 'بدون سایت هم می‌شه روی Google Maps کار کرد؟',
            a: 'برای بعضی کسب‌وکارهای واجد شرایط، پروفایل گوگل بدون سایت هم ممکنه؛ اما داشتن صفحه‌ای با اطلاعات دقیق می‌تونه مسیر شناخت و تماس مشتری رو کامل‌تر کنه.',
          },
          {
            q: 'می‌تونم برای شهرهایی که توشون شعبه ندارم صفحه بسازم؟',
            a: 'اگر واقعاً به اون مناطق خدمات می‌دی، می‌شه اطلاعات مفید و دقیق درباره محدوده خدمات ارائه کرد. ساخت صفحه‌های تقریباً یکسان با اسم شهرهای مختلف یا ادعای شعبه ساختگی روش درستی نیست.',
          },
          {
            q: 'می‌شه نظر منفی رو پاک کرد؟',
            a: 'فقط گوگل بر اساس سیاست‌های خودش درباره حذف نظرات تصمیم می‌گیره. می‌شه به نظرها حرفه‌ای پاسخ داد و مواردی رو که واقعاً قوانین رو نقض می‌کنن گزارش کرد.',
          },
          {
            q: 'کدوم پلن دریچه برای گوگل مپ مناسبه؟',
            a: 'اگر مدیریت مستمر Google Business Profile می‌خوای، باید محدوده پلن ارسی یا پیشنهاد اختصاصی رو بررسی کنیم. طرح‌های پایین‌تر رو با خدماتی که ندارن معرفی نمی‌کنیم.',
          },
        ],
        finalCta: {
          heading: 'با یک بررسی واقعی شروع کنیم',
          text: 'اسم کسب‌وکار، شهر و لینک سایت یا Google Maps رو بفرست. اول درباره وضعیت فعلی و هدف اصلی‌ات حرف می‌زنیم؛ بعد تصمیم می‌گیریم چه کاری ارزش انجام‌دادن داره.',
          button: 'پیام در واتساپ',
        },
        relatedLinks: [
          {
            label: 'خدمات سئو محلی دریچه',
            description: 'آشنایی با خدمات سئو محلی و Google Business Profile.',
            path: 'local-seo',
          },
          {
            label: 'پکیج‌های ماهانه سئو و پشتیبانی',
            description: 'مقایسه دقیق پکیج‌های روزن، جامخانه و ارسی.',
            path: 'pricing#monthly',
          },
          {
            label: 'چطور بیزینست رو توی گوگل مپ بیشتر دیده کنی؟',
            description: 'راهنمای کاربردی Google Maps و جذب مشتری محلی در بریتانیا.',
            path: 'blog/google-maps-local-seo-uk',
          },
          {
            label: 'چرا سایت من تو گوگل پیدا نمی‌شه؟',
            description: 'بررسی ۷ دلیل رایج دیده‌نشدن سایت در گوگل و راه‌حل عملی آن‌ها.',
            path: 'blog/why-website-not-showing-on-google',
          },
        ],
      },
      en: {
        seo: {
          title: 'Google Maps & Local SEO for UK Businesses | Daricheh',
          description:
            'Improve the clarity and consistency of your UK business presence across Google Maps and your website. Practical local SEO plans from £49 per month; no ranking promises.',
          primaryKeyword: 'Google Maps SEO UK',
          relatedPhrases: [
            'local SEO services UK',
            'Google Business Profile optimisation',
            'local business SEO',
          ],
        },
        breadcrumbLabel: 'Google Maps & Local SEO',
        eyebrow: 'UK Local SEO & Google Maps',
        hero: {
          h1: 'Google Maps & Local SEO for UK Small Businesses',
          lead: 'Make it easier for nearby customers to find accurate information about your business and take the next step. Daricheh helps local UK businesses improve the clarity, consistency and usefulness of their website and Google Maps presence.',
          primaryCta: 'Talk about your local visibility',
          secondaryCta: 'Explore our SEO services',
        },
        sections: [
          {
            kind: 'prose',
            heading: 'What do customers see when they search nearby?',
            paragraphs: [
              "Think about someone looking for a café, barber, repair service or local specialist. They might scan the map results, read opening hours and reviews, check a few websites and then call or ask for directions. If a phone number is out of date, your hours don't match or a service page doesn't answer a basic question, that journey becomes harder.",
              "Local SEO isn't a matter of inserting a town name into every sentence. It's the practical work of making your business understandable, relevant and easy to contact across the places where customers discover it.",
            ],
          },
          {
            kind: 'cards',
            heading: 'What local SEO actually involves',
            items: [
              {
                heading: 'A trustworthy Google Business Profile',
                paragraphs: [
                  "Your real business name, appropriate categories, working hours, contact details, website and services should be accurate. Genuine photographs and useful responses to reviews can help people understand what to expect. Profile eligibility and business representation rules matter: inventing an address or claiming an office that doesn't exist is not a legitimate optimisation tactic.",
                ],
              },
              {
                heading: 'Useful service pages',
                paragraphs: [
                  'Your website should explain what you provide, who you serve and how to enquire. Distinct pages for important services can answer real customer questions and support a sensible internal linking structure. Where you serve several locations or have genuine branches, those differences should be documented accurately rather than replaced by copied place-name pages.',
                ],
              },
              {
                heading: 'Consistent business information',
                paragraphs: [
                  'If your name, address or phone number differs between the website, Maps and reputable business listings, customers can be confused. Auditing and correcting important listings is a practical foundation. Quality and relevance matter more than signing up to dozens of unrelated directories.',
                ],
              },
              {
                heading: 'Measurement that reflects useful actions',
                paragraphs: [
                  "Page views alone don't tell the whole story. Depending on the tools and permissions available, meaningful signals might include contact clicks, direction requests, submitted forms and enquiries about priority services. Analytics and marketing technologies need to be configured with appropriate privacy and consent considerations.",
                ],
              },
            ],
          },
          {
            kind: 'prose',
            heading: 'How Google determines local results',
            paragraphs: [
              'Google describes local ranking in terms of relevance, distance and prominence. Some aspects, such as how far a searcher is from a business, cannot be changed with content or website design. Search results also vary by query and user context.',
              'That\'s why promises of “number one on Google Maps in seven days” should be treated sceptically. Our work focuses on improving the information, content and experience that a business can actually influence, not selling a guaranteed position.',
            ],
          },
          {
            kind: 'prose',
            heading: 'Who benefits from a practical local strategy?',
            paragraphs: [
              'Beauty salons, cafés, independent retailers, tradespeople, repair businesses and multi-location operators all have local discovery needs, but not the same needs. A customer looking for coffee may want current hours and directions; someone seeking a heating engineer may prioritise coverage, qualifications and a quotation route.',
              'We start with those real questions and build the plan around them. The right keyword set and content priorities should follow the service area and customer journey rather than a generic checklist.',
            ],
          },
          {
            kind: 'process',
            heading: 'Our working approach',
            steps: [
              { title: 'Review', text: 'Assess the website, Google Business Profile, contact information and core service pages.' },
              { title: 'Prioritise', text: 'Separate important inconsistencies and opportunities from low-impact busywork.' },
              { title: 'Improve', text: 'Make agreed changes to useful content, technical foundations and legitimate business information.' },
              { title: 'Measure', text: 'Review available engagement and enquiry signals, then decide what needs attention next.' },
            ],
          },
          {
            kind: 'pricing',
            heading: "SEO plans and what's included",
            paragraphs: [
              'Our ongoing packages start with Ruzan at £49 per month, focused on on-site SEO, two monthly blog posts, three monthly backlinks and basic website care. Jaam Khane at £129 per month adds a broader content programme, landing pages, AI-search-oriented content work and greater website support. Ersi at £329 per month includes a more extensive marketing scope and Google Business Profile management as part of the agreed service. Advertising budgets and third-party charges are separate.',
              'Important: Full Google Maps management is not presented as part of the lower-priced plans. We review your needs and clarify the appropriate scope before recommending a package.',
            ],
          },
          {
            kind: 'prose',
            heading: 'What should progress look like?',
            paragraphs: [
              'Not every improvement appears as a weekly ranking jump. Useful indicators can include corrected business information, stronger service content, more relevant visits, contact clicks and genuine enquiries where tracking is available. Seasonality, location, competition and changes in search behaviour also influence the numbers.',
              "We aim for clear reporting and sensible priorities rather than impressive-looking dashboards that don't help you make decisions.",
            ],
          },
        ],
        faqHeading: 'Frequently asked questions',
        faqs: [
          {
            q: 'How long does local SEO take to work?',
            a: "There is no universal timetable. Your starting position, local competition, type of service and work undertaken all affect results. We don't guarantee rankings or deadlines for performance gains.",
          },
          {
            q: 'Can I appear on Google Maps without a website?',
            a: 'Some eligible businesses can maintain a Google Business Profile without a website. A useful website can still help people understand the business and make contact.',
          },
          {
            q: "Can you create pages for towns where I don't have a branch?",
            a: 'Where you genuinely serve an area, content can explain that service clearly. Invented premises and near-duplicate town pages created only to capture searches are not an appropriate strategy.',
          },
          {
            q: 'Can you remove negative Google reviews?',
            a: "Google decides whether a review violates its policies. We can help you approach responses professionally and flag content that genuinely appears to breach those policies; removal isn't guaranteed.",
          },
          {
            q: 'Which Daricheh plan includes Google Maps management?',
            a: "If you need ongoing Google Business Profile management, we should discuss the Ersi package or a specifically scoped proposal. We won't describe lower-tier plans as including work they don't provide.",
          },
        ],
        finalCta: {
          heading: 'Start with the facts, not a ranking promise',
          text: "Share your business name, town and website or Google Maps link. We'll begin with your current situation and the customer actions that matter most, then identify sensible next steps.",
          button: 'Message Daricheh on WhatsApp',
        },
        relatedLinks: [
          {
            label: 'Local SEO Service',
            description: 'Explore our UK local SEO and Google Business Profile support.',
            path: 'local-seo',
          },
          {
            label: 'Monthly SEO Packages',
            description: 'Compare Ruzan (£49), Jaam Khane (£129) and Ersi (£329) in detail.',
            path: 'pricing#monthly',
          },
          {
            label: 'How to Get Your Business Found on Google Maps',
            description: 'Practical guide to Google Maps visibility and attracting local UK customers.',
            path: 'blog/google-maps-local-seo-uk',
          },
          {
            label: "Why Isn't My Website Showing on Google?",
            description: 'Seven common reasons UK small business sites stay hidden and how to fix them.',
            path: 'blog/why-website-not-showing-on-google',
          },
        ],
      },
    },
  },
];

export const getLandingPage = (slug: LandingSlug): LandingPageData => {
  const found = landingPages.find((p) => p.slug === slug);
  if (!found) throw new Error(`Unknown landing page slug: ${slug}`);
  return found;
};

export const landingPagesForService = (service: ServiceSlug): LandingPageData[] =>
  landingPages.filter((p) => p.linkedFromServices.includes(service));

export const landingPagesForCaseStudy = (slug: string): LandingPageData[] =>
  landingPages.filter((p) => p.linkedFromCaseStudies.includes(slug));
