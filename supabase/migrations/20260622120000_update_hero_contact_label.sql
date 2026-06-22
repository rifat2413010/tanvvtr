UPDATE public.site_sections
SET content = jsonb_set(content, '{loginLabel}', '"Contact"', true)
WHERE section_key = 'hero';
