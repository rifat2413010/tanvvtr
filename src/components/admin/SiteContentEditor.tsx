import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "@/hooks/use-toast";
import { Plus, Trash2, Save } from "lucide-react";

type SectionKey = "hero" | "about" | "services" | "contact";

const TABS: { key: SectionKey; label: string }[] = [
  { key: "hero", label: "Hero" },
  { key: "about", label: "About" },
  { key: "services", label: "Services" },
  { key: "contact", label: "Contact" },
];

const inputCls =
  "w-full px-4 py-3 rounded-xl glass border border-white/10 bg-transparent focus:border-primary/50 focus:outline-none";

const SiteContentEditor = () => {
  const [active, setActive] = useState<SectionKey>("hero");
  const [data, setData] = useState<Record<SectionKey, any>>({
    hero: {},
    about: {},
    services: { items: [] },
    contact: {},
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    (async () => {
      const { data: rows } = await supabase
        .from("site_sections")
        .select("section_key, content")
        .in("section_key", TABS.map((t) => t.key));
      if (rows) {
        const next: any = { ...data };
        rows.forEach((r: any) => {
          next[r.section_key] = r.content;
        });
        setData(next);
      }
      setLoading(false);
    })();
    // eslint-disable-next-line
  }, []);

  const save = async () => {
    setSaving(true);
    const { error } = await supabase
      .from("site_sections")
      .update({ content: data[active] })
      .eq("section_key", active);
    setSaving(false);
    if (error) {
      toast({ title: "Save failed", description: error.message, variant: "destructive" });
    } else {
      toast({ title: "Saved!", description: `${active} section updated.` });
    }
  };

  const update = (patch: any) => setData({ ...data, [active]: { ...data[active], ...patch } });

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="w-8 h-8 border-2 border-primary/30 border-t-primary rounded-full animate-spin" />
      </div>
    );
  }

  const c = data[active] || {};

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-2">
        {TABS.map((t) => (
          <button
            key={t.key}
            onClick={() => setActive(t.key)}
            className={`px-4 py-2 rounded-xl text-sm font-medium transition-colors ${
              active === t.key
                ? "bg-primary text-primary-foreground"
                : "glass border border-white/10 text-muted-foreground hover:text-foreground"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="glass rounded-2xl p-6 space-y-4">
        {active === "hero" && (
          <>
            <Field label="Brand">
              <input className={inputCls} value={c.brand || ""} onChange={(e) => update({ brand: e.target.value })} />
            </Field>
            <Field label="Title">
              <textarea className={inputCls} rows={2} value={c.title || ""} onChange={(e) => update({ title: e.target.value })} />
            </Field>
            <Field label="Subtitle">
              <textarea className={inputCls} rows={3} value={c.subtitle || ""} onChange={(e) => update({ subtitle: e.target.value })} />
            </Field>
            <div className="grid md:grid-cols-2 gap-4">
              <Field label="Primary CTA Label">
                <input className={inputCls} value={c.primaryCtaLabel || ""} onChange={(e) => update({ primaryCtaLabel: e.target.value })} />
              </Field>
              <Field label="Primary CTA Link">
                <input className={inputCls} value={c.primaryCtaHref || ""} onChange={(e) => update({ primaryCtaHref: e.target.value })} />
              </Field>
              <Field label="Secondary CTA Label">
                <input className={inputCls} value={c.secondaryCtaLabel || ""} onChange={(e) => update({ secondaryCtaLabel: e.target.value })} />
              </Field>
              <Field label="Secondary CTA Link">
                <input className={inputCls} value={c.secondaryCtaHref || ""} onChange={(e) => update({ secondaryCtaHref: e.target.value })} />
              </Field>
              <Field label="Nav 'Contact' Label">
                <input className={inputCls} value={c.loginLabel || ""} onChange={(e) => update({ loginLabel: e.target.value })} />
              </Field>
              <Field label="Nav 'Begin Now' Label">
                <input className={inputCls} value={c.beginLabel || ""} onChange={(e) => update({ beginLabel: e.target.value })} />
              </Field>
            </div>
          </>
        )}

        {active === "about" && (
          <>
            <Field label="Heading">
              <input className={inputCls} value={c.heading || ""} onChange={(e) => update({ heading: e.target.value })} />
            </Field>
            <Field label="Body">
              <textarea className={inputCls} rows={6} value={c.body || ""} onChange={(e) => update({ body: e.target.value })} />
            </Field>
          </>
        )}

        {active === "services" && (
          <>
            <Field label="Section Heading">
              <input className={inputCls} value={c.heading || ""} onChange={(e) => update({ heading: e.target.value })} />
            </Field>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <label className="text-sm text-muted-foreground">Service Items</label>
                <button
                  type="button"
                  onClick={() =>
                    update({
                      items: [
                        ...(c.items || []),
                        { num: String((c.items?.length || 0) + 1).padStart(2, "0"), name: "New Service", desc: "" },
                      ],
                    })
                  }
                  className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-primary/20 text-primary text-sm"
                >
                  <Plus className="w-4 h-4" /> Add
                </button>
              </div>
              {(c.items || []).map((it: any, idx: number) => (
                <div key={idx} className="glass rounded-xl p-4 space-y-2 border border-white/10">
                  <div className="flex gap-2">
                    <input
                      className={`${inputCls} w-24`}
                      placeholder="01"
                      value={it.num || ""}
                      onChange={(e) => {
                        const items = [...c.items];
                        items[idx] = { ...items[idx], num: e.target.value };
                        update({ items });
                      }}
                    />
                    <input
                      className={inputCls}
                      placeholder="Name"
                      value={it.name || ""}
                      onChange={(e) => {
                        const items = [...c.items];
                        items[idx] = { ...items[idx], name: e.target.value };
                        update({ items });
                      }}
                    />
                    <button
                      type="button"
                      onClick={() => update({ items: c.items.filter((_: any, i: number) => i !== idx) })}
                      className="p-3 rounded-xl hover:bg-red-500/20 text-red-400"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                  <textarea
                    className={inputCls}
                    rows={3}
                    placeholder="Description"
                    value={it.desc || ""}
                    onChange={(e) => {
                      const items = [...c.items];
                      items[idx] = { ...items[idx], desc: e.target.value };
                      update({ items });
                    }}
                  />
                </div>
              ))}
            </div>
          </>
        )}

        {active === "contact" && (
          <div className="grid md:grid-cols-2 gap-4">
            <Field label="Heading">
              <input className={inputCls} value={c.heading || ""} onChange={(e) => update({ heading: e.target.value })} />
            </Field>
            <Field label="Submit Button Label">
              <input className={inputCls} value={c.submitLabel || ""} onChange={(e) => update({ submitLabel: e.target.value })} />
            </Field>
            <Field label="Name Placeholder">
              <input className={inputCls} value={c.namePlaceholder || ""} onChange={(e) => update({ namePlaceholder: e.target.value })} />
            </Field>
            <Field label="Email Placeholder">
              <input className={inputCls} value={c.emailPlaceholder || ""} onChange={(e) => update({ emailPlaceholder: e.target.value })} />
            </Field>
            <Field label="Message Placeholder">
              <input className={inputCls} value={c.messagePlaceholder || ""} onChange={(e) => update({ messagePlaceholder: e.target.value })} />
            </Field>
            <Field label="Footer Text">
              <input className={inputCls} value={c.footerText || ""} onChange={(e) => update({ footerText: e.target.value })} />
            </Field>
            <Field label="Success Toast Title">
              <input className={inputCls} value={c.successTitle || ""} onChange={(e) => update({ successTitle: e.target.value })} />
            </Field>
            <Field label="Success Toast Description">
              <input className={inputCls} value={c.successDescription || ""} onChange={(e) => update({ successDescription: e.target.value })} />
            </Field>
          </div>
        )}

        <div className="pt-4 border-t border-white/10 flex justify-end">
          <button
            onClick={save}
            disabled={saving}
            className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-primary text-primary-foreground font-medium hover:shadow-lg hover:shadow-primary/30 transition-all disabled:opacity-50"
          >
            <Save className="w-4 h-4" />
            {saving ? "Saving…" : "Save Changes"}
          </button>
        </div>
      </div>
    </div>
  );
};

const Field = ({ label, children }: { label: string; children: React.ReactNode }) => (
  <div className="space-y-1.5">
    <label className="text-sm text-muted-foreground">{label}</label>
    {children}
  </div>
);

export default SiteContentEditor;
