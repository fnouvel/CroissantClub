interface ArtDecoBorderProps {
  children: React.ReactNode
  cornerAccents?: boolean
  className?: string
}

export function ArtDecoBorder({ children, cornerAccents = false, className = '' }: ArtDecoBorderProps) {
  return (
    <div className={`relative border-2 border-gold ring-1 ring-gold/30 ring-offset-2 ring-offset-ivory ${className}`}>
      {cornerAccents && (
        <>
          <span className="absolute -top-1 -left-1 text-gold text-xs leading-none z-10">◆</span>
          <span className="absolute -top-1 -right-1 text-gold text-xs leading-none z-10">◆</span>
          <span className="absolute -bottom-1 -left-1 text-gold text-xs leading-none z-10">◆</span>
          <span className="absolute -bottom-1 -right-1 text-gold text-xs leading-none z-10">◆</span>
        </>
      )}
      {children}
    </div>
  )
}
