/* ==========================================================================
   ASHWANI RATHORE — PORTFOLIO CONFIGURATION
   Edit projects or add new links right here whenever you're ready.
   ========================================================================== */
const PORTFOLIO_CONFIG = {
  name: 'Ashwani Rathore',
  college: 'National Institute of Technology Delhi',
  branch: 'Electrical Engineering',
  phoneDisplay: '+91 99581 92248',
  phoneRaw: '9958192248',
  linkedin: 'https://www.linkedin.com/in/ashwani-rathore-27a6533aa/',
  lastUpdated: 'December 20, 2026',

  // Swap these placeholder links with your real repo/demo URLs anytime
  projects: [
    {
      index: '01',
      status: 'Template Slot',
      title: 'Bedrock AI Agent API',
      summary:
        'Connect your AWS Bedrock foundation-model agent workflow behind a FastAPI backend with safe Python command execution helpers.',
      tags: ['AWS Bedrock', 'FastAPI', 'Python', 'subprocess'],
      repoUrl: '#',
      demoUrl: '#'
    },
    {
      index: '02',
      status: 'Template Slot',
      title: 'GitOps Kubernetes Pipeline',
      summary:
        'Automated CI/CD pipeline using Docker packaging, CI workflows, and declarative ArgoCD deployments into Kubernetes.',
      tags: ['GitHub Actions', 'GitLab CI', 'ArgoCD', 'Docker', 'K8s'],
      repoUrl: '#',
      demoUrl: '#'
    },
    {
      index: '03',
      status: 'Template Slot',
      title: 'Cross-Platform C++ / JUCE App',
      summary:
        'Showcase desktop GUI or audio plug-in projects built using C++ and the cross-platform JUCE framework.',
      tags: ['C++', 'JUCE', 'Linux / Ubuntu'],
      repoUrl: '#',
      demoUrl: '#'
    },
    {
      index: '04',
      status: 'Template Slot',
      title: 'Full-Stack Web App & Schema',
      summary:
        'Design-to-code React interface backed by Node.js, PostgreSQL/MySQL modeling, and Prisma ORM schema configuration.',
      tags: ['React.js', 'Figma', 'Node.js', 'PostgreSQL', 'Prisma'],
      repoUrl: '#',
      demoUrl: '#'
    }
  ]
};

