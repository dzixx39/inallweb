import Link from "next/link";
import { Boxes, Headphones, BadgeCheck, FileText, ChevronRight } from "lucide-react";
import Hero from "@/components/Hero";
import CategoryGrid from "@/components/CategoryGrid";
import ProductCard from "@/components/ProductCard";
import { PRODUCTS } from "@/data/products";

const TRUST_POINTS = [
  { icon: Boxes, title: "889+ artikala", desc: "Kompletan katalog na jednom mjestu" },
  { icon: FileText, title: "Ponuda u 24h", desc: "Brz odgovor na svaki upit" },
  { icon: BadgeCheck, title: "Provjereni brendovi", desc: "Schneider, ETI, Balluff i drugi" },
  { icon: Headphones, title: "Stručna podrška", desc: "Pomoć pri izboru opreme" },
];

export default function HomePage() {
  const seenCats = new Set();
  const featured = [];
  for (const p of PRODUCTS) {
    if (p.image && !seenCats.has(p.category)) {
      seenCats.add(p.category);
      featured.push(p);
    }
    if (featured.length === 8) break;
  }

  return (
    <main>
      <Hero />

      {/* TRUST BAR */}
      <section className="bg-white border-y border-[#E4E8EA]">
        <div className="max-w-[1180px] mx-auto px-5 sm:px-6 py-6 sm:py-7">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
            {TRUST_POINTS.map((t, i) => (
              <div key={i} className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-[#F4F6FB] text-accent-dim flex items-center justify-center flex-shrink-0">
                  <t.icon size={18} />
                </div>
                <div>
                  <div className="font-semibold text-[13px] sm:text-[13.5px] leading-tight">{t.title}</div>
                  <div className="text-[11.5px] text-[#8C9BA6] leading-tight mt-0.5 hidden sm:block">
                    {t.desc}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CATEGORY GRID */}
      <CategoryGrid />

      {/* FEATURED PRODUCTS */}
      <section className="py-14 sm:py-20 bg-light">
        <div className="max-w-[1180px] mx-auto px-5 sm:px-6">
          <div className="flex flex-wrap justify-between items-end gap-3 mb-8 sm:mb-9">
            <div>
              <div className="font-mono-data text-accent-dim text-xs tracking-[2px] uppercase mb-2">
                Shop
              </div>
              <h2 className="font-display text-[24px] sm:text-[28px] md:text-[30px] font-bold tracking-tight">
                Izdvojeni proizvodi
              </h2>
            </div>
            <Link
              href="/shop"
              className="text-accent-dim font-semibold text-sm flex items-center gap-1 whitespace-nowrap"
            >
              Kompletan shop <ChevronRight size={16} />
            </Link>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {featured.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="pb-14 sm:pb-20 bg-light pt-2">
        <div className="max-w-[1180px] mx-auto px-5 sm:px-6">
          <div className="brand-gradient rounded-2xl p-7 sm:p-10 md:p-12 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6">
            <div>
              <h3 className="font-display text-white text-xl sm:text-2xl md:text-[26px] mb-2">
                Trebate opremu koje nema u katalogu?
              </h3>
              <p className="text-white/75 text-[13.5px] sm:text-[14.5px] max-w-[420px]">
                Pošaljite nam specifikaciju vašeg postrojenja — pripremamo
                ponudu u roku od 24h.
              </p>
            </div>
            <Link
              href="/kontakt"
              className="bg-white text-accent-dim px-5 py-3.5 rounded-md font-semibold text-[14.5px] flex items-center gap-2 whitespace-nowrap"
            >
              <FileText size={16} /> Pošalji upit
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
