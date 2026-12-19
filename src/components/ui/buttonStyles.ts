// Shared button looks, matching the rounded CTAs on the home page.
const base =
  'inline-flex items-center justify-center gap-2.5 rounded-full font-semibold transition-all active:scale-[0.98] disabled:cursor-not-allowed disabled:active:scale-100'

export const primaryButton =
  `${base} h-[52px] px-7 text-[15px] bg-primary hover:bg-primary-dark text-white shadow-[0_10px_30px_-10px_rgba(220,38,38,0.85)] ` +
  'disabled:bg-surface-light disabled:text-gray-500 disabled:shadow-none'

export const secondaryButton =
  `${base} h-[52px] px-7 text-[15px] bg-white/[0.06] hover:bg-white/[0.1] border border-white/15 text-white`
