import React, { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SITE_CONFIG } from '../config/siteConfig';
import { CreativeDeskScene } from './scenes/CreativeDeskScene';
import { BrowserMockup } from './mockups/BrowserMockup';
import { PhoneMockup } from './mockups/PhoneMockup';
import { DashboardMockup, SystemConnectorOverlay } from './mockups/DashboardMockup';
import { AiOrb, AiSystemLayer } from './mockups/AiMockup';
import { MarketingEcosystem } from './mockups/MarketingMockup';

gsap.registerPlugin(ScrollTrigger);

interface ScrollStoryStageProps {
  onRegisterScrollTrigger?: (st: ScrollTrigger | null) => void;
  onJumpToChapter?: (chapterId: string) => void;
}

/**
 * Full-Screen Dark Cinematic Scroll-Scrubbed Stage (100vw x 100vh).
 * Flows seamlessly from a realistic top-down Dark Walnut Creative Desk
 * (with camera zoom/pan across tablet, sticky notes, coffee cup, paperclipped spec sheet & highlighter)
 * into a deep obsidian cinema studio showcasing Website, Mobile Softbox Rig,
 * Software Command Engine, AI Core, Ads Manager A/B Growth, and Results finale.
 */
export const ScrollStoryStage: React.FC<ScrollStoryStageProps> = ({
  onRegisterScrollTrigger,
  onJumpToChapter,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const parallaxLayerRef = useRef<HTMLDivElement>(null);

  const [activeChapterId, setActiveChapterId] = useState<string>('desk');
  const lastChapterRef = useRef<string>('desk');

  // Direct DOM refs for 60fps scrubbed numbers (zero React re-renders during scroll)
  const lighthouseNumRef = useRef<HTMLSpanElement>(null!);
  const leadsNumRef = useRef<HTMLSpanElement>(null!);
  const statRefs = useRef<(HTMLSpanElement | null)[]>([]);

  // Dynamically fit the 1240x700 stage canvas to fill 100% of any viewport cleanly
  const [stageScale, setStageScale] = useState<number>(() => {
    if (typeof window === 'undefined') return 1;
    return Math.min(window.innerWidth / 1220, window.innerHeight / 690);
  });

  useEffect(() => {
    const updateScale = () => {
      const s = Math.min(window.innerWidth / 1220, window.innerHeight / 690);
      setStageScale(s);
    };
    updateScale();
    window.addEventListener('resize', updateScale, { passive: true });
    return () => window.removeEventListener('resize', updateScale);
  }, []);

  const handlePillClick = useCallback(
    (id: string) => {
      if (onJumpToChapter) {
        onJumpToChapter(id);
      } else {
        const chapter = SITE_CONFIG.chapters.find((c) => c.id === id);
        if (!chapter) return;
        const st = ScrollTrigger.getById('story-stage-trigger');
        if (st) {
          const targetY = st.start + (st.end - st.start) * chapter.timelineProgress;
          window.scrollTo({ top: targetY, behavior: 'smooth' });
        }
      }
    },
    [onJumpToChapter]
  );

  useEffect(() => {
    const container = containerRef.current;
    const stage = stageRef.current;
    if (!container || !stage) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const ctx = gsap.context(() => {
      // Prepare SVG paths for live drawing animations
      const preparePaths = (selector: string) => {
        const list = gsap.utils.toArray<SVGGeometryElement>(selector);
        list.forEach((el) => {
          const len = typeof el.getTotalLength === 'function' ? el.getTotalLength() : 400;
          gsap.set(el, { strokeDasharray: len, strokeDashoffset: len });
        });
        return list;
      };

      const redCircles = preparePaths('.js-desk-red-circle');
      const stickyStrikes = preparePaths('.js-sticky-strike');
      const stickyGreen = preparePaths('.js-sticky-green');
      const wirePaths = preparePaths('.js-wire-path');
      const connLines = preparePaths('.js-conn-line');

      // Initial states: Scene 00 Creative Desk visible at t = 0
      gsap.set('.js-desk-scene', { opacity: 1, scale: 1 });
      gsap.set('.js-desk-camera', { x: 0, y: 0, scale: 1 });
      gsap.set('.js-sheet-highlight', { scaleX: 0 });
      gsap.set('.js-scene-caption', { opacity: 0, y: 16 });
      gsap.set('#caption-desk', { opacity: 1, y: 0 });

      // Dark studio actors start hidden beneath/behind the desk
      gsap.set('#actor-browser', {
        x: 0,
        y: 30,
        scale: 0.92,
        rotateX: 4,
        rotateY: 0,
        opacity: 0,
        filter: 'blur(0px)',
      });
      gsap.set('.js-browser-chrome', { opacity: 0.25 });
      gsap.set('.js-lighthouse-badge', { opacity: 0, y: 18 });
      gsap.set('.js-cart-drawer', { xPercent: 105, opacity: 0 });
      gsap.set('.js-push-notif', { y: -64, opacity: 0 });
      gsap.set(['.js-web-header', '.js-web-hero', '.js-web-grid', '.js-web-footer'], {
        opacity: 0,
        y: 14,
      });
      gsap.set('#actor-cursor', { x: -240, y: -110, opacity: 0, scale: 1 });
      gsap.set('.js-cursor-ripple', { scale: 0.2, opacity: 0 });
      gsap.set('#actor-phone', { x: 520, y: 0, scale: 1.02, rotateY: -12, opacity: 0 });
      gsap.set(['.js-softbox-left', '.js-softbox-right'], { opacity: 0, y: 24 });
      gsap.set('#actor-dashboard', { x: 200, y: 40, scale: 0.92, opacity: 0 });
      gsap.set('#actor-orb', { x: 0, y: -235, scale: 0, opacity: 0 });
      gsap.set('#actor-ai-layer', { x: 0, y: 46, scale: 1.08, opacity: 0 });
      gsap.set('.js-sys-node', { opacity: 0, scale: 0.84, y: 12 });
      gsap.set('#actor-results-finale', { opacity: 0, y: 24 });
      gsap.set('.js-result-col', { opacity: 0, y: 20 });

      // Scrubbed counters
      const counters = {
        lighthouse: 0,
        leads: SITE_CONFIG.showcaseBrand.marketing.leadsStart,
        stat0: 0,
        stat1: 0,
        stat2: 0,
        stat3: 0,
      };

      // Master Continuous Timeline (~8.6 units across full-screen pinned stage)
      const tl = gsap.timeline({
        defaults: { ease: 'power2.inOut' },
        scrollTrigger: {
          id: 'story-stage-trigger',
          trigger: container,
          start: 'top top',
          end: '+=820%',
          pin: stage,
          scrub: prefersReduced ? true : 0.35,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const p = self.progress;
            let active = 'desk';
            if (p >= 0.89) active = 'results';
            else if (p >= 0.74) active = 'marketing';
            else if (p >= 0.60) active = 'ai';
            else if (p >= 0.46) active = 'software';
            else if (p >= 0.32) active = 'app';
            else if (p >= 0.18) active = 'web';

            if (active !== lastChapterRef.current) {
              lastChapterRef.current = active;
              setActiveChapterId(active);
            }
          },
        },
      });

      onRegisterScrollTrigger?.(tl.scrollTrigger ?? null);

      /* =====================================================================
         SCENE 00 (0.00 -> 1.55): REAL DARK WALNUT CREATIVE DESK
         Wide shot -> Zoom Tablet (red circles) -> Pan Stickies (strikes & green)
         -> Pan Paperclipped Blueprint Sheet (yellow highlighter sweeps)
         ===================================================================== */
      // 0.08 -> 0.44: Zoom into Tablet audit & draw hand-drawn red marker circles
      tl.to('.js-desk-camera', { x: 255, y: 48, scale: 1.38, duration: 0.36 }, 0.08)
        .to(redCircles, { strokeDashoffset: 0, duration: 0.28, stagger: 0.1 }, 0.22)
        // 0.50 -> 0.88: Pan over Sticky Notes -> red strikethroughs + green circle & check
        .to('.js-desk-camera', { x: -55, y: 12, scale: 1.28, duration: 0.34 }, 0.52)
        .to(stickyStrikes, { strokeDashoffset: 0, duration: 0.22, stagger: 0.08 }, 0.64)
        .to(stickyGreen, { strokeDashoffset: 0, duration: 0.28, stagger: 0.08 }, 0.74)
        // 0.94 -> 1.34: Pan onto Paperclipped Build Spec Sheet -> yellow highlighter sweeps
        .to('.js-desk-camera', { x: -270, y: 14, scale: 1.26, duration: 0.32 }, 0.94)
        .to('.js-sheet-highlight', { scaleX: 1, duration: 0.26, stagger: 0.06 }, 1.04)
        // 1.36 -> 1.60: Dissolve Desk cleanly into deep Obsidian Studio
        .to('#caption-desk', { opacity: 0, y: -14, duration: 0.2 }, 1.36)
        .to('.js-desk-scene', { opacity: 0, scale: 1.06, duration: 0.34 }, 1.38);

      /* =====================================================================
         SCENE 01 (1.60 -> 2.75): DARK PRO WEBSITE STUDIO — "Designed."
         ===================================================================== */
      tl.to('#caption-web', { opacity: 1, y: 0, duration: 0.24 }, 1.56)
        .to('#actor-browser', { opacity: 1, y: 12, scale: 1.12, rotateX: 0, duration: 0.38 }, 1.54)
        .to(wirePaths, { strokeDashoffset: 0, duration: 0.34, stagger: 0.02 }, 1.58)
        .to('.js-wireframe-layer', { opacity: 0, duration: 0.24 }, 1.88)
        .to('.js-browser-chrome', { opacity: 1, duration: 0.24 }, 1.88)
        .to(
          ['.js-web-header', '.js-web-hero', '.js-web-grid', '.js-web-footer'],
          { opacity: 1, y: 0, duration: 0.26, stagger: 0.06 },
          1.92
        )
        // Paperclipped Lighthouse audit slip pops in
        .to('.js-lighthouse-badge', { opacity: 1, y: 0, duration: 0.24 }, 2.12)
        .to('.js-lighthouse-ring', { strokeDashoffset: 2.3, duration: 0.3 }, 2.12)
        .to(
          counters,
          {
            lighthouse: SITE_CONFIG.showcaseBrand.lighthouseScore,
            duration: 0.3,
            onUpdate: () => {
              if (lighthouseNumRef.current) {
                lighthouseNumRef.current.textContent = String(Math.round(counters.lighthouse));
              }
            },
          },
          2.12
        )
        // Cursor glides onto Buy Now, clicks -> Dark Cart Drawer slides open
        .to('#actor-cursor', { opacity: 1, duration: 0.08 }, 2.18)
        .to('#actor-cursor', { x: -135, y: 18, duration: 0.22 }, 2.2)
        .to('.js-buy-btn', { scale: 0.93, duration: 0.06 }, 2.4)
        .to('.js-cursor-ripple', { scale: 1.9, opacity: 0.7, duration: 0.09 }, 2.4)
        .to('.js-buy-btn', { scale: 1, duration: 0.08 }, 2.46)
        .to('.js-cursor-ripple', { scale: 2.4, opacity: 0, duration: 0.1 }, 2.46)
        .to('.js-cart-drawer', { xPercent: 0, opacity: 1, duration: 0.24 }, 2.46)
        .to(
          '.js-cart-count',
          {
            duration: 0.01,
            onStart: () => {
              const el = stage.querySelector('.js-cart-count');
              if (el) el.textContent = '1';
            },
            onReverseComplete: () => {
              const el = stage.querySelector('.js-cart-count');
              if (el) el.textContent = '0';
            },
          },
          2.47
        )
        .to('#actor-cursor', { opacity: 0, duration: 0.14 }, 2.64);

      /* =====================================================================
         SCENE 02 (2.75 -> 3.95): MOBILE STUDIO RIG — "Mobile."
         Glowing Studio Softbox Lights flank the Titanium Phone; external
         dark paperclipped iOS & Android cards sit cleanly clear on the right!
         ===================================================================== */
      tl.to('#caption-web', { opacity: 0, y: -16, duration: 0.2 }, 2.74)
        .to('#caption-app', { opacity: 1, y: 0, duration: 0.24 }, 2.86)
        .to('.js-cart-drawer', { xPercent: 105, opacity: 0, duration: 0.18 }, 2.75)
        .to('.js-lighthouse-badge', { opacity: 0, y: -14, duration: 0.18 }, 2.75)
        // Soften & slide workstation out left while softbox lights illuminate the studio
        .to(
          '#actor-browser',
          { x: -395, y: 10, scale: 0.52, rotateY: 12, opacity: 0.24, filter: 'blur(2px)', duration: 0.44 },
          2.78
        )
        .to(['.js-softbox-left', '.js-softbox-right'], { opacity: 1, y: 0, duration: 0.42 }, 2.84)
        // Titanium Phone glides dead-center-left (x: -10) leaving ample right room for paperclipped iOS/Android cards!
        .to(
          '#actor-phone',
          { x: -10, y: 4, scale: 1.06, rotateY: 0, opacity: 1, duration: 0.44 },
          2.8
        )
        // Zero-overlap external dark paperclipped iOS & Android cards enter cleanly
        .fromTo(
          ['.js-badge-ios', '.js-badge-android'],
          { opacity: 0, x: 26, y: 12, scale: 0.9 },
          { opacity: 1, x: 0, y: 0, scale: 1, duration: 0.26, stagger: 0.09 },
          3.02
        )
        // Phone screens swipe smoothly (Screen 1 -> Screen 2 -> Screen 3) + push notif
        .to('.js-phone-track', { xPercent: -25, duration: 0.28 }, 3.16)
        .to('.js-push-notif', { y: 0, opacity: 1, duration: 0.22 }, 3.34)
        .to('.js-phone-track', { xPercent: -50, duration: 0.28 }, 3.52);

      /* =====================================================================
         SCENE 03 (3.95 -> 5.10): SOFTWARE COMMAND ENGINE — "Powered."
         ===================================================================== */
      tl.to('#caption-app', { opacity: 0, y: -16, duration: 0.2 }, 3.94)
        .to('#caption-software', { opacity: 1, y: 0, duration: 0.24 }, 4.06)
        .to(['.js-softbox-left', '.js-softbox-right'], { opacity: 0, duration: 0.28 }, 3.94)
        .to(['.js-badge-ios', '.js-badge-android'], { opacity: 0, x: 18, duration: 0.18 }, 3.94)
        .to('.js-push-notif', { y: -64, opacity: 0, duration: 0.16 }, 3.94)
        // Browser & Phone park crisply in left connected positions
        .to(
          '#actor-browser',
          { x: -418, y: -130, scale: 0.35, rotateY: 8, opacity: 0.96, filter: 'blur(0px)', duration: 0.44 },
          3.98
        )
        .to(
          '#actor-phone',
          { x: -412, y: 138, scale: 0.52, rotateY: 8, opacity: 0.96, duration: 0.44 },
          3.98
        )
        .to(
          '#actor-dashboard',
          { x: 175, y: 10, scale: 1.04, opacity: 1, duration: 0.44 },
          4.02
        )
        .to('.js-system-connections', { opacity: 1, duration: 0.12 }, 4.2)
        .to(connLines, { strokeDashoffset: 0, duration: 0.34, stagger: 0.06 }, 4.22)
        .to('.js-sys-node', { opacity: 1, scale: 1, y: 0, duration: 0.24, stagger: 0.09 }, 4.3)
        .to('.js-rev-bar', { scaleY: 1, duration: 0.32, stagger: 0.04 }, 4.32)
        .to('.js-inv-bar', { scaleX: 1, duration: 0.3, stagger: 0.06 }, 4.38);

      /* =====================================================================
         SCENE 04 (5.10 -> 6.25): AI NEURAL OPS — "Intelligent."
         ===================================================================== */
      tl.to('#caption-software', { opacity: 0, y: -16, duration: 0.2 }, 5.08)
        .to('#caption-ai', { opacity: 1, y: 0, duration: 0.24 }, 5.2)
        .to('.js-system-connections', { opacity: 0, duration: 0.2 }, 5.08)
        .to(
          '#actor-browser',
          { x: -490, y: -155, scale: 0.3, opacity: 0.1, filter: 'blur(3px)', duration: 0.36 },
          5.12
        )
        .to(
          '#actor-phone',
          { x: -490, y: 160, scale: 0.4, opacity: 0.1, filter: 'blur(3px)', duration: 0.36 },
          5.12
        )
        .to(
          '#actor-dashboard',
          { x: 0, y: 10, scale: 0.84, opacity: 0.14, filter: 'blur(3px)', duration: 0.38 },
          5.14
        )
        .to(
          '#actor-orb',
          { x: 0, y: -232, scale: 1.24, opacity: 1, duration: 0.36, ease: 'back.out(1.4)' },
          5.2
        )
        .to('#actor-ai-layer', { y: 42, opacity: 1, duration: 0.24 }, 5.26)
        .fromTo(
          '.js-ai-chat',
          { opacity: 0, y: 20, scale: 0.96 },
          { opacity: 1, y: 0, scale: 1, duration: 0.26 },
          5.28
        )
        .fromTo('.js-ai-msg-user', { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.18 }, 5.36)
        .fromTo('.js-ai-msg-bot', { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.22 }, 5.46)
        .fromTo(
          '.js-ai-cap-card',
          { opacity: 0, y: 22, scale: 0.94 },
          { opacity: 1, y: 0, scale: 1, duration: 0.24, stagger: 0.06 },
          5.4
        )
        .fromTo('.js-ai-flow', { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.24 }, 5.56)
        .fromTo(
          '.js-flow-node',
          { opacity: 0, x: -12, scale: 0.94 },
          { opacity: 1, x: 0, scale: 1, duration: 0.22, stagger: 0.07 },
          5.62
        );

      /* =====================================================================
         SCENE 05 (6.25 -> 7.45): GROWTH & A/B DATA — "Tested."
         Titanium Phone shows live Sponsored Reels Ad right beside Dark Ads
         Manager A/B Winner Panel + Dark Paperclipped Google/WhatsApp/Traffic
         ===================================================================== */
      tl.to('#caption-ai', { opacity: 0, y: -16, duration: 0.2 }, 6.24)
        .to('#caption-marketing', { opacity: 1, y: 0, duration: 0.24 }, 6.36)
        .to('#actor-ai-layer', { opacity: 0, y: -24, duration: 0.22 }, 6.24)
        .to('#actor-dashboard', { opacity: 0, scale: 0.72, duration: 0.3 }, 6.26)
        .to('#actor-browser', { opacity: 0, duration: 0.28 }, 6.26)
        .to('#actor-orb', { x: 0, y: -265, scale: 0.42, opacity: 0.25, duration: 0.34 }, 6.26)
        // Titanium Phone returns crisp & prominent at left-center displaying Screen 4 (Reels Ad)
        .to(
          '#actor-phone',
          { x: -145, y: 12, scale: 0.98, rotateY: 0, opacity: 1, filter: 'blur(0px)', duration: 0.44 },
          6.3
        )
        .to('.js-phone-track', { xPercent: -75, duration: 0.32 }, 6.36)
        // Dark Ads Manager A/B Panel + Paperclipped Marketing Slips glide in
        .fromTo(
          '.js-mkt-card',
          { opacity: 0, y: 28, scale: 0.94 },
          { opacity: 1, y: 0, scale: 1, duration: 0.3, stagger: 0.07 },
          6.48
        )
        .to('.js-traffic-line', { strokeDashoffset: 0, duration: 0.42 }, 6.72)
        .to(['.js-traffic-area', '.js-traffic-dot'], { opacity: 1, duration: 0.28 }, 6.82)
        .to(
          counters,
          {
            leads: SITE_CONFIG.showcaseBrand.marketing.leadsEnd,
            duration: 0.44,
            onUpdate: () => {
              if (leadsNumRef.current) {
                leadsNumRef.current.textContent = Math.round(counters.leads).toLocaleString();
              }
            },
          },
          6.72
        );

      /* =====================================================================
         SCENE 06 (7.45 -> 8.60): ICONIC DARK OBSIDIAN FINALE — "Results."
         ===================================================================== */
      tl.to('#caption-marketing', { opacity: 0, y: -16, duration: 0.2 }, 7.46)
        .to('.js-mkt-card', { opacity: 0, y: -18, scale: 0.94, duration: 0.24, stagger: 0.03 }, 7.46)
        .to('#actor-phone', { opacity: 0, scale: 0.86, y: 26, duration: 0.34 }, 7.48)
        .to('#actor-orb', { opacity: 0, scale: 0.2, duration: 0.28 }, 7.48)
        // Clean centered Obsidian Results reveal
        .to('#actor-results-finale', { opacity: 1, y: 0, duration: 0.34 }, 7.72)
        .to('.js-result-col', { opacity: 1, y: 0, duration: 0.28, stagger: 0.07 }, 7.82)
        .to(
          counters,
          {
            stat0: SITE_CONFIG.resultsStats[0].value,
            stat1: SITE_CONFIG.resultsStats[1].value,
            stat2: SITE_CONFIG.resultsStats[2].value,
            stat3: SITE_CONFIG.resultsStats[3].value,
            duration: 0.46,
            onUpdate: () => {
              const vals = [counters.stat0, counters.stat1, counters.stat2, counters.stat3];
              SITE_CONFIG.resultsStats.forEach((stat, i) => {
                const el = statRefs.current[i];
                if (!el) return;
                const formatted = stat.decimals
                  ? vals[i].toFixed(stat.decimals)
                  : String(Math.round(vals[i]));
                el.textContent = `${stat.prefix ?? ''}${formatted}${stat.suffix}`;
              });
            },
          },
          7.86
        )
        .to({}, { duration: 0.28 });

      // Subtle tactile pointer parallax when reduced motion is off
      if (!prefersReduced && parallaxLayerRef.current) {
        const quickX = gsap.quickTo(parallaxLayerRef.current, 'x', {
          duration: 0.7,
          ease: 'power2.out',
        });
        const quickY = gsap.quickTo(parallaxLayerRef.current, 'y', {
          duration: 0.7,
          ease: 'power2.out',
        });

        const handlePointerMove = (e: PointerEvent) => {
          const nx = e.clientX / window.innerWidth - 0.5;
          const ny = e.clientY / window.innerHeight - 0.5;
          quickX(nx * -10);
          quickY(ny * -7);
        };

        window.addEventListener('pointermove', handlePointerMove, { passive: true });
        return () => {
          window.removeEventListener('pointermove', handlePointerMove);
        };
      }
    }, containerRef);

    return () => {
      onRegisterScrollTrigger?.(null);
      ctx.revert();
    };
  }, [onRegisterScrollTrigger]);

  return (
    <div ref={containerRef} className="relative w-full">
      {/* Pinned 100vw x 100vh Dark Cinema Stage */}
      <div
        ref={stageRef}
        className="cinema-stage-bg relative h-screen w-screen overflow-hidden flex items-center justify-center"
      >
        {/* Floating Bottom-Center Dark Pill Chapter Switcher */}
        <nav
          aria-label="Story scenes"
          className="absolute bottom-6 left-1/2 z-40 -translate-x-1/2 flex items-center gap-0.5 rounded-full bg-[#13151B]/85 px-2.5 py-1.5 backdrop-blur-md border border-white/10 shadow-[0_12px_30px_rgba(0,0,0,0.6)]"
        >
          {SITE_CONFIG.chapters.map((ch) => {
            const isActive = activeChapterId === ch.id;
            return (
              <button
                key={ch.id}
                type="button"
                onClick={() => handlePillClick(ch.id)}
                className={`rounded-full px-3 py-1 text-[11px] font-medium transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? 'bg-white/18 text-white font-semibold shadow-sm'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                {ch.navLabel}
              </button>
            );
          })}
        </nav>

        {/* SCENE 00: REAL DARK WALNUT CREATIVE DESK (Fades smoothly out into Dark Studio) */}
        <CreativeDeskScene stageScale={stageScale} />

        {/* SCENE 02 REALISTIC STUDIO SOFTBOX LIGHT STANDS (Left & Right Flanks) */}
        <div
          className="js-softbox-left pointer-events-none absolute left-[4%] top-[12%] z-15 flex flex-col items-center opacity-0"
          aria-hidden="true"
        >
          <div
            className="softbox-glow h-[230px] w-[112px] rounded-[6px] border border-white/60"
            style={{ transform: 'perspective(500px) rotateY(22deg)' }}
          />
          <div className="h-[52vh] w-[2px] bg-gradient-to-b from-slate-500/70 via-slate-700/40 to-transparent" />
        </div>
        <div
          className="js-softbox-right pointer-events-none absolute right-[4%] top-[18%] z-15 flex flex-col items-center opacity-0"
          aria-hidden="true"
        >
          <div
            className="softbox-glow h-[185px] w-[96px] rounded-[6px] border border-white/60"
            style={{ transform: 'perspective(500px) rotateY(-22deg)' }}
          />
          <div className="h-[46vh] w-[2px] bg-gradient-to-b from-slate-500/70 via-slate-700/40 to-transparent" />
        </div>

        {/* MINIMAL CINEMA SCENE CAPTIONS (Quiet corner single-word typography) */}
        <div
          id="caption-desk"
          className="js-scene-caption pointer-events-none absolute bottom-8 left-8 z-40"
        >
          <p className="font-mono text-[10px] tracking-[0.2em] text-white/65">
            {SITE_CONFIG.chapters[0].sceneLabel}
          </p>
          <h2 className="mt-1 text-4xl sm:text-5xl font-extrabold tracking-tight text-white">
            {SITE_CONFIG.chapters[0].headline}
          </h2>
        </div>

        <div
          id="caption-web"
          className="js-scene-caption pointer-events-none absolute top-20 left-8 z-40"
        >
          <p className="font-mono text-[10px] tracking-[0.2em] text-slate-400">
            {SITE_CONFIG.chapters[1].sceneLabel}
          </p>
          <h2 className="mt-1 text-4xl sm:text-5xl font-extrabold tracking-tight text-white">
            {SITE_CONFIG.chapters[1].headline}
          </h2>
        </div>

        <div
          id="caption-app"
          className="js-scene-caption pointer-events-none absolute bottom-8 left-8 z-40"
        >
          <p className="font-mono text-[10px] tracking-[0.2em] text-slate-400">
            {SITE_CONFIG.chapters[2].sceneLabel}
          </p>
          <h2 className="mt-1 text-4xl sm:text-5xl font-extrabold tracking-tight text-white">
            {SITE_CONFIG.chapters[2].headline}
          </h2>
        </div>

        <div
          id="caption-software"
          className="js-scene-caption pointer-events-none absolute top-20 left-8 z-40"
        >
          <p className="font-mono text-[10px] tracking-[0.2em] text-slate-400">
            {SITE_CONFIG.chapters[3].sceneLabel}
          </p>
          <h2 className="mt-1 text-4xl sm:text-5xl font-extrabold tracking-tight text-white">
            {SITE_CONFIG.chapters[3].headline}
          </h2>
        </div>

        <div
          id="caption-ai"
          className="js-scene-caption pointer-events-none absolute top-20 left-8 z-40"
        >
          <p className="font-mono text-[10px] tracking-[0.2em] text-slate-400">
            {SITE_CONFIG.chapters[4].sceneLabel}
          </p>
          <h2 className="mt-1 text-4xl sm:text-5xl font-extrabold tracking-tight text-white">
            {SITE_CONFIG.chapters[4].headline}
          </h2>
        </div>

        <div
          id="caption-marketing"
          className="js-scene-caption pointer-events-none absolute top-20 left-8 z-40"
        >
          <p className="font-mono text-[10px] tracking-[0.2em] text-slate-400">
            {SITE_CONFIG.chapters[5].sceneLabel}
          </p>
          <h2 className="mt-1 text-4xl sm:text-5xl font-extrabold tracking-tight text-white">
            {SITE_CONFIG.chapters[5].headline}
          </h2>
        </div>

        {/* DYNAMICALLY SCALED 1240x700 DARK STUDIO CANVAS */}
        <div
          style={{ transform: `scale(${stageScale})` }}
          className="relative z-20 flex items-center justify-center origin-center will-change-transform"
        >
          <div
            ref={parallaxLayerRef}
            className="iso-stage relative h-[700px] w-[1240px] shrink-0 flex items-center justify-center"
          >
            {/* SVG System Connectors + Paperclipped REST API & Cloud DB Nodes (Scene 03) */}
            <SystemConnectorOverlay />

            {/* ACTOR C: DARK OBSIDIAN COMMAND CENTER DASHBOARD */}
            <div id="actor-dashboard" className="absolute z-10 w-[680px] will-change-transform">
              <DashboardMockup />
            </div>

            {/* ACTOR A: DARK PRO WORKSTATION & WEBSITE */}
            <div id="actor-browser" className="absolute z-20 w-[760px] will-change-transform">
              <BrowserMockup lighthouseNumRef={lighthouseNumRef} />
            </div>

            {/* ACTOR B: TITANIUM OLED SMARTPHONE + ZERO-OVERLAP PAPERCLIPPED iOS/ANDROID CARDS */}
            <div id="actor-phone" className="absolute z-25 will-change-transform">
              <PhoneMockup />
            </div>

            {/* ACTOR D1: LUMINOUS AI NEURAL ORB */}
            <div
              id="actor-orb"
              className="absolute z-30 pointer-events-none will-change-transform"
            >
              <AiOrb />
            </div>

            {/* ACTOR D2: DARK PAPERCLIPPED AI CHAT, PIPELINE & 4 CAPABILITY CARDS */}
            <div
              id="actor-ai-layer"
              className="absolute z-25 top-[185px] w-[780px] will-change-transform"
            >
              <AiSystemLayer />
            </div>

            {/* ACTOR E: DARK ADS MANAGER A/B PANEL + PAPERCLIPPED CAMPAIGN SLIPS */}
            <MarketingEcosystem leadsNumRef={leadsNumRef} />

            {/* ANIMATED STUDIO CURSOR */}
            <div
              id="actor-cursor"
              className="pointer-events-none absolute z-50 will-change-transform"
            >
              <div className="js-cursor-ripple absolute -top-2 -left-2 h-8 w-8 rounded-full border-2 border-[#10D9A0]" />
              <svg viewBox="0 0 28 28" className="h-7 w-7 drop-shadow-[0_4px_10px_rgba(0,0,0,0.8)]" fill="none">
                <path
                  d="M4 3 L23 12.5 L14.5 15 L11.5 23.5 L4 3 Z"
                  fill="#FFFFFF"
                  stroke="#050608"
                  strokeWidth="2"
                  strokeLinejoin="round"
                />
              </svg>
            </div>

            {/* SCENE 06: ICONIC CENTERED DARK OBSIDIAN RESULTS FINALE */}
            <div
              id="actor-results-finale"
              className="pointer-events-none absolute inset-0 z-35 flex flex-col items-center justify-center text-center px-6"
            >
              <p className="font-mono text-[11px] tracking-[0.26em] text-slate-400">
                {SITE_CONFIG.chapters[6].sceneLabel}
              </p>
              <h2 className="mt-2 text-6xl sm:text-7xl font-extrabold tracking-tight text-white">
                {SITE_CONFIG.chapters[6].headline}
              </h2>

              <div className="mt-12 grid grid-cols-4 gap-12 sm:gap-16 max-w-4xl w-full">
                {SITE_CONFIG.resultsStats.map((stat, idx) => (
                  <div key={stat.id} className="js-result-col flex flex-col items-center">
                    <span
                      ref={(el) => {
                        statRefs.current[idx] = el;
                      }}
                      className="font-sans text-5xl sm:text-6xl font-extrabold tracking-tight text-white tabular-nums"
                    >
                      0{stat.suffix}
                    </span>
                    <p className="mt-2.5 text-xs font-medium text-slate-400">{stat.label}</p>
                  </div>
                ))}
              </div>

              <p className="mt-12 text-xs text-slate-500">
                Average across full-stack client builds — web, app, software, AI & growth under one roof.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
