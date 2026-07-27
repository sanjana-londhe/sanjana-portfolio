import Link from 'next/link'

const PAGES = [
  { label: 'Home',  href: '/' },
  { label: 'Work',  href: '/work' },
  { label: 'About', href: '/about' },
  { label: 'Interests', href: '/now' },
]

const CONNECT = [
  { label: 'LinkedIn',    href: 'https://www.linkedin.com/in/sanjanalondhe/' },
  { label: 'X (Twitter)', href: 'https://x.com/Sanjana_Londhe' },
  { label: 'GitHub',      href: 'https://github.com/sanjana-londhe' },
]

const RESOURCES = [
  { label: 'Résumé.pdf', href: '/download/sanjana_londhe_resume.pdf' },
  { label: 'Email me',   href: 'mailto:sanjanalondhe81@gmail.com' },
]

export default function Footer() {
  return (
    <>
      <section className="contact" id="contact">
        <div className="foot-wrap">
          <span className="contact-label">Get in touch</span>
          <h2 className="serif contact-h2">
            Let&rsquo;s build something<br /><em>worth using.</em>
          </h2>
          <p className="contact-sub">Share what you&rsquo;re building, and I&rsquo;ll help shape the design direction with clarity and care.</p>
          <div className="contact-links">
            <a href="mailto:sanjanalondhe81@gmail.com" className="hero-link-style">Get in touch →</a>
          </div>
        </div>
      </section>

      <div className="wordmark">SanjanaLondhe</div>

      <footer className="site-footer">
        <div className="foot-wrap">
          <div className="foot-cols">
            <FootCol title="Navigation" items={PAGES} />
            <FootCol title="Connect" items={CONNECT} />
            <FootCol title="Resources" items={RESOURCES} />
          </div>
          <div className="foot-bottom">
            <span>© MMXXVI Sanjana Londhe. All rights reserved.</span>
            <span>Built with Claude Code, shipped with Vercel</span>
          </div>
        </div>
      </footer>

      <style>{`
        .foot-wrap { max-width: 1180px; margin: 0 auto; padding: 0 32px; }
        .contact { border-top: 1px solid var(--line-2); text-align: center; padding: 90px 0; }
        .contact-label { display: block; margin-bottom: 18px; color: var(--mute); font-size: 15px; text-transform: uppercase; letter-spacing: 0.06em; }
        .contact-h2 { font-weight: 600; font-size: clamp(34px, 5vw, 54px); letter-spacing: -0.04em; line-height: 1.15; color: var(--ink); }
        .contact-h2 em { font-style: italic; font-weight: 400; color: var(--mute); }
        .contact-sub { font-size: 18px; color: var(--mute); max-width: 44ch; margin: 20px auto 0; line-height: 1.6; }
        .contact-links { display: flex; gap: 28px; margin: 32px auto 0; justify-content: center; align-items: center; flex-wrap: wrap; }
        .hero-link-style { display: inline-flex; align-items: center; gap: 6px; font-size: 17px; font-weight: 500; color: var(--ink); border-bottom: 1px solid var(--ink); padding-bottom: 2px; }
        .hero-link-style:hover { gap: 10px; transition: gap .15s ease; }
        .wordmark {
          text-align: center; font-weight: 700; letter-spacing: -0.05em;
          font-size: clamp(66px, 15vw, 192px); line-height: 1;
          color: var(--line-2);
          padding: 40px 0 20px; overflow: hidden; white-space: nowrap;
        }
        .site-footer { border-top: 1px solid var(--line-2); padding: 44px 0 28px; }
        .foot-cols { display: grid; grid-template-columns: repeat(3, auto); gap: 56px; justify-content: start; }
        .foot-cols h5 { font-size: 13px; text-transform: uppercase; letter-spacing: 0.07em; color: var(--mute-2); font-weight: 600; margin-bottom: 14px; }
        .foot-col { display: flex; flex-direction: column; gap: 9px; }
        .foot-cols a { font-size: 16px; color: var(--mute); }
        .foot-cols a:hover { color: var(--ink); }
        .foot-bottom { display: flex; justify-content: space-between; flex-wrap: wrap; gap: 10px; margin-top: 40px; padding-top: 20px; border-top: 1px solid var(--line-2); font-size: 14.5px; color: var(--mute-2); }
        @media (max-width: 600px) {
          .foot-cols { grid-template-columns: 1fr 1fr; gap: 32px; }
          .wordmark { display: none; }
        }
      `}</style>
    </>
  )
}

function FootCol({ title, items }: { title: string; items: { label: string; href: string }[] }) {
  return (
    <div className="foot-col">
      <h5>{title}</h5>
      {items.map(it => (
        it.href.startsWith('http') || it.href.startsWith('mailto') ? (
          <a key={it.label} href={it.href}>{it.label}</a>
        ) : (
          <Link key={it.label} href={it.href}>{it.label}</Link>
        )
      ))}
    </div>
  )
}
