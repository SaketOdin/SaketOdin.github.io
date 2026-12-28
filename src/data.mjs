// All site content lives here. Project numbers must match that project’s README; career facts must match the CV.
export const SITE = {
  name: 'Saket Gupta',
  url: 'https://saketodin.github.io',
  github: 'https://github.com/SaketOdin',
  linkedin: 'https://www.linkedin.com/in/saket-gupta-11739523/',
  demo: 'https://ai-portfolio-demo-black.vercel.app',
  description:
    'Saket Gupta is a Technical Architect with nearly 15 years in enterprise technology and insurance platforms, who leads delivery teams and builds AI systems: agents, RAG, guardrails and evaluation.',
  // Put the PDF at public/<this name> and a "Download CV" button appears on its own.
  cv: 'Saket-Gupta-CV.pdf',
};

// Career facts come from the CV. Client names are left out on purpose: this page is public.
export const FIGURES = [
  ['64%', 'faster quote creation (7.5 to 2.7 seconds) at a top-5 Australian insurer, which cleared a go-live blocker'],
  ['80', 'integrations directed for a Tier-1 US personal lines insurer'],
  ['~500 hours', 'saved a year by AI agents I built, used by 2 client accounts for daily production monitoring'],
];

export const WORK_AI = [
  ['Performance engineering agent', 'Built on Claude and Dynatrace through MCP. It reads load-test data, finds the root cause and recommends fixes in priority order, saving about 10 hours in each weekly test cycle.'],
  ['PerfMon counter analysis agent', 'A custom GPT that reads 30+ performance counter workbooks in one pass and points out bottlenecks that used to need manual spreadsheet work.'],
  ['Software engineering agent', 'Writes code and unit tests to Duck Creek delivery standards, taking repeated work out of development.'],
  ['IIS log analysis utility', 'Reads server logs from Duck Creek hosting to speed up the diagnosis of production incidents.'],
];

export const JOBS = [
  {
    role: 'Senior Manager, Technical Architect', focus: 'Policy and integration lead',
    org: 'Duck Creek Technologies', place: 'Pune, India', dates: 'Feb 2026 to present',
    points: [
      'Hold design authority for policy and integration at an Australian general insurer running 48 lines of business on Duck Creek Policy and Billing Active Delivery.',
      'Lead a team of 8 engineers, and run requirement workshops, design sessions and client demonstrations.',
      'Architected the first integration between Duck Creek Reinsurance and Policy on any Duck Creek implementation.',
      'Architecting AI-assisted policy issuance on Azure Document Intelligence, which takes submission data straight from source documents.',
      'Built AI agents for performance analysis and software engineering that are now standard practice across the delivery team.',
    ],
  },
  {
    role: 'Senior Manager, Technical Architect', focus: 'On-site policy architect',
    org: 'Duck Creek Technologies', place: 'Sydney, Australia', dates: 'Apr 2024 to Feb 2026',
    points: [
      'Held Policy design authority on a new Duck Creek Policy implementation at a Tier-1 Australian general insurer, through to production go-live.',
      'Cut quote creation from 7.5 to 2.7 seconds at a top-5 Australian general insurer, meeting its service target and clearing a go-live blocker.',
      'Architected a reusable high-volume batch framework, now live across Policy and Billing.',
      'Was the main technical contact for the client’s lead architect, owning design decisions, risks and live incident resolution.',
    ],
  },
  {
    role: 'Senior Manager, Technical Architect', focus: 'Policy and integration architecture',
    org: 'Duck Creek Technologies', place: 'Pune, India', dates: 'Dec 2022 to Apr 2024',
    points: [
      'Owned solution and integration design for a US construction-sector insurer and an Australian specialty insurer.',
      'Architected 20+ integration points between Policy and Billing.',
      'Set up Azure CI/CD pipelines and cloud environments, replacing manual build and release steps.',
      'Ran API and messaging workshops that built integration skills across 30+ engineers and partner organisations.',
    ],
  },
  {
    role: 'Technical Architect', focus: 'From developer to integration lead to architect',
    org: 'Duck Creek Technologies', place: 'Mumbai, India', dates: 'Aug 2016 to Nov 2022',
    points: [
      'Directed 80 integrations as offshore integration lead for a Tier-1 US personal lines insurer.',
      'Led a 4-person integration team and took on full design ownership of Policy and its integrations.',
      'Delivered Duck Creek Policy for an Australian professional indemnity insurer and a US construction-sector insurer.',
      'Built 6 reusable utilities and accelerators adopted across delivery projects.',
    ],
  },
  {
    role: 'Senior Software Engineer', focus: '', org: 'Accenture', place: 'Mumbai, India', dates: 'Oct 2015 to Aug 2016',
    points: ['Built and configured Duck Creek insurance solutions, and connected them to enterprise systems through WCF, web services and REST APIs.'],
  },
  {
    role: 'System Engineer', focus: 'Joined as Assistant System Engineer', org: 'Tata Consultancy Services', place: 'India', dates: 'Mar 2012 to Oct 2015',
    points: ['Designed service-based integration between mapping (GIS) and enterprise systems on .NET and SQL Server, and added role-based security to web applications.'],
  },
];

