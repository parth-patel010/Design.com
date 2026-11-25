import React from 'react';
import { PaperClip } from '../ui/PaperClip';

/**
 * Scene 00: Realistic Top-Down Dark Walnut Creative Desk.
 * Inspired by tactile physical studio filmmaking:
 * - Matte-black research iPad on left with hand-drawn red marker circles around winning hooks
 * - Realistic ceramic espresso cup & saucer resting on the wood tabletop
 * - 3 pastel physical sticky notes (yellow, pink, blue) with animated red strikethroughs
 *   and a hand-drawn green circle + checkmark on the winning concept
 * - Ivory printed blueprint sheet fastened with a realistic metallic PaperClip,
 *   a matte-black studio pencil, and animated yellow highlighter sweeps
 */
interface CreativeDeskSceneProps {
  stageScale: number;
}

export const CreativeDeskScene: React.FC<CreativeDeskSceneProps> = ({ stageScale }) => {
  return (
    <div className="js-desk-scene walnut-desk-surface absolute inset-0 z-25 flex items-center justify-center overflow-hidden select-none">
      {/* Dynamic viewport scaler so all physical props fit cleanly at t=0 */}
      <div
        style={{ transform: `scale(${stageScale})` }}
        className="flex items-center justify-center origin-center"
      >
        {/* Camera wrapper that gently pans & zooms across the desk during Scene 00 */}
        <div className="js-desk-camera relative h-[700px] w-[1240px] shrink-0 will-change-transform">
        {/* 1. REALISTIC MATTE-BLACK TABLET (Left side of desk) */}
        <div className="js-desk-tablet absolute left-[46px] top-[96px] w-[420px] rounded-[28px] bg-[#141518] p-[11px] dark-device-shadow border border-white/10">
          <div className="relative overflow-hidden rounded-[18px] bg-[#F3F4F6] p-3.5 text-slate-900">
            {/* Tablet Header Bar */}
            <div className="flex items-center justify-between gap-2 border-b border-slate-200 pb-2.5">
              <span className="text-xs font-extrabold tracking-tight text-slate-900">
                Brand Audit
              </span>
              <div className="flex-1 rounded-full bg-slate-200/80 px-2.5 py-1 text-[9.5px] text-slate-500">
                onda · d2c coffee gear
              </div>
              <span className="rounded-full border border-slate-300 bg-white px-2 py-0.5 text-[8.5px] font-semibold text-slate-600">
                Live
              </span>
            </div>

            {/* 6 Competitor / Concept Audit Cards */}
            <div className="relative mt-3 grid grid-cols-3 gap-2">
              {[
                { title: 'Slow Template', days: 'Bounce 68%', bg: 'from-stone-200 to-stone-300', win: false },
                { title: '1.2s Store + Cart', days: 'Conv 4.9%', bg: 'from-[#DCE8FF] to-[#BFD7FF]', win: true },
                { title: 'No Mobile App', days: 'Retain 18%', bg: 'from-slate-200 to-slate-300', win: false },
                { title: 'Manual Orders', days: '14h / wk', bg: 'from-amber-100 to-amber-200', win: false },
                { title: 'Web + App + AI', days: '3.2x LTV', bg: 'from-[#D2F6EC] to-[#A7EFE0]', win: true },
                { title: 'Untracked Ads', days: 'ROAS 1.4x', bg: 'from-rose-100 to-rose-200', win: false },
              ].map((card, i) => (
                <div key={card.title} className="relative rounded-xl bg-white p-1.5 shadow-2xs border border-slate-200/70">
                  <div
                    className={`flex h-20 flex-col items-center justify-center rounded-lg bg-gradient-to-br ${card.bg} p-2 text-center`}
                  >
                    <span className="font-mono text-[8px] font-bold text-slate-500">
                      0{i + 1}
                    </span>
                    <p className="mt-0.5 text-[10px] font-extrabold leading-tight text-slate-900">
                      {card.title}
                    </p>
                  </div>
                  <div className="mt-1.5 flex items-center justify-between px-0.5 text-[8.5px] font-mono text-slate-500">
                    <span className={card.win ? 'text-emerald-600 font-bold' : ''}>
                      {card.days}
                    </span>
                  </div>
                </div>
              ))}

              {/* Hand-drawn Red Marker Circles animating around the 2 winning concepts */}
              <svg
                viewBox="0 0 380 220"
                className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
                fill="none"
              >
                <path
                  className="js-desk-red-circle"
                  d="M188 -4 C248 -8, 266 28, 262 66 C258 104, 212 114, 166 108 C122 102, 114 58, 124 22 C132 -4, 166 -8, 198 -2"
                  stroke="#EF4444"
                  strokeWidth="3.2"
                  strokeLinecap="round"
                />
                <path
                  className="js-desk-red-circle"
                  d="M192 104 C250 100, 266 138, 262 178 C258 214, 210 224, 164 218 C120 212, 112 168, 124 130 C134 102, 168 100, 200 106"
                  stroke="#EF4444"
                  strokeWidth="3.2"
                  strokeLinecap="round"
                />
              </svg>
            </div>
          </div>
        </div>

        {/* 2. REALISTIC TOP-DOWN CERAMIC ESPRESSO CUP & SAUCER (Bottom-left on wood) */}
        <div className="js-desk-coffee pointer-events-none absolute left-[352px] top-[466px] h-[146px] w-[146px]">
          <svg viewBox="0 0 160 160" className="h-full w-full drop-shadow-[0_22px_24px_rgba(0,0,0,0.72)]" fill="none">
            <defs>
              <radialGradient id="saucerGrad" cx="44%" cy="38%" r="60%">
                <stop offset="0%" stopColor="#ECEAE4" />
                <stop offset="68%" stopColor="#D8D4CA" />
                <stop offset="100%" stopColor="#B8B3A7" />
              </radialGradient>
              <radialGradient id="cupRim" cx="40%" cy="35%" r="65%">
                <stop offset="0%" stopColor="#F8F7F4" />
                <stop offset="100%" stopColor="#D6D2C9" />
              </radialGradient>
              <radialGradient id="espressoCrema" cx="45%" cy="42%" r="55%">
                <stop offset="0%" stopColor="#3B2518" />
                <stop offset="72%" stopColor="#26160D" />
                <stop offset="100%" stopColor="#1B0F08" />
              </radialGradient>
            </defs>
            {/* Outer porcelain saucer */}
            <circle cx="80" cy="80" r="68" fill="url(#saucerGrad)" />
            <circle cx="80" cy="80" r="46" stroke="#C5C0B5" strokeWidth="1.4" />
            {/* Cup handle */}
            <path d="M114 70 C128 69, 131 89, 114 90" stroke="#E2DFD7" strokeWidth="7" strokeLinecap="round" />
            {/* Cup outer body */}
            <circle cx="80" cy="80" r="39" fill="url(#cupRim)" filter="drop-shadow(0 6px 8px rgba(0,0,0,0.35))" />
            {/* Rich dark espresso */}
            <circle cx="80" cy="80" r="31" fill="url(#espressoCrema)" />
            {/* Subtle crema gloss arc */}
            <path d="M58 67 C66 56, 82 54, 94 59" stroke="#C69C6D" strokeOpacity="0.32" strokeWidth="2.4" strokeLinecap="round" />
          </svg>
        </div>

        {/* 3. PHYSICAL PASTEL STICKY NOTES ON WOOD DESK (Center) */}
        {/* Yellow Sticky Note (Crossed out with red marker) */}
        <div className="js-sticky-yellow desk-sticky-shadow absolute left-[510px] top-[98px] h-[164px] w-[164px] -rotate-[3.5deg] bg-gradient-to-br from-[#FBE07A] to-[#EAD068] p-4 text-slate-900">
          <p className="text-[15px] font-extrabold leading-snug tracking-tight">
            Generic website with 5 separate agencies?
          </p>
          <svg viewBox="0 0 160 90" className="pointer-events-none absolute inset-x-2 top-8 h-20 w-[148px]" fill="none">
            <path
              className="js-sticky-strike"
              d="M6 26 C46 29, 104 34, 150 38"
              stroke="#EF4444"
              strokeWidth="4.2"
              strokeLinecap="round"
            />
          </svg>
        </div>

        {/* Blush Pink Sticky Note (Crossed out with red marker) */}
        <div className="js-sticky-pink desk-sticky-shadow absolute left-[698px] top-[86px] h-[160px] w-[160px] rotate-[2.5deg] bg-gradient-to-br from-[#F7D1DB] to-[#E5BAC6] p-4 text-slate-900">
          <p className="text-[15px] font-extrabold leading-snug tracking-tight">
            Manual spreadsheets & slow handoffs.
          </p>
          <svg viewBox="0 0 160 90" className="pointer-events-none absolute inset-x-2 top-8 h-20 w-[144px]" fill="none">
            <path
              className="js-sticky-strike"
              d="M6 34 C54 27, 102 22, 146 18"
              stroke="#EF4444"
              strokeWidth="4.2"
              strokeLinecap="round"
            />
          </svg>
        </div>

        {/* Ice Blue Winning Sticky Note (Circled in bright green marker + checkmark!) */}
        <div className="js-sticky-blue desk-sticky-shadow absolute left-[590px] top-[312px] h-[176px] w-[176px] -rotate-[2deg] bg-gradient-to-br from-[#DEF1FE] to-[#CBE5F9] p-4 text-slate-900">
          <p className="text-[16px] font-extrabold leading-snug tracking-tight">
            One connected machine: Web, App, Software, AI & Growth.
          </p>
          <svg viewBox="0 0 176 176" className="pointer-events-none absolute inset-0 h-full w-full" fill="none">
            <path
              className="js-sticky-green"
              d="M94 20 C142 18, 162 56, 156 104 C150 150, 106 164, 62 156 C20 148, 14 100, 26 56 C36 22, 74 14, 114 26"
              stroke="#22C55E"
              strokeWidth="4"
              strokeLinecap="round"
            />
            <path
              className="js-sticky-green"
              d="M118 134 L132 148 L156 116"
              stroke="#22C55E"
              strokeWidth="4.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>

        {/* Small Note Card tucked near tablet */}
        <div className="js-sticky-mini desk-sticky-shadow absolute left-[436px] top-[396px] w-[132px] rotate-[4deg] bg-[#F6DC78] px-3 py-2.5 text-slate-900">
          <p className="text-[11px] font-extrabold leading-snug">
            Load in 1.2s.
            <br />
            Sync in real-time.
          </p>
        </div>

        {/* 4. REALISTIC IVORY PRINTED BLUEPRINT SHEET WITH METALLIC PAPERCLIP (Right side of desk) */}
        <div className="js-desk-sheet desk-paper-sheet relative left-[846px] top-[56px] w-[340px] rotate-[1.4deg] rounded-[3px] px-7 py-8 text-slate-900">
          {/* Realistic brushed silver PaperClip holding a mini corner tag on the paper! */}
          <PaperClip tone="silver" rotate={-10} size="md" className="-top-5 right-8" />
          <div className="absolute -top-2 right-14 rounded-sm bg-[#1F6BFF] px-2 py-0.5 font-mono text-[8.5px] font-bold text-white shadow-sm -rotate-[2deg]">
            REV 03 · APPROVED
          </div>

          <p className="font-mono text-[9.5px] tracking-widest text-slate-500">
            ONDA ROASTERS · FULL-STACK BUILD · DRAFT 3
          </p>
          <h3 className="mt-2 font-mono text-2xl font-extrabold tracking-tight text-slate-900">
            BUILD SPEC 01
          </h3>
          <p className="mt-0.5 font-mono text-[10px] tracking-wider text-slate-500">
            ONE TEAM — SKETCH TO SCALE
          </p>

          <div className="mt-7 space-y-5 font-mono text-[11.5px] leading-relaxed">
            {[
              { tag: 'WEB', text: '98 Lighthouse storefront with instant cart & checkout.' },
              { tag: 'MOBILE', text: 'Native iOS + Android apps with live push sync.' },
              { tag: 'SYSTEM', text: 'Unified ops dashboard, REST API & live inventory.' },
              { tag: 'AI OPS', text: 'Autonomous support assistant & CRM lead router.' },
              { tag: 'GROWTH', text: 'SEO #1, paid A/B testing & retention loops.' },
            ].map((row) => (
              <div key={row.tag} className="grid grid-cols-12 gap-2 items-start">
                <span className="col-span-3 pt-0.5 text-[9.5px] font-bold text-slate-500">
                  {row.tag}
                </span>
                <div className="col-span-9 relative">
                  {/* Animated yellow highlighter stroke sweeping behind text */}
                  <span className="js-sheet-highlight pointer-events-none absolute inset-x-[-3px] inset-y-[1px] origin-left rounded-[2px] bg-[#FDE047]/80" />
                  <span className="relative z-10 font-semibold text-slate-900">
                    {row.text}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 5. REALISTIC MATTE-BLACK STUDIO PENCIL RESTING BELOW THE PAPER */}
        <div className="js-desk-pencil pointer-events-none absolute left-[760px] top-[562px] w-[224px] -rotate-[12deg] drop-shadow-[0_12px_10px_rgba(0,0,0,0.68)]">
          <svg viewBox="0 0 240 20" className="h-5 w-full" fill="none">
            <defs>
              <linearGradient id="pencilBody" x1="0" y1="0" x2="0" y2="20" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#3B3F46" />
                <stop offset="45%" stopColor="#1C1F24" />
                <stop offset="100%" stopColor="#0E1013" />
              </linearGradient>
            </defs>
            {/* Eraser ferrule */}
            <rect x="4" y="4" width="14" height="12" rx="3" fill="#2A2D33" />
            <rect x="18" y="4" width="6" height="12" fill="#64748B" />
            {/* Matte charcoal pencil shaft */}
            <rect x="24" y="4" width="182" height="12" fill="url(#pencilBody)" />
            <line x1="24" y1="7" x2="206" y2="7" stroke="rgba(255,255,255,0.14)" strokeWidth="1.2" />
            {/* Wood cone & graphite tip */}
            <polygon points="206,4 234,10 206,16" fill="#B89B78" />
            <polygon points="224,7.8 236,10 224,12.2" fill="#111318" />
          </svg>
        </div>
        </div>
      </div>
    </div>
  );
};
