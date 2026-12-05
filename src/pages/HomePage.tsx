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
import CaterpillarToButterflyModel from "@/components/models/CaterpillarToButterflyModel";
import LoaderWordmarkHandoff from "@/components/loaders/LoaderWordmarkHandoff";
import { useLanguage } from "@/context/useLanguage";

export default function HomePage() {
  const { t, language } = useLanguage();

  return (
    <>
      <ModelStage
        model={<CaterpillarToButterflyModel />}
        fixed={{
          x: 0.72,
          y: 0.5,
          scale: 0.88,
          sm: {
            x: 0.5,
            y: 0.56,
            scale: 0.82
          },
          scroll: {
            rotate: 180,
            tilt: 15,
            scale: 0.1,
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
          tag={t("hero_tag")}
          slogan={t("hero_slogan")}
          title={t("hero_title")}
          description={t("hero_description")}
          primaryButton={{
            text: t("hero_primary_btn"),
            href: "#contact"
          }}
          secondaryButton={{
            text: t("hero_secondary_btn"),
            href: "#services"
          }}
          scrollLabel={t("hero_scroll")}
          introDelay={0}
        />
      </div>

      <div id="gallery" data-webild-section="GalleryWordPanels" data-webild-section-id="GalleryWordPanels-1" data-section="gallery" className="relative z-[45]" data-scene>
        <GalleryWordPanels
          label={t("gallery_label")}
          title={t("gallery_title")}
          items={[
            {
              title: t("gallery_item1_title"),
              category: t("gallery_item1_category"),
              description: t("gallery_item1_desc"),
              imageSrc: "https://img.b2bpic.net/free-photo/3d-geometric-abstract-twist-background_1048-17491.jpg",
              imageAlt: "3D geometric abstract twist in dark ambient lighting"
            },
            {
              title: t("gallery_item2_title"),
              category: t("gallery_item2_category"),
              description: t("gallery_item2_desc"),
              imageSrc: "https://img.b2bpic.net/free-photo/modern-comfortable-workplace-home-there-are-computer-laptop-table_613910-13268.jpg",
              imageAlt: "Modern and comfortable workplace at home"
            },
            {
              title: t("gallery_item3_title"),
              category: t("gallery_item3_category"),
              description: t("gallery_item3_desc"),
              imageSrc: "https://img.b2bpic.net/free-photo/person-home-office-desk-using-green-screen-mockup-laptop_482257-121723.jpg",
              imageAlt: "Person at home office desk using mockup laptop"
            },
            {
              title: t("gallery_item4_title"),
              category: t("gallery_item4_category"),
              description: t("gallery_item4_desc"),
              imageSrc: "https://img.b2bpic.net/free-photo/aesthetic-circle-frame-background-gray-futuristic-minimal-style_53876-111073.jpg",
              imageAlt: "Futuristic circle frame background"
            }
          ]}
        />
      </div>

      <div id="services" data-webild-section="ServicesGhostList" data-webild-section-id="ServicesGhostList-1" data-section="services" className="relative z-[45]">
        <ServicesGhostList
          tag={t("services_tag")}
          items={[
            {
              title: t("services_s1_title"),
              description: t("services_s1_desc")
            },
            {
              title: t("services_s2_title"),
              description: t("services_s2_desc"),
              button: {
                text: t("services_s2_btn"),
                href: "/pricing"
              }
            },
            {
              title: t("services_s3_title"),
              description: t("services_s3_desc")
            },
            {
              title: t("services_s4_title"),
              description: t("services_s4_desc")
            },
            {
              title: t("services_s5_title"),
              description: t("services_s5_desc")
            }
          ]}
          description={t("services_desc")}
        />
      </div>

      <div id="cta" data-webild-section="CtaFloatingScreens" data-webild-section-id="CtaFloatingScreens-1" data-section="cta" className="relative z-[45]">
        <CtaFloatingScreens
          tag={t("cta_tag")}
          title={t("cta_title")}
          word={t("cta_word")}
          primaryButton={{
            text: t("cta_primary"),
            href: "#contact"
          }}
          secondaryButton={{
            text: t("cta_secondary"),
            href: "#services"
          }}
          items={[
            {
              imageSrc: "https://img.b2bpic.net/free-photo/mockup-copy-space-blank-screen-concept_53876-124218.jpg?_wi=1",
              imageAlt: "Mockup Copy Space Blank Screen Concept"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/woman-listening-businessman-office_482257-119431.jpg?_wi=1",
              imageAlt: "Woman listening to businessman in office"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/person-reading-online-magazine-using-digital-device_52683-107504.jpg?_wi=1",
              imageAlt: "Person reading an online magazine using a digital device"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/studio-arrangement-work_23-2151976862.jpg?_wi=1",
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
              imageAlt: "Person using laptop at table"
            }
          ]}
        />
      </div>

      <div id="process" data-webild-section="ProcessBentoPanels" data-webild-section-id="ProcessBentoPanels-1" data-section="process" className="relative z-[45]">
        <ProcessBentoPanels
          tag={t("process_tag")}
          title={t("process_title")}
          description={t("process_desc")}
          items={[
            {
              title: t("process_p1_title"),
              description: t("process_p1_desc")
            },
            {
              title: t("process_p2_title"),
              description: t("process_p2_desc")
            },
            {
              title: t("process_p3_title"),
              description: t("process_p3_desc")
            },
            {
              title: t("process_p4_title"),
              description: t("process_p4_desc")
            }
          ]}
        />
      </div>

      <div id="pricing" data-webild-section="PricingScopeColumns" data-webild-section-id="PricingScopeColumns-1" data-section="pricing" className="relative z-[45]">
        <PricingScopeColumns
          tag={t("pricing_home_tag")}
          title={t("pricing_home_title")}
          description={t("pricing_home_desc")}
          items={[
            {
              title: t("pricing_start_title"),
              description: t("pricing_start_desc"),
              price: "€400",
              period: t("pricing_start_period"),
              specs: [
                {
                  label: language === "mk" ? "Опсег" : "Scope",
                  value: language === "mk" ? "До 3 клучни страници" : "Up to 3 key pages"
                },
                {
                  label: language === "mk" ? "Дизајн" : "Design",
                  value: language === "mk" ? "Модерен прилагоден распоред" : "Custom modern layout"
                },
                {
                  label: language === "mk" ? "Стратегија" : "Strategy",
                  value: language === "mk" ? "Поставување аналитика" : "Analytics setup included"
                },
                {
                  label: language === "mk" ? "Интеграции" : "Integrations",
                  value: language === "mk" ? "Базично SEO подесување" : "SEO setup included"
                }
              ],
              button: {
                text: t("pricing_view_full"),
                href: "/pricing"
              }
            },
            {
              title: t("pricing_biz_title"),
              description: t("pricing_biz_desc"),
              price: "€1,000",
              period: t("pricing_biz_period"),
              specs: [
                {
                  label: language === "mk" ? "Опсег" : "Scope",
                  value: language === "mk" ? "До 7 клучни страници" : "Up to 7 key pages"
                },
                {
                  label: language === "mk" ? "Дизајн" : "Design",
                  value: language === "mk" ? "Напреден прилагоден распоред" : "Advanced custom layout"
                },
                {
                  label: language === "mk" ? "Стратегија" : "Strategy",
                  value: language === "mk" ? "Стратегија за содржина" : "Content strategy included"
                },
                {
                  label: language === "mk" ? "Интеграции" : "Integrations",
                  value: language === "mk" ? "CRM и Google профил" : "CRM and Google profile setup"
                }
              ],
              button: {
                text: t("pricing_view_full"),
                href: "/pricing"
              }
            },
            {
              title: t("pricing_sig_title"),
              description: t("pricing_sig_desc"),
              price: "€1,500+",
              period: t("pricing_sig_period"),
              specs: [
                {
                  label: language === "mk" ? "Опсег" : "Scope",
                  value: language === "mk" ? "Прилагодена архитектура" : "Custom site architecture"
                },
                {
                  label: language === "mk" ? "Дизајн" : "Design",
                  value: language === "mk" ? "Премиум уметничка насока" : "Signature art direction"
                },
                {
                  label: language === "mk" ? "Стратегија" : "Strategy",
                  value: language === "mk" ? "Усогласување на цел бренд" : "Full brand alignment"
                },
                {
                  label: language === "mk" ? "Интеграции" : "Integrations",
                  value: language === "mk" ? "Комплетно техничко подесување" : "Complete technical setup"
                }
              ],
              button: {
                text: t("pricing_view_full"),
                href: "/pricing"
              }
            }
          ]}
        />
      </div>

      <div id="faq" data-webild-section="FaqHairlineIndex" data-webild-section-id="FaqHairlineIndex-1" data-section="faq" className="relative z-[45]">
        <FaqHairlineIndex
          tag={t("faq_tag")}
          title={t("faq_title")}
          items={[
            {
              title: t("faq_q1"),
              description: t("faq_a1")
            },
            {
              title: t("faq_q2"),
              description: t("faq_a2")
            },
            {
              title: t("faq_q3"),
              description: t("faq_a3")
            },
            {
              title: t("faq_q4"),
              description: t("faq_a4")
            },
            {
              title: t("faq_q5"),
              description: t("faq_a5")
            },
            {
              title: t("faq_q6"),
              description: t("faq_a6")
            }
          ]}
        />
      </div>

      <div id="testimonial" data-webild-section="TestimonialPortraitQuote" data-webild-section-id="TestimonialPortraitQuote-1" data-section="testimonial" className="relative z-[45]">
        <TestimonialPortraitQuote
          label={t("test_tag")}
          title={t("test_title")}
          items={[
            {
              quote: t("test_q1"),
              name: t("test_name1"),
              role: t("test_role1"),
              imageSrc: "https://img.b2bpic.net/free-photo/attractive-blond-business-woman-white-shirt-eyeglasses-crossed-arms-grey-background_613910-13618.jpg",
              imageAlt: "Business woman"
            },
            {
              quote: t("test_q2"),
              name: t("test_name2"),
              role: t("test_role2"),
              imageSrc: "https://img.b2bpic.net/free-photo/closeup-confident-businessman-turn-face-camera-smiling-selfassured-standing-white-backgro_1258-111972.jpg",
              imageAlt: "Confident businessman"
            },
            {
              quote: t("test_q3"),
              name: t("test_name3"),
              role: t("test_role3"),
              imageSrc: "https://img.b2bpic.net/free-photo/shy-girl-grey-outfit-smiling-brown-background-attractive-short-haired-woman-oversize-jacket-laughing-isolated_197531-18579.jpg",
              imageAlt: "Operations lead"
            }
          ]}
        />
      </div>

      <div id="contact" data-webild-section="ContactUnderlineForm" data-webild-section-id="ContactUnderlineForm-1" data-section="contact" className="relative z-[45]">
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
