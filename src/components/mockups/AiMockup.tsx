import React from 'react';
import { SITE_CONFIG } from '../../config/siteConfig';
import { PaperClip, PaperClipTone } from '../ui/PaperClip';

const CAP_CLIP_TONES: PaperClipTone[] = ['cobalt', 'teal', 'silver', 'brass'];
const CAP_TILTS = ['-rotate-[1.8deg]', 'rotate-[1.8deg]', 'rotate-[1.4deg]', '-rotate-[1.5deg]'];

/**
 * Dark Cinema Luminous AI Neural Orb with precision orbital rings.
 */
export const AiOrb: React.FC<{ className?: string }> = ({ className = '' }) => (
  <div className={`relative flex items-center justify-center ${className}`}>
    <svg viewBox="0 0 120 120" className="h-28 w-28" fill="none">
      <circle
        cx="60"
        cy="60"
        r="54"
        stroke="#60A5FA"
        strokeOpacity="0.3"
        strokeWidth="1.2"
        strokeDasharray="4 5"
      />
      <circle cx="60" cy="60" r="41" stroke="#10D9A0" strokeOpacity="0.4" strokeWidth="1.3" />
      <circle cx="60" cy="6" r="2.8" fill="#60A5FA" />
      <circle cx="101" cy="60" r="2.5" fill="#10D9A0" />
    </svg>
    <div className="absolute flex h-16 w-16 items-center justify-center rounded-full bg-white/10 backdrop-blur-md border border-white/20">
      <div className="ai-orb-core h-11 w-11 rounded-full" />
    </div>
  </div>
);

/**
 * Scene 04 (AI) Dark Obsidian Showcase:
 * - Paperclipped Dark AI Assistant Chat Console
 * - 4 Dark Paperclipped Capability Cards
 * - Glowing 4-node Autonomous Lead Pipeline
 */
export const AiSystemLayer: React.FC = () => {
  const { aiChat, aiFlowSteps, aiCapabilities } = SITE_CONFIG.showcaseBrand;

  return (
    <div className="w-full max-w-[780px] select-none space-y-5 text-white">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-start">
        {/* Dark Paperclipped AI Assistant Chat Window */}
        <div className="js-ai-chat dark-paper-slip relative md:col-span-7 rounded-2xl p-4 -rotate-[0.8deg] opacity-0">
          <PaperClip tone="cobalt" rotate={-9} size="md" className="-top-4 right-5" />
          <div className="flex items-center justify-between border-b border-white/8 pb-2.5">
            <div className="flex items-center gap-2.5">
              <div className="ai-orb-core h-6 w-6 rounded-full" />
              <div>
                <p className="text-xs font-extrabold text-white">Onda AI Assistant</p>
                <p className="text-[10px] text-slate-400">Connected to Orders & Inventory</p>
              </div>
            </div>
            <span className="font-mono text-[10px] font-semibold text-[#10D9A0]">
              Auto-resolve
            </span>
          </div>

          <div className="mt-3 space-y-2.5">
            <div className="js-ai-msg-user flex justify-end">
              <div className="max-w-[85%] rounded-2xl rounded-tr-sm bg-white/8 border border-white/8 px-3.5 py-2 text-[11.5px] leading-relaxed text-slate-200">
                {aiChat.question}
              </div>
            </div>

            <div className="js-ai-msg-bot flex justify-start">
              <div className="max-w-[90%] rounded-2xl rounded-tl-sm bg-gradient-to-br from-[#2575FF] to-[#1758D6] px-3.5 py-2.5 text-[11.5px] leading-relaxed text-white shadow-lg shadow-[#2575FF]/25">
                <p>{aiChat.reply}</p>
                <p className="mt-1.5 font-mono text-[9.5px] text-blue-100">{aiChat.meta}</p>
              </div>
            </div>
          </div>
        </div>

        {/* 4 Dark Paperclipped Capability Cards */}
        <div className="md:col-span-5 grid grid-cols-2 gap-3.5">
          {aiCapabilities.map((cap, idx) => (
            <div
              key={cap.id}
              className={`js-ai-cap-card dark-paper-slip relative rounded-2xl p-3.5 ${CAP_TILTS[idx]} opacity-0`}
            >
              <PaperClip
                tone={CAP_CLIP_TONES[idx]}
                rotate={idx % 2 === 0 ? -10 : 8}
                size="sm"
                className="-top-3.5 right-2.5"
              />
              <p className="font-mono text-[10px] font-bold text-[#60A5FA]">0{idx + 1}</p>
              <p className="mt-1 text-xs font-extrabold leading-snug text-white">{cap.title}</p>
              <p className="mt-1 text-[10px] leading-snug text-slate-400">{cap.detail}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Dark Paperclipped Autonomous Lead Pipeline */}
      <div className="js-ai-flow dark-paper-slip relative rounded-2xl p-4 rotate-[0.5deg] opacity-0">
        <PaperClip tone="silver" rotate={6} size="sm" className="-top-3.5 left-6" />
        <div className="mb-3 flex items-center justify-between pl-7">
          <span className="text-[11.5px] font-extrabold text-white">
            Autonomous Lead Pipeline
          </span>
          <span className="font-mono text-[10px] text-slate-400">Zero manual handoffs</span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 relative">
          {aiFlowSteps.map((step, idx) => (
            <div key={step.id} className="js-flow-node relative flex items-center">
              <div className="w-full rounded-xl border border-white/10 bg-[#0B0D13] p-2.5">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[9.5px] font-bold text-[#60A5FA]">
                    Step 0{idx + 1}
                  </span>
                  <span className="font-mono text-[9px] text-[#10D9A0]">
                    {idx === 3 ? 'Sent' : 'Auto'}
                  </span>
                </div>
                <p className="mt-1 text-[11px] font-extrabold text-white">{step.title}</p>
                <p className="mt-0.5 text-[9.5px] text-slate-400">{step.sub}</p>
              </div>

              {idx < aiFlowSteps.length - 1 && (
                <div className="js-flow-arrow hidden sm:flex absolute -right-3 z-10 h-5 w-5 items-center justify-center rounded-full bg-[#2575FF] text-white shadow-md">
                  <svg viewBox="0 0 16 16" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="2.2">
                    <path d="M3 8h10M9.5 4.5 13 8l-3.5 3.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
