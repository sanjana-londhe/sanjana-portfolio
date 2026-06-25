export type OldWorkItem = {
  title: string
  subtext: string
  thumbnail?: string
  thumbnailAlt?: string
  externalLink?: string
}

export const oldWork: OldWorkItem[] = [
  {
    title: 'The Good Creator Co.',
    subtext: 'A SaaS platform connecting influencers with brands and small businesses for barter or paid campaigns.',
    thumbnail: '/images/projects/good-creator-co.png',
    thumbnailAlt: 'The Good Creator Co. product screens',
    externalLink: 'https://www.figma.com/proto/6IjeovpjwRZpEKU0yhoIPz/GCC-casestudy?node-id=13-206&t=YEgpcQI49Uu0Xk0T-1&scaling=contain&content-scaling=fixed&page-id=0%3A1',
  },
  {
    title: 'FlyFin Membership Program',
    subtext: 'Helping freelancers in their financial journey by providing premium services. Nov 2023 – Jan 2024.',
    thumbnail: '/images/projects/flyfin-membership.png',
    thumbnailAlt: 'FlyFin membership program app screen',
    externalLink: 'https://www.figma.com/proto/bFiWN5BgMZjCX35EGmYvcV/FlyFin-Casestudy?node-id=3-83&t=U7qUFLvJXMs30Cin-1&scaling=scale-down&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=3%3A83',
  },
  {
    title: 'SW Premier League',
    subtext: 'A cricket prediction game for ScoopWhoop, letting fans predict IPL match outcomes, climb a live leaderboard, and win prizes through the season.',
    thumbnail: '/images/projects/sw-premier-league.png',
    thumbnailAlt: 'SW Premier League prediction game screens',
    externalLink: 'https://app.notion.com/p/sanjanaa/ScoopWhoop-Live-on-31st-March-3f5e5fd8f6d945859abfd10da7178d81?source=copy_link',
  },
]
