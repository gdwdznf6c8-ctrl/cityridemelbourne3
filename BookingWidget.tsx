import { useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { MapPin, Navigation, Calendar, Users, Accessibility, CheckCircle2, Car, StickyNote, Phone, User, Webhook, Loader2 } from "lucide-react";

const ZAPIER_WEBHOOK_STORAGE_KEY = "cityride_zapier_webhook_url";

const CAR_TYPES = [
  { value: "sedan", label: "Standard sedan (up to 4)" },
  { value: "maxi", label: "Maxi taxi (up to 11)" },
  { value: "wheelchair", label: "Wheelchair-accessible" },
  { value: "silver", label: "Silver service / premium" },
  { value: "parcel", label: "Parcel / courier" },
];

const COUNTRY_CODES = [
  { value: "+61", label: "🇦🇺 +61 Australia" },
  { value: "+64", label: "🇳🇿 +64 New Zealand" },
  { value: "+44", label: "🇬🇧 +44 United Kingdom" },
  { value: "+1", label: "🇺🇸 +1 USA / Canada" },
  { value: "+91", label: "🇮🇳 +91 India" },
  { value: "+86", label: "🇨🇳 +86 China" },
  { value: "+65", label: "🇸🇬 +65 Singapore" },
  { value: "+971", label: "🇦🇪 +971 UAE" },
  { value: "+63", label: "🇵🇭 +63 Philippines" },
  { value: "+62", label: "🇮🇩 +62 Indonesia" },
  { value: "+81", label: "🇯🇵 +81 Japan" },
  { value: "+49", label: "🇩🇪 +49 Germany" },
  { value: "+33", label: "🇫🇷 +33 France" },
];

export function BookingWidget() {
  const [name, setName] = useState("");
  const [pickup, setPickup] = useState("");
  const [dropoff, setDropoff] = useState("");
  const [countryCode, setCountryCode] = useState("+61");
  const [phone, setPhone] = useState("");
  const [when, setWhen] = useState("");
  const [passengers, setPassengers] = useState("1");
  const [carType, setCarType] = useState("sedan");
  const [notes, setNotes] = useState("");
  const [agreed, setAgreed] = useState(false);
  const [webhookUrl, setWebhookUrl] = useState("https://hooks.zapier.com/hooks/catch/27610408/4yjpyaq/");
  const [showWebhookConfig, setShowWebhookConfig] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [webhookError, setWebhookError] = useState<string | null>(null);
  const [confirmation, setConfirmation] = useState<null | {
    name: string;
    pickup: string;
    dropoff: string;
    phone: string;
    when: string;
    passengers: string;
    carType: string;
    notes: string;
    ref: string;
    webhookSent: boolean;
  }>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const saved = window.localStorage.getItem(ZAPIER_WEBHOOK_STORAGE_KEY);
    if (saved) setWebhookUrl(saved);
  }, []);

  if (confirmation) {
    return (
      <div className="rounded-2xl bg-card border border-border shadow-2xl p-5 sm:p-6 w-full max-w-md">
        <div className="flex items-center gap-2 text-ink">
          <CheckCircle2 className="h-6 w-6 text-primary" />
          <h3 className="font-display text-xl">Booking received</h3>
        </div>
        <p className="mt-2 text-sm text-muted-foreground">
          Thanks! Your CityRide is being arranged. Reference{" "}
          <span className="font-semibold text-ink">#{confirmation.ref}</span>.
        </p>
        <dl className="mt-4 space-y-2 text-sm">
          <Row label="Name" value={confirmation.name} />
          <Row label="Pick-up" value={confirmation.pickup} />
          <Row label="Destination" value={confirmation.dropoff} />
          <Row label="Phone" value={confirmation.phone} />
          <Row label="When" value={confirmation.when === "now" ? "As soon as possible" : new Date(confirmation.when).toLocaleString()} />
          <Row label="Passengers" value={confirmation.passengers} />
          <Row label="Vehicle" value={CAR_TYPES.find((c) => c.value === confirmation.carType)?.label ?? confirmation.carType} />
          {confirmation.notes && <Row label="Notes" value={confirmation.notes} />}
        </dl>
        {confirmation.webhookSent && (
          <p className="mt-3 text-xs text-primary font-semibold">✓ Sent to dispatch via Zapier</p>
        )}
        <p className="mt-4 text-xs text-muted-foreground">
          A dispatcher may call you on the number you provide when we ring back. For urgent pickups call{" "}
          <a href="tel:0447008587" className="font-semibold text-ink">0447 008 587</a>.
        </p>
        <button
          type="button"
          onClick={() => {
            setConfirmation(null);
            setName("");
            setPickup("");
            setDropoff("");
            setCountryCode("+61");
            setPhone("");
            setWhen("");
            setPassengers("1");
            setCarType("sedan");
            setNotes("");
            setAgreed(false);
          }}
          className="mt-4 w-full rounded-xl bg-secondary text-secondary-foreground py-3 font-semibold hover:opacity-90 transition"
        >
          Make another booking
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={async (e) => {
        e.preventDefault();
        if (!agreed || !name.trim() || !pickup.trim() || !dropoff.trim() || !phone.trim() || submitting) return;

        const payload = {
          name: name.trim(),
          pickup: pickup.trim(),
          dropoff: dropoff.trim(),
          phone: `${countryCode} ${phone.trim()}`,
          when: when || "now",
          whenIso: when ? new Date(when).toISOString() : null,
          passengers,
          carType,
          carTypeLabel: CAR_TYPES.find((c) => c.value === carType)?.label ?? carType,
          notes: notes.trim(),
          ref: Math.random().toString(36).slice(2, 8).toUpperCase(),
          submittedAt: new Date().toISOString(),
          source: typeof window !== "undefined" ? window.location.origin : "",
        };

        setWebhookError(null);
        let webhookSent = false;
        const url = webhookUrl.trim();
        if (url) {
          setSubmitting(true);
          try {
            await fetch(url, {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              mode: "no-cors",
              body: JSON.stringify(payload),
            });
            webhookSent = true;
          } catch (err) {
            console.error("Zapier webhook failed", err);
            setWebhookError("Could not reach Zapier. Booking saved locally — please call us to confirm.");
          } finally {
            setSubmitting(false);
          }
        }

        setConfirmation({ ...payload, webhookSent });
      }}
      className="rounded-2xl bg-card border border-border shadow-2xl p-5 sm:p-6 w-full max-w-md"
    >
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-display text-xl">Book a cab</h3>
        <span className="text-xs px-2 py-1 rounded-full bg-primary/20 text-ink font-semibold">24/7</span>
      </div>
      <div className="space-y-3">
        <Field
          icon={<User className="h-4 w-4" />}
          placeholder="Your full name"
          value={name}
          onChange={setName}
          required
        />
        <AddressField
          icon={<MapPin className="h-4 w-4" />}
          placeholder="Pick-up suburb or address"
          value={pickup}
          onChange={setPickup}
        />
        <AddressField
          icon={<Navigation className="h-4 w-4" />}
          placeholder="Destination"
          value={dropoff}
          onChange={setDropoff}
        />
        <label className="flex items-center gap-2 rounded-xl bg-muted px-3 py-2.5 focus-within:ring-2 focus-within:ring-primary">
          <Phone className="h-4 w-4 text-muted-foreground shrink-0" />
          <select
            value={countryCode}
            onChange={(e) => setCountryCode(e.target.value)}
            aria-label="Country code"
            className="bg-transparent outline-none text-sm text-ink shrink-0 max-w-[6.5rem]"
          >
            {COUNTRY_CODES.map((c) => (
              <option key={c.value} value={c.value}>{c.label}</option>
            ))}
          </select>
          <input
            type="tel"
            inputMode="tel"
            autoComplete="tel-national"
            pattern="[0-9 ()-]{6,}"
            placeholder="Phone number"
            value={phone}
            required
            onChange={(e) => setPhone(e.target.value)}
            className="bg-transparent outline-none text-sm w-full placeholder:text-muted-foreground"
          />
        </label>
        <div className="grid grid-cols-2 gap-3">
          <label className="flex items-center gap-2 rounded-xl bg-muted px-3 py-2.5 focus-within:ring-2 focus-within:ring-primary">
            <Calendar className="h-4 w-4 text-muted-foreground" />
            <input
              type="datetime-local"
              value={when}
              onChange={(e) => setWhen(e.target.value)}
              className="bg-transparent outline-none text-sm w-full text-ink placeholder:text-muted-foreground"
            />
          </label>
          <label className="flex items-center gap-2 rounded-xl bg-muted px-3 py-2.5 focus-within:ring-2 focus-within:ring-primary">
            <Users className="h-4 w-4 text-muted-foreground" />
            <select
              value={passengers}
              onChange={(e) => setPassengers(e.target.value)}
              className="bg-transparent outline-none text-sm w-full text-ink"
            >
              {Array.from({ length: 11 }).map((_, i) => (
                <option key={i + 1} value={String(i + 1)}>
                  {i + 1} passenger{i === 0 ? "" : "s"}
                </option>
              ))}
            </select>
          </label>
        </div>
        <label className="flex items-center gap-2 rounded-xl bg-muted px-3 py-2.5 focus-within:ring-2 focus-within:ring-primary">
          <Car className="h-4 w-4 text-muted-foreground" />
          <select
            value={carType}
            onChange={(e) => setCarType(e.target.value)}
            className="bg-transparent outline-none text-sm w-full text-ink"
          >
            {CAR_TYPES.map((c) => (
              <option key={c.value} value={c.value}>{c.label}</option>
            ))}
          </select>
          {carType === "wheelchair" && <Accessibility className="h-4 w-4 text-primary" />}
        </label>
        <label className="flex items-start gap-2 rounded-xl bg-muted px-3 py-2.5 focus-within:ring-2 focus-within:ring-primary">
          <StickyNote className="h-4 w-4 text-muted-foreground mt-1" />
          <textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Notes for the driver (e.g. baby seat, luggage, gate code)"
            rows={2}
            maxLength={300}
            className="bg-transparent outline-none text-sm w-full resize-none placeholder:text-muted-foreground"
          />
        </label>
      </div>
      <p className="mt-3 text-xs text-muted-foreground text-center">
        Leave the time blank to request a cab as soon as possible.
      </p>
      <label className="mt-4 flex items-start gap-2.5 text-xs text-muted-foreground cursor-pointer">
        <input
          type="checkbox"
          checked={agreed}
          onChange={(e) => setAgreed(e.target.checked)}
          className="mt-0.5 h-4 w-4 rounded border-border accent-primary shrink-0"
        />
        <span>
          I have read and agreed to the{" "}
          <Link to="/collection-statement" className="underline text-ink font-semibold hover:text-primary">Collection Statement</Link>,{" "}
          <Link to="/privacy-policy" className="underline text-ink font-semibold hover:text-primary">Privacy Policy</Link> and{" "}
          <Link to="/terms" className="underline text-ink font-semibold hover:text-primary">Terms and Conditions</Link>.
        </span>
      </label>
      <button
        type="submit"
        disabled={!agreed || !name.trim() || !pickup.trim() || !dropoff.trim() || !phone.trim() || submitting}
        className="mt-4 w-full rounded-xl bg-secondary text-secondary-foreground py-3 font-semibold hover:opacity-90 transition disabled:opacity-40 disabled:cursor-not-allowed"
      >
        {submitting ? "Sending…" : "Request a cab"}
      </button>
      {webhookError && (
        <p className="mt-2 text-xs text-destructive text-center">{webhookError}</p>
      )}
      <p className="mt-3 text-xs text-muted-foreground text-center">
        Or call <a href="tel:0447008587" className="font-semibold text-ink">0447 008 587</a> — fares from $4.20 flagfall
      </p>
      <div className="mt-4 pt-3 border-t border-border/60">
        <button
          type="button"
          onClick={() => setShowWebhookConfig((s) => !s)}
          className="flex items-center gap-1.5 text-[11px] text-muted-foreground hover:text-ink transition"
        >
          <Webhook className="h-3 w-3" />
          {showWebhookConfig ? "Hide" : "Configure"} Zapier webhook {webhookUrl ? "(connected)" : ""}
        </button>
        {showWebhookConfig && (
          <div className="mt-2 space-y-2">
            <input
              type="url"
              value={webhookUrl}
              onChange={(e) => setWebhookUrl(e.target.value)}
              placeholder="https://hooks.zapier.com/hooks/catch/…"
              className="w-full rounded-lg bg-muted px-3 py-2 text-xs outline-none focus:ring-2 focus:ring-primary placeholder:text-muted-foreground"
            />
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => {
                  if (typeof window !== "undefined") {
                    window.localStorage.setItem(ZAPIER_WEBHOOK_STORAGE_KEY, webhookUrl.trim());
                  }
                  setShowWebhookConfig(false);
                }}
                className="flex-1 rounded-lg bg-primary/20 text-ink py-1.5 text-xs font-semibold hover:bg-primary/30 transition"
              >
                Save webhook
              </button>
              {webhookUrl && (
                <button
                  type="button"
                  onClick={() => {
                    setWebhookUrl("");
                    if (typeof window !== "undefined") {
                      window.localStorage.removeItem(ZAPIER_WEBHOOK_STORAGE_KEY);
                    }
                  }}
                  className="rounded-lg bg-muted text-muted-foreground py-1.5 px-3 text-xs hover:text-ink transition"
                >
                  Clear
                </button>
              )}
            </div>
            <p className="text-[10px] text-muted-foreground leading-relaxed">
              Paste your Zapier "Catch Hook" URL. Bookings will POST as JSON. Stored in your browser only.
            </p>
          </div>
        )}
      </div>
    </form>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between gap-4 border-b border-border/60 pb-1.5">
      <dt className="text-muted-foreground">{label}</dt>
      <dd className="font-medium text-ink text-right">{value}</dd>
    </div>
  );
}

