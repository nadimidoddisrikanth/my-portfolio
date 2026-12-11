window.PORTFOLIO_DATA = {
  profile: {
    name: 'Nadimidoddi Srikanth',
    email: 'nadimidoddisrikanthsrikanth@gmail.com',
    phone: '+91 6303555690',
    location: 'Hyderabad, Telangana, India',
    github: 'https://github.com/nadimidoddisrikanth',
    linkedin: 'https://www.linkedin.com/in/srikanth-nadimidoddi-50a04738a/',
    resumePdf: './assets/Srikanth_Nadimidoddi_Resume.pdf'
  },

  focusRoles: [
    'Cybersecurity & Digital Forensics',
    'Java & Backend Development',
    'Full-Stack Web Engineering',
    'Application & Network Security'
  ],

  terminalTabs: [
    {
      id: 'whoami',
      label: 'whoami',
      command: '$ whoami --verbose',
      lines: [
        { key: 'role', val: 'B.Tech CSE (Cyber Security) Student @ VNR VJIET (2nd Year)' },
        { key: 'diploma', val: 'Computer Engineering, Govt. Polytechnic Nizamabad — CGPA 9.5/10' },
        { key: 'focus', val: 'Cybersecurity, Java Backend, Full-Stack & Digital Forensics' },
        { key: 'status', val: 'Open to Software Developer, Java, Full-Stack & Security Internships' }
      ]
    },
    {
      id: 'stack',
      label: 'stack.json',
      command: '$ cat stack.json',
      lines: [
        { key: 'languages', val: '["Java", "Python", "C", "C++"]' },
        { key: 'backend', val: '["Node.js", "Express.js", "RESTful APIs", "Sequelize ORM"]' },
        { key: 'databases', val: '["MySQL", "SQLite", "SQL", "RDBMS", "DBMS"]' },
        { key: 'security', val: '["Incident Response", "Digital Forensics", "Network Security"]' }
      ]
    },
    {
      id: 'honors',
      label: 'honors.log',
      command: '$ tail -n 3 honors.log',
      lines: [
        { key: '2026-03-25', val: 'State-Level Representation — Srujana Tech Fest (GPT Masab Tank, Hyd)' },
        { key: '2026-02-05', val: '1st Prize (CSE) — District-Level Srujana Tech Fest (Kisan Asara)' },
        { key: '2025-02-07', val: 'Appointed Cyber Ambassador — Nizamabad Police Commissionerate' }
      ]
    }
  ],

  skills: [
    {
      id: 'languages',
      category: 'Languages',
      filterGroup: 'development',
      icon: 'code',
      items: ['Java', 'Python', 'C', 'C++']
    },
    {
      id: 'web-backend',
      category: 'Web & Backend',
      filterGroup: 'development',
      icon: 'server',
      items: ['HTML5', 'CSS3', 'JavaScript', 'Node.js', 'Express.js', 'RESTful APIs', 'Sequelize ORM']
    },
    {
      id: 'databases',
      category: 'Databases',
      filterGroup: 'development',
      icon: 'database',
      items: ['MySQL', 'SQLite', 'SQL', 'RDBMS', 'DBMS']
    },
    {
      id: 'core-cs',
      category: 'Core CS',
      filterGroup: 'core',
      icon: 'cpu',
      items: [
        'Data Structures and Algorithms',
        'Object-Oriented Programming',
        'Operating Systems',
        'Computer Networks',
        'Computer Organization'
      ]
    },
    {
      id: 'cybersecurity',
      category: 'Cybersecurity',
      filterGroup: 'security',
      icon: 'shield',
      items: [
        'Cybersecurity Fundamentals',
        'Network Security Fundamentals',
        'Digital Forensics Fundamentals',
        'Incident Response',
        'Security Awareness'
      ]
    },
    {
      id: 'tools',
      category: 'Tools & Platforms',
      filterGroup: 'tools',
      icon: 'wrench',
      items: ['Git', 'GitHub', 'VS Code', 'IntelliJ IDEA', 'MySQL Workbench']
    }
  ],

  achievements: [
    {
      id: 'ach-cyber-ambassador',
      title: 'Cyber Ambassador – Telangana Police',
      org: 'Nizamabad Police Commissionerate',
      date: '07 Feb 2025',
      variant: 'cyber',
      description:
        'Successfully participated in the Cyber Awareness Program organized by the Nizamabad Police Commissionerate and appointed as a Cyber Ambassador, committed to spreading knowledge on best practices in cybersecurity, online safety, and responsible digital behavior.',
      certId: 'cyber-ambassador'
    },
    {
      id: 'ach-srujana-district',
      title: '1st Prize – District-Level Srujana Tech Fest 2025–26',
      org: 'Dept. of Technical Education (CSE Category)',
      date: '05 Feb 2026',
      variant: 'award',
      description:
        'Awarded 1st Prize in Computer Science and Engineering for presenting Kisan Asara at Government Polytechnic, Nizamabad.',
      certId: 'srujana-district'
    },
    {
      id: 'ach-srujana-state',
      title: 'State-Level Representation – Srujana Tech Fest 2025–26',
      org: 'Dept. of Technical Education, Govt. of Telangana',
      date: '25 Mar 2026',
      variant: 'award',
      description:
        'Represented Computer Engineering and allied branches at the State-Level Srujana Tech Fest held at Government Polytechnic Masab Tank, Hyderabad.',
      certId: 'srujana-state'
    }
  ],

  projects: [
    {
      title: 'Kisan Asara – Full-Stack Agriculture Web App',
      category: 'Full-Stack & Innovation',
      filterGroup: 'innovation',
      liveUrl: 'https://kisanasara-zied.onrender.com',
      description:
        'Built and deployed a farmer-focused full-stack web platform delivering digital agricultural services with user authentication, service management, and relational database integration. Won 1st Prize at District-Level Srujana Tech Fest 2025–26.',
      tech: ['Full-Stack', 'RDBMS', 'Cloud Deployment', 'Srujana 1st Prize']
    },
    {
      title: 'Smart Surplus – Food Waste Management Platform',
      category: 'Full-Stack & Backend',
      filterGroup: 'fullstack',
      description:
        'Engineered backend services using Node.js, Express.js, Sequelize ORM, and SQLite with automated expiry monitoring and scheduled background jobs to connect surplus-food providers with recipients.',
      tech: ['Node.js', 'Express.js', 'Sequelize ORM', 'SQLite', 'Scheduled Jobs']
    },
    {
      title: 'Incident Response Tool',
      category: 'Cybersecurity & Forensics',
      filterGroup: 'security',
      description:
        'Built a cybersecurity investigation utility supporting incident response through system information collection, security artifact analysis, and digital forensic evidence documentation.',
      tech: ['Incident Response', 'Digital Forensics', 'Artifact Analysis', 'Security Utility']
    },
    {
      title: 'Automatic File Recovery System',
      category: 'Systems & Forensics',
      filterGroup: 'security',
      description:
        'Built a file recovery utility focused on recovering accidentally deleted or lost files through structured file system operations, automated recovery workflows, and file management.',
      tech: ['File Systems', 'Automated Recovery', 'Data Restoration', 'Systems Utility']
    },
    {
      title: 'Campus Lost & Found Portal',
      category: 'Full-Stack & Java',
      filterGroup: 'fullstack',
      description:
        'Designed a centralized campus web platform for reporting, searching, and tracking lost/found items, including planned Java backend integration, MySQL database management, item categorization, search filtering, and automated item matching.',
      tech: ['Java (Planned)', 'MySQL', 'HTML5 / CSS3 / JS', 'Automated Matching']
    }
  ],

  certificates: [
    {
      id: 'cyber-ambassador',
      title: 'Cyber Ambassador Certificate',
      issuer: 'Nizamabad Police Commissionerate / Telangana Police',
      dateLabel: 'Issued: Feb 7, 2025',
      description:
        'Appointed as a Cyber Ambassador after completing the Cyber Awareness Program, committed to spreading best practices in cybersecurity, online safety, and responsible digital behavior.',
      asset: './assets/certificates/cyber-ambassador.jpg',
      fileType: 'image'
    },
    {
      id: 'srujana-district',
      title: 'District-Level Srujana Tech Fest 2025–26 (1st Prize – CSE)',
      issuer: 'Dept. of Technical Education, Govt. of Telangana',
      dateLabel: 'Issued: Feb 5, 2026',
      description:
        'Awarded 1st Prize in the CSE category for presenting Kisan Asara at Government Polytechnic, Nizamabad.',
      asset: './assets/certificates/srujana-district.jpg',
      fileType: 'image'
    },
    {
      id: 'srujana-state',
      title: 'State-Level Srujana Tech Fest 2025–26',
      issuer: 'Dept. of Technical Education, Govt. of Telangana',
      dateLabel: 'Issued: Mar 25, 2026',
      description:
        'Represented Computer Engineering and allied branches at the State-Level Srujana Tech Fest held at GPT Masab Tank, Hyderabad.',
      asset: './assets/certificates/srujana-state.jpg',
      fileType: 'image'
    },
    {
      id: 'forage-cyber-sim',
      title: 'Introduction to Cybersecurity Job Simulation',
      issuer: 'Commonwealth Bank via Forage',
      dateLabel: 'Completed: Aug 1, 2026',
      description:
        'Completed practical simulation tasks covering data analysis, incident response, security awareness, and penetration testing.',
      asset: './assets/certificates/forage-cyber-sim.pdf',
      fileType: 'pdf'
    },
    {
      id: 'nasscom-eda',
      title: 'Exploratory Data Analysis',
      issuer: 'FutureSkills Prime / Nasscom',
      dateLabel: 'Completed: Sep 10, 2026',
      description:
        'Certified under IT-ITeS Sector Skills Council / government-approved competency standards for exploratory data analysis.',
      asset: './assets/certificates/nasscom-eda.pdf',
      fileType: 'pdf'
    },
    {
      id: 'nvidia-genai',
      title: 'AI for All: From Basics to GenAI Practice',
      issuer: 'NVIDIA',
      dateLabel: 'Completed: Nov 27, 2026',
      description:
        'Completed foundational artificial intelligence training progressing through generative AI practices.',
      asset: './assets/certificates/nvidia-genai.pdf',
      fileType: 'pdf'
    }
  ]
};
