import { Fragment, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { useLanguage } from "@/context/useLanguage";
import { useKitMotion } from "@/components/kit/kitMotion";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

export interface ServiceTier {
  labelEn: string;
  labelMk: string;
  price: number;
  descEn?: string;
  descMk?: string;
}

export interface ServiceFlipItem {
  id: string;
  category: "web" | "digital" | "maintenance" | "content";
  titleEn: string;
  titleMk: string;
  
  // Front details (One-Time Setup)
  setupPrice: number | null; // null for custom quote or package-only
  setupPriceLabelEn: string;
  setupPriceLabelMk: string;
  deliverablesEn: string[];
  deliverablesMk: string[];
  pageCapacityEn: string;
  pageCapacityMk: string;
  timelineEn: string;
  timelineMk: string;
  addonsNoteEn?: string;
  addonsNoteMk?: string;

  // Back details (Monthly Recurring / Ongoing Management)
  hasMonthlyOption: boolean;
  monthlyPrice: number | null;
  monthlyPriceLabelEn: string;
  monthlyPriceLabelMk: string;
  monthlyTiers?: ServiceTier[];
  monthlyDescEn: string;
  monthlyDescMk: string;
  diffNoteEn?: string;
  diffNoteMk?: string;
}

const SERVICES_DATA: ServiceFlipItem[] = [
  // 1. WEB DEVELOPMENT (€500–€2,000+ Range)
  {
    id: "web_landing",
    category: "web",
    titleEn: "Landing Page",
    titleMk: "Лендинг страница",
    setupPrice: 500,
    setupPriceLabelEn: "€500",
    setupPriceLabelMk: "€500",
    deliverablesEn: [
      "1 High-converting custom landing page",
      "Fully responsive & speed-optimized layout",
      "Contact form & lead capture integration"
    ],
    deliverablesMk: [
      "1 Прилагодена лендинг страница со висока конверзија",
      "Целосно респонзивен и брз распоред",
      "Интеграција на контакт форма и лидови"
    ],
    pageCapacityEn: "1 Core Page",
    pageCapacityMk: "1 Клучна страница",
    timelineEn: "1 – 2 Weeks",
    timelineMk: "1 – 2 Недели",
    addonsNoteEn: "Optional add-ons are available for further customization.",
    addonsNoteMk: "Достапни се дополнителни додатоци за дополнителна прилагоденост.",
    hasMonthlyOption: true,
    monthlyPrice: 50,
    monthlyPriceLabelEn: "€50 / mo",
    monthlyPriceLabelMk: "€50 / мес.",
    monthlyDescEn: "Basic Website Support & Maintenance: security patches, cloud backups, and uptime monitoring.",
    monthlyDescMk: "Основно одржување и поддршка: безбедносни ажурирања, бекап и мониторинг.",
    diffNoteEn: "One-time setup builds and launches your page. Monthly support keeps it secure, updated & online.",
    diffNoteMk: "Еднократното подесување ја гради страницата. Месечното одржување ја одржува сигурна."
  },
  {
    id: "web_business",
    category: "web",
    titleEn: "Business Website",
    titleMk: "Бизнис веб-страница",
    setupPrice: 800,
    setupPriceLabelEn: "€800",
    setupPriceLabelMk: "€800",
    deliverablesEn: [
      "5 – 7 Custom structured business pages",
      "Modern brand positioning & responsive UI",
      "CMS integration & basic SEO infrastructure"
    ],
    deliverablesMk: [
      "5 – 7 Структурирани деловни страници",
      "Модерно брендирање и респонзивен UI",
      "CMS интеграција и основи за SEO"
    ],
    pageCapacityEn: "Up to 7 Pages",
    pageCapacityMk: "До 7 Страници",
    timelineEn: "2 – 3 Weeks",
    timelineMk: "2 – 3 Недели",
    addonsNoteEn: "Optional add-ons are available for further customization.",
    addonsNoteMk: "Достапни се дополнителни додатоци за дополнителна прилагоденост.",
    hasMonthlyOption: true,
    monthlyPrice: 75,
    monthlyPriceLabelEn: "€75 / mo",
    monthlyPriceLabelMk: "€75 / мес.",
    monthlyDescEn: "Standard Website Support: security updates, backups + 2 hours of monthly content edits.",
    monthlyDescMk: "Стандардно одржување: безбедност, бекап + 2 часа месечни измени на содржина.",
    diffNoteEn: "Initial setup delivers complete website platform. Monthly support provides ongoing edits and care.",
    diffNoteMk: "Почетното подесување ја гради платформата. Месечната поддршка овозможува измени и поддршка."
  },
  {
    id: "web_premium",
    category: "web",
    titleEn: "Premium Website",
    titleMk: "Премиум веб-страница",
    setupPrice: 1000,
    setupPriceLabelEn: "€1,000",
    setupPriceLabelMk: "€1,000",
    deliverablesEn: [
      "Up to 15 pages with 3D & interactive animations",
      "Signature art direction & custom web components",
      "Priority load speed & complete technical setup"
    ],
    deliverablesMk: [
      "До 15 страници со 3D и интерактивни анимации",
      "Премиум уметничка насока и прилагодени компоненти",
      "Приоритетна брзина и комплетно техничко подесување"
    ],
    pageCapacityEn: "Up to 15 Pages",
    pageCapacityMk: "До 15 Страници",
    timelineEn: "3 – 4 Weeks",
    timelineMk: "3 – 4 Недели",
    addonsNoteEn: "Optional add-ons are available for further customization.",
    addonsNoteMk: "Достапни се дополнителни додатоци за дополнителна прилагоденост.",
    hasMonthlyOption: true,
    monthlyPrice: 100,
    monthlyPriceLabelEn: "€100 / mo",
    monthlyPriceLabelMk: "€100 / мес.",
    monthlyDescEn: "Advanced Website Support: priority care, 24/7 uptime monitoring, unlimited minor edits.",
    monthlyDescMk: "Напредно одржување: приоритетна поддршка, 24/7 мониторинг, неограничени измени.",
    diffNoteEn: "Setup delivers high-end custom web design. Monthly support guarantees 99.9% uptime & updates.",
    diffNoteMk: "Подесувањето го испорачува високиот дизајн. Месечното одржување гарантира сигурност."
  },
  {
    id: "web_ecommerce",
    category: "web",
    titleEn: "E-Commerce Website",
    titleMk: "Е-трговија веб-продавница",
    setupPrice: 2000,
    setupPriceLabelEn: "From €2,000",
    setupPriceLabelMk: "од €2,000",
    deliverablesEn: [
      "Scalable online store with payment gateway setup",
      "Product catalog structure & order management",
      "Mobile-optimized checkout & security setup"
    ],
    deliverablesMk: [
      "Онлајн продавница со платежни картички",
      "Каталог на производи и менаџмент на нарачки",
      "Мобилна наплата и безбедносна конфигурација"
    ],
    pageCapacityEn: "Unlimited Products",
    pageCapacityMk: "Неограничени производи",
    timelineEn: "4 – 6 Weeks",
    timelineMk: "4 – 6 Недели",
    addonsNoteEn: "Optional add-ons are available for further customization.",
    addonsNoteMk: "Достапни се дополнителни додатоци за дополнителна прилагоденост.",
    hasMonthlyOption: true,
    monthlyPrice: 150,
    monthlyPriceLabelEn: "€150 / mo",
    monthlyPriceLabelMk: "€150 / мес.",
    monthlyDescEn: "E-Commerce Maintenance & Growth: payment monitoring, catalog updates & speed optimization.",
    monthlyDescMk: "Одржување на е-продавница: следење на плаќања, каталог ажурирања и оптимизација.",
    diffNoteEn: "Setup builds product store infrastructure. Monthly management supports live catalog & transactions.",
    diffNoteMk: "Подесувањето ја гради продавницата. Месечното управување ги одржува трансакциите."
  },

  // 2. DIGITAL SETUP & MANAGEMENT
  {
    id: "ds_ga4",
    category: "digital",
    titleEn: "Google Analytics (GA4)",
    titleMk: "Google Аналитика (GA4)",
    setupPrice: 200,
    setupPriceLabelEn: "€200",
    setupPriceLabelMk: "€200",
    deliverablesEn: [
      "Custom GA4 property setup & GTM container",
      "Event conversion tracking & goal funnels",
      "Custom analytics dashboard reporting"
    ],
    deliverablesMk: [
      "Прилагодено GA4 подесување и GTM контејнер",
      "Следење на конверзии и цели",
      "Прилагодени извештаи и контролна табла"
    ],
    pageCapacityEn: "Full Site Analytics",
    pageCapacityMk: "Аналитика на цел сајт",
    timelineEn: "3 – 5 Days",
    timelineMk: "3 – 5 Дена",
    addonsNoteEn: "Optional add-ons available for further customization.",
    addonsNoteMk: "Достапни се дополнителни додатоци за дополнителна прилагоденост.",
    hasMonthlyOption: true,
    monthlyPrice: 150,
    monthlyPriceLabelEn: "€150 / mo",
    monthlyPriceLabelMk: "€150 / мес.",
    monthlyDescEn: "Analytics Management: monthly performance reporting, conversion funnel analysis & custom tracking.",
    monthlyDescMk: "Управување со аналитика: месечни извештаи за перформанси, анализа на конверзии и следење.",
    diffNoteEn: "Initial setup builds tracking setup. Monthly management turns raw metrics into strategic growth.",
    diffNoteMk: "Подесувањето ја гради аналитиката. Месечното управување ги претвора податоците во раст."
  },
  {
    id: "ds_seo",
    category: "digital",
    titleEn: "Search Engine Optimization (SEO)",
    titleMk: "SEO Оптимизација",
    setupPrice: 200,
    setupPriceLabelEn: "€200",
    setupPriceLabelMk: "€200",
    deliverablesEn: [
      "Comprehensive technical SEO health audit",
      "On-page optimization & keyword structure",
      "XML sitemaps, robots.txt & schema markup"
    ],
    deliverablesMk: [
      "Комплетен технички SEO ревизорски извештај",
      "On-page оптимизација и структура на клучни зборови",
      "XML sitemaps, robots.txt и schema маркирање"
    ],
    pageCapacityEn: "Site-wide Technical SEO",
    pageCapacityMk: "SEO на целосна страница",
    timelineEn: "1 Week",
    timelineMk: "1 Недела",
    addonsNoteEn: "Optional add-ons available for further customization.",
    addonsNoteMk: "Достапни се дополнителни додатоци за дополнителна прилагоденост.",
    hasMonthlyOption: true,
    monthlyPrice: 300,
    monthlyPriceLabelEn: "€300 / mo",
    monthlyPriceLabelMk: "€300 / мес.",
    monthlyDescEn: "SEO Management: monthly keyword ranking tracking, backlink authority building & competitor audits.",
    monthlyDescMk: "SEO Управување: следење на рангирање, градење авторитетни линкови и извештаи за раст.",
    diffNoteEn: "Initial setup fixes search readability. Monthly management continuously drives domain ranking.",
    diffNoteMk: "Подесувањето ги средува основите. Месечното управување континуирано го зголемува рангот."
  },
  {
    id: "ds_gbp",
    category: "digital",
    titleEn: "Google Business Profile",
    titleMk: "Google Business Profile",
    setupPrice: 100,
    setupPriceLabelEn: "€100",
    setupPriceLabelMk: "€100",
    deliverablesEn: [
      "Local business profile creation & verification",
      "Service catalog & geo-location tagging",
      "Optimized photo gallery & business identity"
    ],
    deliverablesMk: [
      "Креирање и верификација на локален профил",
      "Каталог на услуги и гео-локациски ознаки",
      "Оптимизирана галерија со слики и податоци"
    ],
    pageCapacityEn: "Google Maps Profile",
    pageCapacityMk: "Профил на Google Maps",
    timelineEn: "2 – 4 Days",
    timelineMk: "2 – 4 Дена",
    addonsNoteEn: "Optional add-ons available for further customization.",
    addonsNoteMk: "Достапни се дополнителни додатоци за дополнителна прилагоденост.",
    hasMonthlyOption: true,
    monthlyPrice: 50,
    monthlyPriceLabelEn: "€50 / mo",
    monthlyPriceLabelMk: "€50 / мес.",
    monthlyDescEn: "GBP Management: review response strategy, weekly updates & local ranking optimization.",
    monthlyDescMk: "Управување со GBP: одговори на рецензии, неделни објави и оптимизација на локален ранг.",
    diffNoteEn: "Setup registers your business on Google Maps. Monthly management keeps your profile top-ranked.",
    diffNoteMk: "Подесувањето ве става на Google Maps. Месечното управување ве одржува на врвот."
  },
  {
    id: "ds_crm",
    category: "digital",
    titleEn: "CRM Setup & Automation",
    titleMk: "CRM Подесување & Автоматизација",
    setupPrice: 150,
    setupPriceLabelEn: "€150",
    setupPriceLabelMk: "€150",
    deliverablesEn: [
      "Lead pipeline architecture & stage creation",
      "Website form integration & lead auto-assignment",
      "Initial welcome email workflow setup"
    ],
    deliverablesMk: [
      "Архитектура на продажни инки и фази",
      "Интеграција со веб форми и доделување лидови",
      "Подесување на автоматизирани е-пошани пораки"
    ],
    pageCapacityEn: "CRM Pipeline Architecture",
    pageCapacityMk: "Архитектура на CRM инка",
    timelineEn: "3 – 5 Days",
    timelineMk: "3 – 5 Дена",
    addonsNoteEn: "Optional add-ons available for further customization.",
    addonsNoteMk: "Достапни се дополнителни додатоци за дополнителна прилагоденост.",
    hasMonthlyOption: true,
    monthlyPrice: 100,
    monthlyPriceLabelEn: "€100 / mo",
    monthlyPriceLabelMk: "€100 / мес.",
    monthlyDescEn: "CRM Management: lead funnel tracking, email automation updates & client database segmentation.",
    monthlyDescMk: "Управување со CRM: следење на продажни инки, надградби на автоматизација и сегментација.",
    diffNoteEn: "Setup connects inbound leads into pipelines. Monthly management optimizes automated conversion.",
    diffNoteMk: "Подесувањето ги поврзува лидовите. Месечното управување ги оптимизира автоматизациите."
  },

  // 3. WEBSITE MAINTENANCE
  {
    id: "monthly_maintenance",
    category: "maintenance",
    titleEn: "Website Maintenance & Support",
    titleMk: "Одржување и поддршка на веб-страница",
    setupPrice: null,
    setupPriceLabelEn: "Subscription Tier",
    setupPriceLabelMk: "Ниво на претплата",
    deliverablesEn: [
      "Basic (€50/mo): Security updates & cloud backups",
      "Standard (€75/mo): Security + 2 hrs monthly content edits",
      "Advanced (€100/mo): Priority care, 24/7 uptime monitoring"
    ],
    deliverablesMk: [
      "Основен (€50/мес): Безбедносни ажурирања и бекап",
      "Стандард (€75/мес): Безбедност + 2 часа измени на содржина",
      "Напреден (€100/мес): Приоритетна нега и 24/7 мониторинг"
    ],
    pageCapacityEn: "Ongoing Care",
    pageCapacityMk: "Континуирана грижа",
    timelineEn: "Monthly Recurring",
    timelineMk: "Месечна претплата",
    addonsNoteEn: "Select the maintenance tier that fits your website operational needs.",
    addonsNoteMk: "Изберете го нивото на одржување што одговара на вашите оперативни потреби.",
    hasMonthlyOption: true,
    monthlyPrice: 50,
    monthlyPriceLabelEn: "€50 – €100 / mo",
    monthlyPriceLabelMk: "€50 – €100 / мес.",
    monthlyTiers: [
      { labelEn: "Basic", labelMk: "Основен", price: 50, descEn: "Security updates & backups", descMk: "Безбедност и бекап" },
      { labelEn: "Standard", labelMk: "Стандард", price: 75, descEn: "Security + 2 hrs content edits", descMk: "Безбедност + 2 часа измени" },
      { labelEn: "Advanced", labelMk: "Напреден", price: 100, descEn: "24/7 Priority care & uptime", descMk: "24/7 Приоритетна нега" }
    ],
    monthlyDescEn: "Comprehensive recurring maintenance plans ensuring maximum website security, speed & reliability.",
    monthlyDescMk: "Месечни плановни за одржување што обезбедуваат безбедност, брзина и сигурност."
  },

  // 4. CONTENT PLANNING & STRATEGY
  {
    id: "monthly_content",
    category: "content",
    titleEn: "Content Planning & Strategy",
    titleMk: "Стратегија и планирање содржина",
    setupPrice: null,
    setupPriceLabelEn: "Subscription Tier",
    setupPriceLabelMk: "Ниво на претплата",
    deliverablesEn: [
      "Starter (€200/mo): 4 Graphic posts + 2 Carousel posts",
      "Growth (€350/mo): 8 Graphic posts + 4 Carousel posts",
      "Premium (€500/mo): 12 Graphic posts + 6 Carousel + Reels strategy"
    ],
    deliverablesMk: [
      "Стартер (€200/мес): 4 Графички објави + 2 Карусел објави",
      "Раст (€350/мес): 8 Графички објави + 4 Карусел објави",
      "Премиум (€500/мес): 12 Графички објави + 6 Карусел + Рилс"
    ],
    pageCapacityEn: "Monthly Deliverables",
    pageCapacityMk: "Месечна испорака",
    timelineEn: "Monthly Recurring",
    timelineMk: "Месечна претплата",
    addonsNoteEn: "Custom video reels creation available upon request.",
    addonsNoteMk: "Дополнителна изработка на видео рилс по барање.",
    hasMonthlyOption: true,
    monthlyPrice: 200,
    monthlyPriceLabelEn: "€200 – €500 / mo",
    monthlyPriceLabelMk: "€200 – €500 / мес.",
    monthlyTiers: [
      { labelEn: "Starter", labelMk: "Стартер", price: 200, descEn: "4 Graphic posts, 2 Carousels", descMk: "4 Графички, 2 Карусели" },
      { labelEn: "Growth", labelMk: "Раст", price: 350, descEn: "8 Graphic posts, 4 Carousels", descMk: "8 Графички, 4 Карусели" },
      { labelEn: "Premium", labelMk: "Премиум", price: 500, descEn: "12 Graphic, 6 Carousels + Reels", descMk: "12 Графички, 6 Карусели + Рилс" }
    ],
    monthlyDescEn: "Targeted graphic and carousel social media content creation to establish consistent brand authority.",
    monthlyDescMk: "Таргетирана содржина за социјални мрежи за конзистентен бренд авторитет."
  }
];

export type SubscriptionOptionKey = "monthly" | "flex" | "prepaid";

type SelectedServiceState = {
  [key: string]: {
    serviceId: string;
    mode: "setup" | "monthly";
    tierIndex: number;
    price: number;
  };
};

type PricingScopeColumnsProps = {
  tag?: string;
  title?: string;
  description?: string;
  ariaLabel?: string;
  className?: string;
};

const PricingScopeColumns = ({
  tag = "05 / Liquid Glass Pricing",
  title,
  description,
  ariaLabel,
  className,
}: PricingScopeColumnsProps) => {
  const { language } = useLanguage();
  const isMk = language === "mk";
  const reduce = useReducedMotion() ?? false;
  const { ease, slow } = useKitMotion();

  const [activeTab, setActiveTab] = useState<"all" | "web" | "digital" | "maintenance" | "content">("all");
  const [flippedCards, setFlippedCards] = useState<Record<string, boolean>>({});
  
  // Subscription Plan Selection for Client Package Builder
  // monthly = 0% off, flex = 20% off monthly with 12mo commit, prepaid = 40% off upfront
  const [subscriptionPlan, setSubscriptionPlan] = useState<SubscriptionOptionKey>("monthly");

  // Package Builder Selected Items State
  const [selectedServices, setSelectedServices] = useState<SelectedServiceState>({
    web_business_setup: { serviceId: "web_business", mode: "setup", tierIndex: 0, price: 800 },
    ds_ga4_setup: { serviceId: "ds_ga4", mode: "setup", tierIndex: 0, price: 200 },
    ds_seo_setup: { serviceId: "ds_seo", mode: "setup", tierIndex: 0, price: 200 }
  });

  const sectionTitle = title ?? (isMk ? "Интерактивен ценовник и креатор на пакет" : "Interactive Liquid Glass Pricing & Package Builder");
  const sectionDesc = description ?? (isMk 
    ? "Истражете ги поединечните 3D флип картички со еднократни и месечни опции, со опции за годишен попуст до 40%."
    : "Explore interactive 3D flip cards separating setup costs from monthly subscriptions, with flex and annual prepaid discounts up to 40%.");

  const words = sectionTitle.split(/\s+/);
  const labelSteps = tag ? tag.length : 0;

  const toggleFlip = (id: string, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    setFlippedCards(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const toggleServiceInBuilder = (service: ServiceFlipItem, mode: "setup" | "monthly", tierIndex = 0) => {
    const key = `${service.id}_${mode}`;
    setSelectedServices(prev => {
      const next = { ...prev };
      if (key in next) {
        delete next[key];
      } else {
        let price = 0;
        if (mode === "setup") {
          price = service.setupPrice || 0;
        } else {
          if (service.monthlyTiers && service.monthlyTiers[tierIndex]) {
            price = service.monthlyTiers[tierIndex].price;
          } else {
            price = service.monthlyPrice || 0;
          }
        }
        next[key] = { serviceId: service.id, mode, tierIndex, price };
      }
      return next;
    });
  };

  const isSelectedInBuilder = (serviceId: string, mode: "setup" | "monthly") => {
    return `${serviceId}_${mode}` in selectedServices;
  };

  const updateTierInBuilder = (service: ServiceFlipItem, mode: "setup" | "monthly", tierIndex: number) => {
    const key = `${service.id}_${mode}`;
    let price = 0;
    if (mode === "monthly" && service.monthlyTiers && service.monthlyTiers[tierIndex]) {
      price = service.monthlyTiers[tierIndex].price;
    } else if (mode === "setup") {
      price = service.setupPrice || 0;
    } else {
      price = service.monthlyPrice || 0;
    }

    setSelectedServices(prev => ({
      ...prev,
      [key]: { serviceId: service.id, mode, tierIndex, price }
    }));
  };

  const removeBuilderItem = (key: string) => {
    setSelectedServices(prev => {
      const next = { ...prev };
      delete next[key];
      return next;
    });
  };

  const resetBuilder = () => {
    setSelectedServices({});
    setSubscriptionPlan("monthly");
  };

  // --- CALCULATION LOGIC ---
  // One-time setup sum is NEVER discounted by subscription plan
  let totalOneTime = 0;
  // Base monthly sum before plan discount
  let baseMonthlyTotal = 0;

  Object.values(selectedServices).forEach((val) => {
    if (val.mode === "setup") {
      totalOneTime += val.price;
    } else {
      baseMonthlyTotal += val.price;
    }
  });

  // Calculate discount percentage for monthly recurring based on subscription plan
  let recurringDiscountRate = 0; // 0%, 20%, 40%
  if (subscriptionPlan === "flex") {
    recurringDiscountRate = 0.20;
  } else if (subscriptionPlan === "prepaid") {
    recurringDiscountRate = 0.40;
  }

  const monthlyDiscountAmount = baseMonthlyTotal * recurringDiscountRate;
  const discountedMonthlyTotal = baseMonthlyTotal - monthlyDiscountAmount;
  
  // Annual savings from subscription plan
  const annualSavings = monthlyDiscountAmount * 12;

  // First payment required:
  // If prepaid: One-time setup + (discountedMonthlyTotal * 12)
  // If monthly or flex: One-time setup + discountedMonthlyTotal
  const firstPaymentTotal = subscriptionPlan === "prepaid"
    ? totalOneTime + (discountedMonthlyTotal * 12)
    : totalOneTime + discountedMonthlyTotal;

  const selectedCount = Object.keys(selectedServices).length;

  // Handler for ALL IN ONE DIGITAL (€4,500 value -> 20% off -> €3,600)
  const handleClaimAllInOne = () => {
    const allInOneKeys: SelectedServiceState = {
      web_business_setup: { serviceId: "web_business", mode: "setup", tierIndex: 0, price: 800 },
      ds_ga4_setup: { serviceId: "ds_ga4", mode: "setup", tierIndex: 0, price: 200 },
      ds_seo_setup: { serviceId: "ds_seo", mode: "setup", tierIndex: 0, price: 200 },
      ds_gbp_setup: { serviceId: "ds_gbp", mode: "setup", tierIndex: 0, price: 100 },
      ds_crm_setup: { serviceId: "ds_crm", mode: "setup", tierIndex: 0, price: 150 }
    };
    setSelectedServices(allInOneKeys);

    const contactElem = document.getElementById("contact") || document.getElementById("configurator");
    if (contactElem) {
      contactElem.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleOrderCustomPackage = () => {
    const contactElem = document.getElementById("contact");
    if (contactElem) {
      contactElem.scrollIntoView({ behavior: "smooth" });
    }
  };

  const filteredServices = SERVICES_DATA.filter(service => {
    if (activeTab === "all") return true;
    return service.category === activeTab;
  });

  return (
    <section
      aria-label={ariaLabel ?? sectionTitle}
      className={cn("relative py-[var(--section-space)] text-foreground overflow-hidden", className)}
    >
      {/* Background Subtle Ambient Glows matching site tokens */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[45rem] h-[30rem] bg-accent/10 blur-[140px] rounded-full pointer-events-none z-0" />
      <div className="absolute bottom-10 right-10 w-[35rem] h-[25rem] bg-white/[0.03] blur-[110px] rounded-full pointer-events-none z-0" />

      {/* Primary Outer Container matching site section standard kit-glass */}
      <div className="kit-glass mx-auto flex w-[var(--container)] flex-col gap-10 p-[1.375rem] lg:p-[clamp(2rem,3vw,3rem)] border border-border/80 backdrop-blur-xl bg-card/60 relative overflow-hidden shadow-2xl">
        
        {/* Section Header */}
        <div className="flex flex-col gap-6 relative z-10">
          {tag && (
            <motion.p
              initial={reduce ? false : { clipPath: "inset(0% 100% 0% 0%)" }}
              whileInView={{ clipPath: "inset(0% 0% 0% 0%)" }}
              viewport={{ once: true }}
              transition={{ duration: labelSteps * 0.02, ease: (t: number) => Math.ceil(t * labelSteps) / labelSteps }}
              className="self-start whitespace-nowrap font-mono text-[length:var(--text-label)] uppercase leading-[1.5] text-accent font-semibold tracking-[var(--label-tracking)]"
            >
              {tag}
            </motion.p>
          )}

          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <h2 className="text-balance text-[length:var(--text-h2)] leading-[1.05] tracking-tight text-foreground font-extrabold">
                {words.map((word, i) => (
                  <Fragment key={i}>
                    <div className="-mb-[0.15em] inline-block overflow-hidden pb-[0.15em] align-bottom">
                      <motion.div
                        initial={reduce ? false : { y: "110%" }}
                        whileInView={{ y: "0%" }}
                        viewport={{ once: true }}
                        transition={{ duration: slow, ease, delay: labelSteps * 0.02 + i * 0.04 }}
                        className="inline-block"
                      >
                        {word}
                      </motion.div>
                    </div>
                    {i < words.length - 1 && " "}
                  </Fragment>
                ))}
              </h2>
              {sectionDesc && (
                <p className="mt-3 max-w-2xl text-balance text-[length:var(--text-body-lg)] leading-[1.4] text-muted-foreground">
                  {sectionDesc}
                </p>
              )}
            </div>

            {/* Price Range Badge for Web Dev */}
            <div className="shrink-0 p-3.5 border border-border/80 bg-black/50 backdrop-blur-md flex flex-col items-start lg:items-end">
              <span className="font-mono text-[10px] uppercase text-muted-foreground tracking-wider">
                {isMk ? "Веб развој почетен опсег:" : "Web Development Range:"}
              </span>
              <span className="text-2xl font-bold font-mono text-accent">
                €500 – €2,000+
              </span>
            </div>
          </div>

          {/* Category Filter Tabs */}
          <div className="mt-4 flex flex-wrap gap-2 pt-6 border-t border-border/60">
            {[
              { id: "all", label: isMk ? "Сите услуги" : "All Services" },
              { id: "web", label: isMk ? "Веб развој (€500–€2k+)" : "Web Dev (€500–€2k+)" },
              { id: "digital", label: isMk ? "Дигитални услуги & CRM" : "Digital Setup & Management" },
              { id: "maintenance", label: isMk ? "Одржување веб-сајт" : "Website Maintenance" },
              { id: "content", label: isMk ? "Планирање содржина" : "Content & Strategy" }
            ].map(cat => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveTab(cat.id as typeof activeTab)}
                className={cn(
                  "font-mono text-[length:var(--text-label)] uppercase tracking-wider px-4 py-2 transition-all border",
                  activeTab === cat.id
                    ? "bg-accent text-accent-foreground border-accent font-bold shadow-[0_0_15px_rgba(255,49,49,0.3)]"
                    : "bg-white/[0.03] border-border text-muted-foreground hover:text-foreground hover:border-foreground/30 hover:bg-white/[0.06]"
                )}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* 3. ALL IN ONE DIGITAL LIQUID GLASS HIGHLIGHT PANEL */}
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: slow, ease }}
          className="relative border border-accent/40 bg-gradient-to-br from-accent/10 via-black/80 to-card/90 p-6 lg:p-8 backdrop-blur-2xl shadow-2xl overflow-hidden"
        >
          {/* Top Edge Reflection Line */}
          <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-accent to-transparent pointer-events-none" />

          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8 relative z-10">
            <div className="flex-1">
              <div className="flex flex-wrap items-center gap-3 mb-3">
                <span className="font-mono text-[11px] uppercase text-accent tracking-widest font-bold flex items-center gap-1.5">
                  <span className="size-2 rounded-full bg-accent animate-ping" />
                  ✦ {isMk ? "ALL IN ONE DIGITAL ПРЕМИУМ" : "ALL IN ONE DIGITAL BUNDLE"}
                </span>
                <span className="font-mono text-[10px] uppercase px-2.5 py-0.5 bg-accent text-accent-foreground font-bold">
                  {isMk ? "20% ЕДНОКРАТЕН ПОПУСТ" : "20% ONE-TIME DISCOUNT"}
                </span>
              </div>

              <h3 className="text-[length:var(--text-h3)] leading-[1.1] mb-2 font-bold text-foreground">
                {isMk ? "Комплетен All-in-One дигитален пакет" : "All-in-One Digital Package"}
              </h3>

              <p className="text-[length:var(--text-body)] text-muted-foreground leading-relaxed max-w-2xl mb-6">
                {isMk 
                  ? "Целосно стратешко и техничко подесување: ги комбинира сите клучни почетни услуги во една премиум тактичка инвестиција."
                  : "Comprehensive strategic & technical deployment combining Business Website (€800), GA4 (€200), SEO (€200), GBP (€100) & CRM (€150) setup into one power solution."}
              </p>

              {/* Package Breakdown Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 font-mono text-xs p-4 border border-border/80 bg-black/60 backdrop-blur-md mb-3">
                <div className="flex items-center gap-2 text-foreground">
                  <span className="text-accent font-bold">✓</span>
                  <span>{isMk ? "Business Веб-страница (Подесување €800)" : "Business Website (€800 setup)"}</span>
                </div>
                <div className="flex items-center gap-2 text-foreground">
                  <span className="text-accent font-bold">✓</span>
                  <span>{isMk ? "GA4 Аналитика (Подесување €200)" : "GA4 Analytics (€200 setup)"}</span>
                </div>
                <div className="flex items-center gap-2 text-foreground">
                  <span className="text-accent font-bold">✓</span>
                  <span>{isMk ? "Техничко SEO (Подесување €200)" : "Technical SEO Audit (€200 setup)"}</span>
                </div>
                <div className="flex items-center gap-2 text-foreground">
                  <span className="text-accent font-bold">✓</span>
                  <span>{isMk ? "Google Business Profile (€100)" : "Google Business Profile (€100 setup)"}</span>
                </div>
                <div className="flex items-center gap-2 text-foreground sm:col-span-2">
                  <span className="text-accent font-bold">✓</span>
                  <span>{isMk ? "CRM & Софтверска Интеграција (€150)" : "CRM & Automation Setup (€150 setup)"}</span>
                </div>
              </div>

              <p className="font-mono text-[10px] text-muted-foreground/90 italic">
                {isMk 
                  ? "* Забелешка: Ова го покрива почетното еднократно подесување. Идните месечни менаџменти и претплати се избираат одделно и не се трајно вклучени бесплатно."
                  : "* Note: Covers complete initial setup. Ongoing monthly management is structured separately and is not permanently included."}
              </p>
            </div>

            {/* Price Box */}
            <div className="lg:w-[20rem] shrink-0 flex flex-col items-start lg:items-end justify-center border-t lg:border-t-0 lg:border-l border-border/80 pt-6 lg:pt-0 lg:pl-8">
              <div className="font-mono text-xs text-muted-foreground uppercase mb-1">
                {isMk ? "Редовна комбинирана вредност:" : "Regular Combined Value:"} <span className="line-through text-muted-foreground/80 font-bold">€4,500</span>
              </div>

              <div className="font-mono text-xs text-accent uppercase mb-2 font-bold">
                {isMk ? "Заштеда со 20% попуст:" : "20% Discount Savings:"} <span>-€900</span>
              </div>

              <div className="mb-6 text-left lg:text-right">
                <div className="font-mono text-[10px] uppercase text-accent font-semibold mb-0.5">
                  {isMk ? "Крајна цена за подесување:" : "Final One-time Setup Price:"}
                </div>
                <div className="text-4xl lg:text-5xl font-mono font-bold text-foreground tracking-tight">
                  €3,600
                </div>
                <div className="font-mono text-[11px] text-muted-foreground mt-1">
                  {isMk ? "Еднократно подесување" : "One-time setup investment"}
                </div>
              </div>

              <button
                type="button"
                onClick={handleClaimAllInOne}
                className="w-full btn-primary py-3.5 px-6 font-mono text-xs uppercase tracking-widest font-bold shadow-[0_0_20px_rgba(255,49,49,0.3)]"
              >
                {isMk ? "Искористи All-in-One (€3,600)" : "Claim ALL IN ONE (€3,600)"}
              </button>
            </div>
          </div>
        </motion.div>

        {/* 1. 3D FLIP CARDS GRID SECTION */}
        <div>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6">
            <h3 className="text-[length:var(--text-h3)] leading-[1.1] font-bold text-foreground">
              {isMk ? "Интерактивни 3D картички за сите услуги" : "Interactive 3D Service Cards"}
            </h3>
            <span className="font-mono text-xs text-muted-foreground uppercase flex items-center gap-2">
              <span className="size-2 rounded-full bg-accent animate-pulse" />
              {isMk ? "Кликнете 🔄 на картичката за ротација" : "Click 🔄 on card to flip back & forth"}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredServices.map((service) => {
              const isFlipped = !!flippedCards[service.id];
              const title = isMk ? service.titleMk : service.titleEn;
              const isSetupSelected = isSelectedInBuilder(service.id, "setup");
              const isMonthlySelected = isSelectedInBuilder(service.id, "monthly");

              return (
                <div
                  key={service.id}
                  className="perspective-1000 h-[34.5rem] w-full group cursor-pointer"
                  onClick={(e) => toggleFlip(service.id, e)}
                >
                  <div
                    className={cn(
                      "relative w-full h-full transform-style-3d transition-transform duration-700 ease-[cubic-bezier(0.19,1,0.22,1)]",
                      isFlipped && "rotate-y-180"
                    )}
                  >
                    {/* FRONT FACE: ONE-TIME SETUP COST */}
                    <div
                      className={cn(
                        "absolute inset-0 w-full h-full backface-hidden p-6 flex flex-col justify-between border backdrop-blur-xl bg-gradient-to-b from-white/[0.05] via-card/90 to-black transition-all duration-300 shadow-xl",
                        isSetupSelected
                          ? "border-accent shadow-[0_0_20px_rgba(255,49,49,0.25)] bg-accent/5"
                          : "border-border/80 hover:border-border"
                      )}
                    >
                      {/* Glossy top border light */}
                      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-white/20 to-transparent pointer-events-none" />

                      <div>
                        {/* Header Badges */}
                        <div className="flex items-center justify-between gap-2 mb-4 pb-3 border-b border-border/60">
                          <span className="font-mono text-[10px] tracking-widest uppercase text-foreground/90 font-bold flex items-center gap-1.5">
                            <span className="size-1.5 rounded-full bg-accent" />
                            {isMk ? "Еднократно подесување" : "One-Time Setup"}
                          </span>

                          <button
                            type="button"
                            onClick={(e) => toggleFlip(service.id, e)}
                            className="px-2.5 py-1 font-mono text-[10px] uppercase border border-border hover:border-accent hover:text-accent bg-black/60 text-muted-foreground transition-all flex items-center gap-1"
                            title={isMk ? "Видете ја месечната претплата" : "View monthly subscription"}
                          >
                            <span>🔄</span>
                            <span>{isMk ? "Месечно" : "Monthly"}</span>
                          </button>
                        </div>

                        {/* Title & Price */}
                        <h4 className="text-[length:var(--text-h3)] leading-[1.15] mb-2 font-bold text-foreground">
                          {title}
                        </h4>

                        <div className="flex items-baseline gap-2 mb-4">
                          <span className="text-3xl font-bold font-mono text-foreground tracking-tight">
                            {isMk ? service.setupPriceLabelMk : service.setupPriceLabelEn}
                          </span>
                          {service.setupPrice !== null && (
                            <span className="font-mono text-[10px] text-muted-foreground uppercase">
                              {isMk ? "подесување" : "setup fee"}
                            </span>
                          )}
                        </div>

                        {/* Meta Specs */}
                        <div className="grid grid-cols-2 gap-2 mb-4 p-2.5 bg-black/50 border border-border/80 font-mono text-[11px]">
                          <div>
                            <span className="text-muted-foreground block text-[9px] uppercase">{isMk ? "Капацитет" : "Scope"}</span>
                            <span className="font-medium text-foreground">{isMk ? service.pageCapacityMk : service.pageCapacityEn}</span>
                          </div>
                          <div>
                            <span className="text-muted-foreground block text-[9px] uppercase">{isMk ? "Рок" : "Timeline"}</span>
                            <span className="font-medium text-foreground">{isMk ? service.timelineMk : service.timelineEn}</span>
                          </div>
                        </div>

                        {/* Deliverables List */}
                        <div className="space-y-2 mb-4">
                          {(isMk ? service.deliverablesMk : service.deliverablesEn).map((item, idx) => (
                            <div key={idx} className="flex items-start gap-2 text-xs text-muted-foreground leading-snug">
                              <span className="text-accent font-bold mt-0.5">•</span>
                              <span>{item}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div>
                        {/* Optional Add-ons Note */}
                        {service.addonsNoteEn && (
                          <p className="font-mono text-[10px] text-muted-foreground/80 italic mb-4">
                            {isMk ? service.addonsNoteMk : service.addonsNoteEn}
                          </p>
                        )}

                        {/* Action Buttons */}
                        {service.setupPrice !== null ? (
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              toggleServiceInBuilder(service, "setup");
                            }}
                            className={cn(
                              "w-full py-2.5 px-4 font-mono text-xs uppercase tracking-wider transition-all duration-200 border flex items-center justify-center gap-2",
                              isSetupSelected
                                ? "bg-accent text-accent-foreground border-accent font-bold shadow-[0_0_15px_rgba(255,49,49,0.3)]"
                                : "bg-white/[0.04] border-border text-foreground hover:bg-foreground hover:text-background"
                            )}
                          >
                            {isSetupSelected ? (
                              <>
                                <svg className="size-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7" />
                                </svg>
                                {isMk ? "Во креатор (Еднократно)" : "In Package Builder (Setup)"}
                              </>
                            ) : (
                              <>
                                <span>+</span>
                                {isMk ? `Додај Подесување (${service.setupPriceLabelMk})` : `Add Setup (${service.setupPriceLabelEn})`}
                              </>
                            )}
                          </button>
                        ) : (
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              handleOrderCustomPackage();
                            }}
                            className="w-full btn-secondary py-2.5 px-4 font-mono text-xs uppercase font-bold"
                          >
                            {isMk ? "Побарај понуда" : "Request Custom Quote"}
                          </button>
                        )}
                      </div>
                    </div>

                    {/* BACK FACE: MONTHLY SUBSCRIPTION PACKAGES */}
                    <div
                      className={cn(
                        "absolute inset-0 w-full h-full backface-hidden rotate-y-180 p-6 flex flex-col justify-between border backdrop-blur-xl bg-gradient-to-b from-white/[0.06] via-card/95 to-black transition-all duration-300 shadow-xl",
                        isMonthlySelected
                          ? "border-accent shadow-[0_0_20px_rgba(255,49,49,0.25)] bg-accent/5"
                          : "border-border/80 hover:border-border"
                      )}
                    >
                      {/* Glossy top border light */}
                      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-accent/50 to-transparent pointer-events-none" />

                      <div>
                        {/* Header Badges */}
                        <div className="flex items-center justify-between gap-2 mb-4 pb-3 border-b border-border/60">
                          <span className="font-mono text-[10px] tracking-widest uppercase text-accent font-bold flex items-center gap-1.5">
                            <span className="size-1.5 rounded-full bg-accent animate-pulse" />
                            {isMk ? "Месечна претплата" : "Monthly Subscription"}
                          </span>

                          <button
                            type="button"
                            onClick={(e) => toggleFlip(service.id, e)}
                            className="px-2.5 py-1 font-mono text-[10px] uppercase border border-border hover:border-accent hover:text-accent bg-black/60 text-muted-foreground transition-all flex items-center gap-1"
                            title={isMk ? "Видете го еднократното подесување" : "View one-time setup"}
                          >
                            <span>🔄</span>
                            <span>{isMk ? "Еднократно" : "Setup"}</span>
                          </button>
                        </div>

                        {/* Title & Monthly Price */}
                        <h4 className="text-[length:var(--text-h3)] leading-[1.15] mb-2 font-bold text-foreground">
                          {title}
                        </h4>

                        <div className="flex items-baseline gap-2 mb-4">
                          <span className="text-3xl font-bold font-mono text-foreground tracking-tight">
                            {isMk ? service.monthlyPriceLabelMk : service.monthlyPriceLabelEn}
                          </span>
                        </div>

                        {/* Description */}
                        <p className="text-xs text-muted-foreground leading-relaxed mb-4">
                          {isMk ? service.monthlyDescMk : service.monthlyDescEn}
                        </p>

                        {/* Multi-tier choices if present */}
                        {service.monthlyTiers && service.monthlyTiers.length > 0 && (
                          <div className="mb-4 space-y-2">
                            <span className="font-mono text-[10px] uppercase text-muted-foreground block font-bold">
                              {isMk ? "Изберете ниво на претплата:" : "Select subscription tier:"}
                            </span>
                            <div className="flex flex-wrap gap-1.5">
                              {service.monthlyTiers.map((tier, tIdx) => {
                                const selectedKey = `${service.id}_monthly`;
                                const currentTier = selectedServices[selectedKey]?.tierIndex ?? 0;
                                return (
                                  <button
                                    key={tIdx}
                                    type="button"
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      if (!isMonthlySelected) {
                                        toggleServiceInBuilder(service, "monthly", tIdx);
                                      } else {
                                        updateTierInBuilder(service, "monthly", tIdx);
                                      }
                                    }}
                                    className={cn(
                                      "px-3 py-1.5 font-mono text-[10px] transition-all border text-left",
                                      isMonthlySelected && currentTier === tIdx
                                        ? "bg-accent text-accent-foreground border-accent font-bold shadow-[0_0_10px_rgba(255,49,49,0.3)]"
                                        : "bg-white/[0.04] border-border text-muted-foreground hover:text-foreground"
                                    )}
                                  >
                                    <div>{isMk ? tier.labelMk : tier.labelEn} (€{tier.price}/mo)</div>
                                  </button>
                                );
                              })}
                            </div>
                          </div>
                        )}

                        {/* Difference Callout Note */}
                        {service.diffNoteEn && (
                          <div className="p-3 bg-black/40 border border-border/80 text-[11px] leading-relaxed text-muted-foreground mb-4">
                            <span className="font-mono text-accent font-bold block mb-0.5 text-[10px] uppercase">
                              {isMk ? "Разлика од еднократно:" : "Difference from setup:"}
                            </span>
                            {isMk ? service.diffNoteMk : service.diffNoteEn}
                          </div>
                        )}
                      </div>

                      <div>
                        {/* Action Button */}
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            toggleServiceInBuilder(service, "monthly");
                          }}
                          className={cn(
                            "w-full py-2.5 px-4 font-mono text-xs uppercase tracking-wider transition-all duration-200 border flex items-center justify-center gap-2",
                            isMonthlySelected
                              ? "bg-accent text-accent-foreground border-accent font-bold shadow-[0_0_15px_rgba(255,49,49,0.3)]"
                              : "bg-white/[0.04] border-border text-foreground hover:bg-foreground hover:text-background"
                          )}
                        >
                          {isMonthlySelected ? (
                            <>
                              <svg className="size-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7" />
                              </svg>
                              {isMk ? "Во креатор (Месечно)" : "In Package Builder (Monthly)"}
                            </>
                          ) : (
                            <>
                              <span>+</span>
                              {isMk ? "Додај Месечна Претплата" : "Add Monthly Subscription"}
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* 4. CLIENT PACKAGE BUILDER & SUBSCRIPTION OPTIONS PANEL */}
        <div id="configurator" className="relative border border-border/80 bg-gradient-to-b from-card/90 via-black/90 to-black p-6 lg:p-8 backdrop-blur-2xl shadow-2xl">
          {/* Top Edge Reflective Line */}
          <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-white/20 to-transparent pointer-events-none" />

          {/* Builder Title & Subscription Selector */}
          <div className="mb-8 pb-6 border-b border-border/60 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="size-2 rounded-full bg-accent animate-pulse" />
                <p className="font-mono text-xs uppercase text-accent tracking-widest font-bold">
                  {isMk ? "ФАЗА 2 – КРЕАТОР НА ПАКЕТ ВО РЕАЛНО ВРЕМЕ" : "STAGE 2 – LIVE PACKAGE CALCULATOR"}
                </p>
              </div>
              <h3 className="text-[length:var(--text-h2)] leading-[1.05] font-bold tracking-tight text-foreground">
                {isMk ? "Вашиот прилагоден пакет" : "Client Package Builder"}
              </h3>
              <p className="text-xs text-muted-foreground mt-2 max-w-xl leading-relaxed">
                {isMk 
                  ? "Пресметката во живо ги раздвојува еднократните почетни трошоци од месечната претплата. Изберете модел за дополнителна заштеда."
                  : "Live interactive calculator separating one-time setup fees from recurring subscriptions. Select a plan to unlock savings."}
              </p>
            </div>

            {/* 2. SUBSCRIPTION OPTIONS SELECTOR (Monthly / Annual Flex 20% / Annual Prepaid 40%) */}
            <div className="shrink-0 p-4 border border-border/80 bg-black/40 backdrop-blur-md">
              <span className="font-mono text-[10px] uppercase text-muted-foreground block mb-2 font-bold tracking-wider">
                {isMk ? "Модел на претплата (Месечни трошоци):" : "Subscription Model (Recurring Only):"}
              </span>

              <div className="grid grid-cols-3 gap-2 font-mono text-xs">
                {/* MONTHLY */}
                <button
                  type="button"
                  onClick={() => setSubscriptionPlan("monthly")}
                  className={cn(
                    "p-2.5 border transition-all text-center flex flex-col items-center justify-center",
                    subscriptionPlan === "monthly"
                      ? "bg-accent text-accent-foreground border-accent font-bold shadow-[0_0_12px_rgba(255,49,49,0.3)]"
                      : "bg-white/[0.03] border-border text-muted-foreground hover:text-foreground hover:border-foreground/30"
                  )}
                >
                  <span className="font-bold text-[11px]">{isMk ? "Месечно" : "Monthly"}</span>
                  <span className="text-[9px] opacity-80 mt-0.5">{isMk ? "Редовна цена" : "Regular Price"}</span>
                </button>

                {/* ANNUAL FLEX (-20%) */}
                <button
                  type="button"
                  onClick={() => setSubscriptionPlan("flex")}
                  className={cn(
                    "p-2.5 border transition-all text-center flex flex-col items-center justify-center relative overflow-hidden",
                    subscriptionPlan === "flex"
                      ? "bg-accent text-accent-foreground border-accent font-bold shadow-[0_0_12px_rgba(255,49,49,0.3)]"
                      : "bg-white/[0.03] border-border text-muted-foreground hover:text-foreground hover:border-foreground/30"
                  )}
                >
                  <span className="font-bold text-[11px]">{isMk ? "Annual Flex" : "Annual Flex"}</span>
                  <span className="text-[9px] font-bold text-accent-foreground/90 mt-0.5">-20% {isMk ? "Попуст" : "Off"}</span>
                  <span className="text-[8px] opacity-75">{isMk ? "12м обврска" : "12mo commit"}</span>
                </button>

                {/* ANNUAL PREPAID (-40%) */}
                <button
                  type="button"
                  onClick={() => setSubscriptionPlan("prepaid")}
                  className={cn(
                    "p-2.5 border transition-all text-center flex flex-col items-center justify-center relative overflow-hidden",
                    subscriptionPlan === "prepaid"
                      ? "bg-accent text-accent-foreground border-accent font-bold shadow-[0_0_12px_rgba(255,49,49,0.3)]"
                      : "bg-white/[0.03] border-border text-muted-foreground hover:text-foreground hover:border-foreground/30"
                  )}
                >
                  <span className="font-bold text-[11px]">{isMk ? "Annual Prepaid" : "Annual Prepaid"}</span>
                  <span className="text-[9px] font-bold mt-0.5">-40% {isMk ? "Попуст" : "Off"}</span>
                  <span className="text-[8px] opacity-75">{isMk ? "Однапред" : "Upfront"}</span>
                </button>
              </div>

              <p className="font-mono text-[9px] text-muted-foreground/80 mt-2">
                {isMk 
                  ? "* Попустите се применуваат исклучиво на месечните претплати, не на еднократните подесувања."
                  : "* Discounts apply only to recurring monthly subscriptions, never to setup fees."}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Selected items breakdown */}
            <div className="lg:col-span-7 flex flex-col gap-3">
              <span className="font-mono text-[10px] uppercase text-muted-foreground font-bold tracking-wider mb-1">
                {isMk ? "Избрани услуги и компоненти:" : "Selected Services & Components:"}
              </span>

              {selectedCount === 0 ? (
                <div className="p-8 text-center border border-dashed border-border/80 py-12 bg-white/[0.01]">
                  <p className="text-muted-foreground font-mono text-xs max-w-md mx-auto">
                    {isMk 
                      ? "Немате избрано услуги. Кликнете на копчето '+ Додај' на било која од 3D картичките погоре."
                      : "No services selected. Click '+ Add Setup' or '+ Add Monthly' on any card above to build your custom package."}
                  </p>
                </div>
              ) : (
                Object.entries(selectedServices).map(([key, val]) => {
                  const service = SERVICES_DATA.find(s => s.id === val.serviceId);
                  if (!service) return null;

                  const title = isMk ? service.titleMk : service.titleEn;

                  // Compute discounted monthly price for item display if in monthly mode
                  const itemDiscountedMonthlyPrice = val.mode === "monthly"
                    ? val.price * (1 - recurringDiscountRate)
                    : val.price;

                  return (
                    <motion.div
                      key={key}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="p-4 bg-white/[0.03] border border-border/80 flex flex-col sm:flex-row sm:items-center justify-between gap-4 backdrop-blur-md"
                    >
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <span className={cn("size-2 rounded-full", val.mode === "setup" ? "bg-accent" : "bg-accent/80")} />
                          <h4 className="font-bold text-sm text-foreground">{title}</h4>
                        </div>
                        <span className="font-mono text-[10px] text-muted-foreground uppercase">
                          {val.mode === "setup" 
                            ? (isMk ? "Еднократно подесување" : "One-Time Setup")
                            : (isMk ? "Месечна претплата" : "Monthly Subscription")}
                        </span>
                      </div>

                      <div className="flex items-center gap-3">
                        {/* Tier Selector if available */}
                        {val.mode === "monthly" && service.monthlyTiers && service.monthlyTiers.length > 0 && (
                          <div className="flex items-center gap-1 bg-black/60 p-1 border border-border/80 font-mono text-[10px]">
                            {service.monthlyTiers.map((tItem, idx) => (
                              <button
                                key={idx}
                                type="button"
                                onClick={() => updateTierInBuilder(service, "monthly", idx)}
                                className={cn(
                                  "px-2 py-0.5 transition-colors",
                                  val.tierIndex === idx
                                    ? "bg-accent text-accent-foreground font-bold"
                                    : "text-muted-foreground hover:text-foreground"
                                )}
                              >
                                {isMk ? tItem.labelMk : tItem.labelEn}
                              </button>
                            ))}
                          </div>
                        )}

                        <div className="text-right min-w-[90px]">
                          {val.mode === "monthly" && recurringDiscountRate > 0 ? (
                            <div>
                              <span className="font-mono text-xs line-through text-muted-foreground block">
                                €{val.price}/mo
                              </span>
                              <span className="font-mono text-sm font-bold text-accent block">
                                €{itemDiscountedMonthlyPrice.toFixed(0)}/mo
                              </span>
                            </div>
                          ) : (
                            <span className="font-mono text-sm font-bold text-foreground block">
                              €{val.price}{val.mode === "monthly" ? "/mo" : ""}
                            </span>
                          )}
                        </div>

                        <button
                          type="button"
                          onClick={() => removeBuilderItem(key)}
                          className="text-muted-foreground hover:text-accent p-1 transition-colors font-mono text-xs"
                          title="Remove item"
                        >
                          ✕
                        </button>
                      </div>
                    </motion.div>
                  );
                })
              )}
            </div>

            {/* TOTAL INVESTMENT CALCULATOR SUMMARY */}
            <div className="lg:col-span-5">
              <div className="p-6 border border-border/80 bg-black/60 flex flex-col gap-5 backdrop-blur-xl shadow-xl">
                
                <div className="flex items-center justify-between border-b border-border/60 pb-3">
                  <h4 className="font-bold text-xs font-mono uppercase tracking-wider text-foreground">
                    {isMk ? "Вкупна пресметка" : "Investment Summary"}
                  </h4>
                  <span className="font-mono text-[10px] bg-accent/20 text-accent border border-accent/30 px-2.5 py-0.5 font-bold uppercase">
                    {selectedCount} {isMk ? "услуги" : "selected"}
                  </span>
                </div>

                <div className="space-y-3 font-mono">
                  {/* ONE-TIME SETUP COSTS TOTAL */}
                  <div className="p-4 bg-black/80 border border-border/80">
                    <p className="text-[10px] uppercase text-muted-foreground mb-1 font-bold">
                      {isMk ? "Вкупно еднократна инвестиција (Подесување):" : "Initial One-Time Setup Total:"}
                    </p>
                    <p className="text-3xl font-bold tracking-tight text-foreground">
                      €{totalOneTime.toLocaleString()}
                    </p>
                  </div>

                  {/* RECURRING MONTHLY TOTAL */}
                  <div className="p-4 bg-black/80 border border-border/80 relative overflow-hidden">
                    <div className="flex items-center justify-between mb-1">
                      <p className="text-[10px] uppercase text-muted-foreground font-bold">
                        {isMk ? "Вкупно месечна претплата:" : "Monthly Recurring Total:"}
                      </p>

                      {recurringDiscountRate > 0 && (
                        <span className="text-[9px] font-bold text-accent uppercase bg-accent/15 px-1.5 py-0.5">
                          -{recurringDiscountRate * 100}% {subscriptionPlan === "flex" ? "Flex" : "Prepaid"}
                        </span>
                      )}
                    </div>

                    <div className="flex items-baseline gap-2">
                      {recurringDiscountRate > 0 && (
                        <span className="text-sm line-through text-muted-foreground font-semibold">
                          €{baseMonthlyTotal.toLocaleString()}/mo
                        </span>
                      )}
                      <span className="text-3xl font-bold tracking-tight text-foreground">
                        €{discountedMonthlyTotal.toLocaleString()}
                        <span className="text-xs font-normal text-muted-foreground"> {isMk ? "/месец" : "/month"}</span>
                      </span>
                    </div>

                    {/* Annual Savings Pill */}
                    {annualSavings > 0 && (
                      <div className="mt-2 pt-2 border-t border-border/60 text-[10px] text-accent font-bold flex items-center justify-between">
                        <span>{isMk ? "Годишна заштеда со оваа опција:" : "Annual Plan Savings:"}</span>
                        <span>€{annualSavings.toLocaleString()} / year</span>
                      </div>
                    )}
                  </div>

                  {/* COMBINED FIRST PAYMENT / INVESTMENT SUMMARY */}
                  <div className="p-4 bg-white/[0.04] border border-accent/40">
                    <div className="flex justify-between items-center text-[10px] uppercase text-muted-foreground font-bold mb-1">
                      <span>{isMk ? "Прва уплата при започнување:" : "First Payment Required:"}</span>
                      <span className="text-accent">{subscriptionPlan.toUpperCase()}</span>
                    </div>
                    <div className="text-2xl font-bold text-foreground">
                      €{firstPaymentTotal.toLocaleString()}
                    </div>
                    <div className="text-[9px] text-muted-foreground mt-1 leading-snug">
                      {subscriptionPlan === "prepaid"
                        ? (isMk ? "* Вклучува 100% еднократно подесување + целосна 1-годишна претплата со 40% попуст." : "* Includes setup + full 1-year upfront subscription (40% off).")
                        : (isMk ? "* Вклучува 100% еднократно подесување + прв месец претплата." : "* Includes setup + first month recurring payment.")}
                    </div>
                  </div>
                </div>

                <div className="space-y-2 mt-2">
                  <button
                    type="button"
                    onClick={handleOrderCustomPackage}
                    className="w-full btn-primary py-3.5 px-4 font-mono text-xs uppercase font-bold tracking-wider shadow-[0_0_20px_rgba(255,49,49,0.3)]"
                  >
                    {isMk ? "Порачај го овој пакет" : "Submit Custom Package"}
                  </button>

                  {selectedCount > 0 && (
                    <button
                      type="button"
                      onClick={resetBuilder}
                      className="w-full py-2 font-mono text-[10px] uppercase text-muted-foreground hover:text-foreground transition-colors text-center"
                    >
                      {isMk ? "Ресетирај ги сите избори" : "Reset All Selections"}
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 5. FOOTER BANNER BELOW PRICING SECTION */}
        <div className="p-6 border border-border/80 bg-white/[0.02] backdrop-blur-md text-center">
          <p className="font-mono text-xs lg:text-sm text-foreground/90 font-medium">
            {isMk
              ? "Заштедете до 40% со годишна претплата. Изберете флексибилни месечни плаќања или платете однапред за максимална заштеда."
              : "Save up to 40% with an annual subscription. Choose flexible monthly payments or pay upfront to maximize your savings."}
          </p>
        </div>

      </div>
    </section>
  );
};

export default PricingScopeColumns;
