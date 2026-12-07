import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { useLanguage } from "@/context/useLanguage";
import { useKitMotion } from "@/components/kit/kitMotion";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

export interface ServiceFlipItem {
  id: string;
  category: "web" | "digital" | "monthly";
  titleEn: string;
  titleMk: string;
  // Front details (One-Time Setup)
  setupPrice: number | null; // null for custom quote like e-commerce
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
  monthlyTiers?: { labelEn: string; labelMk: string; price: number }[];
  monthlyDescEn: string;
  monthlyDescMk: string;
  diffNoteEn?: string;
  diffNoteMk?: string;
}

const SERVICES_DATA: ServiceFlipItem[] = [
  // WEB DEVELOPMENT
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
    addonsNoteEn: "Optional add-ons available for further customization.",
    addonsNoteMk: "Достапни се дополнителни додатоци за дополнителна прилагоденост.",
    hasMonthlyOption: true,
    monthlyPrice: 50,
    monthlyPriceLabelEn: "€50 / mo",
    monthlyPriceLabelMk: "€50 / мес.",
    monthlyDescEn: "Basic Website Support & Maintenance: security patches, cloud backups, and uptime monitoring.",
    monthlyDescMk: "Основно одржување и поддршка: безбедносни ажурирања, бекап и мониторинг.",
    diffNoteEn: "One-time setup designs and launches your landing page. Monthly support keeps it secure & online.",
    diffNoteMk: "Еднократното подесување ја дизајнира страницата. Месечното одржување ја одржува сигурна."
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
    addonsNoteEn: "Optional add-ons available for further customization.",
    addonsNoteMk: "Достапни се дополнителни додатоци за дополнителна прилагоденост.",
    hasMonthlyOption: true,
    monthlyPrice: 75,
    monthlyPriceLabelEn: "€75 / mo",
    monthlyPriceLabelMk: "€75 / мес.",
    monthlyDescEn: "Standard Website Support: security updates, backups + 2 hours of monthly content edits.",
    monthlyDescMk: "Стандардно одржување: безбедност, бекап + 2 часа месечни измени на содржина.",
    diffNoteEn: "Initial setup builds complete platform. Monthly support provides ongoing edits and technical care.",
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
    addonsNoteEn: "Optional add-ons available for further customization.",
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
    addonsNoteEn: "Optional add-ons available for further customization.",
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

  // DIGITAL SERVICES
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
    monthlyDescEn: "Analytics Management: monthly performance reporting, user conversion funnel analysis & custom tracking.",
    monthlyDescMk: "Управување со аналитика: месечни извештаи за перформанси, анализа на конверзии и следење.",
    diffNoteEn: "Setup builds data tracking infrastructure. Monthly management translates raw metrics into actionable growth decisions.",
    diffNoteMk: "Подесувањето ја гради инфрастуктурата за податоци. Месечното управување ги претвора во раст."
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
    monthlyDescEn: "SEO Management: monthly keyword ranking tracking, backlink authority building, content updates & competitor analysis.",
    monthlyDescMk: "SEO Управување: следење на рангирање, градење авторитетни линкови и извештаи за раст.",
    diffNoteEn: "Initial setup fixes search engine readability. Monthly management continuously drives domain authority & organic keyword rankings.",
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
    monthlyDescEn: "GBP Management: review management strategy, weekly post updates, local ranking optimization.",
    monthlyDescMk: "Управување со GBP: одговори на рецензии, неделни објави и оптимизација на локален ранг.",
    diffNoteEn: "Setup puts your business on Google Maps. Monthly management keeps your profile top-ranked for local customer searches.",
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
    monthlyDescEn: "CRM Management: lead funnel tracking, email automation updates, database hygiene & client segmentation.",
    monthlyDescMk: "Управување со CRM: следење на продажни инки, надградби на автоматизација и сегментација.",
    diffNoteEn: "Setup connects inbound leads into pipelines. Monthly management optimizes conversion automation and client retention.",
    diffNoteMk: "Подесувањето ги поврзува лидовите. Месечното управување ги оптимизира автоматизациите."
  },

  // MONTHLY SUBSCRIPTION PACKAGES
  {
    id: "monthly_maintenance",
    category: "monthly",
    titleEn: "Website Maintenance & Support",
    titleMk: "Одржување и поддршка на веб-страница",
    setupPrice: null,
    setupPriceLabelEn: "Monthly Package",
    setupPriceLabelMk: "Месечен пакет",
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
    addonsNoteEn: "Select the tier that best fits your business support needs.",
    addonsNoteMk: "Изберете го нивото што одговара на вашите деловни потреби.",
    hasMonthlyOption: true,
    monthlyPrice: 50,
    monthlyPriceLabelEn: "€50 – €100 / mo",
    monthlyPriceLabelMk: "€50 – €100 / мес.",
    monthlyTiers: [
      { labelEn: "Basic", labelMk: "Основен", price: 50 },
      { labelEn: "Standard", labelMk: "Стандард", price: 75 },
      { labelEn: "Advanced", labelMk: "Напреден", price: 100 }
    ],
    monthlyDescEn: "Comprehensive recurring maintenance plans ensuring maximum website security, speed & reliability.",
    monthlyDescMk: "Месечни планови за одржување што обезбедуваат безбедност, брзина и сигурност."
  },
  {
    id: "monthly_content",
    category: "monthly",
    titleEn: "Content Planning & Strategy",
    titleMk: "Стратегија и планирање содржина",
    setupPrice: null,
    setupPriceLabelEn: "Monthly Package",
    setupPriceLabelMk: "Месечен пакет",
    deliverablesEn: [
      "Starter (€200/mo): 4 Graphic posts + 2 Carousel posts",
      "Editorial content calendar & matrix planning",
      "Copywriting structure & visual asset creation"
    ],
    deliverablesMk: [
      "Стартер (€200/мес): 4 Графички објави + 2 Карусел објави",
      "Едиторијален календар за содржина и планирање",
      "Копирајтинг структура и визуелен дизајн"
    ],
    pageCapacityEn: "Monthly Content Deliverables",
    pageCapacityMk: "Месечна испорака на содржина",
    timelineEn: "Monthly Recurring",
    timelineMk: "Месечна претплата",
    addonsNoteEn: "Custom add-on reels creation available upon request.",
    addonsNoteMk: "Дополнителна изработка на видео рилс по барање.",
    hasMonthlyOption: true,
    monthlyPrice: 200,
    monthlyPriceLabelEn: "€200 / mo",
    monthlyPriceLabelMk: "€200 / мес.",
    monthlyTiers: [
      { labelEn: "Starter", labelMk: "Стартер", price: 200 }
    ],
    monthlyDescEn: "Targeted graphic and carousel social media content creation to establish consistent brand authority.",
    monthlyDescMk: "Таргетирана содржина за социјални мрежи за конзистентен бренд авторитет."
  }
];

