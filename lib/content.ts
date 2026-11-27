export const profile = {
  name: "Yamin Phyu",
  logo: "YaminPhyu",
  email: "ymp2171995@gmail.com",
  headline: "Yamin Phyu",
  intro: "I turn ideas into engaging digital experiences. Passionate about building intuitive, responsive, and high-performance web applications that make a difference.",
  photo: "",
  resume: "/YaminPhyu-Resume.pdf",
  github: "https://github.com/yaminphyu",
  linkedin: "https://www.linkedin.com/in/yamin-phyu-982192197/",
};

export const about = {
  bio: "I'm a Frontend Developer with over 4 years of experience turning ideas and complex requirements into meaningful digital experiences. Throughout my career, I've worked on diverse web applications, from interactive user interfaces to feature-rich platforms. I enjoy taking ownership of frontend development, solving technical challenges, and collaborating with teams to deliver reliable products. Beyond writing code, I'm passionate about frontend architecture, clean code, performance optimization, and creating intuitive user experiences. I'm always exploring new technologies and looking for ways to grow as an engineer.",
  cards: [
    { title: "Education", text: "BE-IT from Technological University (HmawBi)" },
    { title: "Projects", text: "Worked on multiple web applications and frontend systems." },
  ],
};

export type Project = {
  title: string;
  description: string;
  stack: string[];
  status?: string;
  live: string;
  github: string;
  image?: string;
};

export const projects: Project[] = [
  {
    title: "Portfolio Website",
    description:
      "A modern and fully responsive personal portfolio website designed to showcase my frontend development skills, professional experiences, featured projects, and technical expertise through a clean and interactive user interface.",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Resend", "React", "Lottie React"],
    live: "https://yaminportfolio.vercel.app/",
    github: "https://github.com/yaminphyu/Kaung-Hanny-WeddingInvitation",
  },
  {
    title: "Wedding Invitation Website",
    description:
      "A responsive wedding invitation website that displays event details and collects guest RSVP responses through Google Forms integration.",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Google Forms (RSVP response collection)"],
    live: "https://kaung-hanny-wedding-invitation.vercel.app/",
    github: "https://github.com/yaminphyu/Kaung-Hanny-WeddingInvitation",
  },
  {
    title: "Calculator Web App",
    description:
      "A responsive calculator web app that supports basic arithmetic operations with interactive UI and dark mode toggle.",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "REST API"],
    live: "https://calculator-three-psi-90.vercel.app/",
    github: "https://github.com/yaminphyu/calculator",
  },
  {
    title: "Recipe Finder Web App",
    description:
      "A responsive recipe discovery web app that allows users to browse, search, and filter healthy recipes through a clean and interactive interface.",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "REST API"],
    live: "https://recipe-finder-beta-two.vercel.app/",
    github: "https://github.com/yaminphyu/recipe-finder",
  },
  {
    title: "Foodie Web",
    description:
      "A responsive restaurant landing page featuring menu sections, chef profiles, testimonials, and a reservation form.",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "REST API"],
    live: "https://foodie-six-plum.vercel.app/",
    github: "https://github.com/yaminphyu/foodie",
  },
  {
    title: "Vege Web",
    status: "In progress",
    description:
      "A responsive e-commerce UI for browsing organic food products with category filtering and product listing components.",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "REST API"],
    live: "https://vege-web.vercel.app/",
    github: "https://github.com/yaminphyu/vege-web",
  },
  // {
  //   title: "Admin Dashboard",
  //   status: "In progress",
  //   description:
  //     "A modern admin dashboard UI currently under development, focusing on reusable components and responsive dashboard layouts.",
  //   stack: ["Next.js", "TypeScript", "Tailwind CSS", "REST API"],
  //   live: "https://ymp-admin-dashboard.vercel.app/",
  //   github: "https://github.com/yaminphyu/ecme-admin-dashboard",
  // },
];

export const skills = [
  { title: "Languages", items: ["HTML", "CSS", "JavaScript", "TypeScript", "PHP"] },
  { title: "Frameworks", items: ["React", "Next.js", "Vue.js", "Laravel", "Redux"] },
  { title: "UI libraries", items: ["Tailwind CSS", "Bootstrap", "Material UI", "Chakra UI"] },
  { title: "Integrations", items: ["REST APIs", "WebSocket", "Chatwoot", "MPU and Dinger payments"] },
];

export const experience = [
  {
    role: "Frontend Developer",
    company: "Everlast Information & App Dev Co., Ltd",
    location: "Cambodia",
    period: "April 2024 - Present",
    current: true,
    mark: "E",
    stack: ["ReactJS", "Next.js", "TypeScript", "Tailwind CSS", "REST APIs", "WebSocket", "Chatwoot"],
    points: [
      "Developed client-facing web applications using ReactJS, Next.js, TypeScript, and Tailwind CSS.",
      "Built reusable UI component libraries to improve development efficiency across multiple projects.",
      "Integrated RESTful APIs, WebSocket, and live chat systems (Chatwoot) to support real-time features.",
      "Optimized web performance and improved Lighthouse scores by reducing bundle size.",
      "Collaborated with backend developers, designers, and product managers to deliver scalable features.",
    ],
  },
  {
    role: "Web Developer",
    company: "Village Link | Awba Entity",
    location: "Myanmar",
    period: "Oct 2022 - March 2024",
    mark: "VL",
    stack: ["Admin panels", "CSV processing", "Role-based access", "MPU", "Dinger"],
    points: [
      "Developed and maintained multiple web systems and admin platforms.",
      "Built the HtwetToe admin panel with user management, posts, notifications, and reporting tools.",
      "Implemented CSV data processing and role-based access control.",
      "Developed social platform features for agricultural community interaction.",
      "Integrated MPU and Dinger payment gateways for financial transactions.",
      "Supported microfinance system digitization and resolved production issues.",
    ],
  },
  {
    role: "Web Developer",
    company: "AGGA.IO Co., Ltd",
    location: "Myanmar",
    period: "Dec 2020 - Sep 2022",
    mark: "AG",
    stack: ["Healthcare platform", "Appointment scheduling", "Dinger", "ISP system"],
    points: [
      "Built a healthcare platform connecting admins, doctors, laboratories, and patients.",
      "Developed appointment scheduling, consultation, and laboratory workflow features.",
      "Integrated Dinger payment system for secure transaction processing.",
      "Created an ISP service management system for client registration, billing verification, and appointment handling.",
    ],
  },
  {
    role: "Web Developer",
    company: "Micro Service Myanmar Co., Ltd",
    location: "Myanmar",
    period: "Sep 2019 - Sep 2022",
    mark: "MS",
    stack: ["REST API", "E-commerce", "Shopping cart"],
    points: [
      "Built an API under the guidance of my lead developer for an e-commerce website focused on selling groceries.",
      "Functionality includes browsing products, managing the shopping cart (adding and removing items), marking favorites, and calculating items.",
    ],
  },
];
