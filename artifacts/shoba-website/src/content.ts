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
    calendlyUrl: "https://calendly.com/shoba-shobarao",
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
    title: "Advocacy Mentor \u00B7 Keynote Speaker \u00B7 Author \u00B7 Cancer Survivor",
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
        id: "healthcare",
        title: "The Importance of Healthcare Self-Advocacy",
        description: "Her TEDx talk. Navigating the healthcare system, asking the right questions, and fighting for your diagnosis. A powerful narrative that equips patients to be their own best advocates.",
        audiences: ["Patient Groups", "Hospitals", "Insurance", "Healthcare Conferences"],
        image: tedxImage,
      },
      {
        id: "speak-up",
        title: "Speak Up: Moving Beyond Bias and Barriers",
        description: "Empowering women and marginalized groups to advocate against workplace bias and discrimination. Practical tools for communication, visibility, and navigating corporate challenges.",
        audiences: ["Corporations", "DEI Events", "Women's Leadership"],
        image: speakUpImage,
      },
      {
        id: "resilience",
        title: "SPEAK Resilience",
        description: "Her signature framework for overcoming adversity. How she turned three cancer diagnoses into a roadmap for resilience and purpose.",
        audiences: ["All Audiences", "Corporate Events", "Associations"],
        image: interviewImage,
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
};
