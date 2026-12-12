import { ArrowDown, ArrowRight, Check } from "lucide-react";

// Both cards show the same sample mini-mart data used across the landing page.
// Left: what a traditional ERP report gives you. Right: what MarketChain
// tells you from the same data. Numbers match the Intelligence and Financial
// sections (Instant Noodles 120 packs / 25 a day, Cooking Oil 94 days of
// stock, Fresh Milk +11%, margin 23.5% → 22.0%).

const reportRows = [
  { item: "Instant Noodles", stock: "120", sold: "175" },
  { item: "Cooking Oil 1L", stock: "410", sold: "31" },
  { item: "Fresh Milk 1L", stock: "64", sold: "210" },
  { item: "Shampoo 400ml", stock: "38", sold: "0" },
];

const answers = [
  { question: "What is changing?", answer: "Sales are up 5.7%, but you keep less from each sale (23.5% → 22.0%)." },
  { question: "What is at risk?", answer: "Instant Noodles will run out in about 5 days. Delivery takes 7." },
  { question: "Where is money tied up?", answer: "Cooking Oil has 94 days of stock against a 60-day target." },
  { question: "What should you check?", answer: "Fresh Milk now costs 11% more from your supplier." },
  { question: "What could you do next?", answer: "Order 230 packs of noodles and hold off on more oil." },
];

export default function Differentiator() {
  return (
    <section className="bg-navy-950 py-20 sm:py-28">
      <div className="mx-auto max-w-content section-pad">
        <div className="max-w-[46ch]">
          <h2 className="font-display text-[32px] font-bold leading-[1.15] tracking-tight text-white sm:text-[38px]">
            Your ERP should tell you more than what happened.
          </h2>
          <p className="mt-5 text-[16px] leading-relaxed text-white/70">
            Most systems give you reports and leave the thinking to you.
            MarketChain reads the same data and tells you what it means.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-4 lg:grid-cols-[1fr_auto_1.15fr] lg:items-stretch">
          <TraditionalCard />
          <div aria-hidden="true" className="flex items-center justify-center text-white/40">
            <ArrowDown className="h-5 w-5 lg:hidden" />
            <ArrowRight className="hidden h-5 w-5 lg:block" />
          </div>
          <MarketChainCard />
        </div>

        <p className="mt-10 text-[13.5px] font-medium text-white/60">
          Decision support, not decision replacement. You stay in charge.
        </p>
      </div>
    </section>
  );
}

function TraditionalCard() {
  return (
    <div className="flex flex-col rounded-xl2 border border-white/10 bg-navy-900 p-6 sm:p-7">
      <p className="text-[12.5px] font-medium uppercase tracking-wide text-white/60">
        Traditional ERP
      </p>
      <p className="mt-2 text-[15px] font-semibold text-white">Shows what happened</p>

      <div className="mt-5 overflow-hidden rounded-lg border border-white/10">
        <div className="flex items-center justify-between bg-white/5 px-4 py-2.5 text-[11.5px] font-medium text-white/60">
          <span>Stock report · This week</span>
        </div>
        <table className="w-full text-left text-[12.5px]">
          <thead>
            <tr className="border-t border-white/10 text-[11px] text-white/50">
              <th className="px-4 py-2 font-medium">Item</th>
              <th className="px-4 py-2 text-right font-medium">In stock</th>
              <th className="px-4 py-2 text-right font-medium">Sold</th>
            </tr>
          </thead>
          <tbody className="text-white/80">
            {reportRows.map((r) => (
              <tr key={r.item} className="border-t border-white/10">
                <td className="px-4 py-2">{r.item}</td>
                <td className="px-4 py-2 text-right tabular-nums">{r.stock}</td>
                <td className="px-4 py-2 text-right tabular-nums">{r.sold}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p className="mt-5 text-[13px] leading-relaxed text-white/60">
        The numbers are all there. Working out what they mean, and what to do
        about it, is up to you.
      </p>
    </div>
  );
}

function MarketChainCard() {
  return (
    <div className="flex flex-col rounded-xl2 border-2 border-teal-500 bg-navy-900 p-6 sm:p-7">
      <p className="text-[12.5px] font-medium uppercase tracking-wide text-teal-300">
        MarketChain
      </p>
      <p className="mt-2 text-[15px] font-semibold text-white">Tells you what it means</p>

      <ul className="mt-5 space-y-3.5">
        {answers.map((a) => (
          <li key={a.question} className="flex items-start gap-3">
            <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-teal-300/15">
              <Check className="h-3 w-3 text-teal-300" aria-hidden="true" />
            </span>
            <div>
              <p className="text-[12px] font-medium text-teal-300">{a.question}</p>
              <p className="mt-0.5 text-[13.5px] leading-snug text-white/90">{a.answer}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
