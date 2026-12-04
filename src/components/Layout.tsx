import { Outlet } from "react-router-dom";
import NavbarMenuPill from "@/components/navbars/NavbarMenuPill";
import FooterWordmarkLanding from "@/components/sections/footer/FooterWordmarkLanding";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="default" data-card="filled" data-pattern="none">
      <header data-webild-section="Header">
        <NavbarMenuPill
          brand="WEBNEX"
          navItems={[
            {
              name: "Work",
              href: "#gallery"
            },
            {
              name: "Services",
              href: "#services"
            },
            {
              name: "Process",
              href: "#process"
            },
            {
              name: "Pricing",
              href: "#pricing"
            },
            {
              name: "Contact",
              href: "#contact"
            }
          ]}
          contact={{
            text: "hello@webnex.mk",
            href: "mailto:hello@webnex.mk"
          }}
        />
      </header>
      <main className="flex-grow" data-button="default" data-card="filled" data-pattern="none">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" data-section="footer" className="relative z-[45]">
        <FooterWordmarkLanding
          brand="WEBNEX Creative"
          links={[
            {
              text: "Services",
              href: "#services"
            },
            {
              text: "Work",
              href: "#cta"
            },
            {
              text: "Pricing",
              href: "#pricing"
            },
            {
              text: "Contact",
              href: "#contact"
            }
          ]}
          tagline="Strategy, technology, design, and marketing to build digital authority."
          copyright="© 2026 WEBNEX Creative. All rights reserved."
        />
      </footer>
    </div>
  );
}
