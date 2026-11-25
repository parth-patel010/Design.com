import React from 'react';
import { SITE_CONFIG } from '../../config/siteConfig';
import { PaperClip } from '../ui/PaperClip';

/**
 * Pure HTML/CSS/SVG Dark Titanium Smartphone Mockup for "Onda".
 * - Horizontal 4-screen swipeable track:
 *   1) Onboarding  2) Home Feed  3) Live Order Sync  4) Sponsored Reels Ad (Scene 05 Tested.)
 * - Glossy dark in-screen Push Notification banner
 * - Zero-overlap external dark paperclipped iOS & Android cards positioned completely
 *   outside the right bezel (left-[calc(100%+24px)], top-[132px], z-40).
 */
export const PhoneMockup: React.FC = () => {
  const { showcaseBrand } = SITE_CONFIG;

  return (
    <div className="relative mx-auto w-[264px] select-none">
      {/* Side Hardware Buttons */}
      <span className="pointer-events-none absolute -left-[3px] top-24 h-8 w-[3px] rounded-l bg-slate-600" />
      <span className="pointer-events-none absolute -left-[3px] top-36 h-11 w-[3px] rounded-l bg-slate-600" />
      <span className="pointer-events-none absolute -right-[3px] top-32 h-14 w-[3px] rounded-r bg-slate-600" />

      {/* Titanium Obsidian Bezel */}
      <div className="relative z-10 rounded-[44px] bg-gradient-to-b from-[#454A54] via-[#1C1F26] to-[#2B2F38] p-[5px] dark-device-shadow">
        <div className="relative rounded-[39px] bg-[#050608] p-[4px]">
          {/* Dynamic Island */}
          <div className="pointer-events-none absolute top-3 left-1/2 z-30 flex h-5 w-[84px] -translate-x-1/2 items-center justify-end rounded-full bg-black px-2 ring-1 ring-white/5">
            <span className="h-2 w-2 rounded-full bg-slate-800" />
          </div>

          {/* Dark OLED Screen Viewport */}
          <div className="relative h-[476px] w-full overflow-hidden rounded-[34px] bg-[#0B0D13] text-white">
            {/* Subtle Glass Corner Reflection */}
            <div className="pointer-events-none absolute -top-20 -left-20 z-30 h-48 w-48 rounded-full bg-gradient-to-br from-white/12 to-transparent blur-xl" />

            {/* Status bar */}
            <div className="flex items-center justify-between px-5 pt-2.5 pb-1 text-[10px] font-semibold text-slate-200">
              <span className="font-mono tabular-nums">9:41</span>
              <div className="flex items-center gap-1.5">
                <svg viewBox="0 0 16 12" className="h-2.5 w-3.5 text-slate-200" fill="currentColor">
                  <rect x="1" y="7" width="2.5" height="4" rx="0.6" />
                  <rect x="5" y="5" width="2.5" height="6" rx="0.6" />
                  <rect x="9" y="2.5" width="2.5" height="8.5" rx="0.6" />
                  <rect x="13" y="0.5" width="2.5" height="10.5" rx="0.6" />
                </svg>
                <span className="flex h-2.5 w-4 items-center rounded-[3px] border border-slate-300 p-[1px]">
                  <span className="h-full w-full rounded-[1px] bg-white" />
                </span>
              </div>
            </div>

            {/* Dark Glossy Push Notification Banner */}
            <div className="js-push-notif absolute top-10 left-2.5 right-2.5 z-20 rounded-2xl border border-white/12 bg-[#161923]/95 p-2.5 shadow-[0_14px_30px_-6px_rgba(0,0,0,0.85)] backdrop-blur-xl opacity-0">
              <div className="flex items-start gap-2.5">
                <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#2575FF] to-[#10D9A0] text-[10.5px] font-extrabold text-white">
                  O
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold text-white">Onda App</span>
                    <span className="font-mono text-[9px] text-slate-400">now</span>
                  </div>
                  <p className="mt-0.5 text-[10px] leading-snug text-slate-300">
                    Order #4821 shipped · Arriving tomorrow 10:00 AM
                  </p>
                </div>
              </div>
            </div>

            {/* Horizontal 4-Screen Track (w-[400%]: 0 -> -25% -> -50% -> -75%) */}
            <div className="js-phone-track flex h-[440px] w-[400%]">
              {/* SCREEN 1: Dark Onboarding */}
              <div className="flex w-1/4 shrink-0 flex-col justify-between p-5 pt-11">
                <div className="flex flex-col items-center text-center">
                  <div className="mb-5 flex h-24 w-24 items-center justify-center rounded-[26px] bg-gradient-to-br from-[#1B2233] to-[#10131C] border border-white/10 shadow-inner">
                    <svg viewBox="0 0 64 64" className="h-14 w-14" fill="none">
                      <path
                        d="M16 18 H48 L39 44 H25 L16 18 Z"
                        fill="#2575FF"
                        fillOpacity="0.22"
                        stroke="#60A5FA"
                        strokeWidth="2.4"
                        strokeLinejoin="round"
                      />
                      <path d="M22 44 H42" stroke="#F8FAFC" strokeWidth="3" strokeLinecap="round" />
                      <path d="M28 11 C27 7 31 6 30 3" stroke="#10D9A0" strokeWidth="2" strokeLinecap="round" />
                      <path d="M36 12 C35 8 39 7 38 4" stroke="#60A5FA" strokeWidth="2" strokeLinecap="round" />
                    </svg>
                  </div>
                  <p className="font-mono text-[10px] font-semibold text-[#60A5FA]">
                    {showcaseBrand.name} Mobile
                  </p>
                  <h4 className="mt-1.5 text-lg font-extrabold tracking-tight text-white">
                    Brew better at home.
                  </h4>
                  <p className="mt-2 text-[11px] leading-relaxed text-slate-400">
                    Guided pour-over timers, auto-roast refills, and 1-tap reordering.
                  </p>
                </div>

                <div className="space-y-3">
                  <div className="flex justify-center gap-1.5">
                    <span className="h-1.5 w-6 rounded-full bg-[#2575FF]" />
                    <span className="h-1.5 w-1.5 rounded-full bg-white/20" />
                    <span className="h-1.5 w-1.5 rounded-full bg-white/20" />
                  </div>
                  <div className="w-full rounded-xl bg-[#2575FF] py-2.5 text-center text-xs font-semibold text-white shadow-md shadow-[#2575FF]/30">
                    Get Started
                  </div>
                </div>
              </div>

              {/* SCREEN 2: Dark Home Feed */}
              <div className="flex w-1/4 shrink-0 flex-col justify-between p-4 pt-16">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-[10px] text-slate-400">Good morning, Maya</p>
                      <h4 className="text-sm font-extrabold tracking-tight text-white">
                        Morning Ritual
                      </h4>
                    </div>
                    <div className="flex h-7 w-7 items-center justify-center rounded-full bg-[#2575FF]/20 text-[10px] font-bold text-[#60A5FA]">
                      ML
                    </div>
                  </div>

                  <div className="rounded-2xl bg-gradient-to-br from-[#2575FF] to-[#134FD4] p-3.5 text-white shadow-lg shadow-[#2575FF]/25">
                    <p className="font-mono text-[9px] text-blue-100">Fresh Roaster Drop</p>
                    <p className="mt-0.5 text-xs font-bold">Ethiopia Washed Roast</p>
                    <div className="mt-2.5 flex items-center justify-between">
                      <span className="font-mono text-[11px] font-semibold tabular-nums">
                        $24 / bag
                      </span>
                      <span className="rounded-lg bg-white px-2.5 py-1 text-[10px] font-bold text-[#1F6BFF]">
                        Quick Add
                      </span>
                    </div>
                  </div>

                  <div className="space-y-2">
                    {showcaseBrand.products.slice(0, 2).map((p) => (
                      <div
                        key={p.id}
                        className="flex items-center justify-between rounded-xl border border-white/8 bg-[#141720] p-2.5"
                      >
                        <div>
                          <p className="text-[11px] font-semibold text-white">{p.name}</p>
                          <p className="text-[9.5px] text-slate-400">{p.category}</p>
                        </div>
                        <span className="font-mono text-[11px] font-bold text-slate-200 tabular-nums">
                          ${p.price}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex items-center justify-around border-t border-white/8 pt-2.5 text-[9.5px] font-medium text-slate-500">
                  <span className="font-bold text-[#60A5FA]">Home</span>
                  <span>Brew</span>
                  <span>Orders</span>
                  <span>Profile</span>
                </div>
              </div>

              {/* SCREEN 3: Dark Live Order Sync */}
              <div className="flex w-1/4 shrink-0 flex-col justify-between p-4 pt-16">
                <div className="space-y-3">
                  <p className="font-mono text-[10px] font-semibold text-[#10D9A0]">Live Synced</p>
                  <h4 className="text-sm font-extrabold tracking-tight text-white">Order #4821</h4>

                  <div className="rounded-2xl border border-white/8 bg-[#141720] p-3 space-y-2.5">
                    <div className="flex items-center justify-between text-[10.5px]">
                      <span className="font-semibold text-slate-100">Stagg Matte Kettle</span>
                      <span className="font-mono font-bold text-white tabular-nums">$145</span>
                    </div>
                    <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                      <div className="h-full w-3/4 rounded-full bg-gradient-to-r from-[#2575FF] to-[#10D9A0]" />
                    </div>
                    <div className="flex justify-between text-[9.5px] text-slate-400">
                      <span>Packed</span>
                      <span className="font-semibold text-[#60A5FA]">In Transit</span>
                      <span>Delivered</span>
                    </div>
                  </div>

                  <div className="rounded-2xl border border-[#10D9A0]/25 bg-[#0D1A18] p-3 text-white">
                    <p className="text-[9.5px] text-slate-400">Subscription Active</p>
                    <p className="mt-0.5 text-xs font-semibold">2 bags every 14 days</p>
                    <p className="mt-1 font-mono text-[9.5px] text-[#10D9A0]">
                      Synced with web & warehouse
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-around border-t border-white/8 pt-2.5 text-[9.5px] font-medium text-slate-500">
                  <span>Home</span>
                  <span>Brew</span>
                  <span className="font-bold text-[#60A5FA]">Orders</span>
                  <span>Profile</span>
                </div>
              </div>

              {/* SCREEN 4: Live Sponsored Reels Ad (Shown in Scene 05 Tested.) */}
              <div className="relative flex w-1/4 shrink-0 flex-col justify-between bg-gradient-to-b from-[#161B29] via-[#0F131E] to-[#080A0F] p-4 pt-10">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-extrabold tracking-tight text-white">Reels</span>
                  <span className="font-mono text-[9px] text-[#10D9A0]">AD B · LIVE</span>
                </div>

                {/* Center Product Studio Visual */}
                <div className="my-auto flex flex-col items-center text-center">
                  <svg viewBox="0 0 180 130" className="h-32 w-40" fill="none">
                    <defs>
                      <radialGradient id="reelGlow" cx="50%" cy="55%" r="50%">
                        <stop offset="0%" stopColor="#10D9A0" stopOpacity="0.28" />
                        <stop offset="100%" stopColor="#10D9A0" stopOpacity="0" />
                      </radialGradient>
                    </defs>
                    <ellipse cx="90" cy="70" rx="70" ry="48" fill="url(#reelGlow)" />
                    <path d="M62 88 C40 86, 30 66, 22 42 C20 37, 24 34, 28 38 C36 56, 46 72, 64 76" stroke="#94A3B8" strokeWidth="6" strokeLinecap="round" />
                    <path d="M60 40 H120 L126 98 C126 102 122 106 116 106 H64 C58 106 54 102 54 98 L60 40 Z" fill="#1E293B" stroke="rgba(255,255,255,0.22)" />
                    <circle cx="90" cy="29" r="5.5" fill="#10D9A0" />
                    <path d="M121 48 H140 C146 48 148 53 146 60 L138 90 C136 95 132 97 125 97" stroke="#94A3B8" strokeWidth="6" strokeLinecap="round" />
                  </svg>
                  <p className="mt-2 rounded-lg bg-black/55 px-3 py-1 text-[11px] font-bold text-white backdrop-blur-sm">
                    1 precision kettle.
                    <br />4 barista recipes.
                  </p>
                </div>

                {/* Right-side social engagement stack */}
                <div className="absolute right-3 bottom-24 flex flex-col items-center gap-3 text-[9px] font-mono text-white/90">
                  <div className="flex flex-col items-center">
                    <span className="text-rose-500 text-sm">♥</span>
                    <span>24.8K</span>
                  </div>
                  <div className="flex flex-col items-center">
                    <span className="text-xs">💬</span>
                    <span>318</span>
                  </div>
                  <div className="flex flex-col items-center">
                    <span className="text-xs">↗</span>
                    <span>1.1K</span>
                  </div>
                </div>

                {/* Sponsored Bottom Bar + Shop Now */}
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <span className="flex h-5 w-5 items-center justify-center rounded-full bg-white text-[9px] font-extrabold text-slate-950">
                      O
                    </span>
                    <span className="text-[10px] font-bold text-white">onda.store</span>
                    <span className="text-[9px] text-slate-400">Sponsored</span>
                  </div>
                  <div className="flex items-center justify-between rounded-xl bg-white/12 px-3 py-2 text-[10px] font-semibold text-white backdrop-blur-md border border-white/12">
                    <span>Shop now</span>
                    <span>›</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/*
        FIXED External Dark Paperclipped iOS & Android Cards:
        Rendered AFTER device shell at z-40 and completely outside the right bezel
        so they NEVER overlap the phone or hide behind the push notification.
      */}
      <div className="js-platform-badges pointer-events-none absolute left-[calc(100%+24px)] top-[132px] z-40 flex flex-col gap-5 w-[162px]">
        {/* iOS Dark Paperclipped Card */}
        <div className="js-badge-ios dark-paper-slip relative rounded-2xl px-3.5 py-3 -rotate-[2.4deg] opacity-0">
          <PaperClip tone="cobalt" rotate={-8} size="sm" className="-top-3.5 right-3" />
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-white text-slate-950 shadow-xs">
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor">
                <path d="M16.365 1.43c0 1.14-.493 2.27-1.177 3.08-.744.9-1.99 1.57-2.987 1.57-.12 0-.23-.02-.3-.03-.01-.06-.04-.22-.04-.39 0-1.15.572-2.27 1.206-2.98.804-.94 2.142-1.64 3.248-1.68.03.13.05.28.05.43zm4.565 15.71c-.03.07-.463 1.58-1.518 3.12-.945 1.34-1.94 2.71-3.43 2.71-1.517 0-1.9-.88-3.63-.88-1.698 0-2.302.91-3.67.91-1.377 0-2.332-1.26-3.428-2.8-1.287-1.82-2.323-4.63-2.323-7.28 0-4.28 2.797-6.55 5.552-6.55 1.448 0 2.675.95 3.6.95.865 0 2.222-1.01 3.902-1.01.613 0 2.886.06 4.374 2.19-.13.09-2.383 1.37-2.383 4.19 0 3.26 2.854 4.42 2.955 4.45z" />
              </svg>
            </div>
            <div className="leading-tight">
              <p className="text-xs font-extrabold text-white">iOS Native</p>
              <p className="font-mono text-[9.5px] text-slate-400">SwiftUI · 60fps</p>
            </div>
          </div>
          <div className="dark-ticket-divider mt-2.5 pt-2 flex items-center justify-between text-[9.5px]">
            <span className="font-medium text-slate-400">App Store</span>
            <span className="font-mono font-bold text-[#60A5FA] tabular-nums">4.9 ★</span>
          </div>
        </div>

        {/* Android Dark Paperclipped Card */}
        <div className="js-badge-android dark-paper-slip relative rounded-2xl px-3.5 py-3 rotate-[2.2deg] opacity-0">
          <PaperClip tone="teal" rotate={7} size="sm" className="-top-3.5 right-3" />
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#10D9A0]/15 text-[#10D9A0] border border-[#10D9A0]/30">
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor">
                <path d="M17.523 15.341a.78.78 0 0 1-.78-.78c0-.43.35-.78.78-.78s.78.35.78.78a.78.78 0 0 1-.78.78m-11.046 0a.78.78 0 0 1-.78-.78c0-.43.35-.78.78-.78s.78.35.78.78a.78.78 0 0 1-.78.78M17.9 10.22l1.64-2.84a.34.34 0 0 0-.12-.47.34.34 0 0 0-.47.12l-1.66 2.88a10.2 10.2 0 0 0-10.58 0L5.05 7.03a.34.34 0 0 0-.47-.12.34.34 0 0 0-.12.47l1.64 2.84C3.42 11.67 1.65 14.37 1.5 17.5h21c-.15-3.13-1.92-5.83-4.6-7.28" />
              </svg>
            </div>
            <div className="leading-tight">
              <p className="text-xs font-extrabold text-white">Android</p>
              <p className="font-mono text-[9.5px] text-slate-400">Kotlin · Material</p>
            </div>
          </div>
          <div className="dark-ticket-divider mt-2.5 pt-2 flex items-center justify-between text-[9.5px]">
            <span className="font-medium text-slate-400">Play Store</span>
            <span className="font-mono font-bold text-[#10D9A0] tabular-nums">Live Sync</span>
          </div>
        </div>
      </div>
    </div>
  );
};
