import { Eye, BrainCircuit, ShieldCheck } from "lucide-react";

const principles = [
  {
    icon: Eye,
    title: "Clarity",
    description: "Make complex business data easier to understand.",
  },
  {
    icon: BrainCircuit,
    title: "Intelligence",
    description: "Turn operational data into meaningful signals.",
  },
  {
    icon: ShieldCheck,
    title: "Control",
    description: "Give business owners visibility over their business.",
  },
];

export default function Benefits() {
  return (
    <section className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-content section-pad">
        <div className="max-w-[46ch]">
          <h2 className="font-display text-[32px] font-bold leading-[1.15] tracking-tight text-navy-950 sm:text-[38px]">
            Simple enough for everyday operations. Powerful enough for
            better decisions.
          </h2>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-10 sm:grid-cols-3 sm:gap-6">
          {principles.map(({ icon: Icon, title, description }, i) => (
            <div key={title} className="relative pl-0">
              <div className="flex items-center gap-3">
                <Icon className="h-5 w-5 text-teal-500" strokeWidth={1.75} />
                <h3 className="font-display text-[18px] font-bold text-navy-950">
                  {title}
                </h3>
              </div>
              <p className="mt-3 text-[14.5px] leading-relaxed text-ink-500">
                {description}
              </p>
              {i < principles.length - 1 && (
                <div className="mt-8 h-px w-full bg-surface-line sm:hidden" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
