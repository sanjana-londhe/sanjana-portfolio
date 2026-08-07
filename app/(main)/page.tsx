import type { Metadata } from 'next'
import Link from 'next/link'
import { testimonials } from '@/content/testimonials'
import { Band, Eyebrow, Feature, StatPair } from './parts'
import Reveal from './Reveal'
import UIRail from './UIRail'
import Testimonials from './Testimonials'
import FAQAccordion from './FAQAccordion'

const SHARE_DESCRIPTION = "Hi, I'm Sanjana, I design for how people build, test, and ship with AI. Currently working on making complex agent systems legible and functional."

export const metadata: Metadata = {
  title: 'Sanjana Londhe — Product Designer',
  description: SHARE_DESCRIPTION,
  openGraph: {
    title: 'Sanjana Londhe — Product Designer',
    description: SHARE_DESCRIPTION,
    images: [
      {
        url: '/images/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Sanjana Londhe',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Sanjana Londhe — Product Designer',
    description: SHARE_DESCRIPTION,
    images: ['/images/og-image.jpg'],
  },
}

const FAQ = [
  { q: 'What do you actually do?', a: 'I design the tools AI teams use to build, test and ship agents — evaluation workbenches, simulation surfaces, trace debugging, prompt management. Most of the work is making systems that are already powerful become legible.' },
  { q: 'What are you working on now?', a: 'Product Designer II at FutureAGI, leading design across AI-native features and core user experiences. Right now that means making complex agent systems legible, not just functional.' },
  { q: 'How do you work with engineers?', a: 'Early and in the open. I bring three thin directions to engineering before committing to one, because it is cheaper to learn a direction is wrong over coffee than after a sprint.' },
  { q: 'Are you available?', a: 'Open to conversations. Email is the fastest way to reach me — sanjanalondhe81@gmail.com.' },
]

export default function IterationHome() {
  return (
    <>
      <Band id="overview" className="mast" pad={false} ticks={false}>
        <h2><span className="hl">I&rsquo;m Sanjana, a designer who builds</span></h2>
        <p>
          I design for how people build, test, and ship with AI. Currently working on
          making complex agent systems legible and functional.
        </p>

        <div className="cta">
          <Link href="/work" className="btn solid brk">See the work <kbd>W</kbd></Link>
          <a href="mailto:sanjanalondhe81@gmail.com" className="btn brk">Get in touch <kbd>G</kbd></a>
        </div>
      </Band>

      <Band className="media" pad={false}>
        <video
          src="/videos/home-reel-v3.mp4"
          autoPlay
          loop
          muted
          playsInline
          aria-label="Showreel of interface work"
        />
      </Band>

      <Band id="loop" className="statement" pad={false} ticks={false}>
        <Eyebrow center>Built for clarity and craft</Eyebrow>
        <Reveal
          lead="Turning"
          text="powerful-but-opaque AI systems into surfaces a person can actually read — tracing what happened, evaluating whether it was good, and closing the loop before it reaches production."
        />
      </Band>

      <Feature
        id="workbench"
        kicker="Prompt infrastructure"
        title="Version control for prompt engineering"
        body={[]}
        points={[
          '2× faster prompt iterations',
          'Better cross-functional collaboration',
          'Centralized prompt management and reuse across the platform',
          '↑ Adopted by ML engineering',
        ]}
        href="/work/workbench"
        img="/images/projects/workbench-cover-figma.webp"
      />

      <Feature
        id="simulation"
        kicker="Evaluation"
        title="Simulate agents before they ship"
        body={[]}
        points={[
          '60–70% reduction in testing effort through automated scenario generation',
          '50% cut in pre-production validation time',
          '2× faster issue detection before launch',
          '↑ 3 teams running simulations in beta without engineering support',
        ]}
        href="https://www.figma.com/deck/0ocjWH0gT9aSC1RBTqyRY7/Agent-simulation-casestudy?node-id=1-175&t=Wchn9lFRrCzyOj8m-1&scaling=min-zoom&content-scaling=fixed&page-id=0%3A1"
        img="/images/projects/simulation-cover-figma.webp"
      />

      <Feature
        id="orin"
        kicker="Side project"
        title="A quiet surface for the in-between work"
        body={[]}
        points={[
          'Captures, plans, and closes the loop on the in-between work',
          'Designed, built and shipped solo, end to end',
          'Used daily to run my own work',
        ]}
        href="https://orin-hazel.vercel.app"
        linkLabel="Open the live app"
        img="/images/projects/orin-cover-figma.webp"
      />

      <StatPair
        items={[
          { value: '4.5+', note: 'Years designing across AI tooling, fintech and consumer products' },
          { value: '12',   note: 'Products shipped, from internal evaluation tooling to consumer apps' },
        ]}
      />

      <div className="band-head" id="craft">
        <div>
          <h2>A little of the craft</h2>
          <p className="band-subtext">Interfaces, shipped</p>
        </div>
        <Link href="/work" className="learn">See all work</Link>
      </div>
      <UIRail />

      <div className="band-head" id="words">
        <div>
          <h2>Kind words</h2>
          <p className="band-subtext">From people I&rsquo;ve worked with</p>
        </div>
        <span className="count mono">{testimonials.length} references</span>
      </div>
      <Testimonials items={testimonials} />

      <Band id="faq" className="container-section" pad={false}>
        <div className="band-head-inner">
          <h2>Questions &amp; answers</h2>
        </div>
        <FAQAccordion items={FAQ} />
      </Band>
    </>
  )
}
