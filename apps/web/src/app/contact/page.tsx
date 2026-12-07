// apps/web/src/app/contact/page.tsx
import { Clock, MapPin, MessageSquare, Sparkles } from "lucide-react";
import type { Metadata } from "next";
import { EmailContactCard } from "@/components/contact/EmailContactCard";
import { PhoneContactCard } from "@/components/contact/PhoneContactCard";
import { InView } from "@/components/ui/in-view";
import { sanityFetch } from "@/lib/sanity/fetch";
import { SITE_SETTINGS_QUERY } from "@/lib/sanity/queries";

export const metadata: Metadata = {
  title: "İletişim",
  description:
    "ArkunSoft ile iletişime geçin. Yapay zeka, web, mobil ve altyapı projeleriniz için doğrudan mühendislik desteği alın.",
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    title: "İletişim | ArkunSoft",
    description:
      "ArkunSoft ekibiyle iletişime geçerek projenizi birlikte değerlendirelim.",
    url: "https://arkunsoft.com/contact",
    type: "website",
  },
};

type PhoneItem = {
  _key?: string;
  label: string;
  role?: string;
  number: string;
};

type SiteSettings = {
  contactEmail?: string;
  phone?: string;
  phones?: PhoneItem[];
  address?: string;
};

export default async function ContactPage() {
  const siteSettings = await sanityFetch<SiteSettings>({
    query: SITE_SETTINGS_QUERY,
  });

  const email = siteSettings?.contactEmail ?? "info@arkunsoft.com";
  const address = siteSettings?.address ?? "İstanbul / Türkiye";
  const phoneList =
    siteSettings?.phones && siteSettings.phones.length > 0
      ? siteSettings.phones.map((p, index) => ({
          key: p._key,
          label: p.label?.trim() || `Hat ${index + 1}`,
          number: p.number,
        }))
      : [
          {
            key: "fallback-phone",
            label: "Genel",
            number: siteSettings?.phone ?? "+90 (850) 000 00 00",
          },
        ];

  return (
    <main className="min-h-screen bg-slate-50 overflow-x-hidden">
      <section className="relative pt-32 pb-20 bg-linear-to-b from-[#1E56A0] via-[#16417C] to-[#0D2B52] border-b border-white/15 overflow-hidden select-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-162.5 h-65 bg-[#38A3E5]/20 blur-3xl rounded-full pointer-events-none" />

        <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-4">
          <InView delay={100} className="space-y-4 max-w-2xl mx-auto">
            <span className="inline-flex items-center gap-1.5 py-1 px-3.5 rounded-full text-xs font-semibold bg-[#00F2FE]/15 text-[#00F2FE] border border-[#00F2FE]/30 backdrop-blur-md">
              <MessageSquare className="w-3.5 h-3.5 text-[#00F2FE]" />
              Bize Ulaşın
            </span>

            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-tight">
              Projenizi Konuşalım
            </h1>

            <p className="text-blue-100 text-sm sm:text-base leading-relaxed font-normal">
              İster yeni bir yapay zeka entegrasyonu ister ölçeklenebilir bir
              web/mobil platform olsun; mühendislik çözümlerimizle yanınızdayız.
            </p>
          </InView>
        </div>
      </section>

      <section className="relative py-20 px-4 sm:px-6 lg:px-8 bg-slate-50/90 overflow-hidden">
        {/* Modern Layered Background: Ambient Glows + Subtle Dot Grid */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(#0F3866_0.75px,transparent_0.75px)] bg-size-[20px_20px] opacity-[0.045]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 h-80 w-180 rounded-full bg-[#38A3E5]/12 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 right-1/4 h-72 w-130 rounded-full bg-[#00F2FE]/10 blur-3xl"
        />

        <div className="relative z-10 mx-auto max-w-4xl space-y-10">
          <InView delay={150} className="space-y-8">
            <div className="space-y-2.5 text-center max-w-2xl mx-auto">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#38A3E5]">
                <Sparkles className="w-4 h-4" />
                İLETİŞİM KANALLARI
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F3866] tracking-tight">
                Doğrudan Bağlantı Kurun
              </h2>
              <p className="text-slate-600 text-sm leading-relaxed">
                Sorularınız, iş ortaklıkları veya teknik destek talepleriniz
                için bize dilediğiniz kanaldan ulaşabilirsiniz.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 items-start">
              {/* Left Column: Email, Location, Working Hours */}
              <div className="space-y-5">
                <EmailContactCard email={email} />

                {/* Lokasyon */}
                <div className="p-6 bg-white/95 backdrop-blur-xs rounded-2xl border border-slate-200/90 shadow-xs hover:border-[#38A3E5]/50 hover:shadow-md hover:shadow-slate-200/50 transition-all duration-300 flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-[#0F3866]/5 border border-[#0F3866]/10 flex items-center justify-center text-[#0F3866] shrink-0">
                    <MapPin className="w-5 h-5 text-[#38A3E5]" />
                  </div>
                  <div className="space-y-1">
                    <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                      Lokasyon
                    </h3>
                    <p className="text-sm sm:text-base font-bold text-[#0F3866]">
                      {address}
                    </p>
                    <p className="text-xs text-slate-500 leading-relaxed pt-0.5">
                      Merkez operasyon ve geliştirme ofisi.
                    </p>
                  </div>
                </div>

                {/* Çalışma Saatleri */}
                <div className="p-6 bg-white/95 backdrop-blur-xs rounded-2xl border border-slate-200/90 shadow-xs hover:border-[#38A3E5]/50 hover:shadow-md hover:shadow-slate-200/50 transition-all duration-300 flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-[#0F3866]/5 border border-[#0F3866]/10 flex items-center justify-center text-[#0F3866] shrink-0">
                    <Clock className="w-5 h-5 text-[#38A3E5]" />
                  </div>
                  <div className="space-y-1">
                    <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                      Çalışma Saatleri
                    </h3>
                    <p className="text-sm sm:text-base font-bold text-[#0F3866]">
                      Pzt - Cum: 09:00 - 18:00
                    </p>
                    <p className="text-xs text-slate-500 leading-relaxed pt-0.5">
                      Hafta sonu acil destek kanallarımız aktiftir.
                    </p>
                  </div>
                </div>
              </div>

              {/* Right Column: Phone Card */}
              <div className="space-y-5">
                <PhoneContactCard phones={phoneList} />
              </div>
            </div>
          </InView>
        </div>
      </section>
    </main>
  );
}
