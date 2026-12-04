import HeroShapeSplit from "@/components/sections/hero/HeroShapeSplit";
import GalleryWordPanels from "@/components/sections/gallery/GalleryWordPanels";
import ServicesGhostList from "@/components/sections/features/ServicesGhostList";
import CtaFloatingScreens from "@/components/sections/statement/CtaFloatingScreens";
import ProcessBentoPanels from "@/components/sections/features/ProcessBentoPanels";
import PricingScopeColumns from "@/components/sections/pricing/PricingScopeColumns";
import FaqHairlineIndex from "@/components/sections/faq/FaqHairlineIndex";
import TestimonialPortraitQuote from "@/components/sections/testimonial/TestimonialPortraitQuote";
import ContactUnderlineForm from "@/components/sections/contact/ContactUnderlineForm";
import ModelStage from "@/components/kit/ModelStage";
import LoaderWordmarkHandoff from "@/components/loaders/LoaderWordmarkHandoff";

export default function HomePage() {
  return (
    <>
      <ModelStage
        shape="arcs"
        fixed={{
          sm: {
            y: 0.8,
            scale: 0.7
          },
          scroll: {
            rotate: 540,
            tilt: 14,
            scale: 0.08,
            x: 0.05
          }
        }}
        dpr={{
          lg: 1.5,
          sm: 1.25
        }}
      />

      <LoaderWordmarkHandoff
        brand="WEBNEX"
      />

      <div id="hero" data-webild-section="HeroShapeSplit" data-webild-section-id="HeroShapeSplit-1" data-section="hero" className="relative z-[45]">
        <HeroShapeSplit
          tag="01 / WEBNEX"
          title="Strategy and design that build digital authority."
          description="We combine strategy, technology, and design to help ambitious brands scale globally."
          primaryButton={{
            text: "Start a project",
            href: "#contact"
          }}
          secondaryButton={{
            text: "Our services",
            href: "#services"
          }}
          scrollLabel="Scroll to explore"
          introDelay={0}
        />
      </div>

      <div id="gallery" data-webild-section="GalleryWordPanels" data-webild-section-id="GalleryWordPanels-1" data-section="gallery" className="relative z-[45]" data-scene>
        <GalleryWordPanels
          label="Selected Concepts"
          title="Digital experiences crafted with strategy."
          items={[
            {
              title: "Kinetix",
              category: "Brand Concept",
              description: "A concept brand system built around dynamic typography, dark aesthetic layouts, and interactive visual hierarchy.",
              imageSrc: "https://img.b2bpic.net/free-photo/3d-geometric-abstract-twist-background_1048-17491.jpg",
              imageAlt: "3D geometric abstract twist in dark ambient lighting"
            },
            {
              title: "Aura",
              category: "Web Platform",
              description: "Custom web interface concept balancing dark minimalism, clear strategic messaging, and responsive modular components.",
              imageSrc: "https://img.b2bpic.net/free-photo/modern-comfortable-workplace-home-there-are-computer-laptop-table_613910-13268.jpg",
              imageAlt: "Modern and comfortable workplace at home, there are computer and laptop on the table."
            },
            {
              title: "Verve",
              category: "E-Commerce Concept",
              description: "High-performance digital store architecture with clean product visual focus and seamless mobile user journey design.",
              imageSrc: "https://img.b2bpic.net/free-photo/person-home-office-desk-using-green-screen-mockup-laptop_482257-121723.jpg",
              imageAlt: "Person at home office desk using green screen mockup laptop"
            },
            {
              title: "Pulse",
              category: "Digital Strategy",
              description: "Full-scale corporate website design direction focused on conversion, performance metrics, and modern technical foundations.",
              imageSrc: "https://img.b2bpic.net/free-photo/aesthetic-circle-frame-background-gray-futuristic-minimal-style_53876-111073.jpg",
              imageAlt: "Futuristic circle frame background with clean minimalist aesthetics"
            }
          ]}
        />
      </div>

      <div id="services" data-webild-section="ServicesGhostList" data-webild-section-id="ServicesGhostList-1" data-section="services" className="relative z-[45]">
        <ServicesGhostList
          tag="Our Services"
          items={[
            {
              title: "Brand strategy",
              description: "Positioning, messaging frameworks, and brand architecture tailored for growth."
            },
            {
              title: "Web development",
              description: "High-performance custom sites, business platforms, and scalable e-commerce solutions.",
              button: {
                text: "View pricing",
                href: "#pricing"
              }
            },
            {
              title: "Search & SEO",
              description: "Search engine optimization and targeted campaign management for measurable reach."
            },
            {
              title: "Social & content",
              description: "Social media management alongside custom static, carousel, and video post creation."
            },
            {
              title: "Analytics & CRM",
              description: "Data infrastructure setup, user goal tracking, and CRM workflow optimization."
            }
          ]}
          description="From brand architecture to high-converting websites, we build digital authority."
        />
      </div>

      <div id="cta" data-webild-section="CtaFloatingScreens" data-webild-section-id="CtaFloatingScreens-1" data-section="cta" className="relative z-[45]">
        <CtaFloatingScreens
          tag="Portfolio Highlights"
          title="Selected design concepts"
          word="CREATIVE"
          primaryButton={{
            text: "Start your project",
            href: "#contact"
          }}
          secondaryButton={{
            text: "Explore services",
            href: "#services"
          }}
          items={[
            {
              imageSrc: "https://img.b2bpic.net/free-photo/mockup-copy-space-blank-screen-concept_53876-124218.jpg",
              imageAlt: "Mockup Copy Space Blank Screen Concept"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/woman-listening-businessman-office_482257-119431.jpg",
              imageAlt: "Woman listening to businessman in office"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/person-reading-online-magazine-using-digital-device_52683-107504.jpg",
              imageAlt: "Person reading an online magazine using a digital device"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/studio-arrangement-work_23-2151976862.jpg",
              imageAlt: "Studio arrangement for work"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/tablet-screen-with-stationery-tools-student-lifestyle_53876-127106.jpg",
              imageAlt: "Tablet screen with stationery tools student lifestyle"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/business-work-area_1388-86.jpg",
              imageAlt: "Business work area"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/person-using-laptop-table_23-2147962623.jpg",
              imageAlt: "Person using laptop at table "
            }
          ]}
        />
      </div>

      <div id="process" data-webild-section="ProcessBentoPanels" data-webild-section-id="ProcessBentoPanels-1" data-section="process" className="relative z-[45]">
        <ProcessBentoPanels
          tag="04 / OUR METHOD"
          title="Principles behind our craft."
          description="How we turn bold strategy into digital results."
          items={[
            {
              title: "Strategy first",
              description: "We align creative execution with clear commercial objectives before design starts."
            },
            {
              title: "Precision design",
              description: "Every component, layout, and pixel serves a practical purpose for your brand."
            },
            {
              title: "Clean execution",
              description: "We build modern digital experiences optimized for performance and rapid growth."
            },
            {
              title: "Direct partnership",
              description: "You work directly with the strategists and creators building your product."
            }
          ]}
        />
      </div>

      <div id="pricing" data-webild-section="PricingScopeColumns" data-webild-section-id="PricingScopeColumns-1" data-section="pricing" className="relative z-[45]">
        <PricingScopeColumns
          tag="Pricing Plans"
          title="Clear tiers for your project"
          description="Choose a foundation for your digital platform or contact us for a custom quote."
          items={[
            {
              title: "Start",
              description: "Essential web presence for new ventures.",
              price: "€400",
              period: "One-time investment",
              specs: [
                {
                  label: "Scope",
                  value: "Up to 3 key pages"
                },
                {
                  label: "Design",
                  value: "Custom modern layout"
                },
                {
                  label: "Strategy",
                  value: "Analytics setup included"
                },
                {
                  label: "Integrations",
                  value: "SEO setup included"
                }
              ],
              button: {
                text: "Select plan",
                href: "#contact"
              }
            },
            {
              title: "Business",
              description: "Complete web platform for growing companies.",
              price: "€1,000",
              period: "One-time investment",
              specs: [
                {
                  label: "Scope",
                  value: "Up to 7 key pages"
                },
                {
                  label: "Design",
                  value: "Advanced custom layout"
                },
                {
                  label: "Strategy",
                  value: "Content strategy included"
                },
                {
                  label: "Integrations",
                  value: "CRM and Google profile setup"
                }
              ],
              button: {
                text: "Select plan",
                href: "#contact"
              }
            },
            {
              title: "Signature",
              description: "Premium experience with custom motion and features.",
              price: "€1,500",
              period: "One-time investment",
              specs: [
                {
                  label: "Scope",
                  value: "Custom site architecture"
                },
                {
                  label: "Design",
                  value: "Signature art direction"
                },
                {
                  label: "Strategy",
                  value: "Full brand alignment"
                },
                {
                  label: "Integrations",
                  value: "Complete technical setup"
                }
              ],
              button: {
                text: "Select plan",
                href: "#contact"
              }
            }
          ]}
        />
      </div>

      <div id="faq" data-webild-section="FaqHairlineIndex" data-webild-section-id="FaqHairlineIndex-1" data-section="faq" className="relative z-[45]">
        <FaqHairlineIndex
          tag="06 / QUESTIONS"
          title="Before we begin"
          items={[
            {
              title: "What is the project timeline?",
              description: "Timelines depend on project scope. Web builds range from 2 weeks for Start builds to 6 weeks for custom Signature platforms."
            },
            {
              title: "Do you offer monthly retainers?",
              description: "Yes. We manage monthly SEO from €150, analytics from €75, social media from €500, and website maintenance from €30."
            },
            {
              title: "Are your design projects customized?",
              description: "We do not use templates. Every visual system, website layout, and campaign structure is designed from scratch for your brand."
            },
            {
              title: "What is the Complete Digital Package?",
              description: "It provides 40% off combined eligible services. It excludes hosting, domains, software licences, and advertising budgets."
            },
            {
              title: "How do project revisions work?",
              description: "We align on creative direction early through strategy before moving into development to keep project timelines on schedule."
            },
            {
              title: "Do you provide video reel filming?",
              description: "No. Reels are built using client-provided footage. Basic Reels are €35 and advanced Reels are €50."
            }
          ]}
        />
      </div>

      <div id="testimonial" data-webild-section="TestimonialPortraitQuote" data-webild-section-id="TestimonialPortraitQuote-1" data-section="testimonial" className="relative z-[45]">
        <TestimonialPortraitQuote
          label="Client Feedback"
          title="Feedback from partners"
          items={[
            {
              quote: "WEBNEX built our custom business website for €1,000 with crisp branding and smooth performance. Their strategic approach doubled our online project inquiries within weeks.",
              name: "Holly Webb",
              role: "Marketing Lead, Kinetix",
              imageSrc: "https://img.b2bpic.net/free-photo/attractive-blond-business-woman-white-shirt-eyeglasses-crossed-arms-grey-background_613910-13618.jpg",
              imageAlt: "Attractive blond business woman in a white shirt, eyeglasses and crossed arms over grey background."
            },
            {
              quote: "The brand strategy and custom web design transformed our market position. WEBNEX delivered exact visual identity guidelines and responsive digital assets on time.",
              name: "Caleb Graham",
              role: "Founder, Verve Studio",
              imageSrc: "https://img.b2bpic.net/free-photo/closeup-confident-businessman-turn-face-camera-smiling-selfassured-standing-white-backgro_1258-111972.jpg",
              imageAlt: "Closeup of confident businessman turn face at camera smiling selfassured standing over white backgro"
            },
            {
              quote: "Their technical expertise in Skopje made launching our signature platform effortless. The social media campaign structure and analytics setup gave us clear growth metrics.",
              name: "Imogen Patel",
              role: "Operations Lead, Nordic Craft",
              imageSrc: "https://img.b2bpic.net/free-photo/shy-girl-grey-outfit-smiling-brown-background-attractive-short-haired-woman-oversize-jacket-laughing-isolated_197531-18579.jpg",
              imageAlt: "Shy girl in grey outfit smiling on brown background. Attractive short-haired woman in oversize jacket laughing on isolated"
            }
          ]}
        />
      </div>

      <div id="contact" data-webild-section="ContactUnderlineForm" data-webild-section-id="ContactUnderlineForm-1" data-section="contact" className="relative z-[45]">
        <ContactUnderlineForm
          title="Tell us about your goals"
          fields={[
            {
              name: "fullName",
              label: "Full name",
              type: "text",
              placeholder: "Your full name",
              required: true
            },
            {
              name: "email",
              label: "Email address",
              type: "email",
              placeholder: "hello@webnex.mk",
              required: true
            },
            {
              name: "company",
              label: "Company name",
              placeholder: "Your company name",
              required: true
            },
            {
              name: "industry",
              label: "Industry",
              placeholder: "e.g. Retail, Tech",
              required: false
            },
            {
              name: "message",
              label: "Project details",
              type: "textarea",
              placeholder: "Describe your scope and goals",
              required: true
            }
          ]}
          servicesLabel="Select service"
          services={[
            "Brand Strategy",
            "Websites",
            "Social Media",
            "SEO Services",
            "Digital Package"
          ]}
          button={{
            text: "Send inquiry"
          }}
          successText="Inquiry sent successfully."
          sendingText="Sending inquiry..."
          errorText="Error sending inquiry."
        />
      </div>
    </>
  );
}
