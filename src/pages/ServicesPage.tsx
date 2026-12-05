import { useLanguage } from "@/context/useLanguage";
import ModelStage from "@/components/kit/ModelStage";
import ChrysalisDevelopmentModel from "@/components/models/ChrysalisDevelopmentModel";
import ServicesGhostList from "@/components/sections/features/ServicesGhostList";
import ProcessBentoPanels from "@/components/sections/features/ProcessBentoPanels";
import CtaFloatingScreens from "@/components/sections/statement/CtaFloatingScreens";
import ContactUnderlineForm from "@/components/sections/contact/ContactUnderlineForm";

export default function ServicesPage() {
  const { t } = useLanguage();

  return (
    <>
      <ModelStage
        model={<ChrysalisDevelopmentModel />}
        fixed={{
          x: 0.72,
          y: 0.5,
          scale: 0.75,
          sm: { y: 0.58, scale: 0.78 },
          scroll: { rotate: 360, tilt: 15, scale: 0.1, x: 0.05 }
        }}
        dpr={{ lg: 1.5, sm: 1.25 }}
      />

      {/* Hero Header for Services Page */}
      <section className="relative pt-[calc(var(--section-space)*1.2)] pb-[var(--section-space)] z-[45] border-b border-border">
        <div className="w-[var(--container)] mx-auto px-[var(--gutter)] text-center">
          <p className="font-mono text-[length:var(--text-label)] uppercase text-accent mb-4 tracking-widest">
            03 / {t("nav_services")}
          </p>
          <h1 className="text-[length:calc(var(--text-h1)*0.85)] font-medium leading-[1.05] tracking-[-0.04em] mb-6 max-w-4xl mx-auto text-balance">
            {t("services_desc")}
          </h1>
          <p className="text-[length:var(--text-body)] leading-relaxed text-muted-foreground max-w-2xl mx-auto text-balance">
            {t("hero_description")}
          </p>
        </div>
      </section>

      {/* Services List Section */}
      <div id="services-list" data-webild-section="ServicesGhostList" data-section="services" className="relative z-[45]">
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

      {/* Process Bento Panels Section */}
      <div id="process" data-webild-section="ProcessBentoPanels" data-section="process" className="relative z-[45]">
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

      {/* Portfolio Call to Action */}
      <div id="cta" data-webild-section="CtaFloatingScreens" data-section="cta" className="relative z-[45]">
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
            href: "/pricing"
          }}
          items={[
            {
              imageSrc: "https://img.b2bpic.net/free-photo/mockup-copy-space-blank-screen-concept_53876-124218.jpg?_wi=2",
              imageAlt: "Mockup Copy Space Blank Screen Concept"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/woman-listening-businessman-office_482257-119431.jpg?_wi=2",
              imageAlt: "Woman listening to businessman in office"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/person-reading-online-magazine-using-digital-device_52683-107504.jpg?_wi=2",
              imageAlt: "Person reading an online magazine using a digital device"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/studio-arrangement-work_23-2151976862.jpg?_wi=2",
              imageAlt: "Studio arrangement for work"
            }
          ]}
        />
      </div>

      {/* Contact Form */}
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
