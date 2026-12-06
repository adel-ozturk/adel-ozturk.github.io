window.PORTFOLIO_DATA = {
  profile: {
    name: "Adel Öztürk",
    monogram: "A",
    roleTitle: "B.Sc. Computer Engineering · RWTH Aachen",
    headline: "Systems programming, automation, and local AI.",
    summary:
      "Computer Engineering undergraduate at RWTH Aachen University. I work on C++ systems code, Python and PowerShell automation, multi-step workflows, and local LLM setups.",
    specs: [
      { label: "University", value: "RWTH Aachen University" },
      { label: "Program", value: "B.Sc. Computer Engineering" },
      { label: "Location", value: "Aachen, Germany" },
      { label: "Focus", value: "C++, Automation, Local AI" },
    ],
    githubUsername: "adel-ozturk",
    githubUrl: "https://github.com/adel-ozturk",
    linkedinUrl: "https://www.linkedin.com/in/adel-oeztuerk/",
  },

  projects: [
    {
      id: "hm4mint-3b-pwa",
      title: "HM4mint 3b: Linear Algebra PWA",
      category: "Web",
      summary:
        "Offline-capable Progressive Web App for the HM4mint.nrw course with HTML5 Canvas visualizers (2x2 matrices, eigenvalues, complex roots, Gram-Schmidt) and optional GitHub Gist sync.",
      stack: ["JavaScript", "HTML", "CSS"],
      repoUrl: "https://github.com/adel-ozturk/hm4mint-3b",
      demoUrl: "https://adel-ozturk.github.io/hm4mint-3b/",
      demoLabel: "Live App",
    },
    {
      id: "cpp-oop-simulation",
      title: "C++ Object-Oriented Simulation",
      category: "Systems",
      summary:
        "University software project focused on class hierarchy, memory management, and smart pointers.",
      stack: ["C++", "STL", "MinGW (g++)", "GDB"],
      statusLabel: "Academic project",
    },
    {
      id: "powershell-mail-extractor",
      title: "PowerShell Mail & Attachment Extractor",
      category: "Automation",
      summary:
        "Batch processing of .eml files to extract and rename JPEG attachments into structured target directories.",
      stack: ["PowerShell"],
      statusLabel: "Private utility",
    },
    {
      id: "python-automation-utilities",
      title: "Python Automation Utilities",
      category: "Automation",
      summary:
        "Scripts for web scraping, data processing, and mail-merge workflows.",
      stack: ["Python"],
      statusLabel: "Private utility",
    },
    {
      id: "booking-invoicing-automation",
      title: "Booking & Invoicing Automation Architecture",
      category: "Workflows",
      summary:
        "Multi-branch workflow connecting TIMIFY, Stripe, PayPal, Zapier, Claude MCP (AI workflows), Google Workspace, and SMTP, documented with Mermaid diagrams.",
      stack: ["Zapier", "Claude MCP", "Webhooks", "Stripe", "PayPal", "SMTP", "Mermaid"],
      statusLabel: "Architecture",
    },
    {
      id: "local-llm-execution",
      title: "Local LLM Execution & Agent Workflows",
      category: "Local AI",
      summary:
        "Local inference and coding-agent setups running on GPU and NPU hardware.",
      stack: ["Ollama", "OpenVINO GenAI"],
      statusLabel: "Local setup",
    },
  ],

  skills: [
    {
      domain: "Systems & Core",
      items: [
        "C++ (Modern C++, OOP, Smart Pointers, Memory Management, STL, Boost)",
        "C",
      ],
    },
    {
      domain: "Scripting & Automation",
      items: ["Python", "PowerShell"],
    },
    {
      domain: "Web & Scientific Computing",
      items: ["JavaScript", "HTML", "CSS", "MATLAB", "LaTeX", "Mermaid"],
    },
    {
      domain: "Tooling, APIs & Local AI",
      items: ["Git", "MinGW (g++)", "GDB", "Webhooks", "Zapier", "Claude MCP", "Stripe", "PayPal", "SMTP", "Ollama", "OpenVINO GenAI"],
    },
  ],

  background: [
    {
      period: "Current",
      title: "B.Sc. Computer Engineering",
      organization: "RWTH Aachen University",
      location: "Aachen",
      details:
        "Undergraduate studies covering C/C++ programming, MATLAB lab work, and linear algebra.",
    },
  ],
};
