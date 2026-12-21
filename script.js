/* ==========================================================================
   EASY PERSONALIZATION CONFIG
   Edit the values below to put your real name, links, email, and projects
   across the entire portfolio automatically.
   ========================================================================== */
const PORTFOLIO_CONFIG = {
  name: 'YOUR NAME',
  lastUpdated: 'December 20, 2026',
  email: 'you@example.com',
  socials: [
    { label: 'GitHub', url: 'https://github.com/yourusername' },
    { label: 'LinkedIn', url: 'https://linkedin.com/in/yourusername' },
    { label: 'Portfolio / Blog', url: '#top' }
  ],
  // Replace these ready-made slots with your own shipped projects & repo URLs
  projects: [
    {
      index: '01',
      status: 'Template Slot',
      title: 'Bedrock AI Agent API',
      summary:
        'Connect your AWS Bedrock foundation-model agent workflow behind a fast Python API with safe command execution helpers.',
      tags: ['AWS Bedrock', 'FastAPI', 'Python', 'subprocess'],
      repoUrl: '#',
      demoUrl: '#'
    },
    {
      index: '02',
      status: 'Template Slot',
      title: 'GitOps Kubernetes Pipeline',
      summary:
        'End-to-end containerized delivery using CI workflows, Docker packaging, and declarative ArgoCD syncs to Kubernetes.',
      tags: ['GitHub Actions', 'GitLab CI', 'ArgoCD', 'Docker', 'K8s'],
      repoUrl: '#',
      demoUrl: '#'
    },
    {
      index: '03',
      status: 'Template Slot',
      title: 'Cross-Platform Audio / GUI App',
      summary:
        'Showcase C++ application or audio plug-in work built on the cross-platform JUCE framework.',
      tags: ['C++', 'JUCE', 'Linux / Ubuntu'],
      repoUrl: '#',
      demoUrl: '#'
    },
    {
      index: '04',
      status: 'Template Slot',
      title: 'Full-Stack Web App & Schema',
      summary:
        'Design-to-code React interface backed by Node.js, relational SQL modeling, and typed Prisma schema definitions.',
      tags: ['React.js', 'Figma', 'Node.js', 'PostgreSQL', 'Prisma'],
      repoUrl: '#',
      demoUrl: '#'
    }
  ]
};

/* ==========================================================================
   SECTION 1: OVERVIEW MATRIX (from My Tech Stack Inventory)
   ========================================================================== */
const OVERVIEW_MATRIX = [
  {
    category: 'Programming & Scripting Languages',
    technologies: 'Python, JavaScript, C++, Shell Scripting, HTML, CSS',
    focus: 'General-purpose development, automation, systems, and web'
  },
  {
    category: 'DevOps, CI/CD & Operating Systems',
    technologies: 'ArgoCD, Jenkins, GitHub Actions, GitLab, Docker, Kubernetes, Linux, Ubuntu, Shell Scripting',
    focus: 'CI/CD pipelines, GitOps delivery, containerization, orchestration, and server operations'
  },
  {
    category: 'AI Agents, Cloud & Python Ecosystem',
    technologies: 'AWS Bedrock, FastAPI, NumPy, Python command-running modules (subprocess, os, shlex)',
    focus: 'AI agent workflows, API serving, numerical operations, and CLI/system automation'
  },
  {
    category: 'C++ Frameworks',
    technologies: 'JUCE',
    focus: 'Cross-platform C++ GUI and audio/application development'
  },
  {
    category: 'JavaScript Runtime & Backend',
    technologies: 'Node.js and broader JavaScript frameworks/ecosystem',
    focus: 'Server-side JavaScript, tooling, and full-stack workflows'
  },
  {
    category: 'Frontend, UI/UX & AI-Assisted Workflows',
    technologies: 'HTML, CSS, React.js, Figma, Prompt Engineering for Claude Code',
    focus: 'Web interfaces, UI/UX design systems, and AI-assisted frontend generation'
  },
  {
    category: 'Databases & ORM',
    technologies: 'MySQL, PostgreSQL, Prisma ORM (schema.prisma)',
    focus: 'Relational database storage, SQL modeling, and typed ORM schema configuration'
  },
  {
    category: 'Cloud Infrastructure (AWS)',
    technologies: 'Amazon EC2, Amazon S3, AWS IAM, Amazon VPC, Amazon Bedrock',
    focus: 'Virtual compute, object storage, access control, isolated virtual networking, and managed AI agents'
  }
];

/* ==========================================================================
   SECTION 2: DETAILED TECH STACK ITEMS
   ========================================================================== */
const CATEGORIES = [
  { id: 'all', label: 'All' },
  { id: 'languages', label: 'Languages' },
  { id: 'devops', label: 'DevOps & CI/CD' },
  { id: 'ai', label: 'AI & Python' },
  { id: 'cpp-js', label: 'C++ & JS' },
  { id: 'frontend', label: 'Frontend & UX' },
  { id: 'databases', label: 'Databases & ORM' },
  { id: 'aws', label: 'AWS Cloud' }
];

