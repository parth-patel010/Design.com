import React, { useState } from 'react'
import { Lightbulb, X, Send, CheckCircle2 } from 'lucide-react'

interface IdeaModalProps {
  isOpen: boolean
  onClose: () => void
}

export const IdeaModal: React.FC<IdeaModalProps> = ({ isOpen, onClose }) => {
  const [submitted, setSubmitted] = useState(false)
  const [ideaText, setIdeaText] = useState('')
  const [emailText, setEmailText] = useState('')

  if (!isOpen) return null

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!ideaText.trim()) return
    setSubmitted(true)
    setTimeout(() => {
      setSubmitted(false)
      onClose()
      setIdeaText('')
      setEmailText('')
    }, 2500)
  }

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-in fade-in duration-200">
      <div
        className="relative w-full max-w-lg bg-white rounded-3xl p-6 sm:p-8 shadow-2xl border border-slate-100"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {submitted ? (
          <div className="text-center py-8">
            <div className="w-14 h-14 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-2">
              Idea Received!
            </h3>
            <p className="text-sm text-slate-600">
              Our team will review your concept and get back to you with a roadmap.
            </p>
          </div>
        ) : (
          <div>
            <div className="flex items-center gap-2 text-[#0070F3] text-sm font-semibold mb-2">
              <Lightbulb className="w-4 h-4" />
              <span>Execute Your Idea</span>
            </div>
            <h3 className="text-2xl font-bold text-slate-900 mb-2">
              Tell Us Your Idea
            </h3>
            <p className="text-sm text-slate-500 mb-6">
              Share your vision, problem statement, or concept. We help turn ideas into profitable software.
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
                  Your Email
                </label>
                <input
                  type="email"
                  required
                  value={emailText}
                  onChange={(e) => setEmailText(e.target.value)}
                  placeholder="you@company.com"
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
                  Your Idea Brief
                </label>
                <textarea
                  required
                  rows={4}
                  value={ideaText}
                  onChange={(e) => setIdeaText(e.target.value)}
                  placeholder="Describe the product, target audience, or what you want to build..."
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-sm resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 px-6 rounded-xl bg-[#0070F3] hover:bg-[#005cd2] text-white font-semibold text-sm shadow-md shadow-blue-500/25 transition-all flex items-center justify-center gap-2 cursor-pointer active:scale-98"
              >
                <span>Send Idea</span>
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  )
}