export interface SkillItem {
  title: string;
  description: string;
  icon: "Shield" | "Code" | "Layout" | "Cpu" | "Terminal" | "Users";
  colorClass: string;
  tags: string[];
}

export interface ProjectItem {
  title: string;
  subtitle: string;
  date: string;
  status?: string;
  description: string;
  highlights: string[];
  techStack: string[];
  image: string;
  githubUrl: string;
  liveUrl?: string;
}

export interface CertificationItem {
  title: string;
  issuer: string;
  date?: string;
  image: string;
  certificateId?: string;
  fileUrl?: string;
  fileType?: "pdf" | "image";
  downloadName?: string;
  verifyUrl?: string;
}

export interface InternshipItem {
  id: string;
  role: string;
  organization: string;
  period: string;
  duration?: string;
  location?: string;
  hrManager?: string;
  certificateId?: string;
  signedDate?: string;
  badge: string;
  image: string;
  description: string;
  highlights: string[];
  certificatePreviewUrl?: string;
  certificatePdfUrl?: string;
  certificateDownloadName?: string;
  offerLetterPdfUrl?: string;
  offerLetterDownloadName?: string;
  offerLetterDate?: string;
}

export interface EducationItem {
  institution: string;
  location: string;
  degree: string;
  specialization?: string;
  score?: string;
  period: string;
  videoEmbedUrl?: string;
  videoUrl?: string;
}

export interface UniversityCourseItem {
  title: string;
  description: string;
  icon:
    | "Network"
    | "FileSearch"
    | "Lock"
    | "Scale"
    | "Cloud"
    | "Crosshair"
    | "Code"
    | "Shield"
    | "Calculator"
    | "Cpu"
    | "MessageSquare"
    | "GitBranch"
    | "Server"
    | "Blocks"
    | "Database"
    | "Brain"
    | "KeyRound"
    | "Activity"
    | "FileText"
    | "ShieldCheck";
}

export interface UniversityTab {
  id: string;
  label: string;
  icon:
    | "MapPin"
    | "BookOpen"
    | "ShieldCheck"
    | "Award"
    | "Calendar"
    | "Sparkles";
  heading: string;
  description: string;
  coursesHeading?: string;
  courses?: UniversityCourseItem[];
  gallery: {
    image: string;
    caption: string;
    description?: string;
    aspect?: "landscape" | "portrait";
    videoEmbedUrl?: string;
    videoUrl?: string;
  }[];
  banner: {
    image: string;
    caption: string;
    videoEmbedUrl?: string;
    videoUrl?: string;
    localVideoUrl?: string;
    videoBadge?: string;
  };
}

export type AchievementCategory = "technical" | "entrepreneurial" | "personal";

export interface AchievementCategoryMeta {
  id: AchievementCategory;
  label: string;
  subtitle: string;
}

export interface AchievementItem {
  id: string;
  category: AchievementCategory;
  tag: string;
  title: string;
  issuer: string;
  date?: string;
  statHighlight?: string;
  description: string;
  featured: boolean;
  icon:
    | "Trophy"
    | "Award"
    | "Shield"
    | "Medal"
    | "Rocket"
    | "Users"
    | "Sparkles";
}

export interface EntrepreneurshipVenture {
  id: string;
  name: string;
  role: string;
  websiteUrl?: string;
  websiteLabel?: string;
  logo: string;
  accentGradient: string;
  description: string;
  focusAreas: string[];
  ctaLabel: string;
  showcaseImages?: { image: string; caption: string }[];
}

export interface EntrepreneurshipHighlight {
  title: string;
  description: string;
  icon: "TrendingUp" | "Wallet" | "Settings2" | "Cpu" | "Users" | "Layers";
}