const STACK_ITEMS = [
  // Languages
  {
    name: 'Python',
    code: 'PY',
    category: 'languages',
    catLabel: 'Languages',
    summary: 'Primary language for backend APIs, AI agents, numerical computing, and system command automation.',
    details: [
      'Powers FastAPI backend endpoints and AWS Bedrock agent integrations.',
      'Used with NumPy for array and numerical data operations.',
      'Drives OS and shell automation via subprocess, os, and shlex.'
    ],
    tags: ['Backend', 'AI Agents', 'Automation', 'NumPy']
  },
  {
    name: 'JavaScript',
    code: 'JS',
    category: 'languages',
    catLabel: 'Languages',
    summary: 'Core language spanning interactive frontend web interfaces and Node.js backend runtimes.',
    details: [
      'Used across browser UI logic, component frameworks, and DOM scripting.',
      'Bridges seamlessly into server-side development and tooling with Node.js.'
    ],
    tags: ['Frontend', 'Node.js', 'Full-Stack']
  },
  {
    name: 'C++',
    code: 'C++',
    category: 'languages',
    catLabel: 'Languages',
    summary: 'Systems and application-level development paired with cross-platform GUI/audio framework experience.',
    details: [
      'Applied to performance-focused desktop and cross-platform software.',
      'Paired directly with JUCE for GUI, audio applications, and plug-ins.'
    ],
    tags: ['Systems', 'Applications', 'JUCE']
  },
  {
    name: 'Shell Scripting',
    code: 'SH',
    category: 'languages',
    catLabel: 'Languages & DevOps',
    summary: 'Command-line glue scripting for Linux server administration and repeatable DevOps pipelines.',
    details: [
      'Supports automated builds, server setup, and CI/CD task orchestration.',
      'Cross-referenced between Programming Languages and the DevOps Toolkit.'
    ],
    tags: ['CLI', 'Linux', 'CI/CD', 'Automation']
  },
  {
    name: 'HTML & CSS',
    code: 'H5',
    category: 'frontend',
    catLabel: 'Frontend & Languages',
    summary: 'Foundational markup and styling languages for building responsive, structured web interfaces.',
    details: [
      'Semantic document structure paired with modern CSS layout and animation.',
      'Core building block behind React.js UIs and static sites like this portfolio.'
    ],
    tags: ['Semantic HTML', 'Responsive CSS', 'UI']
  },

  // DevOps, CI/CD & OS
  {
    name: 'GitHub Actions',
    code: 'GA',
    category: 'devops',
    catLabel: 'DevOps & CI/CD',
    summary: 'Automated CI/CD workflows defined in .github/workflows/*.yml for builds, tests, and deployments.',
    details: [
      'Declarative YAML workflow automation integrated right into GitHub repos.',
      'Runs repeatable checks, container builds, and deployment triggers.'
    ],
    tags: ['CI/CD', 'YAML', '.github/workflows']
  },
  {
    name: 'GitLab CI/CD',
    code: 'GL',
    category: 'devops',
    catLabel: 'DevOps & CI/CD',
    summary: 'Stage- and DAG-based pipelines configured via .gitlab-ci.yml with source control and registries.',
    details: [
      'Supports stage-based and DAG-directed execution for fast CI/CD runs.',
      'Combines source control, pipelines, and integrated container registries.'
    ],
    tags: ['CI/CD', 'DAG Pipelines', '.gitlab-ci.yml', 'Registries']
  },
  {
    name: 'Jenkins',
    code: 'JK',
    category: 'devops',
    catLabel: 'DevOps & CI/CD',
    summary: 'Automation server for building, testing, and deploying continuous integration and delivery pipelines.',
    details: [
      'Flexible CI/CD orchestration for custom build agents and release workflows.'
    ],
    tags: ['CI/CD', 'Automation Server', 'Pipelines']
  },
  {
    name: 'ArgoCD',
    code: 'AR',
    category: 'devops',
    catLabel: 'GitOps & CD',
    summary: 'Declarative GitOps continuous delivery tool for Kubernetes deployments.',
    details: [
      'Keeps cluster state synchronized declaratively from Git repositories.',
      'Streamlines rollbacks, drift visibility, and continuous Kubernetes delivery.'
    ],
    tags: ['GitOps', 'Kubernetes', 'Continuous Delivery']
  },
  {
    name: 'Docker',
    code: 'DK',
    category: 'devops',
    catLabel: 'Containers',
    summary: 'Application containerization and portable image packaging for consistent environments.',
    details: [
      'Packages apps and dependencies to run reliably across dev, CI, and EC2/K8s.',
      'Core layer feeding container registries and orchestration clusters.'
    ],
    tags: ['Containers', 'Images', 'Packaging']
  },
  {
    name: 'Kubernetes',
    code: 'K8',
    category: 'devops',
    catLabel: 'Orchestration',
    summary: 'Container orchestration for scaling, scheduling, and managing deployed workloads.',
    details: [
      'Pairs with Docker images and ArgoCD GitOps continuous delivery.',
      'Supports resilient scaling and declarative cluster operations.'
    ],
    tags: ['Orchestration', 'Scaling', 'Deployments']
  },
  {
    name: 'Linux & Ubuntu',
    code: 'LX',
    category: 'devops',
    catLabel: 'Operating Systems',
    summary: 'Primary server and desktop environments for development, administration, and container workloads.',
    details: [
      'Foundation for local dev, EC2 cloud instances, and CI/CD runners.',
      'Paired with shell scripting for day-to-day server operations.'
    ],
    tags: ['Ubuntu', 'Server Admin', 'Containers']
  },

  // AI Agents & Python Ecosystem
  {
    name: 'AWS Bedrock',
    code: 'BR',
    category: 'ai',
    catLabel: 'AI Agents & AWS',
    summary: 'Managed AWS service for building and running AI agent workflows with foundation models.',
    details: [
      'Cross-referenced across both AI Agents/Python Ecosystem and AWS Cloud Infrastructure.',
      'Exposed cleanly to apps and users via Python/FastAPI endpoints.'
    ],
    tags: ['Foundation Models', 'AI Agents', 'AWS Managed']
  },
  {
    name: 'FastAPI',
    code: 'FA',
    category: 'ai',
    catLabel: 'Python Ecosystem',
    summary: 'Lightweight Python API framework used for exposing AI agents and backend endpoints.',
    details: [
      'Rapid, typed endpoint development for agent orchestration and services.',
      'Natural bridge between frontend apps, Python logic, and AWS Bedrock.'
    ],
    tags: ['Python API', 'REST', 'AI Serving']
  },
  {
    name: 'NumPy',
    code: 'NP',
    category: 'ai',
    catLabel: 'Python Ecosystem',
    summary: 'Python package for fast numerical computation and array/data manipulation.',
    details: [
      'Core numeric tool supporting data processing and analytical workflows in Python.'
    ],
    tags: ['Numerical Computing', 'Arrays', 'Data']
  },
  {
    name: 'Python Command Modules',
    code: 'OS',
    category: 'ai',
    catLabel: 'Python Automation',
    summary: 'Standard-library modules (subprocess, os, shlex) for executing shell and OS commands safely.',
    details: [
      'subprocess: spawn and manage external processes with captured output.',
      'os: interface cleanly with environment variables, paths, and OS utilities.',
      'shlex: safely split and quote shell command strings.'
    ],
    tags: ['subprocess', 'os', 'shlex', 'CLI']
  },

  // C++ & JS Ecosystems
  {
    name: 'JUCE',
    code: 'JU',
    category: 'cpp-js',
    catLabel: 'C++ Frameworks',
    summary: 'Open-source cross-platform C++ framework for desktop/mobile GUIs, audio apps, and plug-ins.',
    details: [
      'Enables cross-platform application UI and real-time audio development in C++.',
      'Supports desktop, mobile, and audio plug-in architectures.'
    ],
    note: 'Logged from input "Juice" — confirm if a different C++ library was intended.',
    tags: ['C++', 'Cross-Platform', 'GUI', 'Audio']
  },
  {
    name: 'Node.js',
    code: 'NJ',
    category: 'cpp-js',
    catLabel: 'JS Runtime & Backend',
    summary: 'JavaScript runtime powering backend services, build tooling, and package management.',
    details: [
      'Supports server-side APIs, CLI tooling, and full-stack JS workflows.'
    ],
    tags: ['Runtime', 'Backend', 'Tooling']
  },
  {
    name: 'JavaScript Frameworks',
    code: 'JF',
    category: 'cpp-js',
    catLabel: 'JS Ecosystem',
    summary: 'Broader ecosystem of JavaScript libraries and frameworks used across web and server tasks.',
    details: [
      'Flexible toolkit spanning frontend interactivity and server-side utilities.',
      'Room reserved in Section 3 to log specific additional frameworks as added.'
    ],
    tags: ['Ecosystem', 'Web', 'Full-Stack']
  },

  // Frontend, UI/UX & AI-Assisted
  {
    name: 'React.js',
    code: 'RX',
    category: 'frontend',
    catLabel: 'Frontend UI',
    summary: 'Component-based frontend library for building modern, maintainable user interfaces.',
    details: [
      'Modular component architecture paired with responsive HTML/CSS styling.',
      'Connects cleanly to FastAPI, Node.js, and managed AI backends.'
    ],
    tags: ['Components', 'SPA', 'UI Library']
  },
  {
    name: 'Figma',
    code: 'FG',
    category: 'frontend',
    catLabel: 'UI/UX Design',
    summary: 'UI/UX design, prototyping, and visual layout workflows bridging design directly to code.',
    details: [
      'Creates design systems, wireframes, and interactive prototypes before coding.',
      'Sharpens visual direction when building interfaces manually or with AI assistance.'
    ],
    tags: ['UI/UX', 'Prototyping', 'Design Systems']
  },
  {
    name: 'Claude Code Prompting',
    code: 'CC',
    category: 'frontend',
    catLabel: 'AI-Assisted Dev',
    summary: 'Structured prompt engineering workflows to accelerate UI and frontend code generation.',
    details: [
      'Uses clear instructions, constraints, and visual/design direction.',
      'Speeds up turning specs and layouts into clean, usable frontend code.'
    ],
    tags: ['Prompt Engineering', 'AI Workflow', 'Frontend']
  },

  // Databases & ORM
  {
    name: 'PostgreSQL',
    code: 'PG',
    category: 'databases',
    catLabel: 'Databases',
    summary: 'Open-source relational database system for SQL workloads, complex queries, and reliable storage.',
    details: [
      'Strong SQL feature set suited for structured application data and analytics.',
      'Pairs smoothly with Prisma ORM and Python/Node.js backends.'
    ],
    tags: ['SQL', 'RDBMS', 'Complex Queries']
  },
  {
    name: 'MySQL',
    code: 'MY',
    category: 'databases',
    catLabel: 'Databases',
    summary: 'Open-source relational database management system (RDBMS) for structured SQL storage.',
    details: [
      'Widely supported backend data store for web applications and APIs.'
    ],
    tags: ['SQL', 'RDBMS', 'Backend Storage']
  },
  {
    name: 'Prisma ORM',
    code: 'PR',
    category: 'databases',
    catLabel: 'ORM & Schema',
    summary: 'Data modeling and ORM configuration written in Prisma Schema Language (schema.prisma).',
    details: [
      'Defines datasources, generators, models, relations, and enums in PSL.',
      'Provides typed database access over relational stores like PostgreSQL and MySQL.'
    ],
    note: 'schema.prisma is standard through Prisma ORM 7; Prisma ORM 8 release candidates transition to a contract.prisma data contract model.',
    tags: ['schema.prisma', 'PSL', 'Data Modeling']
  },

  // AWS Cloud Infrastructure
  {
    name: 'Amazon EC2',
    code: 'EC2',
    category: 'aws',
    catLabel: 'AWS Compute',
    summary: 'Cloud virtual servers for hosting Linux/Ubuntu workloads, Docker containers, apps, and CI/CD runners.',
    details: [
      'Flexible virtual machine instances running containerized and server apps.',
      'Supports self-hosted CI/CD runners and custom Linux environments.'
    ],
    tags: ['Compute', 'Virtual Servers', 'Linux']
  },
  {
    name: 'Amazon S3',
    code: 'S3',
    category: 'aws',
    catLabel: 'AWS Storage',
    summary: 'Scalable object storage using buckets for files, backups, static assets, and lifecycle policies.',
    details: [
      'Supports bucket versioning, static asset hosting, and backup storage.',
      'Uses storage lifecycle policies to manage retention and cost.'
    ],
    tags: ['Object Storage', 'Buckets', 'Versioning', 'Lifecycle']
  },
  {
    name: 'AWS IAM',
    code: 'IAM',
    category: 'aws',
    catLabel: 'AWS Security',
    summary: 'Users, groups, roles, policies, and MFA enforcing least-privilege access across AWS resources.',
    details: [
      'Controls identity and authorization across EC2, S3, VPC, and Bedrock.',
      'Applies least-privilege policies and MFA hardening.'
    ],
    tags: ['Least Privilege', 'Roles', 'Policies', 'MFA']
  },
  {
    name: 'Amazon VPC',
    code: 'VPC',
    category: 'aws',
    catLabel: 'AWS Networking',
    summary: 'Logically isolated virtual network inside AWS covering subnets, routing, gateways, and peering.',
    details: [
      'CIDR blocks, public/private subnets, and custom route tables.',
      'Internet Gateways, NAT Gateways, and VPC Peering.',
      'Layered traffic filtering via Security Groups and NACLs.'
    ],
    note: 'Added based on "AWS virtual cloud machine" — confirm whether this referred to Amazon VPC networking alongside Amazon EC2 virtual machines.',
    tags: ['CIDR', 'Subnets', 'Security Groups', 'NACLs', 'Peering']
  }
];

