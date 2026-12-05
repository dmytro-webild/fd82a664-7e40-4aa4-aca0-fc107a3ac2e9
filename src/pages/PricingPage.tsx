import { useState } from "react";
import { motion } from "motion/react";
import { useLanguage } from "@/context/useLanguage";
import ModelStage from "@/components/kit/ModelStage";
import ButterflyEvolutionModel from "@/components/models/ButterflyEvolutionModel";
import ContactUnderlineForm from "@/components/sections/contact/ContactUnderlineForm";
import FaqHairlineIndex from "@/components/sections/faq/FaqHairlineIndex";

interface ServiceItem {
  id: string;
  category: "web" | "strategy" | "marketing" | "maintenance" | "seo_analytics";
  titleKey: string;
  defaultTitleEn: string;
  defaultTitleMk: string;
  descKey: string;
  defaultDescEn: string;
  defaultDescMk: string;
  type: "onetime" | "monthly";
  tiers: {
    label: string;
    price: number;
    priceFormatted: string;
  }[];
}

const SERVICES_DATA: ServiceItem[] = [
  {
    id: "web_dev",
    category: "web",
    titleKey: "services_s2_title",
    defaultTitleEn: "Website Development",
    defaultTitleMk: "Веб развој",
    descKey: "services_s2_desc",
    defaultDescEn: "Custom high-performance websites with responsive layouts and interactive animations.",
    defaultDescMk: "Прилагодени веб-страници со високи перформанси, респонзивен распоред и анимации.",
    type: "onetime",
    tiers: [
      { label: "Start", price: 400, priceFormatted: "€400" },
      { label: "Business", price: 1000, priceFormatted: "€1,000" },
      { label: "Signature", price: 1500, priceFormatted: "€1,500+" },
    ]
  },
  {
    id: "brand_strategy",
    category: "strategy",
    titleKey: "services_s1_title",
    defaultTitleEn: "Brand Strategy",
    defaultTitleMk: "Стратегија на бренд",
    descKey: "services_s1_desc",
    defaultDescEn: "Brand positioning, key messaging frameworks, target persona mapping, and brand architecture.",
    defaultDescMk: "Позиционирање на бренд, рамки за пораки, мапирање персони и архитектура.",
    type: "onetime",
    tiers: [
      { label: "Starter", price: 500, priceFormatted: "€500" },
      { label: "Professional", price: 800, priceFormatted: "€800" },
      { label: "Enterprise", price: 1200, priceFormatted: "€1,200+" },
    ]
  },
  {
    id: "marketing_strategy",
    category: "marketing",
    titleKey: "marketing_strat",
    defaultTitleEn: "Marketing Strategy & Planning",
    defaultTitleMk: "Маркетинг стратегија и планирање",
    descKey: "marketing_strat_desc",
    defaultDescEn: "Campaign architecture, customer acquisition funnels, and channel distribution strategy.",
    defaultDescMk: "Архитектура на кампањи, инки за аквизиција и стратегија за дистрибуција.",
    type: "onetime",
    tiers: [
      { label: "Starter", price: 300, priceFormatted: "€300" },
      { label: "Professional", price: 600, priceFormatted: "€600" },
      { label: "Enterprise", price: 900, priceFormatted: "€900-1,200" },
    ]
  },
  {
    id: "content_strategy",
    category: "marketing",
    titleKey: "content_strat",
    defaultTitleEn: "Content Strategy & Planning",
    defaultTitleMk: "Стратегија и планирање содржина",
    descKey: "content_strat_desc",
    defaultDescEn: "Copywriting structure, visual content strategy, matrix planning, and editorial timelines.",
    defaultDescMk: "Копирајтинг структура, визуелна стратегија, матрица и планирање содржина.",
    type: "onetime",
    tiers: [
      { label: "Starter", price: 250, priceFormatted: "€250" },
      { label: "Professional", price: 450, priceFormatted: "€450" },
      { label: "Enterprise", price: 750, priceFormatted: "€750" },
    ]
  },
  {
    id: "google_business",
    category: "seo_analytics",
    titleKey: "gbp_management",
    defaultTitleEn: "Google Business Profile Management",
    defaultTitleMk: "Управување со Google Business Profile",
    descKey: "gbp_desc",
    defaultDescEn: "Local SEO optimization, profile verification, review management strategy, and product catalog setup.",
    defaultDescMk: "Локална SEO оптимизација, верификација на профил, стратегија за рецензии и каталог.",
    type: "onetime",
    tiers: [
      { label: "Starter", price: 80, priceFormatted: "€80" },
      { label: "Professional", price: 150, priceFormatted: "€150" },
      { label: "Enterprise", price: 250, priceFormatted: "€250" },
    ]
  },
  {
    id: "digital_analytics",
    category: "seo_analytics",
    titleKey: "services_s5_title",
    defaultTitleEn: "Digital Analytics & GA4",
    defaultTitleMk: "Дигитална аналитика & GA4",
    descKey: "services_s5_desc",
    defaultDescEn: "Custom GA4 event tracking, goal conversions, user behavior funnel setup, and reporting.",
    defaultDescMk: "GA4 следење настани, конверзии на цели, контролна табла за однесување и извештаи.",
    type: "onetime",
    tiers: [
      { label: "Starter", price: 100, priceFormatted: "€100" },
      { label: "Professional", price: 200, priceFormatted: "€200" },
      { label: "Enterprise", price: 350, priceFormatted: "€350" },
    ]
  },
  {
    id: "web_maintenance",
    category: "maintenance",
    titleKey: "maint_title",
    defaultTitleEn: "Website Maintenance & Support",
    defaultTitleMk: "Одржување и поддршка на веб-страница",
    descKey: "maint_desc",
    defaultDescEn: "Security updates, cloud backups, rapid content edits, uptime monitoring, and priority technical care.",
    defaultDescMk: "Безбедносни ажурирања, резервни копии, брзи измени, мониторинг и итна техничка грижа.",
    type: "monthly",
    tiers: [
      { label: "Basic", price: 30, priceFormatted: "€30/mo" },
      { label: "Standard", price: 60, priceFormatted: "€60/mo" },
      { label: "Premium", price: 100, priceFormatted: "€100/mo" },
    ]
  },
  {
    id: "seo_optimization",
    category: "seo_analytics",
    titleKey: "services_s3_title",
    defaultTitleEn: "SEO Optimization",
    defaultTitleMk: "SEO Оптимизација",
    descKey: "services_s3_desc",
    defaultDescEn: "On-page SEO, technical health audits, keyword position tracking, and backlink authority building.",
    defaultDescMk: "On-page SEO, технички аудити, следење клучен збор и градење авторитетни линкови.",
    type: "monthly",
    tiers: [
      { label: "Starter", price: 150, priceFormatted: "€150/mo" },
      { label: "Business", price: 300, priceFormatted: "€300/mo" },
      { label: "Enterprise", price: 600, priceFormatted: "€600/mo" },
    ]
  },
  {
    id: "social_media",
    category: "marketing",
    titleKey: "services_s4_title",
    defaultTitleEn: "Social Media Management",
    defaultTitleMk: "Управување со социјални мрежи",
    descKey: "services_s4_desc",
    defaultDescEn: "Content planning, custom graphic design, video Reels creation (Basic €35 / Advanced €50), and community management.",
    defaultDescMk: "Календар за содржина, креативен дизајн, изработка на рилс (Основен €35 / Напреден €50) и менаџмент.",
    type: "monthly",
    tiers: [
      { label: "Starter", price: 500, priceFormatted: "€500/mo" },
      { label: "Professional", price: 900, priceFormatted: "€900/mo" },
      { label: "Enterprise", price: 1500, priceFormatted: "€1,500/mo" },
    ]
  },
  {
    id: "crm_management",
    category: "maintenance",
    titleKey: "crm_title",
    defaultTitleEn: "CRM Management",
    defaultTitleMk: "Управување со CRM",
    descKey: "crm_desc",
    defaultDescEn: "Lead pipeline automation, form integration, client onboarding emails, and database hygiene.",
    defaultDescMk: "Автоматизација на продажни инки, интеграција на форми, е-пораки и сегментација на лидови.",
    type: "monthly",
    tiers: [
      { label: "Basic", price: 100, priceFormatted: "€100/mo" },
      { label: "Standard", price: 200, priceFormatted: "€200/mo" },
      { label: "Enterprise", price: 400, priceFormatted: "€400/mo" },
    ]
  }
];

