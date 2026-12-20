import type { Metadata } from "next";
import Image from "next/image";
import { equipment } from "../data/equipment";
import { umamiEventProps } from "../lib/analytics";

export const metadata: Metadata = {
  title: "Utrustning att hyra – Fröb Partner",
  description:
    "Vi hyr ut grävmaskin, markvibrator, byggställning, släp och bastutält i Norrbotten. Ring Emanuel för bokning.",
};

export default function UtrustningPage() {
  return (
    <div className="flex-1 bg-[#f5f2ec]">
      {/* Header strip */}
      <div className="bg-[#1c3d2a] py-10 px-4 sm:px-6">
        <div className="max-w-5xl mx-auto">
          <p className="text-[#4a8c62] text-sm font-semibold uppercase tracking-widest mb-2">
            Vad vi hyr ut
          </p>
          <h1 className="text-3xl sm:text-4xl font-bold text-white">
            Utrustning
          </h1>
          <p className="text-white/60 mt-2 max-w-xl">
            Vi har ett litet men välskött sortiment. Ring oss så hittar vi rätt
            lösning för ditt projekt.
          </p>
        </div>
      </div>

      <div className="h-1.5 bg-[#d97706]" />

      {/* Equipment list */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-12">
        <div className="flex flex-col gap-6">
          {equipment.map((item, index) => (
            <article
              key={item.name}
              className="bg-white rounded-xl border border-[#1c3d2a]/10 overflow-hidden flex flex-col sm:flex-row"
            >
              <div className="h-56 sm:h-auto sm:min-h-60 sm:w-64 md:w-80 shrink-0 bg-white border-b sm:border-b-0 sm:border-r border-[#1c3d2a]/10 p-4 sm:p-5 flex items-center justify-center">
                <Image
                  src={item.image.src}
                  alt={item.image.alt}
                  width={item.image.width}
                  height={item.image.height}
                  loading={index === 0 ? "eager" : "lazy"}
                  className="max-h-full sm:max-h-56 max-w-full w-auto h-auto object-contain"
                />
              </div>
              <div className="flex-1 flex flex-col min-w-0">
                <div className="p-6 flex-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <h2 className="text-xl font-bold text-[#1c3d2a]">
                      {item.name}
                    </h2>
                    {item.tentative && (
                      <span className="text-xs bg-amber-100 text-amber-700 font-semibold px-2.5 py-0.5 rounded-full">
                        Fråga om tillgänglighet
                      </span>
                    )}
                  </div>
                  <p className="text-[#3a3a35] text-sm sm:text-base mt-2.5 leading-relaxed">
                    {item.description}
                  </p>
                </div>
                <div className="border-t border-[#1c3d2a]/10 px-6 py-4 bg-[#f5f2ec]/60">
                  <p className="text-xs font-semibold text-[#1c3d2a] uppercase tracking-wider mb-2">
                    Passar till
                  </p>
                  <ul className="flex flex-wrap gap-2">
                    {item.useCases.map((uc) => (
                      <li
                        key={uc}
                        className="text-xs bg-white border border-[#1c3d2a]/20 text-[#1c3d2a] px-3 py-1 rounded-full"
                      >
                        {uc}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-10 bg-[#1c3d2a] rounded-xl px-6 py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <p className="text-white font-bold text-lg">Redo att boka?</p>
            <p className="text-white/60 text-sm mt-1">
              Ring Emanuel direkt — vi svarar snabbt.
            </p>
          </div>
          <a
            href="tel:+46706296294"
            {...umamiEventProps("phone_click", { location: "utrustning_cta" })}
            className="inline-flex items-center gap-2 bg-[#d97706] hover:bg-[#b45309] text-white font-bold px-6 py-3 rounded-lg transition-colors whitespace-nowrap"
          >
            070 629 62 94
          </a>
        </div>
      </div>
    </div>
  );
}