/* ==========================================================================
   SECTION 3: ADDITIONAL STACK & NOTES (TO BE EXPANDED)
   ========================================================================== */
const ROADMAP_NOTES = [
  {
    tag: 'note 01',
    title: 'Additional Databases & Storage',
    body: 'MySQL, PostgreSQL, and Prisma are documented above. Ready to add NoSQL databases, caching layers, or vector stores.'
  },
  {
    tag: 'note 02',
    title: 'Cloud Services & IaC',
    body: 'Core AWS (EC2, S3, IAM, VPC, Bedrock) covered. Next slots: Terraform, Ansible, RDS, Lambda, or CloudWatch.'
  },
  {
    tag: 'note 03',
    title: 'Observability & Security',
    body: 'Open track for logging, metrics monitoring, alerting, and DevSecOps security scanners.'
  },
  {
    tag: 'note 04',
    title: 'Frameworks & Learning Track',
    body: 'Log new Node.js/JavaScript frameworks, backend libraries, and experiments as they enter active use.'
  },
  {
    tag: 'note 05',
    title: 'Projects Using This Stack',
    body: 'Link live demos, GitHub repositories, and architecture write-ups directly into PORTFOLIO_CONFIG.projects.'
  }
];

/* ==========================================================================
   INTERACTIVE TERMINAL COMMANDS
   ========================================================================== */
