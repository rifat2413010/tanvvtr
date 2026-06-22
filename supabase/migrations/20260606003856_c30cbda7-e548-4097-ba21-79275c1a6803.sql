CREATE TABLE public.site_sections (
  section_key TEXT PRIMARY KEY,
  content JSONB NOT NULL DEFAULT '{}'::jsonb,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

GRANT SELECT ON public.site_sections TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.site_sections TO authenticated;
GRANT ALL ON public.site_sections TO service_role;

ALTER TABLE public.site_sections ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view site sections"
  ON public.site_sections FOR SELECT
  USING (true);

CREATE POLICY "Admins can manage site sections"
  ON public.site_sections FOR ALL
  USING (is_admin())
  WITH CHECK (is_admin());

CREATE TRIGGER update_site_sections_updated_at
  BEFORE UPDATE ON public.site_sections
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

INSERT INTO public.site_sections (section_key, content) VALUES
('hero', '{
  "brand": "Tanvir",
  "title": "Crafting Bold Visuals & Digital Experiences",
  "subtitle": "I''m Tanvir Rifat — a 3D creator and designer building striking brands, immersive visuals, and modern web experiences that leave a lasting impression.",
  "primaryCtaLabel": "Start Today",
  "primaryCtaHref": "#portfolio",
  "secondaryCtaLabel": "Discover How",
  "secondaryCtaHref": "#about",
  "loginLabel": "Contact",
  "beginLabel": "Begin Now"
}'::jsonb),
('about', '{
  "heading": "About me",
  "body": "With more than three years of experience in design, i focus on branding, web design, video editing and AI experiences. I truly enjoy working with brands that aim to stand out and present their best image. Let''s build something incredible together!"
}'::jsonb),
('skills', '{
  "eyebrow": "My Expertise",
  "heading": "Skills & Proficiency",
  "subheading": "Years of experience have helped me master these creative and technical skills",
  "items": [
    {"name": "Graphics Design", "percentage": 90, "icon": "Palette"},
    {"name": "Video Editing", "percentage": 95, "icon": "Video"},
    {"name": "Website Design", "percentage": 69, "icon": "Globe"},
    {"name": "AI Agent Creating", "percentage": 76, "icon": "Bot"},
    {"name": "Social Media Design", "percentage": 96, "icon": "Share2"},
    {"name": "Branding & Logo", "percentage": 93, "icon": "Sparkles"}
  ]
}'::jsonb),
('services', '{
  "heading": "Services",
  "items": [
    {"num": "01", "name": "VIDEO EDITING", "desc": "Video Editing Cinematic cuts, smooth transitions, and color-graded storytelling — crafted frame by frame to match your brand''s voice. From short-form reels to long-form content, every edit is built to stop the scroll and drive results. Ideal for: Social media, ads, YouTube, brand films & more."},
    {"num": "02", "name": "Rendering", "desc": "High-quality, photorealistic renders that showcase designs with custom lighting, textures, and materials to bring concepts to life."},
    {"num": "03", "name": "Motion Design", "desc": "Dynamic animations and motion graphics that add energy and storytelling to brands, products, and digital experiences."},
    {"num": "04", "name": "Branding", "desc": "Crafting cohesive visual identities — from logos to full brand systems — that communicate a clear and memorable presence."},
    {"num": "05", "name": "Web Design", "desc": "Designing clean, modern, and conversion-focused websites with attention to layout, typography, and user experience."}
  ]
}'::jsonb),
('contact', '{
  "heading": "Contact",
  "namePlaceholder": "Your name",
  "emailPlaceholder": "Your email",
  "messagePlaceholder": "Your message",
  "submitLabel": "Send Message",
  "successTitle": "Message Sent!",
  "successDescription": "I''ll get back to you soon.",
  "footerText": "© Tanvir Rifat"
}'::jsonb);
