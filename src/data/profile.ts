// All portfolio content lives here — edit this file to update the site.

export const PROFILE = {
  name: 'Shervin J',
  role: 'Cybersecurity Engineer',
  company: 'ThinkPalm Technologies',
  location: 'Kochi, Kerala, India',
  email: 'itzmeshervin@gmail.com',
  photo: '/profile.jpg',
  focus: ['SIEM Engineering', 'Cloud Security', 'VAPT', 'CAASM'],
  summary:
    'Cybersecurity Engineer at ThinkPalm Technologies. I build detection pipelines with Wazuh SIEM, monitor cloud security posture, manage attack surfaces with CAASM platforms, and break web and mobile apps so attackers can’t.',
  about: [
    'I work on both sides of security. On the defensive side I engineer SIEM and EDR deployments, write detection rules and alert workflows, and watch cloud infrastructure for threats in real time.',
    'On the offensive side I run penetration tests against web and mobile applications, and my research has taken me into UAVs, IoT devices, firmware, wireless networks and RF analysis.',
  ],
  socials: {
    github: 'https://github.com/itzmeshervin',
    linkedin: 'https://linkedin.com/in/itzmeshervin',
  },
};

export const STATS = [
  { value: '4', label: 'Security roles' },
  { value: '2', label: 'Certifications' },
  { value: '2×', label: 'IEEEXtreme competitor' },
];

export interface Experience {
  role: string;
  company: string;
  location: string;
  period: string;
  current?: boolean;
  points: string[];
}

export const EXPERIENCE: Experience[] = [
  {
    role: 'Cybersecurity Engineer',
    company: 'ThinkPalm Technologies',
    location: 'Kochi, India',
    period: 'Oct 2026 — Present',
    current: true,
    points: [
      'Manage enterprise security operations on Wazuh SIEM with custom detection rules and alert workflows',
      'Monitor cloud security posture through AWS CloudTrail logs for real-time threat detection',
      'Use CAASM platforms for asset inventory and vulnerability posture tracking',
      'Run VAPT on web and mobile applications with detailed remediation reporting',
    ],
  },
  {
    role: 'Cybersecurity Intern',
    company: 'ThinkPalm Technologies',
    location: 'Kochi, India',
    period: 'Jul 2026 — Sep 2026',
    points: [
      'Deployed enterprise monitoring with Wazuh, Elasticsearch and the Elastic Stack',
      'Implemented EDR capabilities, log collection pipelines and centralized security monitoring',
      'Monitored cloud and on-premise infrastructure for security events and misconfigurations',
      'Built detection rules, dashboards and alerting workflows for threat visibility',
    ],
  },
  {
    role: 'Cybersecurity Intern',
    company: 'ICFOSS',
    location: 'Thiruvananthapuram, India',
    period: 'Dec 2025 — Jun 2026',
    points: [
      'Security assessments on UAVs, web/mobile apps, firmware, IoT devices and wireless environments',
      'Analyzed MAVLink telemetry, RF channels, drone communications and Wi-Fi network security',
      'Performed web, mobile, wireless and infrastructure testing on Linux and embedded systems',
      'Wrote technical reports with risk analysis, proofs of concept and remediation guidance',
    ],
  },
  {
    role: 'Cybersecurity Intern',
    company: 'ICFOSS',
    location: 'Thiruvananthapuram, India',
    period: 'Jun 2025 — Jul 2025',
    points: [
      'Web application penetration testing and vulnerability assessments on real-world environments',
      'Security analysis of LoRaWAN networks, IoT systems and their protocols',
      'Android application security testing covering authentication, APIs and storage',
      'Assessed InfluxDB deployments and Linux-hosted services for configuration issues',
    ],
  },
];

export const SKILL_GROUPS = [
  {
    title: 'Detection & Response',
    items: ['Wazuh SIEM', 'EDR', 'Elastic Stack', 'Detection Rules', 'Alert Workflows', 'Log Pipelines'],
  },
  {
    title: 'Offensive Security',
    items: ['Web App VAPT', 'Mobile App Security', 'Penetration Testing', 'Burp Suite', 'Kali Linux', 'Reporting'],
  },
  {
    title: 'Cloud & Infrastructure',
    items: ['AWS CloudTrail', 'CAASM', 'Linux Administration', 'System Hardening', 'Asset Inventory'],
  },
  {
    title: 'Research & Scripting',
    items: ['IoT & Firmware', 'UAV / MAVLink', 'Wireless & RF', 'LoRaWAN', 'Python', 'Bash'],
  },
];

export const TOOLS = [
  'Wazuh', 'Elasticsearch', 'Burp Suite', 'Kali Linux', 'AWS CloudTrail', 'Streamlit',
  'Python', 'Bash', 'Tkinter', 'MAVLink', 'LoRaWAN', 'InfluxDB',
];

export const CERTIFICATIONS = [
  { name: 'eJPT', full: 'eLearnSecurity Junior Penetration Tester', year: '2026' },
  { name: 'CNSP', full: 'Certified Network Security Practitioner — The SecOps Group', year: '2024' },
  { name: 'IEEEXtreme', full: 'IEEEXtreme 17.0 & 18.0 Competitor', year: '2023–24' },
];

export const EDUCATION = {
  degree: 'B.Tech — Computer Science & Engineering',
  school: 'Providence College of Engineering',
  location: 'Kerala, India',
};

export interface Project {
  title: string;
  tagline: string;
  description: string;
  tags: string[];
  github: string;
}

export const PROJECTS: Project[] = [
  {
    title: 'Argus',
    tagline: 'Web vulnerability scanner',
    description:
      'A professional-grade web vulnerability scanner in Python. It crawls the target to map the full attack surface, runs layered detection plugins, scores findings with CVSS v3.1, and exports polished HTML, PDF, JSON and CSV reports — all from a Burp Suite-inspired Tkinter GUI.',
    tags: ['Python', 'CVSS v3.1', 'Crawler', 'Tkinter', 'Reporting'],
    github: 'https://github.com/itzmeshervin/Argus',
  },
  {
    title: 'SIEM Dashboard',
    tagline: 'SIEM for educational institutions',
    description:
      'A lightweight, real-time SIEM dashboard built with Streamlit. It collects system logs, detects USB and intrusion activity, and visualizes everything for fast, efficient monitoring of campus systems.',
    tags: ['Python', 'Streamlit', 'Log Analysis', 'USB Detection', 'IDS'],
    github: 'https://github.com/itzmeshervin/SIEM-Dashboard',
  },
];