const TERMINAL_COMMANDS = {
  help: () => [
    '<span class="t-cmd">$ help</span>',
    '<span class="t-dim">Available commands:</span>',
    '  <span class="t-key">overview</span>  &mdash; 8-category inventory snapshot',
    '  <span class="t-key">devops</span>    &mdash; CI/CD, GitOps, Docker, K8s',
    '  <span class="t-key">ai</span>        &mdash; Bedrock, FastAPI, NumPy, CLI',
    '  <span class="t-key">aws</span>       &mdash; EC2, S3, IAM, VPC, Bedrock',
    '  <span class="t-key">db</span>        &mdash; MySQL, PostgreSQL, Prisma',
    '  <span class="t-key">cpp</span>       &mdash; C++ &amp; JUCE framework',
    '  <span class="t-key">frontend</span>  &mdash; React, Figma, Claude Code',
    '  <span class="t-key">clear</span>     &mdash; clear console output'
  ],
  overview: () => [
    '<span class="t-cmd">$ cat inventory.summary</span>',
    `<span class="t-key">updated:</span> ${PORTFOLIO_CONFIG.lastUpdated}`,
    `<span class="t-key">domains:</span> ${OVERVIEW_MATRIX.length} core categories`,
    `<span class="t-key">items:</span>   ${STACK_ITEMS.length} documented tools`,
    '<span class="t-key">focus:</span>   Full-stack, Cloud (AWS), GitOps &amp; AI Agents'
  ],
  devops: () => [
    '<span class="t-cmd">$ ls ./devops-toolkit</span>',
    '<span class="t-key">ci/cd:</span>      GitHub Actions, GitLab CI (DAG), Jenkins',
    '<span class="t-key">gitops:</span>     ArgoCD (declarative Kubernetes CD)',
    '<span class="t-key">containers:</span> Docker &rarr; Kubernetes',
    '<span class="t-key">os/glue:</span>    Linux, Ubuntu, Shell Scripting'
  ],
  ai: () => [
    '<span class="t-cmd">$ python3 -m stack.ai</span>',
    '<span class="t-key">agents:</span>  Amazon Bedrock (foundation models)',
    '<span class="t-key">api:</span>     FastAPI (agent &amp; backend serving)',
    '<span class="t-key">data:</span>    NumPy numerical/array ops',
    '<span class="t-key">system:</span>  subprocess, os, shlex'
  ],
  aws: () => [
    '<span class="t-cmd">$ aws sts list-documented-services</span>',
    '<span class="t-key">EC2</span>     &mdash; virtual servers &amp; CI/CD runners',
    '<span class="t-key">S3</span>      &mdash; buckets, versioning, lifecycle',
    '<span class="t-key">IAM</span>     &mdash; roles, policies, MFA (least priv)',
    '<span class="t-key">VPC</span>     &mdash; CIDR, subnets, NAT/IGW, SGs, NACLs',
    '<span class="t-key">Bedrock</span> &mdash; managed AI agent workflows'
  ],
  db: () => [
    '<span class="t-cmd">$ prisma --status</span>',
    '<span class="t-key">sql:</span>    PostgreSQL, MySQL',
    '<span class="t-key">orm:</span>    Prisma ORM (schema.prisma / PSL)',
    '<span class="t-dim">note: Prisma 8 RC transitions to contract.prisma</span>'
  ],
  cpp: () => [
    '<span class="t-cmd">$ g++ --stack</span>',
    '<span class="t-key">lang:</span>      C++ (systems &amp; apps)',
    '<span class="t-key">framework:</span> JUCE (cross-platform GUI &amp; audio)'
  ],
  frontend: () => [
    '<span class="t-cmd">$ ls ./frontend-ux</span>',
    '<span class="t-key">ui:</span>      HTML, CSS, React.js',
    '<span class="t-key">design:</span>  Figma (design-to-code systems)',
    '<span class="t-key">ai-dev:</span>  Prompt engineering for Claude Code'
  ]
};

