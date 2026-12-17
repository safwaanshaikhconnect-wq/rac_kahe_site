export interface ClubInfo {
  name: string;
  shortName: string;
  clubId: string;
  district: string;
  rotaryYear: string;
  motto: string;
  tagline: string;
  founded: number;
  location: string;
  institution: string;
  sponsorClub: string;
  socials: {
    instagram: string;
    instagramHandle: string;
    linkedin?: string;
    email: string;
  };
}

export const CLUB: ClubInfo = {
  name: "Rotaract Club of Karpagam Academy of Higher Education",
  shortName: "Rotaract KAHE",
  clubId: "8824843",
  district: "Rotary District 3206",
  rotaryYear: "2026–27",
  motto: "Service Above Self",
  tagline: "Rise with Purpose, Soar with Impact",
  founded: 2022,
  location: "Coimbatore, Tamil Nadu, India",
  institution: "Karpagam Academy of Higher Education",
  sponsorClub: "Rotary Club of Coimbatore South",
  socials: {
    instagram: "https://www.instagram.com/rac_kahe/",
    instagramHandle: "@rac_kahe",
    email: "rackahe@gmail.com",
  },
};

export interface StatItem {
  id: string;
  value: string;
  label: string;
  highlight?: boolean;
}

export const STATS: StatItem[] = [
  { id: "years", value: "5+", label: "Years of Active Service" },
  { id: "district", value: "3206", label: "Rotary District", highlight: true },
  { id: "avenues", value: "5", label: "Avenues of Service" },
  { id: "projects", value: "65+", label: "Projects Delivered", highlight: true },
  { id: "members", value: "23", label: "Active Board Members" },
];

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  avenue:
    | "Community Service"
    | "District Priority Projects"
    | "Club Service"
    | "Professional Development";
  summary: string;
  description: string;
  impact: string;
  year: string;
  date?: string;
  location: string;
  metric?: string;
  partners?: string;
  status: "Active" | "Completed" | "Planning";
  isFlagship?: boolean;
  coverImage: string;
  photos: string[];
}

