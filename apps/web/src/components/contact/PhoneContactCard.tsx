"use client";

import { Check, ChevronRight, Copy, Phone, PhoneCall } from "lucide-react";
import { useState } from "react";

export interface ContactPhoneItem {
  key?: string;
  _key?: string;
  label?: string;
  number: string;
}

interface PhoneContactCardProps {
  phones: ContactPhoneItem[];
  helperText?: string;
}

function toTelHref(raw: string): string {
  return `tel:${raw.replace(/[^+\d]/g, "")}`;
}

export function PhoneContactCard({
  phones,
  helperText = "Hafta içi mesai saatlerinde doğrudan arayın.",
}: PhoneContactCardProps) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [copied, setCopied] = useState(false);

  if (!phones || phones.length === 0) return null;

  const safeIndex = selectedIndex < phones.length ? selectedIndex : 0;
  const activeContact = phones[safeIndex];
  const telHref = toTelHref(activeContact.number);

  const handleSelect = (idx: number) => {
    setSelectedIndex(idx);
    setCopied(false);
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(activeContact.number);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard API blocked
    }
  };

  return (
    <div className="p-5 bg-white rounded-2xl border border-slate-200/90 shadow-xs hover:border-[#38A3E5]/50 transition-all duration-300">
      {/* Header Row */}
      <div className="flex items-center gap-3.5">
        <div className="w-10 h-10 rounded-xl bg-[#0F3866]/5 border border-[#0F3866]/10 flex items-center justify-center shrink-0">
          <Phone className="w-5 h-5 text-[#38A3E5]" />
        </div>
        <div>
          <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">
            Telefon
          </h3>
          <p className="text-xs text-slate-500">
            Görüşmek istediğiniz kişiyi seçin
          </p>
        </div>
      </div>

      {/* Split Layout: Left Name List | Right Detail & Copy Panel */}
      <div className="mt-4 grid grid-cols-1 sm:grid-cols-12 gap-3 items-stretch">
        {/* Left: Vertical Contact List */}
        <div
          role="tablist"
          aria-label="İletişim kişisi seçin"
          className="sm:col-span-6 flex flex-col gap-1.5 rounded-xl bg-slate-50/90 p-1.5 border border-slate-200/70"
        >
          {phones.map((item, idx) => {
            const isSelected = idx === safeIndex;
            const displayName = item.label?.trim() || `Hat ${idx + 1}`;

            return (
              <button
                key={item.key ?? item._key ?? `${displayName}-${idx}`}
                type="button"
                role="tab"
                aria-selected={isSelected}
                title={displayName}
                aria-label={displayName}
                onClick={() => handleSelect(idx)}
                className={`group flex w-full cursor-pointer items-center justify-between gap-2 rounded-lg px-3 py-2 text-left text-xs font-semibold leading-snug transition-all ${
                  isSelected
                    ? "bg-white text-[#0F3866] shadow-xs ring-1 ring-[#38A3E5]/40"
                    : "text-slate-600 hover:bg-white/60 hover:text-[#0F3866]"
                }`}
              >
                <span className="line-clamp-2 wrap-break-word">
                  {displayName}
                </span>
                <ChevronRight
                  className={`h-3.5 w-3.5 shrink-0 transition-transform ${
                    isSelected
                      ? "text-[#38A3E5] translate-x-0.5"
                      : "text-slate-300 group-hover:text-slate-400"
                  }`}
                />
              </button>
            );
          })}
        </div>

        {/* Right: Active Number & Actions */}
        <div className="sm:col-span-6 flex flex-col justify-between rounded-xl border border-slate-200/80 bg-linear-to-br from-slate-50/70 to-white p-3.5">
          <div className="space-y-1">
            <span className="block text-[11px] font-semibold leading-snug text-[#38A3E5]">
              {activeContact.label?.trim() || "Doğrudan Hat"}
            </span>
            <a
              href={telHref}
              className="block text-base font-extrabold tracking-tight text-[#0F3866] hover:text-[#38A3E5] transition-colors tabular-nums"
            >
              {activeContact.number}
            </a>
          </div>

          <div className="mt-3.5 flex items-center gap-2">
            <a
              href={telHref}
              className="inline-flex flex-1 sm:flex-initial items-center justify-center gap-1.5 rounded-lg bg-[#0F3866] px-3 py-2 sm:py-1.5 text-xs font-semibold text-white hover:bg-[#16417C] transition-colors"
            >
              <PhoneCall className="h-3.5 w-3.5 text-[#38A3E5]" />
              <span>Ara</span>
            </a>

            <button
              type="button"
              onClick={handleCopy}
              aria-label="Telefon numarasını kopyala"
              className="inline-flex flex-1 sm:flex-initial cursor-pointer items-center justify-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 sm:py-1.5 text-xs font-semibold text-slate-700 hover:border-[#38A3E5]/50 hover:text-[#0F3866] transition-colors"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-600" />
                  <span className="text-emerald-600">Kopyalandı</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5 text-slate-400" />
                  <span>Kopyala</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      <p className="text-xs text-slate-500 leading-relaxed mt-3.5">
        {helperText}
      </p>
    </div>
  );
}
