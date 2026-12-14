export interface PersonalConfig {
  name: string;
  heroGreeting: string;
  brandWordmark: string;
  professionalRole: string;
  primaryHeadline: string;
  supportingIntroduction: string;
  heroParagraphs: string[];
  aboutParagraphs: string[];
  education: {
    degree: string;
    field: string;
    currentYear: string;
    college: string;
    location: string;
  };
  primaryTechnicalInterests: string[];
  photo?: {
    src: string;
    alt: string;
  };
  contact: {
    heading: string;
    description: string;
    whatsappCtaLabel: string;
  };
  resume: {
    filePath: string;
    isAvailable: boolean;
    notice: string;
  };
}

export const personalConfig: PersonalConfig = {
  name: 'ATHARVA VADDEPALLI',
  heroGreeting: "Hi, I'm Atharva.",
  brandWordmark: 'ATHARVA.',
  professionalRole: 'Java Backend Developer | Spring Boot | AI/ML Enthusiast',
  primaryHeadline: 'Building practical software through backend engineering and intelligent applications.',
  supportingIntroduction:
    "I'm Atharva Vaddepalli, a Computer Science Engineering student interested in backend engineering, software architecture and intelligent applications. I enjoy understanding how systems work and building practical software solutions.",
  heroParagraphs: [
    "I'm Atharva Vaddepalli, a Computer Science Engineering student interested in backend engineering, software architecture and intelligent applications. I enjoy understanding how systems work and building practical software solutions.",
    'I work primarily with Java, Spring Boot, Python and databases, while exploring how backend engineering can power data-driven and AI-enabled applications.',
  ],
  aboutParagraphs: [
    "I'm a Third Year B.Tech Computer Science Engineering student at N. B. Navale Sinhgad College of Engineering, Solapur. My primary focus is designing structured server-side logic, relational data models, and maintainable software systems.",
    'In backend engineering, I work mostly with Java and the Spring ecosystem—building REST APIs, transactional service layers, and normalized schemas in PostgreSQL and MySQL with Hibernate and JPA. I care about predictable contracts, input validation, and clear separation of concerns.',
    'Alongside backend systems, I explore Python and applied Machine Learning to see how data-driven analysis and computational pipelines can support practical scientific and engineering tools. Through academic research software, hackathons, and campus leadership, I continue sharpening my architectural thinking.',
  ],
  education: {
    degree: 'B.Tech',
    field: 'Computer Science Engineering',
    currentYear: 'Third Year',
    college: 'N. B. Navale Sinhgad College of Engineering, Solapur',
    location: 'Solapur, Maharashtra, India',
  },
  primaryTechnicalInterests: [
    'Java programming',
    'Core Java',
    'Data Structures and Algorithms',
    'Spring Boot',
    'Spring Framework',
    'REST API development',
    'Hibernate and JPA',
    'PostgreSQL and MySQL',
    'Python',
    'Machine Learning',
    'Software architecture',
    'Data-driven applications',
  ],
  contact: {
    heading: 'Want to connect?',
    description:
      'Have a project idea, collaboration opportunity, or just want to talk about technology? Feel free to reach out.',
    whatsappCtaLabel: 'Chat on WhatsApp',
  },
  resume: {
    filePath: '/resume.pdf',
    isAvailable: false, // Honestly marked: raw PDF file will be attached in assets; interactive preview is provided
    notice: 'Resume preview is available via the interactive developer summary. The static PDF file will be linked directly upon document finalization.',
  },
};
