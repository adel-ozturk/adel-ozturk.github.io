window.PORTFOLIO_DATA = {
  profile: {
    name: "Adel Öztürk",
    monogram: "A",
    roleTitle: "B.Sc. Computer Engineering · RWTH Aachen",
    headline: "Systems programming, automation, and local AI.",
    summary:
      "Computer Engineering undergraduate at RWTH Aachen University. I work on C++ systems code, Python and PowerShell automation, multi-step workflows, and local AI setups.",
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
      id: "local-ai-workstation",
      title: "Local AI Workstation",
      category: "Local AI",
      summary:
        "Local-first multimodal AI stack on Windows 11 (RTX 4070 SUPER 12 GB) with Python VRAM arbitration across Ollama, llama-server, and ComfyUI, 8 Docker containers behind Caddy, firewall hardening, and pytest/ruff CI.",
      stack: ["Python", "Docker", "PowerShell", "Ollama", "llama.cpp", "Caddy", "MCP"],
      repoUrl: "https://github.com/adel-ozturk/local-ai-workstation",
    },
    {
      id: "mobile-ai-workstation",
      title: "Mobile AI Workstation",
      category: "Local AI",
      summary:
        "Local AI coding-agent (Ollama Vulkan + OpenCode) and offline Whisper setup on an Intel Core Ultra 7 258V / Arc 140V laptop, with 24 GB VRAM override notes and measured multi-file coding benchmarks.",
      stack: ["PowerShell", "Ollama", "Vulkan", "OpenCode", "Whisper"],
      repoUrl: "https://github.com/adel-ozturk/mobile-ai-workstation",
    },
    {
      id: "powershell-scan-tool",
      title: "PowerShell Scan & Filing Tool",
      category: "Automation",
      summary:
        "Windows Forms desktop utility wrapping NAPS2-CLI to automatically name and file multi-page PDF scans with live preview, input validation, and overwrite protection.",
      stack: ["PowerShell", "Windows Forms", "NAPS2-CLI"],
      statusLabel: "Working-student tool",
    },
    {
      id: "booking-invoicing-automation",
      title: "Booking & Invoicing Automation",
      category: "Workflows",
      summary:
        "Multi-branch workflow connecting TIMIFY, Stripe, Zapier, Claude MCP, Google Workspace, and SMTP for bookings, deposits, refunds, and no-show invoices, documented with Mermaid diagrams.",
      stack: ["Zapier", "MCP", "Webhooks", "Stripe", "SMTP", "Mermaid"],
      statusLabel: "Working-student workflow",
    },
    {
      id: "python-doc-generator",
      title: "Python Document Generator",
      category: "Automation",
      summary:
        "Python script (python-docx, regex, CSV, XML/XPath) that parses unstructured Word text, matches addresses, updates Word text boxes, and files personalized documents with a dry-run mode.",
      stack: ["Python", "python-docx", "XML/XPath"],
      statusLabel: "Private utility",
    },
    {
      id: "cpp-systems-exercises",
      title: "C++20 Exercises & OOP Traffic Simulation",
      category: "Systems",
      summary:
        "Public C/C++20 exercises covering OOP, RAII, smart pointers, and custom memory tracking (compiled with -Werror in CI), alongside a private university C++ OOP traffic simulation.",
      stack: ["C++20", "C11", "STL", "g++", "GDB"],
      repoUrl: "https://github.com/adel-ozturk/Learning-CPP",
    },
  ],

  skills: [
    {
      domain: "Systems & Core",
      items: [
        "C++ (Modern C++20, OOP, RAII, Smart Pointers, STL)",
        "C",
      ],
    },
    {
      domain: "Scripting & Automation",
      items: ["Python", "PowerShell", "Windows Forms", "Pytest", "Ruff"],
    },
    {
      domain: "Web & Scientific Computing",
      items: ["JavaScript", "HTML", "CSS", "MATLAB", "LaTeX", "Mermaid"],
    },
    {
      domain: "Infra, APIs & Local AI",
      items: ["Docker", "Git", "GitHub Actions", "MinGW (g++)", "GDB", "Caddy", "Webhooks", "Zapier", "MCP", "Stripe", "SMTP", "Ollama", "llama.cpp"],
    },
  ],

  background: [
    {
      period: "Oct 2024 – Present",
      title: "B.Sc. Computer Engineering",
      organization: "RWTH Aachen University",
      location: "Aachen",
      details:
        "Undergraduate studies covering C/C++, MATLAB, linear algebra, and technical computer science.",
    },
    {
      period: "Mar 2023 – Present",
      title: "Working Student — Process Automation & Operations",
      organization: "Part-time",
      location: "Aachen",
      details:
        "General office operations since March 2023; since Q1 2026 focused on internal process automation, PowerShell desktop tooling, and API/workflow integrations.",
    },
    {
      period: "Oct 2022 – Sep 2024",
      title: "B.Sc. Mathematics & Computer Science (Teaching Track)",
      organization: "RWTH Aachen University",
      location: "Aachen",
      details:
        "Foundations in mathematics and computer science before transferring to Computer Engineering.",
    },
  ],
};