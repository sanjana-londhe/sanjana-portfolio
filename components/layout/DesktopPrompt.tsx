'use client'

import { useEffect, useState } from 'react'

const STORAGE_KEY = 'desktop-prompt-dismissed'

export default function DesktopPrompt() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const isMobile = window.matchMedia('(max-width: 768px)').matches
    const dismissed = window.sessionStorage.getItem(STORAGE_KEY)
    if (isMobile && !dismissed) {
      setVisible(true)
    }
  }, [])

  function dismiss() {
    window.sessionStorage.setItem(STORAGE_KEY, '1')
    setVisible(false)
  }

  if (!visible) return null

  return (
    <div className="desktop-prompt-overlay" role="dialog" aria-modal="true" aria-labelledby="desktop-prompt-title">
      <div className="desktop-prompt-card">
        <p id="desktop-prompt-title" className="desktop-prompt-title">Best viewed on desktop</p>
        <p className="desktop-prompt-body">
          This site is designed for a larger screen. For the best experience, come back on a desktop or laptop.
        </p>
        <button type="button" className="desktop-prompt-btn" onClick={dismiss}>
          Continue anyway
        </button>
      </div>

      <style jsx>{`
        .desktop-prompt-overlay {
          position: fixed;
          inset: 0;
          z-index: 1000;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 24px;
          background: rgba(31, 31, 31, 0.55);
          backdrop-filter: blur(2px);
        }

        .desktop-prompt-card {
          width: 100%;
          max-width: 340px;
          background: var(--color-surface-cream, #fff8e0);
          color: var(--color-on-cream, #1f1f1f);
          border: 1px solid var(--color-hairline-strong, #c7c7c7);
          border-radius: var(--radius, 0.625rem);
          padding: 28px 24px;
          text-align: center;
          box-shadow: 0 12px 32px rgba(0, 0, 0, 0.18);
        }

        .desktop-prompt-title {
          font-family: var(--font-inter), 'Inter', sans-serif;
          font-weight: 600;
          font-size: 1.05rem;
          margin: 0 0 8px;
        }

        .desktop-prompt-body {
          font-size: 0.9rem;
          line-height: 1.5;
          color: var(--color-steel, #6a6a6a);
          margin: 0 0 20px;
        }

        .desktop-prompt-btn {
          font-family: var(--font-inter), 'Inter', sans-serif;
          font-size: 0.9rem;
          font-weight: 500;
          color: var(--color-on-primary, #fff);
          background: var(--color-primary, #fa520f);
          border: none;
          border-radius: 999px;
          padding: 10px 22px;
          cursor: pointer;
        }

        .desktop-prompt-btn:hover {
          background: var(--color-primary-deep, #cc3a05);
        }
      `}</style>
    </div>
  )
}
