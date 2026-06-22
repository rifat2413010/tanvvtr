-- Create categories table for portfolio categories
CREATE TABLE public.portfolio_categories (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL UNIQUE,
  display_order INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE public.portfolio_categories ENABLE ROW LEVEL SECURITY;

-- Anyone can view categories
CREATE POLICY "Anyone can view categories"
ON public.portfolio_categories
FOR SELECT
USING (true);

-- Only admins can manage categories
CREATE POLICY "Admins can manage categories"
ON public.portfolio_categories
FOR ALL
USING (is_admin());

-- Insert default categories
INSERT INTO public.portfolio_categories (name, display_order) VALUES
  ('Video Edit', 1),
  ('Web Design', 2),
  ('Graphics Design', 3);