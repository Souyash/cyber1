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
    "tagline": "Your APIs carry your data. We test who else can reach it.",
    "summary": "Testing REST and GraphQL APIs for broken authentication, object-level access flaws, mass assignment and missing rate limits.",
    "overview": "Modern apps are thin front ends over APIs, and attackers go straight to the API. We test every endpoint against the OWASP API Security Top 10, with extra focus on authorisation: can one user read or change another user\u2019s data?",
    "tags": [
      "REST",
      "GraphQL",
      "OWASP API Top 10"
    ],
    "includes": [
      "Endpoint discovery from OpenAPI specs, Postman collections and live traffic",
      "Authentication and token handling (JWT, OAuth, API keys)",
      "Broken object-level and function-level authorisation (BOLA and BFLA)",
      "Mass assignment, injection and excessive data exposure",
      "Rate limiting, business-logic abuse and GraphQL-specific issues"
    ],
    "deliverables": [
      "Report with request and response evidence for each finding",
      "Reproducible test cases your developers can rerun",
      "Fixes grouped by endpoint",
      "Retest of fixed findings"
    ],
    "idealFor": "SaaS products, fintech and mobile backends, and partner or public APIs.",
    "faq": [
      {
        "q": "What do you need from us?",
        "a": "An API spec or collection, two test accounts for each user role, and a test environment."
      },
      {
        "q": "Can you test GraphQL?",
        "a": "Yes: introspection, query depth and cost abuse, and authorisation on each resolver."
      }
    ],
    "related": [
      "vulnerability-assessment-penetration-testing-vapt",
      "mobile-application-penetration-testing",
      "ai-llm-security-assessments"
    ],
    "metaDescription": "API penetration testing for REST and GraphQL: authentication, BOLA, mass assignment and rate limits, tested against the OWASP API Top 10."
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
    "tagline": "We test the app on the phone and the API behind it.",
    "summary": "Android and iOS testing against OWASP MASVS, covering on-device storage, the app\u2019s code and its backend API.",
    "overview": "A mobile app ships your code to every user\u2019s phone. We test what an attacker can pull out of the app itself, such as stored secrets, weak encryption or bypassable checks, and how the app talks to your servers.",
    "tags": [
      "Android",
      "iOS",
      "OWASP MASVS"
    ],
    "includes": [
      "Static analysis of the APK or IPA: hardcoded keys, secrets, insecure configuration",
      "Dynamic testing on rooted and jailbroken devices",
      "Local data storage, Keychain and Keystore use, logs and caches",
      "Certificate pinning, root or jailbreak detection, and tamper bypass",
      "Testing of the backend API endpoints the app uses"
    ],
    "deliverables": [
      "Findings for each platform, mapped to OWASP MASVS",
      "Screenshots and evidence for every finding",
      "Developer-ready fix guidance",
      "Retest of fixed findings"
    ],
    "idealFor": "Banking, health, e-commerce and any app that handles logins, payments or personal data.",
    "faq": [
      {
        "q": "Android, iOS or both?",
        "a": "Either or both. Each platform is quoted separately."
      },
      {
        "q": "Do you need our source code?",
        "a": "No, we can test the release build. Source access lets us go deeper in less time."
      }
    ],
    "related": [
      "api-penetration-testing",
      "vulnerability-assessment-penetration-testing-vapt",
      "cloud-container-security-assessments"
    ],
    "metaDescription": "Android and iOS app penetration testing against OWASP MASVS: on-device data, code, pinning bypass and backend APIs."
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
    "tagline": "Find the misconfiguration before someone else does.",
    "summary": "AWS, Azure, GCP and Kubernetes assessments covering misconfigurations, IAM escalation paths and container security.",
    "overview": "Most cloud breaches come from configuration, not exotic exploits: a public bucket, an over-permissive role, a leaked key. We review your cloud accounts and clusters, then test which misconfigurations an attacker could chain into data access or admin control.",
    "tags": [
      "AWS",
      "Azure",
      "GCP",
      "Kubernetes"
    ],
    "includes": [
      "Configuration review against CIS Benchmarks for AWS, Azure or GCP",
      "IAM analysis: privilege escalation paths, unused and over-broad permissions",
      "Storage exposure, network exposure, secrets handling and logging coverage",
      "Kubernetes: RBAC, pod security, network policies, exposed dashboards",
      "Container image review and container escape testing"
    ],
    "deliverables": [
      "Prioritised findings with the attack paths they enable",
      "Fixes written for your console or infrastructure-as-code",
      "Summary of quick wins versus longer-term changes",
      "Retest of fixed findings"
    ],
    "idealFor": "Cloud-native startups, companies mid-migration, and teams running Kubernetes in production.",
    "faq": [
      {
        "q": "What access do you need?",
        "a": "A read-only audit role is enough for the configuration review. Any exploitation testing stays inside the agreed scope."
      },
      {
        "q": "We use more than one cloud. Is that a problem?",
        "a": "No. We assess each provider and show risks that cross between them."
      }
    ],
    "related": [
      "cloud-security",
      "ai-llm-security-assessments",
      "attack-surface-management-asm"
    ],
    "metaDescription": "Cloud and Kubernetes security assessments for AWS, Azure and GCP: misconfigurations, IAM escalation paths and container testing."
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
    "tagline": "Prompt injection, jailbreaks and agents that do too much, tested before your users find them.",
    "summary": "Offensive testing of LLM apps and AI agents for prompt injection, jailbreaks, data leakage, unsafe agent actions and RAG poisoning.",
    "overview": "An LLM app can be talked into things a normal app cannot: leaking its instructions, revealing another user\u2019s data, or calling a tool it should not. We attack your AI features the way real users and attackers will, mapped to the OWASP Top 10 for LLM Applications.",
    "tags": [
      "LLM apps",
      "AI agents",
      "OWASP LLM Top 10"
    ],
    "includes": [
      "Direct and indirect prompt injection, including through documents, web pages and emails",
      "Jailbreaks and guardrail bypass",
      "System prompt and sensitive data leakage",
      "Agent and tool abuse: unsafe actions, excessive permissions, missing approvals",
      "RAG and knowledge-base poisoning, plus the app\u2019s own API and access control"
    ],
    "deliverables": [
      "Findings with the exact prompts and payloads that worked",
      "Guardrail, permission and design fixes",
      "Risk rating for each AI feature tested",
      "Retest of fixed findings"
    ],
    "idealFor": "Teams shipping chatbots, copilots, AI agents or RAG search to staff or customers.",
    "faq": [
      {
        "q": "Which models do you test?",
        "a": "Any hosted or self-hosted model. We test the application built around it, which is where most risk sits."
      },
      {
        "q": "Can you fix what you find?",
        "a": "Yes. Our AI Security team can design and deploy runtime guardrails and agent permission controls."
      }
    ],
    "related": [
      "runtime-ai-guardrails-anomaly-detection",
      "agentic-privilege-identity-management",
      "ai-stack-security-assessment"
    ],
    "metaDescription": "AI and LLM security testing: prompt injection, jailbreaks, data leakage, unsafe agent actions and RAG poisoning, mapped to OWASP LLM Top 10."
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
    "tagline": "Test the people, not just the systems.",
    "summary": "Phishing, vishing and pretexting campaigns that measure real-world risk and feed directly into awareness training.",
    "overview": "Most breaches start with a person being tricked. We run realistic, pre-agreed campaigns across email, SMS and phone to measure how your team responds. Results turn into targeted training, not blame.",
    "tags": [
      "Phishing",
      "Vishing",
      "Pretexting"
    ],
    "includes": [
      "Campaign planning with you: audience, scenarios, rules and timing",
      "Email phishing with lookalike domains and credential-capture pages",
      "SMS (smishing) and voice (vishing) pretext calls",
      "Optional on-site pretexting where agreed in writing",
      "Tracking of clicks, submitted details and, most importantly, reports to IT"
    ],
    "deliverables": [
      "Results by department and role",
      "Examples of which lures worked and why",
      "Recommended training plan for the groups most at risk",
      "Follow-up campaign to measure improvement"
    ],
    "idealFor": "Any organisation that uses email, especially before and after awareness training or for a compliance requirement.",
    "faq": [
      {
        "q": "Will employees be named?",
        "a": "Results are reported by team and role by default. Individual results are shared only if you request them and your policy allows it."
      },
      {
        "q": "Do you keep the passwords people type?",
        "a": "No. The landing page records that details were submitted, not the details themselves."
      }
    ],
    "related": [
      "phishing-awareness-training",
      "cyber-awareness-coaching",
      "attack-surface-management-asm"
    ],
    "metaDescription": "Phishing, vishing and social engineering simulations that measure real risk and feed into targeted security awareness training."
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
    "tagline": "Know everything you have exposed to the internet, all the time.",
    "summary": "Continuous discovery of your external assets, shadow IT and leaked credentials, with alerts when new exposure appears.",
    "overview": "Your attack surface changes every week: a new subdomain, a test server left open, a password in a public paste. ASM keeps a live inventory of what attackers can see. It alerts you when something new appears, instead of waiting for the next annual pentest.",
    "tags": [
      "Continuous",
      "Shadow IT",
      "Exposure alerts"
    ],
    "includes": [
      "Discovery of domains, subdomains, IP ranges, cloud assets and certificates",
      "Shadow IT: forgotten servers, staging sites, unmanaged SaaS",
      "Exposed services, outdated software and risky open ports",
      "Monitoring for leaked credentials and data in breach dumps and public code",
      "Analyst-triaged alerts for new or changed exposure"
    ],
    "deliverables": [
      "Baseline asset inventory and exposure report",
      "Ongoing alerts as new exposure is found",
      "Monthly exposure summary",
      "Quarterly review call"
    ],
    "idealFor": "Growing companies, multi-brand groups, businesses after an acquisition, and anyone with many development teams.",
    "faq": [
      {
        "q": "Is this one-off or ongoing?",
        "a": "Ongoing. It starts with a baseline, then monitors continuously."
      },
      {
        "q": "Will discovery affect our systems?",
        "a": "No. Discovery is passive and light. Active testing is only done on assets you confirm you own."
      }
    ],
    "related": [
      "vulnerability-assessment-penetration-testing-vapt",
      "vulnerability-exposure-management",
      "network-penetration-testing-internal-external"
    ],
    "metaDescription": "Continuous attack surface management: discover exposed assets, shadow IT and leaked credentials, with analyst-triaged alerts."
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
    "tagline": "Fix what matters first, and prove it is fixed.",
    "summary": "Ongoing scanning and risk-based prioritisation, with every fix tracked through to verification.",
    "overview": "Most teams have more vulnerabilities than time. We scan your estate on a schedule, rank findings by exploitability and business impact, and track each fix with your team until it is verified closed. You see real exposure go down month by month.",
    "tags": [
      "Risk-based",
      "Patch tracking",
      "Reporting"
    ],
    "includes": [
      "Asset inventory and scan coverage review",
      "Scheduled internal, external and authenticated scanning",
      "Prioritisation by exploitability (including known-exploited vulnerabilities) and asset criticality",
      "Remediation tracking with owners and due dates",
      "Verification scans to confirm each fix"
    ],
    "deliverables": [
      "Posture scorecard",
      "Prioritised remediation backlog",
      "Monthly report showing the trend",
      "Risk-acceptance register for items you choose not to fix"
    ],
    "idealFor": "Companies without a dedicated vulnerability management function, or teams buried in scanner output.",
    "faq": [
      {
        "q": "Which scanner do you use?",
        "a": "We work with the tools you already have, or bring our own."
      },
      {
        "q": "How is this different from VAPT?",
        "a": "VAPT is a point-in-time test. Exposure management is the ongoing work of finding and closing gaps between tests."
      }
    ],
    "related": [
      "vulnerability-assessment-penetration-testing-vapt",
      "attack-surface-management-asm",
      "infrastructure-endpoint-cloud-hardening"
    ],
    "metaDescription": "Risk-based vulnerability and exposure management: scheduled scanning, prioritisation by exploitability, fix tracking and verification."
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
    "tagline": "Secure baselines, applied and kept that way.",
    "summary": "CIS Benchmark-based hardening for servers, endpoints and cloud workloads, documented and checked for drift.",
    "overview": "Default settings are built for convenience, not security. We apply CIS-based baselines to your servers, laptops and cloud workloads. Each change is tested so business apps keep working, and documented so your team can maintain it.",
    "tags": [
      "CIS Benchmarks",
      "Servers",
      "Endpoints",
      "Cloud"
    ],
    "includes": [
      "Gap assessment against CIS Benchmarks",
      "Windows and Linux server hardening",
      "Endpoint hardening: disk encryption, local admin removal, application control, USB policy",
      "Cloud workload and image hardening",
      "Drift checks to catch settings that change back"
    ],
    "deliverables": [
      "Hardening runbook for each platform",
      "Before-and-after configuration evidence",
      "Exceptions list with the reason for each",
      "Drift report"
    ],
    "idealFor": "Teams preparing for an audit such as ISO 27001 or SOC 2, following up a pentest, or building a new environment.",
    "faq": [
      {
        "q": "Will hardening break our applications?",
        "a": "We pilot changes on a small group first and roll back anything that conflicts."
      },
      {
        "q": "Can you use our existing tools?",
        "a": "Yes, including Group Policy, Intune, Ansible and similar."
      }
    ],
    "related": [
      "vulnerability-exposure-management",
      "server-administration",
      "cloud-security"
    ],
    "metaDescription": "CIS Benchmark hardening for servers, endpoints and cloud workloads, with runbooks, configuration evidence and drift checks."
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
    "tagline": "Identity is the new perimeter. Lock it down.",
    "summary": "MFA, single sign-on, least-privilege roles, privileged access and joiner-mover-leaver processes.",
    "overview": "Stolen passwords and over-privileged accounts sit behind a large share of breaches. We review who can access what, close the gaps, and set up controls that keep access tight as people join, move and leave.",
    "tags": [
      "MFA",
      "SSO",
      "PAM",
      "Least privilege"
    ],
    "includes": [
      "Review of users, groups, service accounts and admin rights",
      "MFA rollout, including phishing-resistant methods for admins",
      "Single sign-on for key business apps",
      "Privileged access: admin tiering, just-in-time access, credential vaulting",
      "Joiner, mover and leaver process design"
    ],
    "deliverables": [
      "Access risk report",
      "IAM roadmap",
      "Configured controls with evidence",
      "Joiner-mover-leaver process document"
    ],
    "idealFor": "Organisations on Microsoft Entra ID, Active Directory, Google Workspace or Okta, and fast-growing teams.",
    "faq": [
      {
        "q": "Which identity platforms do you support?",
        "a": "Microsoft Entra ID, Active Directory, Google Workspace, Okta and others."
      },
      {
        "q": "Will MFA frustrate staff?",
        "a": "We roll out in stages, use push or passkey sign-in, and use conditional access to cut unnecessary prompts."
      }
    ],
    "related": [
      "cloud-security",
      "agentic-privilege-identity-management",
      "network-penetration-testing-internal-external"
    ],
    "metaDescription": "Identity and access management: MFA, SSO, least privilege, privileged access and joiner-mover-leaver processes."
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
    "tagline": "Guardrails that stop mistakes before they become breaches.",
    "summary": "Secure landing zones, posture management, logging and guardrails across AWS, Azure and GCP.",
    "overview": "Cloud moves fast, and one click can expose data. We set up the foundations, from account structure and guardrails to logging and posture monitoring. Your teams can build quickly without opening security holes.",
    "tags": [
      "CSPM",
      "Guardrails",
      "Logging"
    ],
    "includes": [
      "Landing zone and account structure review or design",
      "Preventive guardrails such as AWS SCPs, Azure Policy and GCP organisation policies",
      "Cloud security posture management (CSPM) setup and tuning",
      "Central logging and alerting for key cloud events",
      "Standards for secrets, keys and encryption"
    ],
    "deliverables": [
      "Cloud security baseline",
      "Guardrail and policy configuration",
      "Posture dashboard",
      "Monthly report"
    ],
    "idealFor": "Teams with a growing cloud footprint, or those following up a cloud assessment.",
    "faq": [
      {
        "q": "How is this different from the Cloud & Container Assessment?",
        "a": "The assessment (Red Team) finds problems. Cloud Security (Blue Team) builds and runs the controls that prevent them."
      },
      {
        "q": "Do you need admin access?",
        "a": "We work under your change control, with least-privilege roles."
      }
    ],
    "related": [
      "cloud-container-security-assessments",
      "identity-access-management-iam",
      "infrastructure-endpoint-cloud-hardening"
    ],
    "metaDescription": "Cloud security for AWS, Azure and GCP: landing zones, guardrails, posture management, logging and encryption standards."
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
    "tagline": "Segment it, see it, and stop lateral movement.",
    "summary": "Segmentation, secure remote access, IDS/IPS and traffic visibility.",
    "overview": "On a flat network, one compromised laptop can reach everything. We split your network into zones, secure remote access, and add visibility so suspicious traffic is seen and stopped.",
    "tags": [
      "Segmentation",
      "IDS / IPS",
      "Remote access"
    ],
    "includes": [
      "Network architecture and segmentation review",
      "Zone and firewall policy design for users, servers, IoT and guests",
      "Secure remote access: VPN or zero-trust network access",
      "IDS/IPS deployment and tuning",
      "Traffic visibility and log forwarding to your SIEM"
    ],
    "deliverables": [
      "Segmentation plan and network diagrams",
      "Firewall rule recommendations",
      "Tuned IDS/IPS configuration",
      "Validation results showing the zones hold"
    ],
    "idealFor": "Offices with mixed devices, multi-site businesses, and teams following up an internal pentest.",
    "faq": [
      {
        "q": "Do you need a particular firewall vendor?",
        "a": "No. We are vendor-neutral and work with what you have."
      },
      {
        "q": "Will this cause downtime?",
        "a": "Changes go into agreed maintenance windows, each with a rollback plan."
      }
    ],
    "related": [
      "network-design",
      "firewall-configuration",
      "network-penetration-testing-internal-external"
    ],
    "metaDescription": "Network security: segmentation, secure remote access, IDS/IPS and traffic visibility, vendor-neutral."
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
    "tagline": "Check every prompt and response, and stop the bad ones.",
    "summary": "Real-time filtering of prompts and outputs, data-leakage prevention, and alerts on unusual AI behaviour.",
    "overview": "Testing before launch is not enough, because new attacks appear constantly. We deploy runtime guardrails between users and your models. They inspect prompts and responses, block injection attempts and sensitive data, and alert your team when an agent behaves unusually.",
    "tags": [
      "Prompt filtering",
      "Data leakage",
      "Behaviour alerts"
    ],
    "includes": [
      "Input filtering for prompt injection and jailbreak attempts",
      "Output filtering for sensitive data, secrets and policy violations",
      "Redaction of personal and confidential data",
      "Behaviour baselines and alerts on anomalies such as unusual tool calls or volume spikes",
      "Logging of AI interactions to your SIEM for investigation"
    ],
    "deliverables": [
      "Guardrails configured for your use cases",
      "Policy rule set you can review and change",
      "Alert response playbooks",
      "Monthly tuning report"
    ],
    "idealFor": "Production chatbots, copilots and agents, especially customer-facing ones or those with access to internal data.",
    "faq": [
      {
        "q": "Will guardrails slow down responses?",
        "a": "They add some latency. We tune which checks run to fit your latency budget."
      },
      {
        "q": "Which platforms does this work with?",
        "a": "Hosted model APIs and self-hosted models, through a gateway or an SDK integration."
      }
    ],
    "related": [
      "ai-llm-security-assessments",
      "agentic-privilege-identity-management",
      "enterprise-ai-saas-security"
    ],
    "metaDescription": "Runtime AI guardrails: prompt injection filtering, data-leakage prevention and anomaly alerts for LLM apps and AI agents."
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
