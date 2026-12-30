export interface ProjectItem {
  id: string;
  category: string;
  title: string;
  description: string;
  stack: string[];
  visualType: "airline" | "cityfix" | "water" | "bank" | "dashboard";
}

export interface ServiceItem {
  num: string;
  title: string;
  scope: string;
}

export interface JourneyItem {
  label: string;
  title: string;
  meta: string;
  detail: string;
}

export interface LeadershipItem {
  role: string;
  organization: string;
  date: string;
  description: string;
  isPresent: boolean;
}

export const portfolioData = {
  brand: {
    firstLetter: "V",
    rest: "ISHWAA T.",
    fullName: "Vishwaa T",
    role: "MERN Stack Developer",
  },

  intro: {
    line: "I BUILD FULL-STACK WEB APPLICATIONS.",
  },

  nav: [
    { id: "projects", label: "Projects" },
    { id: "about", label: "About" },
    { id: "leadership", label: "Leadership" },
    { id: "skills", label: "Skills" },
    { id: "contact", label: "Contact" },
  ],

  hero: {
    eyebrow: "IT STUDENT • MERN STACK DEVELOPER",
    heading: "VISHWAA T",
    roleLine: "FULL-STACK DEVELOPER / MERN STACK",
    supportingCopy: "Building full-stack web apps with React, Node.js, and MongoDB.",
    primaryCta: { label: "EXPLORE MY WORK", href: "#projects" },
    secondaryCta: { label: "Get In Touch", href: "#contact" },
    resume: {
      label: "Download Résumé",
      href: "/KCET_IT_23UIT061.pdf",
      fileName: "KCET_IT_23UIT061.pdf",
    },
  },

  highlights: [
    { value: "05", label: "Featured Projects" },
    { value: "01", label: "Full-Stack Internship" },
    { value: "7.94", label: "CGPA (through Semester 6)" },
  ],

  projectsSection: {
    eyebrow: "Featured Works",
    heading: "PROJECTS.",
    githubProfileCta: {
      label: "View GitHub Profile",
      href: "https://github.com/VISHWAA-T",
    },
    items: [
      {
        id: "cityfix",
        category: "AI-Enabled MERN App",
        title: "CityFix",
        description:
          "Public Infrastructure Issue Reporting and Resolution System. Built with MERN stack integrated with AI for automated complaint generation and tracking.",
        stack: ["MongoDB", "Express.js", "React.js", "Node.js", "AI"],
        visualType: "cityfix",
      },
      {
        id: "smart-water",
        category: "AI & IoT System",
        title: "AI & IoT-Based Smart Water Distribution System",
        description:
          "Intelligent Leak Detection and Real-Time Alerts system using AI and IoT technologies for monitoring water distribution infrastructure.",
        stack: ["IoT", "AI", "Sensors", "Real-Time Monitoring"],
        visualType: "water",
      },
      {
        id: "airline-reservation",
        category: "Full-Stack Web App",
        title: "Airline Reservation System",
        description:
          "Built a MERN application with flight search, seat availability, and booking-detail management. Developed REST APIs and a responsive React booking interface.",
        stack: ["MongoDB", "Express.js", "React.js", "Node.js"],
        visualType: "airline",
      },
      {
        id: "bank-loan",
        category: "Java Full-Stack App",
        title: "Fortress Bank Loan Management System",
        description:
          "Comprehensive loan management system built with Spring Boot backend and PostgreSQL database for handling loan applications, approvals, and tracking.",
        stack: ["Spring Boot", "PostgreSQL", "Java", "REST APIs"],
        visualType: "bank",
      },
      {
        id: "institute-dashboard",
        category: "Data Analytics",
        title: "Institute Performance Dashboard",
        description:
          "Power BI dashboard for visualizing and analyzing institute performance metrics, providing insights through interactive data visualizations.",
        stack: ["Power BI", "Data Analytics", "Visualization"],
        visualType: "dashboard",
      },
    ] satisfies ProjectItem[],
  },

  about: {
    eyebrow: "Student / Developer / Builder",
    heading: "ABOUT ME.",
    portrait: {
      src: "/images/vishwaa-coat.png",
      alt: "Portrait of Vishwaa T wearing a dark suit",
      caption: "Vishwaa T / MERN Stack Developer",
    },
    bio: "I'm a B.Tech Information Technology student at Kamaraj College of Engineering and Technology. I build web applications across the frontend, backend, and database. During my full-stack internship, I contributed to a Loan Management System and gained hands-on experience in system integration and deployment.",
    technologies: ["React.js", "Node.js", "Express.js", "MongoDB", "JavaScript"],
    areasOfFocus: [
      "Full-Stack Web Development",
      "REST API Development",
      "Responsive Interfaces",
    ],
  },

  leadership: {
    eyebrow: "KAMARAJ COLLEGE OF ENGINEERING AND TECHNOLOGY",
    heading: "LEADERSHIP EXPERIENCE.",
    items: [
      {
        role: "Vice President",
        organization: "HackShield Club, Department of IT",
        date: "Apr 2025 – Present",
        description: "Led and coordinated technical events, workshops and hackathons, working with club members and faculty to drive innovation and knowledge sharing.",
        isPresent: true,
      },
      {
        role: "Class Representative",
        organization: "Department of IT",
        date: "Sep 2023 – Present",
        description: "Acted as a bridge between students and faculty, handling communication and coordination.",
        isPresent: true,
      },
      {
        role: "Event Coordinator",
        organization: "NICTITATE'26 Symposium, Department of IT",
        date: "Mar 2026",
        description: "Led the planning and coordination of events for the department symposium, ensuring successful execution and participant engagement.",
        isPresent: false,
      },
      {
        role: "Student Coordinator",
        organization: "Natya'24 Cultural Event",
        date: "Mar 2025",
        description: "Supported event coordination, team collaboration and smooth execution of activities.",
        isPresent: false,
      },
    ] satisfies LeadershipItem[],
  },

  journey: {
    eyebrow: "Education / Experience / Leadership",
    heading: "MY JOURNEY.",
    items: [
      {
        label: "Experience",
        title: "Full Stack Developer Intern, Vinsup Infotech Pvt. Ltd.",
        meta: "June 2025",
        detail:
          "Contributed features across the frontend, backend, and database of a web-based Loan Management System.",
      },
      {
        label: "Education",
        title: "B.Tech in Information Technology, Kamaraj College of Engineering and Technology, Virudhunagar",
        meta: "2023-2027 | CGPA: 7.94 through Semester 6",
        detail: "",
      },
      {
        label: "Leadership",
        title: "Vice President, Hack Shield Club, Department of IT",
        meta: "Since 2025",
        detail: "",
      },
      {
        label: "Leadership",
        title: "Student Coordinator, Natya ’25, state-level cultural programme",
        meta: "March 2025",
        detail: "",
      },
    ] satisfies JourneyItem[],
  },

  skills: {
    eyebrow: "What I Work With",
    heading: "TECHNICAL SKILLS.",
    items: ["Frontend", "Backend", "Cloud", "Database", "Integration", "Deployment"],
    techStack: [
      "React.js",
      "JavaScript",
      "Node.js",
      "Express.js",
      "MongoDB",
      "MySQL",
      "PostgreSQL",
      "Java",
      "C",
      "Git",
    ],
  },

  contact: {
    heading: "CONTACT.",
    supportingLine: "Open to entry-level developer roles and collaborations.",
    email: "vishwaat021@gmail.com",
    location: "Madurai, Tamil Nadu, India",
    github: "https://github.com/VISHWAA-T",
    linkedin: "https://www.linkedin.com/in/vishwaa-t-0a8b742b3",
  },
} as const;
