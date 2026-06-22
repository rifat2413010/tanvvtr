-- Create table for social media links
CREATE TABLE public.social_links (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  platform text NOT NULL UNIQUE,
  url text NOT NULL,
  icon_name text NOT NULL,
  display_order integer DEFAULT 0,
  is_active boolean DEFAULT true,
  created_at timestamp with time zone NOT NULL DEFAULT now(),
  updated_at timestamp with time zone NOT NULL DEFAULT now()
);

-- Enable RLS
ALTER TABLE public.social_links ENABLE ROW LEVEL SECURITY;

-- Anyone can view active social links
CREATE POLICY "Anyone can view active social links"
ON public.social_links
FOR SELECT
USING (is_active = true);

-- Admins can manage all social links
CREATE POLICY "Admins can manage social links"
ON public.social_links
FOR ALL
USING (is_admin());

-- Add trigger for updated_at
CREATE TRIGGER update_social_links_updated_at
BEFORE UPDATE ON public.social_links
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();

-- Insert default social links
INSERT INTO public.social_links (platform, url, icon_name, display_order) VALUES
('Facebook', 'https://facebook.com', 'Facebook', 1),
('Instagram', 'https://instagram.com', 'Instagram', 2),
('Twitter', 'https://twitter.com', 'Twitter', 3),
('LinkedIn', 'https://linkedin.com', 'Linkedin', 4),
('YouTube', 'https://youtube.com', 'Youtube', 5);