/* ==========================================================================
   SECTION 1: OVERVIEW MATRIX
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
      'Bridges into server-side development and build tooling with Node.js.'
    ],
    tags: ['Frontend', 'Node.js', 'Full-Stack']
  },
  {
    name: 'C++',
    code: 'C++',
    category: 'languages',
    catLabel: 'Languages',
    summary: 'Systems and application-level development paired with cross-platform framework experience.',
    details: [
      'Applied to performance-focused desktop and cross-platform software.',
      'Paired with JUCE for GUI, audio applications, and plug-ins.'
    ],
    tags: ['Systems', 'Applications', 'JUCE']
  },
  {
    name: 'Shell Scripting',
    code: 'SH',
    category: 'languages',
    catLabel: 'Languages & DevOps',
    summary: 'Command-line glue scripting supporting Linux server administration and repeatable DevOps pipelines.',
    details: [
      'Automates builds, server configuration, and CI/CD tasks.',
      'Cross-referenced between Programming Languages and the DevOps Toolkit.'
    ],
    tags: ['CLI', 'Linux', 'CI/CD', 'Automation']
  },
  {
    name: 'HTML & CSS',
    code: 'H5',
    category: 'frontend',
    catLabel: 'Frontend & Languages',
    summary: 'Foundational markup and styling languages for building clean, responsive web interfaces.',
    details: [
      'Semantic document structure paired with modern responsive CSS layouts.',
      'Core foundation behind React.js interfaces and standalone web projects.'
    ],
    tags: ['Semantic HTML', 'Responsive CSS', 'UI']
  },

  // DevOps, CI/CD & Operating Systems
  {
    name: 'GitHub Actions',
    code: 'GA',
    category: 'devops',
    catLabel: 'DevOps & CI/CD',
    summary: 'Automated CI/CD workflows defined in .github/workflows/*.yml for builds, tests, and deployments.',
    details: [
      'Declarative YAML workflow automation integrated inside GitHub repositories.',
      'Handles repeatable builds, automated checks, and deployment triggers.'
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
      'Supports stage-based and DAG-directed execution for efficient pipelines.',
      'Combines source control, CI/CD pipelines, and integrated container registries.'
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
      'Flexible CI/CD orchestration for custom build runners and release workflows.'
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
      'Simplifies drift visibility, rollbacks, and continuous Kubernetes delivery.'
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
      'Packages apps and dependencies to run reliably across dev, CI, EC2, and K8s.',
      'Feeds container registries and orchestrated deployment clusters.'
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
      'Pairs with Docker container images and ArgoCD GitOps continuous delivery.',
      'Supports resilient scaling and declarative deployment management.'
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
      'Foundation for local development, AWS EC2 instances, and CI/CD runners.',
      'Paired with shell scripting for daily server operations.'
    ],
    tags: ['Ubuntu', 'Server Admin', 'Containers']
  },

  // AI Agents, Cloud & Python Ecosystem
  {
    name: 'AWS Bedrock',
    code: 'BR',
    category: 'ai',
    catLabel: 'AI Agents & AWS',
    summary: 'Managed AWS service for building and running AI agent workflows with foundation models.',
    details: [
      'Cross-referenced across both AI Agents/Python Ecosystem and AWS Cloud.',
      'Exposed cleanly to web clients and services via FastAPI endpoints.'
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
      'Clean, fast endpoint development for AI agent workflows and APIs.',
      'Connects frontend applications with Python services and Amazon Bedrock.'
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
      'Core scientific/numeric tool supporting data processing workflows in Python.'
    ],
    tags: ['Numerical Computing', 'Arrays', 'Data']
  },
  {
    name: 'Python Command Modules',
    code: 'OS',
    category: 'ai',
    catLabel: 'Python Automation',
    summary: 'Standard-library modules (subprocess, os, shlex) for executing shell and OS commands programmatically.',
    details: [
      'subprocess: spawn and manage external processes with captured output.',
      'os: work with paths, environment variables, and OS utilities.',
      'shlex: safely parse and quote shell command strings.'
    ],
    tags: ['subprocess', 'os', 'shlex', 'CLI']
  },

  // C++ & JS Ecosystems
  {
    name: 'JUCE',
    code: 'JU',
    category: 'cpp-js',
    catLabel: 'C++ Frameworks',
    summary: 'Open-source cross-platform C++ framework for desktop/mobile GUIs, audio applications, and plug-ins.',
    details: [
      'Supports cross-platform graphical interfaces and audio plug-in architectures in C++.'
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
      'Enables server-side JavaScript APIs, developer tooling, and full-stack workflows.'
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
      'Supports modular web interfaces and server-side JavaScript utilities.'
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
      'Reusable component architecture paired with responsive HTML and CSS.',
      'Integrates smoothly with FastAPI, Node.js, and managed AI backends.'
    ],
    tags: ['Components', 'UI Library', 'Web Apps']
  },
  {
    name: 'Figma',
    code: 'FG',
    category: 'frontend',
    catLabel: 'UI/UX Design',
    summary: 'UI/UX design, prototyping, and visual layout workflows bridging design directly to code.',
    details: [
      'Used for wireframing, design systems, and translating clean layouts into code.'
    ],
    tags: ['UI/UX', 'Prototyping', 'Design Systems']
  },
  {
    name: 'Claude Code Prompting',
    code: 'CC',
    category: 'frontend',
    catLabel: 'AI-Assisted Dev',
    summary: 'Structured prompting workflows to accelerate UI and frontend code generation with Claude Code.',
    details: [
      'Applies clear instructions, constraints, and frontend design direction.',
      'Speeds up turning ideas and specs into polished interfaces.'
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
      'Strong SQL feature set for structured application data and analytics.',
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
      'Reliable relational database backing web apps and API services.'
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
      'Provides typed ORM access over PostgreSQL and MySQL.'
    ],
    note: 'schema.prisma is the standard configuration file through Prisma ORM 7; Prisma ORM 8 release candidates transition to a contract.prisma data contract model.',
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
      'Hosts self-managed CI/CD runners and Linux/Ubuntu environments.'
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
      'Uses bucket versioning, static asset storage, and backup policies.',
      'Applies storage lifecycle rules to manage retention and cost.'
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
      'Governs access across EC2, S3, VPC, and Amazon Bedrock.',
      'Applies least-privilege IAM policies and MFA protection.'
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
      'CIDR blocks, public/private subnets, and route tables.',
      'Internet Gateways, NAT Gateways, and VPC Peering.',
      'Layered traffic filtering with Security Groups and NACLs.'
    ],
    note: 'Added based on "AWS virtual cloud machine" — confirm whether this referred to Amazon VPC for virtual networking alongside Amazon EC2 for virtual machines.',
    tags: ['CIDR', 'Subnets', 'Security Groups', 'NACLs', 'Peering']
  }
];

/* ==========================================================================
   SECTION 3: ADDITIONAL STACK & NOTES (TO BE EXPANDED)
   ========================================================================== */
