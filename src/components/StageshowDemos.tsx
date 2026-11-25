import React from 'react'
import { Stage, Window, Bar, Text, Row, Avatar, Badge, type Act } from '../kit'
import '../kit/stageshow.css'
import './stageshow-demos.css'

// --------------------------------------------------------------------------
// 1. SALES EXECUTIVE DEMO (Light Theme): B2B Deal Acquisition & Instant Margin
// --------------------------------------------------------------------------

interface SalesState {
  stage: 'negotiation' | 'closed'
  dealStatus: string
  totalMargin: string
  closedCount: string
  receiptShow: boolean
}

const initialSalesState: SalesState = {
  stage: 'negotiation',
  dealStatus: 'Ready to Close',
  totalMargin: '₹37,500',
  closedCount: '3 Deals Active',
  receiptShow: false,
}

const posterSalesState: SalesState = {
  stage: 'closed',
  dealStatus: '✓ Contract Signed',
  totalMargin: '₹75,000',
  closedCount: '4 Deals Closed',
  receiptShow: true,
}

async function salesScript(a: Act<SalesState>) {
  await a.wait(900)
  // Cursor moves naturally toward the "Close Contract" action button
  await a.move('sign-deal-btn')
  await a.wait(400)
  await a.click()

  // Transition state: deal confirmed, net partner margin credited, satellite appears
  await a.set({
    stage: 'closed',
    dealStatus: '✓ Contract Signed',
    totalMargin: '₹75,000',
    closedCount: '4 Closed',
    receiptShow: true,
  })

  // Hold payoff so viewer can comfortably read the outcome
  await a.wait(2800)

  // Soft loop reset
  await a.set({ receiptShow: false })
  await a.wait(400)
  await a.set(initialSalesState)
  await a.wait(800)
}

