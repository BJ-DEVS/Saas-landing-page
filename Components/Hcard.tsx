import { Plus, Sparkles } from "lucide-react";


// ===== Sample content: apne product ke hisaab se badlein =====
const ESTIMATE = {
  title: "Plan estimate",
  total: "$249",
  note: "Estimated monthly bill",
  rows: [
    { label: "Seats", amount: "$120", dot: "bg-skyblue" },
    { label: "Storage", amount: "$49", dot: "bg-primary" },
    { label: "Support", amount: "$80", dot: "bg-[#9bc400]" },
  ],
};

// Har card ka common dhancha: gol kone, glass jaisa safed background
const SHELL =
  "relative min-h-56 overflow-hidden rounded-3xl border border-white/70 p-5 shadow-lg shadow-skyblue/10 backdrop-blur-md";

// Upar title + chhota text, aur right mein "+" button
function CardHead({ title, text }: { title: string; text?: string }) {
  return (
    <div className="flex items-start justify-between gap-2">
      <div>
        <h3 className="text-sm font-semibold">{title}</h3>
        {text && <p className="mt-1 text-xs leading-snug text-muted">{text}</p>}
      </div>
      <a
        href="#features"
        aria-label={`Learn more: ${title}`}
        className="grid h-6 w-6 shrink-0 place-items-center rounded-full border border-ink/25 text-ink/70 transition hover:bg-ink hover:text-white"
      >
        <Plus className="h-3.5 w-3.5" />
      </a>
    </div>
  );
}

export default function HeroCard() {
  return (
    <div className="grid grid-cols-1 gap-4 text-ink sm:grid-cols-2 lg:grid-cols-5">
      {/* 1: Live dashboards (neeli patti wala design) */}
      <article className={`${SHELL} bg-white/70`}>
        <CardHead title="Live dashboards" text="Every metric in one place" />
        <div aria-hidden="true">
          <span className="absolute -bottom-6 -left-10 h-24 w-60 -rotate-12 rounded-full bg-linear-to-r from-primary via-skyblue to-[#cfeaff]" />
          <span className="absolute -bottom-14 -left-6 h-24 w-60 -rotate-12 rounded-full bg-linear-to-r from-skyblue/80 to-white" />
        </div>
      </article>

      {/* 2: Smart insights (lime gola) */}
      <article className={`${SHELL} bg-white/70`}>
        <CardHead title="Smart insights" text="Clear answers from raw data" />
        <div aria-hidden="true">
          <span className="absolute -bottom-12 left-1/2 h-36 w-40 -translate-x-1/2 rotate-12 rounded-[45%_55%_50%_50%] bg-linear-to-br from-[#f1fd9c] via-accent to-[#8fbf00]" />
          <span className="absolute bottom-8 left-[42%] h-8 w-14 -rotate-12 rounded-full bg-white/50 blur-sm" />
        </div>
      </article>

      {/* 3: Kaala card, beech mein */}
      <article className={`${SHELL} flex flex-col justify-between border-ink bg-ink text-white sm:col-span-2 lg:col-span-1`}>
        <span className="grid h-10 w-10 place-items-center rounded-full bg-accent text-ink">
          <Sparkles className="h-5 w-5" />
        </span>
        <p className="text-xl font-medium leading-snug">
          Numbers in. <span className="text-accent">Next steps</span> out.
        </p>
      </article>

      {/* 4: Plan estimate (numbers wala card) */}
      <article className={`${SHELL} bg-white/80`}>
        <CardHead title={ESTIMATE.title} />
        <p className="mt-3 text-2xl font-semibold">{ESTIMATE.total}</p>
        <p className="text-xs text-muted">{ESTIMATE.note}</p>
        <ul className="mt-3 space-y-1.5 border-t border-ink/10 pt-3 text-xs">
          {ESTIMATE.rows.map((row) => (
            <li key={row.label} className="flex items-center justify-between">
              <span className="flex items-center gap-2 text-muted">
                <span className={`h-2 w-2 rounded-full ${row.dot}`} />
                {row.label}
              </span>
              <span className="font-semibold">{row.amount}</span>
            </li>
          ))}
        </ul>
      </article>

      {/* 5: Auto reports (jamni gola) */}
      <article className={`${SHELL} bg-white/70`}>
        <CardHead title="Auto reports" text="Weekly updates, no manual work" />
        <div aria-hidden="true">
          <span className="absolute -bottom-12 left-1/2 h-36 w-40 -translate-x-1/2 -rotate-12 rounded-[50%_50%_45%_55%] bg-linear-to-br from-[#b7a8ff] via-[#7f74f5] to-primary" />
          <span className="absolute bottom-8 left-[40%] h-8 w-14 rotate-12 rounded-full bg-white/40 blur-sm" />
        </div>
      </article>
    </div>
  );
}