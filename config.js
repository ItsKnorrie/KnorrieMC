// =========================================================
// KNORRIE SITE CONFIGURATION
// Edit all links, text, cards, and upcoming projects here!
// =========================================================
const SITE_CONFIG = {
  // General & Profile
  siteTitle: "knorrieMC — Cozy Creator Hub",
  creatorName: "knorrieMC",
  pfpFile: "pfp.png",
  statusText: "Currently: Locked in",
  footerText: "Made with ☕ & autumn leaves by",

  // Links & Contact
  discordUrl: "https://discord.gg/9rdPYFvxBw",
  youtubeUrl: "https://www.youtube.com/@KnorrieMC",
  twitchUrl: "https://www.twitch.tv/knorriemc",
  tiktokUrl: "https://www.tiktok.com/@knorriemc",
  businessEmail: "knorrie.business@gmail.com",

  // Navigation Labels
  nav: {
    home: "Home",
    about: "About Me",
    collabs: "Collabs",
    upcoming: "Upcoming",
    discordButton: "Join Discord"
  },

  // 1. HOME PAGE
  home: {
    eyebrow: "🍂 Cozy Gaming & Storytelling",
    titleBefore: "Pull up a chair, welcome to ",
    titleHighlight: "knorrieMC",
    titleAfter: "’s den.",
    subtitle:
      "Cozy discord server, scripted Minecraft adventures, chill builds, and chaotic moments. Grab a warm drink and hang out across my channels or hop into the Discord den.",
    primaryButton: "Join the Discord Server",
    secondaryButton: "See What’s Next →",

    socials: {
      discord: { title: "Discord Server", subtitle: "Hang out & get stream pings" },
      youtube: { title: "YouTube", subtitle: "Storyline episodes & edits" },
      twitch:  { title: "Twitch", subtitle: "Live cozy SMP & chill nights" },
      tiktok:  { title: "TikTok", subtitle: "Short clips, lore & highlights" }
    },

    highlights: [
      {
        title: "🌲 Scripted SMP Lore",
        description: "Atmospheric vanilla storytelling, and adventures built from scratch with friends.",
        tags: [
          { text: "Minecraft", color: "gold" },
          { text: "Storytelling", color: "moss" }
        ]
      },
      {
        title: "🕯️ Cozy Late-Night Streams",
        description: "Low-stress building, warm shaders, lo-fi / fantasy background music, and hanging out with chat. (currently not very active)",
        tags: [
          { text: "Twitch Live", color: "gold" },
          { text: "Chill Vibes", color: "gold" }
        ]
      },
      {
        title: "🦝 The Community Den",
        description: "Share moments, suggest video ideas, join community recording sessions, and get notified when I go live.",
        tags: [
          { text: "Events", color: "berry" },
          { text: "Discord", color: "gold" }
        ]
      }
    ]
  },

  // 2. ABOUT ME PAGE
  about: {
    eyebrow: "🦝 Behind the Screen",
    title: "About knorrie",
    intro:
      "Hey! I’m knorrie a content creator, builder, and raccoon enthusiast from Belgium who loves turning cozy worlds into cinematic stories.",
    cards: [
      {
        title: "Why the Raccoon & Cozy Vibe?",
        description:
          "The internet moves fast and loud. I wanted my corner of YouTube, Twitch, and TikTok to feel like stepping into a warm cabin after a rainy walk—autumn foliage, lantern light, dry humor, and genuine friendships.",
        tags: [
          { text: "Autumn Aesthetic", color: "gold" },
          { text: "Cozy Builds", color: "moss" },
          { text: "Dry Humor", color: "gold" }
        ]
      },
      {
        title: "What I Make",
        description:
          "From scripted SMP episodes and custom builds to short-form TikTok highlights and live Twitch building sessions, everything is hands-on crafted—including custom music, resource packs, and worldbuilding.",
        tags: [
          { text: "YouTube Videos", color: "gold" },
          { text: "Twitch Streams", color: "gold" },
          { text: "TikTok Clips", color: "gold" }
        ]
      }
    ],
    factsTitle: "Quick Facts & Loadout",
    facts: [
      {
        label: "Favorite Vibe",
        color: "amber",
        text: "Shaders on, rain outside, warm lanterns, and acoustic/fantasy exploration tracks."
      },
      {
        label: "Main Playground",
        color: "moss",
        text: "Minecraft Java SMPs, custom server mechanics, and cozy terraformed landscapes."
      },
      {
        label: "Best Way to Hang Out",
        color: "gold",
        text: "Drop into the Discord server or catch a live stream on Twitch to chat directly."
      }
    ]
  },

  // 3. COLLABS PAGE
  collabs: {
    eyebrow: "🤝 Create Together",
    title: "Collabs & Partnerships",
    intro:
      "Always down to team up with fellow creators, SMP organizers, and cozy-friendly brands. Here’s what we can build together.",
    cards: [
      {
        title: "🐧 Frosty",
        description:
          "Frosty is a one of a kind streamer, someone i met early on in my career and for which i am very gratefull. Be sure to check him out",
        tags: [
          { text: "Twitch", color: "gold" },
          { text: "Friends", color: "moss" }
        ]
      },
      {
        title: "🎙️ Co-Streams & Chaos",
        description:
          "Laid-back Twitch co-streams, mini-game tournaments, or late-night variety sessions with good banter.",
        tags: [
          { text: "Twitch", color: "gold" },
          { text: "TikTok Clips", color: "gold" }
        ]
      },
      {
        title: "💌 Brand & Server Sponsorships",
        description:
          "Authentic integrations for indie games, server hosts, peripherals, and creative tools that fit a cozy gaming audience.",
        tags: [
          { text: "Sponsorships", color: "berry" },
          { text: "Integrations", color: "gold" }
        ]
      }
    ],
    ctaTitle: "Want to pitch an idea?",
    ctaDescription: "Send a DM on Discord or copy my business email below with your idea, timeline, and links.",
    discordBtnText: "DM via Discord",
    emailBtnText: "Copy Business Email"
  },

  // 4. UPCOMING PAGE
  upcoming: {
    eyebrow: "🗺️ On the Horizon",
    title: "Upcoming Projects & Schedule",
    intro:
      "A peek inside the workshop—what’s currently being recorded, edited, or built behind the scenes.",
    items: [
      {
        status: "In Production",
        statusStyle: "progress", // "progress" (amber), "soon" (green), or "planning" (muted)
        title: "Everfall SMP — Scripted Series",
        description:
          "A brand-new storyline featuring a non-vanilla system, atmospheric builds, and exploration + intense episodes coming to YouTube."
      },
      {
        status: "Paused",
        statusStyle: "planning",
        title: "Cozy Late-Night Twitch Streams",
        description:
          "Chill weekend and evening streams focused on worldbuilding, viewer Q&As, and fun challenges."
      },
      {
        status: "In the Workshop",
        statusStyle: "soon",
        title: "Community Recording Events on Discord",
        description:
          "Open community mini-events where Discord members can hop onto the server and appear in upcoming YouTube videos."
      }
    ],
    ctaTitle: "Don’t miss when things drop",
    ctaDescription: "Announcements, sneak peeks, and stream notifications go live in Discord first.",
    ctaButton: "Get Notified on Discord"
  }
};
