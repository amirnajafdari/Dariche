import type { CityImageAsset, CityLandingContent } from './cityLandingPages';

export interface CityEnglishBundle {
  heroImage: CityImageAsset;
  imagesAltEn: {
    whyCity: string;
    positioning: string;
    process: string;
  };
  content: CityLandingContent;
}

const studioHeroEn = (cityEn: string): CityImageAsset => ({
  src: '/images/cities/studio/studio-uk-window-en.webp',
  width: 818,
  height: 1024,
  alt: {
    fa: `میز استودیوی طراحی سایت دریچه با لپ‌تاپ و پنجره قوسی سبز، خدمات آنلاین برای کسب‌وکارهای ${cityEn}`,
    en: `Daricheh web design studio desk with laptop and green arched window serving independent businesses in ${cityEn}`,
  },
});

const studioAltEn = (cityEn: string) => ({
  whyCity: `Website wireframe blueprints, miniature green Daricheh arch and studio colour swatches prepared for ${cityEn} small businesses`,
  positioning: `Desktop and mobile website layout prints beside the green wooden Daricheh arch for tailored ${cityEn} web design`,
  process: `Overhead studio flatlay of dotted wireframe sketchbooks, brass pen and colour swatches illustrating Daricheh's website design process for ${cityEn}`,
});

/**
 * 7 genuinely unique British English UK city SEO landing-page records (CITY002–CITY008).
 * Written for the wider small-business market in each city without inventing offices,
 * testimonials, metrics or unverified local client claims.
 */
