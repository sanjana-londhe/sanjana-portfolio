import Mark from '@/components/ui/Mark'

export default function IdeasCTA() {
  return (
    <section style={{ padding: '40px 32px 120px', maxWidth: 1180, margin: '0 auto' }}>
      <div style={{
        position: 'relative',
        overflow: 'hidden',
        background: 'var(--canvas-2)',
        borderRadius: 12,
        padding: '90px 32px 80px',
        textAlign: 'center',
      }}>
        <h2 className="serif" style={{
          fontWeight: 700,
          fontSize: 'clamp(28px, 3.4vw, 46px)',
          lineHeight: 1.05,
          letterSpacing: '-0.025em',
          color: 'var(--ink)',
          marginBottom: 18,
        }}>
          Your <Mark color="var(--paint-b)" rotate={1.5}><span style={{ color: 'var(--paper)' }}>ideas</span></Mark> deserve to be seen.
        </h2>
        <p style={{
          fontSize: 17,
          color: 'var(--mute)',
          maxWidth: '40ch',
          margin: '0 auto 36px',
        }}>
          Tell me about your project or ideas. Say hello and I&rsquo;ll be in touch soon.
        </p>
        <a href="mailto:sanjanalondhe81@gmail.com" className="cta-pill" style={{
          fontSize: 13,
          padding: '15px 32px',
        }}>
          Start creating
        </a>
      </div>
    </section>
  )
}
