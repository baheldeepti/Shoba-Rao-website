import tedxImage from "@assets/shoba-tedx.jpg";
import speakUpImage from "@assets/shoba-speak-up.jpg";
import interviewImage from "@assets/shoba-interview.jpg";
import authorPortrait from "@assets/shoba-author-portrait.png";
import bluePortrait from "@assets/shoba-blue-portrait.png";
import logoWhite from "@assets/shoba-logo-white.png";

export const content = {
  global: {
    name: "Shoba Rao",
    email: "shoba@shobarao.com",
    calendlyUrl: "https://calendly.com/shobarao-toastmasters/30min?back=1&month=2026-05",
    amazonComUrl: "https://www.amazon.com/dp/B0BTRVJCQG",
    amazonInUrl: "https://www.amazon.in/Race-Against-Death-Shoba-Rao/dp/8119355024/ref=sr_1_1?crid=R8R7N8YEF5PV&keywords=9788119355020&qid=1687839907&sprefix=9788119355020%2Caps%2C288&sr=8-1&asin=B0BTRVJCQG&revisionId=cde00f16&format=1&depth=1",
    socialLinks: {
      facebook: "https://facebook.com",
      twitter: "https://twitter.com",
      linkedin: "https://linkedin.com",
    },
    logoWhite,
  },
  hero: {
    title: "TEDx Speaker \u00B7 Advocacy Mentor \u00B7 Keynote Speaker \u00B7 Author \u00B7 Cancer Survivor",
    tagline: "Empowering you to advocate for yourself in healthcare, at work, and in life.",
    image: tedxImage,
    stats: [
      { value: "3x", label: "Cancer Survivor" },
      { value: "1", label: "Kidney Transplant" },
      { value: "10k+", label: "Lives Impacted" },
    ],
  },
  about: {
    heading: "Meet Shoba",
    bio: "Shoba Rao is an Advocacy Mentor, enabling people to advocate for themselves. She passionately empowers self-advocacy, be it health, at work or elsewhere. She is a cancer survivor who inspires audiences with her powerful speeches about overcoming life's toughest challenges. As a strong advocate for self-advocacy in health, she shares her journey through three cancers and a kidney transplant to empower others. She fervently believes in empowering women to advocate against bias, barriers and discrimination and aids by conducting workshops on better communication.",
    image: bluePortrait,
  },
  keynotes: {
    heading: "Keynotes & Speaking",
    description: "Transformative talks that inspire action and resilience.",
    items: [
      {
        id: "health",
        category: "Taking Control",
        title: "Advocating for Your Health and Wellness",
        description: "In this session, Shoba will share how being her own advocate for health helped her face her multiple cancers and kidney failure. You will learn how to plan, how to approach your doctors, how to be proactive.",
        audiences: ["Patient Groups", "Hospitals", "Healthcare Conferences"],
        image: tedxImage,
        objectives: [
          { title: "Highlight the Resilience of the Human Spirit", description: "Emphasize the strength and determination required to face life-threatening challenges and the ability to rise above them." },
          { title: "Educate on the Reality of Diseases", description: "Shed light on the physical, emotional, and mental toll of disease, beyond just the medical diagnosis." },
          { title: "Self-Advocacy Tools", description: "Tools to share your experience, advocate for your health at the clinic and at home." },
          { title: "Promote Self-Advocacy", description: "Stress the importance of understanding one's body, seeking help, and being proactive about one's health." },
          { title: "Empower the Audience", description: "Inspire listeners to view challenges as opportunities for growth and to live life to the fullest, regardless of the obstacles they face." },
        ],
        video: {
          title: "The importance of healthcare self advocacy | Shoba Rao | TEDxTaftAvenue",
          url: "https://shobarao.com/video/the-importance-of-healthcare-self-advocacy-shoba-rao-tedxtaftavenue/",
        },
        url: "https://shobarao.com/advocating-for-your-health-and-wellness/",
      },
      {
        id: "workplace",
        category: "Unlocking Opportunities",
        title: "Empowering Self-Advocacy in the Workplace",
        description: "Shoba will share her insights on how to advocate at work to ensure you are one step ahead in identifying barriers, one step closer to effective communication and learning to navigate difficult situations.",
        audiences: ["Corporations", "DEI Events", "Women's Leadership"],
        image: speakUpImage,
        objectives: [
          { title: "Understanding the Importance of Self-Advocacy", description: "Participants will recognize the significance of self-advocacy in the workplace and its role in career advancement, personal growth, and achieving work-life balance." },
          { title: "Identifying Barriers to Self-Advocacy for Women", description: "Attendees will pinpoint common challenges and societal expectations that hinder women from advocating for themselves, such as imposter syndrome, gender biases, and cultural norms." },
          { title: "Strategies for Effective Communication", description: "Participants will learn actionable techniques to communicate their needs, accomplishments, and boundaries assertively and professionally, ensuring they are heard and respected." },
          { title: "Building a Supportive Network", description: "Attendees will understand the value of mentorship, sponsorship, and peer support, and gain insights into cultivating relationships that bolster their self-advocacy efforts." },
          { title: "Navigating Difficult Conversations and Situations", description: "Participants will acquire skills to handle challenging scenarios — negotiating salaries, requesting promotions, or addressing workplace inequalities — with confidence and tact." },
        ],
        video: {
          title: "Shoba Rao | Speak Up: Moving Beyond Bias and Barriers | SPEAK: Resilience",
          url: "https://shobarao.com/video/shoba-rao-speak-up-moving-beyond-bias-and-barriers-speak-resilience/",
        },
        url: "https://shobarao.com/empowering-self-advocacy-in-the-workplace/",
      },
      {
        id: "communication",
        category: "Beyond Words",
        title: "Harnessing Body Language and Voice for Impactful Communications",
        description: "Effective communication allows individuals to articulate their needs, desires, and boundaries clearly — reducing misunderstandings and ensuring the message is conveyed accurately.",
        audiences: ["All Audiences", "Corporate Events", "Associations"],
        image: interviewImage,
        objectives: [
          { title: "Identify Key Communication Skills for Effective Self-Advocacy", description: "Highlight essential skills such as active listening, assertiveness, and clarity, and discuss the role of non-verbal communication in self-advocacy." },
          { title: "Develop Strategies for Enhancing Self-Advocacy Through Communication", description: "Explore techniques for improving communication tailored to self-advocacy, with practical tips for articulating needs, desires, and boundaries clearly." },
          { title: "Create a Personal Self-Advocacy Action Plan", description: "Guide participants in developing their own action plans, encouraging the use of communication tools and techniques learned during the speech." },
          { title: "Understand the Concept of Self-Advocacy", description: "Define self-advocacy and its importance in personal and professional contexts, and differentiate it from other forms of advocacy." },
          { title: "Engage in Interactive Exercises to Practice Self-Advocacy Skills", description: "Include interactive elements such as role-playing or group discussions, giving participants the chance to practice and receive feedback." },
        ],
        video: {
          title: "Interview with Shoba Rao, author of \u201CMy Race Against Death\u201D",
          url: "https://shobarao.com/video/interview-with-shoba-rao-author-of-my-race-against-death/",
        },
        url: "https://shobarao.com/harnessing-body-language-and-voice-for-impactful-communications/",
      },
    ],
  },
  book: {
    heading: "My Race Against Death",
    description: "A memoir of survival, self-advocacy, and finding purpose through three cancer diagnoses and a kidney transplant. Shoba's raw, honest account of fighting for her life — and what she learned about advocating for yourself when the stakes are highest.",
    testimonial: '"A profoundly moving and necessary guide for anyone facing a medical crisis. Shoba\'s story is a masterclass in resilience and the sheer will to survive."',
    image: authorPortrait,
  },
  resources: {
    heading: "Tools & Resources",
    description: "Digital tools designed to help you navigate your healthcare journey with confidence.",
    items: [
      {
        title: "Vani",
        subtitle: "Self-Advocacy App",
        description: "Find your voice at the doctor's office. Vani helps you prepare the questions to ask — so you leave your appointment with answers, not regrets.",
        url: "https://doctor-visit-prep--deepti-medimate.replit.app/",
        cta: "Try Vani",
      },
      {
        title: "Patient Navigator Hub",
        subtitle: "Kidney Patient Resource Center",
        description: "A dedicated resource hub for kidney patients — guidance on navigating diagnosis, treatment options, transplant journeys, and connecting with specialists.",
        url: "https://patient-navigator-hub.replit.app/",
        cta: "Explore Resources",
      },
    ],
  },
  newsEvents: {
    description: "Stay up-to-date with the latest news and events featuring Shoba Rao, including upcoming speaking engagements, book signings, and inspiring stories of resilience and triumph.",
    videos: [
      {
        title: "Marriage – A Legacy System (Humorous Speech Contest)",
        thumbnail: "https://shobarao.com/wp-content/uploads/2025/11/Screenshot-2025-11-27-062711.png",
        url: "https://shobarao.com/video/marriage-a-legacy-system-humorous-speech-contest/",
      },
      {
        title: "Toastmasters Bay to Bay | Episode 77",
        thumbnail: "https://shobarao.com/wp-content/uploads/2025/10/Toastmasters-Bay-to-Bay-Episode-77.png",
        url: "https://shobarao.com/video/toastmasters-bay-to-bay-episode-77/",
      },
      {
        title: "New Normal",
        thumbnail: "https://shobarao.com/wp-content/uploads/2025/05/New-Normal-D101.png",
        url: "https://shobarao.com/video/new-normal-d101/",
      },
      {
        title: "BEHAS – My Race Against Death: An Inspiring Fight Against Illness and the Journey to Empower Others",
        thumbnail: "https://shobarao.com/wp-content/uploads/2024/11/Sitare-Spotlight-Ep.2-Shoba-Rao-on-fighting-cancer-and-advocating-for-ones-own-health.jpg",
        url: "https://shobarao.com/video/behas-my-race-against-death-an-inspiring-fight-against-illness-and-the-journey-to-empower-others/",
      },
      {
        title: "Shoba Rao | Speak Up: Moving Beyond Bias and Barriers | SPEAK: Resilience",
        thumbnail: "https://shobarao.com/wp-content/uploads/2024/06/Shoba-Rao-Speak-Up-Moving-Beyond-Bias-and-Barriers-SPEAK-Resilience.jpg",
        url: "https://shobarao.com/video/shoba-rao-speak-up-moving-beyond-bias-and-barriers-speak-resilience/",
      },
      {
        title: "The importance of healthcare self advocacy | Shoba Rao | TEDxTaftAvenue",
        thumbnail: "https://shobarao.com/wp-content/uploads/2024/06/The-importance-of-healthcare-self-advocacy-Shoba-Rao-TEDxTaftAvenue.jpg",
        url: "https://shobarao.com/video/the-importance-of-healthcare-self-advocacy-shoba-rao-tedxtaftavenue/",
      },
      {
        title: "Inspiration in Imperfection",
        thumbnail: "https://shobarao.com/wp-content/uploads/2024/06/Inspiration-in-Imperfection-Shoba-Roa.jpg",
        url: "https://shobarao.com/video/inspiration-in-imperfection/",
      },
      {
        title: "Interview with Shoba Rao, author of \u201CMy Race Against Death\u201D",
        thumbnail: "https://shobarao.com/wp-content/uploads/2024/06/Interview-with-Shoba-Rao-author-of-My-Race-Against-Death.jpg",
        url: "https://shobarao.com/video/interview-with-shoba-rao-author-of-my-race-against-death/",
      },
      {
        title: "My Race Against Death",
        thumbnail: "https://shobarao.com/wp-content/uploads/2024/06/Shoba-Rao-My-Race-Against-Death-thumbnail-.jpg",
        url: "https://shobarao.com/video/my-race-against-death/",
      },
      {
        title: "Epiphany",
        thumbnail: "https://shobarao.com/wp-content/uploads/2024/06/Epiphany-Humorous-Speech-at-Area-Level-Contest-Shoba-Rao.jpg",
        url: "https://shobarao.com/video/epiphany/",
      },
      {
        title: "Adaptive Confidence",
        thumbnail: "https://shobarao.com/wp-content/uploads/2024/06/Adaptive-Confidence-Shoba-Rao.jpg",
        url: "https://shobarao.com/video/adaptive-confidence/",
      },
      {
        title: "Happiness",
        thumbnail: "https://shobarao.com/wp-content/uploads/2024/06/Happiness-Shoba-Rao.jpg",
        url: "https://shobarao.com/video/happiness/",
      },
      {
        title: "As a Baggage, from Japan",
        thumbnail: "https://shobarao.com/wp-content/uploads/2024/06/As-a-Baggage-from-Japan-Shoba-Rao.jpg",
        url: "https://shobarao.com/video/as-a-baggage-from-japan/",
      },
      {
        title: "Death Speaks",
        thumbnail: "https://shobarao.com/wp-content/uploads/2024/06/Death-Speaks-Shoba-Rao.jpg",
        url: "https://shobarao.com/video/death-speaks/",
      },
      {
        title: "Live it. Give it.",
        thumbnail: "https://shobarao.com/wp-content/uploads/2024/06/Live-it.-Give-it-Shoba-Rao.jpg",
        url: "https://shobarao.com/video/live-it-give-it/",
      },
    ],
    posts: [
      {
        title: "Nutritional Myth Busters",
        url: "https://shobarao.com/uncategorized/nutritional-myth-busters/",
        image: "https://shobarao.com/wp-content/uploads/elementor/thumbs/35012b0e-b895-4972-9005-335fba9d21f3-qyrhxbf1er20b6afwvd8s4smho6wasfy9zsfmjss5k.png",
      },
      {
        title: "Learning is a constant",
        url: "https://shobarao.com/life-philosophical-thought/learning-is-a-constant/",
        image: "https://shobarao.com/wp-content/uploads/elementor/thumbs/Screenshot-2024-11-10-at-5.48.56%E2%80%AFPM-qwvns5h23531p0vleoy5o81r96phfwe3sffj51gfpk.png",
      },
      {
        title: "50 years of learning",
        url: "https://shobarao.com/uncategorized/50-years-of-learning/",
        image: "https://shobarao.com/wp-content/uploads/elementor/thumbs/Blue-About-image-qr5f6qp7iria83ukh3qmirkkhmh2pju8sh5oio75oo.png",
      },
      {
        title: "An ode to old",
        url: "https://shobarao.com/life-philosophical-thought/an-ode-to-old/",
        image: "https://shobarao.com/wp-content/uploads/elementor/thumbs/3AAA1BB7-EDF6-4C00-8B7E-05AA970C6222_1_105_c-qucx1u1478dky4t0cfzl0rbh2hkah7cayzy9snl2tk.jpeg",
      },
      {
        title: "Beware",
        url: "https://shobarao.com/uncategorized/beware/",
        image: "https://shobarao.com/wp-content/uploads/elementor/thumbs/dc1444e2-14c4-475c-82b6-b6a7642a6597-qtchbjb1iwm0f9ttecghn531s29c1u3bubox80k2a0.webp",
      },
      {
        title: "Why Self Advocate?",
        url: "https://shobarao.com/self-advocacy/why-self-advocate/",
        image: "https://shobarao.com/wp-content/uploads/elementor/thumbs/41af26b7-7428-4db6-9be6-a0386fa2efed-qt0ztqg8yj2kggaa0vjvgirqvkhaj0hpwg4eszvt6w.jpeg",
      },
      {
        title: "Preparing for a TEDx talk",
        url: "https://shobarao.com/uncategorized/preparing-for-a-tedx-talk/",
        image: "https://shobarao.com/wp-content/uploads/elementor/thumbs/file-1-qr5f6i8nt96pbm6uui2zebpf55mrs9wnrbab76jp8o.png",
      },
      {
        title: "Basket workout",
        url: "https://shobarao.com/uncategorized/basket-workout/",
        image: "https://shobarao.com/wp-content/uploads/elementor/thumbs/file-2-qr5f6gczfl44oe9l5h9q9c6hydw1cvp731zc8mmhl4.png",
      },
      {
        title: "Welcome to My Blog",
        url: "https://shobarao.com/uncategorized/welcome-to-my-blog/",
        image: "https://shobarao.com/wp-content/uploads/elementor/thumbs/file-qr5f6qp7iria83ukh3qmirkkhmh2pju8sh5oio75oo.png",
      },
      {
        title: "Lucky me!",
        url: "https://shobarao.com/uncategorized/lucky-me/",
        image: "https://shobarao.com/wp-content/uploads/elementor/thumbs/file-3-qr5f6ugka3nfijp3v5d4sqmev5yjkc964zrmfs1kzs.png",
      },
      {
        title: "Undie",
        url: "https://shobarao.com/uncategorized/undie/",
        image: "https://shobarao.com/wp-content/uploads/elementor/thumbs/file-4-qr5f6mxurfd4xo0132448siq42zlurfbfyjqlkcqdk.png",
      },
      {
        title: "Where was I",
        url: "https://shobarao.com/uncategorized/where-was-i/",
        image: "https://shobarao.com/wp-content/uploads/elementor/thumbs/file-5-qr5f6k4c6x99yu44jiw8jb8cbxdi7o44fkla5qgww8.png",
      },
      {
        title: "When Broken Glass floats and The man who knew Infinity",
        url: "https://shobarao.com/books/when-broken-glass-floats-and-the-man-who-knew-infinity/",
        image: "https://shobarao.com/wp-content/uploads/elementor/thumbs/file-6-qr5f6gczfl44oe9l5h9q9c6hydw1cvp731zc8mmhl4.png",
      },
      {
        title: "A kind request…",
        url: "https://shobarao.com/uncategorized/a-kind-request/",
        image: "",
      },
      {
        title: "Finger Millet Biscuits",
        url: "https://shobarao.com/recipes/finger-millet-biscuits/",
        image: "",
      },
      {
        title: "Maus",
        url: "https://shobarao.com/books/maus/",
        image: "",
      },
      {
        title: "Mothers",
        url: "https://shobarao.com/uncategorized/mothers/",
        image: "https://shobarao.com/wp-content/uploads/elementor/thumbs/file-8-qr5f6prdbxgzwhvxmlbzy9t3w8lphuqigci71e8juw.png",
      },
    ],
    podcasts: [
      {
        show: "The Leaders Edge",
        title: "Path to your personal and leadership growth",
        url: "https://shobarao.com/podcast/the-leaders-edge-path-to-your-personal-and-leadership-growth/",
        thumbnail: "https://shobarao.com/wp-content/uploads/elementor/thumbs/The-Leaders-Edge-Path-to-your-personal-and-leadership-growth-qwy872ehm5doiycjk9q6e6rysiroh70g74l7l6luo8.jpg",
      },
      {
        show: "BEHAS",
        title: "My Race Against Death – An Inspiring Fight Against Illness and the Journey to Empower Others",
        url: "https://shobarao.com/podcast/behas-my-race-against-death-an-inspiring-fight-against-illness-and-the-journey-to-empower-others/",
        thumbnail: "https://shobarao.com/wp-content/uploads/elementor/thumbs/Shoba-Rao-Podcast-2-qtj4igwieobvilytlgw8n7a3gc2ct0wf2hje4t1gug.png",
      },
      {
        show: "My Blurred Opinion",
        title: "My Race Against Death",
        url: "https://shobarao.com/podcast/my-blurred-opinion-my-race-against-death/",
        thumbnail: "https://shobarao.com/wp-content/uploads/elementor/thumbs/Shoba-Rao-Podcast-5-qtj4illpcuib4nrzu0xdho3ef9f6vif2r4stj6uhzc.png",
      },
      {
        show: "Breaking Bias",
        title: "My Race Against Death",
        url: "https://shobarao.com/podcast/breaking-bias-my-race-against-death/",
        thumbnail: "https://shobarao.com/wp-content/uploads/elementor/thumbs/Shoba-Rao-Podcast-3-qtj4iis6sceg5tw3ahphs6t0n3t38f3vqqud3cyoi0.png",
      },
      {
        show: "Get Savvy – Demystifying Healthcare",
        title: "My Race Against Death – I'm not my disease",
        url: "https://shobarao.com/podcast/get-savvy-demystifying-healthcare-my-race-against-death-im-not-my-disease/",
        thumbnail: "https://shobarao.com/wp-content/uploads/elementor/thumbs/Shoba-Rao-Podcast-4-qtj4iknv60h0t1tcziiqx6bxtvjtntbcf05c1wvw5k.png",
      },
      {
        show: "Indie Books International",
        title: "How to overcome personal challenges successfully",
        url: "https://shobarao.com/podcast/indie-books-international-how-to-overcome-personal-challenges-successfully/",
        thumbnail: "https://shobarao.com/wp-content/uploads/elementor/thumbs/Shoba-Rao-Podcast-qtj4inhdqikvrvp9j1qmmnmbm15xawmjfe3shqrpmw.png",
      },
    ],
    events: [] as {
      title: string;
      location: string;
      month: string;
      day: string;
      description?: string;
    }[],
  },
};
