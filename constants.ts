import { Experience, Project, Education, SkillCategory } from './types';

export const PERSONAL_INFO = {
  name: "Roni Smith",
  title: "Software Engineer",
  email: "ronis@gmail.com",
  phone: "531-970-6666",
  location: "South Bend, Indiana",
  quote: "“The most valuable skill isn’t knowing everything — it’s learning anything”",
  summary: "Aspiring software Engineer with hands-on experience in real-world projects, including building a fully functional eCommerce platform and engineering smart devices with microcontrollers. Passionate about problem-solving and learning new technologies to build innovative, scalable solutions.",
  github: "https://github.com/Roni-TheMAN",
  linkedin: "https://www.linkedin.com/in/ronit-patel-man"
};

export const SKILLS: SkillCategory[] = [
  {
    title: "Languages & Tools",
    skills: ["Assembly", "C++", "JavaScript", "Python", "SQL", "HTML/CSS", "Flask", "SQLite", "SSMS", "React", "React Native", "Node.js"]
  },
  {
    title: "Technical Domains",
    skills: ["ML/DL", "Backend & Integrations", "Full-Stack Development", "Embedded & IoT Systems", "Rapid Prototyping"]
  }
];

export const CERTIFICATIONS = [
  "PCPP1 – Python Level 1",
  "Cloud Computing: Understanding Core Concepts"
];

export const EXPERIENCE: Experience[] = [
  {
    role: "Technical Installer",
    company: "Legacy Tech Solutions",
    period: "2023 – Present",
    description: [
      "Installed and configured hotel communication systems, including networking hardware, telephony units, access points, and backend control interfaces (GrandStream).",
      "Documented wiring layouts, device configurations, and issue resolutions for future maintenance and scalability."
    ]
  },
  {
    role: "Front Desk Manager",
    company: "Hotel Operations",
    period: "2021 - 2024",
    description: [
      "Supervised and trained front-desk staff, improving service efficiency, communication flow, and customer satisfaction scores.",
      "Handled escalations professionally, ensuring guest concerns were resolved with minimal disruption.",
      "Managed scheduling, reporting, and front-office workflows to keep operations running efficiently."
    ]
  }
];

export const PROJECTS: Project[] = [
  {
    title: "Smart eCommerce Platform",
    subtitle: "Personal Project",
    year: "2024",
    description: "Designed and deployed a full-stack eCommerce website for a family business. Integrated secure APIs, HTTPS, and request handling for dynamic customer experience. Developed robust backend for inventory, orders, and user management. Optimized for performance and responsive UI.",
    tags: ["Full-Stack", "React", "Node.js", "API Integration", "Secure Payment"]
  },
  {
    title: "IoT Garage Door Opener",
    subtitle: "Engineering Project",
    year: "2024",
    description: "Built a remote-controlled garage opener using ESP32 microcontroller and relay module. Programmed secure control logic with Wi-Fi integration. Focused on safety, low-power design, and mobile accessibility.",
    tags: ["IoT", "Embedded Systems", "ESP32", "C++", "Hardware"]
  }
];

export const EDUCATION: Education[] = [
  {
    school: "IUSB - South Bend, IN",
    degree: "Bachelor’s in Computer Science (BS)",
    year: "2025 – Present"
  },
  {
    school: "Ivy Tech Community College – South Bend, IN",
    degree: "Associate of Science in Computer Science",
    year: "2023 - 2025"
  }
];