/* ==========================================================================
   ARCHITECTURE NODE DESCRIPTIONS
   ========================================================================== */
const ARCH_INFO = {
  frontend:
    'Frontend & UX: React.js, HTML & CSS interfaces designed in Figma and accelerated with structured Claude Code prompt engineering — calling FastAPI / Node.js backends.',
  backend:
    'APIs, AI Agents & Apps: FastAPI exposes AWS Bedrock foundation-model agents alongside NumPy & subprocess/os/shlex automation, plus Node.js services and C++/JUCE apps.',
  data:
    'Persistence: PostgreSQL and MySQL handle relational SQL workloads, modeled cleanly with Prisma ORM (schema.prisma / PSL; contract.prisma in Prisma 8 RC).',
  devops:
    'CI/CD & GitOps: GitHub Actions, GitLab CI (DAG), and Jenkins package Docker images and trigger declarative ArgoCD deployments into Kubernetes on Linux/Ubuntu.',
  aws:
    'AWS Foundation: Isolated VPC networking (CIDR, subnets, NAT/IGW, SGs, NACLs, peering) secures EC2 compute, S3 object storage, IAM least-privilege access, and Bedrock.'
};

/* ==========================================================================
   INITIALIZATION & DOM HELPERS
   ========================================================================== */
const $ = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));