type SelectedServiceState = {
  [serviceId: string]: {
    mode: "setup" | "monthly";
    tierIndex: number;
    price: number;
  };
};

type PricingScopeColumnsProps = {
  tag?: string;
  title?: string;
  description?: string;
  items?: unknown[];
  ariaLabel?: string;
  className?: string;
};

const PricingScopeColumns = ({
  tag = "05 / Pricing & Builder",
  title,
  description,
  ariaLabel,
  className,
}: PricingScopeColumnsProps) => {
  const { language } = useLanguage();
  const isMk = language === "mk";
  const reduce = useReducedMotion() ?? false;
  const { ease, slow } = useKitMotion();

  const [activeTab, setActiveTab] = useState<"all" | "web" | "digital" | "monthly">("all");
  const [flippedCards, setFlippedCards] = useState<Record<string, boolean>>({});
  
  // Package Builder State
  const [selectedServices, setSelectedServices] = useState<SelectedServiceState>({
    web_business: { mode: "setup", tierIndex: 0, price: 800 },
    ds_ga4: { mode: "setup", tierIndex: 0, price: 200 },
    ds_seo: { mode: "setup", tierIndex: 0, price: 200 }
  });

  const sectionTitle = title ?? (isMk ? "Интерактивен ценовник и креатор на пакет" : "Interactive 3D Pricing & Package Builder");
  const sectionDesc = description ?? (isMk 
    ? "Истражете ги поединечните 3D картички со еднократни и месечни опции, или склапирајте сопствен пакет со реална пресметка."
    : "Explore interactive 3D flip cards separating setup costs from monthly subscriptions, or build a custom package in real time.");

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
        next[key] = { mode, tierIndex, price };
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
      [key]: { mode, tierIndex, price }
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
  };

  // Calculate totals
  let totalOneTime = 0;
  let totalMonthly = 0;

  Object.entries(selectedServices).forEach(([key, val]) => {
    const serviceId = key.replace(/_(setup|monthly)$/, "");
    const service = SERVICES_DATA.find(s => s.id === serviceId);
    if (!service) return;

    if (val.mode === "setup") {
      totalOneTime += val.price;
    } else {
      totalMonthly += val.price;
    }
  });

  const selectedCount = Object.keys(selectedServices).length;

  const handleClaimAllInOne = () => {
    const allInOneKeys: SelectedServiceState = {
      web_business: { mode: "setup", tierIndex: 0, price: 800 },
      ds_ga4: { mode: "setup", tierIndex: 0, price: 200 },
      ds_seo: { mode: "setup", tierIndex: 0, price: 200 },
      ds_gbp: { mode: "setup", tierIndex: 0, price: 100 },
      ds_crm: { mode: "setup", tierIndex: 0, price: 150 }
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

  const labelSteps = tag ? tag.length : 0;

  return (
    <section
      aria-label={ariaLabel ?? sectionTitle}
      className={cn("relative py-[var(--section-space)] text-foreground overflow-hidden", className)}
    >
      <div className="kit-glass mx-auto flex w-[var(--container)] flex-col p-[1.375rem] lg:p-[clamp(2rem,3vw,3rem)]">
        {/* Section Header */}
        {tag && (
          <motion.p
            initial={reduce ? false : { clipPath: "inset(0% 100% 0% 0%)" }}
            whileInView={{ clipPath: "inset(0% 0% 0% 0%)" }}
            viewport={{ once: true }}
            transition={{ duration: labelSteps * 0.02, ease: (t: number) => Math.ceil(t * labelSteps) / labelSteps }}
            className="self-start whitespace-nowrap font-[family-name:var(--font-label)] text-[length:var(--text-label)] uppercase leading-[1.5]"
          >
            {tag}
          </motion.p>
        )}

        <div className="mt-[1.75rem] flex flex-col gap-[1.5rem] lg:mt-[2.5rem] lg:flex-row lg:items-end lg:justify-between lg:gap-[3rem]">
          <h2 className="min-w-0 text-balance text-[length:var(--text-h2)] leading-[1.05] [overflow-wrap:anywhere]">
            {sectionTitle}
          </h2>
          {sectionDesc && (
            <p className="max-w-[24rem] shrink-0 text-balance text-[length:var(--text-body)] leading-[1.5] text-muted-foreground">
              {sectionDesc}
            </p>
          )}
        </div>

        {/* Category Filter Pills */}
        <div className="mt-8 flex flex-wrap gap-2 border-b border-foreground/15 pb-6">
          {[
            { id: "all", label: isMk ? "Сите услуги" : "All Services" },
            { id: "web", label: isMk ? "Веб развој" : "Web Development" },
            { id: "digital", label: isMk ? "Дигитални услуги" : "Digital Services" },
            { id: "monthly", label: isMk ? "Месечни пакети" : "Monthly Packages" }
          ].map(cat => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setActiveTab(cat.id as typeof activeTab)}
              className={cn(
                "font-[family-name:var(--font-label)] text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] px-3.5 py-1.5 transition-colors border",
                activeTab === cat.id
                  ? "bg-accent text-accent-foreground border-accent font-semibold"
                  : "bg-background/40 border-foreground/20 text-muted-foreground hover:text-foreground hover:border-foreground/40"
              )}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* FEATURED ALL-IN-ONE DIGITAL PACKAGE HIGHLIGHT (Original €4,500 value, 40% OFF -> €2,700) */}
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: slow, ease }}
          className="mt-10 kit-card p-6 lg:p-8 border border-accent/40 relative overflow-hidden"
        >
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-3">
                <span className="font-[family-name:var(--font-label)] text-[length:var(--text-label)] uppercase text-accent tracking-widest font-semibold">
                  ✦ {isMk ? "ПРЕМИУМ ПАКЕТ" : "PREMIUM ALL-IN-ONE BUNDLE"}
                </span>
                <span className="font-[family-name:var(--font-label)] text-[10px] uppercase px-2 py-0.5 bg-accent text-accent-foreground font-bold">
                  {isMk ? "40% ПОПУСТ" : "40% DISCOUNT"}
                </span>
              </div>

              <h3 className="text-[length:var(--text-h3)] leading-[1.1] mb-2 font-normal text-foreground">
                {isMk ? "Комплетен All-in-One дигитален пакет" : "All-in-One Digital Package"}
              </h3>
              <p className="text-[length:var(--text-body)] text-muted-foreground leading-[1.5] max-w-2xl mb-6">
                {isMk 
                  ? "Целосна стратешка и дигитална трансформација: ги комбинира сите 5 почетни услуги за максимално деловно присуство и конверзија."
                  : "Complete strategic & technical deployment: combines Web Development, Brand Strategy, GA4 Setup, SEO Setup, GBP & CRM into one power package."}
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 font-[family-name:var(--font-label)] text-[11px] p-4 bg-background/50 border border-foreground/10 mb-3">
                <div className="flex items-center gap-2 text-foreground">
                  <span className="text-accent font-bold">✓</span>
                  <span>{isMk ? "Business Веб-страница (€800)" : "Business Website (€800 setup)"}</span>
                </div>
                <div className="flex items-center gap-2 text-foreground">
                  <span className="text-accent font-bold">✓</span>
                  <span>{isMk ? "Стратегија на бренд & содржина" : "Brand & Content Strategy"}</span>
                </div>
                <div className="flex items-center gap-2 text-foreground">
                  <span className="text-accent font-bold">✓</span>
                  <span>{isMk ? "GA4 Аналитика подесување (€200)" : "GA4 Analytics Setup (€200)"}</span>
                </div>
                <div className="flex items-center gap-2 text-foreground">
                  <span className="text-accent font-bold">✓</span>
                  <span>{isMk ? "Техничко SEO подесување (€200)" : "Technical SEO Setup (€200)"}</span>
                </div>
                <div className="flex items-center gap-2 text-foreground">
                  <span className="text-accent font-bold">✓</span>
                  <span>{isMk ? "Google Business Profile (€100)" : "Google Business Profile (€100)"}</span>
                </div>
                <div className="flex items-center gap-2 text-foreground">
                  <span className="text-accent font-bold">✓</span>
                  <span>{isMk ? "CRM и софтвер интеграција (€150)" : "CRM Integration (€150 setup)"}</span>
                </div>
              </div>

              <p className="font-[family-name:var(--font-label)] text-[10px] text-muted-foreground/80">
                {isMk ? "* Забелешка: Пакетот опфаќа еднократна инвестиција. Хостинг и софтверски лиценци се според избор." : "* Note: One-time setup investment package. Hosting & third-party SaaS licenses separated."}
              </p>
            </div>

            <div className="lg:w-[18rem] shrink-0 flex flex-col items-start lg:items-end justify-center border-t lg:border-t-0 lg:border-l border-foreground/15 pt-6 lg:pt-0 lg:pl-8">
              <div className="font-[family-name:var(--font-label)] text-[11px] text-muted-foreground uppercase mb-1">
                {isMk ? "Редовна вредност:" : "Original Value:"} <span className="line-through text-muted-foreground/70 font-semibold">€4,500</span>
              </div>

              <div className="mb-6">
                <div className="font-[family-name:var(--font-label)] text-[10px] uppercase text-accent font-semibold mb-0.5">
                  {isMk ? "Крајна промо цена (40% заштеда):" : "Final Price (40% OFF):"}
                </div>
                <div className="text-4xl lg:text-5xl font-[family-name:var(--font-label)] font-bold text-foreground tracking-tight">
                  €2,700
                </div>
                <div className="font-[family-name:var(--font-label)] text-[11px] text-muted-foreground mt-1">
                  {isMk ? "Еднократно плаќање" : "One-time setup payment"}
                </div>
              </div>

              <button
                type="button"
                onClick={handleClaimAllInOne}
                className="w-full btn-primary py-3 px-4 font-[family-name:var(--font-label)] text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] font-semibold"
              >
                {isMk ? "Искористи All-in-One (€2,700)" : "Claim All-in-One (€2,700)"}
              </button>
            </div>
          </div>
        </motion.div>

        {/* 3D FLIP CARDS GRID SECTION */}
        <div className="mt-12">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-[length:var(--text-h3)] leading-[1.1] font-normal text-foreground">
              {isMk ? "Услуги со 3D интерактивни картички" : "Interactive 3D Service Cards"}
            </h3>
            <span className="font-[family-name:var(--font-label)] text-[11px] text-muted-foreground uppercase flex items-center gap-1.5">
              <span className="size-1.5 rounded-full bg-accent animate-pulse" />
              {isMk ? "Кликнете за ротација 🔄" : "Click card to flip 🔄"}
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
                  className="perspective-1000 h-[33rem] w-full group cursor-pointer"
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
                        "absolute inset-0 w-full h-full backface-hidden kit-card p-6 flex flex-col justify-between border transition-colors duration-300 bg-card/90",
                        isSetupSelected
                          ? "border-accent bg-accent/5"
                          : "border-foreground/15 hover:border-foreground/40"
                      )}
                    >
                      <div>
                        {/* Header Badges */}
                        <div className="flex items-center justify-between gap-2 mb-4 pb-3 border-b border-foreground/10">
                          <span className="font-[family-name:var(--font-label)] text-[10px] tracking-wider uppercase text-foreground/80 font-semibold flex items-center gap-1.5">
                            <span className="size-1.5 rounded-full bg-accent" />
                            {isMk ? "Еднократно подесување" : "One-Time Setup"}
                          </span>

                          <button
                            type="button"
                            onClick={(e) => toggleFlip(service.id, e)}
                            className="px-2.5 py-1 font-[family-name:var(--font-label)] text-[10px] uppercase border border-foreground/20 hover:border-accent hover:text-accent bg-background/60 text-muted-foreground transition-colors flex items-center gap-1"
                            title={isMk ? "Преминај на месечна опција" : "Flip to monthly package"}
                          >
                            <span>🔄</span>
                            <span>{isMk ? "Месечно" : "Monthly"}</span>
                          </button>
                        </div>

                        {/* Title & Price */}
                        <h4 className="text-[length:var(--text-h3)] leading-[1.1] mb-2 font-normal text-foreground">
                          {title}
                        </h4>

                        <div className="flex items-baseline gap-2 mb-4">
                          <span className="text-3xl font-bold font-[family-name:var(--font-label)] text-foreground tracking-tight">
                            {isMk ? service.setupPriceLabelMk : service.setupPriceLabelEn}
                          </span>
                          {service.setupPrice !== null && (
                            <span className="font-[family-name:var(--font-label)] text-[10px] text-muted-foreground uppercase">
                              {isMk ? "еднократно" : "one-time"}
                            </span>
                          )}
                        </div>

                        {/* Meta Specs */}
                        <div className="grid grid-cols-2 gap-2 mb-4 p-2.5 bg-background/60 border border-foreground/10 font-[family-name:var(--font-label)] text-[11px]">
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
                          <p className="font-[family-name:var(--font-label)] text-[10px] text-muted-foreground/80 italic mb-4">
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
                              "w-full py-2.5 px-4 font-[family-name:var(--font-label)] text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] transition-all duration-200 border flex items-center justify-center gap-2",
                              isSetupSelected
                                ? "bg-accent text-accent-foreground border-accent font-semibold"
                                : "bg-background/80 border-foreground/20 text-foreground hover:bg-foreground hover:text-background"
                            )}
                          >
                            {isSetupSelected ? (
                              <>
                                <svg className="size-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7" />
                                </svg>
                                {isMk ? "Додадено во креатор" : "In Package Builder"}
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
                            className="w-full btn-secondary py-2.5 px-4 font-[family-name:var(--font-label)] text-[length:var(--text-label)] uppercase font-semibold"
                          >
                            {isMk ? "Побарај прилагодена понуда" : "Request Custom Quote"}
                          </button>
                        )}
                      </div>
                    </div>

                    {/* BACK FACE: MONTHLY SUBSCRIPTION PACKAGES */}
                    <div
                      className={cn(
                        "absolute inset-0 w-full h-full backface-hidden rotate-y-180 kit-card p-6 flex flex-col justify-between border transition-colors duration-300 bg-card/95",
                        isMonthlySelected
                          ? "border-accent bg-accent/5"
                          : "border-foreground/20 hover:border-foreground/40"
                      )}
                    >
                      <div>
                        {/* Header Badges */}
                        <div className="flex items-center justify-between gap-2 mb-4 pb-3 border-b border-foreground/10">
                          <span className="font-[family-name:var(--font-label)] text-[10px] tracking-wider uppercase text-accent font-semibold flex items-center gap-1.5">
                            <span className="size-1.5 rounded-full bg-accent animate-pulse" />
                            {isMk ? "Месечен пакет" : "Monthly Recurring"}
                          </span>

                          <button
                            type="button"
                            onClick={(e) => toggleFlip(service.id, e)}
                            className="px-2.5 py-1 font-[family-name:var(--font-label)] text-[10px] uppercase border border-foreground/20 hover:border-accent hover:text-accent bg-background/60 text-muted-foreground transition-colors flex items-center gap-1"
                            title={isMk ? "Преминај на еднократно подесување" : "Flip to setup card"}
                          >
                            <span>🔄</span>
                            <span>{isMk ? "Еднократно" : "Setup"}</span>
                          </button>
                        </div>

                        {/* Title & Monthly Price */}
                        <h4 className="text-[length:var(--text-h3)] leading-[1.1] mb-2 font-normal text-foreground">
                          {title}
                        </h4>

                        <div className="flex items-baseline gap-2 mb-4">
                          <span className="text-3xl font-bold font-[family-name:var(--font-label)] text-foreground tracking-tight">
                            {isMk ? service.monthlyPriceLabelMk : service.monthlyPriceLabelEn}
                          </span>
                        </div>

                        {/* Description */}
                        <p className="text-xs text-muted-foreground leading-relaxed mb-4">
                          {isMk ? service.monthlyDescMk : service.monthlyDescEn}
                        </p>

                        {/* Tier selection buttons if multi-tier */}
                        {service.monthlyTiers && service.monthlyTiers.length > 0 && (
                          <div className="mb-4 space-y-1.5">
                            <span className="font-[family-name:var(--font-label)] text-[10px] uppercase text-muted-foreground block">{isMk ? "Изберете ниво:" : "Select tier:"}</span>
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
                                      "px-2.5 py-1 font-[family-name:var(--font-label)] text-[10px] transition-all border",
                                      isMonthlySelected && currentTier === tIdx
                                        ? "bg-accent text-accent-foreground border-accent font-semibold"
                                        : "bg-background/60 border-foreground/20 text-muted-foreground hover:text-foreground"
                                    )}
                                  >
                                    {isMk ? tier.labelMk : tier.labelEn} (€{tier.price})
                                  </button>
                                );
                              })}
                            </div>
                          </div>
                        )}

                        {/* Difference Callout Note */}
                        {service.diffNoteEn && (
                          <div className="p-3 bg-background/70 border border-foreground/10 text-[11px] leading-relaxed text-muted-foreground mb-4">
                            <span className="font-[family-name:var(--font-label)] text-accent font-semibold block mb-0.5">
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
                            "w-full py-2.5 px-4 font-[family-name:var(--font-label)] text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] transition-all duration-200 border flex items-center justify-center gap-2",
                            isMonthlySelected
                              ? "bg-accent text-accent-foreground border-accent font-semibold"
                              : "bg-background/80 border-foreground/20 text-foreground hover:bg-foreground hover:text-background"
                          )}
                        >
                          {isMonthlySelected ? (
                            <>
                              <svg className="size-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7" />
                              </svg>
                              {isMk ? "Додадено во креатор" : "In Package Builder"}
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

        {/* CLIENT PACKAGE BUILDER (LIVE CONFIGURATOR) */}
        <div id="configurator" className="mt-16 kit-card p-6 lg:p-8 border border-foreground/20 relative">
          <div className="mb-6 pb-6 border-b border-foreground/15">
            <div className="flex items-center gap-2 mb-2">
              <span className="size-1.5 rounded-full bg-accent animate-pulse" />
              <p className="font-[family-name:var(--font-label)] text-[length:var(--text-label)] uppercase text-accent tracking-[var(--label-tracking)] font-semibold">
                {isMk ? "ФАЗА 2 – КРЕАТОР НА ПАКЕТ ВО РЕАЛНО ВРЕМЕ" : "STAGE 2 – LIVE PACKAGE BUILDER"}
              </p>
            </div>
            <h3 className="text-[length:var(--text-h2)] leading-[1.05] font-normal tracking-[-0.03em]">
              {isMk ? "Вашиот прилагоден пакет" : "Your Custom Package Summary"}
            </h3>
            <p className="text-xs text-muted-foreground mt-2 max-w-xl">
              {isMk 
                ? "Пресметката се ажурира во живо за да ги раздвои почетните еднократни трошоци од редовната месечна поддршка."
                : "Real-time calculation separating initial setup costs from recurring monthly subscriptions."}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Selected items breakdown */}
            <div className="lg:col-span-7 flex flex-col gap-3">
              {selectedCount === 0 ? (
                <div className="p-8 text-center border border-dashed border-foreground/20 py-12 bg-background/40">
                  <p className="text-muted-foreground font-[family-name:var(--font-label)] text-xs max-w-md mx-auto">
                    {isMk 
                      ? "Немате избрано услуги. Кликнете на копчето '+ Додај' на било која од 3D картичките погоре."
                      : "No services selected. Click '+ Add' on any 3D flip card above to build your custom package."}
                  </p>
                </div>
              ) : (
                Object.entries(selectedServices).map(([key, val]) => {
                  const serviceId = key.replace(/_(setup|monthly)$/, "");
                  const service = SERVICES_DATA.find(s => s.id === serviceId);
                  if (!service) return null;

                  const title = isMk ? service.titleMk : service.titleEn;

                  return (
                    <motion.div
                      key={key}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="p-4 bg-background/60 border border-foreground/15 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                    >
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <span className={cn("size-1.5 rounded-full", val.mode === "setup" ? "bg-accent" : "bg-foreground")} />
                          <h4 className="font-medium text-sm text-foreground">{title}</h4>
                        </div>
                        <span className="font-[family-name:var(--font-label)] text-[10px] text-muted-foreground uppercase">
                          {val.mode === "setup" 
                            ? (isMk ? "Еднократно подесување" : "One-Time Setup")
                            : (isMk ? "Месечна претплата" : "Monthly Subscription")}
                        </span>
                      </div>

                      <div className="flex items-center gap-3">
                        {/* Tier Selector if available */}
                        {val.mode === "monthly" && service.monthlyTiers && service.monthlyTiers.length > 0 && (
                          <div className="flex items-center gap-1 bg-card p-1 border border-foreground/15 font-[family-name:var(--font-label)] text-[10px]">
                            {service.monthlyTiers.map((tItem, idx) => (
                              <button
                                key={idx}
                                type="button"
                                onClick={() => updateTierInBuilder(service, "monthly", idx)}
                                className={cn(
                                  "px-2 py-0.5 transition-colors",
                                  val.tierIndex === idx
                                    ? "bg-accent text-accent-foreground font-semibold"
                                    : "text-muted-foreground hover:text-foreground"
                                )}
                              >
                                {isMk ? tItem.labelMk : tItem.labelEn}
                              </button>
                            ))}
                          </div>
                        )}

                        <span className="font-[family-name:var(--font-label)] text-sm font-bold text-foreground min-w-[70px] text-right">
                          €{val.price}{val.mode === "monthly" ? "/mo" : ""}
                        </span>

                        <button
                          type="button"
                          onClick={() => removeBuilderItem(key)}
                          className="text-muted-foreground hover:text-accent p-1 transition-colors font-[family-name:var(--font-label)] text-xs"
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

            {/* Total investment summary box */}
            <div className="lg:col-span-5">
              <div className="p-6 border border-foreground/20 bg-background/80 flex flex-col gap-4">
                <div className="flex items-center justify-between border-b border-foreground/15 pb-3">
                  <h4 className="font-normal text-sm font-[family-name:var(--font-label)] uppercase text-foreground">{isMk ? "Вкупен преглед" : "Investment Totals"}</h4>
                  <span className="font-[family-name:var(--font-label)] text-[10px] bg-accent/20 text-accent px-2 py-0.5 font-bold uppercase">
                    {selectedCount} {isMk ? "услуги" : "items"}
                  </span>
                </div>

                <div className="space-y-3">
                  {/* One-time Total */}
                  <div className="p-3.5 bg-card border border-foreground/15">
                    <p className="font-[family-name:var(--font-label)] text-[10px] uppercase text-muted-foreground mb-1">
                      {isMk ? "Вкупно еднократна инвестиција" : "Initial One-Time Investment"}
                    </p>
                    <p className="text-3xl font-bold font-[family-name:var(--font-label)] tracking-tight text-foreground">
                      €{totalOneTime.toLocaleString()}
                    </p>
                  </div>

                  {/* Monthly Total */}
                  <div className="p-3.5 bg-card border border-foreground/15">
                    <p className="font-[family-name:var(--font-label)] text-[10px] uppercase text-muted-foreground mb-1">
                      {isMk ? "Вкупно месечна претплата" : "Monthly Recurring Investment"}
                    </p>
                    <p className="text-3xl font-bold font-[family-name:var(--font-label)] tracking-tight text-foreground">
                      €{totalMonthly.toLocaleString()}<span className="text-xs font-normal text-muted-foreground"> {isMk ? "/месец" : "/month"}</span>
                    </p>
                  </div>
                </div>

                <div className="space-y-2 mt-2">
                  <button
                    type="button"
                    onClick={handleOrderCustomPackage}
                    className="w-full btn-primary py-3 px-4 font-[family-name:var(--font-label)] text-[length:var(--text-label)] uppercase font-semibold"
                  >
                    {isMk ? "Порачај прилагоден пакет" : "Order Custom Package"}
                  </button>

                  {selectedCount > 0 && (
                    <button
                      type="button"
                      onClick={resetBuilder}
                      className="w-full py-1.5 font-[family-name:var(--font-label)] text-[10px] uppercase text-muted-foreground hover:text-foreground transition-colors text-center"
                    >
                      {isMk ? "Ресетирај го изборот" : "Reset Selection"}
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PricingScopeColumns;
