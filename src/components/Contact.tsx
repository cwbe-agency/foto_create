"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { Phone, MapPin, Instagram, Youtube, Send } from "lucide-react";
import { STUDIO } from "@/lib/data";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    eventType: "Wedding",
    date: "",
    message: "",
  });

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const body = encodeURIComponent(
      `Hi Foto Create Studio,\n\nName: ${form.name}\nEmail: ${form.email}\nEvent: ${form.eventType}\nDate: ${form.date}\n\n${form.message}`
    );
    const subject = encodeURIComponent(
      `New Enquiry · ${form.eventType} · ${form.name}`
    );
    window.location.href = `mailto:${STUDIO.email}?subject=${subject}&body=${body}`;
  };

  const whatsappHref = `https://wa.me/${
    STUDIO.whatsappNumber
  }?text=${encodeURIComponent(STUDIO.whatsappMessage)}`;

  return (
    <section
      id="contact"
      data-testid="contact-section"
      className="relative bg-charcoal text-ivory py-24 md:py-32 lg:py-40 overflow-hidden"
    >
      <div className="absolute inset-0 grain pointer-events-none" />

      <div className="relative mx-auto max-w-[1400px] px-6 md:px-10 lg:px-14">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Left: heading + details */}
          <div className="lg:col-span-6">
            <motion.span
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="eyebrow text-gold"
            >
              Let&apos;s create together
            </motion.span>

            <motion.h2
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, delay: 0.1 }}
              className="font-serif-display text-4xl md:text-5xl lg:text-[4.2rem] leading-[1.05] tracking-tight mt-4 max-w-xl"
            >
              Tell us about
              <br />
              <span className="italic text-gold">your story.</span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, delay: 0.2 }}
              className="mt-7 text-ivory/70 max-w-md leading-relaxed"
            >
              We book a limited number of weddings each year to give every
              couple our complete attention. Share a few details — we usually
              respond within 24 hours.
            </motion.p>

            {/* Details list */}
            <div className="mt-10 space-y-6">
              <ContactRow
                icon={<Phone className="w-4 h-4" />}
                label="Call / WhatsApp"
                value={STUDIO.phone}
                href={`tel:${STUDIO.phoneIntl}`}
                testid="contact-phone"
              />
              <ContactRow
                icon={<Instagram className="w-4 h-4" />}
                label="Instagram"
                value={`@${STUDIO.instagramHandle}`}
                href={STUDIO.instagramUrl}
                testid="contact-instagram"
              />
              <ContactRow
                icon={<Youtube className="w-4 h-4" />}
                label="YouTube"
                value="youtube.com/c/FOTOCREATE"
                href={STUDIO.youtubeUrl}
                testid="contact-youtube"
              />
              <ContactRow
                icon={<MapPin className="w-4 h-4" />}
                label="Studio"
                value={STUDIO.address}
                href={STUDIO.mapsLink}
                testid="contact-location"
              />
            </div>

            {/* WhatsApp prominent CTA */}
            <motion.a
              href={whatsappHref}
              target="_blank"
              rel="noreferrer"
              data-testid="contact-whatsapp-cta"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, delay: 0.4 }}
              className="mt-10 inline-flex items-center gap-3 px-8 py-4 bg-gold text-charcoal text-[0.72rem] tracking-[0.28em] uppercase font-medium hover:bg-burnt hover:text-ivory transition-colors duration-500"
            >
              <svg
                viewBox="0 0 24 24"
                className="w-4 h-4"
                fill="currentColor"
                aria-hidden
              >
                <path d="M17.5 14.4c-.3-.1-1.7-.8-2-.9-.3-.1-.4-.1-.6.1-.2.3-.7.9-.8 1.1-.2.2-.3.2-.5.1-.3-.1-1.2-.4-2.3-1.4-.9-.8-1.4-1.7-1.6-2-.2-.3 0-.4.1-.5.1-.1.3-.3.4-.5.1-.2.2-.3.3-.5.1-.2 0-.4 0-.5 0-.1-.6-1.5-.9-2-.2-.5-.5-.4-.6-.4h-.5c-.2 0-.5.1-.7.3-.2.3-.9.9-.9 2.2 0 1.3.9 2.5 1.1 2.7.1.2 1.9 2.9 4.7 4 .7.3 1.2.5 1.6.6.7.2 1.3.2 1.8.1.5-.1 1.7-.7 1.9-1.4.2-.7.2-1.2.2-1.4-.1-.1-.3-.2-.6-.3zM12 2C6.5 2 2 6.5 2 12c0 1.8.5 3.5 1.3 4.9L2 22l5.2-1.4c1.4.8 3 1.2 4.7 1.2 5.5 0 10-4.5 10-10S17.5 2 12 2z" />
              </svg>
              Chat on WhatsApp
            </motion.a>
          </div>

          {/* Right: form + map */}
          <div className="lg:col-span-6">
            <motion.form
              onSubmit={onSubmit}
              data-testid="contact-form"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9 }}
              className="bg-ivory/5 border border-ivory/15 backdrop-blur-sm p-6 md:p-9"
            >
              <h3 className="font-serif-display text-2xl md:text-3xl">
                Enquiry form
              </h3>

              <div className="mt-6 grid sm:grid-cols-2 gap-5">
                <Field
                  label="Your Name"
                  testid="form-name"
                  value={form.name}
                  onChange={(v) => setForm({ ...form, name: v })}
                  required
                />
                <Field
                  label="Email"
                  type="email"
                  testid="form-email"
                  value={form.email}
                  onChange={(v) => setForm({ ...form, email: v })}
                  required
                />
                <SelectField
                  label="Event Type"
                  testid="form-event-type"
                  value={form.eventType}
                  onChange={(v) => setForm({ ...form, eventType: v })}
                  options={[
                    "Wedding",
                    "Pre-Wedding",
                    "Engagement",
                    "Kids & Babies",
                    "Cinematography",
                    "Other",
                  ]}
                />
                <Field
                  label="Event Date"
                  type="date"
                  testid="form-date"
                  value={form.date}
                  onChange={(v) => setForm({ ...form, date: v })}
                />
              </div>

              <div className="mt-5">
                <label className="eyebrow text-ivory/55 block mb-2">
                  Tell us your story
                </label>
                <textarea
                  value={form.message}
                  data-testid="form-message"
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  rows={4}
                  className="w-full bg-transparent border-b border-ivory/25 focus:border-gold outline-none py-2 text-ivory placeholder-ivory/40 resize-none transition-colors"
                  placeholder="A little about you, the venue, the vibe..."
                />
              </div>

              <button
                type="submit"
                data-testid="form-submit"
                className="mt-7 inline-flex items-center gap-2 px-7 py-3.5 bg-ivory text-charcoal text-[0.72rem] tracking-[0.28em] uppercase font-medium hover:bg-gold transition-colors duration-500"
              >
                Send Enquiry <Send className="w-4 h-4" />
              </button>

              <p className="mt-5 text-ivory/45 text-xs leading-relaxed">
                By submitting, you agree to be contacted via email or WhatsApp.
                We never share your details.
              </p>
            </motion.form>

            {/* Map */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, delay: 0.15 }}
              className="mt-6 aspect-[16/9] w-full overflow-hidden border border-ivory/15"
              data-testid="contact-map"
            >
              <iframe
                src={STUDIO.mapEmbed}
                width="100%"
                height="100%"
                style={{ border: 0, filter: "grayscale(0.4) brightness(0.85)" }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Studio location"
              />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ContactRow({
  icon,
  label,
  value,
  href,
  testid,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  href: string;
  testid: string;
}) {
  return (
    <a
      href={href}
      target={href.startsWith("http") ? "_blank" : undefined}
      rel="noreferrer"
      data-testid={testid}
      className="group flex items-start gap-4 hover:text-gold transition-colors duration-500"
    >
      <span className="mt-1 text-gold/80 group-hover:text-gold transition-colors">
        {icon}
      </span>
      <div>
        <div className="eyebrow text-ivory/50 text-[0.62rem]">{label}</div>
        <div className="font-serif-display text-xl md:text-2xl mt-0.5">
          {value}
        </div>
      </div>
    </a>
  );
}

function Field({
  label,
  value,
  onChange,
  type = "text",
  required = false,
  testid,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  type?: string;
  required?: boolean;
  testid: string;
}) {
  return (
    <div>
      <label className="eyebrow text-ivory/55 block mb-2">{label}</label>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        required={required}
        data-testid={testid}
        className="w-full bg-transparent border-b border-ivory/25 focus:border-gold outline-none py-2 text-ivory transition-colors"
      />
    </div>
  );
}

function SelectField({
  label,
  value,
  onChange,
  options,
  testid,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  options: string[];
  testid: string;
}) {
  return (
    <div>
      <label className="eyebrow text-ivory/55 block mb-2">{label}</label>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        data-testid={testid}
        className="w-full bg-transparent border-b border-ivory/25 focus:border-gold outline-none py-2 text-ivory transition-colors appearance-none cursor-pointer"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 20 20'><path fill='%23C5A059' d='M6 8l4 4 4-4'/></svg>\")",
          backgroundRepeat: "no-repeat",
          backgroundPosition: "right 0 center",
          backgroundSize: "20px",
        }}
      >
        {options.map((o) => (
          <option key={o} value={o} className="bg-charcoal">
            {o}
          </option>
        ))}
      </select>
    </div>
  );
}
