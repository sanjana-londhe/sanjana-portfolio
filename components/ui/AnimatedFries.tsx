'use client'

export default function AnimatedFries({ style }: { style: React.CSSProperties }) {
  return (
    <div className="fries-wrap" style={{ position: 'absolute', width: 80, height: 80, ...style }}>
      <style>{`
        /* Cup tips over */
        @keyframes cup-fall {
          0%   { transform: rotate(0deg); }
          55%  { transform: rotate(75deg); }
          80%  { transform: rotate(105deg) translate(3px, 4px); }
          100% { transform: rotate(108deg) translate(4px, 5px); }
        }
        /* Each fry scatters a different direction */
        @keyframes fry-a {
          0%   { transform: translate(0,0) rotate(0deg); }
          100% { transform: translate(-11px,-16px) rotate(-60deg); }
        }
        @keyframes fry-b {
          0%   { transform: translate(0,0) rotate(0deg); }
          100% { transform: translate(-5px,-20px) rotate(-22deg); }
        }
        @keyframes fry-c {
          0%   { transform: translate(0,0) rotate(0deg); }
          100% { transform: translate(1px,-18px) rotate(8deg); }
        }
        @keyframes fry-d {
          0%   { transform: translate(0,0) rotate(0deg); }
          100% { transform: translate(9px,-14px) rotate(42deg); }
        }
        @keyframes fry-e {
          0%   { transform: translate(0,0) rotate(0deg); }
          100% { transform: translate(14px,-9px) rotate(70deg); }
        }

        /* Resting state — no animation */
        .fries-wrap .cup-g,
        .fries-wrap .fry-g { animation: none; }

        /* transform-box so origin works on SVG elements */
        .fries-wrap .cup-g {
          transform-box: fill-box;
          transform-origin: 50% 90%;
        }
        .fries-wrap .fry-g {
          transform-box: fill-box;
          transform-origin: 50% 100%;
        }

        /* Trigger animations on hover */
        .fries-wrap:hover .cup-g {
          animation: cup-fall 0.55s cubic-bezier(0.36, 0, 0.66, -0.56) forwards;
        }
        .fries-wrap:hover .fry-a {
          animation: fry-a 0.45s ease-out 0.08s forwards;
        }
        .fries-wrap:hover .fry-b {
          animation: fry-b 0.45s ease-out 0.12s forwards;
        }
        .fries-wrap:hover .fry-c {
          animation: fry-c 0.45s ease-out 0.06s forwards;
        }
        .fries-wrap:hover .fry-d {
          animation: fry-d 0.45s ease-out 0.14s forwards;
        }
        .fries-wrap:hover .fry-e {
          animation: fry-e 0.4s ease-out 0.04s forwards;
        }
      `}</style>

      <svg viewBox="0 0 32 32" width="80" height="80" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* ── Fries (behind cup, scatter on hover) ── */}
        <g className="fry-g fry-a">
          <rect x="7"   y="3" width="3"   height="13" rx="1.5"  fill="#FCD53F"/>
          <rect x="7"   y="3" width="3"   height="3"  rx="1.5"  fill="#ca8a04"/>
        </g>
        <g className="fry-g fry-b">
          <rect x="11"  y="1" width="3"   height="15" rx="1.5"  fill="#facc15"/>
          <rect x="11"  y="1" width="3"   height="3"  rx="1.5"  fill="#ca8a04"/>
        </g>
        <g className="fry-g fry-c">
          <rect x="15"  y="2" width="3"   height="14" rx="1.5"  fill="#FCD53F"/>
          <rect x="15"  y="2" width="3"   height="3"  rx="1.5"  fill="#a16207"/>
        </g>
        <g className="fry-g fry-d">
          <rect x="19"  y="4" width="3"   height="12" rx="1.5"  fill="#facc15"/>
          <rect x="19"  y="4" width="3"   height="3"  rx="1.5"  fill="#ca8a04"/>
        </g>
        <g className="fry-g fry-e">
          <rect x="23"  y="5" width="2.5" height="11" rx="1.25" fill="#FCD53F"/>
          <rect x="23"  y="5" width="2.5" height="2.5" rx="1.25" fill="#ca8a04"/>
        </g>

        {/* ── Cup (in front, falls over) ── */}
        <g className="cup-g">
          {/* Body */}
          <path fill="#CA0B4A" d="M5 13 L27 13 L24 30 L8 30 Z"/>
          {/* Stripes */}
          <rect x="7"  y="13" width="4" height="17" fill="#a01040"/>
          <rect x="14" y="13" width="4" height="17" fill="#a01040"/>
          <rect x="21" y="13" width="4" height="17" fill="#a01040"/>
          {/* Top rim */}
          <path fill="#F8312F" d="M5 13 Q16 8 27 13 Q16 18 5 13Z"/>
          {/* Shine */}
          <path fill="rgba(255,255,255,0.18)" d="M6 14 Q10 11.5 14 13.5 Q10 15.5 6 14Z"/>
        </g>
      </svg>
    </div>
  )
}
