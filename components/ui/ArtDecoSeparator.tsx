interface ArtDecoSeparatorProps {
  variant?: 'full' | 'minimal' | 'ornate'
  className?: string
}

export function ArtDecoSeparator({ variant = 'full', className = '' }: ArtDecoSeparatorProps) {
  if (variant === 'minimal') {
    return (
      <div className={`flex items-center justify-center py-2 ${className}`}>
        <span className="text-gold text-sm tracking-widest">◆ ◆ ◆</span>
      </div>
    )
  }

  if (variant === 'ornate') {
    return (
      <div className={`flex items-center gap-2 py-3 ${className}`}>
        <div className="flex-1 h-px bg-gold/60" />
        <span className="text-gold/50 text-xs">◇</span>
        <div className="w-4 h-px bg-gold/80" />
        <span className="text-gold text-base">✦</span>
        <div className="w-4 h-px bg-gold/80" />
        <span className="text-gold/50 text-xs">◇</span>
        <div className="flex-1 h-px bg-gold/60" />
      </div>
    )
  }

  // full (default)
  return (
    <div className={`flex items-center gap-3 py-3 ${className}`}>
      <div className="flex-1 h-px bg-gold/60" />
      <span className="text-gold text-lg">◆</span>
      <div className="flex-1 h-px bg-gold/60" />
    </div>
  )
}