let activeCategory = 'all';
let searchQuery = '';
let toastTimer = null;

function showToast(msg) {
  const toast = $('#toast');
  if (!toast) return;
  toast.textContent = msg;
  toast.classList.add('is-visible');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('is-visible'), 2300);
}

function applyConfig() {
  $('#brandName').textContent = PORTFOLIO_CONFIG.name;
  $('#footerName').textContent = PORTFOLIO_CONFIG.name;
  $('#lastUpdatedBadge').textContent = PORTFOLIO_CONFIG.lastUpdated;
  $('#yearNow').textContent = new Date().getFullYear();

  const emailLink = $('#emailLink');
  emailLink.href = `mailto:${PORTFOLIO_CONFIG.email}`;
  $('#emailText').textContent = PORTFOLIO_CONFIG.email;

  const socialRow = $('#socialRow');
  socialRow.innerHTML = PORTFOLIO_CONFIG.socials
    .map((s) => `<a class="social-pill" href="${s.url}" ${s.url.startsWith('http') ? 'target="_blank" rel="noopener noreferrer"' : ''}>${s.label} &nearr;</a>`)
    .join('');

  // Dynamic honest counts
  $('#statDomains').textContent = OVERVIEW_MATRIX.length;
  $('#statTools').textContent = STACK_ITEMS.length;
}

/* ---------- Theme Toggle (Dark Ink / Paper Zine) ---------- */
function initTheme() {
  const root = document.documentElement;
  const toggle = $('#themeToggle');
  const label = $('#themeLabel');
  const saved = localStorage.getItem('portfolio-theme');

  const setTheme = (theme) => {
    root.setAttribute('data-theme', theme);
    label.textContent = theme === 'dark' ? 'Paper Mode' : 'Ink Mode';
    localStorage.setItem('portfolio-theme', theme);
  };

  setTheme(saved === 'paper' ? 'paper' : 'dark');

  toggle.addEventListener('click', () => {
    const next = root.getAttribute('data-theme') === 'dark' ? 'paper' : 'dark';
    setTheme(next);
    showToast(next === 'paper' ? 'Switched to Paper Zine mode' : 'Switched to Carbon Ink mode');
  });
}

/* ---------- Mobile Nav & Header Scroll ---------- */
function initHeader() {
  const header = $('#siteHeader');
  const menuToggle = $('#menuToggle');
  const mainNav = $('#mainNav');

  const onScroll = () => {
    header.classList.toggle('is-scrolled', window.scrollY > 18);
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const pct = max > 0 ? Math.min(100, (window.scrollY / max) * 100) : 0;
    $('#scrollProgress').style.width = `${pct}%`;
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  menuToggle.addEventListener('click', () => {
    const open = mainNav.classList.toggle('is-open');
    menuToggle.setAttribute('aria-expanded', String(open));
  });

  $$('.nav-link', mainNav).forEach((link) => {
    link.addEventListener('click', () => {
      mainNav.classList.remove('is-open');
      menuToggle.setAttribute('aria-expanded', 'false');
    });
  });

  // Active nav highlight on scroll
  const sections = $$('section[id]');
  const navMap = new Map(
    $$('.nav-link[href^="#"]').map((a) => [a.getAttribute('href').slice(1), a])
  );

  const spy = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        navMap.forEach((el) => el.classList.remove('is-active'));
        const active = navMap.get(entry.target.id);
        if (active) active.classList.add('is-active');
      });
    },
    { rootMargin: '-38% 0px -52% 0px' }
  );

  sections.forEach((sec) => spy.observe(sec));
}

/* ---------- Filter Pills & Stack Grid ---------- */
function renderFilters() {
  const container = $('#filterPills');
  container.innerHTML = CATEGORIES.map(
    (cat) =>
      `<button type="button" role="tab" aria-selected="${cat.id === activeCategory}" class="filter-pill ${cat.id === activeCategory ? 'is-active' : ''}" data-cat="${cat.id}">${cat.label}</button>`
  ).join('');

  $$('.filter-pill', container).forEach((btn) => {
    btn.addEventListener('click', () => {
      activeCategory = btn.dataset.cat;
      $$('.filter-pill', container).forEach((p) => {
        const isAct = p === btn;
        p.classList.toggle('is-active', isAct);
        p.setAttribute('aria-selected', String(isAct));
      });
      renderStack();
    });
  });
}

function getFilteredStack() {
  const q = searchQuery.trim().toLowerCase();
  return STACK_ITEMS.filter((item) => {
    const matchCat = activeCategory === 'all' || item.category === activeCategory;
    if (!matchCat) return false;
    if (!q) return true;
    const hay = [item.name, item.catLabel, item.summary, ...item.tags, ...item.details].join(' ').toLowerCase();
    return hay.includes(q);
  });
}

