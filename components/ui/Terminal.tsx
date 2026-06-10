import type { CSSProperties, ReactNode } from 'react'

type TerminalProps = {
  title?:   string
  branch?:  string
  children: ReactNode
  style?:   CSSProperties
}

/**
 * Dark terminal window — colors hardcoded so it stays dark regardless of page theme.
 * Looks like a real macOS terminal panel sitting on the page.
 */
export default function Terminal({ title, branch, children, style }: TerminalProps) {
  return (
    <div className="term" style={style}>
      <div className="term-bar">
        <span className="d r" />
        <span className="d y" />
        <span className="d g" />
        {title && <span className="term-title">{title}</span>}
      </div>

      <div className="term-body">{children}</div>

      <div className="term-foot">
        <span className="term-ps">
          &gt; <span className="term-caret" aria-hidden />
        </span>
        {branch && (
          <span className="term-branch">
            <i>⚡</i>
            {branch}
          </span>
        )}
      </div>

      <style>{`
        .term {
          border: 1px solid #3A2E25;
          border-radius: 8px;
          overflow: hidden;
          background: #181210;
          box-shadow: 0 24px 60px -30px rgba(46, 28, 7, 0.4), 0 4px 12px -4px rgba(0, 0, 0, 0.18);
          font-size: 13px;
          font-family: var(--font-plex-mono), ui-monospace, monospace;
        }
        .term-bar {
          display: flex;
          align-items: center;
          gap: 7px;
          padding: 10px 14px;
          background: #15100C;
          border-bottom: 1px solid #2A201A;
        }
        .term-bar .d {
          width: 10px; height: 10px; border-radius: 50%;
          background: #2D241D;
        }
        .term-bar .d.r { background: #E07457 }
        .term-bar .d.y { background: #D8B36C }
        .term-bar .d.g { background: #9CC587 }
        .term-title {
          margin-left: 8px;
          color: #A89888;
          font-size: 12px;
          letter-spacing: 0.02em;
        }
        .term-body {
          padding: 18px;
          color: #D6CFBE;
          min-height: 200px;
        }
        .term-body .ln { display: block; white-space: pre-wrap }
        .term-body .pmt { color: #A89888 }
        .term-body .cmd { color: #F1EFE2 }
        .term-body .hl  { color: #D4875A; font-weight: 500 }
        .term-body .dim { color: #7A6B5E }
        .term-body .ok  { color: #9CC587 }
        .term-body .out { color: #D6CFBE }
        .term-body pre.ascii {
          font-family: inherit;
          font-size: 11.5px;
          line-height: 1.45;
          white-space: pre;
          color: #D6CFBE;
        }
        .term-foot {
          padding: 10px 14px;
          border-top: 1px solid #2A201A;
          background: #15100C;
          display: flex;
          justify-content: space-between;
          align-items: center;
        }
        .term-ps { color: #A89888; font-size: 13px; }
        .term-caret {
          display: inline-block;
          width: 7px;
          height: 13px;
          background: #D4875A;
          vertical-align: -2px;
          margin-left: 2px;
          animation: caret-blink 1s steps(1) infinite;
        }
        .term-branch {
          font-size: 12px;
          color: #A89888;
          letter-spacing: 0.02em;
        }
        .term-branch i {
          font-style: normal;
          color: #D4875A;
          margin-right: 5px;
        }
      `}</style>
    </div>
  )
}
