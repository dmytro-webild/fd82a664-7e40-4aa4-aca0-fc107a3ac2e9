import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { useKitMotion } from "@/components/kit/kitMotion";
import { useSiteForm } from "@/components/kit/submitForm";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

export type Field = {
  name: string;
  label: string;
  type?: "text" | "email" | "tel" | "textarea";
  placeholder?: string;
  required?: boolean;
};

export type ContactUnderlineFormProps = {
  tag?: string;
  title?: string;
  subtitle?: string;
  infoTitle?: string;
  emailLabel?: string;
  phoneLabel?: string;
  locationLabel?: string;
  emailValue?: string;
  phoneValue?: string;
  locationValue?: string;
  responseTime?: string;
  requiredText?: string;
  optionalText?: string;
  fields?: Field[];
  servicesLabel?: string;
  services?: string[];
  button?: { text: string };
  successText?: string;
  sendingText?: string;
  errorText?: string;
  ariaLabel?: string;
  className?: string;
};

const ContactUnderlineForm = ({
  tag = "07 / CONTACT",
  title = "Let's talk about your business",
  subtitle = "Reach out to us directly via email or phone, or submit the form below to request a callback.",
  infoTitle = "Official Contact Information",
  emailLabel = "Email Address",
  phoneLabel = "Phone Number",
  locationLabel = "Location",
  emailValue = "getwebnex@gmail.com",
  phoneValue = "+389 72 279 310",
  locationValue = "Skopje, North Macedonia",
  responseTime = "Fast response within 24 hours",
  requiredText = "Required",
  optionalText = "Optional",
  fields = [
    { name: "fullName", label: "Full Name", placeholder: "Your full name", required: true },
    { name: "company", label: "Company Name", placeholder: "Your company name", required: true },
    { name: "industry", label: "Business Activity / Industry", placeholder: "e.g. Retail, Tech, Finance", required: true },
    { name: "phone", label: "Phone Number", type: "tel", placeholder: "+389 7X XXX XXX", required: true },
    { name: "email", label: "Email Address", type: "email", placeholder: "getwebnex@gmail.com", required: false },
    { name: "message", label: "Project Details", type: "textarea", placeholder: "Describe your scope and goals", required: false },
  ],
  servicesLabel = "Select Service",
  services = ["Brand Strategy", "Web Development", "Search & SEO", "Social & Content", "Complete Package"],
  button = { text: "Request a Callback" },
  successText = "Inquiry sent successfully! We will contact you shortly.",
  sendingText = "Sending inquiry...",
  errorText = "Error sending inquiry. Please try again.",
  ariaLabel,
  className,
}: ContactUnderlineFormProps) => {
  const reduce = !!useReducedMotion();
  const live = !reduce;
  const { ease, base, slow } = useKitMotion();
  const [active, setActive] = useState(0);
  const form = useSiteForm();
  const words = title.trim().split(/\s+/);
  const rise = (i: number) => ({ hidden: { opacity: 0, y: 24 }, shown: { opacity: 1, y: 0, transition: { duration: slow * 0.7, ease, delay: 0.1 + i * 0.06 } } });
  const wipe = (i: number) => ({ hidden: { clipPath: "inset(0 100% 0 0)" }, shown: { clipPath: "inset(0 0% 0 0)", transition: { duration: slow, ease, delay: 0.15 + i * 0.06 } } });

  const rawPhone = phoneValue.replace(/\s+/g, "");

  return (
    <section aria-label={ariaLabel ?? title} className={cn("relative py-[var(--section-space)] text-foreground", className)}>
      <div className="kit-glass mx-auto flex w-[var(--container)] flex-col gap-[clamp(1.5rem,3vw,3rem)] p-[1.375rem] lg:p-[clamp(2rem,3.5vw,3.5rem)]">
        
        {/* Section Header */}
        <div className="flex flex-col gap-2 max-w-3xl">
          <p className="font-mono text-[length:var(--text-label)] uppercase tracking-widest text-accent font-semibold">
            {tag}
          </p>
          <motion.h2
            aria-label={title}
            initial={live ? "hidden" : false}
            whileInView="shown"
            viewport={{ once: true, amount: 0.5 }}
            className="flex flex-wrap gap-x-[0.25em] text-[length:var(--text-h1)] font-extrabold tracking-tight"
          >
            {words.map((word, i) => (
              <div key={`${word}-${i}`} aria-hidden="true" className="overflow-hidden pb-[0.15em] -mb-[0.15em]">
                <motion.div variants={{ hidden: { y: "110%" }, shown: { y: "0%", transition: { duration: slow, ease, delay: i * 0.04 } } }} className="whitespace-nowrap">
                  {word}
                </motion.div>
              </div>
            ))}
          </motion.h2>
          {subtitle && (
            <p className="text-muted-foreground text-[length:var(--text-body)] leading-relaxed mt-1">
              {subtitle}
            </p>
          )}
        </div>

        <div className="grid gap-[clamp(2rem,4vw,3.5rem)] lg:grid-cols-12 lg:gap-[var(--gap)] pt-4">

          {/* Official Contact Info Card Column */}
          <motion.div
            initial={live ? { opacity: 0, x: -20 } : false}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: slow, ease }}
            className="lg:col-span-4 flex flex-col gap-6 rounded-[var(--radius-card)] border border-border/60 bg-background/40 p-6 backdrop-blur-md shadow-xl justify-between"
          >
            <div className="flex flex-col gap-5">
              <div className="border-b border-border/50 pb-3">
                <h3 className="font-mono text-xs uppercase tracking-wider text-accent font-semibold">
                  {infoTitle}
                </h3>
                <p className="text-xs text-muted-foreground mt-1 font-sans">
                  WEBNEX Creative Agency
                </p>
              </div>

              {/* Email Link */}
              <div className="flex flex-col gap-1">
                <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground flex items-center gap-1.5">
                  <svg className="size-3.5 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 002-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  {emailLabel}
                </span>
                <a
                  href={`mailto:${emailValue}`}
                  className="text-base font-semibold text-foreground hover:text-accent transition-colors underline decoration-border/60 underline-offset-4 hover:decoration-accent"
                >
                  {emailValue}
                </a>
              </div>

              {/* Phone Link */}
              <div className="flex flex-col gap-1">
                <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground flex items-center gap-1.5">
                  <svg className="size-3.5 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                  {phoneLabel}
                </span>
                <a
                  href={`tel:${rawPhone}`}
                  className="text-base font-semibold text-foreground hover:text-accent transition-colors underline decoration-border/60 underline-offset-4 hover:decoration-accent"
                >
                  {phoneValue}
                </a>
              </div>

              {/* Location */}
              <div className="flex flex-col gap-1">
                <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground flex items-center gap-1.5">
                  <svg className="size-3.5 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  {locationLabel}
                </span>
                <span className="text-sm font-medium text-foreground">
                  {locationValue}
                </span>
              </div>
            </div>

            {/* Availability Badge */}
            <div className="pt-4 border-t border-border/40 flex items-center gap-2 font-mono text-[11px] text-muted-foreground">
              <span className="relative flex size-2 shrink-0">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
                <span className="relative inline-flex rounded-full size-2 bg-accent"></span>
              </span>
              <span>{responseTime}</span>
            </div>
          </motion.div>

          {/* Callback Request Form Column */}
          <motion.form
            onSubmit={form.onSubmit}
            initial={live ? "hidden" : false}
            whileInView="shown"
            viewport={{ once: true }}
            className="flex flex-col gap-[clamp(1.25rem,2vw,1.75rem)] lg:col-span-8"
          >
            {form.honeypot}
            <div className="grid gap-[clamp(1.25rem,2vw,1.75rem)] sm:grid-cols-2">
              {fields.map((field, i) => (
                <motion.label
                  key={field.name}
                  variants={rise(i)}
                  className={cn(
                    "group flex flex-col gap-[0.5rem]",
                    field.type === "textarea" ? "sm:col-span-2" : ""
                  )}
                >
                  <p className="font-mono text-[length:var(--text-label)] uppercase leading-[1.2] tracking-[var(--label-tracking)] flex items-center justify-between">
                    <span>{field.label}</span>
                    {field.required ? (
                      <span className="text-accent font-semibold text-[11px] lower-case">
                        * ({requiredText})
                      </span>
                    ) : (
                      <span className="text-muted-foreground/70 font-normal text-[11px] lowercase">
                        ({optionalText})
                      </span>
                    )}
                  </p>
                  {field.type === "textarea" ? (
                    <textarea
                      name={field.name}
                      placeholder={field.placeholder}
                      required={field.required}
                      rows={3}
                      className="w-full resize-none bg-transparent pb-[0.5rem] pt-1 text-[length:var(--text-body)] leading-[1.3] tracking-[-0.02em] text-foreground outline-none placeholder:text-muted-foreground/60 border-b border-input focus:border-foreground transition-colors"
                    />
                  ) : (
                    <input
                      name={field.name}
                      type={field.type ?? "text"}
                      placeholder={field.placeholder}
                      required={field.required}
                      className="w-full bg-transparent pb-[0.5rem] pt-1 text-[length:var(--text-body)] leading-[1.3] tracking-[-0.02em] text-foreground outline-none placeholder:text-muted-foreground/60 border-b border-input focus:border-foreground transition-colors"
                    />
                  )}
                  <motion.div variants={wipe(i)} aria-hidden="true" className="-mt-[0.5rem] h-px w-full bg-input transition-colors duration-300 group-focus-within:bg-accent" />
                </motion.label>
              ))}
            </div>

            {services.length > 0 && (
              <motion.fieldset
                initial={live ? { opacity: 0, y: 24 } : false}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: slow * 0.5, ease }}
                className="flex flex-col gap-[0.75rem] mt-2"
              >
                <legend className="text-[length:var(--text-label)] font-mono uppercase tracking-[var(--label-tracking)] text-muted-foreground">{servicesLabel}</legend>
                <div className="flex flex-wrap gap-[0.5rem]">
                  {services.map((service, i) => (
                    <button
                      key={`${service}-${i}`}
                      type="button"
                      aria-pressed={active === i}
                      onClick={() => setActive(i)}
                      className={cn(
                        "min-h-[2.5rem] whitespace-nowrap border px-[0.875rem] font-mono text-[11px] uppercase tracking-[var(--label-tracking)] transition-colors rounded-md",
                        active === i ? "border-accent bg-accent/10 text-accent font-semibold" : "border-input/80 text-muted-foreground hover:border-foreground hover:text-foreground",
                      )}
                      style={{ transitionDuration: `${base * 0.5}s` }}
                    >
                      {service}
                    </button>
                  ))}
                </div>
                <input type="hidden" name="service" value={services[active] ?? ""} />
              </motion.fieldset>
            )}

            {button && (
              <motion.div
                initial={live ? { opacity: 0, y: 24 } : false}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: slow * 0.5, ease }}
                className="pt-[0.75rem]"
              >
                <button
                  type="submit"
                  disabled={form.sent || form.sending}
                  aria-live="polite"
                  className="btn-primary w-full sm:w-auto sm:min-w-[16rem] justify-center"
                >
                  <p className="btn-label">{form.sent ? successText : form.sending ? sendingText : form.failed ? errorText : button.text}</p>
                </button>

                {form.sent && (
                  <p className="mt-2 text-xs text-emerald-400 font-mono">
                    {successText}
                  </p>
                )}
                {form.failed && (
                  <p className="mt-2 text-xs text-rose-400 font-mono">
                    {form.error || errorText}
                  </p>
                )}
              </motion.div>
            )}
          </motion.form>
        </div>
      </div>
    </section>
  );
};

export default ContactUnderlineForm;