const ROADMAP_NOTES = [
  {
    tag: 'Track 01',
    title: 'Additional Databases & Storage',
    body: 'MySQL, PostgreSQL, and Prisma are documented above. Add NoSQL databases, caching layers, or vector stores here when ready.'
  },
  {
    tag: 'Track 02',
    title: 'Additional Cloud Services & IaC',
    body: 'Core AWS services (EC2, S3, IAM, VPC, Bedrock) are covered. Future additions: Terraform, Ansible, RDS, Lambda, or CloudWatch.'
  },
  {
    tag: 'Track 03',
    title: 'Observability & Security',
    body: 'Add monitoring, logging, alerting, and DevSecOps security scanner tooling as projects expand.'
  },
  {
    tag: 'Track 04',
    title: 'Other Frameworks & Learning Track',
    body: 'Document specific additional Node.js/JavaScript frameworks or new backend tools over time.'
  },
  {
    tag: 'Track 05',
    title: 'Projects Using This Stack',
    body: 'Link live demos, GitHub repositories, and portfolio write-ups directly into PORTFOLIO_CONFIG.projects.'
  }
];

/* ==========================================================================
   ARCHITECTURE LAYER NOTES
   ========================================================================== */
const ARCH_INFO = {
  frontend:
    'Frontend & Design: React.js, HTML, and CSS interfaces crafted with Figma design systems and Claude Code prompt engineering — communicating cleanly with backend APIs.',
  backend:
    'Services & AI Agents: FastAPI exposes AWS Bedrock foundation-model agents alongside NumPy and subprocess/os/shlex automation, plus Node.js services and C++/JUCE applications.',
  data:
    'Databases & ORM: PostgreSQL and MySQL handle relational SQL storage, modeled with Prisma ORM (schema.prisma / PSL; contract.prisma in Prisma ORM 8 RC).',
  devops:
    'CI/CD & GitOps: GitHub Actions, GitLab CI (DAG), and Jenkins package Docker images and deliver declaratively via ArgoCD into Kubernetes on Linux/Ubuntu.',
  aws:
    'AWS Cloud Foundation: Amazon VPC networking (CIDR, subnets, NAT/IGW, Security Groups, NACLs, Peering) isolates EC2 compute, S3 storage, IAM least-privilege access, and Bedrock.'
};

