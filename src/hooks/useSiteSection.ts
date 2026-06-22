import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";

export function useSiteSection<T extends Record<string, any>>(key: string, fallback: T) {
  const [content, setContent] = useState<T>(fallback);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    let active = true;
    (async () => {
      const { data } = await supabase
        .from("site_sections")
        .select("content")
        .eq("section_key", key)
        .maybeSingle();
      if (active && data?.content) {
        setContent({ ...fallback, ...(data.content as T) });
      }
      if (active) setLoaded(true);
    })();
    return () => {
      active = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);

  return { content, loaded };
}
