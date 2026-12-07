import { Fragment, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { useLanguage } from "@/context/useLanguage";
import { useKitMotion } from "@/components/kit/kitMotion";
import { ChevronDown, ChevronUp, Check, Plus, Trash2, Sparkles, ArrowRight, ShieldCheck, Zap } from "lucide-react";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

export interface PackageItem {
  id: string;
  categoryId: string;
  titleEn: string;
  titleMk: string;
  billingType: "onetime" | "monthly";
  price: number;
  priceLabelEn: string;
  priceLabelMk: string;
  badgeEn?: string;
  badgeMk?: string;
  deliverablesEn: string[];
  deliverablesMk: string[];
  timelineEn?: string;
  timelineMk?: string;
  noteEn?: string;
  noteMk?: string;
}

export interface ServiceCategory {
  id: string;
  numberTag: string;
  titleEn: string;
  titleMk: string;
  descEn: string;
  descMk: string;
  rangeBadgeEn?: string;
  rangeBadgeMk?: string;
  packages: PackageItem[];
}

const CATEGORIES_DATA: ServiceCategory[] = [
  // 1. Web Development
  {
    id: "web_dev",
    numberTag: "01",
    titleEn: "Web Development",
    titleMk: "Веб развој",
    descEn: "High-performance custom websites, business platforms, and scalable e-commerce solutions.",
    descMk: "Прилагодени веб-страници со високи перформанси, деловни платформи и скалабилни е-трговија решенија.",
    rangeBadgeEn: "Range: €500 – €2,000+",
    rangeBadgeMk: "Опсег: €500 – €2,000+",
    packages: [
      {
        id: "web_landing",
        categoryId: "web_dev",
        titleEn: "Landing Page",
        titleMk: "Лендинг страница",
        billingType: "onetime",
        price: 500,
        priceLabelEn: "€500",
        priceLabelMk: "€500",
        badgeEn: "1 Core Page • 1-2 Weeks",
        badgeMk: "1 Клучна страница • 1-2 Недели",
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
        timelineEn: "1 – 2 Weeks",
        timelineMk: "1 – 2 Недели",
        noteEn: "Optional add-ons are available for further customization.",
        noteMk: "Достапни се дополнителни додатоци за дополнителна прилагоденост."
      },
      {
        id: "web_business",
        categoryId: "web_dev",
        titleEn: "Business Website",
        titleMk: "Бизнис веб-страница",
        billingType: "onetime",
        price: 800,
        priceLabelEn: "€800",
        priceLabelMk: "€800",
        badgeEn: "Up to 7 Pages • 2-3 Weeks",
        badgeMk: "До 7 Страници • 2-3 Недели",
        deliverablesEn: [
          "5–7 Custom structured business pages",
          "Modern brand positioning & responsive UI",
          "CMS integration & basic SEO infrastructure"
        ],
        deliverablesMk: [
          "5–7 Структурирани деловни страници",
          "Модерно брендирање и респонзивен UI",
          "CMS интеграција и основи за SEO"
        ],
        timelineEn: "2 – 3 Weeks",
        timelineMk: "2 – 3 Недели",
        noteEn: "Optional add-ons are available for further customization.",
        noteMk: "Достапни се дополнителни додатоци за дополнителна прилагоденост."
      },
      {
        id: "web_premium",
        categoryId: "web_dev",
        titleEn: "Premium Website",
        titleMk: "Премиум веб-страница",
        billingType: "onetime",
        price: 1000,
        priceLabelEn: "€1,000",
        priceLabelMk: "€1,000",
        badgeEn: "Up to 15 Pages • 3-4 Weeks",
        badgeMk: "До 15 Страници • 3-4 Недели",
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
        timelineEn: "3 – 4 Weeks",
        timelineMk: "3 – 4 Недели",
        noteEn: "Optional add-ons are available for further customization.",
        noteMk: "Достапни се дополнителни додатоци за дополнителна прилагоденост."
      },
      {
        id: "web_ecommerce",
        categoryId: "web_dev",
        titleEn: "E-Commerce Website",
        titleMk: "Е-трговија веб-продавница",
        billingType: "onetime",
        price: 2000,
        priceLabelEn: "from €2,000",
        priceLabelMk: "од €2,000",
        badgeEn: "Unlimited Products • 4-6 Weeks",
        badgeMk: "Неограничени производи • 4-6 Недели",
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
        timelineEn: "4 – 6 Weeks",
        timelineMk: "4 – 6 Недели",
        noteEn: "Optional add-ons are available for further customization.",
        noteMk: "Достапни се дополнителни додатоци за дополнителна прилагоденост."
      }
    ]
  },

  // 2. Digital Analytics and Performance
  {
    id: "digital_analytics",
    numberTag: "02",
    titleEn: "Digital Analytics and Performance",
    titleMk: "Дигитална аналитика и перформанси",
    descEn: "Custom GA4 property setup, GTM container architecture, and monthly analytics reporting.",
    descMk: "GA4 подесување, следење на конверзии, оптимизација на инки и извештаи за деловен раст.",
    packages: [
      {
        id: "ga4_setup",
        categoryId: "digital_analytics",
        titleEn: "GA4 Setup & Integration",
        titleMk: "GA4 Подесување & Интеграција",
        billingType: "onetime",
        price: 200,
        priceLabelEn: "€200",
        priceLabelMk: "€200",
        badgeEn: "One-Time Setup",
        badgeMk: "Еднократно подесување",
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
        timelineEn: "3 – 5 Days",
        timelineMk: "3 – 5 Дена"
      },
      {
        id: "analytics_management",
        categoryId: "digital_analytics",
        titleEn: "Analytics Management",
        titleMk: "Управување со аналитика",
        billingType: "monthly",
        price: 150,
        priceLabelEn: "€150 / mo",
        priceLabelMk: "€150 / мес.",
        badgeEn: "Monthly Service",
        badgeMk: "Месечна услуга",
        deliverablesEn: [
          "Monthly performance reporting & data insights",
          "Conversion funnel optimization & custom events",
          "User flow analysis & strategic recommendations"
        ],
        deliverablesMk: [
          "Месечни извештаи за перформанси и анализи",
          "Оптимизација на инки за конверзија",
          "Анализа на однесувањето на корисниците"
        ]
      }
    ]
  },

  // 3. SEO Services
  {
    id: "seo_services",
    numberTag: "03",
    titleEn: "SEO Services",
    titleMk: "SEO Услуги",
    descEn: "Comprehensive technical health audits, search engine optimization, and keyword ranking.",
    descMk: "Технички аудити, оптимизација за пребарувачи, рангирање на клучени зборови и авторитет.",
    packages: [
      {
        id: "seo_setup",
        categoryId: "seo_services",
        titleEn: "SEO Setup & Optimization",
        titleMk: "SEO Подесување & Оптимизација",
        billingType: "onetime",
        price: 200,
        priceLabelEn: "€200",
        priceLabelMk: "€200",
        badgeEn: "Initial Setup",
        badgeMk: "Почетно подесување",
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
        timelineEn: "1 Week",
        timelineMk: "1 Недела"
      },
      {
        id: "seo_management",
        categoryId: "seo_services",
        titleEn: "SEO Management",
        titleMk: "SEO Управување",
        billingType: "monthly",
        price: 300,
        priceLabelEn: "€300 / mo",
        priceLabelMk: "€300 / мес.",
        badgeEn: "Monthly Optimization",
        badgeMk: "Месечна оптимизација",
        deliverablesEn: [
          "Monthly keyword ranking tracking & reports",
          "Backlink authority building & competitor audits",
          "Content optimization & technical monitoring"
        ],
        deliverablesMk: [
          "Месечно следење на рангирањето на клучните зборови",
          "Градење авторитетни линкови и анализа на конкуренција",
          "Оптимизација на содржина и мониторинг"
        ]
      }
    ]
  },

  // 4. Google Business Profile Management
  {
    id: "gbp_management",
    numberTag: "04",
    titleEn: "Google Business Profile Management",
    titleMk: "Управување со Google Business Profile",
    descEn: "Local search presence, profile verification, Maps optimization, and review management.",
    descMk: "Локална пребарувачка видливост, верификација на профил, Google Maps и оптимизација на рецензии.",
    packages: [
      {
        id: "gbp_setup",
        categoryId: "gbp_management",
        titleEn: "Google Business Profile Setup",
        titleMk: "Google Business Profile Подесување",
        billingType: "onetime",
        price: 100,
        priceLabelEn: "€100",
        priceLabelMk: "€100",
        badgeEn: "One-Time Setup",
        badgeMk: "Еднократно подесување",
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
        timelineEn: "2 – 4 Days",
        timelineMk: "2 – 4 Дена"
      },
      {
        id: "gbp_mgmt",
        categoryId: "gbp_management",
        titleEn: "Google Business Profile Management",
        titleMk: "Google Business Profile Управување",
        billingType: "monthly",
        price: 50,
        priceLabelEn: "€50 / mo",
        priceLabelMk: "€50 / мес.",
        badgeEn: "Monthly Management",
        badgeMk: "Месечно управување",
        deliverablesEn: [
          "Review response strategy & profile maintenance",
          "Weekly updates & optimized photo posts",
          "Local search ranking optimization"
        ],
        deliverablesMk: [
          "Стратегија за одговор на рецензии и одржување",
          "Неделни објави и слики",
          "Оптимизација на локалното рангирање"
        ]
      }
    ]
  },

  // 5. CRM Management
  {
    id: "crm_management",
    numberTag: "05",
    titleEn: "CRM Management",
    titleMk: "CRM Управување",
    descEn: "Sales pipeline architecture, lead auto-assignment, and customer database segmentation.",
    descMk: "Архитектура на продажни инки, автоматизација на лидови и сегментација на клиентска база.",
    packages: [
      {
        id: "crm_setup",
        categoryId: "crm_management",
        titleEn: "CRM Setup & Automation",
        titleMk: "CRM Подесување & Автоматизација",
        billingType: "onetime",
        price: 150,
        priceLabelEn: "€150",
        priceLabelMk: "€150",
        badgeEn: "Pipeline Architecture",
        badgeMk: "Архитектура на инка",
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
        timelineEn: "3 – 5 Days",
        timelineMk: "3 – 5 Дена"
      },
      {
        id: "crm_mgmt",
        categoryId: "crm_management",
        titleEn: "CRM Ongoing Management",
        titleMk: "CRM Месечно управување",
        billingType: "monthly",
        price: 100,
        priceLabelEn: "€100 / mo",
        priceLabelMk: "€100 / мес.",
        badgeEn: "Monthly Management",
        badgeMk: "Месечно управување",
        deliverablesEn: [
          "Lead funnel tracking & conversion monitoring",
          "Email automation updates & database segmentation",
          "Integration maintenance & workflow optimization"
        ],
        deliverablesMk: [
          "Следење на продажни инки и конверзии",
          "Надградби на автоматизација и сегментација",
          "Оптимизација на работните процеси"
        ]
      }
    ]
  },

  // 6. Brand Positioning and Strategy
  {
    id: "brand_strategy",
    numberTag: "06",
    titleEn: "Brand Positioning and Strategy",
    titleMk: "Брендирање и позиционирање",
    descEn: "Strategic brand architecture, target persona mapping, positioning matrix, and messaging frameworks.",
    descMk: "Стратешко позиционирање на бренд, дефинирање пораки и архитектура за пазарен авторитет.",
    packages: [
      {
        id: "brand_positioning",
        categoryId: "brand_strategy",
        titleEn: "Brand Strategy & Positioning",
        titleMk: "Стратегија на бренд & Позиционирање",
        billingType: "onetime",
        price: 1000,
        priceLabelEn: "€1,000",
        priceLabelMk: "€1,000",
        badgeEn: "Project Package • 2-3 Weeks",
        badgeMk: "Проектен пакет • 2-3 Недели",
        deliverablesEn: [
          "Complete brand positioning & value matrix",
          "Target audience persona mapping & messaging",
          "Visual identity direction & brand guidelines"
        ],
        deliverablesMk: [
          "Комплетна матрица за позиционирање на бренд",
          "Мапирање на целна публика и пораки",
          "Визуелна насока и правила за идентитет"
        ],
        timelineEn: "2 – 3 Weeks",
        timelineMk: "2 – 3 Недели"
      }
    ]
  },

  // 7. Marketing Strategy and Planning
  {
    id: "marketing_strategy",
    numberTag: "07",
    titleEn: "Marketing Strategy and Planning",
    titleMk: "Маркетинг стратегија и планирање",
    descEn: "Strategic marketing roadmaps, campaign funnel architecture, channel selection, and growth plans.",
    descMk: "Маркетинг мапи, архитектура на кампањи, избор на канали и развојни стратегии за раст.",
    rangeBadgeEn: "Range: €900 – €1,200",
    rangeBadgeMk: "Опсег: €900 – €1,200",
    packages: [
      {
        id: "mkt_strategy",
        categoryId: "marketing_strategy",
        titleEn: "Marketing Strategy",
        titleMk: "Маркетинг стратегија",
        billingType: "onetime",
        price: 900,
        priceLabelEn: "€900",
        priceLabelMk: "€900",
        badgeEn: "Core Strategy",
        badgeMk: "Основна стратегија",
        deliverablesEn: [
          "Comprehensive marketing strategy roadmap",
          "Target channel selection & audience profiling",
          "Campaign funnel architecture & budget allocation"
        ],
        deliverablesMk: [
          "Сеопфатна стратешка мапа за маркетинг",
          "Избор на канали и профилирање на публика",
          "Архитектура на кампањи и распределба на буџет"
        ],
        timelineEn: "2 Weeks",
        timelineMk: "2 Недели"
      },
      {
        id: "mkt_growth",
        categoryId: "marketing_strategy",
        titleEn: "Marketing Growth Strategy",
        titleMk: "Маркетинг стратегија за раст",
        billingType: "onetime",
        price: 1100,
        priceLabelEn: "€900 – €1,200",
        priceLabelMk: "€900 – €1,200",
        badgeEn: "Full Scale Growth",
        badgeMk: "Комплетен раст",
        deliverablesEn: [
          "Full-scale growth marketing plan & execution framework",
          "Conversion rate optimization (CRO) architecture",
          "Omni-channel expansion roadmap & performance KPIs"
        ],
        deliverablesMk: [
          "Комплетен план за раст и рамка за изведба",
          "Оптимизација на конверзии (CRO)",
          "Мапа за проширување на канали и KPI метрики"
        ],
        timelineEn: "2 – 3 Weeks",
        timelineMk: "2 – 3 Недели"
      }
    ]
  },

  // 8. Content Strategy and Planning
  {
    id: "content_strategy",
    numberTag: "08",
    titleEn: "Content Strategy and Planning",
    titleMk: "Стратегија и планирање содржина",
    descEn: "Targeted social media graphic creation, carousel posts, and video strategy for digital authority.",
    descMk: "Таргетирана содржина за социјални мрежи, графички објави, карусели и рилс видео стратегија.",
    packages: [
      {
        id: "content_starter",
        categoryId: "content_strategy",
        titleEn: "Starter Content Plan",
        titleMk: "Стартер план за содржина",
        billingType: "monthly",
        price: 200,
        priceLabelEn: "€200 / mo",
        priceLabelMk: "€200 / мес.",
        badgeEn: "Starter Tier",
        badgeMk: "Стартер ниво",
        deliverablesEn: [
          "4 Custom graphic posts per month",
          "2 Interactive carousel posts per month",
          "Content calendar & caption copywriting"
        ],
        deliverablesMk: [
          "4 Прилагодени графички објави месечно",
          "2 Интерактивни карусел објави месечно",
          "Календар на содржини и копирајтинг"
        ],
        noteEn: "Custom video reels creation available upon request.",
        noteMk: "Дополнителна изработка на видео рилс по барање."
      },
      {
        id: "content_growth",
        categoryId: "content_strategy",
        titleEn: "Growth Content Plan",
        titleMk: "План за содржина за раст",
        billingType: "monthly",
        price: 350,
        priceLabelEn: "€350 / mo",
        priceLabelMk: "€350 / мес.",
        badgeEn: "Growth Tier",
        badgeMk: "Ниво на раст",
        deliverablesEn: [
          "8 Custom graphic posts per month",
          "4 Interactive carousel posts per month",
          "Targeted audience engagement optimization"
        ],
        deliverablesMk: [
          "8 Прилагодени графички објави месечно",
          "4 Интерактивни карусел објави месечно",
          "Оптимизација за ангажман на публиката"
        ],
        noteEn: "Custom video reels creation available upon request.",
        noteMk: "Дополнителна изработка на видео рилс по барање."
      },
      {
        id: "content_premium",
        categoryId: "content_strategy",
        titleEn: "Premium Content Plan",
        titleMk: "Премиум план за содржина",
        billingType: "monthly",
        price: 500,
        priceLabelEn: "€500 / mo",
        priceLabelMk: "€500 / мес.",
        badgeEn: "Premium Tier",
        badgeMk: "Премиум ниво",
        deliverablesEn: [
          "12 Custom graphic posts per month",
          "6 Interactive carousel posts per month",
          "Video Reels strategy & storytelling direction"
        ],
        deliverablesMk: [
          "12 Прилагодени графички објави месечно",
          "6 Интерактивни карусел објави месечно",
          "Рилс видео стратегија и креативна насока"
        ],
        noteEn: "Custom video reels creation available upon request (Basic Reels €35, Advanced Reels €50).",
        noteMk: "Дополнителна изработка на рилс (Основни €35, Напредни €50)."
      }
    ]
  },

  // 9. Website Maintenance and Support
  {
    id: "website_maintenance",
    numberTag: "09",
    titleEn: "Website Maintenance and Support",
    titleMk: "Одржување и поддршка на веб-страница",
    descEn: "Technical security updates, continuous cloud backups, uptime monitoring, and rapid content edits.",
    descMk: "Редовни безбедносни ажурирања, резервни копии во облак, 24/7 мониторинг и технички измени.",
    packages: [
      {
        id: "maint_basic",
        categoryId: "website_maintenance",
        titleEn: "Basic Maintenance",
        titleMk: "Основно одржување",
        billingType: "monthly",
        price: 50,
        priceLabelEn: "€50 / mo",
        priceLabelMk: "€50 / мес.",
        badgeEn: "Basic Care",
        badgeMk: "Основна поддршка",
        deliverablesEn: [
          "Security updates & patch monitoring",
          "Automated weekly cloud backups",
          "Uptime & server response monitoring"
        ],
        deliverablesMk: [
          "Безбедносни ажурирања и мониторинг",
          "Автоматизирани неделни бекапи во облак",
          "Следење на работата и серверски статус"
        ]
      },
      {
        id: "maint_standard",
        categoryId: "website_maintenance",
        titleEn: "Standard Maintenance",
        titleMk: "Стандардно одржување",
        billingType: "monthly",
        price: 75,
        priceLabelEn: "€75 / mo",
        priceLabelMk: "€75 / мес.",
        badgeEn: "Standard Care",
        badgeMk: "Стандардна поддршка",
        deliverablesEn: [
          "All Basic care features included",
          "Cloud backups & security monitoring",
          "Up to 2 hours of monthly content edits"
        ],
        deliverablesMk: [
          "Сите карактеристики од Основното одржување",
          "Бекапи во облак и безбедност",
          "До 2 часа месечни измени на содржината"
        ]
      },
      {
        id: "maint_advanced",
        categoryId: "website_maintenance",
        titleEn: "Advanced Maintenance",
        titleMk: "Напредно одржување",
        billingType: "monthly",
        price: 100,
        priceLabelEn: "€100 / mo",
        priceLabelMk: "€100 / мес.",
        badgeEn: "Priority Care",
        badgeMk: "Приоритетна поддршка",
        deliverablesEn: [
          "Priority technical support & 24/7 monitoring",
          "Unlimited minor content updates & tweaks",
          "Monthly speed & performance optimization"
        ],
        deliverablesMk: [
          "Приоритетна поддршка и 24/7 мониторинг",
          "Неограничени мали измени на содржина",
          "Месечна оптимизација на брзина"
        ]
      }
    ]
  }
];

export type SubscriptionOptionKey = "monthly" | "flex" | "prepaid";

type PricingScopeColumnsProps = {
  tag?: string;
  title?: string;
  description?: string;
  ariaLabel?: string;
  className?: string;
};

const PricingScopeColumns = ({
  tag = "05 / Pricing & Calculator",
  title,
  description,
  ariaLabel,
  className,
}: PricingScopeColumnsProps) => {
  const { language, t } = useLanguage();
  const isMk = language === "mk";
  const reduce = useReducedMotion() ?? false;
  const kit = useKitMotion();

  // Active Category Filter Tab ("all" or category id)
  const [activeCategory, setActiveCategory] = useState<string>("all");

  // Expandable Details State for rows (packageId -> boolean)
  const [expandedRows, setExpandedRows] = useState<Record<string, boolean>>({});

  // Custom Builder Selected Package IDs
  const [selectedPackageIds, setSelectedPackageIds] = useState<string[]>([
    "web_business",
    "ga4_setup",
    "seo_setup"
  ]);

  // Subscription Plan Selection ("monthly" = 0%, "flex" = 20%, "prepaid" = 40%)
  const [subscriptionPlan, setSubscriptionPlan] = useState<SubscriptionOptionKey>("monthly");

  const sectionTitle = title ?? t("pricing_page_title");
  const sectionDesc = description ?? t("pricing_page_subtitle");
  const words = sectionTitle.split(/\s+/);
  const labelSteps = tag ? tag.length : 0;

  const toggleRowExpanded = (id: string, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    setExpandedRows(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const togglePackageInBuilder = (id: string) => {
    setSelectedPackageIds(prev =>
      prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]
    );
  };

  const resetBuilder = () => {
    setSelectedPackageIds([]);
    setSubscriptionPlan("monthly");
  };

  // Helper map for all packages
  const allPackages = CATEGORIES_DATA.flatMap(cat => cat.packages);
  const selectedPackages = allPackages.filter(pkg => selectedPackageIds.includes(pkg.id));

  // --- CALCULATION LOGIC ---
  let totalOneTime = 0;
  let baseMonthlySubtotal = 0;

  selectedPackages.forEach(pkg => {
    if (pkg.billingType === "onetime") {
      totalOneTime += pkg.price;
    } else {
      baseMonthlySubtotal += pkg.price;
    }
  });

  let recurringDiscountRate = 0;
  if (subscriptionPlan === "flex") {
    recurringDiscountRate = 0.20;
  } else if (subscriptionPlan === "prepaid") {
    recurringDiscountRate = 0.40;
  }

  const monthlyDiscountAmount = baseMonthlySubtotal * recurringDiscountRate;
  const discountedMonthlyTotal = baseMonthlySubtotal - monthlyDiscountAmount;
  const annualSavings = monthlyDiscountAmount * 12;

  const totalDueToday = subscriptionPlan === "prepaid"
    ? totalOneTime + (discountedMonthlyTotal * 12)
    : totalOneTime + discountedMonthlyTotal;

  // Claim 40% Discount All-In-One Package Handler
  const handleClaimAllInOne = () => {
    const allInOneIds = ["brand_positioning", "web_business", "seo_setup", "mkt_strategy", "gbp_setup", "ga4_setup"];
    setSelectedPackageIds(allInOneIds);
    setSubscriptionPlan("prepaid");

    const builderElem = document.getElementById("package-builder") || document.getElementById("contact");
    if (builderElem) {
      builderElem.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleOrderCustomPackage = () => {
    const contactElem = document.getElementById("contact");
    if (contactElem) {
      contactElem.scrollIntoView({ behavior: "smooth" });
    }
  };

  const filteredCategories = CATEGORIES_DATA.filter(cat => {
    if (activeCategory === "all") return true;
    return cat.id === activeCategory;
  });

  return (
    <section
      aria-label={ariaLabel ?? sectionTitle}
      className={cn("relative py-[var(--section-space)] text-foreground", className)}
    >
      {/* Main Glass Outer Container matching site rhythm */}
      <div className="kit-glass mx-auto flex w-[var(--container)] flex-col gap-[clamp(1.5rem,3vw,3rem)] p-[1.375rem] lg:p-[clamp(2rem,3.5vw,3.5rem)]">

        {/* Section Header */}
        <div className="flex flex-col gap-4">
          {tag && (
            <motion.p
              initial={reduce ? false : { clipPath: "inset(0% 100% 0% 0%)" }}
              whileInView={{ clipPath: "inset(0% 0% 0% 0%)" }}
              viewport={{ once: true }}
              transition={{ duration: labelSteps * 0.02, ease: (t: number) => Math.ceil(t * labelSteps) / labelSteps }}
              className="self-start whitespace-nowrap font-mono text-[length:var(--text-label)] uppercase leading-[1.5] text-accent tracking-[var(--label-tracking)]"
            >
              {tag}
            </motion.p>
          )}

          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between lg:gap-[var(--gap)]">
            <div className="max-w-[42rem]">
              <h2 className="text-balance text-[length:var(--text-h2)] leading-[1.05] tracking-tight text-foreground">
                {words.map((word, i) => (
                  <Fragment key={i}>
                    <div className="-mb-[0.15em] inline-block overflow-hidden pb-[0.15em] align-bottom">
                      <motion.div
                        initial={reduce ? false : { y: "110%" }}
                        whileInView={{ y: "0%" }}
                        viewport={{ once: true }}
                        transition={{ duration: kit.base, ease: kit.ease, delay: labelSteps * 0.02 + i * 0.04 }}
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
                <p className="mt-3 text-balance text-[length:var(--text-body-lg)] leading-[1.4] text-muted-foreground">
                  {sectionDesc}
                </p>
              )}
            </div>

            {/* Price Range Highlights Badge */}
            <div className="shrink-0 p-3.5 border border-foreground/15 bg-card/40 flex flex-col items-start lg:items-end">
              <span className="font-mono text-[10px] uppercase text-muted-foreground tracking-wider">
                {isMk ? "Веб развој почетен опсег:" : "Web Development Range:"}
              </span>
              <span className="text-lg font-mono font-bold text-accent">
                €500 – €2,000+
              </span>
            </div>
          </div>

          {/* Category Filter Tabs */}
          <div className="mt-2 flex flex-wrap gap-2 pt-6 border-t border-foreground/15">
            <button
              type="button"
              onClick={() => setActiveCategory("all")}
              className={cn(
                "font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] px-3.5 py-1.5 border transition-colors cursor-pointer",
                activeCategory === "all"
                  ? "bg-accent text-accent-foreground border-accent font-semibold"
                  : "bg-card/40 border-foreground/15 text-muted-foreground hover:text-foreground hover:border-foreground/30"
              )}
            >
              {isMk ? "Сите 9 категории" : "All 9 Categories"}
            </button>
            {CATEGORIES_DATA.map(cat => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategory(cat.id)}
                className={cn(
                  "font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] px-3 py-1.5 border transition-colors flex items-center gap-1.5 cursor-pointer",
                  activeCategory === cat.id
                    ? "bg-accent text-accent-foreground border-accent font-semibold"
                    : "bg-card/40 border-foreground/15 text-muted-foreground hover:text-foreground hover:border-foreground/30"
                )}
              >
                <span className="text-[10px] text-accent">{cat.numberTag}</span>
                <span>{isMk ? cat.titleMk : cat.titleEn}</span>
              </button>
            ))}
          </div>
        </div>

        {/* 40% DISCOUNT ALL-IN-ONE COMPLETE DIGITAL PACKAGE BANNER */}
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: kit.base, ease: kit.ease }}
          className="relative border border-accent/40 bg-accent/5 p-6 lg:p-8 backdrop-blur-md"
        >
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 relative z-10">
            <div className="flex-1">
              <div className="flex flex-wrap items-center gap-2.5 mb-3">
                <span className="font-mono text-[length:var(--text-label)] uppercase text-accent font-semibold tracking-widest flex items-center gap-1.5">
                  <Sparkles className="size-3.5 text-accent" />
                  ✦ {t("allinone_title")}
                </span>
                <span className="font-mono text-[10px] uppercase px-2 py-0.5 bg-accent text-accent-foreground font-semibold">
                  {t("allinone_badge")}
                </span>
              </div>

              <h3 className="text-[length:var(--text-h3)] leading-[1.1] mb-2 font-normal text-foreground">
                {t("allinone_title")}
              </h3>

              <p className="text-[length:var(--text-body)] text-muted-foreground leading-relaxed max-w-3xl mb-4">
                {t("allinone_desc")}
              </p>

              <div className="p-3.5 border border-foreground/15 bg-card/40 font-mono text-xs text-muted-foreground">
                <p className="text-foreground font-semibold mb-1">{t("allinone_includes")}</p>
                <p className="text-[11px] text-muted-foreground/80">{t("allinone_excludes_note")}</p>
              </div>
            </div>

            <div className="shrink-0 flex flex-col items-start lg:items-end gap-3 p-5 border border-accent/30 bg-card/60">
              <div className="flex flex-col items-start lg:items-end">
                <span className="font-mono text-xs text-muted-foreground line-through">
                  {t("allinone_original")} €3,200
                </span>
                <span className="font-mono text-2xl lg:text-3xl font-bold text-accent">
                  €1,920
                </span>
                <span className="font-mono text-[10px] uppercase text-emerald-400 font-semibold mt-0.5">
                  ✦ {isMk ? "Заштеда од €1,280 (40% Попуст)" : "Save €1,280 (40% OFF)"}
                </span>
              </div>

              <button
                type="button"
                onClick={handleClaimAllInOne}
                className="btn-primary group w-full lg:w-auto"
              >
                <span className="btn-label flex items-center gap-2">
                  <span>{t("allinone_claim_btn")}</span>
                  <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-1" />
                </span>
              </button>
            </div>
          </div>
        </motion.div>

        {/* STRUCTURED LIST OF THE 9 SERVICE CATEGORIES */}
        <div className="flex flex-col gap-10">
          {filteredCategories.map((category) => (
            <motion.div
              key={category.id}
              initial={reduce ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: kit.base, ease: kit.ease }}
              className="flex flex-col gap-4 border-b border-foreground/15 pb-8 last:border-b-0"
            >
              {/* Category Header */}
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-2 pb-2">
                <div>
                  <div className="flex items-center gap-2 mb-1 font-mono text-[length:var(--text-label)] uppercase text-accent font-semibold tracking-widest">
                    <span>{category.numberTag}</span>
                    <span>/</span>
                    <span>WEBNEX SERVICE</span>
                  </div>
                  <h3 className="text-[length:var(--text-h2)] font-normal text-foreground">
                    {isMk ? category.titleMk : category.titleEn}
                  </h3>
                  <p className="text-[length:var(--text-body)] text-muted-foreground mt-1 max-w-3xl">
                    {isMk ? category.descMk : category.descEn}
                  </p>
                </div>

                {category.rangeBadgeEn && (
                  <div className="shrink-0 font-mono text-[length:var(--text-label)] font-semibold uppercase px-3 py-1 bg-accent/10 border border-accent/30 text-accent self-start md:self-auto">
                    {isMk ? category.rangeBadgeMk : category.rangeBadgeEn}
                  </div>
                )}
              </div>

              {/* Package Rows */}
              <div className="flex flex-col gap-3 mt-2">
                {category.packages.map((pkg) => {
                  const isExpanded = !!expandedRows[pkg.id];
                  const isInBuilder = selectedPackageIds.includes(pkg.id);

                  return (
                    <div
                      key={pkg.id}
                      className={cn(
                        "relative border transition-colors border-foreground/15",
                        isInBuilder
                          ? "bg-accent/10 border-accent/60"
                          : "bg-card/40 hover:border-foreground/30"
                      )}
                    >
                      {/* Main Aligned Row Content */}
                      <div className="p-4 sm:p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">

                        {/* Left: Title & Badges */}
                        <div className="flex-1 min-w-0">
                          <div className="flex flex-wrap items-center gap-2 mb-1.5">
                            <span className="text-base sm:text-lg font-medium text-foreground tracking-tight">
                              {isMk ? pkg.titleMk : pkg.titleEn}
                            </span>
                            <span
                              className={cn(
                                "font-mono text-[10px] uppercase font-semibold px-2 py-0.5 border",
                                pkg.billingType === "onetime"
                                  ? "bg-foreground/5 border-foreground/15 text-muted-foreground"
                                  : "bg-blue-500/10 border-blue-500/30 text-blue-400"
                              )}
                            >
                              {pkg.billingType === "onetime" ? t("type_onetime") : t("type_monthly")}
                            </span>

                            {(pkg.badgeEn || pkg.badgeMk) && (
                              <span className="font-mono text-[10px] uppercase px-2 py-0.5 bg-accent/10 border border-accent/20 text-accent font-semibold">
                                {isMk ? pkg.badgeMk : pkg.badgeEn}
                              </span>
                            )}
                          </div>

                          <div className="flex flex-wrap items-center gap-3 text-xs text-muted-foreground font-sans">
                            {pkg.timelineEn && (
                              <span className="font-mono text-[11px] text-foreground/80 flex items-center gap-1">
                                ⏱ {isMk ? pkg.timelineMk : pkg.timelineEn}
                              </span>
                            )}
                            <button
                              type="button"
                              onClick={(e) => toggleRowExpanded(pkg.id, e)}
                              className="inline-flex items-center gap-1 font-mono text-[11px] text-accent hover:underline cursor-pointer"
                            >
                              <span>{isExpanded ? t("hide_deliverables") : t("view_deliverables")}</span>
                              {isExpanded ? <ChevronUp className="size-3.5" /> : <ChevronDown className="size-3.5" />}
                            </button>
                          </div>
                        </div>

                        {/* Right: Price & Builder Toggle Button */}
                        <div className="shrink-0 flex items-center justify-between md:justify-end gap-4 border-t md:border-t-0 border-foreground/15 pt-3 md:pt-0">
                          <div className="flex flex-col items-start md:items-end font-mono">
                            <span className="text-lg sm:text-xl font-bold text-foreground">
                              {isMk ? pkg.priceLabelMk : pkg.priceLabelEn}
                            </span>
                            <span className="text-[10px] uppercase text-muted-foreground font-semibold">
                              {pkg.billingType === "onetime" ? t("type_onetime") : t("per_month")}
                            </span>
                          </div>

                          <button
                            type="button"
                            onClick={() => togglePackageInBuilder(pkg.id)}
                            className={cn(
                              "inline-flex items-center justify-center gap-1.5 px-4 py-2 font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] font-semibold transition-colors cursor-pointer border",
                              isInBuilder
                                ? "bg-emerald-600 text-white border-emerald-500 hover:bg-emerald-700"
                                : "btn-primary"
                            )}
                          >
                            {isInBuilder ? (
                              <>
                                <Check className="size-3.5" />
                                <span>{t("btn_in_builder")}</span>
                              </>
                            ) : (
                              <>
                                <Plus className="size-3.5" />
                                <span>{t("btn_add_to_builder")}</span>
                              </>
                            )}
                          </button>
                        </div>

                      </div>

                      {/* Expandable Accordion Panel for Deliverables & Details */}
                      <AnimatePresence>
                        {isExpanded && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.3, ease: [0.19, 1, 0.22, 1] }}
                            className="border-t border-foreground/15 bg-foreground/5 p-4 sm:p-5"
                          >
                            <h4 className="font-mono text-xs uppercase text-accent font-semibold tracking-wider mb-2.5 flex items-center gap-1.5">
                              <ShieldCheck className="size-4" />
                              {isMk ? "Вклучени испораки и фази:" : "Included Deliverables & Scope:"}
                            </h4>

                            <ul className="grid grid-cols-1 md:grid-cols-2 gap-2 text-xs sm:text-sm text-foreground/90 font-sans mb-3">
                              {(isMk ? pkg.deliverablesMk : pkg.deliverablesEn).map((item, idx) => (
                                <li key={idx} className="flex items-start gap-2">
                                  <span className="text-accent font-bold shrink-0 mt-0.5">•</span>
                                  <span>{item}</span>
                                </li>
                              ))}
                            </ul>

                            {(pkg.noteEn || pkg.noteMk) && (
                              <p className="mt-2 font-mono text-[11px] text-muted-foreground border-t border-foreground/10 pt-2">
                                ℹ️ {isMk ? pkg.noteMk : pkg.noteEn}
                              </p>
                            )}
                          </motion.div>
                        )}
                      </AnimatePresence>

                    </div>
                  );
                })}
              </div>

            </motion.div>
          ))}
        </div>

        {/* REFINED CUSTOM PACKAGE BUILDER & LIVE CALCULATOR */}
        <div id="package-builder" className="mt-8 pt-8 border-t border-foreground/15 relative z-10">
          <div className="flex flex-col gap-6 p-6 lg:p-8 border border-accent/40 bg-card/60 backdrop-blur-md relative overflow-hidden">
            
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-foreground/15">
              <div>
                <span className="font-mono text-[length:var(--text-label)] uppercase text-accent font-semibold tracking-widest flex items-center gap-1.5 mb-1">
                  <Zap className="size-3.5 fill-accent" />
                  ✦ {t("stage2_title")}
                </span>
                <h3 className="text-[length:var(--text-h2)] font-normal text-foreground">
                  {isMk ? "Креатор на пакет по ваша мерка" : "Custom Package Calculator"}
                </h3>
                <p className="text-xs sm:text-sm text-muted-foreground mt-1">
                  {t("stage2_subtitle")}
                </p>
              </div>

              <button
                type="button"
                onClick={resetBuilder}
                className="self-start md:self-auto font-mono text-xs text-muted-foreground hover:text-accent flex items-center gap-1 px-3 py-1.5 border border-foreground/15 hover:border-accent/40 transition-colors cursor-pointer"
              >
                <Trash2 className="size-3.5" />
                <span>{t("builder_reset_btn")}</span>
              </button>
            </div>

            {/* Selected Items List */}
            <div>
              <h4 className="font-mono text-xs uppercase text-muted-foreground font-semibold tracking-wider mb-3">
                {t("builder_selected_items")} ({selectedPackages.length})
              </h4>

              {selectedPackages.length === 0 ? (
                <div className="p-6 border border-dashed border-foreground/15 bg-foreground/[0.02] text-center text-xs text-muted-foreground font-mono">
                  {t("builder_empty_msg")}
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2.5">
                  {selectedPackages.map((pkg) => (
                    <div
                      key={pkg.id}
                      className="flex items-center justify-between p-3 border border-foreground/15 bg-card/40 backdrop-blur-md font-mono text-xs text-foreground"
                    >
                      <div className="flex flex-col min-w-0 mr-2">
                        <span className="font-bold truncate">{isMk ? pkg.titleMk : pkg.titleEn}</span>
                        <span className="text-[10px] text-muted-foreground">
                          {pkg.billingType === "onetime" ? t("type_onetime") : t("type_monthly")} • {isMk ? pkg.priceLabelMk : pkg.priceLabelEn}
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => togglePackageInBuilder(pkg.id)}
                        className="text-muted-foreground hover:text-accent p-1 cursor-pointer transition-colors"
                        aria-label="Remove item"
                      >
                        <Trash2 className="size-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Subscription Plan Selector (0%, 20%, 40% Discounts) */}
            <div className="p-5 border border-foreground/15 bg-card/40">
              <h4 className="font-mono text-xs uppercase text-accent font-semibold tracking-wider mb-2">
                {isMk ? "Изберете модел на месечна претплата:" : "Select Monthly Subscription Plan:"}
              </h4>
              <p className="text-xs text-muted-foreground mb-4 font-sans">
                {isMk
                  ? "Применете годишен попуст за сите избрани месечни претплати во вашиот пакет."
                  : "Apply annual flex (20%) or annual prepaid (40%) discounts to all eligible monthly subscription services."}
              </p>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                {/* Monthly Regular */}
                <button
                  type="button"
                  onClick={() => setSubscriptionPlan("monthly")}
                  className={cn(
                    "p-4 border text-left transition-colors font-mono cursor-pointer relative",
                    subscriptionPlan === "monthly"
                      ? "border-accent bg-accent/10"
                      : "border-foreground/15 bg-card/20 hover:border-foreground/30"
                  )}
                >
                  <div className="font-bold text-xs text-foreground mb-1">{t("sub_monthly")}</div>
                  <div className="text-[11px] text-muted-foreground font-sans">
                    {isMk ? "Редовна месечна цена, без годишна обврска." : "Standard price, no long-term commitment."}
                  </div>
                </button>

                {/* Annual Flex */}
                <button
                  type="button"
                  onClick={() => setSubscriptionPlan("flex")}
                  className={cn(
                    "p-4 border text-left transition-colors font-mono cursor-pointer relative",
                    subscriptionPlan === "flex"
                      ? "border-accent bg-accent/10"
                      : "border-foreground/15 bg-card/20 hover:border-foreground/30"
                  )}
                >
                  <span className="absolute -top-2.5 right-3 font-mono text-[9px] uppercase px-2 py-0.5 bg-accent text-accent-foreground font-semibold">
                    -20% POPUST
                  </span>
                  <div className="font-bold text-xs text-foreground mb-1">{t("sub_flex")}</div>
                  <div className="text-[11px] text-muted-foreground font-sans">
                    {t("sub_flex_desc")}
                  </div>
                </button>

                {/* Annual Prepaid */}
                <button
                  type="button"
                  onClick={() => setSubscriptionPlan("prepaid")}
                  className={cn(
                    "p-4 border text-left transition-colors font-mono cursor-pointer relative",
                    subscriptionPlan === "prepaid"
                      ? "border-accent bg-accent/10"
                      : "border-foreground/15 bg-card/20 hover:border-foreground/30"
                  )}
                >
                  <span className="absolute -top-2.5 right-3 font-mono text-[9px] uppercase px-2 py-0.5 bg-emerald-500 text-white font-semibold">
                    -40% MAX POPUST
                  </span>
                  <div className="font-bold text-xs text-foreground mb-1">{t("sub_prepaid")}</div>
                  <div className="text-[11px] text-muted-foreground font-sans">
                    {t("sub_prepaid_desc")}
                  </div>
                </button>
              </div>
            </div>

            {/* LIVE TOTALS BREAKDOWN */}
            <div className="p-6 border border-foreground/15 bg-card/60 font-mono flex flex-col md:flex-row md:items-center justify-between gap-6">
              
              <div className="flex flex-col gap-2">
                <div className="flex items-center justify-between gap-6 text-xs text-muted-foreground">
                  <span>{t("builder_onetime_total")}</span>
                  <span className="font-bold text-foreground">€{totalOneTime}</span>
                </div>

                <div className="flex items-center justify-between gap-6 text-xs text-muted-foreground">
                  <span>{t("builder_monthly_total")}</span>
                  <div className="flex items-center gap-2">
                    {recurringDiscountRate > 0 && (
                      <span className="line-through text-muted-foreground/60 text-[11px]">€{baseMonthlySubtotal}</span>
                    )}
                    <span className="font-bold text-foreground">
                      €{Math.round(discountedMonthlyTotal)} {t("per_month")}
                    </span>
                  </div>
                </div>

                {recurringDiscountRate > 0 && (
                  <div className="flex items-center justify-between gap-6 text-xs text-emerald-400 font-semibold">
                    <span>{t("builder_savings")}</span>
                    <span>€{Math.round(annualSavings)} / {isMk ? "година" : "yr"}</span>
                  </div>
                )}
              </div>

              {/* Total Due Today & Order CTA */}
              <div className="flex flex-col items-start md:items-end gap-3 pt-4 md:pt-0 border-t md:border-t-0 border-foreground/15">
                <div className="flex flex-col items-start md:items-end">
                  <span className="text-[10px] uppercase text-muted-foreground font-semibold">
                    {t("builder_due_today")}
                  </span>
                  <span className="text-3xl font-bold text-accent">
                    €{Math.round(totalDueToday)}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={handleOrderCustomPackage}
                  className="btn-primary group w-full md:w-auto"
                >
                  <span className="btn-label flex items-center gap-2">
                    <span>{t("builder_order_btn")}</span>
                    <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-1" />
                  </span>
                </button>
              </div>

            </div>

          </div>
        </div>

      </div>
    </section>
  );
};

export default PricingScopeColumns;