function renderStack() {
  const grid = $('#stackGrid');
  const countEl = $('#stackResultCount');
  const items = getFilteredStack();

  countEl.textContent =
    items.length === STACK_ITEMS.length
      ? `Showing all ${items.length} technologies`
      : `Showing ${items.length} of ${STACK_ITEMS.length} technologies`;

  if (!items.length) {
    grid.innerHTML = `
      <div class="empty-state">
        <h3>No matches in the sketchbook</h3>
        <p>Try searching for <code>Python</code>, <code>ArgoCD</code>, <code>Prisma</code>, <code>VPC</code>, or <code>JUCE</code>.</p>
        <button type="button" class="btn btn-lemon btn-sm" id="resetFilterBtn">Reset Filters</button>
      </div>`;
    $('#resetFilterBtn')?.addEventListener('click', () => {
      activeCategory = 'all';
      searchQuery = '';
      $('#stackSearch').value = '';
      $('#clearSearch').hidden = true;
      renderFilters();
      renderStack();
    });
    return;
  }

  grid.innerHTML = items
    .map(
      (item, idx) => `
      <button type="button" class="stack-card" data-name="${item.name}" style="animation-delay:${Math.min(idx * 24, 260)}ms">
        <div class="stack-card-top">
          <span class="tech-monogram" aria-hidden="true">${item.code}</span>
          <span class="stack-cat-tag">${item.catLabel}</span>
        </div>
        <h3>${item.name}</h3>
        <p>${item.summary}</p>
        <div class="stack-card-foot">
          <span class="stack-mini-tag">${item.tags[0]}</span>
          <span class="inspect-link">Notes &rarr;</span>
        </div>
      </button>`
    )
    .join('');

  $$('.stack-card', grid).forEach((card) => {
    card.addEventListener('click', () => {
      const found = STACK_ITEMS.find((s) => s.name === card.dataset.name);
      if (found) openDrawer(found);
    });
  });
}

function initSearch() {
  const input = $('#stackSearch');
  const clearBtn = $('#clearSearch');

  input.addEventListener('input', () => {
    searchQuery = input.value;
    clearBtn.hidden = !searchQuery;
    renderStack();
  });

  clearBtn.addEventListener('click', () => {
    searchQuery = '';
    input.value = '';
    clearBtn.hidden = true;
    input.focus();
    renderStack();
  });

  // Press "/" anywhere to jump to search
  document.addEventListener('keydown', (e) => {
    const tag = document.activeElement?.tagName;
    if (e.key === '/' && tag !== 'INPUT' && tag !== 'TEXTAREA') {
      e.preventDefault();
      input.focus();
      input.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  });
}

/* ---------- Slide-Over Drawer ---------- */
function openDrawer(item) {
  $('#drawerCategory').textContent = item.catLabel;
  $('#drawerTitle').textContent = item.name;
  $('#drawerSummary').textContent = item.summary;
  $('#drawerDetails').innerHTML = item.details.map((d) => `<li>${d}</li>`).join('');
  $('#drawerTags').innerHTML = item.tags.map((t) => `<span>${t}</span>`).join('');

  const noteWrap = $('#drawerNoteWrap');
  if (item.note) {
    $('#drawerNote').textContent = item.note;
    noteWrap.hidden = false;
  } else {
    noteWrap.hidden = true;
  }

  const backdrop = $('#drawerBackdrop');
  const drawer = $('#inspectorDrawer');
  backdrop.hidden = false;
  requestAnimationFrame(() => {
    backdrop.classList.add('is-open');
    drawer.classList.add('is-open');
  });
  drawer.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
  $('#drawerClose').focus();
}

function closeDrawer() {
  const backdrop = $('#drawerBackdrop');
  const drawer = $('#inspectorDrawer');
  if (!drawer.classList.contains('is-open')) return;
  backdrop.classList.remove('is-open');
  drawer.classList.remove('is-open');
  drawer.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
  setTimeout(() => {
    backdrop.hidden = true;
  }, 240);
}

function initDrawer() {
  $('#drawerClose').addEventListener('click', closeDrawer);
  $('#drawerBackdrop').addEventListener('click', closeDrawer);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeDrawer();
  });
}

/* ---------- Matrix Table ---------- */
function renderMatrix() {
  $('#matrixBody').innerHTML = OVERVIEW_MATRIX.map(
    (row) => `
    <tr>
      <td>${row.category}</td>
      <td>${row.technologies}</td>
      <td>${row.focus}</td>
    </tr>`
  ).join('');

  $('#copyInventoryBtn').addEventListener('click', async () => {
    const md = [
      '| Category | Core Technologies | Primary Focus |',
      '| --- | --- | --- |',
      ...OVERVIEW_MATRIX.map((r) => `| ${r.category} | ${r.technologies} | ${r.focus} |`)
    ].join('\n');
    try {
      await navigator.clipboard.writeText(md);
      showToast('Copied Markdown matrix to clipboard!');
    } catch {
      showToast('Select the table to copy manually.');
    }
  });
}