/* ==========================================================================
   HELPERS & INITIALIZATION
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

async function copyText(text, successMsg) {
  try {
    await navigator.clipboard.writeText(text);
    showToast(successMsg);
  } catch {
    showToast(`Please copy manually: ${text}`);
  }
}

function applyConfig() {
  $('#brandName').textContent = PORTFOLIO_CONFIG.name;
  $('#footerName').textContent = PORTFOLIO_CONFIG.name;
  $('#lastUpdatedBadge').textContent = PORTFOLIO_CONFIG.lastUpdated;
  $('#yearNow').textContent = new Date().getFullYear();
  $('#statDomains').textContent = OVERVIEW_MATRIX.length;
  $('#statTools').textContent = STACK_ITEMS.length;
}

/* ---------- Header & Scroll Spy ---------- */
function initHeader() {
  const header = $('#siteHeader');
  const menuToggle = $('#menuToggle');
  const mainNav = $('#mainNav');

  const onScroll = () => {
    header.classList.toggle('is-scrolled', window.scrollY > 14);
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
    { rootMargin: '-36% 0px -54% 0px' }
  );

  sections.forEach((sec) => spy.observe(sec));
}

/* ---------- Copy Phone ---------- */
function initContactCopy() {
  const handleCopy = () => copyText(PORTFOLIO_CONFIG.phoneRaw, `Copied ${PORTFOLIO_CONFIG.phoneDisplay}`);
  $('#heroCopyPhone')?.addEventListener('click', handleCopy);
  $('#copyPhoneBtn')?.addEventListener('click', handleCopy);
}

/* ---------- Filters & Tech Stack Grid ---------- */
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
        const active = p === btn;
        p.classList.toggle('is-active', active);
        p.setAttribute('aria-selected', String(active));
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
        <h3>No matching tools found</h3>
        <p>Try searching for Python, ArgoCD, Prisma, VPC, or JUCE.</p>
        <button type="button" class="btn btn-primary btn-sm" id="resetFilterBtn">Reset Filters</button>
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
      <button type="button" class="stack-card cat-${item.category}" data-name="${item.name}" style="animation-delay:${Math.min(idx * 22, 240)}ms">
        <div class="stack-card-top">
          <span class="tech-badge" aria-hidden="true">${item.code}</span>
          <span class="stack-cat-label">${item.catLabel}</span>
        </div>
        <h3>${item.name}</h3>
        <p>${item.summary}</p>
        <div class="stack-card-foot">
          <span class="stack-mini-tag">${item.tags[0]}</span>
          <span class="inspect-link">Details &rarr;</span>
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

/* ---------- Interactive Architecture ---------- */
function initArchitecture() {
  const nodes = $$('.arch-node');
  const caption = $('#archCaption p');
  const defaultText = caption.textContent;

  const activate = (nodeId) => {
    nodes.forEach((n) => {
      const id = n.dataset.node;
      n.classList.toggle('is-active', id === nodeId);
      n.classList.toggle('is-dimmed', Boolean(nodeId) && id !== nodeId);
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

  $('#copyInventoryBtn').addEventListener('click', () => {
    const md = [
      '| Category | Core Technologies | Primary Focus |',
      '| --- | --- | --- |',
      ...OVERVIEW_MATRIX.map((r) => `| ${r.category} | ${r.technologies} | ${r.focus} |`)
    ].join('\n');
    copyText(md, 'Copied Markdown matrix to clipboard!');
  });
}

/* ---------- Projects & Roadmap ---------- */
function renderProjects() {
  $('#projectsGrid').innerHTML = PORTFOLIO_CONFIG.projects
    .map(
      (p, i) => `
      <article class="project-card reveal">
        <div class="project-banner banner-${i % 4}">
          <span class="project-index">${p.index}</span>
          <span class="project-status">${p.status}</span>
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
    <article class="roadmap-card reveal">
      <span class="roadmap-step">${note.tag}</span>
      <h3>${note.title}</h3>
      <p>${note.body}</p>
    </article>`
  ).join('');
}

/* ---------- Scroll Reveal ---------- */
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
    { threshold: 0.1 }
  );

  $$('.reveal').forEach((el) => observer.observe(el));
}

/* ---------- Boot ---------- */
document.addEventListener('DOMContentLoaded', () => {
  applyConfig();
  initHeader();
  initContactCopy();
  renderFilters();
  renderStack();
  initSearch();
  initDrawer();
  initArchitecture();
  renderMatrix();
  renderProjects();
  renderRoadmap();
  initReveals();
});
