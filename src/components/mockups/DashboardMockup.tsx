import React from 'react';
import { SITE_CONFIG } from '../../config/siteConfig';
import { PaperClip } from '../ui/PaperClip';

/**
 * Dark Obsidian Command Center Dashboard for "Onda Operations" (Scene 03).
 */
export const DashboardMockup: React.FC = () => {
  const { showcaseBrand } = SITE_CONFIG;

  return (
    <div className="w-full max-w-[700px] select-none overflow-hidden rounded-[22px] bg-[#111319] dark-device-shadow border border-white/10 text-white">
      {/* Top Admin Header */}
      <div className="flex items-center justify-between border-b border-white/8 bg-[#161921] px-4 py-2.5">
        <div className="flex items-center gap-2.5">
          <div className="flex h-6 w-6 items-center justify-center rounded-lg bg-gradient-to-br from-[#2575FF] to-[#10D9A0] text-[10px] font-extrabold text-white">
            O
          </div>
          <span className="text-xs font-extrabold text-white">Onda Operations</span>
          <span className="text-[11px] text-white/25">·</span>
          <span className="text-[11px] text-slate-400">Unified Commerce Hub</span>
        </div>
        <div className="font-mono text-[10.5px] font-semibold text-[#10D9A0] tabular-nums">
          API Sync · 99.98%
        </div>
      </div>

      {/* Main Split: Sidebar + Content */}
      <div className="grid grid-cols-12">
        {/* Sidebar */}
        <aside className="col-span-3 hidden sm:flex flex-col justify-between border-r border-white/8 bg-[#0D0F15] p-3.5">
          <div className="space-y-1">
            {['Overview', 'Live Orders', 'Inventory', 'Customers', 'API & Webhooks'].map(
              (item, index) => (
                <div
                  key={item}
                  className={`rounded-xl px-2.5 py-1.5 text-[11px] font-medium ${
                    index === 0
                      ? 'bg-[#2575FF] font-semibold text-white shadow-sm shadow-[#2575FF]/30'
                      : 'text-slate-400'
                  }`}
                >
                  {item}
                </div>
              )
            )}
          </div>
          <div className="rounded-xl border border-white/8 bg-[#131620] p-2.5">
            <p className="text-[10px] font-bold text-white">Connected Nodes</p>
            <p className="mt-1 text-[9.5px] text-slate-400 leading-relaxed">
              Web Store · iOS · Android · Warehouse DB
            </p>
          </div>
        </aside>

        {/* Dashboard Body */}
        <div className="col-span-12 sm:col-span-9 p-4 space-y-3.5">
          {/* Top KPI Row */}
          <div className="grid grid-cols-3 gap-2.5">
            <div className="rounded-xl border border-white/8 bg-[#151822] p-2.5">
              <div className="flex items-center justify-between">
                <p className="text-[10px] text-slate-400">Weekly Revenue</p>
                <svg viewBox="0 0 36 14" className="h-3.5 w-8" fill="none">
                  <path d="M1 12 L9 9 L17 10 L25 5 L35 2" stroke="#10D9A0" strokeWidth="1.8" strokeLinecap="round" />
                </svg>
              </div>
              <p className="mt-0.5 font-mono text-sm font-extrabold text-white tabular-nums">
                $72,140
              </p>
              <p className="text-[9.5px] font-semibold text-[#10D9A0]">+24.8% vs last wk</p>
            </div>
            <div className="rounded-xl border border-white/8 bg-[#151822] p-2.5">
              <div className="flex items-center justify-between">
                <p className="text-[10px] text-slate-400">Active Orders</p>
                <svg viewBox="0 0 36 14" className="h-3.5 w-8" fill="none">
                  <path d="M1 11 L10 8 L18 9 L26 4 L35 3" stroke="#60A5FA" strokeWidth="1.8" strokeLinecap="round" />
                </svg>
              </div>
              <p className="mt-0.5 font-mono text-sm font-extrabold text-white tabular-nums">
                418
              </p>
              <p className="text-[9.5px] font-semibold text-[#60A5FA]">Web + Mobile</p>
            </div>
            <div className="rounded-xl border border-white/8 bg-[#151822] p-2.5">
              <p className="text-[10px] text-slate-400">Fulfillment</p>
              <p className="mt-0.5 font-mono text-sm font-extrabold text-white tabular-nums">
                98.4%
              </p>
              <p className="text-[9.5px] text-slate-400">Same-day dispatch</p>
            </div>
          </div>

          {/* Chart + Inventory Row */}
          <div className="grid grid-cols-12 gap-3">
            {/* Revenue Bar Chart */}
            <div className="col-span-7 rounded-xl border border-white/8 bg-[#0D1017] p-3">
              <div className="flex items-center justify-between mb-2">
                <span className="text-[11px] font-bold text-white">Revenue Trend</span>
                <span className="font-mono text-[10px] text-slate-500">7 Days</span>
              </div>
              <div className="flex h-24 items-end justify-between gap-2 pt-2">
                {showcaseBrand.revenueBars.map((bar, i) => (
                  <div key={bar.day} className="flex flex-1 flex-col items-center gap-1 h-full justify-end">
                    <div className="relative flex w-full flex-1 items-end">
                      <div
                        className="js-rev-bar w-full rounded-t-md origin-bottom"
                        style={{
                          height: `${bar.pct}%`,
                          background:
                            i >= 5
                              ? 'linear-gradient(180deg, #10D9A0 0%, #2575FF 100%)'
                              : 'linear-gradient(180deg, rgba(37,117,255,0.55) 0%, rgba(37,117,255,0.18) 100%)',
                          transform: 'scaleY(0)',
                        }}
                      />
                    </div>
                    <span className="text-[9px] font-mono text-slate-500">{bar.day}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Inventory Panel */}
            <div className="col-span-5 rounded-xl border border-white/8 bg-[#0D1017] p-3">
              <div className="flex items-center justify-between mb-2.5">
                <span className="text-[11px] font-bold text-white">Inventory</span>
                <span className="font-mono text-[9.5px] font-semibold text-[#10D9A0]">Synced</span>
              </div>
              <div className="space-y-2.5">
                {showcaseBrand.products.map((prod) => (
                  <div key={prod.id}>
                    <div className="flex items-center justify-between text-[10px]">
                      <span className="truncate font-semibold text-slate-300 pr-2">
                        {prod.name.split(' ').slice(0, 2).join(' ')}
                      </span>
                      <span className="font-mono text-slate-400 tabular-nums">
                        {prod.stockPct}%
                      </span>
                    </div>
                    <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-white/8">
                      <div
                        className="js-inv-bar h-full rounded-full bg-gradient-to-r from-[#10D9A0] to-[#2575FF] origin-left"
                        style={{
                          width: `${prod.stockPct}%`,
                          transform: 'scaleX(0)',
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Live Orders Table */}
          <div className="rounded-xl border border-white/8 bg-[#0D1017] p-3">
            <div className="mb-2 flex items-center justify-between">
              <span className="text-[11px] font-bold text-white">Live Orders</span>
              <span className="text-[10px] text-slate-500">Auto-updating stream</span>
            </div>
            <div className="divide-y divide-white/6 text-[10.5px]">
              {showcaseBrand.orders.map((order) => (
                <div key={order.id} className="js-order-row grid grid-cols-12 items-center py-1.5">
                  <span className="col-span-2 font-mono font-medium text-slate-500 tabular-nums">
                    {order.id}
                  </span>
                  <span className="col-span-3 truncate font-semibold text-slate-100">
                    {order.customer}
                  </span>
                  <span className="col-span-4 truncate text-slate-400">{order.item}</span>
                  <span className="col-span-1 text-right font-mono font-semibold text-white tabular-nums">
                    {order.amount}
                  </span>
                  <span
                    className={`col-span-2 text-right font-semibold ${
                      order.status === 'Paid'
                        ? 'text-[#60A5FA]'
                        : order.status === 'Shipped'
                        ? 'text-[#10D9A0]'
                        : 'text-slate-400'
                    }`}
                  >
                    {order.status}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

/**
 * Luminous Fiber-Optic SVG connectors + Dark Paperclipped REST API & Cloud DB nodes.
 */
export const SystemConnectorOverlay: React.FC = () => {
  return (
    <div className="js-system-connections pointer-events-none absolute inset-0 z-30 opacity-0">
      <svg
        viewBox="0 0 1200 700"
        className="h-full w-full"
        fill="none"
        preserveAspectRatio="xMidYMid meet"
      >
        <path
          className="js-conn-line"
          d="M275 215 C340 215, 355 295, 412 295"
          stroke="#2575FF"
          strokeWidth="2.2"
          strokeDasharray="6 5"
        />
        <path
          className="js-conn-line"
          d="M268 488 C340 488, 355 362, 412 362"
          stroke="#10D9A0"
          strokeWidth="2.2"
          strokeDasharray="6 5"
        />
        <path className="js-conn-line" d="M500 328 H548" stroke="#2575FF" strokeWidth="2.2" />
        <path className="js-conn-line" d="M636 328 H686" stroke="#10D9A0" strokeWidth="2.2" />
      </svg>

      {/* Dark Paperclipped API Gateway Node */}
      <div className="js-sys-node dark-paper-slip absolute left-[410px] top-[286px] w-[92px] rounded-2xl p-2.5 text-center -rotate-[2deg]">
        <PaperClip tone="cobalt" rotate={-8} size="sm" className="-top-3.5 right-2" />
        <div className="mx-auto flex h-7 w-7 items-center justify-center rounded-xl bg-[#2575FF]/20 text-[#60A5FA]">
          <svg viewBox="0 0 20 20" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M7 5L3 10l4 5M13 5l4 5-4 5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
        <p className="mt-1.5 text-[10.5px] font-extrabold text-white">REST API</p>
        <p className="font-mono text-[8.5px] text-slate-400">24ms sync</p>
      </div>

      {/* Dark Paperclipped Cloud DB Node */}
      <div className="js-sys-node dark-paper-slip absolute left-[546px] top-[286px] w-[92px] rounded-2xl p-2.5 text-center rotate-[2deg]">
        <PaperClip tone="teal" rotate={8} size="sm" className="-top-3.5 left-2" />
        <div className="mx-auto flex h-7 w-7 items-center justify-center rounded-xl bg-[#10D9A0]/15 text-[#10D9A0]">
          <svg viewBox="0 0 20 20" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8">
            <ellipse cx="10" cy="5.5" rx="6" ry="2.5" />
            <path d="M4 5.5v9c0 1.4 2.7 2.5 6 2.5s6-1.1 6-2.5v-9" />
            <path d="M4 10c0 1.4 2.7 2.5 6 2.5s6-1.1 6-2.5" />
          </svg>
        </div>
        <p className="mt-1.5 text-[10.5px] font-extrabold text-white">Cloud DB</p>
        <p className="font-mono text-[8.5px] text-slate-400">Real-time</p>
      </div>
    </div>
  );
};
