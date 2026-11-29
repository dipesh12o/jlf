export interface NetworkingArticle {
  id: string;
  slug: string;
  title: string;
  category: string;
  readTime: string;
  summary: string;
  keyTakeaways: string[];
  sections: {
    heading: string;
    paragraphs: string[];
  }[];
  featuredOnHome?: boolean;
}

export const networkingArticles: NetworkingArticle[] = [
  {
    id: 'art-1',
    slug: 'how-to-introduce-your-business-effectively',
    title: 'How to Introduce Your Business Effectively',
    category: 'Business Communication',
    readTime: '4 min read',
    featuredOnHome: true,
    summary:
      'A clear, memorable 30-second introduction helps fellow entrepreneurs understand who you serve, what problems you solve, and who to refer to you.',
    keyTakeaways: [
      'Lead with the problem you solve rather than a list of every service you offer.',
      'Name the specific type of customer or situation where your business adds the most value.',
      'Close with one clear referral request so listeners know how to help you.',
    ],
    sections: [
      {
        heading: 'Clarity Beats Volume',
        paragraphs: [
          'In a business networking meeting, trying to list every product or service in thirty seconds often leaves listeners remembering nothing. Instead, focus on one core offering or one distinct customer need.',
          'When fellow members clearly understand one aspect of your work, they can easily recognize that exact need in their daily conversations around Jhunjhunu.',
        ],
      },
      {
        heading: 'A Simple Three-Part Structure',
        paragraphs: [
          'Start with your name and business name, followed by who you help and the outcome you deliver. For example, explain the peace of mind, quality, or time savings your client experiences.',
          'Finish by describing an ideal referral in concrete terms—such as a homeowner renovating a space, a family preparing for a wedding, or a business owner looking to upgrade operations.',
        ],
      },
    ],
  },
  {
    id: 'art-2',
    slug: 'building-meaningful-business-relationships',
    title: 'Building Meaningful Business Relationships',
    category: 'Relationship Building',
    readTime: '5 min read',
    featuredOnHome: true,
    summary:
      'Strong business networks are built on genuine curiosity, reliability, and long-term goodwill rather than transactional exchanges.',
    keyTakeaways: [
      'Schedule one-on-one conversations outside formal meetings to understand how a peer actually works.',
      'Listen for ways you can support another entrepreneur before asking for business.',
      'Consistency in small commitments builds lasting professional credibility.',
    ],
    sections: [
      {
        heading: 'Moving Beyond Surface-Level Introductions',
        paragraphs: [
          'Exchanging business cards is only the first step. Real business trust develops when two entrepreneurs take the time to visit each other’s workplace, understand their standards, and learn what makes their service reliable.',
          'When you have personally seen a member’s craftsmanship or professionalism, recommending them to your own clients feels natural and confident.',
        ],
      },
      {
        heading: 'Playing the Long Game',
        paragraphs: [
          'Sustainable communities thrive when members invest in relationships without keeping an immediate scorecard. Supporting a fellow local business with advice, an introduction, or encouragement strengthens the entire local ecosystem.',
        ],
      },
    ],
  },
  {
    id: 'art-3',
    slug: 'how-to-give-quality-referrals',
    title: 'How to Give Quality Referrals',
    category: 'Referrals & Growth',
    readTime: '4 min read',
    featuredOnHome: true,
    summary:
      'A quality referral is more than passing along a phone number—it is a warm, well-contextualized introduction that sets both parties up for success.',
    keyTakeaways: [
      'Confirm that the prospect is genuinely expecting the call or message.',
      'Share brief context with both the prospect and the member business.',
      'Never refer a business you wouldn’t trust with your own family or closest clients.',
    ],
    sections: [
      {
        heading: 'The Difference Between a Lead and a Referral',
        paragraphs: [
          'A cold phone number is merely a lead. A true referral happens when you have already spoken with the prospective client, explained why you trust the JLF member, and connected the two with mutual consent.',
          'Warm introductions dramatically increase conversion rates and protect your own reputation as a thoughtful advisor.',
        ],
      },
      {
        heading: 'Setting Clear Expectations',
        paragraphs: [
          'Before making the introduction, share the prospect’s basic requirement and timeline with your fellow member. A brief two-line message helps them prepare and respond professionally.',
        ],
      },
    ],
  },
  {
    id: 'art-4',
    slug: 'networking-without-being-overly-promotional',
    title: 'Networking Without Being Overly Promotional',
    category: 'Meeting Etiquette',
    readTime: '4 min read',
    featuredOnHome: true,
    summary:
      'The most respected leaders in a business forum educate and contribute rather than constantly pitching.',
    keyTakeaways: [
      'Share insights from your industry that help other business owners make better decisions.',
      'Ask thoughtful questions about other members’ challenges and goals.',
      'Let your professionalism and helpfulness speak louder than sales pitches.',
    ],
    sections: [
      {
        heading: 'Educate Instead of Selling',
        paragraphs: [
          'People naturally resist hard sales pitches in peer settings, but they welcome practical expertise. Sharing a quick tip—such as how to spot quality materials, avoid common tax mistakes, or maintain assets—positions you as a trusted authority.',
        ],
      },
      {
        heading: 'Active Listening Creates Opportunity',
        paragraphs: [
          'When you listen attentively to fellow entrepreneurs, you naturally uncover opportunities for collaboration, joint ventures, and referrals that a constant sales pitch would miss.',
        ],
      },
    ],
  },
  {
    id: 'art-5',
    slug: 'how-to-follow-up-after-a-business-meeting',
    title: 'How to Follow Up After a Business Meeting',
    category: 'Follow-Up & Execution',
    readTime: '3 min read',
    featuredOnHome: true,
    summary:
      'Most networking value is lost in the 48 hours after a meeting. A structured, respectful follow-up turns conversations into lasting partnerships.',
    keyTakeaways: [
      'Send a brief, personalized message within 24 to 48 hours of meeting.',
      'Reference something specific from your conversation so the message feels genuine.',
      'Propose a clear, low-pressure next step such as a brief coffee or store visit.',
    ],
    sections: [
      {
        heading: 'The 48-Hour Window',
        paragraphs: [
          'After a productive JLF gathering, everyone returns to their daily operations. Reaching out within two days keeps the conversation fresh and signals that you value the other person’s time.',
        ],
      },
      {
        heading: 'Keep It Concise and Actionable',
        paragraphs: [
          'A short WhatsApp message or phone call thanking them for the conversation and suggesting a 20-minute visit to learn more about their business is often all it takes to build momentum.',
        ],
      },
    ],
  },
  {
    id: 'art-6',
    slug: 'building-trust-within-a-business-community',
    title: 'Building Trust Within a Business Community',
    category: 'Leadership & Trust',
    readTime: '5 min read',
    featuredOnHome: true,
    summary:
      'Trust is the true currency of Jhunjhunu Leaders Forum. Every punctual arrival, honest quote, and fulfilled promise compounds across the network.',
    keyTakeaways: [
      'Deliver the same care to a referred client that you would to your most important account.',
      'Communicate proactively if timelines or expectations ever shift.',
      'Celebrate and promote fellow local businesses openly.',
    ],
    sections: [
      {
        heading: 'Your Reputation Travels Through the Room',
        paragraphs: [
          'In a close-knit community of local business owners, one great client experience creates confidence among dozens of peers. Conversely, poor follow-through affects more than one customer.',
          'Treating every referral with utmost care ensures that members feel proud to put their own name behind your business.',
        ],
      },
      {
        heading: 'Collective Growth Through Local Pride',
        paragraphs: [
          'When Jhunjhunu’s entrepreneurs choose to support, source from, and promote local businesses first, the entire city benefits—retaining talent, elevating service standards, and creating shared prosperity.',
        ],
      },
    ],
  },
  {
    id: 'art-7',
    slug: 'promoting-other-members-businesses',
    title: 'Promoting Other Members’ Businesses Authentically',
    category: 'Community Support',
    readTime: '4 min read',
    summary:
      'Actively championing fellow JLF businesses in your social and professional circles strengthens the entire local economy.',
    keyTakeaways: [
      'Experience fellow members’ services firsthand whenever possible.',
      'Share genuine experiences on social media or in local conversations.',
      'Keep a mental directory of JLF categories so you can spot needs in real time.',
    ],
    sections: [
      {
        heading: 'Firsthand Experience Builds Conviction',
        paragraphs: [
          'The easiest way to promote another entrepreneur is to become a customer yourself. When you experience their quality directly, your recommendation carries unmistakable authenticity.',
        ],
      },
    ],
  },
  {
    id: 'art-8',
    slug: 'business-collaboration-between-non-competing-industries',
    title: 'Collaborating Across Non-Competing Industries',
    category: 'Collaboration',
    readTime: '4 min read',
    summary:
      'Some of the highest-impact growth opportunities emerge when complementary businesses partner on joint value for local customers.',
    keyTakeaways: [
      'Identify businesses that serve the same customer demographic at a different stage.',
      'Design simple, transparent co-promotions or bundled experiences.',
      'Maintain clear communication so both brands deliver consistent quality.',
    ],
    sections: [
      {
        heading: 'Shared Audiences, Complementary Strengths',
        paragraphs: [
          'Entrepreneurs in jewellery, automotive care, hospitality, home services, and financial advisory often serve the exact same families and business owners in Jhunjhunu. Thoughtful collaboration lets each business add value without competing.',
        ],
      },
    ],
  },
];

export function getArticleCategories(): string[] {
  return Array.from(new Set(networkingArticles.map((a) => a.category)));
}
