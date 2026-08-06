import Link from 'next/link'
import Image from 'next/image'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { projects } from '@/content/projects'

type Props = { params: Promise<{ slug: string }> }

export async function generateStaticParams() {
  return projects.filter(p => p.caseStudy).map(p => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const project = projects.find(p => p.slug === slug)
  if (!project || !project.caseStudy) return {}
  return {
    title: `${project.title} — Sanjana Londhe`,
    description: project.caseStudy.hero.summary,
  }
}

const HERO_GRADIENTS = [
  'linear-gradient(135deg, #D4DCE2 0%, #B7C3CC 100%)',
  'linear-gradient(135deg, #E2D9C2 0%, #C9BFA1 100%)',
  'linear-gradient(135deg, #DCD2D0 0%, #C0B0AD 100%)',
]

export default async function CaseStudyPage({ params }: Props) {
  const { slug } = await params
  const project = projects.find(p => p.slug === slug)
  if (!project || !project.caseStudy) notFound()

  const cs = project.caseStudy
  const next = cs.next ? projects.find(p => p.slug === cs.next) : null
  const index = projects.findIndex(p => p.slug === project.slug)
  const gradient = HERO_GRADIENTS[index % HERO_GRADIENTS.length]
  const initial = project.title.charAt(0).toUpperCase()

  return (
    <article>
      {/* ── HERO ── */}
      <section style={{
        padding: '60px 32px 0',
        maxWidth: 1180,
        margin: '0 auto',
      }}>
        <nav className="mono" style={{
          display: 'flex',
          gap: 10,
          fontSize: 11,
          letterSpacing: '0.14em',
          textTransform: 'uppercase',
          marginBottom: 28,
          color: 'var(--mute)',
        }}>
          <Link href="/landedalotofinterviews/sanjana" style={{ color: 'var(--mute)' }}>/ index</Link>
          <span>›</span>
          <span style={{ color: 'var(--ink)' }}>/{project.slug}</span>
        </nav>

        <div className="cs-hero" style={{
          position: 'relative',
          background: 'linear-gradient(180deg, var(--canvas) 0%, var(--canvas-2) 100%)',
          border: '1px solid var(--line-2)',
          borderRadius: 0,
          padding: '60px 64px 64px',
          minHeight: 480,
          boxShadow: 'rgba(0, 0, 0, 0.04) 0px 4px 12px',
          display: 'grid',
          gridTemplateColumns: '1.3fr 1fr',
          gap: 48,
          alignItems: 'start',
        }}>
          <span aria-hidden style={{
            position: 'absolute',
            top: 22, left: 22,
            width: 6, height: 6, borderRadius: '50%',
            background: 'var(--paint-r)',
          }} />
          <span aria-hidden style={{
            position: 'absolute',
            bottom: 18, right: 18,
            width: 10, height: 10,
            borderRight: '1px solid var(--mute-2)',
            borderBottom: '1px solid var(--mute-2)',
          }} />

          <div>
            <div className="eyebrow" style={{ marginBottom: 18 }}>◆ Case study · {project.impact}</div>
            <h1 className="serif" style={{ fontWeight: 800,
              fontSize: 'clamp(44px, 6.5vw, 84px)',
              lineHeight: 1.0,
              letterSpacing: '-0.025em',
            }}>
              {project.title.split(' ').map((w, i, arr) => (
                <span key={i}>
                  {i === arr.length - 1
                    ? <em style={{ fontStyle: 'normal', color: 'var(--paint-r)' }}>{w}</em>
                    : `${w} `}
                </span>
              ))}
            </h1>
            <p className="serif" style={{
              marginTop: 24,
              fontStyle: 'normal',
              fontSize: 'clamp(18px, 2vw, 22px)',
              lineHeight: 1.4,
              letterSpacing: '-0.005em',
              color: 'var(--mute)',
              maxWidth: '36ch',
            }}>
              {cs.hero.summary}
            </p>
            <div style={{
              marginTop: 36,
              display: 'grid',
              gridTemplateColumns: 'repeat(3, 1fr)',
              gap: 18,
              maxWidth: 480,
            }}>
              {[['Role', cs.hero.role], ['Timeline', cs.hero.timeline], ['Platform', cs.hero.platform]].map(([k, v]) => (
                <div key={k}>
                  <div className="mono" style={{
                    fontSize: 10.5,
                    letterSpacing: '0.14em',
                    textTransform: 'uppercase',
                    color: 'var(--mute)',
                    marginBottom: 6,
                  }}>{k}</div>
                  <div className="mono" style={{
                    fontSize: 13,
                    fontWeight: 600,
                    color: 'var(--ink)',
                    letterSpacing: '0.02em',
                  }}>{v}</div>
                </div>
              ))}
            </div>
          </div>

          <div style={{
            aspectRatio: '4 / 5',
            background: cs.hero.previewImage ? 'var(--canvas-2)' : gradient,
            position: 'relative',
            display: 'grid',
            placeItems: 'center',
            borderRadius: 0,
            border: '1px solid var(--line-2)',
            overflow: 'hidden',
          }}>
            {cs.hero.previewImage ? (
              <Image
                src={cs.hero.previewImage}
                alt={cs.hero.previewImageAlt || `${project.title} preview`}
                fill
                style={{ objectFit: 'cover' }}
                sizes="(max-width: 880px) 100vw, 40vw"
                priority
              />
            ) : (
              <span className="serif" style={{
                fontSize: 260, lineHeight: 0.85,
                fontStyle: 'normal',
                color: 'rgba(20,20,15,.7)',
              }}>{initial}</span>
            )}
            <div style={{ position: 'absolute', top: 16, left: 16, display: 'flex', gap: 6, flexWrap: 'wrap', zIndex: 1 }}>
              {project.tags.map(tag => (
                <span key={tag} className="mono" style={{
                  fontSize: 10,
                  letterSpacing: '0.14em',
                  textTransform: 'uppercase',
                  padding: '4px 10px',
                  borderRadius: 0,
                  background: 'rgba(20,20,15,.85)',
                  color: 'var(--paper)',
                }}>{tag}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Section eyebrow="◆ 01 · context" title="Why this needed redesigning">
        <p style={{
          fontSize: 17,
          lineHeight: 1.7,
          color: 'var(--ink-2)',
          maxWidth: '64ch',
        }}>
          {cs.context}
        </p>
      </Section>

      <Section eyebrow="◆ 02 · process" title="How I worked through it">
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr',
          gap: 0,
          borderTop: '1px solid var(--line-2)',
        }}>
          {cs.process.map((step, i) => (
            <div key={i} style={{
              display: 'grid',
              gridTemplateColumns: '80px 1fr',
              gap: 32,
              padding: '32px 0',
              borderBottom: '1px solid var(--line-2)',
              alignItems: 'start',
            }} className="proc-row">
              <div className="serif" style={{
                fontStyle: 'normal',
                fontSize: 40,
                lineHeight: 1,
                color: 'var(--paint-r)',
              }}>
                {String(i + 1).padStart(2, '0')}
              </div>
              <div>
                <h3 className="serif" style={{
                  fontSize: 24,
                  lineHeight: 1.2,
                  letterSpacing: '-0.015em',
                  color: 'var(--ink)',
                  marginBottom: 12,
                }}>
                  {step.heading}
                </h3>
                <p style={{
                  fontSize: 15,
                  lineHeight: 1.7,
                  color: 'var(--ink-2)',
                  maxWidth: '60ch',
                }}>
                  {step.body}
                </p>
                {step.image && (
                  <div style={{
                    position: 'relative',
                    marginTop: 20,
                    aspectRatio: '16 / 10',
                    maxWidth: 640,
                    borderRadius: 0,
                    border: '1px solid var(--line-2)',
                    overflow: 'hidden',
                  }}>
                    <Image
                      src={step.image}
                      alt={step.imageAlt || step.heading || `${project.title} process image`}
                      fill
                      style={{ objectFit: 'cover' }}
                      sizes="(max-width: 880px) 100vw, 640px"
                    />
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section eyebrow="◆ 03 · solution" title="What shipped">
        {cs.solution.map((s, i) => (
          <div key={i} style={{ marginBottom: 24 }}>
            {s.heading && (
              <h3 className="serif" style={{
                fontSize: 22,
                lineHeight: 1.2,
                letterSpacing: '-0.015em',
                color: 'var(--ink)',
                marginBottom: 10,
              }}>{s.heading}</h3>
            )}
            <p style={{
              fontSize: 17,
              lineHeight: 1.7,
              color: 'var(--ink-2)',
              maxWidth: '64ch',
            }}>{s.body}</p>
            {s.image && (
              <div style={{
                position: 'relative',
                marginTop: 20,
                aspectRatio: '16 / 10',
                maxWidth: 800,
                borderRadius: 0,
                border: '1px solid var(--line-2)',
                overflow: 'hidden',
              }}>
                <Image
                  src={s.image}
                  alt={s.imageAlt || s.heading || `${project.title} solution image`}
                  fill
                  style={{ objectFit: 'cover' }}
                  sizes="(max-width: 880px) 100vw, 800px"
                />
              </div>
            )}
          </div>
        ))}
      </Section>

      <Section eyebrow="◆ 04 · impact" title="What it moved">
        <ReceiptImpact slug={project.slug} impact={cs.impact} headline={project.impact} />
      </Section>

      <section style={{
        padding: '60px 32px 100px',
        maxWidth: 1180,
        margin: '0 auto',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        gap: 24,
        flexWrap: 'wrap',
        borderTop: '1px solid var(--line-2)',
        marginTop: 60,
      }}>
        <Link href="/landedalotofinterviews/sanjana#work" className="mono" style={{
          fontSize: 12,
          letterSpacing: '0.14em',
          textTransform: 'uppercase',
          color: 'var(--mute)',
        }}>
          all work
        </Link>
        {next && (
          <Link href={`/landedalotofinterviews/sanjana/work/${next.slug}`} style={{
            textAlign: 'right',
            display: 'block',
          }}>
            <span className="mono" style={{
              display: 'block',
              fontSize: 10.5,
              letterSpacing: '0.14em',
              textTransform: 'uppercase',
              color: 'var(--mute)',
              marginBottom: 6,
            }}>next case study</span>
            <span className="serif" style={{
              fontSize: 28,
              letterSpacing: '-0.015em',
              lineHeight: 1,
            }}>{next.title}</span>
          </Link>
        )}
      </section>

      <style>{`
        @media (max-width: 880px) {
          .cs-hero { grid-template-columns: 1fr !important; padding: 48px 36px !important; }
          .proc-row { grid-template-columns: 1fr !important; gap: 12px !important; }
        }
      `}</style>
    </article>
  )
}

function ReceiptImpact({ slug, impact, headline }: { slug: string; impact: string; headline: string }) {
  const now = new Date()
  const dateStr = now.toLocaleDateString('en-US', { day: '2-digit', month: 'short', year: 'numeric' }).toUpperCase()
  return (
    <div style={{
      maxWidth: 460,
      background: 'var(--porcelain)',
      padding: '28px 24px',
      fontFamily: 'var(--font-geist-mono), monospace',
      fontSize: 12,
      color: 'var(--ink)',
      boxShadow: '0 14px 26px -16px rgba(20,20,15,.25), 0 2px 4px rgba(20,20,15,.06)',
      /* zig-zag perforation on top + bottom */
      clipPath:
        'polygon(0 6px, 4% 0, 8% 6px, 12% 0, 16% 6px, 20% 0, 24% 6px, 28% 0, 32% 6px, 36% 0, 40% 6px, 44% 0, 48% 6px, 52% 0, 56% 6px, 60% 0, 64% 6px, 68% 0, 72% 6px, 76% 0, 80% 6px, 84% 0, 88% 6px, 92% 0, 96% 6px, 100% 0, 100% calc(100% - 6px), 96% 100%, 92% calc(100% - 6px), 88% 100%, 84% calc(100% - 6px), 80% 100%, 76% calc(100% - 6px), 72% 100%, 68% calc(100% - 6px), 64% 100%, 60% calc(100% - 6px), 56% 100%, 52% calc(100% - 6px), 48% 100%, 44% calc(100% - 6px), 40% 100%, 36% calc(100% - 6px), 32% 100%, 28% calc(100% - 6px), 24% 100%, 20% calc(100% - 6px), 16% 100%, 12% calc(100% - 6px), 8% 100%, 4% calc(100% - 6px), 0 100%)',
    }}>
      <div style={{ textAlign: 'center', letterSpacing: '0.2em', fontSize: 11, fontWeight: 700, marginBottom: 18 }}>
        STUDIO · SANJANA L.
      </div>
      <div style={{ textAlign: 'center', fontSize: 10, color: 'var(--mute)', marginBottom: 22, letterSpacing: '0.1em' }}>
        IMPACT RECEIPT · {dateStr}
      </div>
      <div style={{ borderTop: '1px dashed rgba(20,20,15,.35)', marginBottom: 14 }} />
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
        <span style={{ color: 'var(--mute)' }}>Project</span>
        <span style={{ fontWeight: 700 }}>/{slug}</span>
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
        <span style={{ color: 'var(--mute)' }}>Outcome</span>
        <span style={{ fontWeight: 700, color: 'var(--paint-g)' }}>↑ {headline}</span>
      </div>
      <div style={{ borderTop: '1px dashed rgba(20,20,15,.35)', margin: '16px 0' }} />
      <div className="serif" style={{
        fontStyle: 'normal',
        fontSize: 17,
        lineHeight: 1.4,
        letterSpacing: '-0.005em',
        color: 'var(--ink)',
      }}>
        {impact}
      </div>
      <div style={{ borderTop: '1px dashed rgba(20,20,15,.35)', margin: '20px 0 14px' }} />
      <div style={{
        textAlign: 'center', letterSpacing: '0.12em', fontSize: 9,
        color: 'var(--mute)',
      }}>
        THANK YOU FOR THE WORK
      </div>
      <div style={{
        marginTop: 14,
        height: 24,
        background: 'repeating-linear-gradient(90deg, var(--ink) 0 2px, transparent 2px 5px, var(--ink) 5px 6px, transparent 6px 11px)',
      }} />
    </div>
  )
}

function Section({
  eyebrow, title, children,
}: { eyebrow: string; title: string; children: React.ReactNode }) {
  return (
    <section style={{
      padding: '80px 32px 0',
      maxWidth: 1180,
      margin: '0 auto',
    }}>
      <div className="eyebrow" style={{ marginBottom: 14 }}>{eyebrow}</div>
      <h2 className="serif" style={{
        fontSize: 'clamp(36px, 4.5vw, 60px)',
        lineHeight: 1.02,
        letterSpacing: '-0.025em',
        marginBottom: 36,
      }}>{title}</h2>
      {children}
    </section>
  )
}
