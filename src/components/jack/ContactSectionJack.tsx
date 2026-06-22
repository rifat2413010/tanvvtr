import { useEffect, useState } from "react";
import { z } from "zod";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "@/hooks/use-toast";
import FadeIn from "./FadeIn";
import ContactButton from "./ContactButton";
import { useSiteSection } from "@/hooks/useSiteSection";

const schema = z.object({
  name: z.string().trim().min(1, "Name is required").max(100),
  email: z.string().trim().email("Invalid email").max(255),
  message: z.string().trim().min(1, "Message is required").max(2000),
});

interface SocialLink {
  id: string;
  platform: string;
  url: string;
  is_active: boolean;
}

const CONTACT_FALLBACK = {
  heading: "Contact",
  namePlaceholder: "Your name",
  emailPlaceholder: "Your email",
  messagePlaceholder: "Your message",
  submitLabel: "Send Message",
  successTitle: "Message Sent!",
  successDescription: "I'll get back to you soon.",
  footerText: "© Tanvir Rifat",
};

const ContactSectionJack = () => {
  const { content: c } = useSiteSection("contact", CONTACT_FALLBACK);
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [submitting, setSubmitting] = useState(false);
  const [socials, setSocials] = useState<SocialLink[]>([]);

  useEffect(() => {
    (async () => {
      const { data } = await supabase
        .from("social_links")
        .select("*")
        .eq("is_active", true)
        .order("display_order", { ascending: true });
      if (data) setSocials(data as SocialLink[]);
    })();
  }, []);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const v = schema.safeParse(form);
    if (!v.success) {
      toast({ title: "Validation Error", description: v.error.errors[0].message, variant: "destructive" });
      return;
    }
    setSubmitting(true);
    const { error } = await supabase.from("contact_submissions").insert({
      name: form.name.trim(),
      email: form.email.trim(),
      message: form.message.trim(),
    });
    if (error) {
      toast({ title: "Error", description: "Failed to send message.", variant: "destructive" });
    } else {
      toast({ title: c.successTitle, description: c.successDescription });
      setForm({ name: "", email: "", message: "" });
    }
    setSubmitting(false);
  };

  return (
    <section id="contact" className="px-5 sm:px-8 md:px-10 py-20 sm:py-24 md:py-32 relative" style={{ background: "#0C0C0C" }}>
      <FadeIn y={40}>
        <h2
          className="hero-heading font-black uppercase leading-none tracking-tight text-center mb-12 md:mb-20"
          style={{ fontSize: "clamp(3rem, 12vw, 160px)" }}
        >
          {c.heading}
        </h2>
      </FadeIn>

      <div className="max-w-3xl mx-auto">
        <FadeIn delay={0.1}>
          <form onSubmit={submit} className="flex flex-col gap-5">
            <input
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder={c.namePlaceholder}
              className="bg-transparent border-2 border-[#D7E2EA]/30 rounded-full px-6 py-4 text-[#D7E2EA] placeholder:text-[#D7E2EA]/40 focus:border-[#D7E2EA] outline-none"
            />
            <input
              type="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              placeholder={c.emailPlaceholder}
              className="bg-transparent border-2 border-[#D7E2EA]/30 rounded-full px-6 py-4 text-[#D7E2EA] placeholder:text-[#D7E2EA]/40 focus:border-[#D7E2EA] outline-none"
            />
            <textarea
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              placeholder={c.messagePlaceholder}
              rows={5}
              className="bg-transparent border-2 border-[#D7E2EA]/30 rounded-3xl px-6 py-4 text-[#D7E2EA] placeholder:text-[#D7E2EA]/40 focus:border-[#D7E2EA] outline-none resize-none"
            />
            <div className="flex justify-center mt-4">
              <ContactButton onClick={() => submit(new Event("submit") as unknown as React.FormEvent)} label={submitting ? "Sending…" : c.submitLabel} />
            </div>
          </form>
        </FadeIn>

        {socials.length > 0 && (
          <div className="mt-16 flex flex-wrap justify-center gap-4">
            {socials.map((s) => (
              <a
                key={s.id}
                href={s.url}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-2 rounded-full border-2 border-[#D7E2EA]/40 text-[#D7E2EA] uppercase tracking-widest text-sm hover:bg-[#D7E2EA]/10 transition-colors"
              >
                {s.platform}
              </a>
            ))}
          </div>
        )}
      </div>

      <div className="text-center mt-20 text-[#D7E2EA]/40 uppercase tracking-widest text-xs">
        {c.footerText}
      </div>
    </section>
  );
};

export default ContactSectionJack;
