import type { Lang } from '@/i18n';
import { getCaseStudy } from './caseStudies';
import { projects as persianHomeProjects } from './persianHome';
import { getService } from './services';

// Media verified visually against the owner's recordings, 1 December 2026.
// Locations checked against the recordings and live business websites.
// Shared case studies remain the source of truth for services and live URLs.
const projects = [
  { slug: 'aryana-cakery', name: 'Aryana Cakery', width: 384, height: 832,
    category: { fa: 'کیک و شیرینی سفارشی', en: 'Bespoke cakes' },
    features: {
      fa: ['گالری کیک‌های دست‌ساز', 'مسیر سفارش کیک دلخواه', 'طراحی متناسب با موبایل'],
      en: ['Gallery of handmade cakes', 'Custom cake order journey', 'Designed for mobile'],
    } },
  { slug: 'gaswise-engineering', name: 'GasWise Engineering', width: 386, height: 830,
    category: { fa: 'خدمات گرمایشی و مهندسی', en: 'Heating & engineering' },
    features: {
      fa: ['دسته‌بندی روشن خدمات', 'درخواست قیمت و کمک فوری', 'تماس مستقیم و واتس‌اپ'],
      en: ['Clearly grouped services', 'Quotes and emergency requests', 'Direct call and WhatsApp'],
    } },
  { slug: 'precision-barbers', name: 'Precision Barbers', width: 388, height: 834,
    category: { fa: 'آرایشگاه مردانه', en: 'Barbershop' },
    features: {
      fa: ['معرفی خدمات مو و ریش', 'هویت بصری اختصاصی', 'دسترسی به رزرو آنلاین'],
      en: ['Hair and beard services', 'Custom visual identity', 'Easy online booking'],
    } },
  { slug: 'afsoo-beauty', name: 'Afsoo Beauty', width: 388, height: 834,
    category: { fa: 'سالن زیبایی', en: 'Beauty salon' },
    features: {
      fa: ['تصاویر بزرگ و چشم‌نواز', 'معرفی کوتاه خدمات', 'اتصال به رزرو آنلاین'],
      en: ['Large, striking imagery', 'Short service introductions', 'Linked to online booking'],
    } },
  { slug: 'tara-beauty', name: 'Tara Beauty School', width: 388, height: 836,
    category: { fa: 'آموزش زیبایی', en: 'Beauty training' },
    features: {
      fa: ['معرفی دوره‌های آموزشی', 'تفکیک دوره‌ها و خدمات', 'مسیر درخواست مشاوره'],
      en: ['Training courses showcased', 'Courses and services kept separate', 'Consultation request journey'],
    } },
  { slug: 'bella-cafe', name: 'Bella Café', width: 386, height: 832,
    category: { fa: 'کافه و پذیرایی', en: 'Café & catering' },
    features: {
      fa: ['نمایش منوی کافه', 'معرفی فضا با تصویر', 'لینک سفارش آنلاین'],
      en: ['Café menu on display', 'The space, shown in photos', 'Online ordering link'],
    } },
] as const;

/** Persian descriptions written for the Persian homepage; English uses the case-study summaries. */
const persianDescription = (slug: string) =>
  slug === 'precision-barbers'
    ? 'یه طراحی متناسب با سبک آرایشگاه، با توجه به جزئیات مو و ریش. خدمات و حال‌وهوای کار رو نشون می‌ده و مسیر رزرو نوبت رو دم دست مشتری می‌ذاره.'
    : slug === 'afsoo-beauty'
      ? 'یه سایت شیک و تصویرمحور که به خدمات و نمونه‌کارهای سالن فضای کافی می‌ده. معرفی کوتاه خدمات و دسترسی به رزرو آنلاین، انتخاب رو برای مشتری ساده نگه می‌داره.'
      : persianHomeProjects.find((item) => item.slug === slug)!.text;

export const getPortfolioShowcase = (lang: Lang) =>
  projects.map((project) => {
    const study = getCaseStudy(project.slug)!;
    return {
      slug: project.slug,
      name: project.name,
      width: project.width,
      height: project.height,
      category: project.category[lang],
      features: project.features[lang],
      description: lang === 'fa' ? persianDescription(project.slug) : study.summary.en,
      location: study.location[lang],
      services: study.services.map((slug) => getService(slug)!.name[lang]).join(' / '),
      url: study.url!,
      video: `/videos/portfolio/${project.slug}.mp4`,
      poster: `/videos/portfolio/${project.slug}.webp`,
    };
  });

/** Persian list, kept for existing imports. */
export const portfolioShowcase = getPortfolioShowcase('fa');

export type PortfolioProject = ReturnType<typeof getPortfolioShowcase>[number];