/* ---------- Projects & Roadmap Sticky Notes ---------- */
function renderProjects() {
  $('#projectsGrid').innerHTML = PORTFOLIO_CONFIG.projects
    .map(
      (p) => `
      <article class="project-card reveal">
        <div class="project-sketch">
          <span class="project-index">${p.index}</span>
          <span class="project-status-badge">${p.status}</span>
        </div>
        <div class="project-body">
          <h3>${p.title}</h3>
          <p>${p.summary}</p>
          <div class="project-tags">
            ${p.tags.map((t) => `<span>${t}</span>`).join('')}
          </div>
          <div class="project-links">
            <a href="${p.repoUrl}">Source Repo &nearr;</a>
            <a href="${p.demoUrl}">Live Demo &nearr;</a>
          </div>
        </div>
      </article>`
    )
    .join('');
}

function renderRoadmap() {
  $('#roadmapBoard').innerHTML = ROADMAP_NOTES.map(
    (note) => `
    <article class="sticky-note reveal">
      <span class="sticky-label">${note.tag}</span>
      <h3>${note.title}</h3>
      <p>${note.body}</p>
    </article>`
  ).join('');
}

/* ---------- Interactive Architecture Diagram ---------- */
function initArchitecture() {
  const nodes = $$('.arch-node');
  const edges = $$('.arch-edge');
  const caption = $('#archCaption p');
  const defaultText = caption.textContent;

  const activate = (nodeId) => {
    nodes.forEach((n) => {
      const id = n.dataset.node;
      n.classList.toggle('is-active', id === nodeId);
      n.classList.toggle('is-dimmed', Boolean(nodeId) && id !== nodeId);
    });
    edges.forEach((e) => {
      const connected = e.dataset.from === nodeId || e.dataset.to === nodeId;
      e.classList.toggle('is-highlighted', Boolean(nodeId) && connected);
      e.classList.toggle('is-dimmed', Boolean(nodeId) && !connected);
    });
    caption.textContent = nodeId ? ARCH_INFO[nodeId] : defaultText;
  };

  nodes.forEach((n) => {
    const id = n.dataset.node;
    n.addEventListener('mouseenter', () => activate(id));
    n.addEventListener('focus', () => activate(id));
    n.addEventListener('click', () => activate(n.classList.contains('is-active') ? null : id));
    n.addEventListener('mouseleave', () => activate(null));
    n.addEventListener('blur', () => activate(null));
  });
}

/* ---------- Interactive Terminal ---------- */
function initTerminal() {
  const out = $('#terminalOutput');
  const form = $('#terminalForm');
  const input = $('#terminalInput');
  const chips = $$('.term-chip');

  const runCmd = (raw, reset = false) => {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;
    if (cmd === 'clear') {
      out.innerHTML = '';
      return;
    }

    const fn = TERMINAL_COMMANDS[cmd];
    const lines = fn
      ? fn()
      : [
          `<span class="t-cmd">$ ${cmd.replace(/[<>&]/g, '')}</span>`,
          '<span class="t-dim">command not found. Try </span><span class="t-key">help</span><span class="t-dim">, aws, devops, ai, db, cpp, frontend, clear.</span>'
        ];

    const block = `<div class="t-block">${lines.map((l) => `<div class="t-line">${l}</div>`).join('')}</div>`;
    if (reset) {
      out.innerHTML = block;
    } else {
      out.insertAdjacentHTML('beforeend', block);
      out.scrollTop = out.scrollHeight;
    }

    chips.forEach((c) => c.classList.toggle('is-active', c.dataset.cmd === cmd));
  };

  // Boot message
  runCmd('overview', true);

  chips.forEach((chip) => {
    chip.addEventListener('click', () => runCmd(chip.dataset.cmd, true));
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    runCmd(input.value, false);
    input.value = '';
  });
}

/* ---------- Copy Email ---------- */
function initCopyEmail() {
  $('#copyEmailBtn').addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(PORTFOLIO_CONFIG.email);
      showToast(`Copied ${PORTFOLIO_CONFIG.email}`);
    } catch {
      showToast('Copy failed — please copy email from button.');
    }
  });
}

/* ---------- Scroll Reveal Observer ---------- */
function initReveals() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  $$('.reveal').forEach((el) => observer.observe(el));
}

/* ---------- Subtle Sketch Cursor (Desktop Only) ---------- */
function initCursor() {
  const cursor = $('#sketchCursor');
  if (!cursor || window.matchMedia('(pointer: coarse)').matches) return;

  window.addEventListener(
    'mousemove',
    (e) => {
      cursor.style.opacity = '1';
      cursor.style.left = `${e.clientX}px`;
      cursor.style.top = `${e.clientY}px`;
    },
    { passive: true }
  );

  document.addEventListener('mouseleave', () => {
    cursor.style.opacity = '0';
  });

  document.addEventListener('mouseover', (e) => {
    const interactive = e.target.closest('a, button, .arch-node, input');
    cursor.classList.toggle('is-active', Boolean(interactive));
  });
}

/* ---------- Boot ---------- */
document.addEventListener('DOMContentLoaded', () => {
  applyConfig();
  initTheme();
  initHeader();
  renderFilters();
  renderStack();
  initSearch();
  initDrawer();
  renderMatrix();
  renderProjects();
  renderRoadmap();
  initArchitecture();
  initTerminal();
  initCopyEmail();
  initReveals();
  initCursor();
});