export const PROJECTS: ProjectItem[] = [
  {
    id: "flowcontrol",
    title: "Project FlowControl",
    subtitle: "Managing Traffic, Saving Lives",
    avenue: "Community Service",
    status: "Active",
    year: "RY 2026–27",
    date: "52 Weeks · 2 Days/Week",
    location: "L&T Pollachi Junction, Eachanari",
    metric: "52 Weeks · 104 Deployments",
    partners: "Local Traffic Police",
    isFlagship: true,
    summary:
      "Our biggest commitment and flagship community service project — volunteering alongside traffic police 2 days a week for a full year at L&T Pollachi Junction, Eachanari.",
    description:
      "Conducted during peak traffic hours (8:30–9:30 AM and 4:30–5:30 PM) across 52 weeks and 104 deployments in coordination with traffic police. Rotaractors actively regulate traffic flow, guide pedestrians, reduce congestion, and promote helmet, seat belt, and road safety discipline.",
    impact:
      "Delivered smoother peak-hour traffic movement, improved pedestrian safety, stronger civic collaboration between youth volunteers and traffic police, and hands-on leadership, teamwork, and real-time decision-making for Rotaractors.",
    coverImage: "/assets/projects/flowcontrol/1.webp",
    photos: [
      "/assets/projects/flowcontrol/1.webp",
      "/assets/projects/flowcontrol/2.webp",
      "/assets/projects/flowcontrol/3.webp",
      "/assets/projects/flowcontrol/4.webp",
      "/assets/projects/flowcontrol/5.webp",
      "/assets/projects/flowcontrol/6.webp",
    ],
  },
  {
    id: "paper-trail",
    title: "The Paper Trail",
    subtitle: "Save Trees, Use Tissues Wisely",
    avenue: "District Priority Projects",
    status: "Completed",
    year: "RY 2026–27",
    date: "Nov 16–22, 2026",
    location: "150+ Hotels across Coimbatore",
    metric: "150+ Partner Hotels",
    partners:
      "Rotary Club of Coimbatore South & Coimbatore District Hoteliers Association",
    summary:
      "Week-long environmental awareness campaign across 150+ hotels in Coimbatore encouraging responsible tissue usage and tree conservation.",
    description:
      "Organised jointly with the Rotary Club of Coimbatore South and the Coimbatore District Hoteliers Association from 16th to 22nd November 2026, engaging hotel management, staff, and diners to cut unnecessary tissue paper waste.",
    impact:
      "Extended practical conservation habits across Coimbatore's hospitality sector, highlighting the direct link between everyday paper wastage and protecting trees.",
    coverImage: "/assets/projects/paper-trail/1.webp",
    photos: [
      "/assets/projects/paper-trail/1.webp",
      "/assets/projects/paper-trail/2.webp",
      "/assets/projects/paper-trail/3.webp",
    ],
  },
  {
    id: "meridian",
    title: "MERIDIAN — 5th Installation",
    subtitle: "Ascending the Pinnacle of Purpose",
    avenue: "Club Service",
    status: "Completed",
    year: "RY 2026–27",
    location: "KAHE Campus, Coimbatore",
    metric: "5th Installation Ceremony",
    partners: "Rotary Club of Coimbatore South",
    summary:
      "The 5th Installation Ceremony welcoming Rtr. Mohammed Safwaan as President and formally inducting the Rotary Year 2026–27 Board of Directors.",
    description:
      "Sponsored by the Rotary Club of Coimbatore South (RID 3206), MERIDIAN gathered Rotaractors, faculty coordinators, Rotary dignitaries, and guests to honour outgoing leadership and inaugurate a new chapter of service and fellowship.",
    impact:
      "Strengthened continuity in club leadership and reinforced the bond between Rotaract, Rotary, and the KAHE academic community for Rotary Year 2026–27.",
    coverImage: "/assets/projects/meridian/1.webp",
    photos: [
      "/assets/projects/meridian/1.webp",
      "/assets/projects/meridian/2.webp",
      "/assets/projects/meridian/3.webp",
    ],
  },
  {
    id: "gear-up",
    title: "Gear Up",
    subtitle: "Inter-Club Biking & Fellowship Showcase",
    avenue: "District Priority Projects",
    status: "Completed",
    year: "RY 2026–27",
    date: "November 14, 2026",
    location: "KAHE V Block, Coimbatore",
    partners: "Rotaract Club of Coimbatore Cosmopolitan & Bikers Club CBE",
    summary:
      "Collaborative campus meet uniting Rotaract clubs, students, and Bikers Club CBE to celebrate motorcycling culture and build community fellowship.",
    description:
      "Organised with the Rotaract Club of Coimbatore Cosmopolitan and Bikers Club CBE on 14th November 2026 at KAHE V Block, creating an interactive platform for riders and students to exchange stories and connect.",
    impact:
      "Strengthened inter-club relationships and fostered active collaboration, networking, and fellowship between collegiate youth and Coimbatore's biking community.",
    coverImage: "/assets/projects/gear-up/1.webp",
    photos: [
      "/assets/projects/gear-up/1.webp",
      "/assets/projects/gear-up/2.webp",
      "/assets/projects/gear-up/3.webp",
      "/assets/projects/gear-up/4.webp",
    ],
  },
  {
    id: "empowered",
    title: "EmpowerEd",
    subtitle: "Government Kindergarten Infrastructure Support",
    avenue: "Community Service",
    status: "Active",
    year: "RY 2026–27",
    location: "Government Kindergarten, Coimbatore",
    metric: "20 Plants & Essential Facilities",
    summary:
      "Sustained community development project upgrading a government kindergarten with a shoe rack, 20 plants, and a footmat for a cleaner, greener classroom.",
    description:
      "Launched under RID 3206 to improve existing infrastructure at a local government kindergarten with ongoing plans for continued maintenance and gradual facility upgrades.",
    impact:
      "Improved daily organization and hygiene, introduced greenery to encourage environmental awareness, and created a welcoming child-friendly learning space.",
    coverImage: "/assets/projects/empowered/1.webp",
    photos: [
      "/assets/projects/empowered/1.webp",
      "/assets/projects/empowered/2.webp",
      "/assets/projects/empowered/3.webp",
    ],
  },
  {
    id: "thiruvonam-aagosham",
    title: "Thiruvonam Aagosham",
    subtitle: "Joint Inter-Club Onam Celebration",
    avenue: "Club Service",
    status: "Completed",
    year: "RY 2026–27",
    location: "Coimbatore",
    metric: "130+ Rotaractors · 10 Clubs",
    partners: "10 Coimbatore Rotaract Clubs",
    summary:
      "Vibrant 10-club Onam festival bringing together 130+ Rotaractors for traditional games, collective Pookolam, Maveli appearance, and cultural dance.",
    description:
      "Jointly presented by Rotaract Clubs across Coimbatore (Cosmopolitan, Crystals, Millenium, Sparks, Texcity, Unique, KAHE, KPR CAS, KPRIET, Saibaba Colony, and Young Vibrants), packed with traditional games, floral Pookolam, live performances, and a DJ session.",
    impact:
      "Celebrated cultural heritage and inclusivity, enabling members from different clubs to step beyond their circles and connect as one Rotaract family.",
    coverImage: "/assets/projects/thiruvonam-aagosham/1.webp",
    photos: [
      "/assets/projects/thiruvonam-aagosham/1.webp",
      "/assets/projects/thiruvonam-aagosham/2.webp",
      "/assets/projects/thiruvonam-aagosham/3.webp",
    ],
  },
  {
    id: "blueprint",
    title: "The Blueprint",
    subtitle: "Hands-On Project Ideation & Design Workshop",
    avenue: "Professional Development",
    status: "Completed",
    year: "RY 2026–27",
    date: "October 12, 2026",
    location: "KAHE Campus",
    summary:
      "Practical ideation workshop guiding students through problem discovery, structured brainstorming, research, and real-world project design.",
    description:
      "Organized on 12th October 2026 at the KAHE Campus, students collaborated in teams across every stage of project planning to transform observations into structured service concepts.",
    impact:
      "Sharpened creative problem-solving, teamwork, and project-planning skills, motivating students to turn ideas into practical community initiatives.",
    coverImage: "/assets/projects/blueprint/1.webp",
    photos: [
      "/assets/projects/blueprint/1.webp",
      "/assets/projects/blueprint/2.webp",
      "/assets/projects/blueprint/3.webp",
    ],
  },
  {
    id: "feedforward",
    title: "FeedForward",
    subtitle: "Community Meal Distribution Drive",
    avenue: "Community Service",
    status: "Completed",
    year: "RY 2026–27",
    date: "September 30, 2026",
    location: "Across Coimbatore",
    metric: "20 Meals Distributed",
    summary:
      "Direct social service drive delivering freshly prepared meals and warm conversation to 20 individuals in need across Coimbatore.",
    description:
      "Conducted on 30th September across multiple neighbourhoods in Coimbatore, Rotaractors personally met recipients, distributed meals, and worked together to share care and nourishment.",
    impact:
      "Provided direct meals to 20 people while nurturing empathy, teamwork, and grassroots social responsibility among student volunteers.",
    coverImage: "/assets/projects/feedforward/1.webp",
    photos: [
      "/assets/projects/feedforward/1.webp",
      "/assets/projects/feedforward/2.webp",
    ],
  },
  {
    id: "cleanathon",
    title: "Cleanathon",
    subtitle: "Saibaba Colony Dry-Waste Cleanup Drive",
    avenue: "Community Service",
    status: "Completed",
    year: "RY 2026–27",
    date: "October 2, 2026",
    location: "Saibaba Colony, Coimbatore",
    summary:
      "Early-morning 6:00 AM dry-waste cleanup drive across Saibaba Colony fostering civic stewardship and Rotaract fellowship.",
    description:
      "Held at 6:00 AM on 2nd October 2026 around Saibaba Colony, Coimbatore, Rotaractors gathered to clear dry waste from public areas and uphold neighbourhood cleanliness.",
    impact:
      "Left local surroundings visibly cleaner while reinforcing civic obligation and strong camaraderie among participating volunteers.",
    coverImage: "/assets/projects/cleanathon/1.webp",
    photos: [
      "/assets/projects/cleanathon/1.webp",
      "/assets/projects/cleanathon/2.webp",
    ],
  },
  {
    id: "speak-to-stun",
    title: "Speak To Stun — Session 2",
    subtitle: "Public Speaking & Communication Forum",
    avenue: "Professional Development",
    status: "Completed",
    year: "RY 2026–27",
    date: "August 5, 2026",
    location: "Open Auditorium, KAHE",
    summary:
      "Interactive Professional Service session helping students overcome stage fear and sharpen public speaking and audience engagement.",
    description:
      "Held on 5th August 2026 at the Open Auditorium, combining speaking exercises, interactive peer discussions, and lively communication activities.",
    impact:
      "Strengthened stage confidence, audience engagement, and interpersonal communication skills for emerging collegiate leaders.",
    coverImage: "/assets/projects/speak-to-stun/1.webp",
    photos: [
      "/assets/projects/speak-to-stun/1.webp",
      "/assets/projects/speak-to-stun/2.webp",
    ],
  },
];