export const SalesExecutiveDemo: React.FC = () => {
  return (
    <div className="stageshow-sales-card w-full">
      <Stage
        width={470}
        height={310}
        compact={{ below: 500, width: 330, height: 310 }}
        initial={initialSalesState}
        poster={posterSalesState}
        script={salesScript}
        theme="light"
        className="sales-light-stage"
      >
        {(s) => (
          <>
            <Window
              url="crm.pmwebsolutions.in/deals"
              urlShape="pill"
              className="sales-light-window"
            >
              <div className="sales-light-body space-y-2">
                {/* Header Metrics Row */}
                <div className="flex items-center justify-between pb-1.5 border-b border-slate-100">
                  <div>
                    <span className="text-[9.5px] uppercase font-bold text-slate-400 block tracking-wider">
                      Partner Net Margin (25%)
                    </span>
                    <span className="text-base font-extrabold text-emerald-600 font-mono tracking-tight">
                      {s.totalMargin}
                    </span>
                  </div>
                  <div className="text-right">
                    <span className="text-[9px] text-slate-400 block">Deals</span>
                    <Badge tone="success" className="font-bold text-[9.5px] px-1.5 py-0.5">
                      {s.closedCount}
                    </Badge>
                  </div>
                </div>

                {/* Primary B2B Deal Card */}
                <div
                  className={`p-2 rounded-xl border transition-all duration-300 ${
                    s.stage === 'closed'
                      ? 'bg-emerald-50/70 border-emerald-200'
                      : 'bg-slate-50/80 border-slate-200'
                  }`}
                >
                  <div className="flex items-center justify-between gap-1 mb-1">
                    <div className="flex items-center gap-1.5 min-w-0">
                      <Avatar name="PashuCare Enterprise" tone="accent" size={18} />
                      <Text className="text-[11px] font-bold text-slate-900 truncate">
                        PashuCare — B2B Suite
                      </Text>
                    </div>
                    <span className="text-[10.5px] font-bold text-[#0070F3] shrink-0">₹1,50,000</span>
                  </div>

                  <div className="flex items-center justify-between gap-1 pt-0.5">
                    <div className="flex items-center gap-1 min-w-0">
                      <span className="text-[9px] text-slate-400">Status:</span>
                      <span
                        className={`text-[9px] font-semibold px-1.5 py-0.5 rounded-full truncate ${
                          s.stage === 'closed'
                            ? 'bg-emerald-100 text-emerald-800'
                            : 'bg-amber-100 text-amber-800'
                        }`}
                      >
                        {s.dealStatus}
                      </span>
                    </div>

                    <button
                      data-target="sign-deal-btn"
                      className={`text-[9.5px] font-bold px-2 py-0.5 rounded-md transition-all shrink-0 cursor-pointer shadow-xs ${
                        s.stage === 'closed'
                          ? 'bg-emerald-600 text-white'
                          : 'bg-[#0070F3] hover:bg-blue-600 text-white'
                      }`}
                    >
                      {s.stage === 'closed' ? '✓ Commission Paid' : 'Close Contract'}
                    </button>
                  </div>
                </div>

                {/* Secondary deals list */}
                <div className="space-y-1 pt-0.5">
                  <Row
                    pad={0}
                    className="sales-light-row"
                    lead={<Bar w={12} h={12} r={3} tone={2} />}
                    title={<Text className="text-[10.5px] text-slate-700 truncate">Eatnsay — POS Platform</Text>}
                  >
                    <span className="text-[9.5px] font-mono text-emerald-600 font-bold ml-auto shrink-0">+₹37,500</span>
                  </Row>
                  <Row
                    pad={0}
                    className="sales-light-row"
                    lead={<Bar w={12} h={12} r={3} tone={2} />}
                    title={<Text className="text-[10.5px] text-slate-500 truncate">DeviceKart — Web Restructure</Text>}
                  >
                    <Bar w={32} h={7} tone={2} className="ml-auto shrink-0" />
                  </Row>
                </div>
              </div>
            </Window>

            {/* Satellite Card: Bank Settlement Notice */}
            {s.receiptShow && (
              <div className="sales-satellite-card animate-in fade-in zoom-in-95 duration-200">
                <div className="flex items-start gap-1.5">
                  <div className="w-4 h-4 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600 font-bold text-[10px] shrink-0 mt-0.5">
                    ✓
                  </div>
                  <div>
                    <span className="text-[8.5px] font-bold uppercase tracking-wider text-slate-400 block">
                      Direct Payout
                    </span>
                    <span className="text-[11px] font-bold text-slate-900 block">
                      +₹37,500 Credited
                    </span>
                    <p className="text-[8.5px] text-slate-500 mt-0.5 leading-tight">
                      25% profit margin via IMPS.
                    </p>
                  </div>
                </div>
              </div>
            )}
          </>
        )}
      </Stage>
    </div>
  )
}

// --------------------------------------------------------------------------
// 2. DEVELOPER INTERN DEMO (Light Theme): Real Git PR & Client Code Deployment
// --------------------------------------------------------------------------

interface DevState {
  status: 'review' | 'merged'
  branchName: string
  ciStatus: string
  deployLabel: string
  certificateShow: boolean
}

const initialDevState: DevState = {
  status: 'review',
  branchName: 'feat/eatnsay-order-pos',
  ciStatus: '✓ 14 automated tests passed',
  deployLabel: 'Merge Pull Request',
  certificateShow: false,
}

const posterDevState: DevState = {
  status: 'merged',
  branchName: 'feat/eatnsay-order-pos',
  ciStatus: '⚡ Shipped to Production',
  deployLabel: '✓ Live on Production',
  certificateShow: true,
}

async function devScript(a: Act<DevState>) {
  await a.wait(900)
  // Cursor moves naturally toward the "Merge Pull Request" button
  await a.move('merge-pr-btn')
  await a.wait(400)
  await a.click()

  // Transition state: PR merged, tests pass, deployed, certificate satellite lights up
  await a.set({
    status: 'merged',
    ciStatus: '⚡ Shipped to Production',
    deployLabel: '✓ Live on Production',
    certificateShow: true,
  })

  await a.wait(2800)

  // Soft loop reset
  await a.set({ certificateShow: false })
  await a.wait(400)
  await a.set(initialDevState)
  await a.wait(800)
}

