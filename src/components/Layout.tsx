import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import NavbarMenuPill from "@/components/navbars/NavbarMenuPill";
import FooterWordmarkLanding from "@/components/sections/footer/FooterWordmarkLanding";
import { LanguageProvider } from "@/context/LanguageProvider";
import { useLanguage } from "@/context/useLanguage";
import { MusicProvider } from "@/context/MusicProvider";
import { ThemeProvider } from "@/context/ThemeProvider";
import CustomCursor from "@/components/ui/CustomCursor";

function FooterWrapper() {
  const { t } = useLanguage();
  return (
    <footer data-webild-section="Footer" data-section="footer" className="relative z-[45]">
      <FooterWordmarkLanding
        brand="WEBNEX Creative"
        links={[
          {
            text: t("nav_home"),
            href: "/"
          },
          {
            text: t("nav_services"),
            href: "/services"
          },
          {
            text: t("nav_pricing"),
            href: "/pricing"
          },
          {
            text: t("nav_contact"),
            href: "/#contact"
          }
        ]}
        tagline={t("footer_tagline")}
        copyright={t("footer_copyright")}
      />
    </footer>
  );
}

export default function Layout() {
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      const targetId = location.hash.replace("#", "");
      const timer = setTimeout(() => {
        const elem = document.getElementById(targetId);
        if (elem) {
          elem.scrollIntoView({ behavior: "smooth" });
        }
      }, 100);
      return () => clearTimeout(timer);
    }
  }, [location.pathname, location.hash]);

  return (
    <ThemeProvider>
      <LanguageProvider>
        <MusicProvider>
          <CustomCursor />
          <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="default" data-card="filled" data-pattern="none">
            <div className="kit-ground" aria-hidden="true" />
            <header data-webild-section="Header">
              <NavbarMenuPill brand="WEBNEX" />
            </header>
            <main className="flex-grow" data-button="default" data-card="filled" data-pattern="none">
              <Outlet />
            </main>
            <FooterWrapper />
          </div>
        </MusicProvider>
      </LanguageProvider>
    </ThemeProvider>
  );
}
