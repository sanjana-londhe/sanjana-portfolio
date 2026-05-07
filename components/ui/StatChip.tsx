type Props = { children: React.ReactNode }

export default function StatChip({ children }: Props) {
  return (
    <span
      style={{
        fontSize:     11,
        background:   '#eef5ee',
        color:        '#2c6a34',
        borderRadius: 99,
        padding:      '4px 12px',
        whiteSpace:   'nowrap',
        flexShrink:   0,
      }}
    >
      {children}
    </span>
  )
}