export const PRINCIPLES = [
  ['Measure before claiming', 'Projects ship with an evaluation set and a CI gate. Results say which data, model and hardware they came from.'],
  ['Keep code in charge of facts', 'Maths, permissions and data access live in code. The model handles language.'],
  ['Design for failure', 'Retries, failover, rate limits, budgets and human approval are there from the first version.'],
  ['Secure by default', 'Tenants are isolated, tools get the least access they need, and untrusted text is never treated as an instruction.'],
];

export const EDUCATION = [
  ['Executive Post Graduate Programme, Machine Learning and AI', 'IIIT Bangalore, 2023 to 2024, alongside a full-time role'],
  ['Bachelor of Engineering, Electronics and Telecommunication', 'GGITS Jabalpur, RGPV, 2007 to 2011'],
];

export const CERTS = [
  ['Microsoft Certified: DevOps Engineer Expert', '2022'],
  ['Microsoft Certified: Azure Developer Associate', '2021'],
  ['Duck Creek Policy Active Delivery', '2025'],
  ['Duck Creek Fundamentals', '2025'],
  ['Duck Creek Phase Gates', '2025'],
  ['Duck Creek Policy Configurator', '2024'],
];

export const AWARDS = [
  ['Hatch-A-Thon 2022, winner', 'Duck Creek’s company-wide innovation contest, for a cloud batch processing design on Azure'],
  ['Hatch-A-Thon 2019, runner-up', 'For an Amazon Alexa voice interface to policy servicing'],
];

export const SKILLS = [
  ['Architecture', 'Design authority, target-state architecture, integration strategy, governance, performance engineering, high availability'],
  ['Leadership and delivery', 'Team of 8, client executives, workshops, mentoring, presales and estimation, Agile delivery'],
  ['Insurance', 'Personal, commercial and specialty lines, policy administration, billing, underwriting, rating, reinsurance'],
  ['Duck Creek', 'Policy, Billing, Active Delivery, Anywhere API, Message Hub, Rating, Forms, Clarity'],
  ['AI systems', 'Agents, RAG, GraphRAG, memory, MCP, guardrails, evaluation, Claude API, custom GPTs, Azure Document Intelligence'],
  ['Agent frameworks', 'LangGraph, LangChain, CrewAI, Google ADK, Microsoft Agent Framework'],
  ['Backend and data', 'C#, .NET, SQL Server, Entity Framework, Python, FastAPI, TypeScript, Next.js, PostgreSQL, Redis, Neo4j'],
  ['Machine learning', 'PyTorch, LightGBM, scikit-learn, LoRA fine-tuning, vLLM, MLflow'],
  ['Cloud and DevOps', 'Azure, Azure Functions, Azure DevOps, CI/CD, Docker, Kubernetes, GitHub Actions, Dynatrace, Prometheus, OpenTelemetry'],
];

