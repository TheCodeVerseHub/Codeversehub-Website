export type TestimonialPlatform = "Top.gg" | "DISBOARD";

export interface TestimonialEntry {
  id: string;
  username: string;
  platform: TestimonialPlatform;
  review: string;
  dateLabel: string;
  avatarSource: string;
  avatarNote: string;
  ratingLabel?: string | null;
  sourceUrl: string;
}

function hashString(input: string) {
  let hash = 0;
  for (let i = 0; i < input.length; i += 1) {
    hash = (hash * 31 + input.charCodeAt(i)) >>> 0;
  }
  return hash;
}

function createPlaceholderAvatar(username: string, platform: TestimonialPlatform) {
  const seed = `${platform}:${username}`;
  const hash = hashString(seed);
  const hue = hash % 360;
  const hue2 = (hue + 28) % 360;
  const initials = username
    .split(/[\s._-]+/)
    .filter(Boolean)
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="96" height="96" viewBox="0 0 96 96" fill="none">
      <defs>
        <linearGradient id="g" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="hsl(${hue} 60% 52%)" />
          <stop offset="100%" stop-color="hsl(${hue2} 55% 34%)" />
        </linearGradient>
      </defs>
      <rect width="96" height="96" rx="24" fill="url(#g)" />
      <circle cx="28" cy="26" r="10" fill="rgba(255,255,255,0.15)" />
      <circle cx="70" cy="68" r="18" fill="rgba(255,255,255,0.08)" />
      <text x="50%" y="53%" dominant-baseline="middle" text-anchor="middle" fill="#ffffff" font-family="Space Grotesk, Arial, sans-serif" font-size="28" font-weight="700" letter-spacing="-1">${initials}</text>
    </svg>
  `;

  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

const topggSource = "https://top.gg/discord/servers/726701893311922176";
const disboardSource = "https://disboard.org/server/1263067254153805905";

const disboardAvatarNote = "Discord avatar from the public DISBOARD review.";
const expiredAvatarNote =
  "Generated placeholder avatar because the older Discord avatar link from DISBOARD no longer works.";
const topggAvatarNote =
  "Generated placeholder avatar because Top.gg did not expose a usable direct avatar URL in the public listing snapshot.";

export const testimonials: TestimonialEntry[] = [
  {
    id: "disboard-1073058",
    username: "manthancodes",
    platform: "DISBOARD",
    review:
      "This server fosters learning and supports people of all backgrounds and tech stacks. This server is diverse with many people with different levels of expertise. Server has kind people who are ready to review and solve problems. This server is good for people who are looking for a nice place to chill and hangout while simultaneously learning too!.",
    dateLabel: "Sep 2026",
    avatarSource: createPlaceholderAvatar("manthancodes", "DISBOARD"),
    avatarNote: expiredAvatarNote,
    ratingLabel: "5/5",
    sourceUrl: disboardSource,
  },
  {
    id: "topgg-joseph",
    username: "Joseph",
    platform: "Top.gg",
    review:
      "As an Passionate Self-Taught Java developer there, I need to say that The CodeVerse Hub is not just another Programming community where people dismiss, its a community where you can meet people who actually understand what they are doing and why. they are Passionate and care about quality over noise. If you are looking for a space where you are respected and accepted, The CodeVerse Hub is exactly ...",
    dateLabel: "Sep 2026",
    avatarSource: createPlaceholderAvatar("Joseph", "Top.gg"),
    avatarNote: topggAvatarNote,
    ratingLabel: "5/5",
    sourceUrl: topggSource,
  },
  {
    id: "disboard-1071070",
    username: "devapexx_",
    platform: "DISBOARD",
    review:
      "Moderation is definitely there, and the guild structure is solid. As someone who's probably the most active in #lobby, I can say the community is pretty great. The server has its peak hours, so if it seems a bit quiet, check back later when more people are online. We're still growing, so we need more members to keep the chat active around the clock. It's also pretty much the only server I'm consistently active in. Best of all, you don't need a phone number to send messages—so if you want my help, you'll have to join. 😄",
    dateLabel: "Jul 2026",
    avatarSource: createPlaceholderAvatar("devapexx_", "DISBOARD"),
    avatarNote: expiredAvatarNote,
    ratingLabel: "5/5",
    sourceUrl: disboardSource,
  },
  {
    id: "disboard-1070612",
    username: "rexie.the.kat",
    platform: "DISBOARD",
    review:
      "Best server to find like minded and genuine ppl who will help in coding and a really friendly and inviting community ☺️",
    dateLabel: "Jul 2026",
    avatarSource:
      "https://cdn.discordapp.com/avatars/1450684217271783560/e2f34ee72a6a3275d1c2ef432ab621fe.jpg",
    avatarNote: disboardAvatarNote,
    ratingLabel: "5/5",
    sourceUrl: disboardSource,
  },
  {
    id: "topgg-your-local-femboy",
    username: "Your Local Femboy",
    platform: "Top.gg",
    review:
      "Everyone is so nice and they help me all the time. I got more information out of this server than about makeup hehe. I wuv everyone in it >:3c",
    dateLabel: "Jul 2026",
    avatarSource: createPlaceholderAvatar("Your Local Femboy", "Top.gg"),
    avatarNote: topggAvatarNote,
    ratingLabel: "5/5",
    sourceUrl: topggSource,
  },
  {
    id: "topgg-mnp",
    username: "MNP",
    platform: "Top.gg",
    review:
      "A really good server! have been really active, and almost no bad activity as well! A really positive server! Kudos to you guys running the server this great!",
    dateLabel: "Aug 2026",
    avatarSource: createPlaceholderAvatar("MNP", "Top.gg"),
    avatarNote: topggAvatarNote,
    ratingLabel: "5/5",
    sourceUrl: topggSource,
  },
  {
    id: "disboard-974619",
    username: "youngcoder45",
    platform: "DISBOARD",
    review:
      "CodeVerse Hub is a welcoming, organized Discord community for programmers at every level. Supportive members and active channels make it a great place to learn, collaborate, and grow, with fun bots, coding challenges, and events to keep things engaging",
    dateLabel: "Mar 2026",
    avatarSource:
      "https://cdn.discordapp.com/avatars/955695820999639120/cf296ec1b2af5b10746bb89dbd24fc38.jpg",
    avatarNote: disboardAvatarNote,
    ratingLabel: "5/5",
    sourceUrl: disboardSource,
  },
  {
    id: "disboard-984532",
    username: "miko089238",
    platform: "DISBOARD",
    review:
      "Moderation exists sure. The guild structure seems solid, coming from someone who talks at #lobby the most lol. Well, It's active, I'm active, but there's an active hour so if you see low saturation of messages, just check again the other time of the day. We need more members to make the server active all the time. Also it's lowkey the only server I'm active on, it does not require a phone number to send a message, so if u want my help u gotta join.",
    dateLabel: "Oct 2025",
    avatarSource: createPlaceholderAvatar("miko089238", "DISBOARD"),
    avatarNote: expiredAvatarNote,
    ratingLabel: "5/5",
    sourceUrl: disboardSource,
  },
  {
    id: "disboard-984435",
    username: ".frodox",
    platform: "DISBOARD",
    review:
      "Really active server with lots of helpful people. Great place to ask coding questions, share ideas, and just hang out with others who like programming.",
    dateLabel: "Oct 2025",
    avatarSource: createPlaceholderAvatar(".frodox", "DISBOARD"),
    avatarNote: expiredAvatarNote,
    ratingLabel: "5/5",
    sourceUrl: disboardSource,
  },
  {
    id: "disboard-984433",
    username: "davinia_92",
    platform: "DISBOARD",
    review:
      "I recently join this server. So far am very happy for joinning this community. I love the activeness of the members coz it makes it easier and faster to get answers that you need from someone with experince. you dont need to wait long to get help. is a good place to get good resources for learning. there is all type of memeber from beginners to advance and they all help. there is always room to improvment and is good they are open to members ideas and constructive criticism. they take the learning serious and at the same time is build to be able to socialize too. at the side of these there is some activity that helps you to lvl has a member and to paus for a bit and enjoy the time.",
    dateLabel: "Oct 2025",
    avatarSource: createPlaceholderAvatar("davinia_92", "DISBOARD"),
    avatarNote: expiredAvatarNote,
    ratingLabel: "5/5",
    sourceUrl: disboardSource,
  },
  {
    id: "disboard-984378",
    username: "aarav6586",
    platform: "DISBOARD",
    review:
      "I mean this community is amazing, with it growing so rapidly it’s more active than most servers that are abt tech and all that, I mean this server grows by like 5 people every day. The mods are also extremely helpful and polite and I got to improve on my coding skills a lot being in this community :)",
    dateLabel: "Oct 2025",
    avatarSource: createPlaceholderAvatar("aarav6586", "DISBOARD"),
    avatarNote: expiredAvatarNote,
    ratingLabel: "5/5",
    sourceUrl: disboardSource,
  },
  {
    id: "disboard-984372",
    username: "ducktectivecz",
    platform: "DISBOARD",
    review:
      "This server is really amazing. The community is really friendly. Doesn't matter if you're a beginner or not, you can get help with coding. The moderators are really nice too. There also isn't too much people so you can actually get in a conversation with people, which, at least i, can't in servers with thousands of members.",
    dateLabel: "Oct 2025",
    avatarSource:
      "https://cdn.discordapp.com/avatars/647153119578423326/d83b4ed6ae2525ec3fd9db286a71b088.jpg",
    avatarNote: disboardAvatarNote,
    ratingLabel: "4/5",
    sourceUrl: disboardSource,
  },
  {
    id: "disboard-984358",
    username: "imponder_",
    platform: "DISBOARD",
    review:
      "Great server, very friendly. Moderators are really reasonable, and I confirmed this is a moderator, as their rules are great. Lots of games to play, such as Adudakqua's Mogus. All languages welcomed, and ban/mute is easy to appeal.",
    dateLabel: "Oct 2025",
    avatarSource:
      "https://cdn.discordapp.com/avatars/1362780337314205856/8f3c199a51e37fafcc5f06f9ace3033d.jpg",
    avatarNote: disboardAvatarNote,
    ratingLabel: "5/5",
    sourceUrl: disboardSource,
  },
  {
    id: "disboard-979973",
    username: "hyscript7",
    platform: "DISBOARD",
    review:
      "I've been on this server since July, and it's one of the best programming communities I've been part of. It is very active and friendly, and it also focuses on other things besides IT. Even if you're a complete beginner, this server is sure to welcome you and assist you if you are stuck or need help.",
    dateLabel: "Sep 2025",
    avatarSource: createPlaceholderAvatar("hyscript7", "DISBOARD"),
    avatarNote: expiredAvatarNote,
    ratingLabel: "5/5",
    sourceUrl: disboardSource,
  },
  {
    id: "disboard-978019",
    username: "oyasumi_star09",
    platform: "DISBOARD",
    review:
      "The CodeVerse Hub is a very welcoming community with helpful and experienced people willing to help you at any moment. Everyone is supportive of each other and is treated nicely. It also has fun activities on the side to help you take a small break from hard coding sessions, relax and chill with other members. Overall a really good community to grow, connect and to have fun.",
    dateLabel: "Sep 2025",
    avatarSource: createPlaceholderAvatar("oyasumi_star09", "DISBOARD"),
    avatarNote: expiredAvatarNote,
    ratingLabel: "5/5",
    sourceUrl: disboardSource,
  },
];

export const testimonialSourceLinks = {
  topgg: topggSource,
  disboard: disboardSource,
} as const;
