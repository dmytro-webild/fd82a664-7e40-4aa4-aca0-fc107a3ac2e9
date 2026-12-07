import { Fragment, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { useLanguage } from "@/context/useLanguage";
import { useKitMotion } from "@/components/kit/kitMotion";
import { ChevronDown, ChevronUp, Check, Plus, Trash2, Sparkles, ArrowRight, ShieldCheck, Zap, RefreshCw } from "lucide-react";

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
  summaryEn: string;
  summaryMk: string;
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
        summaryEn: "A high-converting, single-page website designed to showcase your main offer and generate instant leads.",
        summaryMk: "Веб-страница со висока конверзија дизајнирана да го истакне вашиот главен производ и да генерира лидови.",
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
        summaryEn: "A complete multi-page corporate website that establishes your digital authority and presents all services clearly.",
        summaryMk: "Комплетна корпоративна веб-страница што го гради вашиот дигитален авторитет и ги презентира сите услуги.",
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
        summaryEn: "An immersive digital experience with custom interactive animations, 3D elements, and signature visual art direction.",
        summaryMk: "Имерзивно дигитално искуство со интерактивни 3D анимации, премиум дизајн и супериорни перформанси.",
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
        summaryEn: "A robust online store with secure payment gateway integration, product catalog management, and conversion checkout.",
        summaryMk: "Моќна онлајн продавница со безбедно плаќање, каталог на производи и брза наплата.",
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
      },
      {
        id: "web_addon_custom",
        categoryId: "web_dev",
        titleEn: "Custom Features & Add-ons",
        titleMk: "Прилагодени функции и додатоци",
        billingType: "onetime",
        price: 0,
        priceLabelEn: "Upon Request",
        priceLabelMk: "По барање",
        badgeEn: "Optional Add-on",
        badgeMk: "Опционен додаток",
        summaryEn: "Additional features and custom functionality are available upon request at an individually agreed price.",
        summaryMk: "Дополнителни функции и прилагодена функционалност се достапни на барање по поединечно договорена цена.",
        deliverablesEn: [
          "Custom feature scoping & technical architecture",
          "Individually agreed project pricing & milestones",
          "Dedicated integration, testing & ongoing support"
        ],
        deliverablesMk: [
          "Дефинирање на прилагодени функции и архитектура",
          "Поединечно договорена цена и временска рамка",
          "Посветена интеграција, тестирање и поддршка"
        ]
      }
    ]
  },

  // 2. Digital Analytics and Performance
  {
    id: "digital_analytics",
    numberTag: "02",
    titleEn: "Digital Analytics and Performance",
    titleMk: "Дигитална аналитика и перформанси",
    descEn: "Custom GA4 property setup, event tracking, conversion measurement, and monthly growth reporting.",
    descMk: "GA4 подесување, следење на конверзии, оптимизација на инки и извештаи за деловен раст.",
    packages: [
      {
        id: "ga4_setup",
        categoryId: "digital_analytics",
        titleEn: "Analytics Setup",
        titleMk: "Аналитика Подесување",
        billingType: "onetime",
        price: 150,
        priceLabelEn: "€150",
        priceLabelMk: "€150",
        badgeEn: "One-Time Setup",
        badgeMk: "Еднократно подесување",
        summaryEn: "Complete GA4, Tag Manager, and event conversion setup to accurately track visitor activity and lead goals.",
        summaryMk: "Комплетна конфигурација на GA4, Tag Manager и следење на конверзии за прецизни метрики.",
        deliverablesEn: [
          "Custom GA4 property setup & GTM container",
          "Key event conversion tracking & goal setup",
          "Custom measurement & analytics verification"
        ],
        deliverablesMk: [
          "Прилагодено GA4 подесување и GTM контејнер",
          "Следење на клучни конверзии и цели",
          "Верификација на мерење и метрики"
        ],
        timelineEn: "3 – 5 Days",
        timelineMk: "3 – 5 Дена"
      },
      {
        id: "analytics_basic",
        categoryId: "digital_analytics",
        titleEn: "Basic Analytics",
        titleMk: "Основна Аналитика",
        billingType: "monthly",
        price: 100,
        priceLabelEn: "€100 / mo",
        priceLabelMk: "€100 / мес.",
        badgeEn: "Monthly Monitoring",
        badgeMk: "Месечен мониторинг",
        summaryEn: "Essential monthly reports tracking visitor traffic, top-performing pages, and key recommendations.",
        summaryMk: "Основни месечни извештаи за сообраќајот, најпосетените страници и клучни препораки.",
        deliverablesEn: [
          "Monthly traffic, visitors & top pages tracking",
          "Performance breakdown & monthly reports",
          "Actionable traffic improvement recommendations"
        ],
        deliverablesMk: [
          "Следење на сообраќај, посетители и најпосетени страници",
          "Месечни извештаи за перформанси",
          "Практични препораки за подобрување"
        ]
      },
      {
        id: "analytics_growth",
        categoryId: "digital_analytics",
        titleEn: "Growth Analytics",
        titleMk: "Аналитика за Раст",
        billingType: "monthly",
        price: 200,
        priceLabelEn: "€200 / mo",
        priceLabelMk: "€200 / мес.",
        badgeEn: "Growth Tier",
        badgeMk: "Ниво на раст",
        summaryEn: "Includes Basic features plus conversion funnel tracking, user behavior analysis, traffic source breakdown, and strategic guidance.",
        summaryMk: "Ги вклучува сите основни карактеристики плус следење на конверзии, однесување на корисници и стратешки препораки.",
        deliverablesEn: [
          "Includes all Basic Analytics features",
          "Conversion funnel & user behavior analysis",
          "Traffic sources, landing pages & social channel reporting",
          "Strategic growth recommendations & funnel optimization"
        ],
        deliverablesMk: [
          "Ги вклучува сите карактеристики од Основна Аналитика",
          "Анализа на инки за конверзија и однесување на корисници",
          "Извештаи за извори на сообраќај, страници и социјални канали",
          "Стратешки препораки за остварување раст"
        ]
      },
      {
        id: "analytics_advanced",
        categoryId: "digital_analytics",
        titleEn: "Advanced Analytics",
        titleMk: "Напредна Аналитика",
        billingType: "monthly",
        price: 350,
        priceLabelEn: "€350 / mo",
        priceLabelMk: "€350 / мес.",
        badgeEn: "Enterprise Tier",
        badgeMk: "Премиум ниво",
        summaryEn: "Includes Growth features plus e-commerce tracking, full customer journey mapping, campaign performance, custom dashboards, and competitor insights.",
        summaryMk: "Ги вклучува сите карактеристики од Раст плус е-трговија, патување на купувачот, сопствени контролни табли и увиди.",
        deliverablesEn: [
          "Includes all Growth Analytics features",
          "E-commerce revenue & customer journey mapping",
          "Campaign performance & attribution tracking",
          "Custom interactive dashboards & competitor insights"
        ],
        deliverablesMk: [
          "Ги вклучува сите карактеристики од Аналитика за Раст",
          "Приходи од е-трговија и мапирање на купувачот",
          "Следење на перформанси на кампањи и атрибуција",
          "Интерактивни контролни табли и анализа на конкуренција"
        ]
      }
    ]
  },

  // 3. SEO Services (WEBNEX-built websites only)
  {
    id: "seo_services",
    numberTag: "03",
    titleEn: "SEO Management (WEBNEX-built websites only)",
    titleMk: "SEO Управување (само за WEBNEX веб-страници)",
    descEn: "Search engine optimization and organic performance monitoring tailored exclusively for WEBNEX-built websites.",
    descMk: "Оптимизација за пребарувачи и мониторинг на органски раст ексклузивно за веб-страници изработени од WEBNEX.",
    packages: [
      {
        id: "seo_setup",
        categoryId: "seo_services",
        titleEn: "SEO Setup",
        titleMk: "SEO Подесување",
        billingType: "onetime",
        price: 150,
        priceLabelEn: "€150",
        priceLabelMk: "€150",
        badgeEn: "One-Time Setup",
        badgeMk: "Еднократно подесување",
        summaryEn: "Initial technical SEO setup, site indexing, Search Console configuration, and baseline keyword setup for your website.",
        summaryMk: "Почетно техничко SEO подесување, индексирање, Search Console конфигурација и поставеност на клучни зборови.",
        deliverablesEn: [
          "Google Search Console & sitemap submission",
          "Initial technical SEO audit & site indexing",
          "Meta tag structure & baseline keyword setup"
        ],
        deliverablesMk: [
          "Google Search Console и поднесување sitemap",
          "Почетна техничка SEO анализа и индексирање",
          "Мета тагови и основно подесување на клучни зборови"
        ],
        timelineEn: "3 – 5 Days",
        timelineMk: "3 – 5 Дена"
      },
      {
        id: "seo_essentials",
        categoryId: "seo_services",
        titleEn: "Essentials",
        titleMk: "Есенцијален план",
        billingType: "monthly",
        price: 150,
        priceLabelEn: "€150 / mo",
        priceLabelMk: "€150 / мес.",
        badgeEn: "Core Search Setup",
        badgeMk: "Основно рангирање",
        summaryEn: "Essential search engine optimization covering target keyword research and on-page technical fixes for steady visibility.",
        summaryMk: "Основна оптимизација за пребарувачи со фокус на истражување клучни зборови и он-пејџ подобрувања.",
        deliverablesEn: [
          "Target keyword research & mapping (up to 10 core keywords)",
          "On-page optimization (headings, meta titles & descriptions)",
          "Technical health checks & monthly rank monitoring"
        ],
        deliverablesMk: [
          "Истражување на клучни зборови (до 10 клучни зборови)",
          "On-page оптимизација (наслови, мета тагови и опис)",
          "Технички проверки и месечно следење на рангот"
        ]
      },
      {
        id: "seo_growth",
        categoryId: "seo_services",
        titleEn: "Growth",
        titleMk: "План за Раст",
        billingType: "monthly",
        price: 300,
        priceLabelEn: "€300 / mo",
        priceLabelMk: "€300 / мес.",
        badgeEn: "Broader Reach",
        badgeMk: "Поширок досег",
        summaryEn: "Expanded keyword targeting, continuous content optimization, and active organic performance monitoring.",
        summaryMk: "Проширено таргетирање клучни зборови, континуирана оптимизација на содржина и следење на органскиот раст.",
        deliverablesEn: [
          "Broader keyword targeting (up to 25 keywords)",
          "Ongoing content optimization & page structure refinement",
          "Organic performance monitoring & traffic analytics reports"
        ],
        deliverablesMk: [
          "Пошироко таргетирање на клучни зборови (до 25 клучни зборови)",
          "Континуирана оптимизација на содржина и структура",
          "Мониторинг на органскиот раст и извештаи за сообраќај"
        ]
      },
      {
        id: "seo_authority",
        categoryId: "seo_services",
        titleEn: "Authority",
        titleMk: "Авторитет",
        billingType: "monthly",
        price: 500,
        priceLabelEn: "€500 / mo",
        priceLabelMk: "€500 / мес.",
        badgeEn: "Maximum Authority",
        badgeMk: "Максимален авторитет",
        summaryEn: "Advanced technical SEO, competitor search analysis, content expansion, and link building for top domain authority.",
        summaryMk: "Напредно техничко SEO, анализа на конкуренција, проширување содржина и градење линкови за пазарен авторитет.",
        deliverablesEn: [
          "Advanced keyword targeting (up to 50 keywords)",
          "Advanced technical SEO & priority infrastructure optimization",
          "Competitor search strategy analysis & high-authority link building"
        ],
        deliverablesMk: [
          "Напредно таргетирање клучни зборови (до 50 клучни зборови)",
          "Напредно техничко SEO и приоритетна оптимизација",
          "Анализа на конкуренција и градење авторитетни линкови"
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
    descEn: "Local search presence, profile verification, Maps optimization, and active review management.",
    descMk: "Локална пребарувачка видливост, верификација на профил, Google Maps и оптимизација на рецензии.",
    packages: [
      {
        id: "gbp_setup",
        categoryId: "gbp_management",
        titleEn: "Setup & Optimisation",
        titleMk: "Подесување & Оптимизација",
        billingType: "onetime",
        price: 150,
        priceLabelEn: "€150",
        priceLabelMk: "€150",
        badgeEn: "One-Time Setup",
        badgeMk: "Еднократно подесување",
        summaryEn: "Complete profile creation, category optimization, business description, contacts, photo uploads, services, and direct review link setup.",
        summaryMk: "Креирање на профил, категории, опис, контакти, галерија слики, услуги и директен линк за рецензии.",
        deliverablesEn: [
          "Profile creation & strategic category setup",
          "Optimized business description, contacts & photos",
          "Service listing creation & direct review collection link"
        ],
        deliverablesMk: [
          "Креирање на профил и стратешки категории",
          "Оптимизиран опис, контакти и галерија слики",
          "Креирање список на услуги и линк за рецензии"
        ],
        timelineEn: "2 – 4 Days",
        timelineMk: "2 – 4 Дена"
      },
      {
        id: "gbp_basic",
        categoryId: "gbp_management",
        titleEn: "Basic Presence",
        titleMk: "Основно Присуство",
        billingType: "monthly",
        price: 50,
        priceLabelEn: "€50 / mo",
        priceLabelMk: "€50 / мес.",
        badgeEn: "Essential Support",
        badgeMk: "Основно одржување",
        summaryEn: "Continuous profile maintenance, accurate business detail verification, and regular information updates.",
        summaryMk: "Континуирано одржување на профилот, точни информации и редовни ажурирања.",
        deliverablesEn: [
          "Ongoing profile maintenance & hour updates",
          "Information accuracy & location data verification",
          "Regular contact & service status updates"
        ],
        deliverablesMk: [
          "Континуирано одржување и ажурирање на работно време",
          "Верификација на адреса и податоци за контакт",
          "Редовно опремување со точни деловни информации"
        ]
      },
      {
        id: "gbp_growth",
        categoryId: "gbp_management",
        titleEn: "Growth Management",
        titleMk: "Управување за Раст",
        billingType: "monthly",
        price: 100,
        priceLabelEn: "€100 / mo",
        priceLabelMk: "€100 / мес.",
        badgeEn: "Active Visibility",
        badgeMk: "Активна видливост",
        summaryEn: "Active local optimization, regular Google posts, customer review response management, and local search visibility tracking.",
        summaryMk: "Проактивна оптимизација, неделни објави, одговори на рецензии и следење на локалното рангирање.",
        deliverablesEn: [
          "Weekly optimized Google profile posts & updates",
          "Customer review monitoring & response management",
          "Local visibility tracking & search position reporting"
        ],
        deliverablesMk: [
          "Неделни оптимизирани објави и слики на профилот",
          "Мониторинг на рецензии и професионални одговори",
          "Следење на локалната видливост и позиција"
        ]
      },
      {
        id: "gbp_premium",
        categoryId: "gbp_management",
        titleEn: "Premium Visibility",
        titleMk: "Премиум Видливост",
        billingType: "monthly",
        price: 150,
        priceLabelEn: "€150 / mo",
        priceLabelMk: "€150 / мес.",
        badgeEn: "Premium Tier",
        badgeMk: "Премиум ниво",
        summaryEn: "Custom strategic visibility plan covering multi-location management, geo-grid tracking, and active local reputation campaigns.",
        summaryMk: "Прилагодена стратегија за управување со повеќе локации, гео-мрежно следење и локална репутација.",
        deliverablesEn: [
          "Multi-location profile architecture & verification",
          "Geo-grid local rank measurement & heatmaps",
          "Targeted review acquisition campaigns & strategic consulting"
        ],
        deliverablesMk: [
          "Архитектура и верификација за повеќе локации",
          "Гео-мрежно следење на рангот и мапи",
          "Активни кампањи за рецензии и советување"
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
    descEn: "Sales pipeline architecture, lead automation, customer database segmentation, and workflow optimization.",
    descMk: "Архитектура на продажни инки, автоматизација на лидови и сегментација на клиентска база.",
    packages: [
      {
        id: "crm_basic_setup",
        categoryId: "crm_management",
        titleEn: "Basic CRM Setup & Automation",
        titleMk: "Основно CRM Подесување & Автоматизација",
        billingType: "onetime",
        price: 150,
        priceLabelEn: "€150",
        priceLabelMk: "€150",
        badgeEn: "One-Time Setup",
        badgeMk: "Еднократно подесување",
        summaryEn: "Initial lead pipeline setup, web form integration, lead auto-assignment, and automated welcome notifications.",
        summaryMk: "Основно подесување на продажна инка, поврзување веб форми и автоматско доделување на лидови.",
        deliverablesEn: [
          "Lead pipeline architecture & stage setup",
          "Website form integration & lead capture",
          "Initial automated welcome email triggers"
        ],
        deliverablesMk: [
          "Архитектура на продажни инки и фази",
          "Интеграција со веб форми и собирање лидови",
          "Автоматизирани имејл известувања"
        ],
        timelineEn: "3 – 5 Days",
        timelineMk: "3 – 5 Дена"
      },
      {
        id: "crm_advanced_setup",
        categoryId: "crm_management",
        titleEn: "Advanced CRM Setup",
        titleMk: "Напредно CRM Подесување",
        billingType: "onetime",
        price: 300,
        priceLabelEn: "€300",
        priceLabelMk: "€300",
        badgeEn: "Full Architecture",
        badgeMk: "Комплетна архитектура",
        summaryEn: "Custom multi-pipeline architecture, custom deal stages, advanced contact fields, and multi-channel lead routing.",
        summaryMk: "Прилагодена архитектура за повеќе продажни инки, напредни полиња за контакти и автоматизирано рутирање.",
        deliverablesEn: [
          "Multi-pipeline deal architecture & stages",
          "Custom contact fields, tags & segmentation",
          "Multi-channel lead routing & integration"
        ],
        deliverablesMk: [
          "Архитектура со повеќе продажни инки",
          "Прилагодени полиња, ознаки и сегментација",
          "Мули-канално рутирање на лидови"
        ],
        timelineEn: "1 Week",
        timelineMk: "1 Недела"
      },
      {
        id: "crm_training",
        categoryId: "crm_management",
        titleEn: "CRM Training for Employees",
        titleMk: "CRM Обука за Вработени",
        billingType: "onetime",
        price: 75,
        priceLabelEn: "€75",
        priceLabelMk: "€75",
        badgeEn: "Team Onboarding",
        badgeMk: "Обука за тим",
        summaryEn: "Interactive employee training session covering lead management, pipeline updates, contact tagging, and daily CRM workflows.",
        summaryMk: "Интерактивна обука за вработени за ракување со лидови, ажурирање на продажни фази и секојдневни процеси.",
        deliverablesEn: [
          "Live team training session & system walkthrough",
          "Best practice CRM operational guidelines",
          "Q&A session & user reference material"
        ],
        deliverablesMk: [
          "Обука во живо за тимот и упатства за работа",
          "Водич за најдобри практики во CRM",
          "Сесија за прашања и одговори"
        ]
      },
      {
        id: "crm_automations_setup",
        categoryId: "crm_management",
        titleEn: "CRM Automations Setup",
        titleMk: "Подесување на CRM Автоматизации",
        billingType: "onetime",
        price: 200,
        priceLabelEn: "€200",
        priceLabelMk: "€200",
        badgeEn: "Custom Workflows",
        badgeMk: "Прилагодени процеси",
        summaryEn: "Creation of automated task assignment, deal stage movement triggers, follow-up reminders, and team alert notifications.",
        summaryMk: "Креирање на автоматизирани задачи, движење на зделки по фази, потсетници и известувања за тимот.",
        deliverablesEn: [
          "Custom deal stage transition triggers",
          "Automated follow-up tasks & reminders",
          "Internal team notifications & alerts"
        ],
        deliverablesMk: [
          "Автоматски тригери за фази на зделки",
          "Автоматизирани задачи и потсетници",
          "Известувања и предупредувања за тимот"
        ]
      },
      {
        id: "crm_care_basic",
        categoryId: "crm_management",
        titleEn: "Basic CRM Care",
        titleMk: "Основна CRM Грижа",
        billingType: "monthly",
        price: 80,
        priceLabelEn: "€80 / mo",
        priceLabelMk: "€80 / мес.",
        badgeEn: "Essential Maintenance",
        badgeMk: "Основно одржување",
        summaryEn: "Essential CRM system maintenance, continuous data organization, sales pipeline checks, technical support, and monthly performance reports.",
        summaryMk: "Основно одржување на CRM системот, организација на податоци, проверка на продажни инки и техничка поддршка.",
        deliverablesEn: [
          "System checks & regular maintenance",
          "Data organization & contact updates",
          "Sales pipeline checks & hygiene",
          "Technical support & monthly report"
        ],
        deliverablesMk: [
          "Системски проверки и редовно одржување",
          "Организација и ажурирање на податоци",
          "Проверка на продажна инка",
          "Техничка поддршка и месечен извештај"
        ]
      },
      {
        id: "crm_care_growth",
        categoryId: "crm_management",
        titleEn: "Growth CRM Management",
        titleMk: "CRM Управување за Раст",
        billingType: "monthly",
        price: 150,
        priceLabelEn: "€150 / mo",
        priceLabelMk: "€150 / мес.",
        badgeEn: "Growth Tier",
        badgeMk: "Ниво на раст",
        summaryEn: "Includes all Basic CRM Care features plus active sales pipeline management, contact organization & segmentation, 2 simple custom automations, sales activity monitoring, and monthly strategy support.",
        summaryMk: "Ги вклучува сите од Основна CRM Грижа плус управување со продажна инка, сегментација, 2 автоматизации и мониторинг.",
        deliverablesEn: [
          "Includes all Basic CRM Care features",
          "Sales pipeline management & deal movement",
          "Contact organization & targeted segmentation",
          "2 Simple custom workflow automations",
          "Sales activity monitoring, monthly analysis & support"
        ],
        deliverablesMk: [
          "Ги вклучува сите карактеристики од Основна CRM Грижа",
          "Управување со продажна инка и зделки",
          "Организација и сегментација на контакти",
          "2 Едностави прилагодени автоматизации",
          "Мониторинг на продажни активности и анализа"
        ]
      },
      {
        id: "crm_care_premium",
        categoryId: "crm_management",
        titleEn: "Premium CRM Care",
        titleMk: "Премиум CRM Грижа",
        billingType: "monthly",
        price: 250,
        priceLabelEn: "€250 / mo",
        priceLabelMk: "€250 / мес.",
        badgeEn: "Premium Optimization",
        badgeMk: "Премиум оптимизација",
        summaryEn: "Includes all Growth CRM Management features plus 5 simple custom automations, advanced customer segmentation, sales process optimization, conversion/sales tracking, and custom reports/dashboards.",
        summaryMk: "Ги вклучува сите од CRM за Раст плус 5 автоматизации, напредна сегментација, оптимизација на процеси и извештаи.",
        deliverablesEn: [
          "Includes all Growth CRM Management features",
          "5 Simple custom workflow automations",
          "Advanced customer segmentation & profiling",
          "Sales process optimization & funnel tuning",
          "Conversion & sales tracking with custom dashboards"
        ],
        deliverablesMk: [
          "Ги вклучува сите карактеристики од CRM Управување за Раст",
          "5 Едностави прилагодени автоматизации",
          "Напредна сегментација и профилирање",
          "Оптимизација на продажен процес",
          "Следење на конверзии и контролни табли"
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
        id: "brand_foundation",
        categoryId: "brand_strategy",
        titleEn: "Brand Foundation",
        titleMk: "Основа на Бренд",
        billingType: "onetime",
        price: 300,
        priceLabelEn: "€300",
        priceLabelMk: "€300",
        badgeEn: "Essential Foundation",
        badgeMk: "Основен систем",
        summaryEn: "Essential brand framework including brand analysis, target audience definition, purpose/values, unique value proposition, basic competitor analysis, positioning recommendations, and a strategic document.",
        summaryMk: "Основна бренд рамка: анализа на бренд, дефинирање целна публика, вредности, уникатна вредност, анализа на конкуренција и стратешки документ.",
        deliverablesEn: [
          "Brand analysis & target audience identification",
          "Brand purpose, core values & unique value proposition",
          "Basic competitor analysis & positioning recommendations",
          "Comprehensive strategic brand document"
        ],
        deliverablesMk: [
          "Анализа на бренд и дефинирање на целна публика",
          "Цел, вредности и уникатна вредност на брендот",
          "Основна анализа на конкуренција и препораки",
          "Сеопфатен стратешки документ за брендот"
        ],
        timelineEn: "1 – 2 Weeks",
        timelineMk: "1 – 2 Недели"
      },
      {
        id: "brand_strategy_full",
        categoryId: "brand_strategy",
        titleEn: "Brand Strategy",
        titleMk: "Стратегија на Бренд",
        billingType: "onetime",
        price: 500,
        priceLabelEn: "€500",
        priceLabelMk: "€500",
        badgeEn: "Complete Strategy",
        badgeMk: "Комплетна стратегија",
        summaryEn: "Includes everything in Brand Foundation, plus detailed market research, analysis of 3–5 competitors, ideal customer profile, positioning statement, brand personality/archetype, brand voice/tone, key messages, communication guidelines, and differentiation recommendations.",
        summaryMk: "Ги вклучува сите точки од Основа на Бренд, плус детално истражување, анализа на 3-5 конкуренти, профил на купувач, глас/тон и насоки.",
        deliverablesEn: [
          "Includes all Brand Foundation deliverables",
          "Detailed market research & analysis of 3–5 competitors",
          "Ideal customer profile & positioning statement",
          "Brand personality/archetype, tone of voice & key messages",
          "Communication guidelines & market differentiation recommendations"
        ],
        deliverablesMk: [
          "Ги вклучува сите испораки од Основа на Бренд",
          "Детално истражување и анализа на 3–5 конкуренти",
          "Профил на идеален купувач и позиционирање",
          "Архетип на бренд, глас/тон и клучни пораки",
          "Упатства за комуникација и диференцијација"
        ],
        timelineEn: "2 – 3 Weeks",
        timelineMk: "2 – 3 Недели"
      },
      {
        id: "brand_development",
        categoryId: "brand_strategy",
        titleEn: "Brand Development",
        titleMk: "Развој на Бренд",
        billingType: "onetime",
        price: 850,
        priceLabelEn: "€850",
        priceLabelMk: "€850",
        badgeEn: "Full Brand System",
        badgeMk: "Комплетен бренд систем",
        summaryEn: "Includes everything in Brand Strategy, plus in-depth market research, audience segmentation, customer personas, customer journey mapping, differentiation strategy, brand architecture, messaging framework, multi-channel communication strategy, 90-day action plan, and final presentation/consultation.",
        summaryMk: "Ги вклучува сите точки од Стратегија на Бренд, плус длабоко истражување, сегментација, мапирање на патеката, 90-дневен план и презентација.",
        deliverablesEn: [
          "Includes all Brand Strategy deliverables",
          "In-depth market research & advanced audience segmentation",
          "Detailed customer personas & customer journey mapping",
          "Differentiation strategy & full brand architecture",
          "Complete messaging framework & multi-channel strategy",
          "90-day execution action plan & final presentation consultation"
        ],
        deliverablesMk: [
          "Ги вклучува сите испораки од Стратегија на Бренд",
          "Длабоко истражување и напредна сегментација",
          "Персони на купувачи и мапирање на патувањето",
          "Стратегија за диференцијација и архитектура",
          "Рамка за пораки и мулти-канална стратегија",
          "90-дневен акционен план и финална презентација"
        ],
        timelineEn: "3 – 4 Weeks",
        timelineMk: "3 – 4 Недели"
      }
    ]
  },

  // 7. Marketing Strategy and Planning
  {
    id: "marketing_strategy",
    numberTag: "07",
    titleEn: "Marketing Strategy and Planning",
    titleMk: "Маркетинг стратегија и планирање",
    descEn: "Strategic marketing roadmaps, campaign funnel architecture, acquisition channel selection, and scaling plans.",
    descMk: "Маркетинг мапи, архитектура на кампањи, избор на канали и развојни стратегии за раст.",
    rangeBadgeEn: "Range: €300 – €1,200",
    rangeBadgeMk: "Опсег: €300 – €1,200",
    packages: [
      {
        id: "mkt_foundation",
        categoryId: "marketing_strategy",
        titleEn: "Marketing Foundation",
        titleMk: "Маркетинг Основа",
        billingType: "onetime",
        price: 300,
        priceLabelEn: "€300",
        priceLabelMk: "€300",
        badgeEn: "Starter Strategy",
        badgeMk: "Почетна стратегија",
        summaryEn: "Basic marketing analysis, target audience analysis, basic competitor analysis, clear marketing goals, recommended promotional channels, basic strategy, and a 30-day action plan.",
        summaryMk: "Основна анализа на маркетинг, целна публика, анализа на конкуренција, цели, препорачани канали и 30-дневен план.",
        deliverablesEn: [
          "Basic marketing environment & target audience analysis",
          "Basic competitor analysis & marketing goals definition",
          "Recommended channel selection & basic execution strategy",
          "Structured 30-day marketing action plan"
        ],
        deliverablesMk: [
          "Основна анализа на маркетинг и целна публика",
          "Анализа на конкуренција и дефинирање цели",
          "Избор на канали и основна извршна стратегија",
          "Структуиран 30-дневен акционен план"
        ],
        timelineEn: "1 Week",
        timelineMk: "1 Недела"
      },
      {
        id: "mkt_strategy",
        categoryId: "marketing_strategy",
        titleEn: "Marketing Strategy",
        titleMk: "Маркетинг Стратегија",
        billingType: "onetime",
        price: 600,
        priceLabelEn: "€600",
        priceLabelMk: "€600",
        badgeEn: "Core Strategy",
        badgeMk: "Основна стратегија",
        summaryEn: "Includes everything in Marketing Foundation, plus in-depth market research, up to 5 competitor analyses, customer segmentation, customer journey mapping, objectives/KPIs, channel strategy, content/campaign direction, paid advertising strategy, basic budget planning, 60-day action plan, and final presentation/consultation.",
        summaryMk: "Ги вклучува сите точки од Маркетинг Основа, плус длабоко истражување, 5 конкуренти, KPI метрики, платено рекламирање и 60-дневен план.",
        deliverablesEn: [
          "Includes all Marketing Foundation deliverables",
          "In-depth market research & analysis of up to 5 competitors",
          "Customer segmentation & customer journey mapping",
          "Marketing objectives, KPIs & channel strategy matrix",
          "Content & campaign direction with paid advertising strategy",
          "Basic budget planning, 60-day action plan & final presentation consultation"
        ],
        deliverablesMk: [
          "Ги вклучува сите испораки од Маркетинг Основа",
          "Длабоко истражување и анализа на до 5 конкуренти",
          "Сегментација на купувачи и мапирање на патеката",
          "Маркетинг цели, KPI и матрица на канали",
          "Насока за содржина и стратегија за рекламирање",
          "Планирање буџет, 60-дневен план и консултација"
        ],
        timelineEn: "2 Weeks",
        timelineMk: "2 Недели"
      },
      {
        id: "mkt_growth",
        categoryId: "marketing_strategy",
        titleEn: "Marketing Growth Strategy",
        titleMk: "Маркетинг Стратегија за Раст",
        billingType: "onetime",
        price: 1200,
        priceLabelEn: "€900 – €1,200",
        priceLabelMk: "€900 – €1,200",
        badgeEn: "Full Scale Growth",
        badgeMk: "Комплетен раст",
        summaryEn: "Includes everything in Marketing Strategy, plus in-depth competitor analysis, advanced audience segmentation, multi-channel strategy, customer acquisition/retention, campaign funnel planning, paid media budget allocation, 6-month roadmap, KPI performance framework, and consultation/presentation.",
        summaryMk: "Ги вклучува сите точки од Маркетинг Стратегија, плус мулти-канална стратегија, аквизиција/задржување, буџет за медиуми и 6-месечна мапа.",
        deliverablesEn: [
          "Includes all Marketing Strategy deliverables",
          "In-depth competitor analysis & advanced audience segmentation",
          "Multi-channel strategy for customer acquisition & retention",
          "Campaign funnel planning & paid media budget allocation",
          "6-month strategic execution roadmap & KPI performance framework",
          "Dedicated strategy consultation & executive presentation"
        ],
        deliverablesMk: [
          "Ги вклучува сите испораки од Маркетинг Стратегија",
          "Длабока анализа на конкуренција и сегментација",
          "Мулти-канална стратегија за аквизиција и задржување",
          "Планирање на инки за кампањи и алокација на буџет",
          "6-месечна стратешка мапа и KPI рамка за перформанси",
          "Посветена консултација и финална презентација"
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
    descEn: "Targeted social media graphic creation, interactive carousel posts, and video Reels strategy.",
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
        summaryEn: "Essential social media package delivering 4 custom static graphic posts and 2 interactive carousel posts monthly.",
        summaryMk: "Месечно објавување на 4 прилагодени графички објави и 2 карусел објави со копирајтинг.",
        deliverablesEn: [
          "4 Custom graphic posts per month",
          "2 Interactive carousel posts per month",
          "Content calendar & caption copywriting"
        ],
        deliverablesMk: [
          "4 Прилагодени графички објави месечно",
          "2 Интерактивни карусел објави месечно",
          "Календар на содржини и копирајтинг"
        ]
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
        summaryEn: "Consistent publishing delivering 8 custom static graphic posts and 4 interactive carousel posts monthly to drive engagement.",
        summaryMk: "Конзистентно објавување на 8 графички објави и 4 карусели за зголемување на ангажманот.",
        deliverablesEn: [
          "8 Custom graphic posts per month",
          "4 Interactive carousel posts per month",
          "Targeted audience engagement optimization"
        ],
        deliverablesMk: [
          "8 Прилагодени графички објави месечно",
          "4 Интерактивни карусел објави месечно",
          "Оптимизација за ангажман на публиката"
        ]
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
        summaryEn: "High-frequency strategy delivering 12 custom static graphic posts, 6 interactive carousel posts, and video Reels storytelling direction.",
        summaryMk: "Премиум пакет со 12 графички објави, 6 карусели и креативна насока за видео рилс.",
        deliverablesEn: [
          "12 Custom graphic posts per month",
          "6 Interactive carousel posts per month",
          "Video Reels strategy & storytelling direction"
        ],
        deliverablesMk: [
          "12 Прилагодени графички објави месечно",
          "6 Интерактивни карусел објави месечно",
          "Рилс видео стратегија и креативна насока"
        ]
      },
      {
        id: "content_addon_reels",
        categoryId: "content_strategy",
        titleEn: "Custom Video Reels (Add-on)",
        titleMk: "Изработка на Видео Рилс (Додаток)",
        billingType: "onetime",
        price: 35,
        priceLabelEn: "€35 – €50 / reel",
        priceLabelMk: "€35 – €50 / рилс",
        badgeEn: "Optional Add-on",
        badgeMk: "Опционен додаток",
        summaryEn: "Short-form video editing and motion graphic creation for Instagram & TikTok (Basic Reels €35, Advanced Reels €50).",
        summaryMk: "Монтажа и графика за Instagram & TikTok рилс од материјали на клиентот (Основни €35, Напредни €50).",
        deliverablesEn: [
          "Short-form video editing (client footage)",
          "Basic Reels (€35/reel) & Advanced Reels (€50/reel)",
          "Subtitles, motion hooks & audio trending alignment"
        ],
        deliverablesMk: [
          "Монтажа на куси видеа од материјали на клиентот",
          "Основни рилси (€35/рилс) и Напредни рилси (€50/рилс)",
          "Субтитри, моушн графици и трендинг звук"
        ]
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
        summaryEn: "Fundamental website security upkeep, automated weekly cloud backups, and 24/7 uptime monitoring.",
        summaryMk: "Основно техничко одржување со безбедносни ажурирања, неделни бекапи и 24/7 мониторинг.",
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
        summaryEn: "Includes all Basic Care features plus 2 hours of monthly content updates and routine maintenance tweaks.",
        summaryMk: "Сите основни карактеристики од одржувањето плус до 2 часа месечни измени на содржината.",
        deliverablesEn: [
          "All Basic care features included",
          "Automated cloud backups & security monitoring",
          "Up to 2 hours of monthly content edits & updates"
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
        summaryEn: "Priority technical support, 24/7 proactive monitoring, unlimited minor content updates, and monthly speed tuning.",
        summaryMk: "Приоритетна поддршка, 24/7 мониторинг, неограничени мали измени и месечна оптимизација на брзина.",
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
    "seo_essentials"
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

  // Claim 20% Discount All-In-One Complete Digital Package Handler
  const handleClaimAllInOne = () => {
    const allInOneIds = [
      "brand_foundation",
      "web_business",
      "seo_setup",
      "mkt_strategy",
      "gbp_setup",
      "ga4_setup"
    ];
    setSelectedPackageIds(allInOneIds);
    setSubscriptionPlan("monthly");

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

          {/* Visual Legend for Payment Type Visual Distinction */}
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 p-3.5 border border-foreground/15 bg-card/60 backdrop-blur-md">
            <div className="flex items-center gap-2">
              <span className="font-mono text-xs uppercase font-bold text-foreground">
                {isMk ? "Видови на плаќање:" : "Payment Structure Legend:"}
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-3 font-mono text-[11px]">
              {/* One-Time Legend Item */}
              <div className="flex items-center gap-2 px-3 py-1 border border-[var(--onetime-card-border)] bg-[var(--onetime-card-bg)] border-l-4 border-l-purple-500">
                <Zap className="size-3 text-purple-400 shrink-0" />
                <span className="font-bold text-[var(--onetime-badge-text)]">
                  {isMk ? "⚡ ЕДНОКРАТНА ИСПЛАТА" : "⚡ ONE-TIME PAYMENT"}
                </span>
                <span className="text-muted-foreground text-[10px] hidden md:inline">
                  ({isMk ? "Проект & Подесување" : "Project & Setup"})
                </span>
              </div>

              {/* Monthly Legend Item */}
              <div className="flex items-center gap-2 px-3 py-1 border border-[var(--monthly-card-border)] bg-[var(--monthly-card-bg)] border-l-4 border-l-cyan-500">
                <RefreshCw className="size-3 text-cyan-400 shrink-0" />
                <span className="font-bold text-[var(--monthly-badge-text)]">
                  {isMk ? "🔄 МЕСЕЧНА НАТПЛАТА" : "🔄 MONTHLY SUBSCRIPTION"}
                </span>
                <span className="text-muted-foreground text-[10px] hidden md:inline">
                  ({isMk ? "Месечен менаџмент & раст" : "Recurring Growth & Support"})
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* 20% DISCOUNT ALL-IN-ONE COMPLETE DIGITAL PACKAGE BANNER */}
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
                  €2,560
                </span>
                <span className="font-mono text-[10px] uppercase text-emerald-400 font-semibold mt-0.5">
                  ✦ {isMk ? "Заштеда од €640 (20% Попуст)" : "Save €640 (20% OFF)"}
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
                        "relative border transition-all duration-300 backdrop-blur-md shadow-xs",
                        pkg.billingType === "onetime"
                          ? "bg-[var(--onetime-card-bg)] border-[var(--onetime-card-border)] border-l-4 border-l-purple-500 hover:border-purple-400"
                          : "bg-[var(--monthly-card-bg)] border-[var(--monthly-card-border)] border-l-4 border-l-cyan-500 hover:border-cyan-400",
                        isInBuilder && "ring-2 ring-emerald-500 border-emerald-500 shadow-md"
                      )}
                    >
                      {/* Main Aligned Row Content */}
                      <div className="p-4 sm:p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">

                        {/* Left: Title, Badges & Client-Friendly Explanatory Sentence */}
                        <div className="flex-1 min-w-0">
                          <div className="flex flex-wrap items-center gap-2 mb-1.5">
                            <span className="text-base sm:text-lg font-bold text-foreground tracking-tight">
                              {isMk ? pkg.titleMk : pkg.titleEn}
                            </span>

                            {/* DISTINCT PROMINENT PAYMENT TYPE BADGE */}
                            <span
                              className={cn(
                                "font-mono text-[10px] sm:text-[11px] uppercase font-bold px-2.5 py-1 border flex items-center gap-1.5 shadow-xs",
                                pkg.billingType === "onetime"
                                  ? "bg-[var(--onetime-badge-bg)] text-[var(--onetime-badge-text)] border-[var(--onetime-badge-border)]"
                                  : "bg-[var(--monthly-badge-bg)] text-[var(--monthly-badge-text)] border-[var(--monthly-badge-border)]"
                              )}
                            >
                              {pkg.billingType === "onetime" ? (
                                <>
                                  <Zap className="size-3 text-purple-400 shrink-0" />
                                  <span>{isMk ? "⚡ ЕДНОКРАТНА ИСПЛАТА" : "⚡ ONE-TIME PAYMENT"}</span>
                                </>
                              ) : (
                                <>
                                  <RefreshCw className="size-3 text-cyan-400 shrink-0" />
                                  <span>{isMk ? "🔄 МЕСЕЧНА НАТПЛАТА" : "🔄 MONTHLY SUBSCRIPTION"}</span>
                                </>
                              )}
                            </span>

                            {(pkg.badgeEn || pkg.badgeMk) && (
                              <span className="font-mono text-[10px] uppercase px-2 py-0.5 bg-accent/15 border border-accent/30 text-accent font-semibold">
                                {isMk ? pkg.badgeMk : pkg.badgeEn}
                              </span>
                            )}
                          </div>

                          {/* Short Client-Friendly Explanatory Sentence */}
                          <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed mb-2 font-sans">
                            {isMk ? pkg.summaryMk : pkg.summaryEn}
                          </p>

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
                      className={cn(
                        "flex items-center justify-between p-3 border backdrop-blur-md font-mono text-xs text-foreground",
                        pkg.billingType === "onetime"
                          ? "bg-[var(--onetime-card-bg)] border-[var(--onetime-card-border)] border-l-4 border-l-purple-500"
                          : "bg-[var(--monthly-card-bg)] border-[var(--monthly-card-border)] border-l-4 border-l-cyan-500"
                      )}
                    >
                      <div className="flex flex-col min-w-0 mr-2">
                        <span className="font-bold truncate">{isMk ? pkg.titleMk : pkg.titleEn}</span>
                        <span className="text-[10px] font-semibold flex items-center gap-1">
                          {pkg.billingType === "onetime" ? (
                            <span className="text-[var(--onetime-badge-text)]">⚡ {t("type_onetime")}</span>
                          ) : (
                            <span className="text-[var(--monthly-badge-text)]">🔄 {t("type_monthly")}</span>
                          )} • {isMk ? pkg.priceLabelMk : pkg.priceLabelEn}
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
