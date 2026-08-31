export interface Project {
  id: string;
  title: string;
  description: string;
  details: string[];
  url?: string;
  technologies: string[];
  status?: string;
}

export interface SkillCategory {
  title: string;
  iconName: string;
  skills: {
    name: string;
    level: number; // 1-100 percentage
    description: string;
  }[];
}

export interface EducationItem {
  institution: string;
  degree: string;
  expectedGraduation: string;
  status: string;
}

export interface Certification {
  name: string;
  issuer: string;
  year: string;
  details: string;
}

export interface HighlightItem {
  title: string;
  description: string;
}

export const RESUME_DATA = {
  name: "Ponmalar S",
  title: "Cybersecurity Specialist & Security Researcher",
  summary: "Cybersecurity enthusiast and Information Technology student specializing in ethical hacking, vulnerability assessment, network packet forensics, and proactive defense architectures. Experienced in identifying security vulnerabilities, scanning repositories for exposed secrets, analyzing network traffic with Wireshark and Nmap, and implementing robust OWASP-compliant web defenses. Passionate about threat hunting, incident response, and building resilient, secure systems.",
  email: "ponmalars25@gmail.com",
  phone: "+91 93426 78360",
  github: "https://github.com/Ponmalar-S",
  linkedin: "https://linkedin.com/in/ponmalar-s",
  education: [
    {
      institution: "CMS College of Engineering and Technology",
      degree: "B.Tech Information Technology (minours)",
      expectedGraduation: "Expected Graduation: 2027",
      status: "Current Status: Third Year — Sixth Semester"
    }
  ] as EducationItem[],
  skills: [
    {
      title: "Cybersecurity & Defense",
      iconName: "Shield",
      skills: [
        { name: "Vulnerability Assessment", level: 90, description: "Systematic auditing of applications and systems to identify, classify, and remediate security vulnerabilities and misconfigurations." },
        { name: "CIA Triad & Defense-in-Depth", level: 95, description: "Applying core Confidentiality, Integrity, and Availability principles across multi-layered security perimeters." },
        { name: "OWASP Top 10 Defense", level: 88, description: "Mitigating critical web vulnerabilities including SQL Injection, XSS, CSRF, Broken Access Control, and SSRF." },
        { name: "Threat Modeling & Risk Assessment", level: 85, description: "Analyzing threat actors, attack surfaces, risk severity levels, and formulating actionable mitigation strategies." },
        { name: "Malware & Phishing Defense", level: 85, description: "Understanding social engineering vectors, email spoofing mechanisms, ransomware behaviors, and defensive countermeasures." }
      ]
    },
    {
      title: "Network Security & Protocols",
      iconName: "Network",
      skills: [
        { name: "Packet Analysis & Wireshark", level: 85, description: "Deep packet inspection, decoding protocol handshakes, identifying suspicious packet patterns, and sniffing anomalous network traffic." },
        { name: "Network Recon & Nmap", level: 85, description: "Port scanning, service version detection, operating system fingerprinting, and NSE script vulnerability discovery." },
        { name: "TCP/IP & OSI 7-Layer Architecture", level: 90, description: "Comprehensive mastery of network protocol layers, TCP 3-way handshakes, routing tables, and transmission controls." },
        { name: "DNS, SSH, SSL/TLS, HTTPS & FTP", level: 90, description: "Secure cryptographic handshakes, certificate management, secure remote shell administration, and encrypted protocol setups." },
        { name: "IPv4 Subnetting & CIDR", level: 85, description: "Network segmentation, subnet masks, IP routing design, and private vs public address space security." }
      ]
    },
    {
      title: "Security Tools & OS",
      iconName: "Terminal",
      skills: [
        { name: "Kali Linux & Terminal CLI", level: 90, description: "Expertise with Linux administration, permissions hardening (chmod/chown), process auditing, and security environment tooling." },
        { name: "Python for Cyber Automation", level: 85, description: "Developing custom security scripts, automated secret scrapers, hash crackers, and log parsing utilities." },
        { name: "Burp Suite & Web Proxy (Learning)", level: 75, description: "Intercepting HTTP/S requests, analyzing API payloads, and inspecting authentication tokens for security anomalies." },
        { name: "Git Security & Secret Scanning", level: 88, description: "Detecting leaked API keys, managing secure commit histories, branch protection rules, and CI/CD security hygiene." }
      ]
    },
    {
      title: "Secure Development & Cloud",
      iconName: "Code",
      skills: [
        { name: "IAM & Access Control (RBAC)", level: 88, description: "Designing strict Role-Based Access Control, token authentication, and Row Level Security (RLS) policies." },
        { name: "Database & Backend Hardening", level: 85, description: "Securing database queries against injection, setting up encrypted storage, and hardening serverless endpoints." },
        { name: "Web Security Engineering", level: 90, description: "Building robust front-end interfaces with Content Security Policy (CSP), sanitized DOM rendering, and secure cookies." },
        { name: "Cloud & CI/CD Security (Vercel/Supabase)", level: 85, description: "Deploying production applications with strict environment secret isolation and HTTPS-enforced domains." }
      ]
    }
  ] as SkillCategory[],
  projects: [
    {
      id: "vuln-checker",
      title: "GitHub Repository Secret & Vulnerability Scanner",
      description: "Automated vulnerability scanner engine to detect exposed API keys, private credentials, database secrets, and sensitive files in GitHub repositories.",
      details: [
        "Scans commits and pull requests for exposed cloud tokens, database strings, and private RSA keys using high-entropy regex engines.",
        "Integrates custom rule-sets to eliminate false positives and delivers structured JSON vulnerability severity reports.",
        "Helps developers and security teams patch critical credential exposures before malicious public indexing."
      ],
      technologies: ["Python", "Security Regex", "GitHub API", "Git CLI", "Threat Analysis", "JSON Reporting"],
      status: "In Progress"
    },
    {
      id: "cyber-whois",
      title: "Cyber WHOIS & Threat Reconnaissance Tool",
      description: "OSINT and domain reconnaissance platform for security analysts to investigate domain records, IP routing, and malicious infrastructure.",
      details: [
        "Facilitates rapid OSINT investigations into Registrar information, name servers, IP allocation, and domain creation age.",
        "Assists security analysts in detecting suspicious domain spoofing, typosquatting, and phishing campaign infrastructure.",
        "Engineered with a high-speed diagnostic interface for rapid digital footprinting and threat intelligence triage."
      ],
      url: "https://cyber-whois.vercel.app",
      technologies: ["JavaScript", "WHOIS API", "OSINT", "Threat Intelligence", "Tailwind CSS", "Vercel"],
      status: "Deployed"
    },
    {
      id: "temp-email",
      title: "Disposable Mail Gateway & Anti-Phishing Shield",
      description: "Privacy-first disposable inbox platform shielding users and security researchers from phishing campaigns, spam botnet harvesting, and mailbox fingerprinting.",
      details: [
        "Generates temporary disposable mailboxes on-the-fly to isolate suspicious link testing and untrusted web service registrations.",
        "Protects primary user identities against credential harvesting, spam campaigns, and malicious tracking beacons.",
        "Enables safe sandboxed inspection of unsolicited email formats and suspicious message contents."
      ],
      url: "https://temp-mail-taupe.vercel.app",
      technologies: ["React", "API Security", "Privacy Defense", "Tailwind CSS", "Vercel"],
      status: "Deployed"
    },
    {
      id: "ats-checker",
      title: "ATS Resume Security & Semantic Analyzer",
      description: "Security-focused document parser and semantic analyzer evaluating compliance against applicant tracking systems and enterprise filters.",
      details: [
        "Performs text sanitization and parsing to score keyword alignment while ensuring clean formatting without hidden malicious payload characters.",
        "Delivers detailed metric reports, density ratings, and instant diagnostic feedback with zero data exfiltration.",
        "Engineered with a responsive client-side interface preserving total user document privacy."
      ],
      url: "https://atspro-two.vercel.app",
      technologies: ["React", "TypeScript", "Tailwind CSS", "Text Sanitization", "Vercel"],
      status: "Deployed"
    },
    {
      id: "blood-donor",
      title: "Role-Based Secure Donor Registry & Data Portal",
      description: "Emergency blood donor management platform with strict Row Level Security (RLS) and Role-Based Access Control protecting sensitive student medical records.",
      details: [
        "Implements strict Row Level Security (RLS) policies on Supabase to ensure sensitive student contact and health logs cannot be exfiltrated.",
        "Role-based authentication ensuring only verified department administrators can broadcast and access donor telephone records.",
        "Secured against cross-site scripting (XSS), SQL injection, and unauthorized data scraping."
      ],
      url: "https://blodd-donour.vercel.app",
      technologies: ["HTML5", "JavaScript", "Supabase RLS", "Access Control (RBAC)", "Vercel"],
      status: "Deployed"
    }
  ] as Project[],
  achievements: [
    "Winner of multiple Cybersecurity and Technical Hackathon challenges.",
    "Department Academic Distinction & Rank Holder in Information Technology.",
    "Developed and deployed 5+ security tools and protected web platforms.",
    "Active participant in ethical hacking labs, network packet research, and security CTFs."
  ],
  certifications: [
    {
      name: "Cyber Defense & Secure Architecture Recognition",
      issuer: "Technical Symposia & Cyber Fests",
      year: "2024 - 2026",
      details: "Earned for building defensive software architectures, secure authentication models, and real-time threat response prototypes."
    },
    {
      name: "Hackathon Winner — Secure MVP Systems",
      issuer: "College Tech Fest",
      year: "2025",
      details: "Awarded top honors for designing functional multi-module software MVPs under intense time limits with integrated data security."
    },
    {
      name: "Department Rank Holder Recognition",
      issuer: "CMS College of Engineering and Technology",
      year: "2025 - 2026",
      details: "Received academic distinction and top standing in core Information Technology, network architectures, and security curricula."
    },
    {
      name: "Cybersecurity & Ethical Hacking Credentials",
      issuer: "Undergoing Prep (CompTIA Security+ / CEH)",
      year: "2026 - Present",
      details: "Actively studying toward industry recognized cybersecurity certifications to validate vulnerability assessment and penetration testing expertise."
    }
  ] as Certification[],
  highlights: [
    { title: "Threat Hunting & Vulnerability Assessment", description: "Proactively identifying system flaws, misconfigurations, and threat vectors before exploitation." },
    { title: "Defensive & Offensive Security Mindset", description: "Balancing red-team vulnerability discovery with blue-team hardening and incident mitigation." },
    { title: "Network Forensics & Packet Analysis", description: "Deep inspection of network protocol payloads, traffic anomalies, and handshakes using Wireshark & Nmap." },
    { title: "Secure Coding & OWASP Hardening", description: "Enforcing OWASP Top 10 mitigations, input sanitization, CSRF protections, and zero-trust authentication." },
    { title: "Linux Administration & Hardening", description: "Configuring Kali Linux security environments, permissions governance, and terminal security tools." },
    { title: "Security Automation Scripting", description: "Building custom Python security scripts, secret scanners, and automated recon utilities." }
  ] as HighlightItem[]
};
