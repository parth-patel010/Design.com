import React from 'react';
import { SITE_CONFIG } from '../../config/siteConfig';
import { PaperClip } from '../ui/PaperClip';

interface BrowserMockupProps {
  /** Optional ref for the scrubbed Lighthouse number */
  lighthouseNumRef?: React.RefObject<HTMLSpanElement>;
}

/**
 * Dark Pro Studio Workstation & Browser Window for "Onda".
 * Inspired by pro dark creative software: matte obsidian bezel, component rail,
 * dark-mode Onda storefront assembling in center, colour/performance inspector on right,
 * metallic paperclipped Lighthouse slip, and dark frosted slide-in Cart drawer.
 */
export const BrowserMockup: React.FC<BrowserMockupProps> = ({ lighthouseNumRef }) => {
  const { showcaseBrand } = SITE_CONFIG;

  return (
    <div className="relative w-full max-w-[780px] select-none">
      {/* Main Dark Workstation Frame */}
      <div className="relative overflow-hidden rounded-[22px] bg-[#111318] dark-device-shadow border border-white/10">
        {/* Blueprint Wireframe Overlay (resolves into dark storefront) */}
        <div className="js-wireframe-layer pointer-events-none absolute inset-0 z-20 flex flex-col justify-between bg-[#0B0D12] p-5">
          <svg viewBox="0 0 740 420" className="h-full w-full" fill="none">
            <path
              className="js-wire-path"
              d="M8 24 V8 H24 M716 8 H732 V24 M8 396 V412 H24 M716 412 H732 V396"
              stroke="#2575FF"
              strokeOpacity="0.65"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
            <path
              className="js-wire-path"
              d="M16 18 H724 V402 H16 Z"
              stroke="rgba(255,255,255,0.22)"
              strokeWidth="1.4"
              strokeDasharray="6 6"
            />
            <path className="js-wire-path" d="M16 56 H724" stroke="rgba(255,255,255,0.2)" strokeWidth="1.2" />
            <rect className="js-wire-path" x="34" y="76" width="672" height="142" rx="12" stroke="rgba(255,255,255,0.22)" strokeWidth="1.3" strokeDasharray="5 5" />
            <path className="js-wire-path" d="M58 114 H280 M58 138 H232 M58 160 H190" stroke="#2575FF" strokeWidth="2.4" strokeLinecap="round" />
            <rect className="js-wire-path" x="58" y="178" width="98" height="24" rx="6" stroke="#10D9A0" strokeWidth="1.6" />
            <rect className="js-wire-path" x="486" y="92" width="194" height="108" rx="10" stroke="rgba(255,255,255,0.2)" strokeWidth="1.2" />
            <path className="js-wire-path" d="M486 92 L680 200 M680 92 L486 200" stroke="rgba(255,255,255,0.12)" strokeWidth="1" />
            <rect className="js-wire-path" x="34" y="238" width="212" height="122" rx="10" stroke="rgba(255,255,255,0.2)" strokeWidth="1.3" />
            <rect className="js-wire-path" x="264" y="238" width="212" height="122" rx="10" stroke="rgba(255,255,255,0.2)" strokeWidth="1.3" />
            <rect className="js-wire-path" x="494" y="238" width="212" height="122" rx="10" stroke="rgba(255,255,255,0.2)" strokeWidth="1.3" />
          </svg>
        </div>

        {/* Dark Pro Window Chrome */}
        <div className="js-browser-chrome flex items-center justify-between border-b border-white/8 bg-[#16181F] px-4 py-2.5">
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
          </div>
          <div className="flex items-center gap-2 rounded-lg border border-white/10 bg-[#0D0F14] px-3.5 py-1 text-[10.5px] font-medium text-slate-300">
            <svg className="h-3 w-3 text-[#10D9A0]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
              <rect x="5" y="11" width="14" height="10" rx="2" />
              <path d="M8 11V7a4 4 0 1 1 8 0v4" />
            </svg>
            <span className="font-mono text-[10px] text-slate-300">
              {showcaseBrand.domain} — Production Build
            </span>
          </div>
          <span className="rounded-md border border-white/10 bg-white/5 px-2.5 py-0.5 font-mono text-[9.5px] font-semibold text-slate-300">
            Deploy
          </span>
        </div>

        {/* Pro 3-Pane Studio Layout: Layers Rail + Storefront Canvas + Colour/Speed Inspector */}
        <div className="grid grid-cols-12 bg-[#0B0D12]">
          {/* Left Component Rail */}
          <div className="col-span-2 hidden sm:flex flex-col justify-between border-r border-white/8 bg-[#101218] p-2.5">
            <div className="space-y-1.5">
              <p className="font-mono text-[8.5px] tracking-wider text-slate-500">COMPONENTS</p>
              {['Header.tsx', 'HeroCanvas', 'Kettle3D.svg', 'ProductGrid', 'CartDrawer', 'Footer'].map(
                (comp, idx) => (
                  <div
                    key={comp}
                    className={`rounded-md px-2 py-1 font-mono text-[9px] truncate ${
                      idx === 1
                        ? 'bg-[#2575FF]/20 text-[#7DB0FF] border border-[#2575FF]/35'
                        : 'text-slate-400'
                    }`}
                  >
                    {comp}
                  </div>
                )
              )}
            </div>
            <div className="rounded-lg border border-white/8 bg-[#0A0C10] p-2 font-mono text-[8.5px] text-slate-400">
              <p className="text-[#10D9A0] font-semibold">Bundle 42KB</p>
              <p className="mt-0.5 text-slate-500">Edge CDN</p>
            </div>
          </div>

          {/* Center Live Dark-Mode Onda Storefront */}
          <div className="relative col-span-12 sm:col-span-8 bg-[#0C0E14] p-4 overflow-hidden">
            {/* 1. Website Header */}
            <div className="js-web-header flex items-center justify-between border-b border-white/8 pb-2.5">
              <div className="flex items-center gap-2">
                <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-gradient-to-br from-[#2575FF] to-[#10D9A0] text-[10.5px] font-extrabold text-white">
                  O
                </span>
                <span className="text-xs font-extrabold tracking-tight text-white">
                  {showcaseBrand.name}
                </span>
              </div>
              <div className="flex items-center gap-4 text-[10px] font-medium text-slate-400">
                <span className="text-white font-semibold">Shop</span>
                <span>Brew Guides</span>
                <span>Roastery</span>
              </div>
              <div className="flex items-center gap-1.5 text-[10.5px] font-semibold text-slate-200">
                <svg className="h-3.5 w-3.5 text-slate-300" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M6 6h15l-1.5 9h-12z" />
                  <circle cx="9" cy="20" r="1.5" />
                  <circle cx="18" cy="20" r="1.5" />
                </svg>
                <span className="js-cart-count tabular-nums font-mono text-[10px]">0</span>
              </div>
            </div>

            {/* 2. Dark Luxury Hero Section */}
            <div className="js-web-hero mt-3 grid grid-cols-12 items-center gap-3 rounded-2xl bg-gradient-to-br from-[#151924] via-[#11141D] to-[#0D161A] border border-white/8 p-3.5">
              <div className="col-span-7 space-y-1.5">
                <p className="font-mono text-[9px] font-semibold text-[#60A5FA]">
                  EDITION 04 · MATTE STEEL
                </p>
                <h4 className="text-sm sm:text-[16px] font-extrabold leading-snug tracking-tight text-white">
                  Precision brew tools for calmer mornings.
                </h4>
                <p className="text-[10px] leading-relaxed text-slate-400">
                  Temperature-controlled kettles & hand-cast ceramic drippers.
                </p>
                <div className="pt-1 flex items-center gap-2.5">
                  <span className="js-buy-btn inline-flex items-center rounded-lg bg-[#2575FF] px-3.5 py-1.5 text-[10.5px] font-semibold text-white shadow-md shadow-[#2575FF]/30">
                    Buy Now · $145
                  </span>
                  <span className="text-[9.5px] text-slate-400">Free 2-day shipping</span>
                </div>
              </div>

              {/* Studio-Lit Dark Matte Kettle SVG */}
              <div className="col-span-5 flex items-center justify-center">
                <svg viewBox="0 0 180 124" className="h-24 w-full" fill="none">
                  <defs>
                    <radialGradient id="darkKettleGlow" cx="50%" cy="55%" r="50%">
                      <stop offset="0%" stopColor="#2575FF" stopOpacity="0.32" />
                      <stop offset="100%" stopColor="#2575FF" stopOpacity="0" />
                    </radialGradient>
                    <linearGradient id="obsidianKettle" x1="58" y1="36" x2="130" y2="104" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="#334155" />
                      <stop offset="45%" stopColor="#1E293B" />
                      <stop offset="100%" stopColor="#090C12" />
                    </linearGradient>
                  </defs>
                  <ellipse cx="94" cy="76" rx="68" ry="44" fill="url(#darkKettleGlow)" />
                  <ellipse cx="94" cy="109" rx="54" ry="7" fill="#000000" fillOpacity="0.65" />
                  <path
                    d="M66 84 C44 82, 34 62, 26 38 C24 33, 28 30, 32 34 C40 52, 50 68, 68 72"
                    stroke="#475569"
                    strokeWidth="6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M64 38 H122 L128 96 C128 100 124 104 118 104 H68 C62 104 58 100 58 96 L64 38 Z"
                    fill="url(#obsidianKettle)"
                    stroke="rgba(255,255,255,0.14)"
                    strokeWidth="1"
                  />
                  <path d="M72 46 L68 94" stroke="rgba(255,255,255,0.28)" strokeWidth="3.5" strokeLinecap="round" />
                  <rect x="64" y="32" width="58" height="7" rx="3.5" fill="#334155" />
                  <circle cx="93" cy="26.5" r="5" fill="#2575FF" />
                  <path
                    d="M123 46 H142 C148 46 150 51 148 58 L140 88 C138 93 134 95 127 95"
                    stroke="#475569"
                    strokeWidth="6"
                    strokeLinecap="round"
                    fill="none"
                  />
                  <path d="M24 22 C22 15, 28 11, 25 5" stroke="#60A5FA" strokeOpacity="0.7" strokeWidth="1.8" strokeLinecap="round" />
                  <path d="M32 24 C30 18, 36 14, 33 8" stroke="#10D9A0" strokeOpacity="0.7" strokeWidth="1.8" strokeLinecap="round" />
                </svg>
              </div>
            </div>

            {/* 3. Dark Product Grid */}
            <div className="js-web-grid mt-3 grid grid-cols-3 gap-2">
              {showcaseBrand.products.map((product, idx) => (
                <div
                  key={product.id}
                  className="rounded-xl border border-white/8 bg-[#12151E] p-2"
                >
                  <div className="mb-1.5 flex h-11 items-center justify-center rounded-lg bg-[#0B0D13] border border-white/6">
                    {idx === 0 && (
                      <svg viewBox="0 0 48 36" className="h-7 w-9" fill="none">
                        <rect x="13" y="10" width="20" height="20" rx="3" fill="#334155" stroke="rgba(255,255,255,0.18)" />
                        <path d="M13 24 C7 22 6 15 4 10" stroke="#64748B" strokeWidth="2.5" strokeLinecap="round" />
                        <circle cx="23" cy="7" r="2.5" fill="#2575FF" />
                      </svg>
                    )}
                    {idx === 1 && (
                      <svg viewBox="0 0 48 36" className="h-7 w-9" fill="none">
                        <path d="M11 9 H37 L30 27 H18 L11 9 Z" fill="#2575FF" fillOpacity="0.22" stroke="#60A5FA" strokeWidth="1.8" />
                        <rect x="14" y="27" width="20" height="3" rx="1.5" fill="#94A3B8" />
                      </svg>
                    )}
                    {idx === 2 && (
                      <svg viewBox="0 0 48 36" className="h-7 w-9" fill="none">
                        <rect x="10" y="12" width="12" height="16" rx="3" fill="#10D9A0" fillOpacity="0.2" stroke="#10D9A0" strokeWidth="1.8" />
                        <rect x="26" y="12" width="12" height="16" rx="3" fill="#FFFFFF" fillOpacity="0.08" stroke="#64748B" strokeWidth="1.8" />
                      </svg>
                    )}
                  </div>
                  <p className="truncate text-[10px] font-bold text-slate-100">{product.name}</p>
                  <div className="mt-0.5 flex items-center justify-between text-[9px]">
                    <span className="text-slate-500">{product.category}</span>
                    <span className="font-mono font-semibold text-slate-200 tabular-nums">
                      ${product.price}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {/* 4. Dark Footer */}
            <div className="js-web-footer mt-3 flex items-center justify-between border-t border-white/8 pt-2 text-[9px] text-slate-500">
              <span>© 2026 Onda Roasters</span>
              <span>Shipping · Warranty · Journal</span>
            </div>

            {/* Slide-In Dark Frosted Cart Drawer */}
            <div className="js-cart-drawer absolute top-0 right-0 bottom-0 z-10 w-[196px] border-l border-white/12 bg-[#141720]/96 p-3.5 backdrop-blur-xl shadow-2xl flex flex-col justify-between opacity-0">
              <div>
                <div className="flex items-center justify-between border-b border-white/10 pb-2">
                  <span className="text-[11px] font-extrabold text-white">Your Bag (1)</span>
                  <span className="font-mono text-[9.5px] font-semibold text-[#10D9A0]">Added</span>
                </div>
                <div className="mt-3 flex items-center gap-2 rounded-xl bg-white/5 border border-white/8 p-2">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#0B0D12]">
                    <svg viewBox="0 0 32 24" className="h-5 w-6" fill="none">
                      <rect x="9" y="6" width="14" height="14" rx="2" fill="#475569" />
                      <circle cx="16" cy="4" r="2" fill="#2575FF" />
                    </svg>
                  </div>
                  <div className="min-w-0">
                    <p className="truncate text-[10px] font-bold text-white">Stagg Matte Kettle</p>
                    <p className="font-mono text-[9px] text-slate-400 tabular-nums">Qty 1 · $145</p>
                  </div>
                </div>
              </div>
              <div className="dark-ticket-divider space-y-2 pt-2.5">
                <div className="flex justify-between text-[10.5px]">
                  <span className="text-slate-400">Subtotal</span>
                  <span className="font-mono font-bold text-white tabular-nums">$145.00</span>
                </div>
                <div className="w-full rounded-lg bg-[#2575FF] py-1.5 text-center text-[10px] font-semibold text-white">
                  Express Checkout
                </div>
              </div>
            </div>
          </div>

          {/* Right Pro Colour & Style Inspector (inspired by dark studio grading suites) */}
          <div className="col-span-2 hidden sm:flex flex-col justify-between border-l border-white/8 bg-[#101218] p-2.5">
            <div className="space-y-3">
              <p className="font-mono text-[8.5px] tracking-wider text-slate-500">DESIGN TOKENS</p>
              {/* 2 Miniature Colour Wheels */}
              <div className="flex items-center justify-around py-1">
                {['Accent', 'Glow'].map((label, idx) => (
                  <div key={label} className="flex flex-col items-center gap-1">
                    <div
                      className="h-9 w-9 rounded-full border border-white/15 flex items-center justify-center"
                      style={{
                        background:
                          idx === 0
                            ? 'conic-gradient(from 90deg, #2575FF, #10D9A0, #F59E0B, #EC4899, #2575FF)'
                            : 'conic-gradient(from 210deg, #10D9A0, #38BDF8, #818CF8, #10D9A0)',
                        opacity: 0.85,
                      }}
                    >
                      <div className="h-5 w-5 rounded-full bg-[#101218]/70 flex items-center justify-center">
                        <span className="h-1.5 w-1.5 rounded-full bg-white" />
                      </div>
                    </div>
                    <span className="font-mono text-[8px] text-slate-500">{label}</span>
                  </div>
                ))}
              </div>
              {/* Precision Sliders */}
              <div className="space-y-2">
                {[
                  { label: 'Radius', pct: '74%' },
                  { label: 'Contrast', pct: '88%' },
                ].map((s) => (
                  <div key={s.label}>
                    <div className="flex justify-between font-mono text-[8px] text-slate-500 mb-1">
                      <span>{s.label}</span>
                      <span className="text-slate-300">{s.pct}</span>
                    </div>
                    <div className="h-1 w-full rounded-full bg-white/10">
                      <div className="h-full rounded-full bg-white/75" style={{ width: s.pct }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-lg border border-white/8 bg-[#0A0C10] p-2 font-mono text-[8.5px]">
              <p className="text-slate-400">FPS Target</p>
              <p className="mt-0.5 font-bold text-[#10D9A0] tabular-nums">60.0 fps</p>
            </div>
          </div>
        </div>
      </div>

      {/* Dark Metallic Paperclipped Lighthouse Performance Slip */}
      <div className="js-lighthouse-badge dark-paper-slip absolute -top-6 -right-7 z-40 rounded-2xl px-4 py-3 rotate-[2deg] opacity-0">
        <PaperClip tone="cobalt" rotate={-10} size="sm" className="-top-4 left-4" />
        <div className="flex items-center gap-3">
          <div className="relative h-11 w-11 shrink-0">
            <svg viewBox="0 0 44 44" className="h-11 w-11 -rotate-90">
              <circle cx="22" cy="22" r="18" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="4" />
              <circle
                cx="22"
                cy="22"
                r="18"
                fill="none"
                stroke="#10D9A0"
                strokeWidth="4"
                strokeLinecap="round"
                strokeDasharray="113.1"
                strokeDashoffset={113.1}
                className="js-lighthouse-ring"
              />
            </svg>
            <span
              ref={lighthouseNumRef}
              className="tabular-nums absolute inset-0 flex items-center justify-center font-mono text-xs font-bold text-white"
            >
              98
            </span>
          </div>
          <div className="leading-tight">
            <p className="text-xs font-extrabold text-white whitespace-nowrap">
              {showcaseBrand.lighthouseScore} Lighthouse
            </p>
            <p className="mt-0.5 text-[10.5px] text-slate-400 whitespace-nowrap font-mono tabular-nums">
              loads in {showcaseBrand.loadTime}
            </p>
          </div>
        </div>
        <div className="dark-ticket-divider mt-2 pt-1.5 flex items-center justify-between gap-3 font-mono text-[9px] text-slate-400 tabular-nums">
          <span>FCP 0.4s</span>
          <span>CLS 0.00</span>
          <span className="text-[#10D9A0] font-bold">A+</span>
        </div>
      </div>
    </div>
  );
};