export const DevInternDemo: React.FC = () => {
  return (
    <div className="stageshow-dev-card w-full">
      <Stage
        width={470}
        height={310}
        compact={{ below: 500, width: 330, height: 310 }}
        initial={initialDevState}
        poster={posterDevState}
        script={devScript}
        theme="light"
        className="dev-light-stage"
      >
        {(s) => (
          <>
            <Window
              url="github.com/pmwebsolutions/eatnsay-pos"
              urlShape="pill"
              className="dev-light-window"
            >
              <div className="dev-light-body space-y-2">
                {/* PR Title & Status */}
                <div className="pb-1 border-b border-slate-100 flex items-center justify-between gap-2">
                  <div className="min-w-0 pr-1">
                    <span className="text-[8.5px] text-slate-400 block font-sans">Pull Request #128</span>
                    <Text className="text-[10.5px] font-bold text-slate-900 truncate block">
                      feat: order dispatch engine
                    </Text>
                  </div>
                  <Badge tone={s.status === 'merged' ? 'success' : 'accent'} className="text-[8.5px] shrink-0 font-bold px-1.5 py-0.5 whitespace-nowrap">
                    {s.status === 'merged' ? 'Merged #128' : 'Open PR'}
                  </Badge>
                </div>

                {/* Diff info */}
                <div className="dev-diff-box space-y-0.5 text-[9.5px]">
                  <div className="flex items-center justify-between text-slate-500 text-[9px]">
                    <span>branch: <span className="text-[#0070F3] font-bold">{s.branchName}</span></span>
                    <span className="text-emerald-600 font-bold">+84 / -6 lines</span>
                  </div>
                  <div className="text-slate-600 font-mono text-[9px] truncate">
                    src/services/dispatch.ts • src/pos/Checkout.tsx
                  </div>
                </div>

                {/* CI Check & Action Button */}
                <div className="p-1.5 rounded-lg bg-slate-50 border border-slate-200 flex items-center justify-between gap-1.5">
                  <div className="flex items-center gap-1.5 min-w-0">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0" />
                    <span className="text-[9.5px] text-slate-600 truncate font-sans">
                      {s.ciStatus}
                    </span>
                  </div>
                  <button
                    data-target="merge-pr-btn"
                    className={`text-[9.5px] font-bold px-2 py-0.5 rounded transition-all duration-200 shrink-0 cursor-pointer shadow-xs ${
                      s.status === 'merged'
                        ? 'bg-emerald-600 text-white'
                        : 'bg-[#0070F3] hover:bg-blue-600 text-white'
                    }`}
                  >
                    {s.deployLabel}
                  </button>
                </div>

                {/* Reviewer Note */}
                <div className="flex items-center justify-between text-[8.5px] text-slate-500 font-sans pt-0.5">
                  <span className="flex items-center gap-1">
                    <span className="text-emerald-600 font-bold">✓</span>
                    Reviewed by Lead Architect
                  </span>
                  <span className="text-amber-700 font-semibold">Verified Client Repo</span>
                </div>
              </div>
            </Window>

            {/* Satellite Card: Verified Certificate & Credential */}
            {s.certificateShow && (
              <div className="dev-satellite-card animate-in fade-in zoom-in-95 duration-200">
                <div className="flex items-start gap-1.5">
                  <div className="w-4 h-4 rounded-full bg-amber-100 flex items-center justify-center text-amber-700 font-bold text-[10px] shrink-0 mt-0.5">
                    ★
                  </div>
                  <div>
                    <span className="text-[8.5px] font-bold uppercase tracking-wider text-amber-700 block">
                      Verified Credential
                    </span>
                    <span className="text-[10.5px] font-bold text-slate-900 block leading-tight">
                      Experience Certificate Issued
                    </span>
                    <p className="text-[8px] text-slate-500 mt-0.5 leading-tight font-sans">
                      PM Web Solutions 3-Month Residency.
                    </p>
                  </div>
                </div>
              </div>
            )}
          </>
        )}
      </Stage>
    </div>
  )
}
