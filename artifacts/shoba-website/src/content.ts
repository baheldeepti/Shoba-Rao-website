import { blogPosts } from "./postsData";
import { podcastEpisodes } from "./podcastsData";
import { videoTalks } from "./videosData";
import tedxImage from "@assets/shoba-tedx.jpg";
import tedxStageBg from "@assets/shoba-tedx-stage-bg.png";
import heroCutout from "@assets/shoba-hero-cutout.png";
import speakUpImage from "@assets/shoba-speak-up.jpg";
import interviewImage from "@assets/shoba-interview.jpg";
import speakerSheetImage from "@assets/Speaker_Sheet_-Jul_17_1784348536493.png";
import booksImage from "@assets/My-Race-Against-Death_photos_1784154562769.png";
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
      linkedin: "https://www.linkedin.com/in/shoba-rao-6300282",
    },
    logoWhite,
  },
  hero: {
    title: "TEDx Speaker \u00B7 Advocacy Mentor \u00B7 Keynote Speaker \u00B7 Author \u00B7 Cancer Survivor",
    tagline: "Empowering you to advocate for yourself in healthcare, at work, and in life.",
    intro: [
      "Shoba Rao is an Advocacy Mentor, enabling people to advocate for themselves. She passionately empowers self-advocacy, be it health, at work or elsewhere. She is a cancer survivor who inspires audiences with her powerful speeches about overcoming life's toughest challenges. As a strong advocate for self-advocacy in health, she shares her journey through three cancers and a kidney transplant to empower others.",
      "She fervently believes in empowering women to advocate against bias, barriers and discrimination and aids by conducting workshops on better communication.",
    ],
    image: tedxStageBg,
    portrait: heroCutout,
    stats: [
      { value: "3x", label: "Cancer Survivor" },
      { value: "1", label: "Kidney Transplant" },
      { value: "10k+", label: "Lives Impacted" },
    ],
  },
  about: {
    heading: "Meet Shoba Rao",
    title: "Inspiring People to Take Control of Their Health, Career, and Future",
    hook: "What happens when life demands that you become your own strongest advocate?",
    paragraphs: [
      "For Shoba Rao, that question became deeply personal. At the age of 22, she faced kidney failure. A year later, she received the gift of life through a kidney transplant donated by her mother. Over the years that followed, she confronted three separate cancer diagnoses, navigated countless medical decisions and surgeries, and learned firsthand that one of the most powerful tools we possess is our own voice.",
      "Rather than allowing adversity to define her, Shoba transformed those experiences into a lifelong mission: empowering others to advocate for themselves\u2014with confidence, clarity, and purpose.",
      "Professionally, Shoba brings over 30 years of technology leadership, leading global engineering teams, driving innovation, and mentoring professionals across the semiconductor and advanced battery industries. She combines analytical thinking with authentic leadership, offering audiences practical strategies they can apply immediately, be it speaking with a physician, leading a team, or navigating a difficult conversation at work.",
      "As the author of My Race Against Death, Shoba shares the lessons she learned through resilience, self-advocacy, and perseverance. Her story resonates because it is not simply about surviving extraordinary challenges; it is about discovering the confidence to ask questions, make informed decisions, and take ownership of your future.",
      "Expanding her mission beyond the stage, Shoba co-hosts The Wellness Circuit podcast with Sudha Rajagopalan. Guided by the belief that \u201CReal People. Real Lives. Better Health Together.\u201D, the podcast features inspiring conversations with patients, survivors, caregivers, physicians, researchers, and healthcare innovators. Each episode explores the human side of healthcare, sharing practical insights, emerging technologies\u2014including AI in healthcare\u2014and powerful stories that encourage listeners to become active participants in their own wellness journey.",
      "Whether writing, speaking, or podcasting, Shoba is passionate about creating conversations that educate, inspire, and empower people to take control of their health, career, and future.",
      "Shoba's keynote presentations inspire audiences to move from hesitation to action. Whether speaking to healthcare organizations, corporations, women's leadership conferences, employee resource groups, or professional associations, she equips participants with practical tools to communicate effectively, advocate for themselves, and create meaningful change.",
    ],
    image: speakerSheetImage,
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
          slug: "the-importance-of-healthcare-self-advocacy-shoba-rao-tedxtaftavenue",
        },
        slug: "advocating-for-your-health-and-wellness",
        benefitsHeading: "Why Advocate for Your Health?",
        benefits: [
          { title: "Personalized Care", description: "Every individual is unique, and so are their health needs. By advocating for yourself, you ensure that your healthcare is tailored to your specific needs and preferences." },
          { title: "Informed Decisions", description: "With the plethora of medical information available, it's essential to discern what's relevant to you. Being an active participant in your healthcare journey allows you to make decisions based on accurate and pertinent information." },
          { title: "Empowerment", description: "Taking charge of your health boosts your confidence and empowers you to make choices that align with your values and beliefs." },
          { title: "Improved Outcomes", description: "Studies have shown that patients who are engaged and proactive in their healthcare often have better outcomes and improved quality of life." },
        ],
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
          slug: "shoba-rao-speak-up-moving-beyond-bias-and-barriers-speak-resilience",
        },
        slug: "empowering-self-advocacy-in-the-workplace",
        benefitsHeading: "Why Self-Advocacy Matters at Work",
        benefits: [
          { title: "Personal Empowerment", description: "Self-advocacy empowers individuals to take control of their careers. By speaking up for oneself, individuals can ensure that their needs, desires, and aspirations are recognized and addressed." },
          { title: "Career Advancement", description: "Often, promotions, raises, and opportunities don't just come to those who wait; they come to those who ask." },
          { title: "Addressing Workplace Issues", description: "Not all workplace environments are perfect. Issues related to discrimination, harassment, or unfair treatment can arise. Self-advocacy is essential in these situations to ensure that concerns are addressed, and a safe, respectful workplace environment is maintained." },
          { title: "Ensuring Fair Compensation", description: "Discussing salaries and benefits can be challenging, but it's essential to ensure that one is fairly compensated for their work and skills. Self-advocacy plays a crucial role in salary negotiations and discussions about benefits." },
        ],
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
          slug: "interview-with-shoba-rao-author-of-my-race-against-death",
        },
        slug: "harnessing-body-language-and-voice-for-impactful-communications",
        benefitsHeading: "",
        benefits: [
          { title: "Building Confidence and Assertiveness", description: "Good communication skills empower individuals to speak up for themselves confidently. This assertiveness is key to self-advocacy, as it involves standing up for one's rights and interests. Successfully communicating one's needs can boost self-esteem and reinforce the belief in one's own worth and capabilities." },
          { title: "Influencing and Persuasion", description: "Good communicators can effectively persuade others to support their cause or viewpoint, which is often necessary in advocacy. Effective communication helps in building alliances and networks that can provide support and amplify one's advocacy efforts." },
          { title: "Emotional Expression and Regulation", description: "Being able to communicate emotions effectively helps in expressing how one feels about certain situations, which is crucial for personal validation and advocacy. Good communication can help manage stress and anxiety by ensuring that concerns are voiced and addressed." },
          { title: "Creating Positive Change", description: "Effective communication is essential for raising awareness about issues that matter to an individual, thereby driving social and organizational change. Sharing personal stories compellingly can inspire others and foster empathy, leading to broader support for one's advocacy efforts." },
        ],
      },
    ],
  },
  book: {
    heading: "My Race Against Death",
    description: "A memoir of survival, self-advocacy, and finding purpose through three cancer diagnoses and a kidney transplant. Shoba's raw, honest account of fighting for her life — and what she learned about advocating for yourself when the stakes are highest.",
    testimonial: '"A profoundly moving and necessary guide for anyone facing a medical crisis. Shoba\'s story is a masterclass in resilience and the sheer will to survive."',
    image: booksImage,
  },
  testimonials: {
    heading: "What Readers & Audiences Say",
    items: [
      {
        quote:
          "Shoba Rao offers an honest appraisal of a lifetime's worth of experiences that enabled her to overcome several significant health crises with a sense of wisdom from which we can all benefit. Her courage and determination as she faced these struggles serve as a reference guide for the uncertainties that we will each face throughout our lives.",
        name: "Corrie Painter",
        role: "Cancer survivor, Scientist and Advocate for cancer research",
      },
      {
        quote:
          "Cancer and chronic disease memoirs abound but none I've read are from the perspective of a Hindu girl who grew up in India then moved to the US to become an engineer and forge a successful high-tech career in a male dominated world. An accomplished Toastmaster speaker, the speechwriting skills honed by the author shine throughout this captivating book.",
        name: "Gloria Gene Moore",
        role: "Survivor of Non-Hodgkins lymphomas, Breast cancer, and Angiosarcoma",
      },
      {
        quote:
          "In this inspiring book, author Shoba Rao brings us an insightful and a warm approach to a difficult subject. Her engineering mind and resolute spirit are beautifully portrayed as Shoba takes us on her complex journey into the world of cancer. She weaves her story of grit and determination in an easy-to-read format which makes the book very apt for all.",
        name: "Lakshmi Mysore",
        role: "Teacher",
      },
    ],
  },
  resources: {
    heading: "Tools & Resources",
    description: "Digital tools designed to help you navigate your healthcare journey with confidence.",
    items: [
      {
        title: "Vaani",
        subtitle: "Self-Advocacy App",
        description: "Find your voice at the doctor's office. Vaani helps you prepare the questions to ask — so you leave your appointment with answers, not regrets.",
        url: "https://askvaani.org/",
        cta: "Try Vaani",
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
  shobasPodcast: {
    heading: "The Wellness Circuit",
    tagline: "Real People. Real Lives. Better Health Together.",
    hook: "Every health journey has a story. Every story has the power to inspire.",
    paragraphs: [
      "The Wellness Circuit is a podcast hosted by Shoba Rao and Sudha Rajagopalan, where meaningful conversations meet practical insights. Through honest discussions with patients, survivors, caregivers, healthcare professionals, researchers, and innovators, the podcast explores the human side of health and wellness.",
      "From life-changing diagnoses and organ transplantation to cancer survivorship, mental well-being, AI in healthcare, and preventive care, each episode highlights the resilience of ordinary people facing extraordinary challenges.",
      "As an engineer, Shoba sees wellness as a circuit\u2014where every connection matters. The podcast brings together experiences, knowledge, technology, and compassion to help listeners make informed decisions and become stronger advocates for their own health.",
    ],
    discoverHeading: "What You'll Discover",
    discover: [
      "Inspiring stories of resilience and hope",
      "Practical health insights you can apply",
      "Conversations with patients, caregivers, and medical experts",
      "Wellness habits of Real survivors",
      "Tools to become your own best health advocate",
    ],
    guestsHeading: "Featured Guests Include",
    guests: [
      "Organ transplant recipients",
      "Cancer survivors and advocates",
      "Physicians and healthcare professionals",
      "AI and healthcare innovators",
      "Community leaders making a difference",
      "Chronic illness warriors and many more",
    ],
    closing: "Because better conversations lead to better health.",
    youtubeUrl: "https://www.youtube.com/@TheWellnessCircuit-SS",
  },
  newsEvents: {
    description: "Stay up-to-date with the latest news and events featuring Shoba Rao, including upcoming speaking engagements, book signings, and inspiring stories of resilience and triumph.",
    videos: videoTalks,
    posts: blogPosts,
    podcasts: podcastEpisodes,
    events: [] as {
      title: string;
      location: string;
      month: string;
      day: string;
      description?: string;
    }[],
  },
};
