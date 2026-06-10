type DiamondProps = { gap?: number }

export default function Diamond({ gap }: DiamondProps) {
  const style = gap !== undefined ? { padding: `${gap}px 28px` } : undefined
  return (
    <div className="divider-row" style={style} aria-hidden>
      <div className="diamond" />
    </div>
  )
}