export default function PricingPage() {
  const { t, language } = useLanguage();
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  
  // Builder state: maps service ID to selected tier index
  const [selectedServices, setSelectedServices] = useState<Record<string, number>>({
    web_dev: 1, // default Business tier selected
    brand_strategy: 0,
    seo_optimization: 0
  });

  const toggleServiceInBuilder = (serviceId: string) => {
    setSelectedServices(prev => {
      const next = { ...prev };
      if (serviceId in next) {
        delete next[serviceId];
      } else {
        next[serviceId] = 0; // Default to first tier
      }
      return next;
    });
  };

  const updateTier = (serviceId: string, tierIndex: number) => {
    setSelectedServices(prev => ({
      ...prev,
      [serviceId]: tierIndex
    }));
  };

  const resetBuilder = () => {
    setSelectedServices({});
  };

  // Compute total prices
  let totalOneTime = 0;
  let totalMonthly = 0;

  Object.entries(selectedServices).forEach(([serviceId, tierIdx]) => {
    const service = SERVICES_DATA.find(s => s.id === serviceId);
    if (!service) return;
    const price = service.tiers[tierIdx]?.price || 0;
    if (service.type === "onetime") {
      totalOneTime += price;
    } else {
      totalMonthly += price;
    }
  });

  const selectedCount = Object.keys(selectedServices).length;

  const filteredServices = SERVICES_DATA.filter(service => {
    if (selectedCategory === "all") return true;
    return service.category === selectedCategory;
  });

  const handleOrderCustomPackage = () => {
    const contactElem = document.getElementById("contact");
    if (contactElem) {
      contactElem.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleClaimAllInOne = () => {
    // Select all-in-one services in configurator or scroll to contact
    const contactElem = document.getElementById("contact");
    if (contactElem) {
      contactElem.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <ModelStage
        model={<ButterflyEvolutionModel />}
        fixed={{
          x: 0.72,
          y: 0.5,
          scale: 0.75,
          sm: { y: 0.58, scale: 0.78 },
          scroll: { rotate: 360, tilt: 10, scale: 0.08, x: 0.05 }
        }}
        dpr={{ lg: 1.5, sm: 1.25 }}
      />

      {/* Hero Header for Dedicated Pricing Page */}
      <section className="relative pt-[calc(var(--section-space)*1.2)] pb-[var(--section-space)] z-[45] border-b border-border">
        <div className="w-[var(--container)] mx-auto px-[var(--gutter)] text-center">
          <p className="font-mono text-[length:var(--text-label)] uppercase text-accent mb-4 tracking-widest">
            {t("pricing_page_tag")}
          </p>
          <h1 className="text-[length:calc(var(--text-h1)*0.85)] font-medium leading-[1.05] tracking-[-0.04em] mb-6 max-w-4xl mx-auto text-balance">
            {t("pricing_page_title")}
          </h1>
          <p className="text-[length:var(--text-body)] leading-relaxed text-muted-foreground max-w-2xl mx-auto text-balance">
            {t("pricing_page_subtitle")}
          </p>
        </div>
      </section>

      {/* STAGE 1 – PRICE LIST */}
      <section className="relative py-[var(--section-space)] z-[45] border-b border-border/60">
        <div className="w-[var(--container)] mx-auto px-[var(--gutter)]">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
            <div>
              <p className="font-mono text-[length:var(--text-label)] uppercase text-accent mb-2">
                {t("stage1_title")}
              </p>
              <h2 className="text-[length:var(--text-h2)] font-medium tracking-[-0.03em]">
                {t("stage1_subtitle")}
              </h2>
            </div>

            {/* Category Filter Pills */}
            <div className="flex flex-wrap gap-2">
              {[
                { id: "all", label: t("cat_all") },
                { id: "web", label: t("cat_web") },
                { id: "strategy", label: t("cat_strategy") },
                { id: "marketing", label: t("cat_marketing") },
                { id: "maintenance", label: t("cat_maintenance") },
                { id: "seo_analytics", label: t("cat_seo_analytics") }
              ].map(cat => (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-3 py-1.5 rounded-full font-mono text-xs transition-colors border ${
                    selectedCategory === cat.id
                      ? "bg-foreground text-background border-foreground font-semibold"
                      : "bg-background/60 border-border text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>

          {/* Grid of Service Items */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredServices.map(service => {
              const isInBuilder = service.id in selectedServices;
              const title = language === "mk" ? service.defaultTitleMk : service.defaultTitleEn;
              const desc = language === "mk" ? service.defaultDescMk : service.defaultDescEn;

              return (
                <div
                  key={service.id}
                  className={`kit-glass rounded-[var(--radius-card)] p-6 md:p-8 flex flex-col justify-between transition-all duration-300 border ${
                    isInBuilder
                      ? "border-accent bg-accent/10 shadow-[0_0_20px_rgba(255,255,255,0.05)]"
                      : "border-border hover:border-border/80"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-4">
                      <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full font-mono text-[10px] tracking-wider uppercase border ${
                        service.type === "onetime"
                          ? "bg-emerald-950/40 text-emerald-300 border-emerald-500/30"
                          : "bg-indigo-950/40 text-indigo-300 border-indigo-500/30"
                      }`}>
                        <span className={`size-1.5 rounded-full ${service.type === "onetime" ? "bg-emerald-400" : "bg-indigo-400"}`} />
                        {service.type === "onetime" ? t("type_onetime") : t("type_monthly")}
                      </span>

                      <span className="font-mono text-sm font-semibold">
                        {t("starting_from")} {service.tiers[0].priceFormatted}
                      </span>
                    </div>

                    <h3 className="text-[length:var(--text-h3)] font-medium mb-3">
                      {title}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed mb-6">
                      {desc}
                    </p>

                    {/* Tier pills preview */}
                    <div className="flex flex-wrap gap-2 mb-6">
                      {service.tiers.map((tier, idx) => (
                        <div
                          key={idx}
                          className="px-2.5 py-1 bg-background/50 border border-border/50 rounded font-mono text-[11px] text-muted-foreground"
                        >
                          <span className="text-foreground font-medium">{tier.label}:</span> {tier.priceFormatted}
                        </div>
                      ))}
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => toggleServiceInBuilder(service.id)}
                    className={`w-full py-2.5 px-4 rounded-full font-mono text-xs uppercase tracking-wider transition-all duration-200 border flex items-center justify-center gap-2 ${
                      isInBuilder
                        ? "bg-foreground text-background border-foreground font-bold"
                        : "bg-transparent border-foreground/30 text-foreground hover:bg-foreground hover:text-background"
                    }`}
                  >
                    {isInBuilder ? (
                      <>
                        <svg className="size-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7" />
                        </svg>
                        {t("btn_in_builder")}
                      </>
                    ) : (
                      <>
                        <span>+</span>
                        {t("btn_add_to_builder")}
                      </>
                    )}
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* STAGE 2 – BUILD YOUR OWN PACKAGE CONFIGURATOR */}
      <section id="configurator" className="relative py-[var(--section-space)] z-[45] bg-card/20 border-b border-border">
        <div className="w-[var(--container)] mx-auto px-[var(--gutter)]">
          <div className="mb-12">
            <p className="font-mono text-[length:var(--text-label)] uppercase text-accent mb-2">
              {t("stage2_title")}
            </p>
            <h2 className="text-[length:var(--text-h2)] font-medium tracking-[-0.03em] max-w-3xl">
              {t("stage2_subtitle")}
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left: Active Configurator Controls */}
            <div className="lg:col-span-8 flex flex-col gap-4">
              {selectedCount === 0 ? (
                <div className="kit-glass p-8 rounded-[var(--radius-card)] text-center border border-dashed border-border py-12">
                  <p className="text-muted-foreground font-mono text-sm max-w-md mx-auto">
                    {t("builder_empty_msg")}
                  </p>
                </div>
              ) : (
                SERVICES_DATA.map(service => {
                  if (!(service.id in selectedServices)) return null;
                  const currentTierIdx = selectedServices[service.id];
                  const title = language === "mk" ? service.defaultTitleMk : service.defaultTitleEn;

                  return (
                    <motion.div
                      key={service.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="kit-glass rounded-[var(--radius-card)] p-6 border border-border flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                    >
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <span className={`size-2 rounded-full ${service.type === "onetime" ? "bg-emerald-400" : "bg-indigo-400"}`} />
                          <h4 className="font-medium text-base">{title}</h4>
                        </div>
                        <p className="font-mono text-xs text-muted-foreground uppercase">
                          {service.type === "onetime" ? t("type_onetime") : t("type_monthly")}
                        </p>
                      </div>

                      {/* Tier options radio pill */}
                      <div className="flex flex-wrap items-center gap-2">
                        {service.tiers.map((tier, idx) => (
                          <button
                            key={idx}
                            onClick={() => updateTier(service.id, idx)}
                            className={`px-3 py-1.5 rounded-lg font-mono text-xs transition-all border ${
                              currentTierIdx === idx
                                ? "bg-foreground text-background border-foreground font-semibold"
                                : "bg-background/40 border-border text-muted-foreground hover:text-foreground"
                            }`}
                          >
                            {tier.label} ({tier.priceFormatted})
                          </button>
                        ))}
                        <button
                          type="button"
                          onClick={() => toggleServiceInBuilder(service.id)}
                          className="text-muted-foreground hover:text-red-400 p-1.5 transition-colors ml-1"
                          title="Remove service"
                        >
                          ✕
                        </button>
                      </div>
                    </motion.div>
                  );
                })
              )}
            </div>

            {/* Right: Real-time Investment Totals Summary Card */}
            <div className="lg:col-span-4 sticky top-24">
              <div className="kit-glass p-6 md:p-8 rounded-[var(--radius-card)] border border-accent/40 bg-background/90 backdrop-blur-md shadow-2xl">
                <div className="flex items-center justify-between border-b border-border pb-4 mb-6">
                  <h3 className="font-medium text-lg">{t("builder_selected_items")}</h3>
                  <span className="font-mono text-xs bg-accent/20 px-2.5 py-1 rounded-full font-semibold">
                    {selectedCount}
                  </span>
                </div>

                <div className="flex flex-col gap-5 mb-8">
                  <div className="p-4 rounded-xl bg-card border border-border/60">
                    <p className="font-mono text-xs uppercase text-muted-foreground mb-1">
                      {t("builder_onetime_total")}
                    </p>
                    <p className="text-3xl font-bold font-mono tracking-tight text-foreground">
                      €{totalOneTime.toLocaleString()}
                    </p>
                  </div>

                  <div className="p-4 rounded-xl bg-card border border-border/60">
                    <p className="font-mono text-xs uppercase text-muted-foreground mb-1">
                      {t("builder_monthly_total")}
                    </p>
                    <p className="text-3xl font-bold font-mono tracking-tight text-foreground">
                      €{totalMonthly.toLocaleString()}<span className="text-sm font-normal text-muted-foreground">{t("per_month")}</span>
                    </p>
                  </div>
                </div>

                <div className="flex flex-col gap-3">
                  <button
                    type="button"
                    onClick={handleOrderCustomPackage}
                    className="w-full py-3.5 px-6 rounded-full font-mono text-xs uppercase font-bold tracking-wider bg-foreground text-background hover:bg-accent transition-all duration-300 shadow-lg"
                  >
                    {t("builder_order_btn")}
                  </button>

                  {selectedCount > 0 && (
                    <button
                      type="button"
                      onClick={resetBuilder}
                      className="w-full py-2 px-4 rounded-full font-mono text-xs uppercase text-muted-foreground hover:text-foreground transition-colors text-center"
                    >
                      {t("builder_reset_btn")}
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* STAGE 3 – ALL-IN-ONE PACKAGE HIGHLIGHT & MONTHLY SUBSCRIPTIONS */}
      <section className="relative py-[var(--section-space)] z-[45] border-b border-border">
        <div className="w-[var(--container)] mx-auto px-[var(--gutter)]">
          <div className="mb-12 text-center max-w-3xl mx-auto">
            <p className="font-mono text-[length:var(--text-label)] uppercase text-accent mb-2 tracking-widest">
              {t("stage3_title")}
            </p>
            <h2 className="text-[length:var(--text-h2)] font-medium tracking-[-0.03em] mb-4">
              {t("stage3_subtitle")}
            </h2>
          </div>

          {/* ALL-IN-ONE 40% OFF HIGHLIGHT CARD */}
          <div className="mb-20 kit-glass rounded-[var(--radius-card)] border-2 border-accent/60 p-8 md:p-12 relative isolate overflow-hidden bg-gradient-to-br from-background via-card/80 to-background shadow-2xl">
            <div className="absolute top-6 right-6">
              <span className="px-4 py-1.5 rounded-full font-mono text-xs font-bold uppercase tracking-wider bg-foreground text-background shadow-md">
                {t("allinone_badge")}
              </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-8">
                <h3 className="text-[length:calc(var(--text-h2)*1.1)] font-medium mb-4 tracking-tight">
                  {t("allinone_title")}
                </h3>
                <p className="text-[length:var(--text-body)] text-muted-foreground leading-relaxed mb-6">
                  {t("allinone_desc")}
                </p>

                <div className="p-4 rounded-xl bg-background/70 border border-border/80 font-mono text-sm mb-4 leading-relaxed">
                  {t("allinone_includes")}
                </div>

                <p className="font-mono text-xs text-muted-foreground italic">
                  {t("allinone_excludes_note")}
                </p>
              </div>

              <div className="lg:col-span-4 flex flex-col items-start lg:items-end justify-center border-t lg:border-t-0 lg:border-l border-border pt-6 lg:pt-0 lg:pl-8">
                <div className="mb-2 font-mono text-xs text-muted-foreground uppercase">
                  {t("allinone_original")} <span className="line-through text-muted-foreground/70 text-sm font-semibold">€3,200</span>
                </div>

                <div className="mb-6">
                  <div className="font-mono text-xs uppercase text-accent mb-1">{t("allinone_discounted")}</div>
                  <div className="text-4xl md:text-5xl font-bold font-mono text-foreground tracking-tight">
                    €1,920
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleClaimAllInOne}
                  className="w-full py-4 px-8 rounded-full font-mono text-xs font-bold uppercase tracking-wider bg-foreground text-background hover:bg-accent transition-all duration-300 shadow-xl"
                >
                  {t("allinone_claim_btn")}
                </button>
              </div>
            </div>
          </div>

          {/* MONTHLY SUBSCRIPTIONS SECTION (RECURRING COSTS SEPARATED FROM ONE-TIME) */}
          <div>
            <div className="mb-10 text-center">
              <h3 className="text-[length:var(--text-h2)] font-medium tracking-tight mb-2">
                {t("monthly_sec_title")}
              </h3>
              <p className="text-muted-foreground max-w-2xl mx-auto text-sm">
                {t("monthly_sec_subtitle")}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                {
                  title: t("monthly_m1_title"),
                  desc: t("monthly_m1_desc"),
                  tiers: t("monthly_m1_tiers"),
                  tag: "€30 – €100 / mo"
                },
                {
                  title: t("monthly_m2_title"),
                  desc: t("monthly_m2_desc"),
                  tiers: t("monthly_m2_tiers"),
                  tag: "€150 – €600 / mo"
                },
                {
                  title: t("monthly_m3_title"),
                  desc: t("monthly_m3_desc"),
                  tiers: t("monthly_m3_tiers"),
                  tag: "€500 – €1,500 / mo"
                },
                {
                  title: t("monthly_m4_title"),
                  desc: t("monthly_m4_desc"),
                  tiers: t("monthly_m4_tiers"),
                  tag: "€100 – €400 / mo"
                }
              ].map((sub, i) => (
                <div key={i} className="kit-glass rounded-[var(--radius-card)] p-8 border border-indigo-500/20 bg-indigo-950/10 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-3">
                      <span className="font-mono text-xs uppercase px-2.5 py-1 rounded-full bg-indigo-950/50 text-indigo-300 border border-indigo-500/30">
                        {t("type_monthly")}
                      </span>
                      <span className="font-mono text-sm font-bold text-foreground">
                        {sub.tag}
                      </span>
                    </div>

                    <h4 className="text-[length:var(--text-h3)] font-medium mb-2">
                      {sub.title}
                    </h4>
                    <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                      {sub.desc}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-border/50 font-mono text-xs text-muted-foreground">
                    {sub.tiers}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ SECTION ON PRICING PAGE */}
      <div id="faq" data-webild-section="FaqHairlineIndex" data-section="faq" className="relative z-[45]">
        <FaqHairlineIndex
          tag={t("faq_tag")}
          title={t("faq_title")}
          items={[
            { title: t("faq_q1"), description: t("faq_a1") },
            { title: t("faq_q2"), description: t("faq_a2") },
            { title: t("faq_q3"), description: t("faq_a3") },
            { title: t("faq_q4"), description: t("faq_a4") },
            { title: t("faq_q5"), description: t("faq_a5") },
            { title: t("faq_q6"), description: t("faq_a6") }
          ]}
        />
      </div>

      {/* CONTACT INQUIRY FORM */}
      <div id="contact" data-webild-section="ContactUnderlineForm" data-section="contact" className="relative z-[45]">
        <ContactUnderlineForm
          tag={t("contact_tag")}
          title={t("contact_title")}
          subtitle={t("contact_subtitle")}
          infoTitle={t("contact_info_title")}
          emailLabel={t("contact_email_label")}
          phoneLabel={t("contact_phone_label")}
          locationLabel={t("contact_location_label")}
          emailValue={t("contact_email_val")}
          phoneValue={t("contact_phone_val")}
          locationValue={t("contact_location_val")}
          responseTime={t("contact_response_time")}
          requiredText={t("contact_required")}
          optionalText={t("contact_optional")}
          fields={[
            {
              name: "fullName",
              label: t("contact_name_label"),
              type: "text",
              placeholder: t("contact_name_ph"),
              required: true
            },
            {
              name: "company",
              label: t("contact_company_label"),
              type: "text",
              placeholder: t("contact_company_ph"),
              required: true
            },
            {
              name: "industry",
              label: t("contact_industry_label"),
              type: "text",
              placeholder: t("contact_industry_ph"),
              required: true
            },
            {
              name: "phone",
              label: t("contact_phone_input_label"),
              type: "tel",
              placeholder: t("contact_phone_input_ph"),
              required: true
            },
            {
              name: "email",
              label: t("contact_email_input_label"),
              type: "email",
              placeholder: t("contact_email_input_ph"),
              required: false
            },
            {
              name: "message",
              label: t("contact_msg_label"),
              type: "textarea",
              placeholder: t("contact_msg_ph"),
              required: false
            }
          ]}
          servicesLabel={t("contact_service_label")}
          services={[
            t("services_s1_title"),
            t("services_s2_title"),
            t("services_s4_title"),
            t("services_s3_title"),
            t("allinone_title")
          ]}
          button={{
            text: t("contact_submit_btn")
          }}
          successText={t("contact_success")}
          sendingText={t("contact_sending")}
          errorText={t("contact_error")}
        />
      </div>
    </>
  );
}
