import { Project } from '@/lib/types'

export const projects: Project[] = [
  {
    slug: 'onboarding-redesign',
    title: 'Onboarding Redesign',
    subtext: 'Simplifying first-run for a B2B SaaS platform',
    impact: '↑ 34% task completion rate',
    thumbnail: '/images/projects/onboarding.webp',
    thumbnailAlt: 'Onboarding redesign screens showing the new step-by-step flow',
    tags: ['UX Research', 'Product Design', 'SaaS'],
    caseStudy: {
      hero: {
        summary: 'Redesigning the onboarding flow to reduce time-to-value and help users reach their first meaningful moment faster.',
        role: 'Lead Product Designer',
        timeline: '3 months',
        platform: 'Web (B2B SaaS)',
      },
      context: 'New users were dropping off within the first session. Analytics showed a 66% abandonment rate during onboarding, with most exits happening at step 3 of 6. The product had grown organically and the flow reflected that — patchy, inconsistent, and asking for too much too soon.',
      process: [
        {
          heading: 'Research',
          body: 'Ran 12 user interviews with both churned and retained users. Identified three core drop-off triggers: unclear value proposition at sign-up, too many required fields before the aha moment, and no feedback on progress.',
        },
        {
          heading: 'Ideation',
          body: 'Workshopped 5 flow variants with the product and engineering team. Converged on a progressive disclosure model — defer everything non-essential until after the user\'s first success moment.',
        },
        {
          heading: 'Iteration',
          body: 'Built 3 prototype iterations in Figma. Tested each with 6 participants. Iterated on microcopy, step count, and the success state screen until completion rates in testing hit 80%.',
          image: '/images/projects/onboarding-wireframes.webp',
          imageAlt: 'Wireframes showing the three onboarding flow iterations',
        },
      ],
      solution: [
        {
          heading: 'Final Design',
          body: 'A 3-step flow (down from 6) that gets users to their first value moment in under 2 minutes. Required fields reduced by 60%. Progress bar replaced with a milestone indicator that celebrates completion.',
          image: '/images/projects/onboarding-final.webp',
          imageAlt: 'Final onboarding screens',
        },
      ],
      impact: '↑ 34% task completion rate within 6 weeks of launch. Average time-to-value dropped from 11 minutes to 4 minutes. Support tickets related to onboarding confusion fell by 48%.',
      next: 'design-system',
    },
  },
  {
    slug: 'design-system',
    title: 'Design System 2.0',
    subtext: 'Building a scalable component library from scratch',
    impact: 'Shipped to 2M+ users',
    thumbnail: '/images/projects/design-system.webp',
    thumbnailAlt: 'Design system component library showing tokens, components, and documentation',
    tags: ['Design Systems', 'Figma', 'Documentation'],
    caseStudy: {
      hero: {
        summary: 'Building a shared design language and component library that a 30-person engineering team could actually use.',
        role: 'Design Systems Lead',
        timeline: '6 months',
        platform: 'Web + Mobile',
      },
      context: 'The product had accumulated 4 years of inconsistency — 6 different button styles, 3 typefaces, and no shared token system. Every new feature meant reinventing the wheel. Designer-to-engineer handoff was painful.',
      process: [
        {
          heading: 'Audit',
          body: 'Catalogued every UI pattern across 40+ screens. Found 214 unique component variants that could be consolidated into 38 base components. Presented findings to leadership to secure 6-month commitment.',
        },
        {
          heading: 'Token architecture',
          body: 'Defined semantic token layers: primitive → semantic → component. Built in Figma variables with light/dark mode support from day one.',
        },
      ],
      solution: [
        {
          heading: 'Component library',
          body: '211 components shipped across 38 base patterns. Full Storybook documentation. Figma library connected to production via design tokens pipeline.',
          image: '/images/projects/design-system-final.webp',
          imageAlt: 'Design system component grid',
        },
      ],
      impact: 'Adopted by all 8 product teams within 3 months. New feature UI delivery time reduced by 40%. Used across 2M+ users in production.',
      next: 'mobile-checkout',
    },
  },
  {
    slug: 'mobile-checkout',
    title: 'Mobile Checkout Flow',
    subtext: 'Reducing drop-off on a high-traffic e-commerce app',
    impact: '↓ 22% drop-off rate',
    thumbnail: '/images/projects/checkout.webp',
    thumbnailAlt: 'Mobile checkout flow screens showing the simplified payment experience',
    tags: ['Mobile', 'E-commerce', 'Conversion'],
    caseStudy: {
      hero: {
        summary: 'Redesigning the mobile checkout experience to remove friction and recover lost revenue.',
        role: 'Senior Product Designer',
        timeline: '2 months',
        platform: 'iOS + Android',
      },
      context: 'Mobile accounted for 68% of traffic but only 31% of conversions. Heatmaps and session recordings pointed to the payment step as the primary abandonment point.',
      process: [
        {
          heading: 'Funnel analysis',
          body: 'Mapped the full checkout funnel across 10,000 sessions. Identified 4 critical drop-off points: address entry, shipping selection, payment input, and order review.',
        },
        {
          heading: 'Competitive audit',
          body: 'Benchmarked 8 e-commerce apps. Found patterns around auto-fill, saved payment methods, and progress indication that we were missing.',
        },
      ],
      solution: [
        {
          heading: 'Simplified flow',
          body: 'Collapsed 5 screens into 3. Added Apple Pay and Google Pay as primary options. Auto-filled address from device. Showed order summary persistently in a sticky footer.',
          image: '/images/projects/checkout-final.webp',
          imageAlt: 'Final mobile checkout screens',
        },
      ],
      impact: '↓ 22% drop-off rate at the payment step. Mobile conversion rate increased from 31% to 41% within 8 weeks of launch.',
      next: 'onboarding-redesign',
    },
  },
]