export interface EventItem {
  id: string;
  title: string;
  date: string;
  formattedDate: string;
  avenue: string;
  status: "done" | "active" | "planning";
  location: string;
  description: string;
}

export const EVENTS: EventItem[] = [
  {
    id: "ev-1",
    title: "Annual Installation of the Board of Directors",
    date: "2026-07-15",
    formattedDate: "July 15, 2026",
    avenue: "Club Service",
    status: "done",
    location: "Auditorium, KAHE",
    description: "Official collaring and charter celebration for Rotary Year 2026–27 leadership.",
  },
  {
    id: "ev-2",
    title: "Camp Bloodline — Campus Voluntary Donation Drive",
    date: "2026-08-20",
    formattedDate: "August 20, 2026",
    avenue: "Community Service",
    status: "done",
    location: "Main Health Center, KAHE",
    description: "University-wide blood donation camp organized in coordination with regional blood banks.",
  },
  {
    id: "ev-3",
    title: "Rotaract Youth Leadership Summit",
    date: "2026-11-15",
    formattedDate: "November 15, 2026",
    avenue: "Professional Development",
    status: "active",
    location: "Conference Hall B, KAHE",
    description: "District-wide skill workshops, public speaking forums, and leadership development sessions.",
  },
  {
    id: "ev-4",
    title: "KAHE Rotaract Annual Cultural & Community Fest",
    date: "2027-02-10",
    formattedDate: "February 10, 2027",
    avenue: "Club Service",
    status: "planning",
    location: "Open Air Amphitheatre, KAHE",
    description: "Flagship annual festival bringing together district clubs for cultural and service showcases.",
  },
];

