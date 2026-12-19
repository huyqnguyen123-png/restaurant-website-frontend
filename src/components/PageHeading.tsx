// Page title in the same style as the Home sections: small red kicker,
// serif headline with the second line in red italics.
export default function PageHeading({
  kicker,
  line1,
  line2,
  className = '',
}: {
  kicker: string
  line1: string
  line2?: string
  className?: string
}) {
  return (
    <div className={className}>
      <p className="text-primary text-xs sm:text-sm tracking-[0.3em] uppercase font-medium mb-4">{kicker}</p>
      <h1 className="font-display text-[clamp(2.6rem,10vw,4.5rem)] leading-[1.02] text-white">
        {line1}
        {line2 && (
          <>
            <br />
            <span className="text-primary italic">{line2}</span>
          </>
        )}
      </h1>
    </div>
  )
}
