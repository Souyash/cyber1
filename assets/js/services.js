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
    "tagline": "Let your staff use AI without leaking company data.",
    "summary": "Discover shadow AI, then set data controls and a usage policy for tools like ChatGPT, Copilot and Gemini.",
    "overview": "Your staff are already pasting work into AI tools, approved or not. We find which AI tools are in use and set clear rules on what data can go where. Then we add technical controls so the productivity gain does not come with a data leak.",
    "tags": [
      "Shadow AI",
      "Data controls",
      "Usage policy"
    ],
    "includes": [
      "Shadow AI discovery across browsers, SaaS and network traffic",
      "Risk review of each AI tool in use: data retention, training on inputs, access",
      "AI acceptable-use policy written for your business",
      "Data loss prevention rules for AI tools",
      "Secure configuration of approved tools, such as Microsoft 365 Copilot permissions"
    ],
    "deliverables": [
      "AI usage inventory",
      "Approved-tool list with a risk rating for each",
      "AI usage policy",
      "DLP and configuration changes, plus a short staff briefing"
    ],
    "idealFor": "Any company where staff use AI tools at work.",
    "faq": [
      {
        "q": "Should we just block AI tools?",
        "a": "Blocking usually pushes use onto personal phones and laptops. Approving safe tools with controls works better."
      },
      {
        "q": "Can Copilot expose files people should not see?",
        "a": "It can surface anything a user already has access to. We review permissions so each person only sees what they should."
      }
    ],
    "related": [
      "runtime-ai-guardrails-anomaly-detection",
      "cyber-awareness-coaching",
      "identity-access-management-iam"
    ],
    "metaDescription": "Enterprise AI security: shadow AI discovery, AI usage policy, DLP and secure configuration of ChatGPT, Copilot and Gemini."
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
    "tagline": "Give AI agents only the access they need, and record everything they do.",
    "summary": "Least-privilege access, human approvals and full audit trails for AI agents and the tools they use.",
    "overview": "AI agents act with real credentials: they read email, query databases and call APIs. We treat each agent as an identity. We scope its permissions tightly, require human approval for risky actions, and log every action it takes.",
    "tags": [
      "Least privilege",
      "Approvals",
      "Audit trail"
    ],
    "includes": [
      "Inventory of agents, their tools and the credentials they use",
      "A separate identity and short-lived credentials for each agent",
      "Least-privilege permissions for tools and data",
      "Human approval for high-impact actions such as payments, deletions or external emails",
      "Audit trail of agent decisions and tool calls"
    ],
    "deliverables": [
      "Agent access map",
      "Permission model and policies",
      "Approval workflows",
      "Audit logging configuration"
    ],
    "idealFor": "Teams deploying agents that connect to business systems through MCP servers, plugins or API integrations.",
    "faq": [
      {
        "q": "Does this work with MCP?",
        "a": "Yes. We scope each MCP server\u2019s tools and credentials per agent."
      },
      {
        "q": "Will approvals slow our agents down?",
        "a": "Only high-impact actions need approval. Routine, low-risk actions run without waiting."
      }
    ],
    "related": [
      "runtime-ai-guardrails-anomaly-detection",
      "identity-access-management-iam",
      "build-your-own-ai-agent"
    ],
    "metaDescription": "Agentic AI access control: per-agent identities, least privilege, human approvals and audit trails for AI agents and MCP tools."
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
    "tagline": "A full security review of your AI, from data to deployment.",
    "summary": "A review of the models, data pipelines and integrations across your AI stack.",
    "overview": "An AI system is more than a model. Training data, vector databases, pipelines, APIs and third-party plugins all add risk. We review the whole stack, map where data flows and who can touch it, and give you a prioritised plan to close the gaps.",
    "tags": [
      "Models",
      "Pipelines",
      "Integrations"
    ],
    "includes": [
      "Architecture and data-flow review of your AI systems",
      "Model and package supply chain: open-source models, libraries, model files",
      "Data pipelines, vector databases and RAG sources",
      "Integrations, API keys and third-party plugins",
      "Mapping to frameworks such as the OWASP Top 10 for LLM Applications, NIST AI RMF and ISO/IEC 42001"
    ],
    "deliverables": [
      "AI risk register",
      "Architecture diagram with risk hotspots marked",
      "Prioritised remediation roadmap",
      "Executive briefing"
    ],
    "idealFor": "Organisations with several AI projects, teams before a major launch, and anyone who needs to show customers or a board that their AI is under control.",
    "faq": [
      {
        "q": "How is this different from the AI & LLM Security Assessment?",
        "a": "This reviews the design and configuration of the whole stack. The Red Team assessment actively attacks your running apps. Many clients do both."
      },
      {
        "q": "Do you need copies of our training data?",
        "a": "No. We work from documentation, architecture and read-only access."
      }
    ],
    "related": [
      "ai-llm-security-assessments",
      "runtime-ai-guardrails-anomaly-detection",
      "self-hosted-llm-deployment"
    ],
    "metaDescription": "AI stack security assessment: models, data pipelines, vector databases and integrations reviewed against OWASP LLM Top 10 and NIST AI RMF."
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
    "tagline": "Custom AI agents that do real work, with guardrails built in.",
    "summary": "Custom agents and workflows designed around your processes and secured from day one.",
    "overview": "We design and build AI agents that take on specific work: triaging tickets, drafting reports, researching, updating systems. Every agent ships with scoped permissions, approvals for risky actions and logging. Our team also attacks AI agents, so we build them knowing how they break.",
    "tags": [
      "Custom agents",
      "Workflows",
      "Guardrails"
    ],
    "includes": [
      "Use-case workshop to pick tasks with clear value",
      "Agent design: tools, data sources, decision points and human checkpoints",
      "Build and integration with your systems through APIs, databases, SaaS or MCP",
      "Guardrails, scoped credentials and audit logging",
      "Testing against prompt injection and misuse before launch"
    ],
    "deliverables": [
      "Working agent in your environment",
      "Documentation and runbook",
      "Security test results",
      "Handover training for your team"
    ],
    "idealFor": "Teams with repetitive, rules-heavy work in support, operations, finance or security operations.",
    "faq": [
      {
        "q": "Which AI model will you use?",
        "a": "We choose by task, cost and your data rules. It can be a hosted model or a self-hosted one."
      },
      {
        "q": "Who owns the agent and its code?",
        "a": "You do. Upon final payment, full ownership of the custom agent code and workflows transfers to you."
      }
    ],
    "related": [
      "ai-powered-automation",
      "agentic-privilege-identity-management",
      "self-hosted-llm-deployment"
    ],
    "metaDescription": "Custom AI agent development: agents built around your workflows, with scoped permissions, approvals, logging and security testing."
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
    "tagline": "Private AI that keeps your data inside your walls.",
    "summary": "Open-weight LLMs deployed on-premise or in your private cloud, so you keep full control of your data.",
    "overview": "Some data cannot go to a public AI service. We deploy open-weight models on your hardware or private cloud, sized to your workload. Your teams get a chat interface or API with access control and logging.",
    "tags": [
      "On-premise",
      "Private cloud",
      "Data privacy"
    ],
    "includes": [
      "Model selection by task, language, quality and hardware budget",
      "Server and GPU sizing, then deployment on-premise or in a private cloud",
      "Serving stack with an OpenAI-compatible API",
      "Access control, single sign-on, usage logging and rate limits",
      "Optional search over your internal documents (RAG)"
    ],
    "deliverables": [
      "Running LLM service",
      "Admin and user documentation",
      "Security configuration evidence",
      "Performance results on your own sample tasks"
    ],
    "idealFor": "Regulated industries, companies with sensitive IP, and anyone with data residency requirements.",
    "faq": [
      {
        "q": "Is a self-hosted model as good as the big public ones?",
        "a": "Often good enough for focused tasks. We test candidate models on your real tasks before you commit to hardware."
      },
      {
        "q": "What hardware do we need?",
        "a": "It depends on model size and number of users. We size it during scoping."
      }
    ],
    "related": [
      "build-your-own-ai-agent",
      "custom-ai-enabled-applications",
      "ai-stack-security-assessment"
    ],
    "metaDescription": "Self-hosted LLM deployment on-premise or in private cloud: model selection, GPU sizing, secure API, SSO and logging."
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
    "tagline": "AI features built around a real use case, not a demo.",
    "summary": "Internal tools and customer-facing apps with AI built in, each scoped to a clear use case.",
    "overview": "We build applications where AI solves a specific problem: searching your documents, summarising long reports, drafting replies, pulling data out of forms. We start from the use case and the data, then design the app with security and privacy built in.",
    "tags": [
      "Internal tools",
      "Customer apps",
      "Use-case led"
    ],
    "includes": [
      "Use-case discovery and success criteria",
      "User experience and application design",
      "Development of web apps, internal tools, or AI features inside your existing product",
      "Secure data handling, authentication and access control",
      "Testing for accuracy, misuse and security before launch"
    ],
    "deliverables": [
      "Deployed application",
      "Source code and documentation",
      "Security test report",
      "Handover and support plan"
    ],
    "idealFor": "Businesses with a clear problem to solve, and product teams adding AI features.",
    "faq": [
      {
        "q": "How do projects usually start?",
        "a": "With a small first version you can try on real work, then we extend it."
      },
      {
        "q": "Will our data be used to train AI models?",
        "a": "We configure providers to exclude your data from training where they allow it, or use a self-hosted model."
      }
    ],
    "related": [
      "self-hosted-llm-deployment",
      "ai-powered-automation",
      "ai-llm-security-assessments"
    ],
    "metaDescription": "Custom AI-enabled applications: internal tools and customer apps with AI features, built with security and privacy from the start."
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
    "tagline": "Automate the busywork, and keep people in charge.",
    "summary": "AI-driven process automation and integrations, with human oversight where it matters.",
    "overview": "Many processes are a mix of reading, deciding and updating systems. We automate them with AI and workflow tools, connect your apps, and add human review at the steps where a mistake would be costly.",
    "tags": [
      "Process automation",
      "Integrations",
      "Oversight"
    ],
    "includes": [
      "Process mapping to find automation candidates and their value",
      "Workflow build with integrations: email, CRM, ticketing, spreadsheets, APIs",
      "AI steps for sorting, data extraction, summarising and drafting",
      "Human approval steps and exception handling",
      "Monitoring, logging and error alerts"
    ],
    "deliverables": [
      "Running automations",
      "Process documentation",
      "Run log or dashboard",
      "Handover to your team"
    ],
    "idealFor": "Operations, finance, HR and support teams with high-volume, repetitive tasks.",
    "faq": [
      {
        "q": "Which automation tools do you use?",
        "a": "The platforms you already have, or we recommend one, such as n8n, Power Automate, Zapier or custom code."
      },
      {
        "q": "What if the AI gets something wrong?",
        "a": "Low-confidence results go to a person, and high-impact steps always need approval."
      }
    ],
    "related": [
      "build-your-own-ai-agent",
      "custom-ai-enabled-applications",
      "agentic-privilege-identity-management"
    ],
    "metaDescription": "AI-powered process automation: workflows and integrations with AI steps, human approvals and monitoring."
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
    "tagline": "Security planned in from the first diagram.",
    "summary": "Zero-trust-aligned reference architectures, threat models and control maps.",
    "overview": "Adding security after a build is expensive. We design your target architecture with it built in: where trust boundaries sit, which controls protect each zone, and how identity, network and data protection fit together. You get one blueprint that engineers and auditors can both work from.",
    "tags": [
      "Zero trust",
      "Threat modelling",
      "Control mapping"
    ],
    "includes": [
      "Current-state review and business requirements",
      "Threat modelling of key systems and data flows",
      "Zero-trust-aligned reference architecture",
      "Control mapping to frameworks such as ISO 27001, NIST CSF or CIS Controls",
      "Vendor-neutral technology recommendations"
    ],
    "deliverables": [
      "Current and target architecture diagrams",
      "Threat model",
      "Control map",
      "Phased implementation roadmap"
    ],
    "idealFor": "New builds, cloud migrations, mergers and fast-scaling companies.",
    "faq": [
      {
        "q": "Is zero trust a product we have to buy?",
        "a": "No. It is a design approach, and we apply it using the tools you already have where possible."
      },
      {
        "q": "Do you also implement the design?",
        "a": "Yes, through our Build & Manage services, or we hand it to your team with full documentation."
      }
    ],
    "related": [
      "network-design",
      "cloud-security",
      "identity-access-management-iam"
    ],
    "metaDescription": "Security architecture design: zero-trust reference architectures, threat models and control maps aligned to ISO 27001 and NIST CSF."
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
    "tagline": "Networks built in zones, not one flat floor.",
    "summary": "Segmented LAN, WAN and SD-WAN designs with security zones, redundancy and management networks.",
    "overview": "Good network design stops one compromised device from reaching everything, and keeps the business running when a link fails. We design LAN, WAN and SD-WAN with security zones, redundancy and a separate management network from the start.",
    "tags": [
      "Segmentation",
      "LAN / WAN",
      "SD-WAN"
    ],
    "includes": [
      "Requirements: sites, users, applications and growth",
      "LAN design with VLANs and security zones",
      "WAN and SD-WAN design for branch and cloud connectivity",
      "Redundancy and failover design",
      "Out-of-band management network and IP addressing plan"
    ],
    "deliverables": [
      "High-level and low-level design documents",
      "Network diagrams",
      "IP and VLAN plan",
      "Bill of materials for your chosen vendor"
    ],
    "idealFor": "New offices, expansions, network refreshes and multi-site businesses.",
    "faq": [
      {
        "q": "Do you sell hardware?",
        "a": "No. We are vendor-neutral and recommend what fits your needs and budget."
      },
      {
        "q": "Can you design around our existing equipment?",
        "a": "Yes. We reuse what is sound and flag what needs replacing."
      }
    ],
    "related": [
      "network-security",
      "firewall-configuration",
      "datacentre-design"
    ],
    "metaDescription": "Secure network design for LAN, WAN and SD-WAN: segmentation, security zones, redundancy and out-of-band management."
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
    "tagline": "Physical and logical security for the room your business runs on.",
    "summary": "Rack, power and cooling-aware layouts with physical security, redundancy and isolated out-of-band management.",
    "overview": "In a server room or a full datacentre, layout and physical controls matter as much as firewalls. We design rack layouts, power and cooling, physical access control and isolated management networks. Redundancy is matched to how much downtime you can afford.",
    "tags": [
      "Physical security",
      "Redundancy",
      "OOB management"
    ],
    "includes": [
      "Requirements and capacity planning",
      "Rack layout, cabling standards and labelling",
      "Power and cooling design with redundancy",
      "Physical security: access control, CCTV and zoning",
      "Isolated out-of-band management design"
    ],
    "deliverables": [
      "Layout drawings",
      "Power and cooling plan",
      "Physical security plan",
      "Build and acceptance checklist"
    ],
    "idealFor": "New server rooms, relocations, consolidations and colocation fit-outs.",
    "faq": [
      {
        "q": "We only have a small server room. Is this for us?",
        "a": "Yes. The design is scoped to the size of the room."
      },
      {
        "q": "Do you work with our electrical and civil contractors?",
        "a": "Yes. We write the specifications and review their work against them."
      }
    ],
    "related": [
      "network-design",
      "security-architecture-design",
      "server-administration"
    ],
    "metaDescription": "Secure datacentre and server room design: rack layout, power and cooling, physical security, redundancy and out-of-band management."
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
    "tagline": "Every rule has a reason, and nothing is open by accident.",
    "summary": "Policy design, rule-base clean-up and reviews for next-generation firewalls, with change control.",
    "overview": "Firewall rule bases grow for years until nobody knows why half the rules exist. We design clean policies, remove unused and risky rules, and set up change control so the rule base stays tidy.",
    "tags": [
      "NGFW",
      "Rule review",
      "Change control"
    ],
    "includes": [
      "Rule-base review: unused, shadowed, over-permissive and any-any rules",
      "Policy design by zone and application",
      "Next-generation features: application control, IPS, URL filtering, and TLS inspection where appropriate",
      "VPN and remote access configuration",
      "Change-control process and rule documentation"
    ],
    "deliverables": [
      "Rule review report",
      "Staged clean-up change plan",
      "Updated configuration with documentation",
      "Optional periodic rule review"
    ],
    "idealFor": "Old rule bases, upcoming audits, and migrations between firewall vendors.",
    "faq": [
      {
        "q": "Which firewalls do you work with?",
        "a": "We are vendor-neutral and support major next-generation firewalls including Palo Alto Networks, Fortinet, Check Point, Cisco, and pfSense/OPNsense."
      },
      {
        "q": "Will the clean-up break anything?",
        "a": "We confirm from logs that a rule is unused before removing it, work in stages, and keep a rollback plan."
      }
    ],
    "related": [
      "network-security",
      "network-design",
      "network-penetration-testing-internal-external"
    ],
    "metaDescription": "Firewall configuration and rule-base clean-up for next-generation firewalls: policy design, reviews, VPN and change control."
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
    "tagline": "Servers that are patched, backed up and hardened, every month.",
    "summary": "Windows and Linux builds, patching, monitoring and backups, managed to a hardened baseline.",
    "overview": "Unpatched, unmonitored servers are one of the most common ways in. We build and run your Windows and Linux servers to a hardened baseline. We keep them patched, watch them, and make sure backups actually restore.",
    "tags": [
      "Windows",
      "Linux",
      "Patching",
      "Backups"
    ],
    "includes": [
      "Server builds from hardened templates",
      "Monthly patching with testing and rollback",
      "Health and security monitoring with alerts",
      "Backup setup and regular restore tests",
      "Account, access and log management"
    ],
    "deliverables": [
      "Server inventory and baseline documentation",
      "Monthly patch and health report",
      "Restore test results",
      "Runbooks for common tasks"
    ],
    "idealFor": "Small and mid-sized businesses without a sysadmin, and teams that want to hand off routine operations.",
    "faq": [
      {
        "q": "One-off or ongoing?",
        "a": "Either: a one-off build or clean-up, or ongoing monthly management."
      },
      {
        "q": "Can you manage servers remotely?",
        "a": "Yes, through secure remote access that you control and can revoke."
      }
    ],
    "related": [
      "infrastructure-endpoint-cloud-hardening",
      "vulnerability-exposure-management",
      "firewall-configuration"
    ],
    "metaDescription": "Managed Windows and Linux server administration: hardened builds, monthly patching, monitoring and tested backups."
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
    "tagline": "A safe home network and protected devices for everyone in the house.",
    "summary": "Router, Wi-Fi and every family device secured by a specialist, with parental and privacy settings set up properly.",
    "overview": "Most homes run on a router nobody has touched since it was installed, shared passwords, and children\u2019s devices with no protection. A TrapsDetect specialist secures your home network and every device on it, on-site or remotely. We also show your family the few habits that matter most.",
    "tags": [],
    "includes": [
      "Router lockdown: new admin password, firmware update, strong Wi-Fi encryption, remote admin turned off",
      "Separate Wi-Fi for guests and smart devices such as TVs and cameras",
      "Safe DNS to block known malicious and adult sites",
      "Antivirus and anti-malware installed and checked on laptops and phones",
      "Device hardening: updates, screen locks, encryption and backups",
      "Parental controls and privacy settings on children\u2019s devices and apps"
    ],
    "deliverables": [
      "Home security check-up report",
      "List of every device secured",
      "Simple family safety guide"
    ],
    "idealFor": "Families, people working from home, and anyone setting up devices for elderly parents.",
    "faq": [
      {
        "q": "On-site or remote?",
        "a": "Both. Most setup can be done remotely; on-site visits are available across major Indian cities."
      },
      {
        "q": "How many devices are covered?",
        "a": "Up to 10 devices are included by default; more can be added as needed."
      },
      {
        "q": "Will you see my photos or messages?",
        "a": "No. We change settings only and do not open personal files, messages or photos."
      }
    ],
    "related": [
      "shield-office",
      "spyware-breach-remediation",
      "cyber-awareness-coaching"
    ],
    "metaDescription": "Home cybersecurity: router and Wi-Fi lockdown, antivirus, device hardening and parental controls, set up by a specialist."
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
    "tagline": "Security for small teams that don\u2019t have an IT department.",
    "summary": "Secure office router and Wi-Fi, protected staff devices, and a scam-awareness session for your team.",
    "overview": "Small offices are attacked for the same reasons big companies are: money, data and access. The difference is that nobody is there to stop it. Shield Office sets up the basics properly: a secure network, protected staff devices, and training so your team spots scams.",
    "tags": [],
    "includes": [
      "Office router, firewall and Wi-Fi security, with separate staff and guest networks",
      "Device hardening and setup for staff laptops and phones",
      "Antivirus and anti-malware on every device",
      "Email account protection with multi-factor sign-in",
      "Staff awareness session from TrapsDetect Academy"
    ],
    "deliverables": [
      "Office security report",
      "Device inventory",
      "Staff session and checklist",
      "Recommended next steps as you grow"
    ],
    "idealFor": "Small offices, clinics, accounting and law practices, retail stores and studios.",
    "faq": [
      {
        "q": "Do we need to buy new equipment?",
        "a": "Usually not. We secure what you have and only suggest replacing devices that no longer get security updates."
      },
      {
        "q": "Is there ongoing support?",
        "a": "Yes\u2014you can add an optional monthly check-in and priority helpdesk."
      }
    ],
    "related": [
      "shield-home",
      "phishing-awareness-training",
      "network-security"
    ],
    "metaDescription": "Small office cybersecurity: secure router and Wi-Fi, protected staff devices, antivirus and staff scam-awareness training."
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
    "tagline": "Discreet protection for the people attackers most want to impersonate.",
    "summary": "Reduced public exposure, hardened personal devices, identity monitoring and priority response for leaders.",
    "overview": "Executives, founders and public figures are targeted personally: fake messages in their name, targeted phishing, leaked personal details. Shield Executive reduces what attackers can find about you and hardens your personal devices and accounts. You also get a priority line when something goes wrong.",
    "tags": [],
    "includes": [
      "Review of your public exposure: personal details, family and travel information online",
      "Personal device hardening for phones, laptops and tablets",
      "Account security for email, banking, social and messaging: multi-factor sign-in, passkeys, recovery options",
      "Identity theft and dark web monitoring for your emails, phone numbers and personal data",
      "Impersonation monitoring and takedown support",
      "Priority breach response"
    ],
    "deliverables": [
      "Confidential exposure report",
      "Secured devices and accounts",
      "Monitoring alerts when your data appears in a leak",
      "A named contact for priority response"
    ],
    "idealFor": "CXOs, founders, board members, public figures, and their families.",
    "faq": [
      {
        "q": "How is confidentiality handled?",
        "a": "We can work under NDA, and access is limited to the specialists on your engagement."
      },
      {
        "q": "Can my family be covered?",
        "a": "Yes. Spouses and children can be added to the plan."
      }
    ],
    "related": [
      "shield-creator",
      "spyware-breach-remediation",
      "identity-access-management-iam"
    ],
    "metaDescription": "Executive cybersecurity: reduce public exposure, harden personal devices, monitor identity leaks and get priority breach response."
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
    "tagline": "Keep your channels, audience and income safe from takeover and impersonation.",
    "summary": "Locked-down creator accounts, leak and impersonation monitoring, and safety coaching for you and your team.",
    "overview": "For a creator, the account is the business. Fake sponsorship emails, SIM swaps and session-stealing malware can wipe out years of work overnight. Impersonators also scam your audience in your name. Shield Creator locks down your accounts, watches for leaks and fakes, and helps you respond fast.",
    "tags": [],
    "includes": [
      "Account protection for YouTube, Instagram, X, Facebook and other platforms: multi-factor sign-in, passkeys, recovery options, login alerts",
      "Review of who on your team can log in, with shared passwords removed",
      "Identity theft and dark web monitoring",
      "Impersonation response: reporting fake accounts and scam pages",
      "Device check for session-stealing malware",
      "Creator safety coaching from TrapsDetect Academy: fake brand deals, doxxing and safe sharing"
    ],
    "deliverables": [
      "Secured accounts checklist",
      "Map of who can access each account",
      "Monitoring alerts",
      "\u201cIf your channel is hacked\u201d response plan"
    ],
    "idealFor": "YouTubers, influencers, streamers, podcasters, and the managers and editors who work with them.",
    "faq": [
      {
        "q": "My channel is already hacked. Can you help?",
        "a": "Yes. See Spyware & Breach Remediation, or reach out immediately via our contact form or contact@trapsdetect.com."
      },
      {
        "q": "Can you guarantee recovery of a hacked account?",
        "a": "No one can, because the final decision is the platform\u2019s. We guide you through the recovery process and secure the account once it is back."
      }
    ],
    "related": [
      "shield-executive",
      "spyware-breach-remediation",
      "cyber-awareness-coaching"
    ],
    "metaDescription": "Creator account security: protect YouTube, Instagram and other channels from takeover, monitor leaks and respond to impersonation."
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
    "tagline": "Practical security habits for your team, your family or your audience.",
    "summary": "Engaging sessions on scams, phishing, passwords and safe habits, tailored to your team, family or audience.",
    "overview": "Most security advice is either too technical or too scary to stick. Our sessions use scams people actually receive, such as fake delivery texts, payment and UPI frauds and account takeovers. Everyone leaves with simple habits they can follow, and each session is tailored to its audience.",
    "tags": [
      "Staff",
      "Families",
      "Creators"
    ],
    "includes": [
      "Short call before the session to tailor examples to your audience",
      "Live session, on-site or virtual, of about 60\u201390 minutes",
      "Topics: scam messages, passwords and password managers, multi-factor sign-in, safe browsing and downloads, social media privacy, what to do if hacked",
      "Live demonstrations of real attack techniques",
      "Q&A, with optional one-to-one coaching"
    ],
    "deliverables": [
      "Slides and a one-page safety checklist",
      "Attendance record for compliance",
      "Optional short quiz to check understanding"
    ],
    "idealFor": "Companies, schools and colleges, housing societies, families and creator teams.",
    "faq": [
      {
        "q": "Which languages do you teach in?",
        "a": "English and Hindi."
      },
      {
        "q": "What group sizes do you take?",
        "a": "Anything from one-to-one coaching to large groups."
      }
    ],
    "related": [
      "phishing-awareness-training",
      "social-engineering-phishing-simulations",
      "shield-home"
    ],
    "metaDescription": "Cyber awareness training and coaching on scams, phishing, passwords and safe habits for staff, families, students and creators."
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
    "tagline": "Spot the lookalike, the urgency and the trap before you click.",
    "summary": "Training to recognise email, SMS and voice scams, built on real examples and hands-on practice.",
    "overview": "Phishing works because it looks normal. This training teaches staff the warning signs, such as lookalike domains, fake urgency and credential traps, across email, SMS and phone calls. Pair it with our phishing simulations to measure progress.",
    "tags": [
      "Email",
      "SMS",
      "Voice scams"
    ],
    "includes": [
      "How a phishing attack works, shown with real examples",
      "Email, SMS (smishing), voice (vishing) and QR-code scams",
      "Fake invoices, payment-detail changes and boss impersonation",
      "Hands-on \u201cspot the phish\u201d exercise",
      "A clear reporting process: what to do and who to tell"
    ],
    "deliverables": [
      "Live or virtual training session",
      "Quick-reference card for every attendee",
      "Template reporting process for your company",
      "Optional before-and-after phishing simulation"
    ],
    "idealFor": "All staff, especially finance, HR, customer support and executive assistants.",
    "faq": [
      {
        "q": "One-off or recurring?",
        "a": "Both are possible. Short, regular refreshers stick better than one long annual session."
      },
      {
        "q": "How do we know it worked?",
        "a": "Run a phishing simulation before and after, and compare click and report rates."
      }
    ],
    "related": [
      "social-engineering-phishing-simulations",
      "cyber-awareness-coaching",
      "shield-office"
    ],
    "metaDescription": "Phishing awareness training: spot email, SMS, voice and QR scams with real examples, hands-on practice and a clear reporting process."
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
    "tagline": "Hacked, spied on or locked out? We help you take back control.",
    "summary": "Find and remove spyware, recover hijacked accounts, and lock everything down after a breach.",
    "overview": "If your phone acts strangely, someone has taken over an account, or your details have leaked, act quickly. We check devices for spyware and stalkerware, help recover hijacked accounts, and contain the damage. Then we close the gap that let the attacker in.",
    "tags": [
      "Compromise triage",
      "Account recovery",
      "Device cleanup"
    ],
    "includes": [
      "Triage call to understand what happened and stop further damage",
      "Checks for spyware, stalkerware and malware on phones and laptops",
      "Account recovery support for email, social, messaging and banking",
      "Password, multi-factor and recovery-option reset across linked accounts",
      "Finding how the attacker got in, and fixing it",
      "Guidance on reporting to the platform, your bank or the police (in India: cybercrime.gov.in or helpline 1930)"
    ],
    "deliverables": [
      "Short incident summary",
      "List of cleaned devices and secured accounts",
      "Prevention checklist so it does not happen again"
    ],
    "idealFor": "Individuals, families, creators and small businesses dealing with a hack right now.",
    "faq": [
      {
        "q": "How fast can you respond?",
        "a": "Urgent cases are prioritized immediately\u2014submit our contact form marked urgent or email contact@trapsdetect.com."
      },
      {
        "q": "I think someone close to me installed spyware. What should I do?",
        "a": "Removing it may alert that person. Talk to us first so we can help you plan a safe approach."
      }
    ],
    "related": [
      "shield-home",
      "shield-creator",
      "shield-executive"
    ],
    "metaDescription": "Spyware removal and breach recovery: device checks, hijacked account recovery and lockdown after a hack."
  }
};