export interface PresidentItem {
  id: string;
  year: string;
  name: string;
  role: string;
  theme?: string;
  milestone?: string;
  isCurrent?: boolean;
}

export const PRESIDENTS: PresidentItem[] = [
  {
    id: "pres-2627",
    year: "RY 2026–27",
    name: "Rtr. Mohammed Safwaan",
    role: "President",
    theme: "Rise with Purpose, Soar with Impact",
    milestone: "Expansion of District Priority Projects, Digital Media Architecture, and 65+ Club Initiatives",
    isCurrent: true,
  },
  {
    id: "pres-2526",
    year: "RY 2025–26",
    name: "Rtr. Karthick Chandrasekar",
    role: "Immediate Past President",
    theme: "EGAM",
    milestone: "Campus-wide blood donation drives, community health outreach, and district recognitions",
  },
  {
    id: "pres-2425",
    year: "RY 2024–25",
    name: "Rtr. Vignesh",
    role: "Past President",
    theme: "A S S E R T : Assert, Manifest, Vanquish",
    milestone: "Establishment of specialized avenue mentorship programs and inter-collegiate conclaves",
  },
  {
    id: "pres-2324",
    year: "RY 2023–24",
    name: "Rtr. Hari Prasath",
    role: "Past President",
    theme: "Rise Together, Soar Beyond",
    milestone: "Strengthening club fellowship, district participation, and community impact initiatives",
  },
  {
    id: "pres-2223",
    year: "RY 2022–23",
    name: "Rtr. Akash Wilson",
    role: "Charter President",
    milestone: "Official chartering of the Rotaract Club of Karpagam Academy of Higher Education under District 3206",
  },
];

export interface ScrapbookItem {
  id: string;
  year: string;
  title: string;
  president: string;
  theme?: string;
  file: string;
  downloadName: string;
  fileSize: string;
}

export const SCRAPBOOKS: ScrapbookItem[] = [
  {
    id: "sb-2526",
    year: "RY 2025–26",
    title: "Annual Club Scrapbook 2025–26",
    president: "Rtr. Karthick Chandrasekar",
    theme: "EGAM",
    file: "/assets/scrapbooks/rac-kahe-scrapbook-25-26.pdf",
    downloadName: "RaC_KAHE_Scrapbook_25-26.pdf",
    fileSize: "12.9 MB",
  },
  {
    id: "sb-2425",
    year: "RY 2024–25",
    title: "Annual Club Scrapbook 2024–25",
    president: "Rtr. Vignesh",
    theme: "A S S E R T : Assert, Manifest, Vanquish",
    file: "/assets/scrapbooks/rac-kahe-scrapbook-24-25.pdf",
    downloadName: "RaC_KAHE_Scrapbook_24-25.pdf",
    fileSize: "19.1 MB",
  },
  {
    id: "sb-2324",
    year: "RY 2023–24",
    title: "Annual Club Scrapbook 2023–24",
    president: "Rtr. Hari Prasath",
    theme: "Rise Together, Soar Beyond",
    file: "/assets/scrapbooks/rac-kahe-scrapbook-23-24.pdf",
    downloadName: "RaC_KAHE_Scrapbook_23-24.pdf",
    fileSize: "24.5 MB",
  },
];

