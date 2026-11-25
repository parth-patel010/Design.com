import React from 'react';
import { SITE_CONFIG } from '../../config/siteConfig';
import { PaperClip } from '../ui/PaperClip';

interface MarketingMockupProps {
  /** Optional ref for scrubbed live leads counter */
  leadsNumRef?: React.RefObject<HTMLSpanElement>;
}

/**
 * Scene 05 (Digital Marketing / Growth & A/B Data):
 * Inspired directly by real dark Ads Manager A/B testing alongside live channel slips:
 * - Main Dark Ads Manager A/B Hook Test card sitting beside the Titanium Phone
 * - Compact dark paperclipped campaign slips (Google #1, WhatsApp, Email, Traffic + Leads)
 */
export const MarketingEcosystem: React.FC<MarketingMockupProps> = ({ leadsNumRef }) => {
  const { marketing } = SITE_CONFIG.showcaseBrand;

  return (
    <div className="pointer-events-none absolute inset-0 z-30 select-none text-white">
      {/* Main Dark Ads Manager A/B Panel (Right of the Titanium Phone) */}
      <div className="js-mkt-card js-mkt-ads absolute right-[135px] top-[185px] w-[420px] opacity-0">
        <div className="dark-glass-card relative rounded-2xl p-5">
          <PaperClip tone="teal" rotate={-7} size="sm" className="-top-3.5 right-6" />

          <div className="flex items-center justify-between pb-3 border-b border-white/8">
            <div>
              <h4 className="text-sm font-extrabold tracking-tight text-white">Ads Manager</h4>
              <p className="mt-0.5 text-[10.5px] text-slate-400">Onda Kettle · Hook A/B test</p>
            </div>
            <div className="flex items-center gap-4">
              <span className="font-mono text-[10px] text-slate-400">CTR</span>
              <span className="font-mono text-[10px] font-bold text-[#22C55E]">● Active</span>
            </div>
          </div>

          <div className="mt-3 space-y-2.5">
            {marketing.adTests.map((ad) => {
              const isWinner = ad.status === 'Scaling';
              return (
                <div
                  key={ad.id}
                  className={`flex items-center gap-3 rounded-xl px-3 py-2.5 border ${
                    isWinner
                      ? 'border-[#22C55E]/40 bg-[#14291C]'
                      : 'border-white/5 bg-white/[0.02] opacity-70'
                  }`}
                >
                  <div
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg font-mono text-[10px] font-bold ${
                      isWinner
                        ? 'bg-[#22C55E]/20 text-[#4ADE80]'
                        : 'bg-white/8 text-slate-400'
                    }`}
                  >
                    {ad.label.split(' ')[1]}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="font-mono text-[8.5px] text-slate-400">{ad.label}</p>
                    <p className="truncate text-[10.5px] font-semibold text-white">{ad.hook}</p>
                    <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                      <div
                        className={`h-full rounded-full ${
                          isWinner ? 'bg-[#22C55E]' : 'bg-slate-600'
                        }`}
                        style={{ width: `${ad.barPct}%` }}
                      />
                    </div>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <span className="font-mono text-xs font-bold text-white tabular-nums">
                      {ad.ctr}
                    </span>
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[9.5px] font-bold ${
                        isWinner
                          ? 'bg-[#22C55E] text-slate-950'
                          : 'bg-white/8 text-slate-400'
                      }`}
                    >
                      {isWinner ? 'Scaling ↗' : 'Paused'}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Dynamic Budget Allocation Bar */}
          <div className="mt-4 pt-3 border-t border-white/8 flex items-center gap-2.5">
            <span className="text-[10px] font-semibold text-slate-400">Budget</span>
            <div className="flex flex-1 items-center gap-1 h-5">
              <div className="flex h-full w-[12%] items-center justify-center rounded bg-white/10 font-mono text-[9px] text-slate-400">
                A
              </div>
              <div className="flex h-full flex-1 items-center justify-center rounded bg-[#22C55E] font-mono text-[9.5px] font-extrabold text-slate-950">
                B · 82% Auto-Allocated
              </div>
              <div className="flex h-full w-[8%] items-center justify-center rounded bg-white/10 font-mono text-[9px] text-slate-400">
                C
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Top-Left: Dark Paperclipped Google #1 Search Result */}
      <div className="js-mkt-card js-mkt-google absolute left-[34px] top-[76px] w-[262px] opacity-0">
        <div className="dark-paper-slip relative rounded-2xl p-3.5 -rotate-[2deg]">
          <PaperClip tone="cobalt" rotate={-9} size="sm" className="-top-3.5 right-4" />
          <div className="flex items-center justify-between text-[10px] mb-1.5">
            <span className="font-extrabold text-slate-200">Google Search</span>
            <span className="font-mono font-bold text-[#60A5FA]">#1 Organic</span>
          </div>
          <p className="text-[9px] font-mono text-slate-500 truncate">{marketing.searchUrl}</p>
          <p className="mt-0.5 text-xs font-extrabold text-[#60A5FA] leading-snug">
            {marketing.searchTitle}
          </p>
          <p className="mt-1 text-[10px] leading-relaxed text-slate-400">
            {marketing.searchSnippet}
          </p>
        </div>
      </div>

      {/* Bottom-Left: Dark Paperclipped WhatsApp + Email Stack */}
      <div className="js-mkt-card js-mkt-whatsapp absolute left-[34px] bottom-[84px] w-[256px] opacity-0">
        <div className="dark-paper-slip relative rounded-2xl p-3.5 rotate-[1.8deg]">
          <PaperClip tone="brass" rotate={8} size="sm" className="-top-3.5 right-5" />
          <div className="flex items-center justify-between text-[10px] mb-1.5">
            <span className="font-extrabold text-[#10D9A0]">WhatsApp + Email</span>
            <span className="font-mono text-slate-400">94% read</span>
          </div>
          <div className="rounded-xl rounded-tl-none bg-[#10D9A0]/12 border border-[#10D9A0]/20 px-3 py-2 text-[10px] leading-snug text-slate-200">
            {marketing.whatsappText}
          </div>
          <p className="mt-2 font-mono text-[9.5px] text-slate-400 tabular-nums">
            Email: {marketing.emailStat}
          </p>
        </div>
      </div>

      {/* Bottom-Right: Climbing Traffic Graph + Live Leads Counter */}
      <div className="js-mkt-card js-mkt-traffic absolute right-[135px] bottom-[44px] w-[290px] opacity-0">
        <div className="dark-paper-slip relative rounded-2xl p-3.5 rotate-[1.2deg]">
          <PaperClip tone="silver" rotate={-8} size="sm" className="-top-3.5 right-5" />
          <div className="flex items-baseline justify-between mb-1.5">
            <div>
              <p className="text-[10px] font-semibold text-slate-400">Qualified Leads</p>
              <p className="font-mono text-xl font-extrabold text-white tabular-nums leading-tight">
                <span ref={leadsNumRef}>{marketing.leadsStart.toLocaleString()}</span>
              </p>
            </div>
            <span className="font-mono text-[10.5px] font-bold text-[#10D9A0]">
              +214% traffic
            </span>
          </div>
          <svg viewBox="0 0 220 48" className="h-11 w-full" fill="none">
            <defs>
              <linearGradient id="darkTrafficFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#10D9A0" stopOpacity="0.32" />
                <stop offset="100%" stopColor="#10D9A0" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path
              d="M4 44 C42 42, 66 32, 102 26 C138 20, 168 10, 216 4 L216 46 L4 46 Z"
              fill="url(#darkTrafficFill)"
              className="js-traffic-area"
              style={{ opacity: 0 }}
            />
            <path
              d="M4 44 C42 42, 66 32, 102 26 C138 20, 168 10, 216 4"
              stroke="#10D9A0"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeDasharray="240"
              strokeDashoffset={240}
              className="js-traffic-line"
            />
            <circle
              cx="216"
              cy="4"
              r="4"
              fill="#10D9A0"
              stroke="#0B0D13"
              strokeWidth="1.5"
              className="js-traffic-dot"
              style={{ opacity: 0 }}
            />
          </svg>
        </div>
      </div>
    </div>
  );
};
