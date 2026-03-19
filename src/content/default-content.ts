import type { SiteContent } from "@/types/site";

export const defaultContent: SiteContent = {
  site: {
    title: "EESTEC LC Sarajevo",
    description: "Empowering students through technology, collaboration, and innovation.",
    navigation: [
      { label: "Home", href: "#home" },
      { label: "News", href: "#news" },
      { label: "About", href: "#about" },
      { label: "Partners", href: "#partners" },
      { label: "Events", href: "#events" },
      { label: "Timeline", href: "#timeline" },
      { label: "Board", href: "#board" },
      { label: "Contact", href: "#contact" },
    ],
  },
  hero: {
    kicker: "EESTEC LC Sarajevo",
    title: "Build your network, skills, and impact with Europe’s leading student engineers.",
    subtitle:
      "We bring together ambitious engineering students to co-create projects, host events, and unlock global opportunities in tech.",
    primaryCta: { label: "Become a member", href: "#contact" },
    secondaryCta: { label: "Explore events", href: "#events" },
    badges: [
      { icon: "🌍", label: "50+ European cities" },
      { icon: "⚡", label: "Tech-first community" },
      { icon: "🎯", label: "Career-ready programs" },
    ],
    highlight: {
      title: "2024/2025 highlights",
      subtitle: "Impactful projects led by students",
      description:
        "From international workshops to local industry collaborations, we deliver year-round experiences that shape future leaders.",
      stats: [
        { label: "Members", value: "120+" },
        { label: "Events", value: "30+" },
        { label: "Partners", value: "15" },
        { label: "Countries", value: "50+" },
      ],
    },
  },
  about: {
    title: "About us",
    subtitle: "A community that connects students with real-world engineering experiences.",
    paragraphs: [
      "EESTEC (Electrical Engineering Students’ European Association) is a non-profit network of ambitious students with a shared passion for technology and innovation.",
      "Our Sarajevo local committee creates learning opportunities through conferences, workshops, and international exchanges, helping members develop both technical and professional skills.",
      "We believe in peer-to-peer learning, cross-border collaboration, and building a supportive environment for future engineers.",
    ],
    highlights: [
      {
        eyebrow: "Community",
        title: "Built on collaboration",
        description:
          "We work together across Europe to launch initiatives that empower students and promote inclusive leadership.",
      },
      {
        eyebrow: "Learning",
        title: "Hands-on growth",
        description:
          "Our activities combine tech skills, soft skills, and mentorship to keep members ready for industry challenges.",
      },
      {
        eyebrow: "Network",
        title: "Global connections",
        description:
          "Access opportunities across 50+ European cities and connect with thousands of ambitious engineers worldwide.",
      },
    ],
  },
  news: {
    title: "Latest news",
    subtitle: "What’s happening in our community right now.",
    items: [
      {
        id: "1",
        title: "Applications for the annual tech challenge are open",
        excerpt: "Join teams from across Europe and solve real-world engineering challenges.",
        fullContent: "Join teams from across Europe and solve real-world engineering challenges.",
        date: "Feb 2026",
        tag: "Open call",
        author: "EESTEC LC Sarajevo",
      },
      {
        id: "2",
        title: "New industry partnership announced",
        excerpt: "We are teaming up with leading companies to bring more workshops to Sarajevo.",
        fullContent: "We are teaming up with leading companies to bring more workshops to Sarajevo.",
        date: "Jan 2026",
        tag: "Partnership",
        author: "EESTEC LC Sarajevo",
      },
      {
        id: "3",
        title: "Member spotlight: project teams",
        excerpt: "Meet the students driving innovation inside the local committee.",
        fullContent: "Meet the students driving innovation inside the local committee.",
        date: "Jan 2026",
        tag: "Community",
        author: "EESTEC LC Sarajevo",
      },
    ],
  },
  partners: {
    title: "Annual partners",
    subtitle: "Trusted by organizations that invest in student talent.",
    items: [
      {
        id: "1",
        name: "Dzaic Commerce",
        description: "Annual partner supporting student initiatives and events.",
      },
      {
        id: "2",
        name: "Encode",
        description: "Industry partner delivering workshops and mentorship.",
      },
    ],
  },
  events: {
    title: "Featured events",
    subtitle: "Workshops, conferences, and exchanges curated by students.",
    items: [
      {
        id: "1",
        title: "IMW: Call of Perreo – LC Madrid",
        excerpt: "International motivational weekend with leadership training and cultural exchange.",
        fullContent: "International motivational weekend with leadership training and cultural exchange.",
        date: "Mar 2026",
        location: "Madrid, Spain",
        tag: "International",
      },
      {
        id: "2",
        title: "Industry 4.0 workshop",
        excerpt: "A practical dive into smart manufacturing and automation technologies.",
        fullContent: "A practical dive into smart manufacturing and automation technologies.",
        date: "Apr 2026",
        location: "Sarajevo, Bosnia and Herzegovina",
        tag: "Workshop",
      },
    ],
  },
  timeline: {
    title: "Timeline",
    subtitle: "Milestones from recent years.",
    items: [
      {
        id: "timeline-1",
        title: "EESTech Challenge Sarajevo",
        description: "International competition focused on data-driven engineering solutions.",
        date: "2025",
      },
      {
        id: "timeline-2",
        title: "JobFair Sarajevo",
        description: "Career fair connecting students with regional employers.",
        date: "2024",
      },
      {
        id: "timeline-3",
        title: "Soft Skills Academy",
        description: "Training sessions to develop leadership and communication skills.",
        date: "2023",
      },
    ],
  },
  board: {
    title: "Board",
    subtitle: "Meet the team leading EESTEC LC Sarajevo.",
    members: [
      {
        id: "1",
        name: "Ena Sabanovic",
        role: "Chairwoman",
        email: "chair@eestec-sa.ba",
        bio: "Guides strategic direction and ensures the committee delivers on its mission.",
      },
      {
        id: "2",
        name: "Amina Hajric",
        role: "Vice Chair for External Relations",
        email: "pr@eestec-sa.ba",
        bio: "Builds partnerships and handles communications with external stakeholders.",
      },
      {
        id: "3",
        name: "Tarik Dedic",
        role: "Vice Chair for IT",
        email: "it@eestec-sa.ba",
        bio: "Leads digital platforms and supports the technical infrastructure.",
      },
    ],
  },
  contact: {
    title: "Contact",
    subtitle: "Let’s start a conversation.",
    location: "University of Sarajevo Campus, Sarajevo, Bosnia and Herzegovina",
    email: "cp@eestec-sa.ba",
    phone: "+387 1 239 4000",
  },
};
