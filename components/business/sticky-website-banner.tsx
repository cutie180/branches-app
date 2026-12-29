'use client'

import React, { useEffect } from 'react'
import { Globe, MessageCircle, X, Sparkles } from 'lucide-react'

interface StickyWebsiteBannerProps {
  businessName?: string
  className?: string
  /** Popup sirf tab show hota hai jab parent show=true kare (website field khali chhoda gaya ho). */
  show?: boolean
  onClose?: () => void
}

/**
 * Website-offer popup: hamesha-visible banner nahi hai.
 * Parent isay sirf tab kholta hai jab user website field khali chhor kar aage barhe.
 * Cross (X) se skip ho jata hai aur 10 second baad khud band ho jata hai.
 * Listing flow block nahi karta.
 */
export default function StickyWebsiteBanner({ businessName, show = false, onClose }: StickyWebsiteBannerProps) {
  useEffect(() => {
    if (!show) return
    const timer = setTimeout(() => onClose?.(), 10000)
    return () => clearTimeout(timer)
  }, [show, onClose])

  if (!show) return null

  const defaultBizText = businessName?.trim() ? ` for "${businessName.trim()}"` : ''
  const whatsappUrl = `https://wa.me/923345636230?text=${encodeURIComponent(
    `Hello ListPak Team, I am creating my business listing${defaultBizText} on ListPak and I need a website / free website consultation for my business.`
  )}`

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-4 bg-slate-950/50" role="dialog" aria-modal="false" aria-label="Website assistance offer">
      <div className="relative w-full max-w-md bg-gradient-to-br from-slate-900 via-slate-950 to-indigo-950 text-white rounded-3xl p-5 sm:p-6 border border-blue-500/30 shadow-2xl space-y-3.5">
        <button
          type="button"
          onClick={() => onClose?.()}
          aria-label="Skip / close"
          title="Skip"
          className="absolute top-3 right-3 p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-white/10 transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>
        <div className="flex items-center gap-3 pr-8">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-emerald-500 to-teal-400 text-white flex items-center justify-center shrink-0 shadow-md">
            <Globe className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[10px] font-extrabold uppercase tracking-wider text-emerald-400 flex items-center gap-1">
              <Sparkles className="w-3 h-3" /> Free Consultation
            </span>
            <h4 className="text-sm font-extrabold text-white">Need a Business Website?</h4>
          </div>
        </div>
        <p className="text-xs text-slate-300 leading-relaxed">
          Does your business have no website or need a modern redesign? Our web team can build high-speed, mobile-friendly websites that boost local sales. Contact us directly on WhatsApp at <strong className="text-white font-mono">03345636230</strong>.
        </p>
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full py-3 bg-emerald-500 hover:bg-emerald-600 text-white font-extrabold text-xs rounded-2xl shadow-lg shadow-emerald-500/20 transition-all flex items-center justify-center gap-2 cursor-pointer"
        >
          <MessageCircle className="w-4 h-4 fill-current" />
          <span>Chat on WhatsApp (03345636230)</span>
        </a>
        <p className="text-[10px] text-slate-400 text-center">Parhna hai to parh lein, cross se skip kar dein — ye popup 10 second mein khud band ho jayega. Listing is ke baghair bhi ho jayegi.</p>
      </div>
    </div>
  )
}
