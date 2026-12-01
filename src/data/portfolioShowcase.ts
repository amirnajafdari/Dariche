import { getCaseStudy } from './caseStudies';
import { projects as persianHomeProjects } from './persianHome';
import { getService } from './services';

// Media verified visually against the owner's recordings, 1 December 2026.
// Locations checked against the recordings and live business websites.
// Shared case studies remain the source of truth for services and live URLs.
const projects = [
  { slug: 'aryana-cakery', name: 'Aryana Cakery', category: 'کیک و شیرینی سفارشی', width: 384, height: 832,
    features: ['گالری کیک‌های دست‌ساز', 'مسیر سفارش کیک دلخواه', 'طراحی متناسب با موبایل'] },
  { slug: 'gaswise-engineering', name: 'GasWise Engineering', category: 'خدمات گرمایشی و مهندسی', width: 386, height: 830,
    features: ['دسته‌بندی روشن خدمات', 'درخواست قیمت و کمک فوری', 'تماس مستقیم و واتس‌اپ'] },
  { slug: 'precision-barbers', name: 'Precision Barbers', category: 'آرایشگاه مردانه', width: 388, height: 834,
    features: ['معرفی خدمات مو و ریش', 'هویت بصری اختصاصی', 'دسترسی به رزرو آنلاین'] },
  { slug: 'afsoo-beauty', name: 'Afsoo Beauty', category: 'سالن زیبایی', width: 388, height: 834,
    features: ['تصاویر بزرگ و چشم‌نواز', 'معرفی کوتاه خدمات', 'اتصال به رزرو آنلاین'] },
  { slug: 'tara-beauty', name: 'Tara Beauty School', category: 'آموزش زیبایی', width: 388, height: 836,
    features: ['معرفی دوره‌های آموزشی', 'تفکیک دوره‌ها و خدمات', 'مسیر درخواست مشاوره'] },
  { slug: 'bella-cafe', name: 'Bella Café', category: 'کافه و پذیرایی', width: 386, height: 832,
    features: ['نمایش منوی کافه', 'معرفی فضا با تصویر', 'لینک سفارش آنلاین'] },
] as const;

export const portfolioShowcase = projects.map((project) => {
  const study = getCaseStudy(project.slug)!;
  const home = persianHomeProjects.find((item) => item.slug === project.slug)!;
  return {
    ...project,
    description: project.slug === 'precision-barbers'
      ? 'یه طراحی متناسب با سبک آرایشگاه، با توجه به جزئیات مو و ریش. خدمات و حال‌وهوای کار رو نشون می‌ده و مسیر رزرو نوبت رو دم دست مشتری می‌ذاره.'
      : project.slug === 'afsoo-beauty'
        ? 'یه سایت شیک و تصویرمحور که به خدمات و نمونه‌کارهای سالن فضای کافی می‌ده. معرفی کوتاه خدمات و دسترسی به رزرو آنلاین، انتخاب رو برای مشتری ساده نگه می‌داره.'
        : home.text,
    location: study.location.fa,
    services: study.services.map((slug) => getService(slug)!.name.fa).join(' / '),
    url: study.url!,
    video: `/videos/portfolio/${project.slug}.mp4`,
    poster: `/videos/portfolio/${project.slug}.webp`,
  };
});

export type PortfolioProject = (typeof portfolioShowcase)[number];
