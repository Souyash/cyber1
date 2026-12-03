/* Dedicated service catalog for TrapsDetect */
window.TD_SERVICES = {
  "vulnerability-assessment-penetration-testing-vapt": {
    "slug": "vulnerability-assessment-penetration-testing-vapt",
    "cat": "red",
    "team": "Red Team",
    "teamFull": "Offensive Security",
    "page": "red-team.html",
    "theme": {
      "btn": "#E11D2E",
      "text": "#FF5A64",
      "soft": "rgba(255,59,71,0.12)",
      "line": "rgba(255,90,100,0.40)"
    },
    "title": "Vulnerability Assessment & Penetration Testing (VAPT)",
    "tagline": "Find every weakness, then prove which ones matter.",
    "summary": "Automated discovery plus manual exploitation of your web apps and hosts, with every finding verified and risk-rated.",
    "overview": "Vulnerability scanners return hundreds of issues, and most are noise. Our VAPT pairs broad automated scanning with hands-on testing by an engineer who confirms which findings can actually be exploited. You get a short, verified list ranked by real risk, not a raw scanner export.",
    "tags": [
      "Web apps",
      "Hosts",
      "OWASP Top 10"
    ],
    "includes": [
      "Scope and asset confirmation before testing starts",
      "Authenticated and unauthenticated vulnerability scanning",
      "Manual testing of web applications against the OWASP Top 10",
      "Safe exploitation of high-risk findings to confirm real impact, within agreed rules",
      "False-positive removal and CVSS-based risk rating"
    ],
    "deliverables": [
      "Executive summary for management",
      "Technical report with proof-of-concept evidence for each finding",
      "Step-by-step remediation guidance",
      "Retest of fixed findings"
    ],
    "idealFor": "Companies that need an independent security test for a client, an audit or compliance requirement, or before a major release.",
    "faq": [
      {
        "q": "What is the difference between a vulnerability assessment and a penetration test?",
        "a": "An assessment finds and lists weaknesses. A penetration test tries to exploit them to show real impact. VAPT does both."
      },
      {
        "q": "Will testing disrupt production?",
        "a": "We agree testing windows and rules of engagement first and avoid destructive tests. We can test a staging environment if you prefer."
      }
    ],
    "related": [
      "network-penetration-testing-internal-external",
      "api-penetration-testing",
      "attack-surface-management-asm"
    ],
    "metaDescription": "VAPT services: automated scanning plus manual exploitation of web apps and hosts, with verified, CVSS-rated findings and retesting."
  },
  "network-penetration-testing-internal-external": {
    "slug": "network-penetration-testing-internal-external",
    "cat": "red",
    "team": "Red Team",
    "teamFull": "Offensive Security",
    "page": "red-team.html",
    "theme": {
      "btn": "#E11D2E",
      "text": "#FF5A64",
      "soft": "rgba(255,59,71,0.12)",
      "line": "rgba(255,90,100,0.40)"
    },
    "title": "Network Penetration Testing (Internal & External)",
    "tagline": "See your network the way an attacker would, from outside and from inside.",
    "summary": "External and internal testing of exposed services, Active Directory, segmentation and lateral movement paths.",
    "overview": "External testing shows what anyone on the internet can reach. Internal testing assumes an attacker is already in, through a phishing click or a stolen laptop, and measures how far they get. Together they show whether one mistake stays small or becomes a full breach.",
    "tags": [
      "External",
      "Internal",
      "Active Directory"
    ],
    "includes": [
      "External perimeter: exposed services, VPN and remote access, firewalls, mail gateways",
      "Internal network: host discovery, weak protocols, unpatched systems",
      "Active Directory: misconfigurations, weak credentials, Kerberos attacks, privilege escalation paths",
      "Segmentation testing between user, server and sensitive zones",
      "Lateral movement toward agreed goals, such as domain admin or a critical data store"
    ],
    "deliverables": [
      "Attack path narrative showing each step from entry to goal",
      "Findings with evidence, CVSS ratings and fixes",
      "Prioritised hardening list for Active Directory and the network",
      "Retest of fixed findings"
    ],
    "idealFor": "Organisations with on-premise or hybrid networks, Active Directory, or several office sites.",
    "faq": [
      {
        "q": "How do you test internally if you are remote?",
        "a": "We connect through a secure VPN or a small test machine on your network, or test on-site where needed."
      },
      {
        "q": "Do we need both external and internal?",
        "a": "External is the minimum. Internal is where most serious breaches escalate, so we recommend both for any company with an internal network."
      }
    ],
    "related": [
      "vulnerability-assessment-penetration-testing-vapt",
      "infrastructure-endpoint-cloud-hardening",
      "attack-surface-management-asm"
    ],
    "metaDescription": "Internal and external network penetration testing: perimeter, Active Directory, segmentation and lateral movement, with clear attack paths and fixes."
  },
  "api-penetration-testing": {
    "slug": "api-penetration-testing",
    "cat": "red",
    "team": "Red Team",
    "teamFull": "Offensive Security",
    "page": "red-team.html",
    "theme": {
      "btn": "#E11D2E",
      "text": "#FF5A64",
      "soft": "rgba(255,59,71,0.12)",
      "line": "rgba(255,90,100,0.40)"
    },
    "title": "API Penetration Testing",
    "tagline": "Red Team \u00b7 Offensive Security",
    "summary": "REST, GraphQL and SOAP APIs tested for broken authentication, object-level access flaws, mass assignment and rate-limit abuse.",
    "overview": "REST, GraphQL and SOAP APIs tested for broken authentication, object-level access flaws, mass assignment and rate-limit abuse. Our Red Team specialists deliver this engagement hands-on with clear scope, reproducible evidence, and practical remediation guidance.",
    "tags": [
      "REST",
      "GraphQL",
      "OWASP API Top 10"
    ],
    "includes": [
      "Manual reconnaissance, threat modeling, and attack-path mapping",
      "Business-logic, authentication, and authorization exploitation",
      "Chained vulnerability verification with zero automated scanner noise",
      "Safe, controlled testing within agreed rules of engagement"
    ],
    "deliverables": [
      "Executive risk summary for leadership and stakeholders",
      "Technical report with reproducible proof-of-concept steps",
      "Prioritized remediation guidance and live engineer walkthrough",
      "Free retest and validation report after fixes are applied"
    ],
    "idealFor": "Engineering teams, SaaS companies, fintechs, and organizations preparing for enterprise customer audits or compliance.",
    "faq": [
      {
        "q": "Will testing disrupt our live production systems?",
        "a": "No. We agree on safe testing windows, rate limits, and non-destructive proof-of-concept rules before starting."
      },
      {
        "q": "Do you include a free retest?",
        "a": "Yes. Once your team patches the findings, we retest the fixes and issue an updated validation report."
      }
    ],
    "related": [
      "vulnerability-assessment-penetration-testing-vapt",
      "network-penetration-testing-internal-external",
      "mobile-application-penetration-testing",
      "cloud-container-security-assessments"
    ],
    "metaDescription": "REST, GraphQL and SOAP APIs tested for broken authentication, object-level access flaws, mass assignment and rate-limit abuse."
  },
  "mobile-application-penetration-testing": {
    "slug": "mobile-application-penetration-testing",
    "cat": "red",
    "team": "Red Team",
    "teamFull": "Offensive Security",
    "page": "red-team.html",
    "theme": {
      "btn": "#E11D2E",
      "text": "#FF5A64",
      "soft": "rgba(255,59,71,0.12)",
      "line": "rgba(255,90,100,0.40)"
    },
    "title": "Mobile Application Penetration Testing",
    "tagline": "Red Team \u00b7 Offensive Security",
    "summary": "Android and iOS apps tested on-device and at the API layer: insecure storage, weak transport, reverse engineering and runtime tampering.",
    "overview": "Android and iOS apps tested on-device and at the API layer: insecure storage, weak transport, reverse engineering and runtime tampering. Our Red Team specialists deliver this engagement hands-on with clear scope, reproducible evidence, and practical remediation guidance.",
    "tags": [
      "Android",
      "iOS",
      "OWASP MASVS"
    ],
    "includes": [
      "Manual reconnaissance, threat modeling, and attack-path mapping",
      "Business-logic, authentication, and authorization exploitation",
      "Chained vulnerability verification with zero automated scanner noise",
      "Safe, controlled testing within agreed rules of engagement"
    ],
    "deliverables": [
      "Executive risk summary for leadership and stakeholders",
      "Technical report with reproducible proof-of-concept steps",
      "Prioritized remediation guidance and live engineer walkthrough",
      "Free retest and validation report after fixes are applied"
    ],
    "idealFor": "Engineering teams, SaaS companies, fintechs, and organizations preparing for enterprise customer audits or compliance.",
    "faq": [
      {
        "q": "Will testing disrupt our live production systems?",
        "a": "No. We agree on safe testing windows, rate limits, and non-destructive proof-of-concept rules before starting."
      },
      {
        "q": "Do you include a free retest?",
        "a": "Yes. Once your team patches the findings, we retest the fixes and issue an updated validation report."
      }
    ],
    "related": [
      "vulnerability-assessment-penetration-testing-vapt",
      "network-penetration-testing-internal-external",
      "api-penetration-testing",
      "cloud-container-security-assessments"
    ],
    "metaDescription": "Android and iOS apps tested on-device and at the API layer: insecure storage, weak transport, reverse engineering and runtime tampering."
  },
  "cloud-container-security-assessments": {
    "slug": "cloud-container-security-assessments",
    "cat": "red",
    "team": "Red Team",
    "teamFull": "Offensive Security",
    "page": "red-team.html",
    "theme": {
      "btn": "#E11D2E",
      "text": "#FF5A64",
      "soft": "rgba(255,59,71,0.12)",
      "line": "rgba(255,90,100,0.40)"
    },
    "title": "Cloud & Container Security Assessments",
    "tagline": "Red Team \u00b7 Offensive Security",
    "summary": "AWS, Azure and GCP misconfiguration reviews, IAM privilege-escalation paths, Kubernetes and container image testing.",
    "overview": "AWS, Azure and GCP misconfiguration reviews, IAM privilege-escalation paths, Kubernetes and container image testing. Our Red Team specialists deliver this engagement hands-on with clear scope, reproducible evidence, and practical remediation guidance.",
    "tags": [
      "AWS",
      "Azure",
      "GCP",
      "Kubernetes"
    ],
    "includes": [
      "Manual reconnaissance, threat modeling, and attack-path mapping",
      "Business-logic, authentication, and authorization exploitation",
      "Chained vulnerability verification with zero automated scanner noise",
      "Safe, controlled testing within agreed rules of engagement"
    ],
    "deliverables": [
      "Executive risk summary for leadership and stakeholders",
      "Technical report with reproducible proof-of-concept steps",
      "Prioritized remediation guidance and live engineer walkthrough",
      "Free retest and validation report after fixes are applied"
    ],
    "idealFor": "Engineering teams, SaaS companies, fintechs, and organizations preparing for enterprise customer audits or compliance.",
    "faq": [
      {
        "q": "Will testing disrupt our live production systems?",
        "a": "No. We agree on safe testing windows, rate limits, and non-destructive proof-of-concept rules before starting."
      },
      {
        "q": "Do you include a free retest?",
        "a": "Yes. Once your team patches the findings, we retest the fixes and issue an updated validation report."
      }
    ],
    "related": [
      "vulnerability-assessment-penetration-testing-vapt",
      "network-penetration-testing-internal-external",
      "api-penetration-testing",
      "mobile-application-penetration-testing"
    ],
    "metaDescription": "AWS, Azure and GCP misconfiguration reviews, IAM privilege-escalation paths, Kubernetes and container image testing."
  },
  "ai-llm-security-assessments": {
    "slug": "ai-llm-security-assessments",
    "cat": "red",
    "team": "Red Team",
    "teamFull": "Offensive Security",
    "page": "red-team.html",
    "theme": {
      "btn": "#E11D2E",
      "text": "#FF5A64",
      "soft": "rgba(255,59,71,0.12)",
      "line": "rgba(255,90,100,0.40)"
    },
    "title": "AI & LLM Security Assessments",
    "tagline": "Red Team \u00b7 Offensive Security",
    "summary": "Prompt injection, jailbreaks, sensitive data leakage, unsafe tool and agent actions, and RAG poisoning in your AI-powered products.",
    "overview": "Prompt injection, jailbreaks, sensitive data leakage, unsafe tool and agent actions, and RAG poisoning in your AI-powered products. Our Red Team specialists deliver this engagement hands-on with clear scope, reproducible evidence, and practical remediation guidance.",
    "tags": [
      "LLM apps",
      "AI agents",
      "OWASP LLM Top 10"
    ],
    "includes": [
      "Manual reconnaissance, threat modeling, and attack-path mapping",
      "Business-logic, authentication, and authorization exploitation",
      "Chained vulnerability verification with zero automated scanner noise",
      "Safe, controlled testing within agreed rules of engagement"
    ],
    "deliverables": [
      "Executive risk summary for leadership and stakeholders",
      "Technical report with reproducible proof-of-concept steps",
      "Prioritized remediation guidance and live engineer walkthrough",
      "Free retest and validation report after fixes are applied"
    ],
    "idealFor": "Engineering teams, SaaS companies, fintechs, and organizations preparing for enterprise customer audits or compliance.",
    "faq": [
      {
        "q": "Will testing disrupt our live production systems?",
        "a": "No. We agree on safe testing windows, rate limits, and non-destructive proof-of-concept rules before starting."
      },
      {
        "q": "Do you include a free retest?",
        "a": "Yes. Once your team patches the findings, we retest the fixes and issue an updated validation report."
      }
    ],
    "related": [
      "vulnerability-assessment-penetration-testing-vapt",
      "network-penetration-testing-internal-external",
      "api-penetration-testing",
      "mobile-application-penetration-testing"
    ],
    "metaDescription": "Prompt injection, jailbreaks, sensitive data leakage, unsafe tool and agent actions, and RAG poisoning in your AI-powered products."
  },
  "social-engineering-phishing-simulations": {
    "slug": "social-engineering-phishing-simulations",
    "cat": "red",
    "team": "Red Team",
    "teamFull": "Offensive Security",
    "page": "red-team.html",
    "theme": {
      "btn": "#E11D2E",
      "text": "#FF5A64",
      "soft": "rgba(255,59,71,0.12)",
      "line": "rgba(255,90,100,0.40)"
    },
    "title": "Social Engineering & Phishing Simulations",
    "tagline": "Red Team \u00b7 Offensive Security",
    "summary": "Phishing, vishing and pretext campaigns that measure human risk and feed straight into targeted awareness training.",
    "overview": "Phishing, vishing and pretext campaigns that measure human risk and feed straight into targeted awareness training. Our Red Team specialists deliver this engagement hands-on with clear scope, reproducible evidence, and practical remediation guidance.",
    "tags": [
      "Phishing",
      "Vishing",
      "Pretexting"
    ],
    "includes": [
      "Manual reconnaissance, threat modeling, and attack-path mapping",
      "Business-logic, authentication, and authorization exploitation",
      "Chained vulnerability verification with zero automated scanner noise",
      "Safe, controlled testing within agreed rules of engagement"
    ],
    "deliverables": [
      "Executive risk summary for leadership and stakeholders",
      "Technical report with reproducible proof-of-concept steps",
      "Prioritized remediation guidance and live engineer walkthrough",
      "Free retest and validation report after fixes are applied"
    ],
    "idealFor": "Engineering teams, SaaS companies, fintechs, and organizations preparing for enterprise customer audits or compliance.",
    "faq": [
      {
        "q": "Will testing disrupt our live production systems?",
        "a": "No. We agree on safe testing windows, rate limits, and non-destructive proof-of-concept rules before starting."
      },
      {
        "q": "Do you include a free retest?",
        "a": "Yes. Once your team patches the findings, we retest the fixes and issue an updated validation report."
      }
    ],
    "related": [
      "vulnerability-assessment-penetration-testing-vapt",
      "network-penetration-testing-internal-external",
      "api-penetration-testing",
      "mobile-application-penetration-testing"
    ],
    "metaDescription": "Phishing, vishing and pretext campaigns that measure human risk and feed straight into targeted awareness training."
  },
  "attack-surface-management-asm": {
    "slug": "attack-surface-management-asm",
    "cat": "red",
    "team": "Red Team",
    "teamFull": "Offensive Security",
    "page": "red-team.html",
    "theme": {
      "btn": "#E11D2E",
      "text": "#FF5A64",
      "soft": "rgba(255,59,71,0.12)",
      "line": "rgba(255,90,100,0.40)"
    },
    "title": "Attack Surface Management (ASM)",
    "tagline": "Red Team \u00b7 Offensive Security",
    "summary": "Continuous discovery of internet-facing assets, shadow IT, leaked credentials and exposed services, seen the way attackers see them.",
    "overview": "Continuous discovery of internet-facing assets, shadow IT, leaked credentials and exposed services, seen the way attackers see them. Our Red Team specialists deliver this engagement hands-on with clear scope, reproducible evidence, and practical remediation guidance.",
    "tags": [
      "Continuous",
      "Shadow IT",
      "Exposure alerts"
    ],
    "includes": [
      "Manual reconnaissance, threat modeling, and attack-path mapping",
      "Business-logic, authentication, and authorization exploitation",
      "Chained vulnerability verification with zero automated scanner noise",
      "Safe, controlled testing within agreed rules of engagement"
    ],
    "deliverables": [
      "Executive risk summary for leadership and stakeholders",
      "Technical report with reproducible proof-of-concept steps",
      "Prioritized remediation guidance and live engineer walkthrough",
      "Free retest and validation report after fixes are applied"
    ],
    "idealFor": "Engineering teams, SaaS companies, fintechs, and organizations preparing for enterprise customer audits or compliance.",
    "faq": [
      {
        "q": "Will testing disrupt our live production systems?",
        "a": "No. We agree on safe testing windows, rate limits, and non-destructive proof-of-concept rules before starting."
      },
      {
        "q": "Do you include a free retest?",
        "a": "Yes. Once your team patches the findings, we retest the fixes and issue an updated validation report."
      }
    ],
    "related": [
      "vulnerability-assessment-penetration-testing-vapt",
      "network-penetration-testing-internal-external",
      "api-penetration-testing",
      "mobile-application-penetration-testing"
    ],
    "metaDescription": "Continuous discovery of internet-facing assets, shadow IT, leaked credentials and exposed services, seen the way attackers see them."
  },
  "vulnerability-exposure-management": {
    "slug": "vulnerability-exposure-management",
    "cat": "blue",
    "team": "Blue Team",
    "teamFull": "Defensive Security",
    "page": "blue-team.html",
    "theme": {
      "btn": "#1D5FE0",
      "text": "#4D8DFF",
      "soft": "rgba(47,123,255,0.12)",
      "line": "rgba(77,141,255,0.40)"
    },
    "title": "Vulnerability & Exposure Management",
    "tagline": "Blue Team \u00b7 Defensive Security",
    "summary": "Scan, prioritise by exploitability and business impact, and track every exposure through to a verified fix.",
    "overview": "Scan, prioritise by exploitability and business impact, and track every exposure through to a verified fix. Our Blue Team specialists deliver this engagement hands-on with clear scope, reproducible evidence, and practical remediation guidance.",
    "tags": [
      "Risk-based",
      "Patch tracking",
      "Reporting"
    ],
    "includes": [
      "Full posture baseline against CIS Benchmarks and NIST CSF",
      "Configuration review across endpoints, servers, identity, and cloud",
      "Prioritized closure of high-risk exposures and misconfigurations",
      "Practical hardening playbooks tailored to your team's stack"
    ],
    "deliverables": [
      "Gap and exposure baseline report ranked by real exploitability",
      "Step-by-step hardening checklist and configuration templates",
      "Direct engineering pairing session to implement key controls",
      "Post-hardening verification summary"
    ],
    "idealFor": "Growing IT and DevOps teams who want to lock down their environment without buying bloated security software.",
    "faq": [
      {
        "q": "Do we need to buy new security tools?",
        "a": "No. We maximize the controls already built into your OS, cloud provider, and identity platform first."
      },
      {
        "q": "How long does a typical hardening engagement take?",
        "a": "Most engagements take 1 to 3 weeks depending on the number of environments and accounts."
      }
    ],
    "related": [
      "infrastructure-endpoint-cloud-hardening",
      "identity-access-management-iam",
      "cloud-security",
      "network-security"
    ],
    "metaDescription": "Scan, prioritise by exploitability and business impact, and track every exposure through to a verified fix."
  },
  "infrastructure-endpoint-cloud-hardening": {
    "slug": "infrastructure-endpoint-cloud-hardening",
    "cat": "blue",
    "team": "Blue Team",
    "teamFull": "Defensive Security",
    "page": "blue-team.html",
    "theme": {
      "btn": "#1D5FE0",
      "text": "#4D8DFF",
      "soft": "rgba(47,123,255,0.12)",
      "line": "rgba(77,141,255,0.40)"
    },
    "title": "Infrastructure, Endpoint & Cloud Hardening",
    "tagline": "Blue Team \u00b7 Defensive Security",
    "summary": "CIS-benchmark baselines for servers, endpoints and cloud workloads: applied, documented and monitored so they never drift.",
    "overview": "CIS-benchmark baselines for servers, endpoints and cloud workloads: applied, documented and monitored so they never drift. Our Blue Team specialists deliver this engagement hands-on with clear scope, reproducible evidence, and practical remediation guidance.",
    "tags": [
      "CIS Benchmarks",
      "Servers",
      "Endpoints",
      "Cloud"
    ],
    "includes": [
      "Full posture baseline against CIS Benchmarks and NIST CSF",
      "Configuration review across endpoints, servers, identity, and cloud",
      "Prioritized closure of high-risk exposures and misconfigurations",
      "Practical hardening playbooks tailored to your team's stack"
    ],
    "deliverables": [
      "Gap and exposure baseline report ranked by real exploitability",
      "Step-by-step hardening checklist and configuration templates",
      "Direct engineering pairing session to implement key controls",
      "Post-hardening verification summary"
    ],
    "idealFor": "Growing IT and DevOps teams who want to lock down their environment without buying bloated security software.",
    "faq": [
      {
        "q": "Do we need to buy new security tools?",
        "a": "No. We maximize the controls already built into your OS, cloud provider, and identity platform first."
      },
      {
        "q": "How long does a typical hardening engagement take?",
        "a": "Most engagements take 1 to 3 weeks depending on the number of environments and accounts."
      }
    ],
    "related": [
      "vulnerability-exposure-management",
      "identity-access-management-iam",
      "cloud-security",
      "network-security"
    ],
    "metaDescription": "CIS-benchmark baselines for servers, endpoints and cloud workloads: applied, documented and monitored so they never drift."
  },
  "identity-access-management-iam": {
    "slug": "identity-access-management-iam",
    "cat": "blue",
    "team": "Blue Team",
    "teamFull": "Defensive Security",
    "page": "blue-team.html",
    "theme": {
      "btn": "#1D5FE0",
      "text": "#4D8DFF",
      "soft": "rgba(47,123,255,0.12)",
      "line": "rgba(77,141,255,0.40)"
    },
    "title": "Identity & Access Management (IAM)",
    "tagline": "Blue Team \u00b7 Defensive Security",
    "summary": "MFA, single sign-on, least-privilege role design, privileged access controls and clean joiner, mover and leaver processes.",
    "overview": "MFA, single sign-on, least-privilege role design, privileged access controls and clean joiner, mover and leaver processes. Our Blue Team specialists deliver this engagement hands-on with clear scope, reproducible evidence, and practical remediation guidance.",
    "tags": [
      "MFA",
      "SSO",
      "PAM",
      "Least privilege"
    ],
    "includes": [
      "Full posture baseline against CIS Benchmarks and NIST CSF",
      "Configuration review across endpoints, servers, identity, and cloud",
      "Prioritized closure of high-risk exposures and misconfigurations",
      "Practical hardening playbooks tailored to your team's stack"
    ],
    "deliverables": [
      "Gap and exposure baseline report ranked by real exploitability",
      "Step-by-step hardening checklist and configuration templates",
      "Direct engineering pairing session to implement key controls",
      "Post-hardening verification summary"
    ],
    "idealFor": "Growing IT and DevOps teams who want to lock down their environment without buying bloated security software.",
    "faq": [
      {
        "q": "Do we need to buy new security tools?",
        "a": "No. We maximize the controls already built into your OS, cloud provider, and identity platform first."
      },
      {
        "q": "How long does a typical hardening engagement take?",
        "a": "Most engagements take 1 to 3 weeks depending on the number of environments and accounts."
      }
    ],
    "related": [
      "vulnerability-exposure-management",
      "infrastructure-endpoint-cloud-hardening",
      "cloud-security",
      "network-security"
    ],
    "metaDescription": "MFA, single sign-on, least-privilege role design, privileged access controls and clean joiner, mover and leaver processes."
  },
  "cloud-security": {
    "slug": "cloud-security",
    "cat": "blue",
    "team": "Blue Team",
    "teamFull": "Defensive Security",
    "page": "blue-team.html",
    "theme": {
      "btn": "#1D5FE0",
      "text": "#4D8DFF",
      "soft": "rgba(47,123,255,0.12)",
      "line": "rgba(77,141,255,0.40)"
    },
    "title": "Cloud Security",
    "tagline": "Blue Team \u00b7 Defensive Security",
    "summary": "Secure landing zones, posture management, logging and guardrails across AWS, Azure and GCP.",
    "overview": "Secure landing zones, posture management, logging and guardrails across AWS, Azure and GCP. Our Blue Team specialists deliver this engagement hands-on with clear scope, reproducible evidence, and practical remediation guidance.",
    "tags": [
      "CSPM",
      "Guardrails",
      "Logging"
    ],
    "includes": [
      "Full posture baseline against CIS Benchmarks and NIST CSF",
      "Configuration review across endpoints, servers, identity, and cloud",
      "Prioritized closure of high-risk exposures and misconfigurations",
      "Practical hardening playbooks tailored to your team's stack"
    ],
    "deliverables": [
      "Gap and exposure baseline report ranked by real exploitability",
      "Step-by-step hardening checklist and configuration templates",
      "Direct engineering pairing session to implement key controls",
      "Post-hardening verification summary"
    ],
    "idealFor": "Growing IT and DevOps teams who want to lock down their environment without buying bloated security software.",
    "faq": [
      {
        "q": "Do we need to buy new security tools?",
        "a": "No. We maximize the controls already built into your OS, cloud provider, and identity platform first."
      },
      {
        "q": "How long does a typical hardening engagement take?",
        "a": "Most engagements take 1 to 3 weeks depending on the number of environments and accounts."
      }
    ],
    "related": [
      "vulnerability-exposure-management",
      "infrastructure-endpoint-cloud-hardening",
      "identity-access-management-iam",
      "network-security"
    ],
    "metaDescription": "Secure landing zones, posture management, logging and guardrails across AWS, Azure and GCP."
  },
  "network-security": {
    "slug": "network-security",
    "cat": "blue",
    "team": "Blue Team",
    "teamFull": "Defensive Security",
    "page": "blue-team.html",
    "theme": {
      "btn": "#1D5FE0",
      "text": "#4D8DFF",
      "soft": "rgba(47,123,255,0.12)",
      "line": "rgba(77,141,255,0.40)"
    },
    "title": "Network Security",
    "tagline": "Blue Team \u00b7 Defensive Security",
    "summary": "Segmentation, secure remote access, IDS/IPS and traffic visibility that stops attackers moving freely once inside.",
    "overview": "Segmentation, secure remote access, IDS/IPS and traffic visibility that stops attackers moving freely once inside. Our Blue Team specialists deliver this engagement hands-on with clear scope, reproducible evidence, and practical remediation guidance.",
    "tags": [
      "Segmentation",
      "IDS / IPS",
      "Remote access"
    ],
    "includes": [
      "Full posture baseline against CIS Benchmarks and NIST CSF",
      "Configuration review across endpoints, servers, identity, and cloud",
      "Prioritized closure of high-risk exposures and misconfigurations",
      "Practical hardening playbooks tailored to your team's stack"
    ],
    "deliverables": [
      "Gap and exposure baseline report ranked by real exploitability",
      "Step-by-step hardening checklist and configuration templates",
      "Direct engineering pairing session to implement key controls",
      "Post-hardening verification summary"
    ],
    "idealFor": "Growing IT and DevOps teams who want to lock down their environment without buying bloated security software.",
    "faq": [
      {
        "q": "Do we need to buy new security tools?",
        "a": "No. We maximize the controls already built into your OS, cloud provider, and identity platform first."
      },
      {
        "q": "How long does a typical hardening engagement take?",
        "a": "Most engagements take 1 to 3 weeks depending on the number of environments and accounts."
      }
    ],
    "related": [
      "vulnerability-exposure-management",
      "infrastructure-endpoint-cloud-hardening",
      "identity-access-management-iam",
      "cloud-security"
    ],
    "metaDescription": "Segmentation, secure remote access, IDS/IPS and traffic visibility that stops attackers moving freely once inside."
  },
  "runtime-ai-guardrails-anomaly-detection": {
    "slug": "runtime-ai-guardrails-anomaly-detection",
    "cat": "ai",
    "team": "AI Security",
    "teamFull": "AI Security & Agentic",
    "page": "ai-security.html",
    "theme": {
      "btn": "#C026D3",
      "text": "#E879F9",
      "soft": "rgba(192,38,211,0.14)",
      "line": "rgba(232,121,249,0.40)"
    },
    "title": "Runtime AI Guardrails & Anomaly Detection",
    "tagline": "AI Security \u00b7 AI Security & Agentic",
    "summary": "Real-time controls that filter prompts and responses, block injection and data leakage, and flag unusual model or agent behaviour.",
    "overview": "Real-time controls that filter prompts and responses, block injection and data leakage, and flag unusual model or agent behaviour. Our AI Security specialists deliver this engagement hands-on with clear scope, reproducible evidence, and practical remediation guidance.",
    "tags": [
      "Prompt filtering",
      "Data leakage",
      "Behaviour alerts"
    ],
    "includes": [
      "Threat modeling for prompts, RAG pipelines, tools, and agent actions",
      "Guardrail design against prompt injection, data leakage, and abuse",
      "Least-privilege identity and permission scoping for AI agents",
      "Production-ready architecture and deployment hardening"
    ],
    "deliverables": [
      "AI risk & architecture blueprint tailored to your models and data",
      "Implemented guardrails, policies, or self-hosted deployment configs",
      "Red-team test results covering jailbreaks and tool-call misuse",
      "Runbook and handover session for your engineering team"
    ],
    "idealFor": "Product teams, startups, and enterprises deploying LLMs, RAG copilots, or autonomous AI agents.",
    "faq": [
      {
        "q": "Do you support both cloud APIs and self-hosted open-weight models?",
        "a": "Yes. We work with OpenAI, Anthropic, Gemini, and self-hosted stacks like vLLM and Ollama."
      },
      {
        "q": "Can you help us build an AI workflow safely from scratch?",
        "a": "Yes\u2014our AI Engineering services pair architecture, guardrails, and implementation from day one."
      }
    ],
    "related": [
      "enterprise-ai-saas-security",
      "agentic-privilege-identity-management",
      "ai-stack-security-assessment",
      "build-your-own-ai-agent"
    ],
    "metaDescription": "Real-time controls that filter prompts and responses, block injection and data leakage, and flag unusual model or agent behaviour."
  },
  "enterprise-ai-saas-security": {
    "slug": "enterprise-ai-saas-security",
    "cat": "ai",
    "team": "AI Security",
    "teamFull": "AI Security & Agentic",
    "page": "ai-security.html",
    "theme": {
      "btn": "#C026D3",
      "text": "#E879F9",
      "soft": "rgba(192,38,211,0.14)",
      "line": "rgba(232,121,249,0.40)"
    },
    "title": "Enterprise AI & SaaS Security",
    "tagline": "AI Security \u00b7 AI Security & Agentic",
    "summary": "Discover shadow AI and AI-enabled SaaS across your business, control what data reaches them, and set usage policies people follow.",
    "overview": "Discover shadow AI and AI-enabled SaaS across your business, control what data reaches them, and set usage policies people follow. Our AI Security specialists deliver this engagement hands-on with clear scope, reproducible evidence, and practical remediation guidance.",
    "tags": [
      "Shadow AI",
      "Data controls",
      "Usage policy"
    ],
    "includes": [
      "Threat modeling for prompts, RAG pipelines, tools, and agent actions",
      "Guardrail design against prompt injection, data leakage, and abuse",
      "Least-privilege identity and permission scoping for AI agents",
      "Production-ready architecture and deployment hardening"
    ],
    "deliverables": [
      "AI risk & architecture blueprint tailored to your models and data",
      "Implemented guardrails, policies, or self-hosted deployment configs",
      "Red-team test results covering jailbreaks and tool-call misuse",
      "Runbook and handover session for your engineering team"
    ],
    "idealFor": "Product teams, startups, and enterprises deploying LLMs, RAG copilots, or autonomous AI agents.",
    "faq": [
      {
        "q": "Do you support both cloud APIs and self-hosted open-weight models?",
        "a": "Yes. We work with OpenAI, Anthropic, Gemini, and self-hosted stacks like vLLM and Ollama."
      },
      {
        "q": "Can you help us build an AI workflow safely from scratch?",
        "a": "Yes\u2014our AI Engineering services pair architecture, guardrails, and implementation from day one."
      }
    ],
    "related": [
      "runtime-ai-guardrails-anomaly-detection",
      "agentic-privilege-identity-management",
      "ai-stack-security-assessment",
      "build-your-own-ai-agent"
    ],
    "metaDescription": "Discover shadow AI and AI-enabled SaaS across your business, control what data reaches them, and set usage policies people follow."
  },
  "agentic-privilege-identity-management": {
    "slug": "agentic-privilege-identity-management",
    "cat": "ai",
    "team": "AI Security",
    "teamFull": "AI Security & Agentic",
    "page": "ai-security.html",
    "theme": {
      "btn": "#C026D3",
      "text": "#E879F9",
      "soft": "rgba(192,38,211,0.14)",
      "line": "rgba(232,121,249,0.40)"
    },
    "title": "Agentic Privilege & Identity Management",
    "tagline": "AI Security \u00b7 AI Security & Agentic",
    "summary": "Least-privilege identities for AI agents: scoped tool permissions, secure credentials, human approval for risky actions and full audit trails.",
    "overview": "Least-privilege identities for AI agents: scoped tool permissions, secure credentials, human approval for risky actions and full audit trails. Our AI Security specialists deliver this engagement hands-on with clear scope, reproducible evidence, and practical remediation guidance.",
    "tags": [
      "Least privilege",
      "Approvals",
      "Audit trail"
    ],
    "includes": [
      "Threat modeling for prompts, RAG pipelines, tools, and agent actions",
      "Guardrail design against prompt injection, data leakage, and abuse",
      "Least-privilege identity and permission scoping for AI agents",
      "Production-ready architecture and deployment hardening"
    ],
    "deliverables": [
      "AI risk & architecture blueprint tailored to your models and data",
      "Implemented guardrails, policies, or self-hosted deployment configs",
      "Red-team test results covering jailbreaks and tool-call misuse",
      "Runbook and handover session for your engineering team"
    ],
    "idealFor": "Product teams, startups, and enterprises deploying LLMs, RAG copilots, or autonomous AI agents.",
    "faq": [
      {
        "q": "Do you support both cloud APIs and self-hosted open-weight models?",
        "a": "Yes. We work with OpenAI, Anthropic, Gemini, and self-hosted stacks like vLLM and Ollama."
      },
      {
        "q": "Can you help us build an AI workflow safely from scratch?",
        "a": "Yes\u2014our AI Engineering services pair architecture, guardrails, and implementation from day one."
      }
    ],
    "related": [
      "runtime-ai-guardrails-anomaly-detection",
      "enterprise-ai-saas-security",
      "ai-stack-security-assessment",
      "build-your-own-ai-agent"
    ],
    "metaDescription": "Least-privilege identities for AI agents: scoped tool permissions, secure credentials, human approval for risky actions and full audit trails."
  },
  "ai-stack-security-assessment": {
    "slug": "ai-stack-security-assessment",
    "cat": "ai",
    "team": "AI Security",
    "teamFull": "AI Security & Agentic",
    "page": "ai-security.html",
    "theme": {
      "btn": "#C026D3",
      "text": "#E879F9",
      "soft": "rgba(192,38,211,0.14)",
      "line": "rgba(232,121,249,0.40)"
    },
    "title": "AI Stack Security Assessment",
    "tagline": "AI Security \u00b7 AI Security & Agentic",
    "summary": "An end-to-end review of your models, data pipelines, vector stores, APIs and tool integrations, with a prioritised fix plan.",
    "overview": "An end-to-end review of your models, data pipelines, vector stores, APIs and tool integrations, with a prioritised fix plan. Our AI Security specialists deliver this engagement hands-on with clear scope, reproducible evidence, and practical remediation guidance.",
    "tags": [
      "Models",
      "Pipelines",
      "Integrations"
    ],
    "includes": [
      "Threat modeling for prompts, RAG pipelines, tools, and agent actions",
      "Guardrail design against prompt injection, data leakage, and abuse",
      "Least-privilege identity and permission scoping for AI agents",
      "Production-ready architecture and deployment hardening"
    ],
    "deliverables": [
      "AI risk & architecture blueprint tailored to your models and data",
      "Implemented guardrails, policies, or self-hosted deployment configs",
      "Red-team test results covering jailbreaks and tool-call misuse",
      "Runbook and handover session for your engineering team"
    ],
    "idealFor": "Product teams, startups, and enterprises deploying LLMs, RAG copilots, or autonomous AI agents.",
    "faq": [
      {
        "q": "Do you support both cloud APIs and self-hosted open-weight models?",
        "a": "Yes. We work with OpenAI, Anthropic, Gemini, and self-hosted stacks like vLLM and Ollama."
      },
      {
        "q": "Can you help us build an AI workflow safely from scratch?",
        "a": "Yes\u2014our AI Engineering services pair architecture, guardrails, and implementation from day one."
      }
    ],
    "related": [
      "runtime-ai-guardrails-anomaly-detection",
      "enterprise-ai-saas-security",
      "agentic-privilege-identity-management",
      "build-your-own-ai-agent"
    ],
    "metaDescription": "An end-to-end review of your models, data pipelines, vector stores, APIs and tool integrations, with a prioritised fix plan."
  },
  "build-your-own-ai-agent": {
    "slug": "build-your-own-ai-agent",
    "cat": "ai",
    "team": "AI Security",
    "teamFull": "AI Security & Agentic",
    "page": "ai-security.html",
    "theme": {
      "btn": "#C026D3",
      "text": "#E879F9",
      "soft": "rgba(192,38,211,0.14)",
      "line": "rgba(232,121,249,0.40)"
    },
    "title": "Build Your Own AI Agent",
    "tagline": "AI Security \u00b7 AI Security & Agentic",
    "summary": "Custom AI agents designed around your workflows, with safe tool access, human-in-the-loop steps and guardrails built in.",
    "overview": "Custom AI agents designed around your workflows, with safe tool access, human-in-the-loop steps and guardrails built in. Our AI Security specialists deliver this engagement hands-on with clear scope, reproducible evidence, and practical remediation guidance.",
    "tags": [
      "Custom agents",
      "Workflows",
      "Guardrails"
    ],
    "includes": [
      "Threat modeling for prompts, RAG pipelines, tools, and agent actions",
      "Guardrail design against prompt injection, data leakage, and abuse",
      "Least-privilege identity and permission scoping for AI agents",
      "Production-ready architecture and deployment hardening"
    ],
    "deliverables": [
      "AI risk & architecture blueprint tailored to your models and data",
      "Implemented guardrails, policies, or self-hosted deployment configs",
      "Red-team test results covering jailbreaks and tool-call misuse",
      "Runbook and handover session for your engineering team"
    ],
    "idealFor": "Product teams, startups, and enterprises deploying LLMs, RAG copilots, or autonomous AI agents.",
    "faq": [
      {
        "q": "Do you support both cloud APIs and self-hosted open-weight models?",
        "a": "Yes. We work with OpenAI, Anthropic, Gemini, and self-hosted stacks like vLLM and Ollama."
      },
      {
        "q": "Can you help us build an AI workflow safely from scratch?",
        "a": "Yes\u2014our AI Engineering services pair architecture, guardrails, and implementation from day one."
      }
    ],
    "related": [
      "runtime-ai-guardrails-anomaly-detection",
      "enterprise-ai-saas-security",
      "agentic-privilege-identity-management",
      "ai-stack-security-assessment"
    ],
    "metaDescription": "Custom AI agents designed around your workflows, with safe tool access, human-in-the-loop steps and guardrails built in."
  },
  "self-hosted-llm-deployment": {
    "slug": "self-hosted-llm-deployment",
    "cat": "ai",
    "team": "AI Security",
    "teamFull": "AI Security & Agentic",
    "page": "ai-security.html",
    "theme": {
      "btn": "#C026D3",
      "text": "#E879F9",
      "soft": "rgba(192,38,211,0.14)",
      "line": "rgba(232,121,249,0.40)"
    },
    "title": "Self-Hosted LLM Deployment",
    "tagline": "AI Security \u00b7 AI Security & Agentic",
    "summary": "Deploy open-weight language models on your own servers or private cloud, so sensitive data never leaves your control.",
    "overview": "Deploy open-weight language models on your own servers or private cloud, so sensitive data never leaves your control. Our AI Security specialists deliver this engagement hands-on with clear scope, reproducible evidence, and practical remediation guidance.",
    "tags": [
      "On-premise",
      "Private cloud",
      "Data privacy"
    ],
    "includes": [
      "Threat modeling for prompts, RAG pipelines, tools, and agent actions",
      "Guardrail design against prompt injection, data leakage, and abuse",
      "Least-privilege identity and permission scoping for AI agents",
      "Production-ready architecture and deployment hardening"
    ],
    "deliverables": [
      "AI risk & architecture blueprint tailored to your models and data",
      "Implemented guardrails, policies, or self-hosted deployment configs",
      "Red-team test results covering jailbreaks and tool-call misuse",
      "Runbook and handover session for your engineering team"
    ],
    "idealFor": "Product teams, startups, and enterprises deploying LLMs, RAG copilots, or autonomous AI agents.",
    "faq": [
      {
        "q": "Do you support both cloud APIs and self-hosted open-weight models?",
        "a": "Yes. We work with OpenAI, Anthropic, Gemini, and self-hosted stacks like vLLM and Ollama."
      },
      {
        "q": "Can you help us build an AI workflow safely from scratch?",
        "a": "Yes\u2014our AI Engineering services pair architecture, guardrails, and implementation from day one."
      }
    ],
    "related": [
      "runtime-ai-guardrails-anomaly-detection",
      "enterprise-ai-saas-security",
      "agentic-privilege-identity-management",
      "ai-stack-security-assessment"
    ],
    "metaDescription": "Deploy open-weight language models on your own servers or private cloud, so sensitive data never leaves your control."
  },
  "custom-ai-enabled-applications": {
    "slug": "custom-ai-enabled-applications",
    "cat": "ai",
    "team": "AI Security",
    "teamFull": "AI Security & Agentic",
    "page": "ai-security.html",
    "theme": {
      "btn": "#C026D3",
      "text": "#E879F9",
      "soft": "rgba(192,38,211,0.14)",
      "line": "rgba(232,121,249,0.40)"
    },
    "title": "Custom AI-Enabled Applications",
    "tagline": "AI Security \u00b7 AI Security & Agentic",
    "summary": "AI-powered applications built for your exact use case, from internal assistants to customer-facing features.",
    "overview": "AI-powered applications built for your exact use case, from internal assistants to customer-facing features. Our AI Security specialists deliver this engagement hands-on with clear scope, reproducible evidence, and practical remediation guidance.",
    "tags": [
      "Internal tools",
      "Customer apps",
      "Use-case led"
    ],
    "includes": [
      "Threat modeling for prompts, RAG pipelines, tools, and agent actions",
      "Guardrail design against prompt injection, data leakage, and abuse",
      "Least-privilege identity and permission scoping for AI agents",
      "Production-ready architecture and deployment hardening"
    ],
    "deliverables": [
      "AI risk & architecture blueprint tailored to your models and data",
      "Implemented guardrails, policies, or self-hosted deployment configs",
      "Red-team test results covering jailbreaks and tool-call misuse",
      "Runbook and handover session for your engineering team"
    ],
    "idealFor": "Product teams, startups, and enterprises deploying LLMs, RAG copilots, or autonomous AI agents.",
    "faq": [
      {
        "q": "Do you support both cloud APIs and self-hosted open-weight models?",
        "a": "Yes. We work with OpenAI, Anthropic, Gemini, and self-hosted stacks like vLLM and Ollama."
      },
      {
        "q": "Can you help us build an AI workflow safely from scratch?",
        "a": "Yes\u2014our AI Engineering services pair architecture, guardrails, and implementation from day one."
      }
    ],
    "related": [
      "runtime-ai-guardrails-anomaly-detection",
      "enterprise-ai-saas-security",
      "agentic-privilege-identity-management",
      "ai-stack-security-assessment"
    ],
    "metaDescription": "AI-powered applications built for your exact use case, from internal assistants to customer-facing features."
  },
  "ai-powered-automation": {
    "slug": "ai-powered-automation",
    "cat": "ai",
    "team": "AI Security",
    "teamFull": "AI Security & Agentic",
    "page": "ai-security.html",
    "theme": {
      "btn": "#C026D3",
      "text": "#E879F9",
      "soft": "rgba(192,38,211,0.14)",
      "line": "rgba(232,121,249,0.40)"
    },
    "title": "AI-Powered Automation",
    "tagline": "AI Security \u00b7 AI Security & Agentic",
    "summary": "Automate repetitive work with AI, tailored to your processes, with monitoring and oversight from the start.",
    "overview": "Automate repetitive work with AI, tailored to your processes, with monitoring and oversight from the start. Our AI Security specialists deliver this engagement hands-on with clear scope, reproducible evidence, and practical remediation guidance.",
    "tags": [
      "Process automation",
      "Integrations",
      "Oversight"
    ],
    "includes": [
      "Threat modeling for prompts, RAG pipelines, tools, and agent actions",
      "Guardrail design against prompt injection, data leakage, and abuse",
      "Least-privilege identity and permission scoping for AI agents",
      "Production-ready architecture and deployment hardening"
    ],
    "deliverables": [
      "AI risk & architecture blueprint tailored to your models and data",
      "Implemented guardrails, policies, or self-hosted deployment configs",
      "Red-team test results covering jailbreaks and tool-call misuse",
      "Runbook and handover session for your engineering team"
    ],
    "idealFor": "Product teams, startups, and enterprises deploying LLMs, RAG copilots, or autonomous AI agents.",
    "faq": [
      {
        "q": "Do you support both cloud APIs and self-hosted open-weight models?",
        "a": "Yes. We work with OpenAI, Anthropic, Gemini, and self-hosted stacks like vLLM and Ollama."
      },
      {
        "q": "Can you help us build an AI workflow safely from scratch?",
        "a": "Yes\u2014our AI Engineering services pair architecture, guardrails, and implementation from day one."
      }
    ],
    "related": [
      "runtime-ai-guardrails-anomaly-detection",
      "enterprise-ai-saas-security",
      "agentic-privilege-identity-management",
      "ai-stack-security-assessment"
    ],
    "metaDescription": "Automate repetitive work with AI, tailored to your processes, with monitoring and oversight from the start."
  },
  "security-architecture-design": {
    "slug": "security-architecture-design",
    "cat": "infra",
    "team": "Infrastructure",
    "teamFull": "Secure Infrastructure",
    "page": "infrastructure.html",
    "theme": {
      "btn": "#16A34A",
      "text": "#4ADE80",
      "soft": "rgba(34,197,94,0.12)",
      "line": "rgba(74,222,128,0.40)"
    },
    "title": "Security Architecture Design",
    "tagline": "Infrastructure \u00b7 Secure Infrastructure",
    "summary": "Zero-trust aligned reference architectures, threat models and control maps for your environment.",
    "overview": "Zero-trust aligned reference architectures, threat models and control maps for your environment. Our Infrastructure specialists deliver this engagement hands-on with clear scope, reproducible evidence, and practical remediation guidance.",
    "tags": [
      "Zero trust",
      "Threat modelling",
      "Control mapping"
    ],
    "includes": [
      "Architecture, topology, and segmentation review or greenfield design",
      "Firewall rule auditing, zero-trust boundaries, and VPN/remote access",
      "Server, OS, and service hardening with least-privilege access",
      "Backup, resilience, and recovery validation"
    ],
    "deliverables": [
      "Clean network & infrastructure architecture diagrams",
      "Hardened firewall, router, and server configuration baselines",
      "Documented operational runbooks for your IT team",
      "Post-implementation verification and handover"
    ],
    "idealFor": "Businesses building new offices, migrating datacenters, or cleaning up years of ad-hoc network and server rules.",
    "faq": [
      {
        "q": "Can you work alongside our existing IT team?",
        "a": "Yes. We collaborate directly with your internal IT or DevOps engineers and hand over clean documentation."
      },
      {
        "q": "Do you support on-premise, hybrid, and cloud setups?",
        "a": "Yes, across Linux/Windows servers, major firewalls, and AWS/GCP/Azure."
      }
    ],
    "related": [
      "network-design",
      "datacentre-design",
      "firewall-configuration",
      "server-administration"
    ],
    "metaDescription": "Zero-trust aligned reference architectures, threat models and control maps for your environment."
  },
  "network-design": {
    "slug": "network-design",
    "cat": "infra",
    "team": "Infrastructure",
    "teamFull": "Secure Infrastructure",
    "page": "infrastructure.html",
    "theme": {
      "btn": "#16A34A",
      "text": "#4ADE80",
      "soft": "rgba(34,197,94,0.12)",
      "line": "rgba(74,222,128,0.40)"
    },
    "title": "Network Design",
    "tagline": "Infrastructure \u00b7 Secure Infrastructure",
    "summary": "Resilient, segmented LAN, WAN and SD-WAN designs with security zones, redundancy and management networks built in.",
    "overview": "Resilient, segmented LAN, WAN and SD-WAN designs with security zones, redundancy and management networks built in. Our Infrastructure specialists deliver this engagement hands-on with clear scope, reproducible evidence, and practical remediation guidance.",
    "tags": [
      "Segmentation",
      "LAN / WAN",
      "SD-WAN"
    ],
    "includes": [
      "Architecture, topology, and segmentation review or greenfield design",
      "Firewall rule auditing, zero-trust boundaries, and VPN/remote access",
      "Server, OS, and service hardening with least-privilege access",
      "Backup, resilience, and recovery validation"
    ],
    "deliverables": [
      "Clean network & infrastructure architecture diagrams",
      "Hardened firewall, router, and server configuration baselines",
      "Documented operational runbooks for your IT team",
      "Post-implementation verification and handover"
    ],
    "idealFor": "Businesses building new offices, migrating datacenters, or cleaning up years of ad-hoc network and server rules.",
    "faq": [
      {
        "q": "Can you work alongside our existing IT team?",
        "a": "Yes. We collaborate directly with your internal IT or DevOps engineers and hand over clean documentation."
      },
      {
        "q": "Do you support on-premise, hybrid, and cloud setups?",
        "a": "Yes, across Linux/Windows servers, major firewalls, and AWS/GCP/Azure."
      }
    ],
    "related": [
      "security-architecture-design",
      "datacentre-design",
      "firewall-configuration",
      "server-administration"
    ],
    "metaDescription": "Resilient, segmented LAN, WAN and SD-WAN designs with security zones, redundancy and management networks built in."
  },
  "datacentre-design": {
    "slug": "datacentre-design",
    "cat": "infra",
    "team": "Infrastructure",
    "teamFull": "Secure Infrastructure",
    "page": "infrastructure.html",
    "theme": {
      "btn": "#16A34A",
      "text": "#4ADE80",
      "soft": "rgba(34,197,94,0.12)",
      "line": "rgba(74,222,128,0.40)"
    },
    "title": "Datacentre Design",
    "tagline": "Infrastructure \u00b7 Secure Infrastructure",
    "summary": "Rack, power and cooling-aware layouts with physical security, redundancy and isolated out-of-band management.",
    "overview": "Rack, power and cooling-aware layouts with physical security, redundancy and isolated out-of-band management. Our Infrastructure specialists deliver this engagement hands-on with clear scope, reproducible evidence, and practical remediation guidance.",
    "tags": [
      "Physical security",
      "Redundancy",
      "OOB management"
    ],
    "includes": [
      "Architecture, topology, and segmentation review or greenfield design",
      "Firewall rule auditing, zero-trust boundaries, and VPN/remote access",
      "Server, OS, and service hardening with least-privilege access",
      "Backup, resilience, and recovery validation"
    ],
    "deliverables": [
      "Clean network & infrastructure architecture diagrams",
      "Hardened firewall, router, and server configuration baselines",
      "Documented operational runbooks for your IT team",
      "Post-implementation verification and handover"
    ],
    "idealFor": "Businesses building new offices, migrating datacenters, or cleaning up years of ad-hoc network and server rules.",
    "faq": [
      {
        "q": "Can you work alongside our existing IT team?",
        "a": "Yes. We collaborate directly with your internal IT or DevOps engineers and hand over clean documentation."
      },
      {
        "q": "Do you support on-premise, hybrid, and cloud setups?",
        "a": "Yes, across Linux/Windows servers, major firewalls, and AWS/GCP/Azure."
      }
    ],
    "related": [
      "security-architecture-design",
      "network-design",
      "firewall-configuration",
      "server-administration"
    ],
    "metaDescription": "Rack, power and cooling-aware layouts with physical security, redundancy and isolated out-of-band management."
  },
  "firewall-configuration": {
    "slug": "firewall-configuration",
    "cat": "infra",
    "team": "Infrastructure",
    "teamFull": "Secure Infrastructure",
    "page": "infrastructure.html",
    "theme": {
      "btn": "#16A34A",
      "text": "#4ADE80",
      "soft": "rgba(34,197,94,0.12)",
      "line": "rgba(74,222,128,0.40)"
    },
    "title": "Firewall Configuration",
    "tagline": "Infrastructure \u00b7 Secure Infrastructure",
    "summary": "Policy design, rule-base clean-up and reviews for next-generation firewalls, with change control that keeps it clean.",
    "overview": "Policy design, rule-base clean-up and reviews for next-generation firewalls, with change control that keeps it clean. Our Infrastructure specialists deliver this engagement hands-on with clear scope, reproducible evidence, and practical remediation guidance.",
    "tags": [
      "NGFW",
      "Rule review",
      "Change control"
    ],
    "includes": [
      "Architecture, topology, and segmentation review or greenfield design",
      "Firewall rule auditing, zero-trust boundaries, and VPN/remote access",
      "Server, OS, and service hardening with least-privilege access",
      "Backup, resilience, and recovery validation"
    ],
    "deliverables": [
      "Clean network & infrastructure architecture diagrams",
      "Hardened firewall, router, and server configuration baselines",
      "Documented operational runbooks for your IT team",
      "Post-implementation verification and handover"
    ],
    "idealFor": "Businesses building new offices, migrating datacenters, or cleaning up years of ad-hoc network and server rules.",
    "faq": [
      {
        "q": "Can you work alongside our existing IT team?",
        "a": "Yes. We collaborate directly with your internal IT or DevOps engineers and hand over clean documentation."
      },
      {
        "q": "Do you support on-premise, hybrid, and cloud setups?",
        "a": "Yes, across Linux/Windows servers, major firewalls, and AWS/GCP/Azure."
      }
    ],
    "related": [
      "security-architecture-design",
      "network-design",
      "datacentre-design",
      "server-administration"
    ],
    "metaDescription": "Policy design, rule-base clean-up and reviews for next-generation firewalls, with change control that keeps it clean."
  },
  "server-administration": {
    "slug": "server-administration",
    "cat": "infra",
    "team": "Infrastructure",
    "teamFull": "Secure Infrastructure",
    "page": "infrastructure.html",
    "theme": {
      "btn": "#16A34A",
      "text": "#4ADE80",
      "soft": "rgba(34,197,94,0.12)",
      "line": "rgba(74,222,128,0.40)"
    },
    "title": "Server Administration",
    "tagline": "Infrastructure \u00b7 Secure Infrastructure",
    "summary": "Windows and Linux server builds, patching, monitoring and backups, managed to a hardened baseline.",
    "overview": "Windows and Linux server builds, patching, monitoring and backups, managed to a hardened baseline. Our Infrastructure specialists deliver this engagement hands-on with clear scope, reproducible evidence, and practical remediation guidance.",
    "tags": [
      "Windows",
      "Linux",
      "Patching",
      "Backups"
    ],
    "includes": [
      "Architecture, topology, and segmentation review or greenfield design",
      "Firewall rule auditing, zero-trust boundaries, and VPN/remote access",
      "Server, OS, and service hardening with least-privilege access",
      "Backup, resilience, and recovery validation"
    ],
    "deliverables": [
      "Clean network & infrastructure architecture diagrams",
      "Hardened firewall, router, and server configuration baselines",
      "Documented operational runbooks for your IT team",
      "Post-implementation verification and handover"
    ],
    "idealFor": "Businesses building new offices, migrating datacenters, or cleaning up years of ad-hoc network and server rules.",
    "faq": [
      {
        "q": "Can you work alongside our existing IT team?",
        "a": "Yes. We collaborate directly with your internal IT or DevOps engineers and hand over clean documentation."
      },
      {
        "q": "Do you support on-premise, hybrid, and cloud setups?",
        "a": "Yes, across Linux/Windows servers, major firewalls, and AWS/GCP/Azure."
      }
    ],
    "related": [
      "security-architecture-design",
      "network-design",
      "datacentre-design",
      "firewall-configuration"
    ],
    "metaDescription": "Windows and Linux server builds, patching, monitoring and backups, managed to a hardened baseline."
  },
  "shield-home": {
    "slug": "shield-home",
    "cat": "shield",
    "team": "Shield",
    "teamFull": "Personal & Small Office Security",
    "page": "shield.html",
    "theme": {
      "btn": "#0D9488",
      "text": "#2DD4BF",
      "soft": "rgba(20,184,166,0.12)",
      "line": "rgba(45,212,191,0.40)"
    },
    "title": "Shield Home",
    "tagline": "Shield \u00b7 Personal & Small Office Security",
    "summary": "A safe home network and protected devices for everyone in the house.",
    "overview": "A safe home network and protected devices for everyone in the house. Our Shield specialists deliver this engagement hands-on with clear scope, reproducible evidence, and practical remediation guidance.",
    "tags": [],
    "includes": [
      "Device hardening across laptops, phones, and home or office routers",
      "Account lockdown with MFA, password managers, and recovery checks",
      "Privacy, impersonation, and exposure cleanup",
      "Calm, confidential 1-on-1 guidance with zero jargon"
    ],
    "deliverables": [
      "Hardened devices and locked-down primary accounts",
      "Personal or small-office security checklist tailored to you",
      "Ongoing monitoring or incident support options",
      "Direct WhatsApp & phone escalation when something looks suspicious"
    ],
    "idealFor": "Families, founders, executives, creators, and small offices who want enterprise-grade protection sized for real life.",
    "faq": [
      {
        "q": "Is everything kept strictly confidential?",
        "a": "Yes. All Shield engagements are private, discreet, and handled directly by senior specialists."
      },
      {
        "q": "Do I need to be technical to use Shield?",
        "a": "Not at all. We handle the setup and explain everything in plain language."
      }
    ],
    "related": [
      "shield-office",
      "shield-executive",
      "shield-creator",
      "spyware-breach-remediation"
    ],
    "metaDescription": "A safe home network and protected devices for everyone in the house."
  },
  "shield-office": {
    "slug": "shield-office",
    "cat": "shield",
    "team": "Shield",
    "teamFull": "Personal & Small Office Security",
    "page": "shield.html",
    "theme": {
      "btn": "#0D9488",
      "text": "#2DD4BF",
      "soft": "rgba(20,184,166,0.12)",
      "line": "rgba(45,212,191,0.40)"
    },
    "title": "Shield Office",
    "tagline": "Shield \u00b7 Personal & Small Office Security",
    "summary": "Security for small teams that don\u2019t have an IT department.",
    "overview": "Security for small teams that don\u2019t have an IT department. Our Shield specialists deliver this engagement hands-on with clear scope, reproducible evidence, and practical remediation guidance.",
    "tags": [],
    "includes": [
      "Device hardening across laptops, phones, and home or office routers",
      "Account lockdown with MFA, password managers, and recovery checks",
      "Privacy, impersonation, and exposure cleanup",
      "Calm, confidential 1-on-1 guidance with zero jargon"
    ],
    "deliverables": [
      "Hardened devices and locked-down primary accounts",
      "Personal or small-office security checklist tailored to you",
      "Ongoing monitoring or incident support options",
      "Direct WhatsApp & phone escalation when something looks suspicious"
    ],
    "idealFor": "Families, founders, executives, creators, and small offices who want enterprise-grade protection sized for real life.",
    "faq": [
      {
        "q": "Is everything kept strictly confidential?",
        "a": "Yes. All Shield engagements are private, discreet, and handled directly by senior specialists."
      },
      {
        "q": "Do I need to be technical to use Shield?",
        "a": "Not at all. We handle the setup and explain everything in plain language."
      }
    ],
    "related": [
      "shield-home",
      "shield-executive",
      "shield-creator",
      "spyware-breach-remediation"
    ],
    "metaDescription": "Security for small teams that don\u2019t have an IT department."
  },
  "shield-executive": {
    "slug": "shield-executive",
    "cat": "shield",
    "team": "Shield",
    "teamFull": "Personal & Small Office Security",
    "page": "shield.html",
    "theme": {
      "btn": "#0D9488",
      "text": "#2DD4BF",
      "soft": "rgba(20,184,166,0.12)",
      "line": "rgba(45,212,191,0.40)"
    },
    "title": "Shield Executive",
    "tagline": "Shield \u00b7 Personal & Small Office Security",
    "summary": "Discreet protection for the people attackers most want to impersonate.",
    "overview": "Discreet protection for the people attackers most want to impersonate. Our Shield specialists deliver this engagement hands-on with clear scope, reproducible evidence, and practical remediation guidance.",
    "tags": [],
    "includes": [
      "Device hardening across laptops, phones, and home or office routers",
      "Account lockdown with MFA, password managers, and recovery checks",
      "Privacy, impersonation, and exposure cleanup",
      "Calm, confidential 1-on-1 guidance with zero jargon"
    ],
    "deliverables": [
      "Hardened devices and locked-down primary accounts",
      "Personal or small-office security checklist tailored to you",
      "Ongoing monitoring or incident support options",
      "Direct WhatsApp & phone escalation when something looks suspicious"
    ],
    "idealFor": "Families, founders, executives, creators, and small offices who want enterprise-grade protection sized for real life.",
    "faq": [
      {
        "q": "Is everything kept strictly confidential?",
        "a": "Yes. All Shield engagements are private, discreet, and handled directly by senior specialists."
      },
      {
        "q": "Do I need to be technical to use Shield?",
        "a": "Not at all. We handle the setup and explain everything in plain language."
      }
    ],
    "related": [
      "shield-home",
      "shield-office",
      "shield-creator",
      "spyware-breach-remediation"
    ],
    "metaDescription": "Discreet protection for the people attackers most want to impersonate."
  },
  "shield-creator": {
    "slug": "shield-creator",
    "cat": "shield",
    "team": "Shield",
    "teamFull": "Personal & Small Office Security",
    "page": "shield.html",
    "theme": {
      "btn": "#0D9488",
      "text": "#2DD4BF",
      "soft": "rgba(20,184,166,0.12)",
      "line": "rgba(45,212,191,0.40)"
    },
    "title": "Shield Creator",
    "tagline": "Shield \u00b7 Personal & Small Office Security",
    "summary": "Keep your channels, audience and income safe from takeover and impersonation.",
    "overview": "Keep your channels, audience and income safe from takeover and impersonation. Our Shield specialists deliver this engagement hands-on with clear scope, reproducible evidence, and practical remediation guidance.",
    "tags": [],
    "includes": [
      "Device hardening across laptops, phones, and home or office routers",
      "Account lockdown with MFA, password managers, and recovery checks",
      "Privacy, impersonation, and exposure cleanup",
      "Calm, confidential 1-on-1 guidance with zero jargon"
    ],
    "deliverables": [
      "Hardened devices and locked-down primary accounts",
      "Personal or small-office security checklist tailored to you",
      "Ongoing monitoring or incident support options",
      "Direct WhatsApp & phone escalation when something looks suspicious"
    ],
    "idealFor": "Families, founders, executives, creators, and small offices who want enterprise-grade protection sized for real life.",
    "faq": [
      {
        "q": "Is everything kept strictly confidential?",
        "a": "Yes. All Shield engagements are private, discreet, and handled directly by senior specialists."
      },
      {
        "q": "Do I need to be technical to use Shield?",
        "a": "Not at all. We handle the setup and explain everything in plain language."
      }
    ],
    "related": [
      "shield-home",
      "shield-office",
      "shield-executive",
      "spyware-breach-remediation"
    ],
    "metaDescription": "Keep your channels, audience and income safe from takeover and impersonation."
  },
  "cyber-awareness-coaching": {
    "slug": "cyber-awareness-coaching",
    "cat": "academy",
    "team": "Academy",
    "teamFull": "Training & Awareness",
    "page": "academy.html",
    "theme": {
      "btn": "#D97706",
      "text": "#FBBF24",
      "soft": "rgba(245,158,11,0.12)",
      "line": "rgba(251,191,36,0.40)"
    },
    "title": "Cyber Awareness & Coaching",
    "tagline": "Academy \u00b7 Training & Awareness",
    "summary": "Engaging sessions on scams, phishing, passwords and safe habits, tailored to your team, family or audience.",
    "overview": "Engaging sessions on scams, phishing, passwords and safe habits, tailored to your team, family or audience. Our Academy specialists deliver this engagement hands-on with clear scope, reproducible evidence, and practical remediation guidance.",
    "tags": [
      "Staff",
      "Families",
      "Creators"
    ],
    "includes": [
      "Live, interactive sessions built around real-world scams and attacks",
      "Role-specific examples for staff, leadership, or creators",
      "Practical checklists for passwords, MFA, and spotting phishing",
      "Q&A and follow-up quiz or simulation options"
    ],
    "deliverables": [
      "Live virtual or on-site training session",
      "Take-home quick-reference security guide for attendees",
      "Completion summary and optional phishing simulation metrics"
    ],
    "idealFor": "Companies onboarding staff, teams reducing phishing click rates, and creators or families building safer habits.",
    "faq": [
      {
        "q": "Can you tailor the examples to our industry?",
        "a": "Yes. We customize scenarios to match the tools, emails, and scams your team actually sees."
      },
      {
        "q": "How long is a typical session?",
        "a": "Most sessions run 60 to 90 minutes including live demos and Q&A."
      }
    ],
    "related": [
      "phishing-awareness-training"
    ],
    "metaDescription": "Engaging sessions on scams, phishing, passwords and safe habits, tailored to your team, family or audience."
  },
  "phishing-awareness-training": {
    "slug": "phishing-awareness-training",
    "cat": "academy",
    "team": "Academy",
    "teamFull": "Training & Awareness",
    "page": "academy.html",
    "theme": {
      "btn": "#D97706",
      "text": "#FBBF24",
      "soft": "rgba(245,158,11,0.12)",
      "line": "rgba(251,191,36,0.40)"
    },
    "title": "Phishing Awareness Training",
    "tagline": "Academy \u00b7 Training & Awareness",
    "summary": "Learn to spot lookalike domains, fake urgency and malicious links, using real-world examples.",
    "overview": "Learn to spot lookalike domains, fake urgency and malicious links, using real-world examples. Our Academy specialists deliver this engagement hands-on with clear scope, reproducible evidence, and practical remediation guidance.",
    "tags": [
      "Email",
      "SMS",
      "Voice scams"
    ],
    "includes": [
      "Live, interactive sessions built around real-world scams and attacks",
      "Role-specific examples for staff, leadership, or creators",
      "Practical checklists for passwords, MFA, and spotting phishing",
      "Q&A and follow-up quiz or simulation options"
    ],
    "deliverables": [
      "Live virtual or on-site training session",
      "Take-home quick-reference security guide for attendees",
      "Completion summary and optional phishing simulation metrics"
    ],
    "idealFor": "Companies onboarding staff, teams reducing phishing click rates, and creators or families building safer habits.",
    "faq": [
      {
        "q": "Can you tailor the examples to our industry?",
        "a": "Yes. We customize scenarios to match the tools, emails, and scams your team actually sees."
      },
      {
        "q": "How long is a typical session?",
        "a": "Most sessions run 60 to 90 minutes including live demos and Q&A."
      }
    ],
    "related": [
      "cyber-awareness-coaching"
    ],
    "metaDescription": "Learn to spot lookalike domains, fake urgency and malicious links, using real-world examples."
  },
  "spyware-breach-remediation": {
    "slug": "spyware-breach-remediation",
    "cat": "shield",
    "team": "Shield",
    "teamFull": "Personal & Small Office Security",
    "page": "shield.html",
    "theme": {
      "btn": "#0D9488",
      "text": "#2DD4BF",
      "soft": "rgba(20,184,166,0.12)",
      "line": "rgba(45,212,191,0.40)"
    },
    "title": "Spyware & Breach Remediation",
    "tagline": "Shield \u00b7 Rapid Incident Containment & Recovery",
    "summary": "Fast, confidential investigation and cleanup when a phone, laptop, or personal/business account has been compromised.",
    "overview": "If you suspect spyware, account takeover, or unauthorized access, every hour matters. Our Shield specialists help contain the compromise, preserve evidence, evict attackers, and lock down your devices and accounts safely.",
    "tags": [
      "Compromise triage",
      "Account recovery",
      "Device cleanup"
    ],
    "includes": [
      "Rapid triage of suspected compromised phones, laptops, and accounts",
      "Session revocation, MFA reset, and backdoor/OAuth token removal",
      "Spyware, stalkerware, and persistence mechanism checks",
      "Hardening of recovery email, phone SIM/port-out locks, and backups"
    ],
    "deliverables": [
      "Contained and re-secured devices and primary accounts",
      "Clear incident summary of what happened and what was closed",
      "Step-by-step post-incident hardening checklist",
      "Priority follow-up check to confirm no re-entry"
    ],
    "idealFor": "Individuals, executives, creators, and small offices dealing with an active account hijack, suspicious device behavior, or extortion attempt.",
    "faq": [
      {
        "q": "How quickly can you start?",
        "a": "Use Get Quote on WhatsApp and mark it urgent\u2014we prioritize active compromises immediately."
      },
      {
        "q": "Should I wipe my device before talking to you?",
        "a": "Wait if possible\u2014wiping can destroy clues about how the attacker got in. Contact us first for safe triage steps."
      }
    ],
    "related": [
      "shield-home",
      "shield-office",
      "shield-executive",
      "shield-creator"
    ],
    "metaDescription": "Fast, confidential spyware & breach remediation for compromised phones, laptops, and accounts by TrapsDetect Shield."
  }
};
