import { useLanguage } from "@/context/useLanguage";
import ModelStage from "@/components/kit/ModelStage";
import ButterflyEvolutionModel from "@/components/models/ButterflyEvolutionModel";
import PricingScopeColumns from "@/components/sections/pricing/PricingScopeColumns";
import ContactUnderlineForm from "@/components/sections/contact/ContactUnderlineForm";
import FaqHairlineIndex from "@/components/sections/faq/FaqHairlineIndex";

export default function PricingPage() {
  const { t } = useLanguage();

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
          <p className="font-mono text-[length:var(--text-label)] uppercase text-accent mb-4 tracking-widest font-semibold">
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

      {/* INTERACTIVE 3D FLIP CARDS & PACKAGE BUILDER SECTION */}
      <div id="pricing-interactive" className="relative z-[45]">
        <PricingScopeColumns />
      </div>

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