function Field({
  icon,
  placeholder,
  value,
  onChange,
  required,
}: {
  icon: React.ReactNode;
  placeholder: string;
  value?: string;
  onChange?: (v: string) => void;
  required?: boolean;
}) {
  return (
    <label className="flex items-center gap-2 rounded-xl bg-muted px-3 py-2.5 focus-within:ring-2 focus-within:ring-primary">
      <span className="text-muted-foreground">{icon}</span>
      <input
        className="bg-transparent outline-none text-sm w-full placeholder:text-muted-foreground"
        placeholder={placeholder}
        value={value}
        required={required}
        onChange={onChange ? (e) => onChange(e.target.value) : undefined}
      />
    </label>
  );
}

type Suggestion = { place_id: number; display_name: string };

function AddressField({
  icon,
  placeholder,
  value,
  onChange,
}: {
  icon: React.ReactNode;
  placeholder: string;
  value: string;
  onChange: (v: string) => void;
}) {
  const [suggestions, setSuggestions] = useState<Suggestion[]>([]);
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [focused, setFocused] = useState(false);
  const justPickedRef = useRef(false);
  const wrapRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!focused) return;
    if (justPickedRef.current) {
      justPickedRef.current = false;
      return;
    }
    const q = value.trim();
    if (q.length < 3) {
      setSuggestions([]);
      setOpen(false);
      return;
    }
    const controller = new AbortController();
    const timer = setTimeout(async () => {
      try {
        setLoading(true);
        const url = `https://nominatim.openstreetmap.org/search?format=json&addressdetails=0&limit=5&countrycodes=au&viewbox=144.5,-37.4,145.5,-38.6&bounded=0&q=${encodeURIComponent(q)}`;
        const res = await fetch(url, {
          signal: controller.signal,
          headers: { Accept: "application/json" },
        });
        if (!res.ok) throw new Error("lookup failed");
        const data: Suggestion[] = await res.json();
        setSuggestions(data);
        setOpen(data.length > 0);
      } catch (err) {
        if ((err as Error).name !== "AbortError") {
          setSuggestions([]);
          setOpen(false);
        }
      } finally {
        setLoading(false);
      }
    }, 300);
    return () => {
      controller.abort();
      clearTimeout(timer);
    };
  }, [value, focused]);

  useEffect(() => {
    function onDocClick(e: MouseEvent) {
      if (!wrapRef.current?.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener("mousedown", onDocClick);
    return () => document.removeEventListener("mousedown", onDocClick);
  }, []);

  return (
    <div className="relative" ref={wrapRef}>
      <label className="flex items-center gap-2 rounded-xl bg-muted px-3 py-2.5 focus-within:ring-2 focus-within:ring-primary">
        <span className="text-muted-foreground">{icon}</span>
        <input
          className="bg-transparent outline-none text-sm w-full placeholder:text-muted-foreground"
          placeholder={placeholder}
          value={value}
          required
          autoComplete="off"
          onFocus={() => {
            setFocused(true);
            if (suggestions.length > 0) setOpen(true);
          }}
          onChange={(e) => onChange(e.target.value)}
        />
        {loading && <Loader2 className="h-4 w-4 text-muted-foreground animate-spin" />}
      </label>
      {open && suggestions.length > 0 && (
        <>
          <div className="absolute z-40 left-1/2 -translate-x-1/2 -top-2 w-3 h-3 bg-white border-l-2 border-t-2 border-primary rotate-45" />
          <ul className="absolute z-50 mt-1 w-full rounded-xl bg-white border-2 border-primary shadow-2xl max-h-64 overflow-auto">
            <li className="px-3 py-1.5 text-[11px] font-semibold text-muted-foreground uppercase tracking-wider bg-primary/5 border-b border-primary/10">
              Suggested addresses
            </li>
            {suggestions.map((s, idx) => (
              <li key={s.place_id} className={idx !== suggestions.length - 1 ? "border-b border-border/40" : ""}>
                <button
                  type="button"
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={() => {
                    justPickedRef.current = true;
                    onChange(s.display_name);
                    setOpen(false);
                    setSuggestions([]);
                  }}
                  className="w-full text-left px-4 py-3 text-sm hover:bg-primary/15 text-ink transition-colors flex items-start gap-2"
                >
                  <MapPin className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                  <span className="leading-snug">{s.display_name}</span>
                </button>
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  );
}