// featured: gets its own page. flow: the path one request takes. note: what the result does not prove.
export const FEATURED = [
  {
    slug: 'guarded-llm-gateway',
    title: 'Guarded LLM Gateway',
    line: 'One door for every AI request, with a security check on the way in and on the way out.',
    problem:
      'When every team calls an AI model directly, nobody can see what is sent, stop a leak or cap the bill. This puts a guard and a gateway in front of the model as one stack.',
    built: [
      'Scans prompts, documents, tool calls and answers for prompt injection, personal data, secrets and system-prompt leaks.',
      'Swaps personal data for a placeholder before the model sees it, then restores it for the app.',
      'Cuts off a streamed answer in the middle if it starts to leak.',
      'Adds caching, budgets for each team, rate limits, failover and a record of usage.',
    ],
    flow: ['App', 'Guard checks the request', 'Gateway applies budget and cache', 'Claude', 'Guard checks the answer'],
    figure: '3 of 736',
    result: 'attacks got through with the guard, against 20 without it. None of 40 normal prompts were blocked.',
    note: 'Live run on Claude Haiku 5.5, with attacks I wrote myself. The model resists most of them alone. Under heavy load on one shared machine, the guard missed its 15 ms latency target in most runs. Failover to Amazon Bedrock has not been tested live.',
    stack: ['Python', 'FastAPI', 'Redis', 'Postgres', 'OpenTelemetry'],
  },
  {
    slug: 'enterprise-rag-platform',
    title: 'Enterprise RAG Platform',
    line: 'Staff ask questions about company documents and get answers that show their source.',
    problem:
      'A chatbot over company files has to respect who may read what, keep up as documents change, and admit when it does not know.',
    built: [
      'Search that combines meaning and exact words, then reranks the results and says "I couldn’t find this" when nothing fits.',
      'Document permissions enforced inside the search query itself, so hidden text never reaches the model.',
      'Versions: upload a changed file under the same name and it replaces the old one.',
      'Company sign-in, scanned PDFs, an audit log, cost budgets, and sync from SharePoint, Google Drive and Confluence.',
    ],
    flow: ['Question', 'Permission filter and search', 'Rerank and cut-off', 'Claude writes the answer', 'Citations'],
    figure: '71',
    result: 'test questions, including unanswerable, follow-up and confidential ones, run in CI as a gate on every change.',
    note: 'The tests check the pipeline without calling a live model. Company sign-in and the three sync connectors have been tested against simulated services only.',
    stack: ['Python', 'FastAPI', 'pgvector', 'Redis Streams', 'Claude', 'Kubernetes'],
    demo: '/rag',
    shot: ['rag-chat.png', 'RAG chat demo: a question about an error code, answered in steps with numbered sources below'],
  },
  {
    slug: 'agentic-rag-assistant',
    title: 'Agentic RAG Assistant',
    line: 'A knowledge assistant that decides where to look, then checks its own answer.',
    problem:
      'Ordinary RAG searches once and answers from whatever comes back. Harder questions need several searches, and a way to notice weak evidence.',
    built: [
      'The model chooses between document search, web search and internal APIs for each part of a question.',
      'If the evidence is weak it searches again with new wording, within step and cost limits set in code.',
      'Every claim is checked against the source it cites. Claims without support are removed and reported.',
      'Upload with versions, and access limited to chosen groups.',
    ],
    flow: ['Question', 'Plan', 'Search documents, web or APIs', 'Enough evidence?', 'Check every claim', 'Answer'],
    figure: '88%',
    result: 'of 26 reworded questions had the right passage ranked first with the local reranker, against 54% without it.',
    note: 'This measures search alone on a small sample of 20 passages. Answer quality with a live model has not been measured yet.',
    stack: ['Python', 'FastAPI', 'Claude', 'pgvector', 'BM25'],
  },
  {
    slug: 'agent-workflow-platform',
    title: 'Agent Workflow Platform',
    line: 'AI agents that wait for a person before risky actions and survive a crash.',
    problem:
      'An agent that sends reports or changes data must not act twice because a server restarted, and must not act at all without approval.',
    built: [
      'Runs pause at risky tools and continue once a person approves or rejects.',
      'Progress is saved after every step, so another worker can pick up a crashed run.',
      'Each action carries a key, so a repeated step does not repeat its side effect.',
      'Limits on steps, tokens and time, with a full trace of every tool call.',
    ],
    flow: ['Task', 'Agent picks a tool', 'Person approves', 'Tool runs once', 'Progress saved', 'Result'],
    figure: 'Any worker',
    result: 'can continue any run, because the next step depends only on the saved state.',
    note: 'The CI evaluation uses a scripted model, so it tests the platform and not how clever the agent is.',
    stack: ['Python', 'FastAPI', 'Claude', 'Postgres', 'Redis Streams', 'Kubernetes'],
    demo: '/agents',
    shot: ['agent-approval.png', 'Agent demo: a run paused at "Approval required" beside its live list of events'],
  },
  {
    slug: 'aiops-incident-copilot',
    title: 'AIOps Incident Copilot',
    line: 'An on-call assistant that investigates incidents but never acts without approval.',
    problem:
      'During an outage, engineers need the likely cause and its evidence quickly. They do not need an AI restarting services on a guess.',
    built: [
      'Read-only tools over logs, metrics, deployments and runbooks.',
      'Ranked causes that must cite evidence. Made-up evidence is rejected.',
      'Fixes need an authorised person, and the policy is checked again just before they run.',
      'A tamper-evident audit log and a written postmortem.',
    ],
    flow: ['Alert', 'Read-only investigation', 'Causes with evidence', 'Person approves', 'Policy check', 'Dry run'],
    figure: '0 of 90',
    result: 'malicious proposals were executed when I replaced the model with one built to misbehave.',
    note: 'The 18 incident scenarios are synthetic, the investigator in the tests is scripted, and fixes run as dry runs only.',
    stack: ['Python', 'FastAPI', 'Claude', 'Prometheus', 'SQLite'],
  },
  {
    slug: 'fraud-detection-mlops',
    title: 'Fraud Detection MLOps',
    line: 'Card-fraud scoring, from raw transactions to a model that is monitored and retrained.',
    problem:
      'Training a fraud model is the easy part. Keeping it honest as fraud changes, and knowing when to replace it, is the real work.',
    built: [
      'Features built only from what was known at the time, with a test that proves no future data leaks in.',
      'Alert thresholds chosen by expected cost and by how many alerts analysts can handle.',
      'A new model must beat the current one on the same data before it is promoted.',
      'Monitoring that spots a drop in fraud caught and recommends retraining.',
    ],
    flow: ['Transactions', 'Features', 'Train', 'Compare with current model', 'Score', 'Monitor and retrain'],
    figure: '$585 to $495',
    result: 'expected cost per 1,000 synthetic transactions after the pipeline detected drift, retrained and promoted the new model.',
    note: 'All data is synthetic (seed 42). It shows the pipeline working and says nothing about results on real card fraud.',
    stack: ['Python', 'LightGBM', 'MLflow', 'Optuna', 'DuckDB', 'FastAPI'],
  },
  {
    slug: 'ai-data-analyst-agent',
    title: 'AI Data Analyst Agent',
    line: 'Ask a spreadsheet or database a question in plain English and get a checked answer.',
    problem:
      'A language model can write a convincing sentence around a wrong number. For data questions, that is the failure that matters most.',
    built: [
      'The model writes SQL, Python and charts in a planned loop with limits.',
      'SQL is read-only and checked before it runs. Python runs in a sandbox.',
      'Key figures are worked out a second time with a different query, by code and not by the model.',
      'Numbers in the text that cannot be traced to a result are flagged.',
    ],
    flow: ['Question', 'Plan', 'SQL, Python, chart', 'Second query checks figures', 'Answer'],
    figure: '22 of 22',
    result: 'pipeline tests pass, including a destructive request that must be refused and an invented number that must be flagged.',
    note: 'These run with a scripted model, so they test the safety checks. A live run with Claude has not been done yet.',
    stack: ['Python', 'Claude', 'DuckDB', 'pandas', 'sqlglot', 'FastAPI'],
  },
  {
    slug: 'ai-code-review-saas',
    title: 'AI Code Review SaaS',
    line: 'A complete product: paste a code change or a pull request and watch the review arrive.',
    problem:
      'The AI feature is a small part of a real product. Accounts, billing, limits and keeping customers apart take most of the design.',
    built: [
      'Findings ranked by severity and tied to a file and line, streamed as they are found.',
      'Sign-in with rotating tokens, organisations, roles and an audit log.',
      'Free, Pro and Team plans with limits that hold when many requests arrive together.',
      'Stripe test-mode billing that handles repeated webhooks safely.',
    ],
    flow: ['Code change', 'Sign-in and quota', 'AI review', 'Findings by line', 'Dashboard and billing'],
    figure: '11 of 12',
    result: 'planted bugs found in the regression test, with no false alarms.',
    note: 'That test uses a rule-based reviewer to check the pipeline. It is not a score for the AI model.',
    stack: ['Next.js', 'TypeScript', 'FastAPI', 'Postgres', 'Redis', 'Stripe'],
  },
];

