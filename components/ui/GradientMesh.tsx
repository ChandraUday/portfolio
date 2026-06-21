'use client'

type Props = {
  className?: string
}

export default function GradientMesh({ className }: Props) {
  return (
    <div className={`aurora ${className ?? ''}`} aria-hidden>
      <div className="aurora-blob aurora-1" />
      <div className="aurora-blob aurora-2" />
      <div className="aurora-blob aurora-3" />
    </div>
  )
}
