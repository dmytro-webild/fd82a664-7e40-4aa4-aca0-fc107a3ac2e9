"use client";

import { useEffect, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useLenis } from "lenis/react";
import useMenuDialog from "@/components/kit/useMenuDialog";
import { useLanguage } from "@/context/useLanguage";
import MusicToggle from "@/components/ui/MusicToggle";
import ThemeToggle from "@/components/ui/ThemeToggle";
import { Home, ChevronUp, ArrowRight } from "lucide-react";

type NavItem = { name: string; href: string };

type NavbarMenuPillProps = {
  brand?: string;
  logoSrc?: string;
  mark?: string;
  navItems?: NavItem[];
  contact?: { text: string; href: string };
  menuText?: string;
  closeText?: string;
};

const EXPO_OUT = [0.19, 1, 0.22, 1] as const;

const NavbarMenuPill = ({
  brand = "WEBNEX",
  logoSrc,
  mark,
  contact = { text: "getwebnex@gmail.com", href: "mailto:getwebnex@gmail.com" },
}: NavbarMenuPillProps) => {
  const { language, setLanguage, t } = useLanguage();
  const location = useLocation();
  const navigate = useNavigate();
  const reduce = useReducedMotion();
  const lenis = useLenis();
  const [open, setOpen] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);

  useMenuDialog(open, panelRef, () => setOpen(false));

  const navItems: NavItem[] = [
    { name: t("nav_home"), href: "/" },
    { name: t("nav_services"), href: "/services" },
    { name: t("nav_process"), href: "/services#process" },
    { name: t("nav_work"), href: "/#gallery" },
    { name: t("nav_pricing"), href: "/pricing" },
    { name: t("nav_contact"), href: "/#contact" },
  ];

  const menuText = t("nav_menu");
  const closeText = t("nav_close");

  useEffect(() => {
    const handleScroll = () => {
      const scrollYPos = window.scrollY || document.documentElement.scrollTop;
      setShowBackToTop(scrollYPos > 200);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [location.pathname]);

  const handleHomeClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (location.pathname === "/" && !location.hash) {
      e.preventDefault();
      if (lenis) {
        lenis.scrollTo(0, { immediate: false });
      }
      window.scrollTo({ top: 0, behavior: "smooth" });
      document.documentElement.scrollTo({ top: 0, behavior: "smooth" });
      document.body.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const handleContactClick = (e: React.MouseEvent<HTMLAnchorElement | HTMLButtonElement>) => {
    if (location.pathname === "/") {
      const contactElem = document.getElementById("contact");
      if (contactElem) {
        e.preventDefault();
        contactElem.scrollIntoView({ behavior: "smooth" });
        if (location.hash !== "#contact") {
          navigate("/#contact", { replace: true });
        }
      }
    } else {
      e.preventDefault();
      navigate("/#contact");
    }
  };

  const handleBackToTop = (e?: React.MouseEvent) => {
    if (e) {
      e.preventDefault();
      e.stopPropagation();
    }
    if (lenis) {
      lenis.scrollTo(0, { immediate: false });
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
    document.documentElement.scrollTo({ top: 0, behavior: "smooth" });
    document.body.scrollTo({ top: 0, behavior: "smooth" });
  };

  const headerLinks = [
    { key: "home", label: t("nav_home"), href: "/", icon: true, onClick: handleHomeClick },
    { key: "services", label: t("nav_services"), href: "/services" },
    { key: "prices", label: t("nav_prices"), href: "/pricing" },
    { key: "contact", label: t("nav_contact"), href: "/#contact", onClick: handleContactClick },
  ];

  const isLinkActive = (href: string, key: string) => {
    if (key === "home") return location.pathname === "/" && !location.hash;
    if (key === "services") return location.pathname === "/services";
    if (key === "prices") return location.pathname === "/pricing";
    if (key === "contact") return location.pathname === "/" && location.hash === "#contact";
    return false;
  };

  return (
    <>
      <motion.nav
        aria-label="Main navigation"
        className={`fixed inset-x-0 top-0 backdrop-blur-md bg-background/85 border-b border-foreground/10 shadow-sm text-foreground transition-all duration-300 ${open ? "z-[56]" : "z-50"}`}
      >
        <div className="mx-auto flex max-w-7xl flex-nowrap items-center justify-between gap-1.5 sm:gap-3 px-2.5 py-1.5 sm:px-6 sm:py-2.5 w-full">
          {/* Brand Logo & Home Link */}
          <a
            href="/"
            onClick={handleHomeClick}
            className="flex shrink-0 items-center gap-1.5 sm:gap-2 group transition-opacity hover:opacity-90"
            title={t("nav_home")}
          >
            {logoSrc ? (
              <img src={logoSrc} alt="" loading="eager" decoding="async" className="size-4 sm:size-5 object-contain" />
            ) : (
              <svg aria-hidden="true" viewBox="0 0 18 18" className="size-4 sm:size-5 shrink-0 fill-accent">
                <path d="M0 9a9 9 0 0 1 9-9v5.5A3.5 3.5 0 0 0 5.5 9Z" />
                <path d="M9 0a9 9 0 0 1 9 9h-5.5A3.5 3.5 0 0 0 9 5.5Z" opacity="0.55" />
                <path d="M18 9a9 9 0 0 1-9 9v-5.5A3.5 3.5 0 0 0 12.5 9Z" />
                <path d="M9 18a9 9 0 0 1-9-9h5.5A3.5 3.5 0 0 0 9 12.5Z" opacity="0.55" />
              </svg>
            )}
            <div className="flex items-baseline gap-1">
              <p className="truncate text-xs sm:text-sm font-bold tracking-tight">{brand}</p>
              {mark && <p className="text-[10px] font-mono text-accent">{mark}</p>}
            </div>
          </a>

          {/* Desktop Always-Visible Main Navigation Links */}
          <div className="hidden md:flex items-center gap-1 rounded-full border border-foreground/20 bg-background/60 p-1 backdrop-blur-md font-mono text-[11px] shadow-inner">
            {headerLinks.map((link) => {
              const active = isLinkActive(link.href, link.key);
              return (
                <a
                  key={link.key}
                  href={link.href}
                  onClick={link.onClick}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full font-medium transition-all duration-200 ${
                    active
                      ? "bg-foreground text-background font-bold shadow-sm"
                      : "text-foreground/80 hover:text-foreground hover:bg-foreground/10"
                  }`}
                >
                  {link.icon && <Home className="size-3.5" />}
                  <span>{link.label}</span>
                </a>
              );
            })}
          </div>

          {/* Right Action Controls: Persistent CTA, Music, MK/EN, Menu */}
          <div className="flex shrink-0 items-center gap-1 sm:gap-2">
            {/* Persistent Request a Service CTA Button (#FF3131) */}
            <a
              href="/#contact"
              onClick={handleContactClick}
              className="group relative inline-flex shrink-0 items-center justify-center gap-1 sm:gap-1.5 rounded-full bg-[#FF3131] px-2 sm:px-3 py-1 sm:py-1.5 text-[10px] sm:text-xs font-semibold text-white shadow-md shadow-[#FF3131]/30 transition-all duration-200 hover:bg-[#e02626] hover:scale-[1.02] active:scale-95"
              aria-label={t("nav_request_service")}
            >
              <span className="whitespace-nowrap">{t("nav_request_service")}</span>
              <ArrowRight className="size-3 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5" />
            </a>

            {/* Background Music Toggle */}
            <MusicToggle />

            {/* Dark / Light Mode Toggle */}
            <ThemeToggle />

            {/* Language Switcher Pill */}
            <div className="flex shrink-0 items-center rounded-full border border-foreground/30 bg-background/80 p-0.5 backdrop-blur-md font-mono text-[10px] sm:text-[11px]">
              <button
                type="button"
                onClick={() => setLanguage("mk")}
                aria-label="Смени на Македонски"
                aria-pressed={language === "mk"}
                className={`px-1.5 sm:px-2 py-0.5 rounded-full transition-all duration-200 ${
                  language === "mk"
                    ? "bg-foreground text-background font-bold shadow-sm"
                    : "text-foreground/70 hover:text-foreground"
                }`}
              >
                MK
              </button>
              <button
                type="button"
                onClick={() => setLanguage("en")}
                aria-label="Switch to English"
                aria-pressed={language === "en"}
                className={`px-1.5 sm:px-2 py-0.5 rounded-full transition-all duration-200 ${
                  language === "en"
                    ? "bg-foreground text-background font-bold shadow-sm"
                    : "text-foreground/70 hover:text-foreground"
                }`}
              >
                EN
              </button>
            </div>

            {/* Menu Drawer Toggle Button */}
            <button
              type="button"
              aria-expanded={open}
              aria-label={open ? closeText : menuText}
              onClick={() => setOpen((value) => !value)}
              className={`flex h-8 sm:h-9 shrink-0 items-center justify-center gap-1.5 sm:gap-2 rounded-full border transition-all duration-300 px-2.5 sm:px-3.5 cursor-pointer shadow-sm z-20 ${
                open
                  ? "border-accent bg-accent text-white hover:bg-[#e02626]"
                  : "border-foreground/40 bg-background text-foreground hover:bg-foreground hover:text-background"
              }`}
            >
              <div aria-hidden="true" className="grid font-mono text-[10px] sm:text-[11px] font-bold uppercase leading-none">
                <p className={`col-start-1 row-start-1 transition-opacity duration-300 ${open ? "opacity-0" : "opacity-100"}`}>{menuText}</p>
                <p className={`col-start-1 row-start-1 transition-opacity duration-300 ${open ? "opacity-100" : "opacity-0"}`}>{closeText}</p>
              </div>
              <div aria-hidden="true" className="relative h-2 w-3.5 shrink-0">
                <div className={`absolute left-0 h-0.5 w-full bg-current transition-transform duration-500 ease-[cubic-bezier(0.19,1,0.22,1)] ${open ? "top-1/2 -translate-y-1/2 rotate-45" : "top-0"}`} />
                <div className={`absolute left-0 h-0.5 w-full bg-current transition-transform duration-500 ease-[cubic-bezier(0.19,1,0.22,1)] ${open ? "top-1/2 -translate-y-1/2 -rotate-45" : "bottom-0"}`} />
              </div>
            </button>
          </div>

          {/* Mobile Main Navigation Row (Always Visible in Header on Small Screens) */}
          <div className="flex md:hidden items-center justify-around w-full gap-1 pt-1.5 pb-1 border-t border-foreground/10 font-mono text-[10px] sm:text-[11px] bg-background/50">
            {headerLinks.map((link) => {
              const active = isLinkActive(link.href, link.key);
              return (
                <a
                  key={`mobile-${link.key}`}
                  href={link.href}
                  onClick={link.onClick}
                  className={`flex items-center gap-1 px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-full transition-all duration-200 ${
                    active
                      ? "bg-foreground text-background font-bold shadow-sm"
                      : "text-foreground/80 hover:text-foreground"
                  }`}
                >
                  {link.icon && <Home className="size-3" />}
                  <span>{link.label}</span>
                </a>
              );
            })}
          </div>
        </div>
      </motion.nav>

      {/* Floating Back to Top Button */}
      <AnimatePresence>
        {showBackToTop && (
          <motion.button
            type="button"
            initial={{ opacity: 0, scale: 0.8, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 16 }}
            transition={{ duration: 0.25, ease: EXPO_OUT }}
            onClick={handleBackToTop}
            aria-label={t("nav_back_to_top")}
            title={t("nav_back_to_top")}
            className="fixed bottom-6 right-6 z-[50] flex items-center justify-center gap-1.5 rounded-full bg-[#FF3131] px-3 py-3 sm:px-4 sm:py-2.5 text-xs font-mono font-medium text-white shadow-lg shadow-[#FF3131]/40 border border-white/20 backdrop-blur-md transition-all duration-200 hover:bg-[#e02626] hover:scale-105 active:scale-95 group cursor-pointer"
          >
            <ChevronUp className="size-5 text-white transition-transform duration-200 group-hover:-translate-y-0.5 stroke-[2.5]" />
            <span className="hidden sm:inline text-white font-semibold">{t("nav_back_to_top")}</span>
          </motion.button>
        )}
      </AnimatePresence>

      {/* Overlay Menu Drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            key="sheet"
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-label={menuText}
            initial={reduce ? { opacity: 0 } : { clipPath: "inset(0% 0% 100% 0%)" }}
            animate={reduce ? { opacity: 1 } : { clipPath: "inset(0% 0% 0% 0%)" }}
            exit={reduce ? { opacity: 0 } : { clipPath: "inset(0% 0% 100% 0%)" }}
            transition={{ duration: 0.8, ease: EXPO_OUT }}
            className="fixed inset-0 z-[55] flex flex-col bg-background px-[var(--gutter)] pb-[clamp(1.5rem,4svh,2.5rem)] pt-[clamp(6.5rem,16svh,9rem)] text-foreground"
          >
            <ul className="mx-auto flex w-[var(--container)] flex-col gap-[clamp(0.25rem,1svh,0.75rem)] overflow-y-auto">
              {navItems.map((item, i) => (
                <li key={`${i}-${item.href}`} className="border-b border-border pb-[clamp(0.25rem,1svh,0.75rem)]">
                  <a href={item.href} onClick={() => setOpen(false)} className="group flex items-start gap-[clamp(0.75rem,2vw,1.5rem)]">
                    <p className="pt-[0.6em] font-mono text-[length:var(--text-label)] text-muted-foreground">{String(i + 1).padStart(2, "0")}</p>
                    <div className="overflow-hidden pb-[0.15em] -mb-[0.15em]">
                      <motion.p
                        initial={reduce ? false : { y: "110%" }}
                        animate={{ y: "0%" }}
                        transition={{ duration: 1, ease: EXPO_OUT, delay: 0.2 + i * 0.06 }}
                        className="text-[length:var(--text-h2)] leading-none tracking-[-0.045em] [overflow-wrap:anywhere] transition-colors duration-300 group-hover:text-accent"
                      >
                        {item.name}
                      </motion.p>
                    </div>
                  </a>
                </li>
              ))}
            </ul>
            {contact && (
              <motion.div
                initial={reduce ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: EXPO_OUT, delay: 0.4 }}
                className="mx-auto mt-auto flex w-[var(--container)] justify-between items-center gap-[1rem] pt-[2rem] font-mono text-[length:var(--text-label)] uppercase"
              >
                <a href={contact.href} className="btn-link normal-case">
                  {contact.text}
                </a>
                <p className="text-muted-foreground">{brand}</p>
              </motion.div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default NavbarMenuPill;
