import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { primaryButton } from './buttonStyles'

/** Confirmation page shown after a reservation or a pickup order. */
export default function SuccessScreen({
  title,
  message,
  backLabel,
  children,
}: {
  title: string
  message: string
  backLabel: string
  children: ReactNode
}) {
  return (
    <div className="px-5 lg:px-12 py-14 lg:py-24 max-w-xl text-center mx-auto">
      <motion.div
        initial={{ scale: 0.6, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 260, damping: 18 }}
        className="mx-auto mb-7 w-20 h-20 rounded-full bg-primary/15 ring-1 ring-primary/40 flex items-center justify-center"
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-9 h-9 text-primary" aria-hidden="true">
          <motion.path
            d="M5 12.5l4.5 4.5L19 7.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ delay: 0.25, duration: 0.45, ease: 'easeOut' }}
          />
        </svg>
      </motion.div>

      <h1 className="font-display text-[clamp(2.4rem,9vw,3.5rem)] leading-tight text-white mb-3">{title}</h1>
      <p className="text-gray-400 mb-9 text-balance">{message}</p>

      <div className="bg-surface border border-border-subtle rounded-2xl p-6 text-left mb-9">{children}</div>

      <Link to="/" className={`${primaryButton} w-full sm:w-auto`}>
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.7} stroke="currentColor" className="w-[18px] h-[18px]" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="m2.25 12 8.954-8.955a1.126 1.126 0 0 1 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25" />
        </svg>
        {backLabel}
      </Link>
    </div>
  )
}