export const ukCityLandingContentEn: Record<string, CityEnglishBundle> = {
  /* ==========================================================================
     CITY002 — Manchester (EN)
     ========================================================================== */
  'web-design-manchester': {
    heroImage: studioHeroEn('Manchester'),
    imagesAltEn: studioAltEn('Manchester'),
    content: {
      seo: {
        title: 'Website Design Manchester from £399 | Daricheh',
        description:
          'Professional website design in Manchester from £399. Modern business websites, ecommerce development, SEO and ongoing support from Daricheh.',
        primaryKeyword: 'Website Design Manchester',
        secondaryKeywords: [
          'Web Design Manchester',
          'Small Business Website Design Manchester',
          'Affordable Website Design Manchester',
          'Manchester SEO Services',
        ],
      },
      breadcrumbLabel: 'Website Design in Manchester',
      eyebrow: 'Remote UK Studio · Serving Greater Manchester',
      hero: {
        h1: 'Website Design in Manchester | For Small Businesses',
        subtitle: 'Clear, modern websites built for independent businesses across Greater Manchester.',
        paragraphs: [
          'Manchester has one of the liveliest independent business scenes in the UK, from neighbourhood cafés and salons to specialist retailers and regional trade companies.',
          'Whether you run a restaurant in Didsbury or Chorlton, an independent shop in Ancoats, a salon in Salford or a service business covering Greater Manchester, your website is often the first place prospective customers decide whether to get in touch.',
          'At Daricheh, we build fast, thoughtfully structured websites that present your business clearly on mobile and desktop without bloated features or confusing agency jargon.',
          'Business website design starts from £399 for up to 15 pages, ecommerce stores from £699 and optional monthly support and SEO from £49.',
        ],
        primaryCta: "Let's Talk About Your Website",
        secondaryCta: 'Explore Our Work',
      },
      whyCity: {
        eyebrow: 'The Greater Manchester Market',
        heading: 'Why Independent Businesses in Manchester Need a Reliable Website',
        paragraphsBeforeSearch: [
          'Customers across Greater Manchester have no shortage of options. Students, city-centre commuters and local families in South Manchester or Salford routinely check Google on their phone before choosing where to eat, book an appointment or request a quote.',
          'Relying solely on Instagram or word of mouth makes it harder for newcomers who do not already know your business name to discover you.',
          'Everyday local searches across the city look a lot like these:',
        ],
        searchExamples: ['Restaurant Didsbury', 'Beauty Salon Chorlton', 'Barber Shop Ancoats'],
        paragraphsAfterSearch: [
          'When a visitor lands on a clean website that loads quickly, explains your services clearly and makes booking or calling effortless, you give them an immediate reason to choose you over an outdated competitor.',
          'A well-structured website works round the clock — answering routine questions, building trust and turning local search traffic into genuine enquiries.',
        ],
      },
      positioning: {
        eyebrow: 'Built Around How You Operate',
        heading: 'Thoughtful Design Without Unnecessary Complexity',
        paragraphs: [
          'Every independent business works differently. A neighbourhood restaurant in Chorlton needs an effortless mobile menu and reservation route, whereas an engineering or property service covering Greater Manchester needs clear service pages and a quick quote form.',
          'Before designing a single screen, we focus on what your visitors are trying to find out and which action matters most to your business.',
          'The result is a calm, editorial layout with clear British English copy, intuitive navigation and straightforward calls to action — designed to serve real customers rather than chase fleeting visual gimmicks.',
        ],
      },
      servicesSection: {
        eyebrow: 'Our Services',
        heading: 'Website Design & Digital Services for Manchester Businesses',
        items: [
          {
            title: 'Small Business Website Design',
            paragraphs: [
              'Bespoke, mobile-friendly websites for local service providers, restaurants, salons, clinics and growing independent companies across Greater Manchester.',
              'Our standard business website package starts at £399 and covers up to 15 well-structured pages.',
            ],
            hrefPath: 'web-design',
            linkLabel: 'Explore web design',
          },
          {
            title: 'Ecommerce Website Design',
            paragraphs: [
              'Sell directly to customers in Manchester and nationwide with clear product categories, transparent UK delivery details and a smooth mobile checkout.',
              'Online shop packages start from £699 for up to 50 products, alongside Shopify, Amazon and eBay store setup from £199.',
            ],
            hrefPath: 'ecommerce',
            linkLabel: 'Explore ecommerce',
          },
          {
            title: 'Website Redesign',
            paragraphs: [
              'If your existing site feels dated, struggles on mobile screens or hides key contact options, we refresh its layout, speed and structure.',
              'Where your site already attracts search traffic, we plan URLs and page hierarchy carefully so valuable visibility is respected.',
            ],
            hrefPath: 'website-redesign',
            linkLabel: 'Explore website redesign',
          },
          {
            title: 'SEO Services',
            paragraphs: [
              'Practical search engine optimisation covering keyword research, on-page structure, helpful service copy, internal linking and technical cleanliness.',
              'We focus on steady, genuine relevance rather than making unrealistic promises about overnight rankings.',
            ],
            hrefPath: 'seo',
            linkLabel: 'Explore SEO services',
          },
          {
            title: 'Local SEO & Google Maps',
            paragraphs: [
              'Support for Manchester businesses that rely on local footfall or regional call-outs, including Google Business Profile improvements and location-relevant service pages.',
              'We target only the genuine areas your business serves and never guarantee fixed Google rankings.',
            ],
            hrefPath: 'local-seo',
            linkLabel: 'Explore local SEO',
          },
          {
            title: 'Website Maintenance & Support',
            paragraphs: [
              'Keep your website updated, backed up and evolving after launch with monthly care, content changes and optional SEO support starting from £49/month.',
              'Ideal when you want dependable help without hiring an in-house developer.',
            ],
            hrefPath: 'website-support',
            linkLabel: 'Explore website support',
          },
        ],
      },
      industriesSection: {
        eyebrow: 'Industries We Work With',
        heading: 'Websites Tailored to Manchester Sectors',
        items: [
          {
            title: 'Independent Retailers & Local Brands',
            paragraphs: [
              'From independent shops in Ancoats and the Northern Quarter to specialist food, fashion and gift retailers shipping across the UK, a clear online storefront extends your reach beyond passing footfall.',
              'We prioritise crisp product photography, straightforward navigation and reassuring delivery and returns information.',
            ],
          },
          {
            title: 'Restaurants, Cafés & Hospitality',
            paragraphs: [
              'Diners across Didsbury, Chorlton and Manchester city centre expect to read menus cleanly on a phone without pinching awkward PDFs, alongside opening hours, location details and simple booking or ordering links.',
              'Your website should capture the warmth of your venue while making it effortless to reserve a table or place an order.',
            ],
          },
          {
            title: 'Beauty Salons, Barbers & Aesthetics',
            paragraphs: [
              'Dedicated treatment pages, transparent price lists, real photography and direct booking integrations give clients confidence before their first appointment.',
              'It reduces repetitive direct messages while presenting your salon with the polish it deserves.',
            ],
          },
          {
            title: 'Trades & Local Service Providers',
            paragraphs: [
              'Heating engineers, property specialists, cleaners, accountants and consultants across Greater Manchester benefit from clear service breakdowns, realistic coverage areas and prominent enquiry forms.',
              'When prospective clients can verify what you do in seconds, the quality of enquiries improves noticeably.',
            ],
          },
        ],
      },
      areasSection: {
        eyebrow: 'Greater Manchester Coverage',
        heading: 'Remote Web Design Across Manchester & Surrounding Boroughs',
        intro: [
          'Customer expectations vary across Greater Manchester — from busy city-centre quarters to residential suburbs and neighbouring boroughs.',
          'Daricheh works remotely with independent businesses throughout Manchester and the surrounding area, including:',
        ],
        groups: [
          { region: 'South Manchester', boroughs: ['Didsbury', 'Chorlton', 'Withington', 'Sale'] },
          { region: 'City Centre & East', boroughs: ['Ancoats', 'Northern Quarter', 'Deansgate', 'Spinningfields'] },
          { region: 'Salford & West', boroughs: ['Salford', 'MediaCityUK', 'Eccles', 'Swinton'] },
          { region: 'North & Greater Manchester', boroughs: ['Prestwich', 'Altrincham', 'Stockport', 'Trafford'] },
        ],
        remoteNote: [
          'Daricheh does not operate a physical office in Manchester. Every stage — from discovery and design previews to launch and ongoing support — is handled remotely with direct studio communication.',
          'Where local SEO is included, we focus strictly on the real neighbourhoods and service areas your business covers.',
        ],
      },
      portfolioSection: {
        eyebrow: 'Real Studio Work',
        heading: 'Explore Recent UK Website Projects',
        intro: [
          'Reviewing genuine websites is the clearest way to judge a studio’s craft. Here are four real projects we have designed for independent UK businesses:',
        ],
        items: [
          {
            slug: 'afsoo-beauty',
            title: 'Afsoo Beauty',
            description:
              'A beauty salon website pairing strong visual presentation with clear treatment information and direct access to online booking.',
          },
          {
            slug: 'bella-cafe',
            title: 'Bella Café',
            description:
              'A warm hospitality website showcasing fresh bakery menus, café atmosphere and straightforward online ordering links.',
          },
          {
            slug: 'aryana-cakery',
            title: 'Aryana Cakery',
            description:
              'A bespoke celebration cake website designed around handmade photography and an easy custom-order enquiry journey.',
          },
          {
            slug: 'gaswise-engineering',
            title: 'Gaswise Engineering',
            description:
              'A heating and gas engineering website structured for fast emergency contact, clear service pages and quotation requests.',
          },
        ],
        disclaimer:
          'These are genuine projects from our UK portfolio and are not presented as Manchester-based client work.',
        ctaLabel: 'Explore Our Portfolio',
      },
      pricingSection: {
        eyebrow: 'Transparent Starting Prices',
        heading: 'How Much Does Website Design Cost in Manchester?',
        intro: [
          'Project costs depend on page count and functionality, but our starting prices are laid out plainly from day one:',
        ],
        items: [
          { service: 'Business website design, up to 15 pages', price: '£399', billingNote: 'Starting price', anchor: '#website', featured: true },
          { service: 'Ecommerce website, up to 50 products', price: '£699', billingNote: 'Starting price', anchor: '#online-shop' },
          { service: 'Shopify, Amazon or eBay store setup', price: '£199', billingNote: 'Starting price', anchor: '#marketplace' },
          { service: 'Monthly website support and SEO', price: '£49', billingNote: '/month', anchor: '#ruzan' },
        ],
        notes: [
          'Larger websites, custom features or third-party booking and software integrations are scoped clearly and quoted separately before work begins.',
        ],
        ctaLabel: 'View Full Pricing',
      },
      processSection: {
        eyebrow: 'How We Work',
        heading: 'Our Five-Step Process for Manchester Projects',
        steps: [
          {
            title: 'Discovery Conversation',
            paragraphs: ['We talk through your services, customers in Manchester and what the new website needs to achieve — in plain language, with no technical jargon.'],
          },
          {
            title: 'Structure & Visual Planning',
            paragraphs: ['We map out your key pages, customer journeys, calls to action and visual direction before building.'],
          },
          {
            title: 'Responsive Design & Build',
            paragraphs: ['Your website is crafted for crisp readability on smartphones, tablets and desktops with clean SEO foundations.'],
          },
          {
            title: 'Review & Launch',
            paragraphs: ['You review every page and form, we apply agreed refinements and launch the site smoothly on your domain.'],
          },
          {
            title: 'Optional Ongoing Support',
            paragraphs: ['If you would like ongoing updates, backups or SEO after launch, our monthly plans start from £49/month with no obligation.'],
          },
        ],
      },
      whyDarichehSection: {
        eyebrow: 'Why Daricheh',
        heading: 'Why Manchester Small Businesses Work With Daricheh',
        items: [
          {
            title: 'Editorial Design Built for Clarity',
            paragraphs: [
              'We design calm, modern websites that put your services and calls to action front and centre rather than burying visitors under cluttered templates.',
            ],
          },
          {
            title: 'Direct Studio Communication',
            paragraphs: [
              'You speak directly with the designers building your site — straightforward feedback, clear timelines and no agency account layers.',
            ],
          },
          {
            title: 'Practical Cross-Industry Experience',
            paragraphs: [
              'From hospitality and beauty salons to bespoke food makers and heating engineers, we understand how different UK small businesses turn visits into enquiries.',
            ],
          },
          {
            title: 'Bilingual Capability When Needed',
            paragraphs: [
              'We work with independent businesses of every background across Manchester — and for Persian-speaking business owners, we can also handle project discussions in Persian or build bilingual websites where appropriate.',
            ],
          },
        ],
      },
      faqSection: {
        heading: 'Frequently Asked Questions',
        items: [
          {
            q: 'Do you have a physical office in Manchester?',
            a: 'No. Daricheh delivers all website design, ecommerce and SEO services remotely across Greater Manchester and the wider UK, so you can collaborate quickly via WhatsApp, phone or video call.',
          },
          {
            q: 'How much does a small business website cost in Manchester?',
            a: 'Our standard business website design starts at £399 for up to 15 pages. Ecommerce websites start at £699 for up to 50 products, and Shopify, Amazon or eBay setup starts from £199.',
          },
          {
            q: 'Can you help with local SEO for areas such as Didsbury, Chorlton or Salford?',
            a: 'Yes. We can structure relevant service pages and optimise your Google Business Profile around the genuine areas you serve, while remaining transparent that no specific Google ranking can ever be guaranteed.',
          },
          {
            q: 'Can an online shop built by Daricheh ship nationwide across the UK?',
            a: 'Yes. We configure product listings, delivery rules and checkout flows so you can serve both local Manchester customers and nationwide UK orders.',
          },
          {
            q: 'Can you redesign my outdated Manchester business website?',
            a: 'Yes. We review what is working, refresh the visual design and mobile usability, and pay attention to existing URLs so important search signals are handled responsibly.',
          },
          {
            q: 'Is monthly maintenance compulsory after my website goes live?',
            a: 'Not at all. Ongoing support and SEO plans (from £49/month) are completely optional and only there if you want regular updates or search growth.',
          },
        ],
      },
      finalCta: {
        heading: "Let's Build a Clear, Credible Website for Your Manchester Business",
        paragraphs: [
          'Whether you are launching a new venture in Greater Manchester or ready to replace a site that no longer represents your work, we would be glad to talk through your options.',
          'Send us a message on WhatsApp or get in touch to discuss scope, timelines and pricing with zero obligation.',
        ],
        primaryCta: "Let's Talk About Your Website",
        secondaryCta: 'View Our Pricing',
        contactLinkLabel: 'Or use our contact form',
      },
    },
  },

  /* ==========================================================================
     CITY003 — Birmingham (EN)
     ========================================================================== */
  'web-design-birmingham': {
    heroImage: studioHeroEn('Birmingham'),
    imagesAltEn: studioAltEn('Birmingham'),
    content: {
      seo: {
        title: 'Website Design Birmingham from £399 | Daricheh',
        description:
          'Website design in Birmingham from £399. Daricheh builds modern, mobile-friendly websites and ecommerce stores for independent Birmingham businesses.',
        primaryKeyword: 'Website Design Birmingham',
        secondaryKeywords: [
          'Web Design Birmingham',
          'Small Business Website Design Birmingham',
          'Ecommerce Website Design Birmingham',
          'Local SEO Birmingham',
        ],
      },
      breadcrumbLabel: 'Website Design in Birmingham',
      eyebrow: 'Remote UK Studio · Serving Birmingham',
      hero: {
        h1: 'Website Design in Birmingham | For Small Businesses',
        subtitle: 'Modern, mobile-friendly websites crafted for independent businesses across Birmingham.',
        paragraphs: [
          'Birmingham’s commercial neighbourhoods — from the independent workshops of the Jewellery Quarter and creative spaces of Digbeth to established clinics in Edgbaston and high streets in Harborne — are full of businesses competing for local attention.',
          'When a potential customer searches for a restaurant, clinic, retailer or professional service, a well-crafted website gives them instant clarity and confidence.',
          'At Daricheh, we design clean, responsive websites tailored to how your business actually wins customers — without inflated agency overheads.',
          'Business websites start from £399 for up to 15 pages, ecommerce websites from £699 and optional monthly care and SEO packages from £49.',
        ],
        primaryCta: "Let's Talk About Your Website",
        secondaryCta: 'Explore Our Work',
      },
      whyCity: {
        eyebrow: 'Standing Out in Birmingham',
        heading: 'Why a Considered Website Matters in a Busy Birmingham Market',
        paragraphsBeforeSearch: [
          'Across Birmingham and the wider West Midlands, customers compare several local businesses online before picking up the phone or visiting in person.',
          'Someone looking for an aesthetic clinic in Edgbaston, a neighbourhood café in Harborne or a specialist retailer in the Jewellery Quarter expects clear pricing guidance, genuine photography and easy mobile navigation within seconds.',
          'Typical local searches across Birmingham often look like these:',
        ],
        searchExamples: ['Beauty Clinic Edgbaston', 'Cafe Harborne Birmingham', 'Jewellery Quarter Shop'],
        paragraphsAfterSearch: [
          'If your site is slow, cramped on smartphones or missing essential contact details, prospective customers rarely wait around — they simply tap the next result.',
          'A sharp, trustworthy website gives independent Birmingham businesses the credibility to compete alongside larger chains while keeping their distinct personality.',
        ],
      },
      positioning: {
        eyebrow: 'Practical Studio Craft',
        heading: 'Web Design Shaped Around Your Services and Customers',
        paragraphs: [
          'We do not force different businesses into the same rigid mould. A hospitality venue in Digbeth has very different priorities from an accountancy practice, trades company or retail boutique in Solihull or Moseley.',
          'We start by listening carefully to what your customers ask most often, which services matter most and how you prefer to receive bookings or enquiries.',
          'From there, we build a fast, readable site with natural British English copy and a clean technical foundation ready to support future SEO or growth.',
        ],
      },
      servicesSection: {
        eyebrow: 'Our Services',
        heading: 'Website Design & SEO Services for Birmingham Businesses',
        items: [
          {
            title: 'Small Business Website Design',
            paragraphs: [
              'Professional websites for Birmingham restaurants, clinics, independent retailers, trades and advisory firms.',
              'Our standard package starts at £399 for up to 15 pages, thoughtfully designed for mobile and desktop.',
            ],
            hrefPath: 'web-design',
            linkLabel: 'Explore web design',
          },
          {
            title: 'Ecommerce Website Design',
            paragraphs: [
              'Launch an independent online shop with clean product presentation, straightforward basket and checkout flows and clear UK delivery options.',
              'Packages start from £699 for up to 50 products, plus Shopify, Amazon and eBay setup from £199.',
            ],
            hrefPath: 'ecommerce',
            linkLabel: 'Explore ecommerce',
          },
          {
            title: 'Website Redesign',
            paragraphs: [
              'Modernise an ageing business website with cleaner hierarchy, stronger mobile usability and clearer enquiry paths.',
              'We review existing URLs and metadata carefully so established search visibility is respected during the transition.',
            ],
            hrefPath: 'website-redesign',
            linkLabel: 'Explore website redesign',
          },
          {
            title: 'SEO Services',
            paragraphs: [
              'On-page optimisation, keyword research, structured service content and internal linking built around genuine search intent in Birmingham and the UK.',
              'Honest, methodical SEO with no unrealistic ranking guarantees.',
            ],
            hrefPath: 'seo',
            linkLabel: 'Explore SEO services',
          },
          {
            title: 'Local SEO & Google Maps',
            paragraphs: [
              'Improve local discoverability with accurate Google Business Profile optimisation and service pages grounded in the real areas of Birmingham you cover.',
              'Ideal for clinics, salons, restaurants and local service companies.',
            ],
            hrefPath: 'local-seo',
            linkLabel: 'Explore local SEO',
          },
          {
            title: 'Website Maintenance & Support',
            paragraphs: [
              'Dependable monthly updates, technical care, small content edits and ongoing SEO options starting from £49/month.',
              'Built for business owners who prefer focusing on customers rather than website admin.',
            ],
            hrefPath: 'website-support',
            linkLabel: 'Explore website support',
          },
        ],
      },
      industriesSection: {
        eyebrow: 'Birmingham Sectors',
        heading: 'Websites Built for Diverse Birmingham Businesses',
        items: [
          {
            title: 'Restaurants, Cafés & Food Businesses',
            paragraphs: [
              'From independent eateries in Digbeth and Moseley to family-run cafés in Harborne, clear mobile-readable menus, opening hours, dietary notes and simple booking or ordering links turn hungry searchers into guests.',
              'Genuine food photography and clean typography let your kitchen’s personality shine.',
            ],
          },
          {
            title: 'Independent Retail & Specialist Shops',
            paragraphs: [
              'Whether you sell jewellery, craft goods, clothing, beauty products or speciality food in the Jewellery Quarter or beyond, an online store lets you sell directly to customers across Birmingham and the UK.',
              'We focus on effortless browsing, clear product details and dependable checkout journeys.',
            ],
          },
          {
            title: 'Professional & Technical Services',
            paragraphs: [
              'Accountants, consultants, property specialists, engineers and local trades need a composed, credible website that explains services plainly and makes requesting a quote effortless.',
              'Clear answers to common client questions help filter and improve incoming enquiries.',
            ],
          },
          {
            title: 'Beauty Salons, Barbers & Clinics',
            paragraphs: [
              'Clinics and salons in Edgbaston, Harborne and Sutton Coldfield rely on trust before a client books. Dedicated treatment pages, clear pricing and seamless booking links make choosing you simple.',
              'A refined layout reflects the care and professionalism clients expect in person.',
            ],
          },
        ],
      },
      areasSection: {
        eyebrow: 'Birmingham Neighbourhoods',
        heading: 'Supporting Independent Businesses Across Birmingham',
        intro: [
          'Birmingham is a city of distinct local hubs, each with its own customer base and commercial character.',
          'Daricheh delivers remote website design and SEO services to businesses across Birmingham and neighbouring areas, including:',
        ],
        groups: [
          { region: 'West & South-West Birmingham', boroughs: ['Edgbaston', 'Harborne', 'Selly Oak', 'Quinton'] },
          { region: 'City Centre & Creative Quarters', boroughs: ['City Centre', 'Digbeth', 'Jewellery Quarter', 'Brindleyplace'] },
          { region: 'South Birmingham', boroughs: ['Moseley', 'Kings Heath', 'Bournville', 'Hall Green'] },
          { region: 'North & Wider Area', boroughs: ['Sutton Coldfield', 'Solihull', 'Erdington', 'Handsworth'] },
        ],
        remoteNote: [
          'Daricheh operates remotely without a physical office in Birmingham, allowing you to work directly with our studio online without scheduling in-person agency visits.',
          'Any local SEO activity focuses solely on the genuine neighbourhoods and postcodes your business serves.',
        ],
      },
      portfolioSection: {
        eyebrow: 'Selected Work',
        heading: 'Genuine Websites From the Daricheh Portfolio',
        intro: [
          'Take a look at real websites we have created across beauty, hospitality, bespoke baking and technical services in the UK:',
        ],
        items: [
          {
            slug: 'afsoo-beauty',
            title: 'Afsoo Beauty',
            description:
              'A salon website combining editorial imagery, clear treatment pages and direct access to online appointment booking.',
          },
          {
            slug: 'precision-barbers',
            title: 'Precision Barbers',
            description:
              'A crisp barbershop website reflecting the shop’s identity while giving clients an immediate route to booking.',
          },
          {
            slug: 'aryana-cakery',
            title: 'Aryana Cakery',
            description:
              'A bespoke celebration cake website centred on product photography and a streamlined custom enquiry journey.',
          },
          {
            slug: 'gaswise-engineering',
            title: 'Gaswise Engineering',
            description:
              'A service-led heating and engineering website built for urgent contact, service clarity and quick quotation requests.',
          },
        ],
        disclaimer:
          'These are genuine projects from our UK portfolio and are not presented as Birmingham-based client work.',
        ctaLabel: 'Explore Our Portfolio',
      },
      pricingSection: {
        eyebrow: 'Clear Starting Prices',
        heading: 'Website Design Prices in Birmingham',
        intro: [
          'We keep our starting packages straightforward so you know what to budget before committing:',
        ],
        items: [
          { service: 'Business website design, up to 15 pages', price: '£399', billingNote: 'Starting price', anchor: '#website', featured: true },
          { service: 'Ecommerce website, up to 50 products', price: '£699', billingNote: 'Starting price', anchor: '#online-shop' },
          { service: 'Shopify, Amazon or eBay store setup', price: '£199', billingNote: 'Starting price', anchor: '#marketplace' },
          { service: 'Monthly website support and SEO', price: '£49', billingNote: '/month', anchor: '#ruzan' },
        ],
        notes: [
          'Bespoke integrations, larger catalogues or extra pages are discussed upfront and quoted transparently.',
        ],
        ctaLabel: 'View Full Pricing',
      },
      processSection: {
        eyebrow: 'Our Process',
        heading: 'From First Conversation to Launch',
        steps: [
          {
            title: 'Understanding Your Business',
            paragraphs: ['We discuss what you offer, who your Birmingham customers are and what a successful website looks like for you.'],
          },
          {
            title: 'Planning Pages & User Journeys',
            paragraphs: ['We agree on page structure, visual tone, enquiry routes and booking or ecommerce essentials.'],
          },
          {
            title: 'Design & Development',
            paragraphs: ['We build a fast, responsive site that reads cleanly on mobile devices and establishes sound on-page SEO foundations.'],
          },
          {
            title: 'Review & Publication',
            paragraphs: ['You inspect the finished pages, share feedback within the agreed scope and we handle a smooth launch.'],
          },
          {
            title: 'Ongoing Support (Optional)',
            paragraphs: ['Choose monthly maintenance or SEO from £49/month whenever you want ongoing support after launch.'],
          },
        ],
      },
      whyDarichehSection: {
        eyebrow: 'Why Choose Daricheh',
        heading: 'A Calm, Direct Partner for Your Birmingham Website',
        items: [
          {
            title: 'Purposeful Minimalist Design',
            paragraphs: [
              'Every section has a job to do — helping visitors understand your services, trust your brand and take action without visual noise.',
            ],
          },
          {
            title: 'Transparent Pricing From Day One',
            paragraphs: [
              'No mystery quotes or forced retainers. Clear starting prices and optional monthly support mean you stay in control of your budget.',
            ],
          },
          {
            title: 'Experience Across Small Business Sectors',
            paragraphs: [
              'We understand the practical differences between booking-led beauty businesses, food venues, retail shops and local trades.',
            ],
          },
          {
            title: 'Optional Bilingual Support',
            paragraphs: [
              'We serve independent businesses across Birmingham from every community — and for Iranian-owned businesses, we can also manage the project in Persian or create bilingual websites where helpful.',
            ],
          },
        ],
      },
      faqSection: {
        heading: 'Frequently Asked Questions',
        items: [
          {
            q: 'Does Daricheh have a physical office in Birmingham?',
            a: 'No. We work remotely with businesses throughout Birmingham and the West Midlands, keeping communication quick and flexible online.',
          },
          {
            q: 'How much does website design in Birmingham cost?',
            a: 'Our business website package starts at £399 for up to 15 pages. Ecommerce websites start at £699 for up to 50 products, and monthly maintenance and SEO plans start from £49/month.',
          },
          {
            q: 'Can you build or improve a Shopify, Amazon or eBay store?',
            a: 'Yes. Alongside standalone ecommerce websites from £699, we offer store setup services for Shopify, Amazon and eBay starting from £199.',
          },
          {
            q: 'Do you provide local SEO for Birmingham businesses?',
            a: 'Yes. We help optimise Google Business Profiles and location-relevant service pages around the actual areas you cover, without making artificial ranking promises.',
          },
          {
            q: 'Can my website include online booking or quote forms?',
            a: 'Yes. Enquiry and quotation forms are built in, and we can integrate an existing booking platform or recommend a suitable option during planning.',
          },
          {
            q: 'Will I have to pay for a monthly package once the site is built?',
            a: 'No. Monthly support and SEO packages are entirely optional and can be added whenever your business needs ongoing updates or search growth.',
          },
        ],
      },
      finalCta: {
        heading: "Ready to Upgrade Your Birmingham Business's Online Presence?",
        paragraphs: [
          'Whether you need your very first business website, an online shop or a fresh redesign, we make the process clear and manageable.',
          'Message us on WhatsApp or use our enquiry form to tell us about your business in Birmingham.',
        ],
        primaryCta: "Let's Talk About Your Website",
        secondaryCta: 'View Our Pricing',
        contactLinkLabel: 'Or use our contact form',
      },
    },
  },

  /* ==========================================================================
     CITY004 — Leeds (EN)
     ========================================================================== */
  'web-design-leeds': {
    heroImage: studioHeroEn('Leeds'),
    imagesAltEn: studioAltEn('Leeds'),
    content: {
      seo: {
        title: 'Website Design Leeds from £399 | Daricheh',
        description:
          'Affordable website design in Leeds from £399. Modern business websites, online shops and SEO services for independent Leeds businesses.',
        primaryKeyword: 'Website Design Leeds',
        secondaryKeywords: [
          'Web Design Leeds',
          'Affordable Website Design Leeds',
          'Small Business Websites Leeds',
          'Local SEO Leeds',
        ],
      },
      breadcrumbLabel: 'Website Design in Leeds',
      eyebrow: 'UK Web Design Studio · Serving Leeds',
      hero: {
        h1: 'Website Design in Leeds | For Small Businesses',
        subtitle: 'Thoughtful, modern websites for independent businesses across Leeds and West Yorkshire.',
        paragraphs: [
          'Leeds has a thriving independent community spanning city-centre salons and cafés, lively student neighbourhoods like Headingley, and bustling suburban high streets in Chapel Allerton and Horsforth.',
          'We already have real portfolio experience building websites and local SEO foundations for independent businesses operating in Leeds.',
          'Whether you need a fresh service website, an online shop or a clean redesign, Daricheh combines editorial visual polish with practical customer journeys.',
          'Business website design starts from £399 for up to 15 pages, ecommerce stores from £699 and optional monthly support and SEO from £49.',
        ],
        primaryCta: "Let's Talk About Your Website",
        secondaryCta: 'Explore Our Work',
      },
      whyCity: {
        eyebrow: 'The Leeds Local Market',
        heading: 'Why a Strong Website Helps Leeds Businesses Stand Out',
        paragraphsBeforeSearch: [
          'From busy city-centre commuters to local residents in Horsforth, Roundhay and Chapel Allerton, people in Leeds regularly turn to Google before choosing a salon, bakery, café or trusted tradesperson.',
          'Even when someone hears about your business through a friend, they will usually search your name online to check opening hours, services, prices and how to book.',
          'Everyday searches across Leeds look much like these:',
        ],
        searchExamples: ['Beauty Salon Chapel Allerton', 'Bakery Headingley Leeds', 'Gas Engineer Horsforth'],
        paragraphsAfterSearch: [
          'A slow or cluttered website creates unnecessary friction, whereas a crisp, mobile-friendly site gives visitors confidence within seconds.',
          'Pairing clean design with well-structured local pages gives independent Leeds businesses a stronger foundation for discovering new customers.',
        ],
      },
      positioning: {
        eyebrow: 'Designed for Real Enquiries',
        heading: 'Clear Websites Built Around How Leeds Customers Decide',
        paragraphs: [
          'Good small-business web design is not about decorative animations that slow down a phone screen. It is about answering four essential questions quickly: what you do, where you operate, why someone should trust you and what to click next.',
          'We work directly with business owners to structure services clearly, highlight genuine photography and make calling, booking or requesting a quote effortless.',
          'Every site is built with clean headings, readable typography and practical SEO foundations you can build on over time.',
        ],
      },
      servicesSection: {
        eyebrow: 'Our Services',
        heading: 'Website Design & SEO Services in Leeds',
        items: [
          {
            title: 'Small Business Website Design',
            paragraphs: [
              'Tailored, mobile-responsive websites for Leeds salons, cafés, bakeries, clinics, trades and independent service providers.',
              'Our standard business package starts at £399 for up to 15 pages.',
            ],
            hrefPath: 'web-design',
            linkLabel: 'Explore web design',
          },
          {
            title: 'Ecommerce Website Design',
            paragraphs: [
              'Turn your products into a smooth online shopping experience for customers in Leeds and across the UK, complete with clear delivery and checkout details.',
              'Online shops start from £699 for up to 50 products, plus Shopify, Amazon and eBay setup from £199.',
            ],
            hrefPath: 'ecommerce',
            linkLabel: 'Explore ecommerce',
          },
          {
            title: 'Website Redesign',
            paragraphs: [
              'Upgrade an outdated website that feels cramped on mobile or no longer reflects the quality of your established Leeds business.',
              'We protect important URLs and improve navigation so returning visitors and search engines stay aligned.',
            ],
            hrefPath: 'website-redesign',
            linkLabel: 'Explore website redesign',
          },
          {
            title: 'SEO Services',
            paragraphs: [
              'Structured on-page optimisation, keyword planning, helpful content and clean internal linking to strengthen organic search visibility over time.',
              'Focused on sustainable relevance rather than hollow promises.',
            ],
            hrefPath: 'seo',
            linkLabel: 'Explore SEO services',
          },
          {
            title: 'Local SEO & Google Maps',
            paragraphs: [
              'Google Business Profile optimisation and well-structured service pages tailored to the neighbourhoods of Leeds and West Yorkshire your business genuinely serves.',
              'We never promise fixed positions on Google, focusing instead on accurate local foundations.',
            ],
            hrefPath: 'local-seo',
            linkLabel: 'Explore local SEO',
          },
          {
            title: 'Website Maintenance & Support',
            paragraphs: [
              'Ongoing updates, small page edits, security care and optional monthly SEO starting from £49/month.',
              'Flexible support whenever your services, seasonal menus or prices change.',
            ],
            hrefPath: 'website-support',
            linkLabel: 'Explore website support',
          },
        ],
      },
      industriesSection: {
        eyebrow: 'Leeds Industries',
        heading: 'Websites Built for Independent Leeds Businesses',
        items: [
          {
            title: 'Beauty Salons & Barbershops',
            paragraphs: [
              'Across Leeds city centre, Chapel Allerton, Roundhay and Harehills, clear treatment menus, honest photography and instant booking links turn browsers into booked appointments.',
              'A refined layout conveys the care and standards clients expect the moment they walk in.',
            ],
          },
          {
            title: 'Cafés, Bakeries & Hospitality',
            paragraphs: [
              'In vibrant food areas such as Headingley and Leeds city centre, visitors want easy-to-read mobile menus, real food photography, opening times and quick links for ordering or custom enquiries.',
              'Your website should feel as welcoming as stepping through the door.',
            ],
          },
          {
            title: 'Trades, Heating & Home Services',
            paragraphs: [
              'Boiler engineers, electricians, builders and local service specialists across West Yorkshire need clear service pages, prominent emergency phone buttons and simple quote request forms.',
              'Making coverage areas explicit saves time for both you and your customers.',
            ],
          },
          {
            title: 'Independent Shops & Local Brands',
            paragraphs: [
              'Independent retailers and makers in Horsforth, Meanwood and central Leeds can pair local credibility with direct online sales across the UK.',
              'Simple product browsing and transparent delivery notes make online buying feel effortless.',
            ],
          },
        ],
      },
      areasSection: {
        eyebrow: 'Leeds & West Yorkshire',
        heading: 'Working With Businesses Across Leeds Neighbourhoods',
        intro: [
          'Different corners of Leeds attract different audiences — from city-centre footfall and student areas to established residential suburbs.',
          'Daricheh supports independent businesses remotely across Leeds and surrounding West Yorkshire towns, including:',
        ],
        groups: [
          { region: 'Central Leeds', boroughs: ['Leeds City Centre', 'Holbeck', 'Harehills', 'Burley'] },
          { region: 'North Leeds', boroughs: ['Chapel Allerton', 'Roundhay', 'Moortown', 'Alwoodley'] },
          { region: 'North-West Leeds', boroughs: ['Headingley', 'Horsforth', 'Meanwood', 'Adel'] },
          { region: 'East, South & Wider Area', boroughs: ['Oakwood', 'Garforth', 'Morley', 'Pudsey'] },
        ],
        remoteNote: [
          'Our projects are managed remotely for speed and convenience, with direct communication throughout every stage.',
          'For local SEO in Leeds, we concentrate strictly on the genuine suburbs and postcodes where your business serves customers.',
        ],
      },
      portfolioSection: {
        eyebrow: 'Real Leeds Projects',
        heading: 'Explore Real Websites Built for Leeds Businesses',
        intro: [
          'Several projects in the Daricheh portfolio were designed directly for independent businesses operating in Leeds. You can explore each project in detail:',
        ],
        items: [
          {
            slug: 'afsoo-beauty',
            title: 'Afsoo Beauty',
            description:
              'A Leeds city-centre beauty salon website combining bold photography, concise treatment information and direct online booking.',
          },
          {
            slug: 'precision-barbers',
            title: 'Precision Barbers',
            description:
              'A Leeds barbershop website highlighting precision cuts and beard styling with immediate access to appointment booking.',
          },
          {
            slug: 'bella-cafe',
            title: 'Bella Café',
            description:
              'A welcoming Leeds city-centre café and bakery website showcasing fresh menus with direct Uber Eats ordering links.',
          },
          {
            slug: 'gaswise-engineering',
            title: 'Gaswise Engineering',
            description:
              'A Leeds gas, boiler and heating website structured around urgent help routes, clear service pages and local quote requests.',
          },
        ],
        disclaimer:
          'All four projects above are genuine websites from our portfolio for independent businesses operating in Leeds.',
        ctaLabel: 'Explore Our Portfolio',
      },
      pricingSection: {
        eyebrow: 'Straightforward Pricing',
        heading: 'Affordable Website Design Prices in Leeds',
        intro: [
          'We publish clear starting prices so independent Leeds business owners can plan with confidence:',
        ],
        items: [
          { service: 'Business website design, up to 15 pages', price: '£399', billingNote: 'Starting price', anchor: '#website', featured: true },
          { service: 'Ecommerce website, up to 50 products', price: '£699', billingNote: 'Starting price', anchor: '#online-shop' },
          { service: 'Shopify, Amazon or eBay store setup', price: '£199', billingNote: 'Starting price', anchor: '#marketplace' },
          { service: 'Monthly website support and SEO', price: '£49', billingNote: '/month', anchor: '#ruzan' },
        ],
        notes: [
          'Additional pages (£10 each beyond 15), larger online shops or custom integrations are quoted transparently before we start.',
        ],
        ctaLabel: 'View Full Pricing',
      },
      processSection: {
        eyebrow: 'How We Work',
        heading: 'A Simple, Collaborative Design Process',
        steps: [
          {
            title: 'Initial Conversation',
            paragraphs: ['Tell us about your Leeds business, what makes it distinctive and what you want visitors to do when they arrive.'],
          },
          {
            title: 'Structure & Direction',
            paragraphs: ['We outline the page plan, service hierarchy and visual direction so everything feels clear before development starts.'],
          },
          {
            title: 'Mobile-First Build',
            paragraphs: ['We develop your site with fast loading, clean mobile layouts and sensible technical SEO from the outset.'],
          },
          {
            title: 'Review & Launch',
            paragraphs: ['We walk through the finished site together, apply agreed refinements and publish smoothly.'],
          },
          {
            title: 'Ongoing Support',
            paragraphs: ['Add optional monthly maintenance or local SEO from £49/month whenever you want regular help.'],
          },
        ],
      },
      whyDarichehSection: {
        eyebrow: 'Why Daricheh',
        heading: 'Why Leeds Business Owners Choose Daricheh',
        items: [
          {
            title: 'Proven Local Portfolio',
            paragraphs: [
              'Our real projects include established Leeds businesses across beauty, grooming, hospitality, bespoke baking and heating engineering.',
            ],
          },
          {
            title: 'Clean, Uncluttered Visual Craft',
            paragraphs: [
              'We design websites that feel considered and modern — never generic templates overloaded with distractions.',
            ],
          },
          {
            title: 'Direct Access to Your Designers',
            paragraphs: [
              'Work directly with Amir and Alireza from first brief to final launch, keeping decisions quick and straightforward.',
            ],
          },
          {
            title: 'Bilingual Flexibility When Useful',
            paragraphs: [
              'We work with UK small businesses of all backgrounds, and for Iranian-owned businesses in Leeds we can also discuss projects in Persian or build bilingual sites.',
            ],
          },
        ],
      },
      faqSection: {
        heading: 'Frequently Asked Questions',
        items: [
          {
            q: 'Have you built websites for real businesses in Leeds?',
            a: 'Yes. Several verified projects in our portfolio — including Afsoo Beauty, Precision Barbers, Aryana Cakery, Bella Café and Gaswise Engineering — are real Leeds businesses.',
          },
          {
            q: 'How much does website design in Leeds start from?',
            a: 'Our business website package starts at £399 for up to 15 pages, ecommerce websites start at £699 for up to 50 products and monthly support and SEO plans start from £49/month.',
          },
          {
            q: 'Can you connect online booking or food ordering platforms?',
            a: 'Yes. We regularly integrate salon booking links, quotation forms and ordering platforms such as Uber Eats so customers have a clear next step.',
          },
          {
            q: 'Do you help with local SEO for areas like Horsforth, Headingley or Chapel Allerton?',
            a: 'Yes. We structure service pages and Google Business Profile details around the genuine areas of Leeds your business covers.',
          },
          {
            q: 'What if I do not have finished text or photos yet?',
            a: 'We guide you on what information and authentic photos to gather and help organise your copy clearly around real customer questions.',
          },
          {
            q: 'Will I be tied into a long-term monthly contract?',
            a: 'No. One-off website builds require no ongoing subscription, and our monthly support and SEO packages are completely optional.',
          },
        ],
      },
      finalCta: {
        heading: "Let's Create a Website Your Leeds Business Can Be Proud Of",
        paragraphs: [
          'Whether you are opening a new venture in Leeds or refreshing an established site, we would love to hear about your plans.',
          'Reach out on WhatsApp or via our contact page for a clear, friendly conversation about your website.',
        ],
        primaryCta: "Let's Talk About Your Website",
        secondaryCta: 'View Our Pricing',
        contactLinkLabel: 'Or use our contact form',
      },
    },
  },

  /* ==========================================================================
     CITY005 — Liverpool (EN)
     ========================================================================== */
  'web-design-liverpool': {
    heroImage: studioHeroEn('Liverpool'),
    imagesAltEn: studioAltEn('Liverpool'),
    content: {
      seo: {
        title: 'Website Design Liverpool from £399 | Daricheh',
        description:
          'Professional website design in Liverpool from £399. Daricheh creates responsive websites, ecommerce stores and SEO solutions for local businesses.',
        primaryKeyword: 'Website Design Liverpool',
        secondaryKeywords: [
          'Web Design Liverpool',
          'Small Business Website Design Liverpool',
          'Responsive Websites Liverpool',
          'Local SEO Liverpool',
        ],
      },
      breadcrumbLabel: 'Website Design in Liverpool',
      eyebrow: 'Remote UK Studio · Serving Liverpool & Merseyside',
      hero: {
        h1: 'Website Design in Liverpool | For Small Businesses',
        subtitle: 'Responsive, thoughtfully crafted websites for independent businesses across Liverpool.',
        paragraphs: [
          'Liverpool is known for its strong independent spirit — from creative venues in the Baltic Triangle and restaurants along Lark Lane to established salons in Allerton and local service businesses across Merseyside.',
          'Whether visitors are local residents, students or people visiting the city for the weekend, your website should make your business easy to discover and effortless to trust.',
          'At Daricheh, we build modern, uncluttered websites designed to look sharp on every screen and guide visitors directly towards booking, calling or buying.',
          'Business websites start from £399 for up to 15 pages, ecommerce stores from £699 and optional monthly SEO and website support from £49.',
        ],
        primaryCta: "Let's Talk About Your Website",
        secondaryCta: 'Explore Our Work',
      },
      whyCity: {
        eyebrow: 'The Liverpool Local Landscape',
        heading: 'Why Local Businesses in Liverpool Benefit From a Dedicated Website',
        paragraphsBeforeSearch: [
          'Social media feeds move quickly, and important details like prices, opening hours, menus or service areas get buried within days.',
          'When someone in Liverpool searches Google for a café in the Baltic Triangle, a salon near Allerton Road or an independent shop on Lark Lane, they want clear answers in one reliable place.',
          'Common local searches across Liverpool look like these:',
        ],
        searchExamples: ['Cafe Baltic Triangle', 'Beauty Salon Allerton Liverpool', 'Independent Shop Lark Lane'],
        paragraphsAfterSearch: [
          'A fast, mobile-ready website brings your story, services, real photography and contact options together cleanly.',
          'It helps both local regulars and first-time visitors choose your business with confidence instead of scrolling past to a better-presented alternative.',
        ],
      },
      positioning: {
        eyebrow: 'Clarity Over Clutter',
        heading: 'Thoughtful Web Design Shaped Around Real Visitors',
        paragraphs: [
          'An independent business website should feel authentic to what you do while staying effortless to navigate on a smartphone.',
          'We begin every project by understanding how customers interact with your business — whether they want to browse a menu, compare treatments, request a quote or order products online.',
          'Then we design a clean, responsive layout with natural British English copy, sensible SEO foundations and zero unnecessary clutter.',
        ],
      },
      servicesSection: {
        eyebrow: 'Our Services',
        heading: 'Web Design, Ecommerce & SEO for Liverpool Businesses',
        items: [
          {
            title: 'Small Business Website Design',
            paragraphs: [
              'Custom-crafted, responsive websites for Liverpool cafés, restaurants, salons, independent shops and local service businesses.',
              'Starts at £399 for up to 15 pages with clear calls to action and mobile-first layout.',
            ],
            hrefPath: 'web-design',
            linkLabel: 'Explore web design',
          },
          {
            title: 'Ecommerce Website Design',
            paragraphs: [
              'Sell products online with clean category pages, straightforward pricing, transparent UK shipping notes and a smooth mobile checkout.',
              'Online shops start from £699 for up to 50 products, alongside Shopify, Amazon and eBay setup from £199.',
            ],
            hrefPath: 'ecommerce',
            linkLabel: 'Explore ecommerce',
          },
          {
            title: 'Website Redesign',
            paragraphs: [
              'Breathe new life into an older site that feels slow, dated or awkward on mobile phones.',
              'We tighten structure, clarify messaging and preserve valuable search equity wherever an existing site already receives traffic.',
            ],
            hrefPath: 'website-redesign',
            linkLabel: 'Explore website redesign',
          },
          {
            title: 'SEO Services',
            paragraphs: [
              'Methodical on-page optimisation, keyword research, clean heading structures and helpful service content tailored to genuine search behaviour.',
              'Practical progress without inflated claims about instant rankings.',
            ],
            hrefPath: 'seo',
            linkLabel: 'Explore SEO services',
          },
          {
            title: 'Local SEO & Google Maps',
            paragraphs: [
              'Google Business Profile improvements and location-relevant service pages for businesses serving Liverpool and Merseyside.',
              'We focus on accurate, real-world service coverage rather than unrealistic guarantees.',
            ],
            hrefPath: 'local-seo',
            linkLabel: 'Explore local SEO',
          },
          {
            title: 'Website Maintenance & Support',
            paragraphs: [
              'Optional monthly plans from £49/month covering updates, small content tweaks, technical upkeep and ongoing SEO support.',
              'Dependable studio support whenever your business evolves.',
            ],
            hrefPath: 'website-support',
            linkLabel: 'Explore website support',
          },
        ],
      },
      industriesSection: {
        eyebrow: 'Liverpool Sectors',
        heading: 'Websites Designed for Key Liverpool Industries',
        items: [
          {
            title: 'Hospitality, Cafés & Restaurants',
            paragraphs: [
              'In lively dining spots like the Baltic Triangle, Albert Dock and Lark Lane, guests expect mobile-friendly menus, genuine photography, opening times and quick links for bookings or takeaway orders.',
              'A warm, well-paced website captures your venue’s atmosphere before diners arrive.',
            ],
          },
          {
            title: 'Independent Retailers & Boutiques',
            paragraphs: [
              'Independent shops across Liverpool can turn local personality into nationwide sales with a clean, trustworthy online store.',
              'Clear photography, simple filters and reassuring delivery details remove friction at checkout.',
            ],
          },
          {
            title: 'Beauty Salons, Barbers & Wellness',
            paragraphs: [
              'Clients browsing salons in Allerton, Woolton or the city centre want transparent treatment descriptions, prices and quick access to online booking.',
              'A refined design builds immediate confidence and reduces back-and-forth messaging.',
            ],
          },
          {
            title: 'Local Trades & Service Providers',
            paragraphs: [
              'Property services, engineers, cleaning teams and local specialists across Liverpool and Merseyside benefit from well-organised service pages, explicit coverage areas and quick enquiry forms.',
              'Clarity upfront attracts better-matched local enquiries.',
            ],
          },
        ],
      },
      areasSection: {
        eyebrow: 'Liverpool & Merseyside',
        heading: 'Remote Web Design Across Liverpool Neighbourhoods',
        intro: [
          'From city-centre hubs to leafy southern suburbs and coastal communities across Merseyside, each area brings its own local rhythm.',
          'Daricheh works remotely with small businesses across Liverpool and surrounding districts, including:',
        ],
        groups: [
          { region: 'City Centre & Creative Districts', boroughs: ['Liverpool City Centre', 'Baltic Triangle', 'Albert Dock', 'Ropewalks'] },
          { region: 'South Liverpool', boroughs: ['Allerton', 'Lark Lane', 'Aigburth', 'Mossley Hill'] },
          { region: 'East & South-East Suburbs', boroughs: ['Woolton', 'Childwall', 'Wavertree', 'Garston'] },
          { region: 'North & Wider Merseyside', boroughs: ['Crosby', 'Formby', 'Bootle', 'Wirral'] },
        ],
        remoteNote: [
          'Daricheh does not maintain a physical office in Liverpool. All consultations, design reviews and ongoing support are delivered remotely so your project moves smoothly without unnecessary meetings.',
          'Where local SEO is part of your project, we target only the genuine areas your business serves.',
        ],
      },
      portfolioSection: {
        eyebrow: 'Selected Work',
        heading: 'Real Websites From Our UK Portfolio',
        intro: [
          'See how we structure hospitality, beauty, grooming and bespoke product websites for real independent UK businesses:',
        ],
        items: [
          {
            slug: 'bella-cafe',
            title: 'Bella Café',
            description:
              'A warm café and bakery website highlighting fresh menus, welcoming visuals and direct online ordering links.',
          },
          {
            slug: 'afsoo-beauty',
            title: 'Afsoo Beauty',
            description:
              'A beauty salon website built around large imagery, concise treatment menus and straightforward appointment booking.',
          },
          {
            slug: 'precision-barbers',
            title: 'Precision Barbers',
            description:
              'A distinctive barbershop website showcasing grooming services with immediate routes to online booking.',
          },
          {
            slug: 'aryana-cakery',
            title: 'Aryana Cakery',
            description:
              'A bespoke celebration cake website centred on handmade visuals and an easy custom enquiry process.',
          },
        ],
        disclaimer:
          'These are genuine projects from our UK portfolio and are not presented as Liverpool-based client work.',
        ctaLabel: 'Explore Our Portfolio',
      },
      pricingSection: {
        eyebrow: 'Transparent Pricing',
        heading: 'Website Design Prices for Liverpool Businesses',
        intro: [
          'Clear starting prices mean you can weigh your options without waiting through lengthy sales calls:',
        ],
        items: [
          { service: 'Business website design, up to 15 pages', price: '£399', billingNote: 'Starting price', anchor: '#website', featured: true },
          { service: 'Ecommerce website, up to 50 products', price: '£699', billingNote: 'Starting price', anchor: '#online-shop' },
          { service: 'Shopify, Amazon or eBay store setup', price: '£199', billingNote: 'Starting price', anchor: '#marketplace' },
          { service: 'Monthly website support and SEO', price: '£49', billingNote: '/month', anchor: '#ruzan' },
        ],
        notes: [
          'Custom features, larger catalogues or bespoke integrations are scoped clearly and quoted upfront before work starts.',
        ],
        ctaLabel: 'View Full Pricing',
      },
      processSection: {
        eyebrow: 'How We Work',
        heading: 'How Your Liverpool Website Comes Together',
        steps: [
          {
            title: 'Friendly Project Chat',
            paragraphs: ['We discuss your services, local audience and goals in plain English so we understand what truly matters.'],
          },
          {
            title: 'Site Plan & Layout Direction',
            paragraphs: ['We define the page hierarchy, visual style and key visitor actions before building begins.'],
          },
          {
            title: 'Responsive Design & Build',
            paragraphs: ['We craft fast, clean pages tuned for smartphones and desktops with structured SEO foundations.'],
          },
          {
            title: 'Review & Smooth Launch',
            paragraphs: ['You review every detail, we incorporate agreed refinements and take your new website live.'],
          },
          {
            title: 'Optional Ongoing Care',
            paragraphs: ['Choose monthly maintenance or SEO support from £49/month whenever your business needs ongoing help.'],
          },
        ],
      },
      whyDarichehSection: {
        eyebrow: 'Why Daricheh',
        heading: 'A Straightforward Studio for Independent Liverpool Businesses',
        items: [
          {
            title: 'Modern Editorial Aesthetic',
            paragraphs: [
              'Generous whitespace, crisp typography and calm layouts help independent businesses look genuinely polished online.',
            ],
          },
          {
            title: 'Direct Designer Communication',
            paragraphs: [
              'Speak directly with the small studio team crafting your site, ensuring faster decisions and clearer results.',
            ],
          },
          {
            title: 'Built for Real Mobile Users',
            paragraphs: [
              'Every menu, button and form is designed for people browsing on their phones while out and about in Liverpool.',
            ],
          },
          {
            title: 'Optional Bilingual Capability',
            paragraphs: [
              'We welcome small businesses from all communities across Liverpool — and can also handle Persian consultations or bilingual websites whenever relevant.',
            ],
          },
        ],
      },
      faqSection: {
        heading: 'Frequently Asked Questions',
        items: [
          {
            q: 'Do I need to meet in person in Liverpool to start a website project?',
            a: 'No. Daricheh operates remotely for businesses across Liverpool and Merseyside, handling consultations, previews and launch online.',
          },
          {
            q: 'How much does a responsive business website cost in Liverpool?',
            a: 'Business website design starts at £399 for up to 15 pages. Ecommerce stores start at £699 for up to 50 products, and Shopify, Amazon or eBay setup starts from £199.',
          },
          {
            q: 'Can you add online booking or food ordering links to a hospitality website?',
            a: 'Yes. We can connect your existing table booking, salon appointment or takeaway ordering platform cleanly into the site.',
          },
          {
            q: 'Do you offer SEO and Google Maps optimisation for Liverpool businesses?',
            a: 'Yes. Our SEO and local SEO services cover on-page structure, content planning and Google Business Profile optimisation around the areas you genuinely serve.',
          },
          {
            q: 'Will my website work properly on iPhones and Android devices?',
            a: 'Yes. Mobile readability, touch-friendly buttons and fast loading are built into every page from the start.',
          },
          {
            q: 'Can I update text or prices myself after launch?',
            a: 'We discuss content management preferences before building so you know exactly how updates work — or you can leave routine edits to us with optional monthly support from £49/month.',
          },
        ],
      },
      finalCta: {
        heading: "Let's Create a Website That Works Hard for Your Liverpool Business",
        paragraphs: [
          'If you are ready for a cleaner, faster and more credible online presence in Liverpool, we would be happy to discuss your project.',
          'Send us a quick WhatsApp message or use our enquiry form to explore the right package for your business.',
        ],
        primaryCta: "Let's Talk About Your Website",
        secondaryCta: 'View Our Pricing',
        contactLinkLabel: 'Or use our contact form',
      },
    },
  },

  /* ==========================================================================
     CITY006 — Sheffield (EN)
     ========================================================================== */
  'web-design-sheffield': {
    heroImage: studioHeroEn('Sheffield'),
    imagesAltEn: studioAltEn('Sheffield'),
    content: {
      seo: {
        title: 'Website Design Sheffield from £399 | Daricheh',
        description:
          'Website design in Sheffield from £399. Modern, mobile-friendly business websites, ecommerce solutions and ongoing SEO support from Daricheh.',
        primaryKeyword: 'Website Design Sheffield',
        secondaryKeywords: [
          'Web Design Sheffield',
          'Small Business Website Design Sheffield',
          'Ecommerce Websites Sheffield',
          'SEO Services Sheffield',
        ],
      },
      breadcrumbLabel: 'Website Design in Sheffield',
      eyebrow: 'Remote UK Studio · Serving Sheffield & South Yorkshire',
      hero: {
        h1: 'Website Design in Sheffield | For Small Businesses',
        subtitle: 'Clean, practical websites crafted for independent businesses across Sheffield.',
        paragraphs: [
          'Sheffield takes pride in its independent makers, neighbourhood eateries and local specialists — from Kelham Island and Sharrow Vale to Ecclesall Road, Broomhill and the city centre.',
          'Whether you run a salon, hospitality venue, retail shop or technical service business across South Yorkshire, your website should reflect the real quality of your work.',
          'At Daricheh, we build modern, mobile-friendly websites with clear messaging, calm visual hierarchy and reliable SEO foundations — without agency complexity.',
          'Business websites start from £399 for up to 15 pages, ecommerce stores from £699 and optional monthly support and SEO from £49.',
        ],
        primaryCta: "Let's Talk About Your Website",
        secondaryCta: 'Explore Our Work',
      },
      whyCity: {
        eyebrow: 'Independent Sheffield',
        heading: 'Why a Well-Structured Website Matters for Sheffield Businesses',
        paragraphsBeforeSearch: [
          'Sheffield residents strongly support independent local businesses, yet most buying decisions still begin with a quick mobile search on Google.',
          'When someone looks for a restaurant in Kelham Island, a salon along Ecclesall Road or a dependable local tradesperson, an outdated or missing website can quietly cost you enquiries before a conversation even starts.',
          'Everyday local searches across Sheffield often look like these:',
        ],
        searchExamples: ['Restaurant Kelham Island', 'Beauty Salon Ecclesall Road', 'Tradesperson Sheffield'],
        paragraphsAfterSearch: [
          'A fast, thoughtfully organised site shows visitors your services, pricing guidance, coverage areas and contact options without making them hunt.',
          'That clarity builds trust quickly and supports both repeat recommendations and fresh local search discovery.',
        ],
      },
      positioning: {
        eyebrow: 'Honest Craft, Clear Structure',
        heading: 'Websites Built Around Clarity and Usability',
        paragraphs: [
          'Many small business owners hesitate to invest in a website because past experiences felt overly technical or full of unnecessary extras.',
          'We keep the process grounded and transparent: we learn how your Sheffield business operates, map out the pages your customers actually need and design a clean, responsive layout around those priorities.',
          'Every element — from readable typography on small screens to clear enquiry forms and WhatsApp links — is built to support real business outcomes.',
        ],
      },
      servicesSection: {
        eyebrow: 'Our Services',
        heading: 'Website Design, Ecommerce & SEO for Sheffield Businesses',
        items: [
          {
            title: 'Small Business Website Design',
            paragraphs: [
              'Modern, responsive websites for Sheffield hospitality venues, salons, independent shops and professional service providers.',
              'Our standard business package starts from £399 for up to 15 pages.',
            ],
            hrefPath: 'web-design',
            linkLabel: 'Explore web design',
          },
          {
            title: 'Ecommerce Website Design',
            paragraphs: [
              'Launch an independent online shop designed for straightforward product discovery, clear delivery details and smooth UK checkout.',
              'Starts at £699 for up to 50 products, alongside Shopify, Amazon and eBay setup from £199.',
            ],
            hrefPath: 'ecommerce',
            linkLabel: 'Explore ecommerce',
          },
          {
            title: 'Website Redesign',
            paragraphs: [
              'Refresh a dated Sheffield business website with modern typography, better mobile usability and clearer customer journeys.',
              'We pay close attention to existing URLs and page structure so search visibility is handled responsibly.',
            ],
            hrefPath: 'website-redesign',
            linkLabel: 'Explore website redesign',
          },
          {
            title: 'SEO Services',
            paragraphs: [
              'Structured keyword research, on-page improvements, helpful service copy and clean internal linking to strengthen organic visibility steadily.',
              'Transparent work with zero exaggerated ranking claims.',
            ],
            hrefPath: 'seo',
            linkLabel: 'Explore SEO services',
          },
          {
            title: 'Local SEO & Google Maps',
            paragraphs: [
              'Support local visibility across Sheffield and South Yorkshire through Google Business Profile optimisation and accurate location-focused service pages.',
              'Always aligned with your genuine service area and never built on unrealistic ranking guarantees.',
            ],
            hrefPath: 'local-seo',
            linkLabel: 'Explore local SEO',
          },
          {
            title: 'Website Maintenance & Support',
            paragraphs: [
              'Optional monthly plans starting from £49/month for routine updates, content edits, technical care and ongoing SEO.',
              'Practical support that keeps your site dependable year-round.',
            ],
            hrefPath: 'website-support',
            linkLabel: 'Explore website support',
          },
        ],
      },
      industriesSection: {
        eyebrow: 'Sheffield Sectors',
        heading: 'Websites Tailored to Sheffield Small Businesses',
        items: [
          {
            title: 'Independent Shops & Makers',
            paragraphs: [
              'From independent boutiques around Sharrow Vale and Ecclesall to makers shipping nationwide, a clean website showcases your craft without generic template clutter.',
              'Clear product descriptions and simple ordering paths turn local admirers into online customers.',
            ],
          },
          {
            title: 'Salons, Barbers & Aesthetics',
            paragraphs: [
              'Dedicated treatment pages, clear price lists and direct booking links make it effortless for clients across Broomhill, Crookes and Ecclesall to book online.',
              'Authentic imagery paired with minimalist typography communicates professionalism immediately.',
            ],
          },
          {
            title: 'Hospitality, Cafés & Restaurants',
            paragraphs: [
              'Venues in Kelham Island, Devonshire Quarter and Sheffield city centre need fast-loading mobile menus, opening hours, directions and clear reservation or ordering buttons.',
              'Visitors should be able to browse dishes and book in seconds from their phone.',
            ],
          },
          {
            title: 'Professional & Technical Services',
            paragraphs: [
              'Engineers, builders, accountants, consultants and local trade businesses across South Yorkshire rely on clear service pages and simple quotation forms to win high-intent enquiries.',
              'Transparent scope and service-area details help customers reach out with confidence.',
            ],
          },
        ],
      },
      areasSection: {
        eyebrow: 'Sheffield & South Yorkshire',
        heading: 'Remote Web Design Across Sheffield Neighbourhoods',
        intro: [
          'Whether your customers live in western suburbs, visit city-centre dining quarters or call from across South Yorkshire, your website should reflect where you actually work.',
          'Daricheh supports independent businesses remotely across Sheffield and surrounding areas, including:',
        ],
        groups: [
          { region: 'City Centre & Creative Quarters', boroughs: ['Sheffield City Centre', 'Kelham Island', 'Devonshire Quarter', 'Neepsend'] },
          { region: 'South-West Sheffield', boroughs: ['Ecclesall', 'Sharrow Vale', 'Fulwood', 'Dore'] },
          { region: 'West & North-West Sheffield', boroughs: ['Broomhill', 'Crookes', 'Walkley', 'Hillsborough'] },
          { region: 'South & Wider Area', boroughs: ['Abbeydale', 'Heeley', 'Woodseats', 'Rotherham'] },
        ],
        remoteNote: [
          'Daricheh operates remotely without a physical office in Sheffield, offering responsive studio communication online from initial brief to launch.',
          'Local SEO work focuses strictly on the real neighbourhoods and regions your business serves.',
        ],
      },
      portfolioSection: {
        eyebrow: 'Selected Work',
        heading: 'Explore Genuine Projects From Our Portfolio',
        intro: [
          'See how we bring clarity, modern design and practical customer journeys to independent UK businesses:',
        ],
        items: [
          {
            slug: 'gaswise-engineering',
            title: 'Gaswise Engineering',
            description:
              'A heating and engineering website built around urgent call-outs, clearly structured services and fast quotation requests.',
          },
          {
            slug: 'afsoo-beauty',
            title: 'Afsoo Beauty',
            description:
              'A beauty salon website pairing strong photography with concise treatment details and direct online booking.',
          },
          {
            slug: 'bella-cafe',
            title: 'Bella Café',
            description:
              'A welcoming café and bakery site showcasing menus, atmosphere and convenient online ordering links.',
          },
          {
            slug: 'precision-barbers',
            title: 'Precision Barbers',
            description:
              'A brand-led barbershop website highlighting grooming services and giving clients a simple path to book.',
          },
        ],
        disclaimer:
          'These are genuine projects from our UK portfolio and are not presented as Sheffield-based client work.',
        ctaLabel: 'Explore Our Portfolio',
      },
      pricingSection: {
        eyebrow: 'Clear Starting Prices',
        heading: 'How Much Does a Website Cost in Sheffield?',
        intro: [
          'Our starting prices are transparent from the outset so you can plan clearly:',
        ],
        items: [
          { service: 'Business website design, up to 15 pages', price: '£399', billingNote: 'Starting price', anchor: '#website', featured: true },
          { service: 'Ecommerce website, up to 50 products', price: '£699', billingNote: 'Starting price', anchor: '#online-shop' },
          { service: 'Shopify, Amazon or eBay store setup', price: '£199', billingNote: 'Starting price', anchor: '#marketplace' },
          { service: 'Monthly website support and SEO', price: '£49', billingNote: '/month', anchor: '#ruzan' },
        ],
        notes: [
          'Larger websites, custom features or specialist integrations are scoped transparently and quoted separately.',
        ],
        ctaLabel: 'View Full Pricing',
      },
      processSection: {
        eyebrow: 'How We Work',
        heading: 'Five Clear Steps From Brief to Launch',
        steps: [
          {
            title: 'Understanding Your Goals',
            paragraphs: ['We talk through your Sheffield business, your ideal customers and what the site needs to achieve.'],
          },
          {
            title: 'Page Plan & Visual Direction',
            paragraphs: ['We agree on key pages, navigation, enquiry forms and visual hierarchy before building starts.'],
          },
          {
            title: 'Design & Responsive Build',
            paragraphs: ['We develop clean, fast-loading pages tailored for mobile and desktop with sound SEO foundations.'],
          },
          {
            title: 'Review & Launch',
            paragraphs: ['You review the site thoroughly, we apply agreed adjustments and publish smoothly.'],
          },
          {
            title: 'Optional Ongoing Support',
            paragraphs: ['Add monthly maintenance or SEO from £49/month whenever you want ongoing updates and support.'],
          },
        ],
      },
      whyDarichehSection: {
        eyebrow: 'Why Daricheh',
        heading: 'Why Sheffield Businesses Choose Daricheh',
        items: [
          {
            title: 'Calm, High-Craft Design',
            paragraphs: [
              'Minimalist layouts, balanced spacing and clear typography help small businesses look polished and dependable.',
            ],
          },
          {
            title: 'Honest, Practical Advice',
            paragraphs: [
              'We recommend what genuinely fits your business stage rather than upselling features you will never use.',
            ],
          },
          {
            title: 'Direct Studio Contact',
            paragraphs: [
              'Communicate directly with the people designing and building your website for faster, clearer progress.',
            ],
          },
          {
            title: 'Optional Bilingual Support',
            paragraphs: [
              'We partner with independent businesses across Sheffield from every background — and can also provide Persian-language consultations or bilingual websites where relevant.',
            ],
          },
        ],
      },
      faqSection: {
        heading: 'Frequently Asked Questions',
        items: [
          {
            q: 'Does Daricheh have a physical office in Sheffield?',
            a: 'No. We provide remote website design, ecommerce and SEO services to businesses across Sheffield and South Yorkshire with direct online communication.',
          },
          {
            q: 'How much does small business website design in Sheffield cost?',
            a: 'Business website design starts from £399 for up to 15 pages, ecommerce stores start from £699 for up to 50 products and optional monthly support starts from £49/month.',
          },
          {
            q: 'Can you redesign my existing Sheffield website without losing important pages?',
            a: 'Yes. During a redesign (starting from £399), we review existing URLs and page structure carefully so valuable search signals are respected.',
          },
          {
            q: 'Do you help with Google Maps and local SEO in Sheffield?',
            a: 'Yes. We optimise Google Business Profiles and location-focused service pages for the genuine areas you cover, without promising fixed rankings.',
          },
          {
            q: 'Can my site include quote request forms or online booking?',
            a: 'Yes. Enquiry and quotation forms are included, and we can connect suitable booking systems depending on your business requirements.',
          },
          {
            q: 'Do I have to sign up to a monthly plan?',
            a: 'No. Monthly maintenance and SEO packages (from £49/month) are completely optional.',
          },
        ],
      },
      finalCta: {
        heading: "Let's Design a Clean, Effective Website for Your Sheffield Business",
        paragraphs: [
          'Whether you are launching a fresh independent business in Sheffield or upgrading a site that has fallen behind, we would be happy to talk through your project.',
          'Send a message on WhatsApp or use our contact form to discuss your goals and get clear next steps.',
        ],
        primaryCta: "Let's Talk About Your Website",
        secondaryCta: 'View Our Pricing',
        contactLinkLabel: 'Or use our contact form',
      },
    },
  },

  /* ==========================================================================
     CITY007 — Newcastle (EN)
     ========================================================================== */
  'web-design-newcastle': {
    heroImage: studioHeroEn('Newcastle upon Tyne'),
    imagesAltEn: studioAltEn('Newcastle upon Tyne'),
    content: {
      seo: {
        title: 'Website Design Newcastle from £399 | Daricheh',
        description:
          'Professional website design in Newcastle upon Tyne from £399. Modern websites, online shops and SEO services for local independent businesses.',
        primaryKeyword: 'Website Design Newcastle',
        secondaryKeywords: [
          'Web Design Newcastle upon Tyne',
          'Small Business Website Design Newcastle',
          'Ecommerce Websites Newcastle',
          'Local SEO Newcastle',
        ],
      },
      breadcrumbLabel: 'Website Design in Newcastle',
      eyebrow: 'Remote UK Studio · Serving Newcastle upon Tyne',
      hero: {
        h1: 'Website Design in Newcastle | For Small Businesses',
        subtitle: 'Modern, dependable websites for independent businesses across Newcastle upon Tyne and Tyneside.',
        paragraphs: [
          'Newcastle upon Tyne combines a vibrant city centre and Quayside hospitality scene with thriving local high streets in Jesmond, Gosforth and Ouseburn.',
          'Whether you run a restaurant, salon, independent shop or regional service company across Newcastle and Gateshead, your website should make it easy for customers to see what you offer and get in touch.',
          'At Daricheh, we design clean, responsive websites built for real mobile users, straightforward customer journeys and lasting SEO foundations.',
          'Business website design starts from £399 for up to 15 pages, ecommerce stores from £699 and optional monthly support and SEO from £49.',
        ],
        primaryCta: "Let's Talk About Your Website",
        secondaryCta: 'Explore Our Work',
      },
      whyCity: {
        eyebrow: 'The Newcastle & Tyneside Market',
        heading: 'Why Local Businesses in Newcastle Need a Clear Online Presence',
        paragraphsBeforeSearch: [
          'With two busy universities, local families across Jesmond and Gosforth, and visitors arriving from Gateshead and the coast, people across Tyneside search online daily before deciding where to eat, book or hire.',
          'A business without a clear website — or with a slow site that breaks on mobile — loses momentum before customers even experience its service.',
          'Everyday searches around Newcastle often look like these:',
        ],
        searchExamples: ['Beauty Salon Jesmond', 'Restaurant Quayside Newcastle', 'Barber Shop Gosforth'],
        paragraphsAfterSearch: [
          'Putting your services, pricing guidance, location and booking or enquiry options into one fast, well-structured website builds immediate confidence.',
          'It lets independent businesses compete cleanly in local search while keeping their authentic voice.',
        ],
      },
      positioning: {
        eyebrow: 'Thoughtful Studio Execution',
        heading: 'Simple, Polished Websites Without Agency Complexity',
        paragraphs: [
          'Great small-business websites do not need heavy animations or complicated layouts. They need clear headlines, genuine visuals, fast mobile loading and obvious next steps.',
          'We listen carefully to how your Newcastle business wins work — whether through appointments, table bookings, product sales or phone quotes — and structure every page around that journey.',
          'You deal directly with our small studio team from day one, keeping communication straightforward and transparent.',
        ],
      },
      servicesSection: {
        eyebrow: 'Our Services',
        heading: 'Web Design, Ecommerce & SEO for Newcastle Businesses',
        items: [
          {
            title: 'Small Business Website Design',
            paragraphs: [
              'Tailored, mobile-friendly websites for independent hospitality venues, salons, retailers and service businesses across Newcastle upon Tyne.',
              'Standard business websites start from £399 for up to 15 pages.',
            ],
            hrefPath: 'web-design',
            linkLabel: 'Explore web design',
          },
          {
            title: 'Ecommerce Website Design',
            paragraphs: [
              'Sell directly to local Tyneside shoppers and customers nationwide with clear product listings, transparent delivery details and a smooth checkout.',
              'Online shops start from £699 for up to 50 products, alongside Shopify, Amazon and eBay setup from £199.',
            ],
            hrefPath: 'ecommerce',
            linkLabel: 'Explore ecommerce',
          },
          {
            title: 'Website Redesign',
            paragraphs: [
              'Modernise an older site that feels dated, loads slowly or struggles on mobile screens.',
              'We refine navigation and messaging while respecting existing URLs and established SEO signals.',
            ],
            hrefPath: 'website-redesign',
            linkLabel: 'Explore website redesign',
          },
          {
            title: 'SEO Services',
            paragraphs: [
              'Practical search optimisation covering keyword research, on-page structure, helpful service pages and clean internal linking.',
              'Built around genuine search relevance rather than unrealistic ranking promises.',
            ],
            hrefPath: 'seo',
            linkLabel: 'Explore SEO services',
          },
          {
            title: 'Local SEO & Google Maps',
            paragraphs: [
              'Google Business Profile optimisation and location-relevant service pages for businesses serving Newcastle upon Tyne, Gateshead and nearby areas.',
              'Always focused on real operating areas with transparent expectations.',
            ],
            hrefPath: 'local-seo',
            linkLabel: 'Explore local SEO',
          },
          {
            title: 'Website Maintenance & Support',
            paragraphs: [
              'Keep your website updated and healthy after launch with optional monthly support, edits and SEO packages starting from £49/month.',
              'Helpful ongoing care without long-term lock-ins.',
            ],
            hrefPath: 'website-support',
            linkLabel: 'Explore website support',
          },
        ],
      },
      industriesSection: {
        eyebrow: 'Newcastle Sectors',
        heading: 'Websites Built for Independent Businesses in Newcastle',
        items: [
          {
            title: 'Restaurants, Cafés & Takeaways',
            paragraphs: [
              'Across Jesmond, Ouseburn, Quayside and central Newcastle, guests expect crisp mobile-readable menus, opening hours, genuine food photos and simple links for reservations or ordering.',
              'A clear website helps your venue stand out to both regulars and weekend visitors.',
            ],
          },
          {
            title: 'Independent Retailers & Local Brands',
            paragraphs: [
              'Local shops and specialist retailers can grow beyond high-street hours with an independent online store serving Newcastle and the wider UK.',
              'Clean product presentation and clear shipping policies give online buyers confidence.',
            ],
          },
          {
            title: 'Beauty Salons, Barbers & Aesthetics',
            paragraphs: [
              'Salons and grooming businesses in Gosforth, Jesmond and Heaton benefit from dedicated treatment pages, transparent pricing and immediate access to online booking.',
              'A refined layout sets the right impression before a client’s first visit.',
            ],
          },
          {
            title: 'Trades & Local Service Companies',
            paragraphs: [
              'Heating engineers, builders, cleaners and regional specialists serving Newcastle upon Tyne and Gateshead need clear service breakdowns, honest coverage areas and quick enquiry buttons.',
              'Straightforward structure makes it easy for customers to call or request a quote.',
            ],
          },
        ],
      },
      areasSection: {
        eyebrow: 'Newcastle upon Tyne & Tyneside',
        heading: 'Remote Web Design Across Newcastle & Surrounding Areas',
        intro: [
          'Whether you serve city-centre customers, residential neighbourhoods north of the Tyne or clients across Gateshead and the coast, your site should reflect where you actually work.',
          'Daricheh delivers remote website design and SEO services across Newcastle upon Tyne and Tyneside, including:',
        ],
        groups: [
          { region: 'City Centre & Quayside', boroughs: ['Newcastle City Centre', 'Quayside', 'Ouseburn', 'Grainger Town'] },
          { region: 'North & East Newcastle', boroughs: ['Jesmond', 'Gosforth', 'Heaton', 'Sandyford'] },
          { region: 'West Newcastle', boroughs: ['Fenham', 'Benwell', 'Westerhope', 'Kingston Park'] },
          { region: 'Gateshead & Coastal Tyneside', boroughs: ['Gateshead', 'Tynemouth', 'Whitley Bay', 'North Shields'] },
        ],
        remoteNote: [
          'Daricheh does not operate a physical office in Newcastle upon Tyne. Every consultation, design review and update is delivered remotely with direct studio communication.',
          'Any local SEO activity targets only the genuine areas your business serves.',
        ],
      },
      portfolioSection: {
        eyebrow: 'Selected Work',
        heading: 'Real Projects From the Daricheh Portfolio',
        intro: [
          'Explore four genuine UK websites we have built across beauty, grooming, hospitality and technical services:',
        ],
        items: [
          {
            slug: 'afsoo-beauty',
            title: 'Afsoo Beauty',
            description:
              'A beauty salon website combining bold photography, concise treatment information and direct online booking.',
          },
          {
            slug: 'precision-barbers',
            title: 'Precision Barbers',
            description:
              'A barbershop website presenting grooming services clearly with a direct route to online appointment booking.',
          },
          {
            slug: 'bella-cafe',
            title: 'Bella Café',
            description:
              'A warm café and bakery website highlighting menus, atmosphere and direct online ordering links.',
          },
          {
            slug: 'gaswise-engineering',
            title: 'Gaswise Engineering',
            description:
              'A gas and heating engineering website built for fast emergency contact, service clarity and quote requests.',
          },
        ],
        disclaimer:
          'These are genuine projects from our UK portfolio and are not presented as Newcastle-based client work.',
        ctaLabel: 'Explore Our Portfolio',
      },
      pricingSection: {
        eyebrow: 'Transparent Pricing',
        heading: 'Website Design Prices in Newcastle upon Tyne',
        intro: [
          'We keep our starting packages clear from the outset so you know what to expect:',
        ],
        items: [
          { service: 'Business website design, up to 15 pages', price: '£399', billingNote: 'Starting price', anchor: '#website', featured: true },
          { service: 'Ecommerce website, up to 50 products', price: '£699', billingNote: 'Starting price', anchor: '#online-shop' },
          { service: 'Shopify, Amazon or eBay store setup', price: '£199', billingNote: 'Starting price', anchor: '#marketplace' },
          { service: 'Monthly website support and SEO', price: '£49', billingNote: '/month', anchor: '#ruzan' },
        ],
        notes: [
          'Custom features, larger catalogues or specialist integrations are quoted separately and transparently before work begins.',
        ],
        ctaLabel: 'View Full Pricing',
      },
      processSection: {
        eyebrow: 'How We Work',
        heading: 'Five Straightforward Steps to Launch',
        steps: [
          {
            title: 'Initial Conversation',
            paragraphs: ['We talk through your business in Newcastle, your customers and what the new site needs to deliver.'],
          },
          {
            title: 'Structure & Planning',
            paragraphs: ['We map out key pages, calls to action and visual direction so everything makes sense before development.'],
          },
          {
            title: 'Responsive Build',
            paragraphs: ['Your website is crafted for smooth mobile and desktop viewing with clean SEO structure built in.'],
          },
          {
            title: 'Review & Go Live',
            paragraphs: ['You review every page, we make agreed adjustments and launch cleanly on your domain.'],
          },
          {
            title: 'Optional Ongoing Support',
            paragraphs: ['Choose monthly maintenance or SEO support from £49/month whenever you want ongoing help after launch.'],
          },
        ],
      },
      whyDarichehSection: {
        eyebrow: 'Why Daricheh',
        heading: 'Why Newcastle Small Businesses Work With Daricheh',
        items: [
          {
            title: 'Clean, Timeless Visual Polish',
            paragraphs: [
              'Minimalist editorial layouts keep attention on your services and make your business look genuinely established.',
            ],
          },
          {
            title: 'Direct Studio Access',
            paragraphs: [
              'Work directly with the designers building your website rather than being passed through sales or account managers.',
            ],
          },
          {
            title: 'Straightforward Pricing',
            paragraphs: [
              'Published starting prices from £399 with optional monthly care mean no surprise retainers or hidden agency costs.',
            ],
          },
          {
            title: 'Optional Bilingual Capability',
            paragraphs: [
              'We support independent businesses from every background across Newcastle — and can also handle Persian-language project discussions or bilingual websites where helpful.',
            ],
          },
        ],
      },
      faqSection: {
        heading: 'Frequently Asked Questions',
        items: [
          {
            q: 'Does Daricheh have a physical office in Newcastle upon Tyne?',
            a: 'No. We deliver our website design, ecommerce and SEO services remotely across Newcastle, Gateshead and Tyneside with direct online communication.',
          },
          {
            q: 'How much does a website cost in Newcastle?',
            a: 'Business website design starts at £399 for up to 15 pages. Ecommerce websites start at £699 for up to 50 products, and Shopify, Amazon or eBay store setup starts from £199.',
          },
          {
            q: 'Can you help with local SEO around Jesmond, Gosforth or Gateshead?',
            a: 'Yes. We can structure service pages and optimise your Google Business Profile for the genuine areas you serve, while remaining honest that no specific ranking can be guaranteed.',
          },
          {
            q: 'Can you refresh an older website rather than starting from scratch?',
            a: 'Yes. Our website redesign service (from £399) upgrades design, mobile usability and content hierarchy while respecting existing URLs.',
          },
          {
            q: 'Can my website link to online booking or takeaway ordering?',
            a: 'Yes. We integrate booking platforms, ordering links and enquiry forms cleanly so visitors can act immediately.',
          },
          {
            q: 'How do updates work after my website launches?',
            a: 'We agree on the most practical management option before building, and our optional monthly support plans start from £49/month if you prefer us to handle changes.',
          },
        ],
      },
      finalCta: {
        heading: "Let's Build a Clear, Modern Website for Your Newcastle Business",
        paragraphs: [
          'Whether you are launching something new in Newcastle upon Tyne or upgrading an established site, we would be happy to discuss your ideas.',
          'Message us on WhatsApp or get in touch through our enquiry form to explore the right approach for your business.',
        ],
        primaryCta: "Let's Talk About Your Website",
        secondaryCta: 'View Our Pricing',
        contactLinkLabel: 'Or use our contact form',
      },
    },
  },

  /* ==========================================================================
     CITY008 — Cardiff (EN)
     ========================================================================== */
  'web-design-cardiff': {
    heroImage: studioHeroEn('Cardiff'),
    imagesAltEn: studioAltEn('Cardiff'),
    content: {
      seo: {
        title: 'Website Design Cardiff from £399 | Daricheh',
        description:
          'Website design in Cardiff from £399. Daricheh creates professional business websites, ecommerce stores and SEO solutions for Cardiff businesses.',
        primaryKeyword: 'Website Design Cardiff',
        secondaryKeywords: [
          'Web Design Cardiff',
          'Small Business Website Design Cardiff',
          'Ecommerce Website Design Cardiff',
          'Local SEO Cardiff',
        ],
      },
      breadcrumbLabel: 'Website Design in Cardiff',
      eyebrow: 'Remote UK Studio · Serving Cardiff & South Wales',
      hero: {
        h1: 'Website Design in Cardiff | For Small Businesses',
        subtitle: 'Thoughtful, modern websites for independent businesses across Cardiff and South Wales.',
        paragraphs: [
          'Cardiff blends a bustling capital city centre and waterfront at Cardiff Bay with distinctive independent neighbourhoods such as Pontcanna, Canton and Roath.',
          'Whether you run a café, restaurant, salon, boutique shop or local trade company across Cardiff and South Wales, a clear website helps both local residents and visitors choose you with confidence.',
          'At Daricheh, we design crisp, mobile-friendly websites structured around straightforward customer journeys and clean SEO foundations.',
          'Business website design starts from £399 for up to 15 pages, ecommerce stores from £699 and optional monthly support and SEO from £49.',
        ],
        primaryCta: "Let's Talk About Your Website",
        secondaryCta: 'Explore Our Work',
      },
      whyCity: {
        eyebrow: 'The Cardiff Business Landscape',
        heading: 'Why Independent Businesses in Cardiff Need a Strong Website',
        paragraphsBeforeSearch: [
          'From weekday commuters and university students to weekend visitors exploring Cardiff Bay and the city’s historic arcades, people in Cardiff regularly search on their phones before choosing where to book, eat or buy.',
          'Relying only on social media makes it harder for newcomers to find clear service menus, opening times, location details or booking links in one glance.',
          'Everyday searches across Cardiff look much like these:',
        ],
        searchExamples: ['Cafe Pontcanna Cardiff', 'Beauty Salon Canton Cardiff', 'Restaurant Cardiff Bay'],
        paragraphsAfterSearch: [
          'A calm, well-organised website loads rapidly on mobile, communicates the quality of your business immediately and turns searches into calls, bookings or orders.',
          'It gives independent Cardiff businesses a dependable digital home that works continuously alongside word of mouth.',
        ],
      },
      positioning: {
        eyebrow: 'Designed Around Real Customers',
        heading: 'Clean Web Design Built for Clarity and Trust',
        paragraphs: [
          'Every business has a different primary goal online. A hospitality venue in Pontcanna or Cardiff Bay needs an effortless menu and booking experience, while a tradesperson or clinic needs clear service pages and prominent enquiry routes.',
          'We start by understanding your services and customer questions, then craft an uncluttered, responsive website written in natural British English.',
          'No bloated templates, no confusing jargon — just thoughtful studio work built to support real enquiries.',
        ],
      },
      servicesSection: {
        eyebrow: 'Our Services',
        heading: 'Website Design, Ecommerce & SEO for Cardiff Businesses',
        items: [
          {
            title: 'Small Business Website Design',
            paragraphs: [
              'Bespoke, mobile-ready websites for Cardiff hospitality venues, independent shops, salons, clinics and service providers.',
              'Our standard business website package starts from £399 for up to 15 pages.',
            ],
            hrefPath: 'web-design',
            linkLabel: 'Explore web design',
          },
          {
            title: 'Ecommerce Website Design',
            paragraphs: [
              'Sell products across Cardiff, Wales and the wider UK with clean product pages, clear delivery terms and an easy mobile checkout.',
              'Online shops start from £699 for up to 50 products, plus Shopify, Amazon and eBay setup from £199.',
            ],
            hrefPath: 'ecommerce',
            linkLabel: 'Explore ecommerce',
          },
          {
            title: 'Website Redesign',
            paragraphs: [
              'Modernise an older Cardiff business website that feels cramped on smartphones or no longer reflects the quality of your brand.',
              'We review URLs and page hierarchy carefully so valuable search signals are respected.',
            ],
            hrefPath: 'website-redesign',
            linkLabel: 'Explore website redesign',
          },
          {
            title: 'SEO Services',
            paragraphs: [
              'Structured keyword research, on-page optimisation, helpful service copy and clean internal linking to strengthen organic search visibility over time.',
              'Honest, methodical SEO without unrealistic promises.',
            ],
            hrefPath: 'seo',
            linkLabel: 'Explore SEO services',
          },
          {
            title: 'Local SEO & Google Maps',
            paragraphs: [
              'Google Business Profile improvements and location-relevant service pages for businesses serving Cardiff and neighbouring South Wales towns.',
              'Grounded in your actual operating areas and transparent about how local search works.',
            ],
            hrefPath: 'local-seo',
            linkLabel: 'Explore local SEO',
          },
          {
            title: 'Website Maintenance & Support',
            paragraphs: [
              'Optional monthly plans starting from £49/month covering routine updates, small content tweaks, technical upkeep and ongoing SEO.',
              'Dependable studio support whenever your services or menus change.',
            ],
            hrefPath: 'website-support',
            linkLabel: 'Explore website support',
          },
        ],
      },
      industriesSection: {
        eyebrow: 'Cardiff Sectors',
        heading: 'Websites Tailored to Cardiff Industries',
        items: [
          {
            title: 'Restaurants, Cafés & Hospitality',
            paragraphs: [
              'Across Cardiff Bay, Pontcanna and the city centre, diners want mobile-friendly menus, opening hours, genuine photography and straightforward booking or ordering links.',
              'A warm, uncluttered layout reflects the hospitality guests can expect in person.',
            ],
          },
          {
            title: 'Independent Shops & Local Brands',
            paragraphs: [
              'From independent retailers in Canton and Roath to shops in Cardiff’s Victorian arcades, an online presence lets customers browse and buy long after closing time.',
              'Clear categories, crisp imagery and honest shipping details make online purchasing simple.',
            ],
          },
          {
            title: 'Beauty Salons, Barbers & Aesthetics',
            paragraphs: [
              'Dedicated treatment pages, transparent pricing and quick booking links make it effortless for clients across Cardiff to schedule appointments.',
              'Polished design builds immediate reassurance before a first visit.',
            ],
          },
          {
            title: 'Trades & Local Service Providers',
            paragraphs: [
              'Heating engineers, builders, cleaners, consultants and property specialists serving Cardiff and South Wales benefit from clear service pages, realistic coverage areas and easy quotation forms.',
              'Visitors know within seconds whether you cover their area and how to reach you.',
            ],
          },
        ],
      },
      areasSection: {
        eyebrow: 'Cardiff & South Wales',
        heading: 'Remote Web Design Across Cardiff Neighbourhoods',
        intro: [
          'Every corner of Cardiff has its own community character — from waterfront hospitality to residential high streets and surrounding coastal towns.',
          'Daricheh delivers remote website design and SEO services to businesses across Cardiff and South Wales, including:',
        ],
        groups: [
          { region: 'City Centre & Cardiff Bay', boroughs: ['Cardiff City Centre', 'Cardiff Bay', 'Grangetown', 'Adamsdown'] },
          { region: 'West Cardiff', boroughs: ['Canton', 'Pontcanna', 'Llandaff', 'Fairwater'] },
          { region: 'North & East Cardiff', boroughs: ['Roath', 'Cathays', 'Whitchurch', 'Heath'] },
          { region: 'Surrounding South Wales', boroughs: ['Penarth', 'Barry', 'Caerphilly', 'Newport'] },
        ],
        remoteNote: [
          'Daricheh does not maintain a physical office in Cardiff. All consultations, design previews and ongoing support take place remotely so projects move smoothly without travel or delays.',
          'Where local SEO is included, we focus strictly on the genuine areas your business serves.',
        ],
      },
      portfolioSection: {
        eyebrow: 'Selected Work',
        heading: 'Explore Real Projects From Our UK Portfolio',
        intro: [
          'Review four genuine websites we have designed for independent UK businesses across hospitality, beauty, bespoke food and engineering:',
        ],
        items: [
          {
            slug: 'bella-cafe',
            title: 'Bella Café',
            description:
              'A warm café and bakery website showcasing fresh menus, atmosphere and direct access to online ordering.',
          },
          {
            slug: 'afsoo-beauty',
            title: 'Afsoo Beauty',
            description:
              'A beauty salon website pairing strong imagery with clear treatment descriptions and direct appointment booking.',
          },
          {
            slug: 'aryana-cakery',
            title: 'Aryana Cakery',
            description:
              'A bespoke celebration cake website built around handmade photography and a straightforward custom order journey.',
          },
          {
            slug: 'gaswise-engineering',
            title: 'Gaswise Engineering',
            description:
              'A heating and gas engineering website structured for rapid emergency contact, clear service pages and quote requests.',
          },
        ],
        disclaimer:
          'These are genuine projects from our UK portfolio and are not presented as Cardiff-based client work.',
        ctaLabel: 'Explore Our Portfolio',
      },
      pricingSection: {
        eyebrow: 'Clear Starting Prices',
        heading: 'Website Design Prices in Cardiff',
        intro: [
          'Transparent starting packages make it easy to plan your website budget upfront:',
        ],
        items: [
          { service: 'Business website design, up to 15 pages', price: '£399', billingNote: 'Starting price', anchor: '#website', featured: true },
          { service: 'Ecommerce website, up to 50 products', price: '£699', billingNote: 'Starting price', anchor: '#online-shop' },
          { service: 'Shopify, Amazon or eBay store setup', price: '£199', billingNote: 'Starting price', anchor: '#marketplace' },
          { service: 'Monthly website support and SEO', price: '£49', billingNote: '/month', anchor: '#ruzan' },
        ],
        notes: [
          'Bespoke functionality, larger product catalogues or extra pages are quoted clearly before development starts.',
        ],
        ctaLabel: 'View Full Pricing',
      },
      processSection: {
        eyebrow: 'How We Work',
        heading: 'How We Build Your Cardiff Website',
        steps: [
          {
            title: 'Discovery Chat',
            paragraphs: ['We discuss your business in Cardiff, your customers and what actions visitors should be able to take easily.'],
          },
          {
            title: 'Structure & Direction',
            paragraphs: ['We agree on page hierarchy, visual style and key calls to action before building starts.'],
          },
          {
            title: 'Responsive Design & Build',
            paragraphs: ['We develop clean, fast-loading pages tailored for mobile and desktop with solid on-page SEO foundations.'],
          },
          {
            title: 'Review & Launch',
            paragraphs: ['You review the site thoroughly, we apply agreed refinements and publish cleanly on your domain.'],
          },
          {
            title: 'Optional Ongoing Support',
            paragraphs: ['Add monthly maintenance or SEO from £49/month whenever you want ongoing updates and growth support.'],
          },
        ],
      },
      whyDarichehSection: {
        eyebrow: 'Why Daricheh',
        heading: 'Why Cardiff Businesses Partner With Daricheh',
        items: [
          {
            title: 'Thoughtful Minimalist Design',
            paragraphs: [
              'Generous whitespace, crisp typography and structured layouts give independent businesses a genuinely modern look.',
            ],
          },
          {
            title: 'Clear, Direct Communication',
            paragraphs: [
              'Talk directly with the small studio team designing and building your website, keeping feedback quick and clear.',
            ],
          },
          {
            title: 'Transparent Value',
            paragraphs: [
              'Straightforward starting prices from £399 and optional monthly plans mean you only pay for what your business actually needs.',
            ],
          },
          {
            title: 'Optional Bilingual Capability',
            paragraphs: [
              'We serve independent businesses from every background across Cardiff and South Wales — and can also handle Persian consultations or bilingual websites whenever relevant.',
            ],
          },
        ],
      },
      faqSection: {
        heading: 'Frequently Asked Questions',
        items: [
          {
            q: 'Does Daricheh have a physical office in Cardiff?',
            a: 'No. We work remotely with small businesses across Cardiff, Penarth and South Wales, handling consultations, previews and launch smoothly online.',
          },
          {
            q: 'How much does website design in Cardiff start from?',
            a: 'Business website design starts at £399 for up to 15 pages, ecommerce stores start at £699 for up to 50 products and optional monthly support and SEO plans start from £49/month.',
          },
          {
            q: 'Do you offer local SEO for neighbourhoods like Pontcanna, Canton or Cardiff Bay?',
            a: 'Yes. We optimise Google Business Profiles and location-relevant service pages around the genuine areas you cover, without making unrealistic ranking guarantees.',
          },
          {
            q: 'Can my website integrate online booking or food ordering?',
            a: 'Yes. We can link or embed suitable booking platforms, ordering systems and enquiry forms cleanly into your site.',
          },
          {
            q: 'Can I expand my website later with extra pages or an online shop?',
            a: 'Yes. We build clean, scalable page structures so adding new services, pages or ecommerce features later is straightforward.',
          },
          {
            q: 'Is monthly maintenance required after launch?',
            a: 'No. Ongoing maintenance and SEO plans (from £49/month) are completely optional.',
          },
        ],
      },
      finalCta: {
        heading: "Let's Build a Modern Website for Your Cardiff Business",
        paragraphs: [
          'Whether you are starting out in Cardiff or ready to refresh an established business website, we would be happy to hear about your project.',
          'Send us a WhatsApp message or use our enquiry form for clear, friendly advice on scope and pricing.',
        ],
        primaryCta: "Let's Talk About Your Website",
        secondaryCta: 'View Our Pricing',
        contactLinkLabel: 'Or use our contact form',
      },
    },
  },
};