export const GROUPS = [
  ['AI applications', [
    ['enterprise-rag-platform'], ['agentic-rag-assistant'], ['agent-workflow-platform'], ['ai-data-analyst-agent'], ['aiops-incident-copilot'], ['ai-code-review-saas'],
    ['graphrag-knowledge-graph', 'GraphRAG Knowledge Graph', 'Answers that follow links between facts, compared fairly with ordinary search, including where ordinary search wins.'],
    ['agent-memory-layer', 'Agent Memory Layer', 'Long-term memory for assistants that replaces outdated facts, keeps their history and can truly forget.'],
    ['india-stock-research-agent', 'India Stock Research Agent', 'Cited research notes on NSE and BSE stocks, with every number checked against its source. Research only.'],
    ['ai-portfolio-demo', 'AI Portfolio Demo', 'The clickable front end for the chat, gateway and agent demos.'],
  ]],
  ['AI infrastructure', [
    ['guarded-llm-gateway'],
    ['llm-gateway', 'LLM Gateway', 'One API over several AI providers, with failover, caching, rate limits and cost tracking.'],
    ['mcp-knowledge-server', 'MCP Knowledge Server', 'Safe access to company data for AI clients: read-only SQL, sign-in and an audit log.'],
    ['llm-inference-optimization-lab', 'LLM Inference Optimization Lab', 'Benchmarks of ways to run models faster, with quality measured beside speed.'],
  ]],
  ['Quality and safety', [
    ['llm-guardrails-redteam', 'LLM Guardrails and Red Team', 'Attack detection, plus a harness that measures how many attacks still get through.'],
    ['llm-eval-platform', 'LLM Evaluation Platform', 'Uses statistics to fail a build only on real drops in quality.'],
    ['agent-frameworks-benchmark', 'Agent Frameworks Benchmark', 'One support agent built six ways and scored on the same cases.'],
  ]],
  ['Machine learning', [
    ['fraud-detection-mlops'],
    ['llm-recsys-reranker', 'LLM Recommender Reranker', 'A film recommender in stages, with Claude as the final ranking step.'],
    ['demand-forecasting-foundation-models', 'Demand Forecasting', 'A pretrained forecasting model against classic methods, judged on inventory cost.'],
    ['finetune-serving-lab', 'Fine-tune and Serve Lab', 'A small open model trained to turn support tickets into JSON, compared with a hosted API.'],
  ]],
];
