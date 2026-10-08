import { Linkedin, Twitter, Facebook } from "lucide-react";

const columns = [
  {
    title: "Product",
    links: ["Product", "Intelligence", "Reports", "Features", "Pricing"],
  },
  {
    title: "Company",
    links: ["Company", "Contact"],
  },
  {
    title: "Legal",
    links: ["Privacy", "Terms"],
  },
];

export default function Footer() {
  return (
    <footer className="bg-navy-950 pt-16">
      <div className="mx-auto max-w-content section-pad">
        <div className="grid grid-cols-1 gap-10 border-b border-white/10 pb-12 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <div className="flex items-baseline gap-2">
              <span className="font-display text-[18px] font-bold text-white">
                MarketChain
              </span>
              <span className="text-xs font-medium text-teal-400">ERP</span>
            </div>
            <p className="mt-3 max-w-[30ch] text-[13.5px] leading-relaxed text-ink-500">
              Business management and intelligence for growing businesses.
            </p>
            <div className="mt-6 flex items-center gap-4">
              <Twitter className="h-4 w-4 text-ink-500 transition-colors hover:text-white" />
              <Linkedin className="h-4 w-4 text-ink-500 transition-colors hover:text-white" />
              <Facebook className="h-4 w-4 text-ink-500 transition-colors hover:text-white" />
            </div>
          </div>

          {columns.map((col) => (
            <div key={col.title}>
              <p className="text-[12.5px] font-medium text-ink-500">
                {col.title}
              </p>
              <ul className="mt-4 space-y-2.5">
                {col.links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-[13.5px] text-ink-300 transition-colors hover:text-white"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <p className="py-6 text-center text-[12.5px] text-ink-500">
          © {new Date().getFullYear()} MarketChain ERP. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
