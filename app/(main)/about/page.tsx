import type { Metadata } from 'next'
import { timeline } from '@/content/timeline'
import { Band, Eyebrow, Rows, StatPair, PillRow } from '../parts'
import Reveal from '../Reveal'

export const metadata: Metadata = {
  title: 'About — Sanjana Londhe',
  description: 'About Sanjana Londhe — product designer based in Bangalore.',
}

const GALLERY_ROW_1 = [
  '/images/gallery/img_1811.webp',
  '/images/gallery/img_0240.webp',
  '/images/gallery/img_5793.webp',
  '/images/gallery/img_2222.webp',
  '/images/gallery/img_4863.webp',
  '/images/gallery/img_8431.webp',
  '/images/gallery/img_7635.webp',
  '/images/gallery/img_7013.webp',
]

const GALLERY_ROW_2 = [
  '/images/gallery/img_8668.webp',
  '/images/gallery/img_2499_original.webp',
  '/images/gallery/img_7799.webp',
  '/images/gallery/img_4063.webp',
  '/images/gallery/img_1580.webp',
  '/images/gallery/img_8517.webp',
  '/images/gallery/img_2167.webp',
  '/images/gallery/img_1586.webp',
]

const GLANCE = [
  { k: 'Based in',        v: 'Bangalore, India' },
  { k: 'Currently',       v: 'Product Designer II, FutureAGI' },
  { k: 'Focus',           v: 'AI tooling, evaluation, agent UX' },
  { k: 'Designing since', v: '2022' },
  { k: 'Works in',        v: 'Figma, Framer, Claude Code' },
]

const TOOLKIT = {
  Tools:   ['Figma', 'Pencil & paper', 'Claude Code', 'ChatGPT', 'Framer', 'Notion'],
  Methods: ['User research', 'Design systems', 'Prototyping', 'Workshop facilitation', 'Funnel analysis', 'IA', '0→1'],
  Domains: ['B2B SaaS', 'Fintech', 'AI tooling', 'Mobile commerce', 'Internal tooling', 'Evaluation'],
}

const PRINCIPLES = [
  { n: '00', tag: 'Research',  title: 'Ask better questions.',    body: 'Good design starts with understanding the problem, not the surface. I sit with the people doing the work before proposing anything.' },
  { n: '01', tag: 'Iteration', title: 'Learn by shipping.',       body: 'Real feedback beats assumptions. Prototype the moment people open first, iterate on just that, then sequence the rest around it.' },
  { n: '02', tag: 'Clarity',   title: 'Make it easy to explain.', body: 'If it is confusing to describe, it is probably confusing to use.' },
  { n: '03', tag: 'Craft',     title: 'Notice the small things.', body: 'The empty state, the error copy, the moment a long-running job returns — that is what people remember.' },
]

export default function IterationInfo() {
  return (
    <>
      <Band className="mast" pad={false}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="mast-profile" src="/images/stickers/group.webp" alt="" aria-hidden="true" />
        <h2><span className="hl">Hi, I&rsquo;m Sanjana</span></h2>
        <p>
          A Bangalore-based product designer who believes the best products come from paying
          attention to people, to details, and to the tiny moments that often go unnoticed.{' '}
          <span className="dim">
            When I&rsquo;m not pushing pixels, you&rsquo;ll probably find me doodling in a
            notebook, collecting random stickers, reading fiction, or convincing friends to
            spend a Sunday morning at Cubbon Park.
          </span>
        </p>
      </Band>

      <Band className="statement" pad={false}>
        <Eyebrow center>How I think about the work</Eyebrow>
        <Reveal
          lead="Most"
          text="of my job is not adding surface — it is finding the one question that lets the surface stay narrow, then making the result easy enough to explain that nobody needs a walkthrough."
        />
      </Band>

      <div className="band-head">
        <h2>At a glance</h2>
      </div>
      <Rows rows={GLANCE.map(g => ({ title: g.k, kind: g.v, href: null }))} />

      <div className="band-head">
        <div>
          <Eyebrow>What I bring</Eyebrow>
          <h2>Toolkit</h2>
        </div>
      </div>
      {Object.entries(TOOLKIT).map(([label, items]) => (
        <PillRow key={label} label={label} items={items} />
      ))}

      <div className="band-head">
        <div>
          <Eyebrow>Four rules I keep coming back to</Eyebrow>
          <h2>How I work</h2>
        </div>
      </div>
      <Rows rows={PRINCIPLES.map(p => ({
        title: p.title, kind: p.body, meta: p.tag, right: p.n, href: null,
      }))} />

      <StatPair
        items={[
          { value: '4.5+', note: 'Years designing across AI tooling, fintech and consumer products' },
          { value: '4',    note: 'Companies, from consumer media to AI-native platforms' },
        ]}
      />

      <div className="band-head">
        <h2>Experience</h2>
        <span className="count mono">{timeline.length} roles</span>
      </div>
      <Rows rows={timeline.map(t => ({
        title: t.company, kind: t.role, right: t.dateRange, href: null,
      }))} />

      <div className="band-head" id="words">
        <h2>Off-screen hours</h2>
      </div>
      {[GALLERY_ROW_1, GALLERY_ROW_2].map((row, ri) => (
        <div className="photo-marquee" key={ri}>
          <div className={`photo-marquee-track ${ri === 1 ? 'is-reverse' : ''}`}>
            {[...row, ...row].map((src, i) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img key={i} src={src} alt="" aria-hidden={i >= row.length || undefined} />
            ))}
          </div>
        </div>
      ))}
    </>
  )
}
