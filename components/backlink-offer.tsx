'use client'

/**
 * Post-payment backlink upsell.
 * Rendered ONLY from client state after a payment screenshot is
 * uploaded and submitted — never server-rendered into public pages,
 * so it is not visible to Google / not indexable.
 */
export default function BacklinkOffer() {
  return (
    <div className="p-6 bg-gradient-to-br from-emerald-50 to-teal-50 rounded-2xl border border-emerald-200 max-w-xl mx-auto space-y-3 text-center">
      <p className="text-xl sm:text-2xl font-extrabold text-slate-900">🎉 Congratulations!</p>
      <p className="text-sm text-slate-700 leading-relaxed font-medium" dir="rtl" lang="ur">
        اگر آپ اپنی ویب سائٹ یا کاروبار کے لیے 100 ہائی اتھارٹی اور متعلقہ بیک لنکس چاہتے ہیں تو ابھی ہم سے رابطہ کریں — ہم آپ کو مناسب قیمت میں بیک لنکس فراہم کریں گے۔
      </p>
      <p className="text-sm text-slate-700 leading-relaxed font-medium">
        If you want 100 high-authority and relevant backlinks for your website or business, contact us now — we will provide you backlinks at a reasonable price.
      </p>
      <a
        href="https://wa.me/923345636230?text=Assalamualaikum!%20I%20want%20100%20high-authority%20backlinks%20for%20my%20business.%20Please%20share%20details%20and%20price."
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#25D366] hover:bg-[#1eb856] text-white font-bold text-sm rounded-xl shadow-md transition-all"
      >
        <span>💬 Chat on WhatsApp</span>
      </a>
    </div>
  )
}
