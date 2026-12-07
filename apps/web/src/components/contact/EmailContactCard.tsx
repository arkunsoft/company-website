"use client";

import { Check, Copy, Mail } from "lucide-react";
import { useState } from "react";

interface EmailContactCardProps {
  email: string;
  helperText?: string;
}

export function EmailContactCard({
  email,
  helperText = "Genel sorularınız ve proje talepleriniz için.",
}: EmailContactCardProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard API blocked
    }
  };

  return (
    <div className="p-6 bg-white/95 backdrop-blur-xs rounded-2xl border border-slate-200/90 shadow-xs hover:border-[#38A3E5]/50 hover:shadow-md hover:shadow-slate-200/50 transition-all duration-300 flex items-start gap-4">
      <div className="w-10 h-10 rounded-xl bg-[#0F3866]/5 border border-[#0F3866]/10 flex items-center justify-center text-[#0F3866] shrink-0">
        <Mail className="w-5 h-5 text-[#38A3E5]" />
      </div>

      <div className="space-y-1.5 min-w-0 flex-1">
        <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">
          E-Posta
        </h3>

        <div className="flex flex-wrap items-center justify-between gap-2">
          <a
            href={`mailto:${email}`}
            className="text-sm sm:text-base font-bold text-[#0F3866] hover:text-[#38A3E5] transition-colors break-all"
          >
            {email}
          </a>

          <button
            type="button"
            onClick={handleCopy}
            aria-label="E-posta adresini kopyala"
            className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-semibold text-slate-700 hover:border-[#38A3E5]/50 hover:text-[#0F3866] transition-colors shrink-0"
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

        <p className="text-xs text-slate-500 leading-relaxed pt-0.5">
          {helperText}
        </p>
      </div>
    </div>
  );
}