export const portfolioData = {
  siteUrl: "https://sanjeevsinghprotfolio.vercel.app",
  profile: {
    name: "Sanjeev Singh",
    initials: "SS",
    badgeText: "Cybersecurity & Blockchain",
    headline: "Cybersecurity & Blockchain | Entrepreneur | AI Developer | Full-Stack",
    bio: "I am Sanjeev Singh, pursuing B.Tech in Computer Science and Engineering (Specialization: Cybersecurity & Blockchain) at Lovely Professional University. As an entrepreneur co-founding CorporateSaathi and Spotwon Group, alongside my work as an AI and full-stack developer, I focus on cybercrime investigation, threat detection, and building secure, practical solutions for real-world problems.",
    avatar: "/images/hero-avatar-studio.jpg",
    email: "singhsanjeev9525@gmail.com",
    phone: "9525323361",
    linkedinUrl: "https://www.linkedin.com/in/sanjeev-singh",
    linkedinLabel: "Sanjeev Singh",
    githubUrl: "https://github.com/sanjeev_singh29",
    githubHandle: "sanjeev_singh29",
    instagramUrl: "https://www.instagram.com/mr.rajput_29/",
    facebookUrl: "https://www.facebook.com/sanieev.singhujjain",
    resumePdfUrl: "/Sanjeev_Singh_CV.pdf",
  },

  navLinks: [
    { id: "hero", label: "Home" },
    { id: "entrepreneurship", label: "Ventures" },
    { id: "skills", label: "Skills" },
    { id: "internships", label: "Internships" },
    { id: "projects", label: "Projects" },
    { id: "certifications", label: "Certifications" },
    { id: "university", label: "Education" },
    { id: "achievements", label: "Achievements" },
  ],

  skills: [
    {
      title: "Cybersecurity & Forensics",
      description:
        "Hands-on experience in cybercrime investigation, phishing and social engineering analysis, digital forensics, threat identification, and incident response.",
      icon: "Shield",
      colorClass: "text-emerald-600",
      tags: ["Kali Linux", "Ethical Hacking", "Digital Forensics", "TryHackMe"],
    },
    {
      title: "Programming Languages",
      description:
        "Strong foundation in systems and application programming with C++, JavaScript, C, and PHP for efficient problem-solving and backend logic.",
      icon: "Code",
      colorClass: "text-sky-600",
      tags: ["C++", "JavaScript", "C", "PHP"],
    },
    {
      title: "Frontend & Web Frameworks",
      description:
        "Building clean, responsive, user-focused web interfaces using HTML, CSS, React, TypeScript, Tailwind CSS, and Vite.",
      icon: "Layout",
      colorClass: "text-amber-600",
      tags: ["React", "HTML", "CSS", "Tailwind CSS"],
    },
    {
      title: "AI & Threat Intelligence",
      description:
        "Integrating AI/OCR, machine learning models, automated risk scoring, and REST & Threat Intelligence APIs into live platforms.",
      icon: "Cpu",
      colorClass: "text-blue-600",
      tags: ["AI/OCR", "Machine Learning", "REST APIs", "Flask"],
    },
    {
      title: "Tools & Platforms",
      description:
        "Daily workflow across security and modern AI developer environments including Kali Linux, Linux Shell Scripting, Codex, Antigravity, and GitHub.",
      icon: "Terminal",
      colorClass: "text-purple-600",
      tags: ["Kali Linux", "Codex", "Antigravity", "GitHub"],
    },
    {
      title: "Core Soft Skills",
      description:
        "Analytical problem-solving, effective team collaboration, and rapid adaptability demonstrated across police cyber cell training and live deployments.",
      icon: "Users",
      colorClass: "text-rose-600",
      tags: ["Problem-Solving", "Team Player", "Adaptability"],
    },
  ] as SkillItem[],

  projects: [
    {
      title: "Aarogya-AI – AI Powered Health Analysis & Disease Risk Detection",
      subtitle: "AI Health Companion",
      date: "",
      status: "Live",
      description:
        "Designed an AI-powered web-based health companion to analyze medical reports, understand health issues, and provide patient-friendly insights.",
      highlights: [
        "Integrated AI/OCR, machine learning, report comparison, health Q&A, and automatic doctor-question generation for personalized health assistance.",
        "Enabled users to verify extracted information, compare previous and current reports, identify changes, and receive ML-based disease-risk indications.",
      ],
      techStack: [
        "React",
        "TypeScript",
        "JavaScript",
        "Tailwind CSS",
        "Vite",
        "AI/OCR",
        "Machine Learning",
        "REST APIs",
      ],
      image: "/images/project-aarogya.jpg",
      githubUrl: "https://github.com/sanjeev_singh29",
      liveUrl: "#projects",
    },
    {
      title: "ThreatByt – URL Scanning",
      subtitle: "AI Cybersecurity Platform",
      date: "",
      status: "Live",
      description:
        "Developed ThreatByt, an AI-powered cybersecurity platform for detecting phishing URLs, scam websites, and suspicious web threats through real-time security analysis.",
      highlights: [
        "Conducted real-time threat analysis to identify phishing attempts and suspicious URLs.",
        "Implemented automated risk scoring and layered threat analysis to provide fast, explainable security verdicts for suspicious URLs.",
      ],
      techStack: [
        "Python",
        "Flask",
        "JavaScript",
        "HTML/CSS",
        "Machine Learning",
        "REST APIs",
        "Threat Intelligence APIs",
      ],
      image: "/images/project-threatbyt.jpg",
      githubUrl: "https://github.com/sanjeev_singh29",
      liveUrl: "#projects",
    },
    {
      title: "Eventza – Event Booking & Management Platform",
      subtitle: "Event Booking Platform",
      date: "",
      status: "Live",
      description:
        "Developed Eventza, a web-based event booking platform connecting customers with catering, decor, entertainment, and event service providers through a centralized hub.",
      highlights: [
        "Built a centralized booking workflow to discover providers, manage event requirements, and review customer feedback submissions.",
        "Planned Supabase database management and Google OAuth authentication for secure user access and scalable backend operations.",
      ],
      techStack: [
        "Supabase",
        "Google OAuth",
        "Web Development",
        "Event Management",
        "Booking System",
        "Database Management",
      ],
      image: "/images/project-eventza.jpg",
      githubUrl: "https://github.com/sanjeev_singh29",
      liveUrl: "#projects",
    },
    {
      title: "Namaste India – Tour & Travel Planning Platform",
      subtitle: "Travel Planning Platform",
      date: "",
      status: "GitHub",
      description:
        "Developed Namaste India, a web-based travel platform for exploring destinations, discovering travel experiences, and planning trips across India.",
      highlights: [
        "Built an interactive destination discovery and travel search experience featuring popular Indian destinations.",
        "Designed hotel listings, travel offers, user login interfaces, traveller testimonials, and travel articles.",
      ],
      techStack: [
        "HTML5",
        "CSS3",
        "JavaScript",
        "GSAP",
        "ScrollTrigger",
        "Font Awesome",
        "Responsive Web Design",
      ],
      image: "/images/project-namaste-india.jpg",
      githubUrl: "https://github.com/Sanjeevsingh29/Travel-planner-",
    },
  ] as ProjectItem[],

  certifications: [
    {
      title: "CompTIA Network+",
      issuer: "CompTIA",
      date: "Aug 2026",
      image: "/images/cert-comptia.svg",
    },
    {
      title: "Oracle Cloud Infrastructure Certified Foundations Associate",
      issuer: "Oracle",
      date: "Sep 2026",
      image: "/images/cert-oracle.svg",
      fileUrl: "/certificates/oracle-oci-foundations-certificate.pdf",
      fileType: "pdf",
      downloadName: "Oracle_OCI_Foundations_Certificate.pdf",
      verifyUrl:
        "https://drive.google.com/file/d/1uhTKsQV957qecji0J_UDlvd5cSC8npyX/view?usp=sharing",
    },
    {
      title: "CyberSec: Artificial Intelligence and Cryptocurrencies",
      issuer: "Forensic Fusion",
      date: "Aug 2026",
      image: "/images/cert-forensic-fusion.svg",
      fileUrl: "/certificates/forensic-fusion-cybersec-ai-crypto.pdf",
      fileType: "pdf",
      downloadName: "Forensic_Fusion_CyberSec_AI_Crypto.pdf",
    },
    {
      title: "CyberSmart Awareness (CSR Project Internship)",
      issuer: "WNS Cares Foundation",
      date: "Oct 2025",
      image: "/images/cert-wns-cybersmart.svg",
      fileUrl: "/certificates/wns-cybersmart-certificate.jpg",
      fileType: "image",
      downloadName: "WNS_Cares_CyberSmart_Certificate.jpg",
    },
    {
      title: "Cyber Security Overview",
      issuer: "Infosys",
      date: "May 2026",
      image: "/images/cert-infosys-cyber.svg",
    },
    {
      title: "Ministry of Youth Affairs & Sports",
      issuer: "My Bharat",
      date: "Oct 2025",
      image: "/images/cert-mybharat.svg",
    },
    {
      title: "C++ Programming",
      issuer: "Infosys",
      date: "Aug 2025",
      image: "/images/cert-infosys-cpp.svg",
    },
    {
      title: "Ethical Hacking",
      issuer: "SKILLERA",
      date: "Jan 2025",
      image: "/images/cert-skillera-eh.svg",
    },
    {
      title: "Linux Command & Shell Scripting",
      issuer: "SKILLERA",
      date: "Nov 2024",
      image: "/images/cert-skillera-linux.svg",
    },
  ] as CertificationItem[],

  internships: [
    {
      id: "parvadable-sre-2026",
      role: "Site Reliability Engineer (SRE) Intern",
      organization: "Parvadable Web Services",
      period: "September 2026 – December 2026",
      duration: "90 Days",
      location: "Kharadi, Pune, Maharashtra",
      hrManager: "Tushar Gavit",
      certificateId: "PWS-12169B1",
      signedDate: "1st Dec, 2026",
      badge: "Completed",
      image: "/images/logo-parvadable.svg",
      description:
        "Successfully completed a 90-day internship program at Parvadable Web Services as a Site Reliability Engineer (SRE) Intern. Gained professional exposure and practical learning experience in site reliability engineering, infrastructure operations, system reliability, and modern technology workflows.",
      highlights: [],
      certificatePreviewUrl: "/certificates/parvadable-sre-certificate.jpg",
      certificatePdfUrl: "/certificates/parvadable-sre-certificate.pdf",
      certificateDownloadName: "Parvadable_SRE_Certificate_PWS-12169B1.pdf",
    },
    {
      id: "apcsip-cyber-2026",
      role: "APCSIP (Amroha Police Cybersecurity Internship Program)",
      organization: "Amroha Police Cyber Cell",
      period: "May 2026",
      certificateId: "ACSIP/2026/255",
      badge: "Certificate",
      image: "/images/intern-apcsip.svg",
      description:
        "Completed hands-on cybersecurity internship with the Amroha Police Cyber Cell team, working on real-world cybercrime investigation and incident response.",
      highlights: [
        "Learned practical cybercrime investigation, digital evidence analysis, and cybersecurity awareness practices with the Cyber Cell team.",
        "Gained hands-on knowledge of investigating phishing, social engineering, and online fraud cases using cybersecurity tools and techniques.",
        "Learned digital forensics, threat identification, evidence documentation, and incident response procedures in real-world cases.",
      ],
      certificatePreviewUrl: "/certificates/amroha-police-cyber-certificate.jpg",
      certificatePdfUrl: "/certificates/amroha-police-cyber-certificate.pdf",
      certificateDownloadName: "Amroha_Police_Cyber_Certificate_ACSIP_2026_255.pdf",
    },
  ] as InternshipItem[],

  university: {
    name: "Lovely Professional University",
    location: "Phagwara, Punjab",
    degree: "B.Tech in Computer Science & Engineering",
    specialization: "Cybersecurity & Blockchain",
    period: "Since July 2024",
    websiteUrl: "https://www.lpu.in/",
    image: "/images/lpu-campus.jpg",
    bio: "Pursuing my Bachelor of Technology in Computer Science and Engineering with a specialization in Cybersecurity & Blockchain at Lovely Professional University. Combining academic foundations with practical TryHackMe labs, security tooling, and AI-driven engineering projects.",
    earlierEducation: [
      {
        institution: "Lovely Professional University",
        location: "Phagwara, Punjab",
        degree: "Bachelor of Technology - Computer Science and Engineering",
        specialization: "Specialization: Cybersecurity & Blockchain",
        period: "Since July 2024",
      },
      {
        institution: "Sanskruti Jr. College",
        location: "Mumbai, Maharashtra",
        degree: "Intermediate (Class XII)",
        specialization: "Stream: PCMB + IT",
        period: "April 2022 - May 2024",
      },
      {
        institution: "Atharv Academy",
        location: "Mumbai, Maharashtra",
        degree: "Matriculation (Class X)",
        period: "April 2021 - May 2022",
      },
    ] as EducationItem[],
    tabs: [
      {
        id: "campus",
        label: "Campus Life",
        icon: "MapPin",
        heading: "Campus Experience",
        description:
          "Experiencing LPU's vibrant, tech-driven campus in Phagwara, Punjab, collaborating with peers across coding clubs, security rooms and university-wide events.",
        gallery: [
          {
            image: "/images/tab-campus-1.jpg",
            caption: "LPU Tech Campus",
            aspect: "landscape",
          },
          {
            image: "/images/tab-campus-2.jpg",
            caption: "Central Library & Study",
            aspect: "landscape",
          },
          {
            image: "/images/tab-campus-3.jpg",
            caption: "Cybersecurity & Innovation Hub",
            aspect: "landscape",
          },
        ],
        banner: {
          image: "/images/tab-banner-campus.svg",
          caption: "Lovely Professional University — B.Tech CSE Journey",
          videoEmbedUrl:
            "https://www.youtube.com/embed/2Xo_jTojZxw?si=ZSoKZ2Y8Lw70Umt2",
          videoUrl: "https://youtu.be/2Xo_jTojZxw?si=ZSoKZ2Y8Lw70Umt2",
        },
      },
      {
        id: "academics",
        label: "Academics",
        icon: "BookOpen",
        heading: "Cybersecurity & Blockchain Track",
        description:
          "Focused coursework in Computer Science & Engineering covering programming, data structures, operating systems, network security, cryptography, ethical hacking, blockchain technology, AI/ML for security, cloud security, and risk management.",
        courses: [
          {
            title: "Introduction to Programming & Data Structures",
            description:
              "Foundational programming paradigms, control structures, pointers, recursion, arrays, linked lists, stacks, and queues.",
            icon: "Code",
          },
          {
            title: "Principles of Cyber Security",
            description:
              "Core security principles (CIA triad), threat landscapes, authentication mechanisms, security policies, and foundational defense concepts.",
            icon: "Shield",
          },
          {
            title: "Mathematics for Engineers",
            description:
              "Linear algebra, calculus, discrete mathematics, probability, and mathematical modeling used in computing and cryptography.",
            icon: "Calculator",
          },
          {
            title: "Digital Logic & Computer Organization",
            description:
              "Boolean algebra, logic gates, combinational and sequential circuits, CPU architecture, instruction cycles, and memory hierarchy.",
            icon: "Cpu",
          },
          {
            title: "Communication Skills",
            description:
              "Technical communication, structured presentations, professional writing, active listening, and collaborative workplace communication.",
            icon: "MessageSquare",
          },
          {
            title: "Advanced Data Structures & Algorithms",
            description:
              "Trees, graphs, hashing, greedy and dynamic programming techniques, sorting optimization, and asymptotic time-space complexity.",
            icon: "GitBranch",
          },
          {
            title: "Operating Systems & Network Security",
            description:
              "Process management, memory scheduling, file systems, kernel hardening, firewalls, intrusion detection, and secure network protocols.",
            icon: "Server",
          },
          {
            title: "Fundamentals of Blockchain Technology",
            description:
              "Distributed ledgers, consensus mechanisms, cryptographic hashing, Merkle trees, decentralized networks, and blockchain architecture.",
            icon: "Blocks",
          },
          {
            title: "DBMS",
            description:
              "Relational data modeling, SQL querying, normalization, transaction management, indexing, and database security controls.",
            icon: "Database",
          },
          {
            title: "AI Basics",
            description:
              "Search algorithms, knowledge representation, reasoning, introductory machine learning concepts, and intelligent agent design.",
            icon: "Brain",
          },
          {
            title: "Cryptography & Secure Systems",
            description:
              "Symmetric and asymmetric encryption, public key infrastructure (PKI), digital signatures, hashing, and secure protocol design.",
            icon: "KeyRound",
          },
          {
            title: "Ethical Hacking & Penetration Testing",
            description:
              "Reconnaissance, vulnerability scanning, exploitation techniques, web and network security testing, and remediation reporting.",
            icon: "Crosshair",
          },
          {
            title: "Smart Contracts & Blockchain Applications",
            description:
              "Decentralized application (dApp) development, smart contract design, gas optimization, and smart contract security auditing.",
            icon: "Blocks",
          },
          {
            title: "ML for Security Applications",
            description:
              "Anomaly detection, phishing and malware classification, threat scoring models, feature engineering, and automated security analytics.",
            icon: "Activity",
          },
          {
            title: "Research Methodology & Technical Writing",
            description:
              "Literature review, experimental design, quantitative analysis, academic citation standards, and structured technical documentation.",
            icon: "FileText",
          },
          {
            title: "Advanced Topics in Blockchain",
            description:
              "Layer-2 scaling, zero-knowledge proofs, cross-chain interoperability, enterprise permissioned ledgers, and emerging consensus protocols.",
            icon: "Blocks",
          },
          {
            title: "Cloud Security & Data Privacy",
            description:
              "Cloud architecture protection, identity and access management, encryption at rest and in transit, compliance, and privacy controls.",
            icon: "Cloud",
          },
          {
            title: "Cybersecurity Risk Management",
            description:
              "Risk assessment frameworks, threat modeling, vulnerability prioritization, business continuity planning, and security governance.",
            icon: "ShieldCheck",
          },
        ],
        gallery: [],
        banner: {
          image: "/images/tab-banner-acad-classroom.jpg",
          caption: "B.Tech CSE — Cybersecurity & Blockchain Specialization",
        },
      },
      {
        id: "labs",
        label: "Security Practice",
        icon: "ShieldCheck",
        heading: "Hands-On Labs & CTF Practice",
        description:
          "Applying classroom security theory in practical environments through TryHackMe rooms, Kali Linux forensics, shell scripting and real-time URL threat intelligence.",
        coursesHeading: "Security Practice Areas & Domains",
        courses: [
          {
            title: "CompTIA Network+",
            description:
              "Networking fundamentals, TCP/IP architecture, routing and switching, wireless protocols, and network security troubleshooting.",
            icon: "Network",
          },
          {
            title: "Digital Forensics",
            description:
              "Evidence acquisition, disk and memory analysis, artifact recovery, chain-of-custody documentation, and cybercrime investigation techniques.",
            icon: "FileSearch",
          },
          {
            title: "Securing Computing Systems",
            description:
              "Operating system hardening, access control models, vulnerability mitigation, endpoint defense, and system-level security architecture.",
            icon: "Lock",
          },
          {
            title: "Cloud Computing",
            description:
              "Cloud service models, virtualization, distributed infrastructure, identity and access management, cloud security, and data privacy.",
            icon: "Cloud",
          },
          {
            title: "Cyber Law",
            description:
              "Information technology regulations, digital evidence admissibility, data privacy frameworks, compliance, and cybercrime legal standards.",
            icon: "Scale",
          },
          {
            title: "Penetration Testing (Pentesting)",
            description:
              "Ethical hacking methodologies, reconnaissance, vulnerability enumeration, controlled exploitation, web and network assessment, and security remediation reporting.",
            icon: "Crosshair",
          },
        ],
        gallery: [
          {
            image: "/images/tab-labs-1.jpg",
            caption: "TryHackMe Global Top 10",
            aspect: "landscape",
          },
          {
            image: "/images/tab-labs-2.jpg",
            caption: "Kali Linux & Shell Scripting",
            aspect: "landscape",
          },
          {
            image: "/images/tab-labs-3.jpg",
            caption: "ThreatByt Phishing Analysis",
            aspect: "landscape",
          },
        ],
        banner: {
          image: "/images/tab-banner-labs.jpg",
          caption: "Top 20 TryHackMe Room Solver & Cyber Cell Intern",
        },
      },
      {
        id: "spotlight",
        label: "Spotlight",
        icon: "Sparkles",
        heading: "The Spotlight",
        description:
          "Startup leadership, entrepreneurship showcases and university recognition highlights at Lovely Professional University, including Spotwon, CorporateSaathi and INNOpreneur 2026 at IIT Ropar.",
        gallery: [
          {
            image: "/images/spotlight/spotlight-1.jpg",
            caption: "Startup Success Stories — Spotwon",
            aspect: "portrait",
          },
          {
            image: "/images/spotlight/spotlight-18.jpg",
            caption: "Spotwon Esports — Co-Founder Feature",
            aspect: "portrait",
          },
          {
            image: "/images/spotlight/spotlight-2.jpg",
            caption: "LPU School of CSE Feature",
            aspect: "portrait",
          },
          {
            image: "/images/spotlight/spotlight-3.jpg",
            caption: "CorporateSaathi Campus Showcase",
            aspect: "portrait",
          },
          {
            image: "/images/spotlight/spotlight-4.jpg",
            caption: "Build Your Startup, Not Paperwork",
            aspect: "portrait",
          },
          {
            image: "/images/spotlight/spotlight-5.jpg",
            caption: "CorporateSaathi Co-Founders",
            aspect: "portrait",
          },
          {
            image: "/images/spotlight/spotlight-6.jpg",
            caption: "LPU B.Tech CSE Startup Booth",
            aspect: "portrait",
          },
          {
            image: "/images/spotlight/spotlight-7.jpg",
            caption: "CorporateSaathi Leadership Team",
            aspect: "portrait",
          },
          {
            image: "/images/spotlight/spotlight-9.jpg",
            caption: "INNOpreneur 2026 @ IIT Ropar",
            aspect: "portrait",
          },
          {
            image: "/images/spotlight/spotlight-8.jpg",
            caption: "Startup Booth @ IIT Ropar",
            aspect: "landscape",
          },
          {
            image: "/images/spotlight/spotlight-10.jpg",
            caption: "Campus Startup Team",
            aspect: "landscape",
          },
          {
            image: "/images/spotlight/spotlight-11.jpg",
            caption: "CorporateSaathi — Managing Director",
            aspect: "landscape",
          },
          {
            image: "/images/spotlight/spotlight-12.jpg",
            caption: "LPU Wall of Fame Presentation",
            aspect: "landscape",
          },
          {
            image: "/images/spotlight/spotlight-13.jpg",
            caption: "Wall of Honor Mentoring Session",
            aspect: "landscape",
          },
          {
            image: "/images/spotlight/spotlight-14.jpg",
            caption: "LPU Campus Recognition & Award",
            aspect: "landscape",
          },
          {
            image: "/images/spotlight/spotlight-15.jpg",
            caption: "Wall of Honor Team Interaction",
            aspect: "landscape",
          },
          {
            image: "/images/spotlight/spotlight-16.jpg",
            caption: "IDEA-X Pitch Showcase at LPU",
            aspect: "landscape",
          },
          {
            image: "/images/spotlight/spotlight-17.jpg",
            caption: "IDEA-X Mentors & CorporateSaathi Team",
            aspect: "landscape",
          },
        ],
        banner: {
          image: "",
          caption: "",
        },
      },
    ] as UniversityTab[],
    highlights: [
      {
        title: "Cybersecurity & Blockchain",
        description:
          "Specialized B.Tech CSE curriculum paired with Ethical Hacking, CompTIA Network+ prep, and Linux shell scripting.",
        icon: "BookOpen",
      },
      {
        title: "Teamwork & Leadership",
        description:
          "Active team player collaborating on AI health diagnostics, security tooling, and Amroha Police Cyber Cell investigations.",
        icon: "Users",
      },
      {
        title: "Industry Readiness",
        description:
          "Bridging academics and production through live full-stack deployments, Oracle Cloud foundations, and practical CTF ranks.",
        icon: "Award",
      },
    ],
  },

  juniorCollege: {
    name: "Sanskruti Jr. College",
    location: "Mumbai, Maharashtra",
    degree: "Intermediate (Class XII)",
    qualification: "Stream: PCMB + IT",
    period: "April 2022 - May 2024",
    videoEmbedUrl:
      "https://www.youtube.com/embed/chRWRm8UryA?si=nNGEIR8UK-VyUm5l",
    videoUrl: "https://youtu.be/chRWRm8UryA?si=nNGEIR8UK-VyUm5l",
    bio: "Completed Intermediate (Class XII) in the PCMB + IT stream (Physics, Chemistry, Mathematics, Biology, and Information Technology) at Sanskruti Jr. College in Mumbai, Maharashtra, building strong scientific and computing foundations before pursuing B.Tech in Computer Science & Engineering at Lovely Professional University.",
    tabs: [
      {
        id: "subjects",
        label: "Subjects",
        icon: "BookOpen",
        heading: "PCMB + IT Academic Subjects",
        description:
          "Completed higher-secondary coursework across Physics, Chemistry, Mathematics, Biology, and Information Technology. Click any subject below to read a short overview.",
        gallery: [
          {
            image: "/images/jr-subj-physics.svg",
            caption: "Physics",
            description:
              "Studied classical mechanics, optics, electricity, magnetism and semiconductor fundamentals, strengthening quantitative problem-solving and physical systems modeling.",
          },
          {
            image: "/images/jr-subj-chemistry.svg",
            caption: "Chemistry",
            description:
              "Covered atomic structure, chemical bonding, thermodynamics, organic reactions, and analytical chemistry through structured theory and laboratory experiments.",
          },
          {
            image: "/images/jr-subj-maths.svg",
            caption: "Mathematics",
            description:
              "Built strong foundations in calculus, linear algebra, probability, trigonometry, and coordinate geometry essential for computer science and cryptography.",
          },
          {
            image: "/images/jr-subj-biology.svg",
            caption: "Biology",
            description:
              "Explored cell biology, genetics, human physiology, and biotechnology concepts through scientific observation and practical laboratory analysis.",
          },
          {
            image: "/images/jr-subj-it.svg",
            caption: "Information Technology",
            description:
              "Learned web fundamentals, database concepts, networking basics and structured logic building, sparking my path into cybersecurity and software engineering.",
          },
        ],
        banner: {
          image: "/images/jr-banner-subj.svg",
          caption: "Sanskruti Jr. College — PCMB + IT Academic Foundation",
        },
      },
      {
        id: "events",
        label: "Events",
        icon: "Calendar",
        heading: "College Events & Co-Curriculars",
        description:
          "Participated actively in academic workshops, science exhibitions, cultural celebrations, and athletic meets that cultivated teamwork, discipline, and leadership outside the classroom.",
        gallery: [
          { image: "/images/jr-event-1.svg", caption: "Science & Tech Exhibitions" },
          { image: "/images/jr-event-2.svg", caption: "Annual Cultural & Youth Programs" },
          { image: "/images/jr-event-3.svg", caption: "Sports Meets & District Marathon" },
        ],
        banner: {
          image: "/images/jr-banner-event.svg",
          caption: "Co-Curricular Excellence & Student Engagement",
        },
      },
      {
        id: "memories",
        label: "Memories",
        icon: "Sparkles",
        heading: "Memorable Campus Moments",
        description:
          "Photo and video memories from classroom sessions, campus celebrations, and friendships at Sanskruti Jr. College (April 2022 – May 2024).",
        gallery: [
          {
            image: "/images/memories/memory-1.jpg",
            caption: "Classroom Group Memory",
            aspect: "landscape",
          },
          {
            image: "/images/memories/memory-2.jpg",
            caption: "Classmates & Lecture Hall",
            aspect: "landscape",
          },
          {
            image: "/images/memories/memory-3.jpg",
            caption: "Campus Corridor Duo",
            aspect: "portrait",
          },
          {
            image: "/images/memories/memory-4.jpg",
            caption: "Traditional Day Portrait",
            aspect: "portrait",
          },
          {
            image: "/images/memories/memory-5.jpg",
            caption: "Campus Balcony View",
            aspect: "portrait",
          },
          {
            image: "/images/memories/memory-6.jpg",
            caption: "Classroom Portrait",
            aspect: "portrait",
          },
          {
            image: "/images/memories/memory-7.jpg",
            caption: "Traditional Day Group Photo",
            aspect: "portrait",
          },
        ],
        banner: {
          image: "",
          caption: "Sanskruti Jr. College Memories (April 2022 – May 2024)",
          localVideoUrl: "/videos/sanskruti-memories.mp4",
        },
      },
    ] as UniversityTab[],
  },

  achievementCategories: [
    {
      id: "technical",
      label: "Technical Achievements",
      subtitle:
        "Cybersecurity rankings, CTF practice milestones, cybercrime investigation programs and hackathons.",
    },
    {
      id: "entrepreneurial",
      label: "Entrepreneurial Achievements",
      subtitle:
        "Startup competitions, university entrepreneur spotlights, pitch showcases and venture milestones.",
    },
    {
      id: "personal",
      label: "Personal & Leadership Achievements",
      subtitle:
        "Athletics endurance, campus leadership recognitions and community volunteering impact.",
    },
  ] as AchievementCategoryMeta[],

  achievements: [
    {
      id: "tryhackme-global-rank",
      category: "technical",
      tag: "Cybersecurity Ranking & CTF",
      title: "Top 10 Global Rank · Top 20 TryHackMe Room Solver",
      issuer: "TryHackMe",
      date: "July 2026",
      statHighlight: "Top 10 Global Rank · Top 20 Room Solver",
      description:
        "Secured Top 10 Global Rank and Top 20 TryHackMe Room Solver recognition through hands-on cybersecurity practice across offensive and defensive security rooms.",
      featured: true,
      icon: "Shield",
    },
    {
      id: "amroha-police-cyber",
      category: "technical",
      tag: "Cybersecurity & Forensics",
      title: "Amroha Police Cybersecurity Program (APCSIP)",
      issuer: "Amroha Police Cyber Cell (U.P.)",
      date: "June 2026",
      description:
        "Awarded Certificate of Completion signed by the Superintendent of Police, Amroha (U.P.), recognizing successful completion of real-world cybercrime investigation and cybersecurity training.",
      featured: false,
      icon: "Award",
    },
    {
      id: "lpu-startup-success-story",
      category: "entrepreneurial",
      tag: "University Startup Recognition",
      title: "Startup Success Stories — #EduRevolution Spotlight",
      issuer: "School of CSE · Lovely Professional University",
      date: "January 2026",
      description:
        "Featured by Lovely Professional University in its #EduRevolution Startup Success Stories ('The Rise of a New Generation of Leaders') recognizing Sanjeev Singh as Founder & CEO of Spotwon.",
      featured: true,
      icon: "Rocket",
    },
    {
      id: "innopreneur-iit-ropar",
      category: "entrepreneurial",
      tag: "Startup Competition & Showcase",
      title: "INNOpreneur 2026 — Innovation & Entrepreneurship",
      issuer: "IIT Ropar · TBIF & Ministry of Education",
      date: "November 2026",
      description:
        "Represented student innovation and entrepreneurship at INNOpreneur 2026 hosted at IIT Ropar in association with the Technology Business Incubator Foundation, Ministry of Education, and Think India.",
      featured: false,
      icon: "Sparkles",
    },
    {
      id: "ideax-corporatesaathi-pitch",
      category: "entrepreneurial",
      tag: "Venture Showcase & Milestone",
      title: "IDEA-X Pitch Showcase — CorporateSaathi",
      issuer: "Lovely Professional University (IDEA-X)",
      date: "November 2026",
      description:
        "Showcased CorporateSaathi ('India's Most Trusted Legal & Compliance Platform') at LPU's IDEA-X entrepreneurship pitch session alongside faculty mentors and founding team members.",
      featured: false,
      icon: "Award",
    },
    {
      id: "spotwon-cse-committee-feature",
      category: "entrepreneurial",
      tag: "Entrepreneurship Committee Feature",
      title: "Spotwon Esports — University Venture Feature",
      issuer: "Startup, Innovation & Entrepreneurship Committee · LPU",
      date: "December 2025",
      description:
        "Featured by the Startup, Innovation and Entrepreneurship Committee (School of Computer Science & Engineering, LPU) spotlighting Co-Founder Sanjeev Singh and Spotwon Esports.",
      featured: false,
      icon: "Medal",
    },
    {
      id: "district-marathon",
      category: "personal",
      tag: "Athletics & Endurance",
      title: "7th Position — 7 KM District-Level Marathon",
      issuer: "District-Level Road Race Marathon",
      date: "August 2022",
      statHighlight: "7th Position · 7 KM District-Level",
      description:
        "Secured 7th position in the 7 KM District-Level Road Race Marathon, demonstrating endurance, discipline, and competitive focus.",
      featured: true,
      icon: "Trophy",
    },
    {
      id: "lpu-wall-of-honor-award",
      category: "personal",
      tag: "University Award & Leadership",
      title: "Wall of Honor / Wall of Fame Recognition",
      issuer: "Lovely Professional University",
      date: "December 2026",
      description:
        "Recognized with a campus memento and framed certificate alongside team members during Lovely Professional University's Wall of Honor / Wall of Fame leadership presentation.",
      featured: false,
      icon: "Award",
    },
    {
      id: "wns-cybersmart-csr",
      category: "personal",
      tag: "Leadership & Volunteering",
      title: "CyberSmart Awareness — CSR Volunteering Excellence",
      issuer: "WNS Cares Foundation",
      date: "October 2025",
      description:
        "Certified for 'excellent' overall performance in community outreach, presentation skills, tutoring, and social service during the July–August 2025 CyberSmart Awareness CSR initiative.",
      featured: false,
      icon: "Users",
    },
  ] as AchievementItem[],

  entrepreneurship: {
    badge: "Entrepreneurship & Leadership",
    title: "My Entrepreneurial Journey",
    subtitle:
      "Beyond Academics – Building Businesses, Creating Opportunities, and Driving Innovation.",
    introduction:
      "I believe entrepreneurship is about identifying real-world problems, building meaningful solutions, and creating lasting impact. Alongside my academic journey in Computer Science Engineering, I actively work on building and managing entrepreneurial ventures.",
    ventures: [
      {
        id: "corporatesaathi",
        name: "CorporateSaathi",
        role: "Co-Founder & Managing Director",
        websiteUrl: "https://corporatesaathi.com",
        websiteLabel: "corporatesaathi.com",
        logo: "/images/logo-corporatesaathi.jpg",
        accentGradient: "from-emerald-600 to-teal-500",
        description:
          "CorporateSaathi is a business support and compliance platform dedicated to helping startups, entrepreneurs, and MSMEs simplify their business journey. We provide services including company registration, GST, trademark registration, legal documentation, taxation, and business compliance.",
        focusAreas: [
          "Company Registration",
          "GST & Taxation",
          "Trademark & IP",
          "Legal Compliance",
        ],
        ctaLabel: "Visit CorporateSaathi",
      },
      {
        id: "spotwon",
        name: "Spotwon Group / Spotwon Games",
        role: "Co-Founder & CEO",
        websiteUrl: "https://www.spotwongames.com",
        websiteLabel: "spotwongames.com",
        logo: "/images/logo-spotwon.png",
        accentGradient: "from-slate-800 to-amber-500",
        description:
          "A diversified technology and consumer business venture focused on building innovative businesses and exploring opportunities across India's technology and gaming ecosystem.",
        focusAreas: [
          "Esports & Gaming",
          "Technology Ventures",
          "Community Ecosystem",
          "Tournaments & Media",
        ],
        ctaLabel: "Explore Venture",
        showcaseImages: [
          {
            image: "/images/spotlight/spotlight-1.jpg",
            caption: "Startup Success Stories — Spotwon Founder & CEO",
          },
          {
            image: "/images/spotlight/spotlight-18.jpg",
            caption: "Spotwon Esports — Co-Founder Feature",
          },
        ],
      },
    ] as EntrepreneurshipVenture[],
    highlights: [
      {
        title: "Business Strategy & Development",
        description:
          "Identifying market gaps, shaping scalable business models, and forging strategic partnerships.",
        icon: "TrendingUp",
      },
      {
        title: "Financial Planning & Management",
        description:
          "Structuring budgets, unit economics, pricing frameworks, and compliant financial workflows.",
        icon: "Wallet",
      },
      {
        title: "Startup Operations",
        description:
          "Establishing repeatable execution pipelines, client onboarding, and service delivery standards.",
        icon: "Settings2",
      },
      {
        title: "Technology & Innovation",
        description:
          "Leveraging modern web platforms, automation, and AI tooling to streamline business operations.",
        icon: "Cpu",
      },
      {
        title: "Team Leadership",
        description:
          "Coordinating cross-functional teams across engineering, legal compliance, and outreach.",
        icon: "Users",
      },
      {
        title: "Brand Development",
        description:
          "Crafting credible digital presence, founder positioning, and trust-first customer experiences.",
        icon: "Layers",
      },
    ] as EntrepreneurshipHighlight[],
    vision: {
      heading: "My Vision",
      content:
        "To build impactful businesses, empower aspiring entrepreneurs, create meaningful employment opportunities, and contribute to India's growing startup ecosystem.",
    },
  },
};
