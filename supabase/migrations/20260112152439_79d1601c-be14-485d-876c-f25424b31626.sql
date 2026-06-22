-- Add video support columns to portfolio_items
ALTER TABLE public.portfolio_items 
ADD COLUMN IF NOT EXISTS type TEXT DEFAULT 'image' CHECK (type IN ('image', 'video')),
ADD COLUMN IF NOT EXISTS video_url TEXT,
ADD COLUMN IF NOT EXISTS thumbnail_url TEXT;

-- Create storage bucket for portfolio media (videos and images)
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
  'portfolio-media', 
  'portfolio-media', 
  true, 
  104857600,  -- 100MB limit for videos
  ARRAY['image/jpeg', 'image/png', 'image/gif', 'image/webp', 'video/mp4', 'video/webm', 'video/quicktime']
) ON CONFLICT (id) DO NOTHING;

-- Storage policies for portfolio media bucket
CREATE POLICY "Anyone can view portfolio media"
ON storage.objects FOR SELECT
USING (bucket_id = 'portfolio-media');

CREATE POLICY "Admins can upload portfolio media"
ON storage.objects FOR INSERT
WITH CHECK (bucket_id = 'portfolio-media' AND public.is_admin());

CREATE POLICY "Admins can update portfolio media"
ON storage.objects FOR UPDATE
USING (bucket_id = 'portfolio-media' AND public.is_admin());

CREATE POLICY "Admins can delete portfolio media"
ON storage.objects FOR DELETE
USING (bucket_id = 'portfolio-media' AND public.is_admin());