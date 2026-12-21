/**
 * Structured portfolio content for Joyce Anita Johnson
 * AI Governance, Risk & Compliance Practitioner Portfolio (https://joieux.github.io/)
 * Strictly grounded in verified credentials, experience, and Joyce-created Governance & AI work.
 */
window.PORTFOLIO_DATA = {
  caseStudies: [
    {
      id: "graic",
      index: "01",
      title: "GRaiC: AI Governance Workbench",
      subtitle: "Multi-Framework Control Crosswalk & AI Governance Assessment Platform",
      status: "Live Demo on Walkthrough",
      role: "Creator & AI Governance Architect",
      summary:
        "Multi-framework control-crosswalk and AI-governance assessment platform spanning 12 governance frameworks alongside a 1,617-entry MIT AI Risk Repository corpus, paired with a citation-grounded governance assistant.",
      metrics: [
        { label: "Frameworks Spanned", value: "12" },
        { label: "MIT AI Risk Corpus", value: "1,617 Entries" },
        { label: "Report Exports", value: "DOCX · MD · CSV" },
        { label: "Demo Access", value: "Live Walkthrough" }
      ],
      frameworks: [
        "AIUC-1",
        "NIST AI RMF",
        "ISO/IEC 42001",
        "EU AI Act",
        "MITRE ATLAS",
        "OWASP LLM Top 10",
        "OWASP Agentic Top 10",
        "OWASP AIVSS",
        "CSA AICM",
        "Cisco AI Security Framework",
        "IBM AI Risk Atlas",
        "NYC LL144",
        "MIT AI Risk Repository"
      ],
      liveUrl: null,
      liveLabel: null,
      repoVisibility: "Private repository · Live demo available on walkthrough",
      sections: {
        problem:
          "AI governance teams and GRC practitioners spend weeks manually reconciling overlapping requirements across rapidly evolving standards (such as the EU AI Act, NIST AI RMF, ISO/IEC 42001, OWASP, and MITRE ATLAS) while assembling audit-ready assessment packets for leadership review.",
        approach: [
          "Designed a modular governance workbench uniting framework browsing, cross-framework control analysis, assessment tracking, and audit-ready export workflows in one operating environment.",
          "Combined exact control lookup with semantic retrieval so governance guidance remains anchored directly to primary framework clauses and the 1,617-entry MIT AI Risk Repository.",
          "Implemented workspace-scoped role-based access control (RBAC) and session isolation to keep governance reviews, risk registers, and assessment evidence cleanly separated across teams."
        ],
        controlsAndDeliverables: [
          "Focused framework browser organizing 12 AI governance and security frameworks by control domain for structured review.",
          "Crosswalk Matrix comparing control relationships across frameworks, combining curated mappings with semantic alignment, plus one-to-all framework scanning.",
          "End-to-end assessment lifecycle module tracking risks, findings, and report snapshots with one-click exports to Markdown, DOCX, and CSV.",
          "Citation-grounded GRaiC Chat delivering plain-English governance guidance with explicit citations to underlying controls and MIT AI Risk Repository entries."
        ],
        outcome:
          "Converts multi-framework control harmonization and AI governance reporting from manual spreadsheet reconciliation into an interactive, citation-backed governance workbench."
      }
    },
    {
      id: "meridian",
      index: "02",
      title: "Meridian Financial Services: Automated Loan Underwriting Assessment",
      subtitle: "High-Risk AI Credit Decisioning Governance, FRIA & Vendor Risk Review",
      status: "Executive Case Study",
      role: "AI Governance Lead",
      summary:
        "End-to-end high-risk AI governance assessment evaluating a 94%-automated third-party small-business credit decisioning engine across the EU AI Act, NIST AI RMF, and ISO/IEC 42001.",
      metrics: [
        { label: "Automated Decisions", value: "94% (6% Human)" },
        { label: "Governance Artifacts", value: "14 Deliverables" },
        { label: "Executive Decision", value: "Conditional Hold" },
        { label: "Remediation Gates", value: "7 Mandatory" }
      ],
      frameworks: [
        "EU AI Act (Annex III / FRIA)",
        "NIST AI RMF",
        "ISO/IEC 42001",
        "IBM AI Risk Database",
        "MIT AI Risk Repository"
      ],
      liveUrl: null,
      liveLabel: null,
      repoVisibility: "Private portfolio repository · Walkthrough available on request",
      sections: {
        problem:
          "Meridian Financial Services needed a production deployment decision for CrediSure Credit Decision Engine v2.3, a third-party small-business loan underwriting AI routing 94% of applications to automated approvals or denials and leaving only 6% for human underwriters. Deploying without verified fairness, explainability, and meaningful human oversight created severe regulatory and fundamental-rights exposure.",
        approach: [
          "Conducted a comprehensive multi-framework governance review in VerifyWise uniting EU AI Act High-Risk credit classification, ISO/IEC 42001 AI Management System requirements, and NIST AI RMF lifecycle functions.",
          "Evaluated 5 ISO/IEC 42001 clauses (4.3, 5.3, 6.1.2, 6.1.3, 9.3) and 3 Annex A controls (A.5.2, A.8, and A.11 third-party AI risk) alongside NIST AI RMF GOVERN 3.3.2, MAP 1.1.1, MEASURE 2.2.1, and MANAGE 1.1.2.",
          "Documented a serious pre-production disparate approval-rate incident, pausing automated decisioning pending formal fairness and adverse-impact testing, and executed a dedicated CrediSure AI third-party vendor governance review."
        ],
        controlsAndDeliverables: [
          "EU AI Act Annex III High-Risk classification (credit access), Fundamental Rights Impact Assessment (FRIA), CE Marking conformity roadmap, and documented obligations for AI literacy (1.1), risk controls documentation (6.4), logging (6.9), and affected-person explanations (18.3).",
          "6-entry AI Risk Register sourced from IBM AI Risk Database, MIT AI Risk Repository, and custom analysis, flagging Lack of Meaningful Human Oversight as Catastrophic / Almost Certain (residual High) alongside discriminatory lending, proxy bias, weak explainability, accountability gaps, and inaccurate decisions.",
          "CrediSure AI third-party vendor governance assessment and pre-production disparate approval-rate incident report.",
          "3 enterprise AI policies (AI Governance, AI Risk Management, AI Vendor Risk), a 2-hour training plan for 12 cross-functional stakeholders, 5 audit-ready evidence documents, and an exported VerifyWise portfolio report."
        ],
        outcome:
          "Recommended Conditional Approval Only, blocking unrestricted production deployment until 7 concrete remediation gates are closed: fairness and disparate-impact testing, validated denial reason codes, human override and applicant appeal workflows, vendor model card review, ongoing monitoring thresholds, and completion of 12-stakeholder training."
      }
    },
    {
      id: "cloud-ai-grc",
      index: "03",
      title: "Cloud AI GRC Playbook: Governed AI in AWS GovCloud",
      subtitle: "Federal-to-Commercial AI Control Program & Document Triage Capstone",
      status: "Architecture Case Study",
      role: "Cloud AI GRC Architect & Creator",
      summary:
        "Practical Cloud AI GRC portfolio spanning 5 frameworks and 40+ controls that translates federal AWS GovCloud and FedRAMP discipline into commercial SOC 2, ISO/IEC 27001, and ISO/IEC 42001 governance.",
      metrics: [
        { label: "Frameworks Harmonized", value: "5" },
        { label: "Mapped Controls", value: "40+ Controls" },
        { label: "Capstone Cloud", value: "AWS GovCloud" },
        { label: "Lifecycle Scope", value: "Intake to Drift" }
      ],
      frameworks: [
        "FedRAMP / AWS GovCloud",
        "ISO/IEC 42001",
        "SOC 2 Type II",
        "ISO/IEC 27001",
        "NIST AI RMF"
      ],
      liveUrl: null,
      liveLabel: null,
      repoVisibility: "Private repository · Walkthrough available on request",
      sections: {
        problem:
          "Organizations deploying cloud AI workloads face a sharp translation gap between federal security rigor (AWS GovCloud and FedRAMP) and commercial enterprise governance standards (SOC 2, ISO/IEC 27001, and ISO/IEC 42001). Without a unified control baseline, teams duplicate compliance effort and ship AI systems without consistent release gates.",
        approach: [
          "Built a harmonized 5-framework, 40+ control Cloud AI GRC playbook bridging federal cloud authorization rigor with commercial AI management system requirements.",
          "Designed an end-to-end governed capstone packet for an AI Document Triage System in AWS GovCloud, tracing governance from initial intake and risk classification through production monitoring.",
          "Structured every control with audit-ready narratives, documented model release gates, and incident response workflows so engineering and GRC teams operate from a single source of truth."
        ],
        controlsAndDeliverables: [
          "Cross-framework control matrix harmonizing 40+ controls across AWS GovCloud / FedRAMP, SOC 2, ISO/IEC 27001, and ISO/IEC 42001.",
          "End-to-end AI Document Triage System governance packet covering system intake, use-case inventory, and risk classification.",
          "Documented model release gates defining clear pre-production approval criteria before deploying or updating triage models.",
          "Operational drift monitoring procedures, AI incident response runbooks, and audit-ready control narratives."
        ],
        outcome:
          "Demonstrates how federal-grade cloud security discipline translates directly into scalable commercial AI governance, equipping cloud engineering, security, and audit teams with a repeatable blueprint for regulated AI systems."
      }
    },
    {
      id: "control-compass",
      index: "04",
      title: "Control Compass: Citation-Grounded AI GRC Engine",
      subtitle: "Zero-Hallucination Requirement Mapping & Evidence-Pack Automation",
      status: "Governance Case Study",
      role: "Creator & AI Governance Practitioner",
      summary:
        "Evidence-grounded AI GRC automation workflow that maps regulatory requirements to internal controls and compiles freshness-checked evidence packs under strict zero-hallucination citation enforcement.",
      metrics: [
        { label: "Grounding Rule", value: "Zero-Hallucination" },
        { label: "Audit Record", value: "Canonical Control Store" },
        { label: "Retrieval Scope", value: "Controls & Policies" },
        { label: "Gap Enforcement", value: "Insufficient Support" }
      ],
      frameworks: [
        "AI Assurance",
        "Citation-Grounded RAG",
        "Control Mapping",
        "Continuous Evidence"
      ],
      liveUrl: null,
      liveLabel: null,
      repoVisibility: "Private repository · Governance walkthrough available on request",
      sections: {
        problem:
          "Generic AI tools applied to compliance routinely hallucinate control coverage or fabricate policy references, making them unusable for real audits. GRC teams need automation that speeds up requirement mapping and evidence verification without ever inventing compliance claims.",
        approach: [
          "Separated canonical GRC records (controls, evidence artifacts, mappings, exceptions, and review logs) from semantic policy retrieval so every automated recommendation stays traceable to authoritative records.",
          "Applied strict object-type filtering across internal controls and policy documents while keeping sensitive governance corpora self-contained.",
          "Enforced a hard zero-hallucination guardrail: the engine refuses to assert control coverage without exact citations to retrieved policy or control text, returning 'insufficient support' alongside specific evidence-collection steps whenever gaps exist."
        ],
        controlsAndDeliverables: [
          "Scoped policy and control search surfacing exact clause language across internal governance documentation.",
          "Requirement-to-control draft mapping producing citation-backed alignments rather than unverified summaries.",
          "Automated evidence-pack generation checking artifact freshness and flagging missing documentation before audits.",
          "Structured audit log tracking control mappings, approved exceptions, freshness status, and review history."
        ],
        outcome:
          "Demonstrates how citation-grounded AI governance automation eliminates manual GRC toil while preserving audit-grade rigor, guaranteeing that every compliance claim cites verifiable control text and every gap surfaces cleanly for remediation."
      }
    }
  ],

  frameworks: [
    {
      id: "nist-ai-rmf",
      name: "NIST AI RMF 1.0",
      category: "ai",
      categoryLabel: "AI Governance",
      scope: "GOVERN, MAP, MEASURE & MANAGE AI risk lifecycle controls and measurement criteria",
      appliedIn: "GRaiC · Meridian Credit Assessment"
    },
    {
      id: "iso-42001",
      name: "ISO/IEC 42001",
      category: "ai",
      categoryLabel: "AI Governance",
      scope: "AI Management System (AIMS) clauses, risk treatment & Annex A third-party AI controls",
      appliedIn: "GRaiC · Meridian · Cloud AI GRC"
    },
    {
      id: "eu-ai-act",
      name: "EU AI Act",
      category: "ai",
      categoryLabel: "AI Governance",
      scope: "Annex III High-Risk classification, FRIA, CE Marking conformity, logging & explanations",
      appliedIn: "GRaiC · Meridian Credit Assessment"
    },
    {
      id: "aiuc-1",
      name: "AIUC-1",
      category: "ai",
      categoryLabel: "AI Governance",
      scope: "Enterprise AI security, safety, reliability & governance assurance control framework",
      appliedIn: "GRaiC · Cyber Pros AI Cohorts"
    },
    {
      id: "mitre-atlas",
      name: "MITRE ATLAS",
      category: "ai",
      categoryLabel: "AI Governance",
      scope: "Adversarial threat modeling, attack tactics & mitigations for AI and ML systems",
      appliedIn: "GRaiC · CSA AICM / TAISE"
    },
    {
      id: "owasp-ai",
      name: "OWASP LLM & Agentic",
      category: "ai",
      categoryLabel: "AI Governance",
      scope: "OWASP LLM Top 10, Agentic Top 10, AIVSS & CSA AICM vulnerability controls for AI apps",
      appliedIn: "GRaiC Control Crosswalk"
    },
    {
      id: "hipaa",
      name: "HIPAA Security Rule",
      category: "grc",
      categoryLabel: "Security & GRC",
      scope: "45 CFR §164.302–318 administrative, physical & technical safeguards for regulated clinical data",
      appliedIn: "Federal Clinical Research Governance"
    },
    {
      id: "nist-800-53",
      name: "NIST SP 800-53 Rev 5",
      category: "grc",
      categoryLabel: "Security & GRC",
      scope: "Moderate baseline security & privacy control families and objective test procedures",
      appliedIn: "Cloud AI GRC · Federal Compliance"
    },
    {
      id: "soc2",
      name: "SOC 2 Type II",
      category: "grc",
      categoryLabel: "Security & GRC",
      scope: "Trust Services Criteria, operating effectiveness & continuous evidence collection",
      appliedIn: "Cloud AI GRC Playbook"
    },
    {
      id: "hitrust",
      name: "HITRUST CSF v11",
      category: "grc",
      categoryLabel: "Security & GRC",
      scope: "Harmonized healthcare security, privacy & risk management assurance baseline",
      appliedIn: "Regulated Clinical Data Compliance"
    },
    {
      id: "fedramp",
      name: "FedRAMP / GovCloud",
      category: "grc",
      categoryLabel: "Security & GRC",
      scope: "Federal cloud control rigor, model release gates, drift monitoring & audit narratives",
      appliedIn: "Cloud AI GRC Playbook"
    },
    {
      id: "iso-27001",
      name: "ISO/IEC 27001",
      category: "grc",
      categoryLabel: "Security & GRC",
      scope: "Information Security Management System (ISMS) governance & cross-mapped controls",
      appliedIn: "Cloud AI GRC Playbook"
    }
  ],

  coreAreas: [
    {
      area: "AI Governance",
      focus:
        "Designing practical AI governance policies, use-case inventories, decision gates, and accountability structures built for real-world deployment."
    },
    {
      area: "AI Risk Management",
      focus:
        "Identifying, scoring, and prioritizing bias, explainability, operational, and security risks across the AI lifecycle in structured risk registers."
    },
    {
      area: "NIST AI RMF",
      focus:
        "Translating GOVERN, MAP, MEASURE, and MANAGE functions into concrete operational controls, testing criteria, and leadership review workflows."
    },
    {
      area: "ISO/IEC 42001",
      focus:
        "Implementing AI Management System (AIMS) clauses and Annex A controls to establish repeatable, auditable enterprise AI governance."
    },
    {
      area: "EU AI Act",
      focus:
        "Executing Annex III high-risk classification, Fundamental Rights Impact Assessments (FRIA), logging, AI literacy, and conformity readiness."
    },
    {
      area: "Vendor AI Risk",
      focus:
        "Evaluating third-party AI models and vendors through structured due diligence, model card reviews, and contractual governance controls."
    },
    {
      area: "Human Oversight",
      focus:
        "Establishing meaningful human-in-the-loop review, override authority, escalation thresholds, and applicant or user appeal mechanisms."
    },
    {
      area: "AI Assurance",
      focus:
        "Building citation-grounded evidence packs, objective auditor test procedures, continuous monitoring baselines, and executive-ready reporting."
    }
  ],

  certifications: [
    {
      id: "aigp",
      code: "IAPP AIGP",
      title: "AI Governance Professional (In Progress)",
      issuer: "IAPP",
      status: "In Progress",
      note: "Global AI governance frameworks, regulatory compliance, lifecycle risk management & responsible AI assurance",
      category: "ai",
      featured: true
    },
    {
      id: "taise",
      code: "CSA TAISE",
      title: "Trusted AI Safety Expert",
      issuer: "Cloud Security Alliance (CSA)",
      note: "AI security, safety, lifecycle governance, CSA AICM, NIST AI RMF & MITRE ATLAS",
      category: "ai",
      featured: true
    },
    {
      id: "gsec",
      code: "GIAC GSEC",
      title: "GIAC Security Essentials Certification",
      issuer: "SANS / GIAC",
      note: "Hands-on enterprise defense, network security, cryptography, incident response & risk controls",
      category: "sans",
      featured: true
    },
    {
      id: "gcld",
      code: "GIAC GCLD",
      title: "GIAC Cloud Security Essentials",
      issuer: "SANS / GIAC",
      note: "Multi-cloud security architecture, IAM hardening, cloud governance & continuous monitoring",
      category: "sans",
      featured: true
    },
    {
      id: "secplus",
      code: "Security+",
      title: "CompTIA Security+",
      issuer: "CompTIA",
      note: "Enterprise security operations, threat management, architecture & compliance fundamentals",
      category: "security",
      featured: false
    },
    {
      id: "isc2",
      code: "ISC2",
      title: "ISC2 Credential",
      issuer: "ISC2",
      note: "Global cybersecurity governance, risk management, ethics & security operations community",
      category: "security",
      featured: false
    },
    {
      id: "csm",
      code: "CSM",
      title: "Certified ScrumMaster",
      issuer: "Scrum Alliance",
      note: "Agile delivery leadership, cross-functional governance sprint execution, stakeholder alignment & iterative risk remediation",
      category: "security",
      featured: false
    }
  ],

  volunteering: [
    {
      id: "defcon",
      organization: "DEF CON",
      role: "Goon & Community Volunteer",
      focus:
        "Supporting on-site conference operations, attendee safety, and community coordination across the world's largest hacker and security research gathering."
    },
    {
      id: "black-hat",
      organization: "Black Hat",
      role: "Speaker Liaison",
      focus:
        "Supporting security researchers and briefing speakers through session readiness, briefing coordination, and on-site community operations."
    }
  ],

  experience: [
    {
      id: "cyber-pros-ai",
      role: "Head of Learning Experience and Operations",
      org: "Cyber Pros AI",
      period: "Aug 2026 – Present",
      location: "Washington DC–Baltimore Area",
      summary:
        "Leading operational governance for recurring agentic AI training cohorts and flagship industry events, translating AI regulations into structured accountability and audit-ready evidence tracking.",
      highlights: [
        "Translated NIST AI RMF, ISO/IEC 42001, AIUC-1, and EU AI Act requirements into learner accountability standards, governance operating models, and audit-ready evidence tracking.",
        "Led planning and delivery of the 2026 AI GRC Summit (Nov 21, 2026), driving 1,083 registrations and 500+ attendees while recruiting and coordinating speakers and panels.",
        "Built repeatable cohort operations connecting hands-on agentic AI risk practice directly to enterprise GRC expectations."
      ],
      badges: ["Agentic AI Governance", "1,083+ Summit Regs", "NIST AI RMF", "ISO/IEC 42001", "AIUC-1"]
    },
    {
      id: "intel-collection",
      role: "Data Analyst – Intelligence Collection",
      org: "Private Company",
      period: "May 2024 – Aug 2026",
      location: "Washington DC–Baltimore Area",
      summary:
        "Kept high-volume intelligence collection datasets continuously audit-ready using Python, SQL, and AI-assisted quality tooling.",
      highlights: [
        "Built and maintained Python and SQL validation workflows ensuring high-volume intelligence data stayed accurate and audit-ready.",
        "Applied AI-assisted analysis tools to surface integrity anomalies early and tracked every issue cleanly through documented remediation."
      ],
      badges: ["Python", "SQL", "AI-Assisted QA", "Audit Readiness"]
    },
    {
      id: "federal-clinical-research",
      role: "Senior Associate & Data Analyst",
      org: "Confidential Company (Federal Clinical Research Programs)",
      period: "Aug 2016 – May 2026",
      location: "Bethesda, MD",
      summary:
        "Nearly 10 years leading governance, data quality, and compliance oversight across multi-site federal clinical research programs.",
      highlights: [
        "Sustained 95% data-quality compliance across complex, multi-site federal clinical research operations.",
        "Cut post-launch compliance issues by 20% and reduced audit discrepancies by 30% through proactive control design.",
        "Streamlined multi-site governance workflows and audit readiness reviews to prevent recurring compliance rework."
      ],
      badges: ["95% Compliance", "30% Fewer Discrepancies", "20% Fewer Launch Issues", "Federal Clinical GRC"]
    },
    {
      id: "project-data-manager",
      role: "Project Data Manager",
      org: "Company Confidential",
      period: "Apr 2012 – Aug 2016",
      location: "Washington DC–Baltimore Area",
      summary:
        "Standardized multi-site data validation protocols and built verifiable oversight audit trails across distributed research teams.",
      highlights: [
        "Standardized multi-site data validation procedures, improving data accuracy by 20%.",
        "Designed and maintained the oversight audit trail supporting transparent quality reviews and regulatory accountability."
      ],
      badges: ["+20% Data Accuracy", "Multi-Site Validation", "Oversight Audit Trails"]
    }
  ],

  education: [
    {
      school: "University of Maryland Global Campus",
      credential: "B.S., Cybersecurity Management and Policy",
      period: ""
    },
    {
      school: "SANS Technology Institute",
      credential: "Maryland Workforce Academy",
      period: ""
    }
  ],

  impactStats: [
    {
      value: 1083,
      prefix: "",
      suffix: "+",
      label: "AI GRC Summit Registrations",
      detail: "Led 2026 AI GRC Summit with 500+ attendees"
    },
    {
      value: 95,
      prefix: "",
      suffix: "%",
      label: "Federal Compliance Accuracy",
      detail: "Sustained across multi-site clinical research"
    },
    {
      value: 30,
      prefix: "",
      suffix: "%",
      label: "Fewer Audit Discrepancies",
      detail: "Plus 20% reduction in post-launch issues"
    },
    {
      value: 10,
      prefix: "",
      suffix: "+",
      label: "Years Regulated Governance",
      detail: "Multi-site federal clinical research compliance & risk oversight"
    },
    {
      value: 12,
      prefix: "",
      suffix: "",
      label: "AI & GRC Frameworks Spanned",
      detail: "Structured inside GRaiC Workbench"
    }
  ],

  tooling: [
    {
      id: "verifywise",
      name: "VerifyWise",
      category: "AI Governance & AIMS Platform",
      focus:
        "AI use-case inventory, risk registers, EU AI Act / ISO 42001 / NIST AI RMF assessments, and audit-ready evidence management."
    },
    {
      id: "comet-opik",
      name: "Comet Opik",
      category: "LLM & Agentic Observability",
      focus:
        "End-to-end trace logging, evaluation pipelines, guardrail validation, and continuous monitoring for LLM and agentic workflows."
    },
    {
      id: "dify",
      name: "Dify",
      category: "Agentic Workflow Orchestration",
      focus:
        "Designing, testing, and governing multi-step LLM and agent pipelines with structured tool boundaries and human-in-the-loop checkpoints."
    }
  ]
};
