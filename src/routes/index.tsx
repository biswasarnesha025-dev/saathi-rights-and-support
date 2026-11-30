import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  ui, helplines, categories, voiceSamples, parseIntent, districts, facilities, guides,
  categoryHelplines, weather, type Lang, type T, type CategoryId, type DistrictId,
} from "@/lib/saathi-content";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Saathi — आप यहाँ सुरक्षित हैं" },
      { name: "description", content: "Saathi: a calm, voice-first guide to legal rights, processes and nearby support services for women survivors in India. No login, nothing stored." },
      { property: "og:title", content: "Saathi — Survivor Support Navigator" },
      { property: "og:description", content: "Voice-first, trauma-free guidance on medical help, FIR rights, free legal aid, compensation and shelter." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Saathi,
});

type Screen = "home" | "who" | "safety" | "path" | "location" | "results" | "exit";
type Geo = { lat: number; lng: number };
type SR = { lang: string; interimResults: boolean; onresult: ((e: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null; onerror: (() => void) | null; onend: (() => void) | null; start: () => void; stop: () => void };

function km(a: Geo, b: Geo) {
  const r = (d: number) => (d * Math.PI) / 180;
  const h = Math.sin(r(b.lat - a.lat) / 2) ** 2 + Math.cos(r(a.lat)) * Math.cos(r(b.lat)) * Math.sin(r(b.lng - a.lng) / 2) ** 2;
  return 6371 * 2 * Math.asin(Math.sqrt(h));
}
function nearestDistrict(g: Geo): DistrictId {
  return km(g, districts.prayagraj) <= km(g, districts.lucknow) ? "prayagraj" : "lucknow";
}

function Saathi() {
  const [lang, setLang] = useState<Lang>("hi");
  const [screen, setScreen] = useState<Screen>("home");
  const [mode, setMode] = useState<"voice" | "type" | "tap" | null>(null);
  const [family, setFamily] = useState(false);
  const [category, setCategory] = useState<CategoryId | undefined>();
  const [district, setDistrict] = useState<DistrictId | undefined>();
  const [area, setArea] = useState<string | undefined>();
  const [gps, setGps] = useState<Geo | undefined>();
  const [heard, setHeard] = useState("");
  const [needHelp, setNeedHelp] = useState(false);
  const t = (x: T) => x[lang];

  const reset = (to: Screen) => {
    if (typeof window !== "undefined") window.speechSynthesis?.cancel();
    setMode(null); setFamily(false); setCategory(undefined); setDistrict(undefined);
    setArea(undefined); setGps(undefined); setHeard(""); setNeedHelp(false); setScreen(to);
  };

  const submitIntent = (text: string) => {
    const r = parseIntent(text);
    setHeard(text);
    if (r.category) setCategory(r.category);
    if (r.district) setDistrict(r.district);
    setScreen("who");
  };

  const afterSafety = () => setScreen(category ? (district || gps ? "results" : "location") : "path");
  const pickCategory = (c: CategoryId) => { setCategory(c); setScreen(district || gps ? "results" : "location"); };

  useEffect(() => { window.scrollTo({ top: 0 }); }, [screen]);
  useEffect(() => { document.documentElement.lang = lang === "en" ? "en" : "hi"; }, [lang]);

  if (screen === "exit") return <ExitScreen lang={lang} onHome={() => setScreen("home")} />;

  const stepNo = { who: 1, safety: 2, path: 3, location: 4, results: 5 } as Partial<Record<Screen, number>>;
  const cur = stepNo[screen];
  const catObj = categories.find((c) => c.id === category);

  return (
    <div className="min-h-screen bg-background font-sans text-foreground">
      <header className="sticky top-0 z-20 border-b border-border bg-background/95 backdrop-blur">
        <div className="mx-auto flex max-w-xl items-center justify-between gap-2 px-3 py-2">
          <div className="flex rounded-full border border-border bg-card p-0.5 text-sm" role="group" aria-label="Language">
            {(["hi", "hg", "en"] as Lang[]).map((l) => (
              <button key={l} onClick={() => setLang(l)} aria-pressed={lang === l}
                className={`rounded-full px-2.5 py-1 transition-colors ${lang === l ? "bg-primary text-primary-foreground" : "text-muted-foreground"}`}>
                {l === "hi" ? "हिंदी" : l === "hg" ? "Hinglish" : "English"}
              </button>
            ))}
          </div>
          <div className="flex shrink-0 gap-1.5">
            <button onClick={() => reset("home")} className="rounded-full border border-border bg-card px-3 py-1.5 text-sm text-foreground">{t(ui.clear)}</button>
            <button onClick={() => reset("exit")} className="rounded-full bg-exit px-3 py-1.5 text-sm font-semibold text-exit-foreground">{t(ui.exit)}</button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-xl px-4 pb-16 pt-5">
        {cur && (
          <div className="mb-5">
            <div className="mb-2 flex items-center justify-between text-sm text-muted-foreground">
              <button onClick={() => setScreen(screen === "who" ? "home" : screen === "safety" ? "who" : screen === "path" ? "safety" : screen === "location" ? "path" : "path")} className="rounded-full px-2 py-1 hover:bg-muted">← {t(ui.back)}</button>
              <span>{t(ui.step)} {cur} / 5</span>
            </div>
            <div className="flex gap-1.5">{[1, 2, 3, 4, 5].map((n) => <div key={n} className={`h-1.5 flex-1 rounded-full ${n <= cur ? "bg-primary" : "bg-border"}`} />)}</div>
            {(heard || catObj || district) && screen !== "results" && (
              <p className="mt-3 rounded-xl bg-secondary px-3 py-2 text-sm text-secondary-foreground">
                {t(ui.remembered)}: {heard && <>“{heard}” · </>}{catObj ? t(catObj.title) : t(ui.noMatch)}{district && <> · {t(districts[district].name)}</>}
              </p>
            )}
          </div>
        )}

        {screen === "home" && <Home lang={lang} mode={mode} setMode={setMode} onIntent={submitIntent} onTap={() => setScreen("who")} />}

        {screen === "who" && (
          <Question title={t(ui.whoQ)}>
            <Choice onClick={() => { setFamily(false); setScreen("safety"); }} icon="🌿" label={t(ui.forMe)} sub="For myself" lang={lang} />
            <Choice onClick={() => { setFamily(true); setScreen("safety"); }} icon="🤲" label={t(ui.forOther)} sub="For someone I care about" lang={lang} />
          </Question>
        )}

        {screen === "safety" && (
          <Question title={t(family ? ui.safetyQFamily : ui.safetyQ)}>
            {!needHelp ? (
              <>
                <Choice onClick={() => setNeedHelp(true)} icon="📞" label={t(ui.yesNow)} lang={lang} />
                <Choice onClick={afterSafety} icon="📖" label={t(ui.notNow)} lang={lang} />
              </>
            ) : (
              <div className="space-y-3">
                <p className="text-sm text-muted-foreground">{t(ui.callNote)}</p>
                {["112", "181", "1098"].map((n) => <HelplineCard key={n} num={n} lang={lang} big />)}
                <button onClick={afterSafety} className="w-full rounded-2xl border border-primary px-4 py-3 font-semibold text-primary">{t(ui.continueInfo)} →</button>
              </div>
            )}
          </Question>
        )}

        {screen === "path" && (
          <Question title={t(family ? ui.pathQFamily : ui.pathQ)} hint={t(ui.pathHint)}>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {categories.map((c) => (
                <button key={c.id} onClick={() => pickCategory(c.id)}
                  className={`flex items-start gap-3 rounded-2xl border bg-card p-4 text-left shadow-soft transition-colors hover:border-primary ${c.id === "unsure" ? "border-primary/40 bg-secondary sm:col-span-2" : "border-border"}`}>
                  <span className="text-2xl" aria-hidden>{c.icon}</span>
                  <span className="min-w-0">
                    <span className="block font-semibold leading-snug">{t(c.title)}</span>
                    <span className="mt-0.5 block text-sm text-muted-foreground">{t(c.sub)}</span>
                  </span>
                </button>
              ))}
            </div>
          </Question>
        )}

        {screen === "location" && (
          <LocationStep lang={lang} district={district} area={area}
            onGps={(g) => { setGps(g); setDistrict(nearestDistrict(g)); setArea(undefined); setScreen("results"); }}
            onManual={(d, a) => { setGps(undefined); setDistrict(d); setArea(a); setScreen("results"); }} />
        )}

        {screen === "results" && category && district && (
          <Results lang={lang} family={family} category={category} district={district} area={area} gps={gps}
            onOther={() => setScreen("path")} onLoc={() => setScreen("location")} />
        )}
      </main>
    </div>
  );
}

function Question({ title, hint, children }: { title: string; hint?: string; children: ReactNode }) {
  return (
    <section>
      <h1 className="text-2xl font-semibold leading-snug">{title}</h1>
      {hint && <p className="mt-1 text-muted-foreground">{hint}</p>}
      <div className="mt-5 space-y-3">{children}</div>
    </section>
  );
}

function Choice({ icon, label, sub, onClick, lang }: { icon: string; label: string; sub?: string; onClick: () => void; lang: Lang }) {
  return (
    <button onClick={onClick} className="flex w-full items-center gap-4 rounded-2xl border border-border bg-card p-5 text-left shadow-soft transition-colors hover:border-primary">
      <span className="text-3xl" aria-hidden>{icon}</span>
      <span>
        <span className="block text-lg font-semibold">{label}</span>
        {sub && lang !== "en" && <span className="block text-sm text-muted-foreground">{sub}</span>}
      </span>
    </button>
  );
}

function Home({ lang, mode, setMode, onIntent, onTap }: { lang: Lang; mode: string | null; setMode: (m: "voice" | "type" | "tap" | null) => void; onIntent: (s: string) => void; onTap: () => void }) {
  const t = (x: T) => x[lang];
  const [text, setText] = useState("");
  const [listening, setListening] = useState(false);
  const [blocked, setBlocked] = useState(false);
  const recRef = useRef<SR | null>(null);

  const startMic = () => {
    const w = window as unknown as { SpeechRecognition?: new () => SR; webkitSpeechRecognition?: new () => SR };
    const Ctor = w.SpeechRecognition ?? w.webkitSpeechRecognition;
    if (!Ctor) { setBlocked(true); return; }
    try {
      const rec = new Ctor();
      rec.lang = lang === "en" ? "en-IN" : "hi-IN";
      rec.interimResults = false;
      rec.onresult = (e) => { const s = e.results[0]?.[0]?.transcript; if (s) onIntent(s); };
      rec.onerror = () => { setBlocked(true); setListening(false); };
      rec.onend = () => setListening(false);
      recRef.current = rec; rec.start(); setListening(true); setBlocked(false);
    } catch { setBlocked(true); }
  };
  useEffect(() => () => recRef.current?.stop(), []);

  const modes = [
    { id: "voice" as const, icon: "🎙️", label: ui.speak, en: "Speak" },
    { id: "type" as const, icon: "⌨️", label: ui.type, en: "Type instead" },
    { id: "tap" as const, icon: "👆", label: ui.tap, en: "Choose by tapping" },
  ];

  return (
    <section>
      <div className="flex items-center gap-2 text-primary">
        <span className="grid h-9 w-9 place-items-center rounded-full bg-secondary text-lg" aria-hidden>🪷</span>
        <span className="text-xl font-bold tracking-tight">Saathi <span className="font-medium">· साथी</span></span>
      </div>
      <p className="mt-1 text-sm text-muted-foreground">{t(ui.appTagline)}</p>
      <div className="mt-5 rounded-3xl border border-border bg-card p-5 shadow-soft">
        <p className="text-lg leading-relaxed">{t(ui.homeMsg)}</p>
        <p className="mt-3 text-sm text-primary">{t(ui.privacy)}</p>
      </div>

      <div className="mt-6 grid grid-cols-3 gap-2.5">
        {modes.map((m) => (
          <button key={m.id} onClick={() => (m.id === "tap" ? onTap() : setMode(m.id))} aria-pressed={mode === m.id}
            className={`flex flex-col items-center gap-1 rounded-2xl border p-3 text-center transition-colors ${mode === m.id ? "border-primary bg-secondary" : "border-border bg-card"}`}>
            <span className="text-2xl" aria-hidden>{m.icon}</span>
            <span className="text-sm font-semibold leading-tight">{t(m.label)}</span>
            {lang !== "en" && <span className="text-xs text-muted-foreground">{m.en}</span>}
          </button>
        ))}
      </div>

      {mode === "voice" && (
        <div className="mt-4 rounded-3xl border border-border bg-card p-5">
          <button onClick={listening ? () => recRef.current?.stop() : startMic}
            className={`mx-auto flex h-20 w-20 items-center justify-center rounded-full text-3xl text-primary-foreground ${listening ? "animate-pulse bg-primary" : "bg-primary"}`} aria-label={t(ui.listen)}>🎙️</button>
          <p className="mt-3 text-center text-sm text-muted-foreground">{listening ? t(ui.listening) : t(ui.listen)}</p>
          {blocked && <p className="mt-2 rounded-xl bg-accent px-3 py-2 text-center text-sm text-accent-foreground">{t(ui.micBlocked)}</p>}
          <p className="mt-5 text-sm font-semibold">{t(ui.testVoice)}</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {voiceSamples.map((s) => (
              <button key={s.en} onClick={() => onIntent(t(s))} className="rounded-full border border-primary/40 bg-secondary px-3 py-1.5 text-sm text-secondary-foreground">▶ {t(s)}</button>
            ))}
          </div>
        </div>
      )}

      {mode === "type" && (
        <form className="mt-4 rounded-3xl border border-border bg-card p-5" onSubmit={(e) => { e.preventDefault(); onIntent(text.trim()); }}>
          <label htmlFor="intent" className="sr-only">{t(ui.type)}</label>
          <textarea id="intent" value={text} onChange={(e) => setText(e.target.value)} rows={3} placeholder={t(ui.typePh)}
            className="w-full rounded-xl border border-input bg-background p-3 outline-hidden focus:border-primary" />
          <button type="submit" className="mt-3 w-full rounded-2xl bg-primary px-4 py-3 font-semibold text-primary-foreground">{t(ui.continue)} →</button>
        </form>
      )}

      <div className="mt-8">
        <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground">{t(ui.verified)}</p>
        <div className="grid grid-cols-2 gap-2">
          {["112", "181", "1098", "15100"].map((n) => <HelplineCard key={n} num={n} lang={lang} />)}
        </div>
      </div>
    </section>
  );
}

function HelplineCard({ num, lang, big }: { num: string; lang: Lang; big?: boolean }) {
  const h = helplines.find((x) => x.num === num);
  if (!h) return null;
  return (
    <a href={`tel:${num}`} className={`grid grid-cols-[minmax(0,1fr)_auto] items-center gap-2 rounded-2xl border border-border bg-card shadow-soft ${big ? "p-4" : "p-3"}`}>
      <span className="min-w-0">
        <span className={`block font-bold text-primary ${big ? "text-2xl" : "text-lg"}`}>{num}</span>
        <span className="block text-sm leading-tight">{h.label[lang]}</span>
        {big && <span className="mt-0.5 block text-xs text-muted-foreground">✓ {ui.verified[lang]}</span>}
      </span>
      <span className={`shrink-0 rounded-full bg-terracotta text-terracotta-foreground ${big ? "px-4 py-2 font-semibold" : "px-2.5 py-1 text-xs"}`}>{ui.call[lang]}</span>
    </a>
  );
}

function LocationStep({ lang, district, area, onGps, onManual }: { lang: Lang; district?: DistrictId | undefined; area?: string | undefined; onGps: (g: Geo) => void; onManual: (d: DistrictId, a?: string | undefined) => void }) {
  const t = (x: T) => x[lang];
  const [d, setD] = useState<DistrictId>(district ?? "prayagraj");
  const [a, setA] = useState<string>(area ?? "");
  const [gpsState, setGpsState] = useState<"idle" | "loading" | "denied">("idle");
  const useGps = () => {
    if (!navigator.geolocation) { setGpsState("denied"); return; }
    setGpsState("loading");
    navigator.geolocation.getCurrentPosition(
      (p) => onGps({ lat: p.coords.latitude, lng: p.coords.longitude }),
      () => setGpsState("denied"),
      { timeout: 10000, maximumAge: 60000 },
    );
  };
  return (
    <Question title={t(ui.locQ)} hint={t(ui.locNote)}>
      <button onClick={useGps} disabled={gpsState === "loading"} className="flex w-full items-center justify-center gap-2 rounded-2xl bg-primary px-4 py-4 font-semibold text-primary-foreground disabled:opacity-70">
        📍 {gpsState === "loading" ? t(ui.gpsLoading) : t(ui.useGps)}
      </button>
      {gpsState === "denied" && <p className="rounded-xl bg-accent px-3 py-2 text-sm text-accent-foreground">{t(ui.gpsDenied)}</p>}
      <p className="text-center text-sm text-muted-foreground">— {t(ui.or)} —</p>
      <div className="space-y-3 rounded-2xl border border-border bg-card p-4">
        <label className="block text-sm font-semibold">{t(ui.district)}
          <select value={d} onChange={(e) => { setD(e.target.value as DistrictId); setA(""); }} className="mt-1 w-full rounded-xl border border-input bg-background p-3 font-normal">
            {(Object.keys(districts) as DistrictId[]).map((k) => <option key={k} value={k}>{t(districts[k].name)}</option>)}
          </select>
        </label>
        <label className="block text-sm font-semibold">{t(ui.area)}
          <select value={a} onChange={(e) => setA(e.target.value)} className="mt-1 w-full rounded-xl border border-input bg-background p-3 font-normal">
            <option value="">{t(ui.anyArea)}</option>
            {districts[d].areas.map((x) => <option key={x.id} value={x.id}>{t(x.name)}</option>)}
          </select>
        </label>
        <button onClick={() => onManual(d, a || undefined)} className="w-full rounded-2xl border border-primary px-4 py-3 font-semibold text-primary">{t(ui.showResults)} →</button>
      </div>
    </Question>
  );
}

function Results({ lang, family, category, district, area, gps, onOther, onLoc }: { lang: Lang; family: boolean; category: CategoryId; district: DistrictId; area?: string | undefined; gps?: Geo | undefined; onOther: () => void; onLoc: () => void }) {
  const t = (x: T) => x[lang];
  const [speaking, setSpeaking] = useState(false);
  const cat = categories.find((c) => c.id === category)!;
  const guide = guides[category];
  const dist = districts[district];
  const areaObj = dist.areas.find((x) => x.id === area);
  const origin: Geo | undefined = gps ?? (areaObj ? { lat: areaObj.lat, lng: areaObj.lng } : undefined);
  const list = facilities[district].filter((f) => f.cats.includes(category))
    .map((f) => ({ f, d: origin ? km(origin, f) : undefined }))
    .sort((x, y) => (x.d ?? 0) - (y.d ?? 0));

  useEffect(() => () => window.speechSynthesis?.cancel(), []);
  useEffect(() => { window.speechSynthesis?.cancel(); setSpeaking(false); }, [lang, category]);

  const speak = () => {
    const synth = window.speechSynthesis;
    if (!synth) return;
    if (speaking) { synth.cancel(); setSpeaking(false); return; }
    const text = [t(cat.title), t(guide.note), ...guide.sections.flatMap((s) => [t(ui[s.h] as T), ...s.items.map(t)])].join(". ");
    const u = new SpeechSynthesisUtterance(text);
    u.lang = lang === "en" ? "en-IN" : "hi-IN";
    u.rate = 0.92;
    const v = synth.getVoices().find((x) => x.lang === u.lang);
    if (v) u.voice = v;
    u.onend = () => setSpeaking(false);
    synth.speak(u); setSpeaking(true);
  };

  const mapUrl = (q: string) => gps
    ? `https://www.google.com/maps/dir/?api=1&origin=${gps.lat},${gps.lng}&destination=${encodeURIComponent(q)}`
    : `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;

  return (
    <section className="space-y-5">
      <div>
        <div className="flex items-start justify-between gap-3">
          <h1 className="text-2xl font-semibold leading-snug"><span aria-hidden>{cat.icon} </span>{t(cat.title)}</h1>
          <button onClick={speak} className="shrink-0 rounded-full border border-primary bg-secondary px-3 py-1.5 text-sm font-semibold text-primary">{speaking ? `■ ${t(ui.stop)}` : `🔊 ${t(ui.readAloud)}`}</button>
        </div>
        <p className="mt-1 text-sm text-muted-foreground">📍 {areaObj ? `${t(areaObj.name)}, ` : ""}{t(dist.name)} · <button onClick={onLoc} className="underline">{t(ui.changeLoc)}</button></p>
        <p className="mt-2 text-muted-foreground">{t(family ? ui.familyResultIntro : ui.selfIntro)}</p>
      </div>

      <div className="rounded-2xl border border-primary/30 bg-secondary p-4 text-secondary-foreground"><p className="leading-relaxed">{t(guide.note)}</p></div>

      {family && (
        <div className="rounded-2xl border border-border bg-accent p-4 text-accent-foreground">
          <h2 className="font-semibold">🤲 {t(ui.familyTitle)}</h2>
          <p className="mt-1 text-sm">{t(ui.familyIntro)}</p>
          <ul className="mt-2 space-y-1.5">{ui.familyTips.map((x) => <li key={x.en} className="flex gap-2"><span aria-hidden>•</span>{t(x)}</li>)}</ul>
        </div>
      )}

      <div>
        <h2 className="mb-2 text-lg font-semibold">{t(ui.nearby)}</h2>
        <div className="space-y-2.5">
          {list.map(({ f, d }) => (
            <div key={f.query} className="rounded-2xl border border-border bg-card p-4 shadow-soft">
              <span className="inline-block rounded-full bg-muted px-2 py-0.5 text-xs text-muted-foreground">{t(ui.demo)}</span>
              <p className="mt-1.5 font-semibold">{t(f.name)}</p>
              <p className="text-sm text-muted-foreground">{t(f.addr)}{d !== undefined && <> · {t(ui.approx)} {d.toFixed(1)} {t(ui.away)}</>}</p>
              <a href={mapUrl(f.query)} target="_blank" rel="noopener noreferrer" className="mt-2 inline-block rounded-full bg-primary px-3 py-1.5 text-sm font-semibold text-primary-foreground">🗺️ {gps ? t(ui.directions) : t(ui.map)}</a>
            </div>
          ))}
          {categoryHelplines[category].map((n) => <HelplineCard key={n} num={n} lang={lang} big />)}
        </div>
        <p className="mt-2 text-xs text-muted-foreground">{t(ui.demoNote)}</p>
      </div>

      {guide.sections.map((s, i) => (
        <div key={i} className="rounded-2xl border border-border bg-card p-4">
          <h2 className="font-semibold text-primary">{t(ui[s.h] as T)}</h2>
          {s.h === "hSteps" ? (
            <ol className="mt-2 space-y-2">{s.items.map((x, j) => <li key={j} className="flex gap-3"><span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-primary text-xs font-bold text-primary-foreground">{j + 1}</span><span>{t(x)}</span></li>)}</ol>
          ) : (
            <ul className="mt-2 space-y-1.5">{s.items.map((x, j) => <li key={j} className="flex gap-2"><span aria-hidden className="text-primary">•</span><span>{t(x)}</span></li>)}</ul>
          )}
        </div>
      ))}

      <button onClick={onOther} className="w-full rounded-2xl border border-primary px-4 py-3 font-semibold text-primary">← {t(ui.otherPaths)}</button>
    </section>
  );
}

function ExitScreen({ lang, onHome }: { lang: Lang; onHome: () => void }) {
  const t = (x: T) => x[lang];
  return (
    <div className="min-h-screen bg-background px-4 py-6 font-sans text-foreground">
      <div className="mx-auto max-w-xl">
        <div className="flex items-center justify-between">
          <h1 className="text-xl font-semibold">☀️ {t(ui.exitTitle)}</h1>
          <button onClick={onHome} className="text-sm text-muted-foreground">{t(ui.exitBack)}</button>
        </div>
        <div className="mt-4 rounded-3xl border border-border bg-card p-6">
          <p className="text-muted-foreground">{t(weather.city)}</p>
          <p className="mt-1 text-3xl font-semibold">{t(weather.cond)}</p>
        </div>
        <ul className="mt-4 space-y-2">{weather.news.map((n) => <li key={n.en} className="rounded-2xl border border-border bg-card p-4">{t(n)}</li>)}</ul>
        <p className="mt-6 text-xs text-muted-foreground">{t(ui.exitNote)}</p>
      </div>
    </div>
  );
}