export interface TeamMember {
  name: string;
  role: string;
  department: string;
  image: string | null;
  tenure: string;
  phone?: string;
  email?: string;
}

export const TEAM: TeamMember[] = [
  { name: "Prof. Dr. Kalaikeselvan", role: "Faculty Coordinator", department: "Institutional & Advisory", image: "/assets/board-release/kalaikeselvan.png", tenure: "RY 2026–27" },
  { name: "Rtr. PP. MKR Hari Prasath", role: "Club Advisor", department: "Institutional & Advisory", image: "/assets/board-release/hari.png", tenure: "RY 2026–27" },
  { name: "Rtr. Mohammed Safwaan", role: "President", department: "Secretariat & Executive", image: "/assets/board-release/safwaan.png", tenure: "RY 2026–27", phone: "+91 70926 26258", email: "safwaanshaikh.connect@gmail.com" },
  { name: "Rtr. Bharani Krishna", role: "Secretary", department: "Secretariat & Executive", image: "/assets/board-release/bharani.png", tenure: "RY 2026–27", phone: "+91 63820 87247", email: "bharanikrishna37@gmail.com" },
  { name: "Rtr. Karthick Chandrasekar", role: "Immediate Past President & RLF", department: "Secretariat & Executive", image: "/assets/board-release/karthcik.png", tenure: "RY 2026–27" },
  { name: "Rtr. Giri S", role: "Vice President", department: "Secretariat & Executive", image: "/assets/board-release/giri.png", tenure: "RY 2026–27", phone: "+91 88381 91703", email: "rtr.giri07@gmail.com" },
  { name: "Rtr. Rineesha A", role: "Joint Secretary", department: "Secretariat & Executive", image: "/assets/board-release/rineesha.png", tenure: "RY 2026–27", phone: "+91 75300 19460", email: "rtrrineesha@gmail.com" },
  { name: "Rtr. Vishnu Prasath", role: "Special Aide & Membership Chair", department: "Secretariat & Executive", image: "/assets/board-release/vishnu.png", tenure: "RY 2026–27", phone: "+91 87546 90833", email: "rtr.vishnuprasath.kahe@gmail.com" },
  { name: "Rtr. Roshitha B", role: "Treasurer", department: "Special Portfolios", image: "/assets/board-release/roshitha.png", tenure: "RY 2026–27", phone: "+91 70102 26880", email: "rtr.roshitha.kahe@gmail.com" },
  { name: "Rtr. L Mohammed Sajad", role: "Sergeant-at-Arms", department: "Special Portfolios", image: "/assets/board-release/sajaad.png", tenure: "RY 2026–27", phone: "+91 96007 04801", email: "rtr.mohammedsajadl.kahe@gmail.com" },
  { name: "Rtr. S. Shahinthaneem", role: "Chair – All Avenues", department: "Special Portfolios", image: "/assets/board-release/shahinthanseem.png", tenure: "RY 2026–27", phone: "+91 75300 72886", email: "rtr.shahinthanseem.kahe@gmail.com" },
  { name: "Rtr. Vishal", role: "Chair – District Priority Project", department: "District Priority Projects", image: "/assets/board-release/vishal.png", tenure: "RY 2026–27", phone: "+91 63857 25189", email: "vishalmr295@gmail.com" },
  { name: "Rtr. Kiruthik M N", role: "Director – District Priority Projects", department: "District Priority Projects", image: "/assets/board-release/kiruthik.png", tenure: "RY 2026–27", phone: "+91 88257 01036", email: "rtr.kiruthik.kahe@gmail.com" },
  { name: "Rtr. Sudeep K", role: "Chair – Club Service", department: "Avenues of Service", image: "/assets/board-release/sudeep.png", tenure: "RY 2026–27", phone: "+91 73959 89822", email: "rtr.sudeep07@gmail.com" },
  { name: "Rtr. Akshita", role: "Director – Club Service", department: "Avenues of Service", image: "/assets/board-release/akshita.png", tenure: "RY 2026–27", phone: "+91 63790 99306", email: "rtr.akshita.kahe@gmail.com" },
  { name: "Rtr. Akhash Ram N", role: "Chair – Community Service", department: "Avenues of Service", image: "/assets/board-release/akhash.png", tenure: "RY 2026–27", phone: "+91 90258 89492", email: "rtr.akhashram.kahe@gmail.com" },
  { name: "Rtr. A. Udit", role: "Director – Community Service", department: "Avenues of Service", image: "/assets/board-release/udit.png", tenure: "RY 2026–27", phone: "+91 77083 53689", email: "rtr.udit.kahe@gmail.com" },
  { name: "Rtr. Mohamed Jamseeth", role: "Chair – International Service", department: "Avenues of Service", image: "/assets/board-release/jamsheeth.png", tenure: "RY 2026–27" },
  { name: "Rtr. Ann Thomas", role: "Director – International Service", department: "Avenues of Service", image: "/assets/board-release/ann-thomas.png", tenure: "RY 2026–27", phone: "+91 62381 60155", email: "rtr.ann.kahe@gmail.com" },
  { name: "Rtr. Anu Lakshmi S", role: "Chair – Professional Development", department: "Avenues of Service", image: "/assets/board-release/anu-lakshmi.png", tenure: "RY 2026–27", phone: "+91 90803 57151", email: "rtr.anulakshmi26@gmail.com" },
  { name: "Rtr. Meenakshi K", role: "Director – Professional Service", department: "Avenues of Service", image: "/assets/board-release/meenakshi.png", tenure: "RY 2026–27", phone: "+91 93632 97409", email: "rtr.meenakshi26@gmail.com" },
  { name: "Rtr. V Aakash", role: "Chair – Social Media & Editor", department: "Media & PR", image: "/assets/board-release/aakash.png", tenure: "RY 2026–27", phone: "+91 73970 62220", email: "rtr.aakash.kahe@gmail.com" },
  { name: "Rtr. Deepak", role: "Chair – Web Service & TRF", department: "Media & PR", image: "/assets/board-release/deepak.png", tenure: "RY 2026–27", phone: "+91 88386 67523", email: "rtr.deepak.kahe@gmail.com" },
  { name: "Rtr. Yokesh B R", role: "Chair – Public Relations", department: "Media & PR", image: "/assets/board-release/yokesh.png", tenure: "RY 2026–27", phone: "+91 93457 72744", email: "rtr.yokesh13@gmail.com" },
  { name: "Rtr. Vikas", role: "Chair – Blood Donor Wing", department: "Campus Outreach", image: "/assets/board-release/vikash.png", tenure: "RY 2026–27", phone: "+91 99654 17200", email: "rtr.vikas.kahe@gmail.com" },
  { name: "Rtr. Assmitha B", role: "Chair – Campus Engagement", department: "Campus Outreach", image: "/assets/board-release/assmitha.png", tenure: "RY 2026–27", phone: "+91 87789 46846", email: "rtr.assmitha.kahe@gmail.com" },
];

export interface JournalArticle {
  id: string;
  title: string;
  category: string;
  date: string;
  readTime: string;
  excerpt: string;
}

export const JOURNAL_ENTRIES: JournalArticle[] = [
  {
    id: "art-1",
    title: "Decade of Dedication: Reflecting on Service Above Self in Coimbatore",
    category: "Club History",
    date: "October 2026",
    readTime: "4 min read",
    excerpt: "Examining ten years of grassroots community engagement, university partnerships, and youth development at Karpagam Academy of Higher Education.",
  },
  {
    id: "art-2",
    title: "Mobilizing Collegiate Youth for District Priority Impact",
    category: "Leadership",
    date: "September 2026",
    readTime: "5 min read",
    excerpt: "How structured avenue roles and real-time operational coordination allow student leaders to execute high-stakes service projects.",
  },
  {
    id: "art-3",
    title: "The Architecture of Meaningful Community Service",
    category: "Community Impact",
    date: "August 2026",
    readTime: "3 min read",
    excerpt: "Moving beyond one-time charity events toward sustained civic interventions that empower local institutions.",
  },
];
