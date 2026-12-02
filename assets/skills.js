// Skill graph for the agent on the home page.
// Written from Sahid’s CV. Every answer the agent gives comes from this file.
//
// Each skill:
//   since     first year it shows up in his work (drives the "N+ years" badge)
//   intro     optional line the agent says before the card, for single-skill questions
//   say       the explanation on the card
//   approach  "How he approaches it" chips
//   proof     "What that looked like": [where, story] pairs
//   team      "For your team" closing line
//   related   "Ask next" buttons

window.SAHID = {
  now: 2026,
  tools: {
    "build_api": {
      "desc": "Backend services and APIs",
      "keys": [
        "backend",
        "api",
        "apis",
        "rest",
        "server",
        "services"
      ],
      "result": "{\n  \"languages\": [\"Go (Gin, Echo)\", \"Node.js (Express, NestJS)\"],\n  \"interfaces\": [\"REST\", \"gRPC\", \"GraphQL\", \"WebSockets\"],\n  \"patterns\":   [\"microservices\", \"event-driven\", \"domain-driven\"],\n  \"confidence\": \"daily driver\"\n}",
      "say": "Go is home turf. Node.js when the team lives in TypeScript. He designs the API first and keeps it boring on purpose."
    },
    "ship_ui": {
      "desc": "Frontends that talk to those APIs",
      "keys": [
        "frontend",
        "front-end",
        "ui",
        "ux",
        "css",
        "components",
        "full-stack",
        "fullstack",
        "full stack"
      ],
      "result": "{\n  \"stack\": [\"React\", \"Next.js\", \"TypeScript\", \"Redux\", \"CSS/SASS\"],\n  \"focus\": [\"reusable components\", \"consistent data handling\", \"A/B tests end to end\"],\n  \"full_stack\": true\n}",
      "say": "Full-stack for real: he ships the endpoint and the component that calls it, then runs the A/B test on both."
    },
    "move_data": {
      "desc": "Databases, caches and queues",
      "keys": [
        "data",
        "database",
        "databases",
        "db",
        "sql",
        "nosql",
        "queue",
        "queues",
        "messaging",
        "cache",
        "caching",
        "storage"
      ],
      "result": "{\n  \"stores\":    [\"PostgreSQL\", \"MySQL\", \"MongoDB\", \"Redis\"],\n  \"messaging\": [\"Kafka\", \"RabbitMQ\", \"Azure Service Bus\", \"SQS/SNS\"],\n  \"habits\":    [\"schema design\", \"query tuning\", \"caching hot paths\"]\n}",
      "say": "Relational, document and streaming: he has run all three in production, and tends to find the slow query before anyone opens a ticket."
    },
    "run_platform": {
      "desc": "Cloud, Kubernetes and delivery",
      "keys": [
        "cloud",
        "devops",
        "infra",
        "infrastructure",
        "platform",
        "deploy",
        "deployment",
        "sre"
      ],
      "result": "{\n  \"orchestration\": [\"Kubernetes\", \"Helm\", \"ArgoCD\", \"Docker\"],\n  \"cloud\":         [\"AWS\", \"Azure\"],\n  \"iac\":           \"Terraform\",\n  \"observability\": [\"Prometheus\", \"Grafana\", \"OpenTelemetry\", \"ELK\"],\n  \"writes_controllers\": true\n}",
      "say": "Not just a YAML user: he has written custom Kubernetes controllers in Go, and an entire operator for fun (see oss://hafen)."
    },
    "wire_agents": {
      "desc": "LLMs, MCP and agent workflows",
      "keys": [
        "machine learning",
        "ml",
        "artificial intelligence"
      ],
      "result": "{\n  \"builds_with\": [\"LLM APIs\", \"MCP\", \"agent workflows\"],\n  \"works_with\":  [\"Claude Code\", \"OpenAI Codex\"],\n  \"serves\":      \"open models on Kubernetes (hafen)\",\n  \"this_page\":   \"an MCP server cosplay\"\n}",
      "say": "He brought coding agents into his team’s daily workflow, and he builds the infrastructure to serve the models too."
    },
    "side_quests": {
      "desc": "What he builds for fun",
      "keys": [
        "oss",
        "open source",
        "open-source",
        "side project",
        "side projects",
        "fun",
        "hobby",
        "hafen",
        "strictgen",
        "github",
        "weekend"
      ],
      "result": "{\n  \"oss://hafen\":     \"Kubernetes operator for serving open LLMs: queue-aware autoscaling, scale to zero, canary rollback\",\n  \"oss://strictgen\": \"One JSON Schema in, strict Rust, Go and TS decoders out that agree on every input\",\n  \"more\":            \"soon\"\n}",
      "say": "Both are things he wished existed at work, so he built them on weekends."
    }
  },
  skills: [
    {
      "name": "Go",
      "tool": "build_api",
      "level": "Core skill",
      "since": 2022,
      "aliases": [
        "go",
        "golang",
        "gin",
        "echo"
      ],
      "intro": "Since 2022, and it has become the language he thinks in for backend work. Three companies in a row have run his Go in production.",
      "say": "What stands out isn’t just that he writes Go, it’s how. He treats a Go codebase as something a whole team has to live with: small, clear packages, shared code pulled out once instead of copied five times, and a profiler open before anyone guesses at performance. He’s comfortable at both ends of the language, from plain HTTP handlers to the concurrency-heavy code behind Kubernetes controllers. He also knows when Go is the right tool and when a Node.js service would ship faster.",
      "approach": [
        "Simple over clever",
        "Measure, then optimize",
        "Refactor toward shared packages",
        "APIs designed for the people calling them",
        "Tests where services meet"
      ],
      "proof": [
        [
          "Refurbed",
          "He consolidated the core search and category APIs into shared Go packages. About 30% less code, and changes now land in one place."
        ],
        [
          "home24",
          "To bring API latency down, he profiled the Go services and fixed what the numbers showed: SQL tuning, plus Redis caching where it actually mattered."
        ],
        [
          "AERQ",
          "Testing depended on physical hardware and slow setups. He wrote a Kubernetes controller in Go that created test environments automatically, cutting setup time by 80%."
        ],
        [
          "oss://hafen",
          "On weekends, a full operator in Go, from reconcile loops to canary analysis. The kind of project you only finish if you enjoy the language."
        ]
      ],
      "team": "Someone who can own a Go service from design to production, and leave the codebase easier to work in than he found it.",
      "related": [
        "Node.js",
        "Microservices",
        "Kubernetes"
      ]
    },
    {
      "name": "Node.js",
      "tool": "build_api",
      "level": "Core skill",
      "since": 2015,
      "aliases": [
        "node",
        "nodejs",
        "node.js",
        "express",
        "nestjs",
        "nest.js"
      ],
      "intro": "Yes. Go leads today, but Node.js never left: it has been part of every role since 2015.",
      "say": "Node.js is the thread through his whole career, which gives him something many Go engineers don’t have: a decade of instinct for the JavaScript ecosystem. He has used it for nearly every kind of backend work: APIs, serverless functions, scheduled data jobs and real-time features. Today he treats Go and Node.js as two tools, not two camps. He picks Go for core services where performance and strict typing matter most, and Node.js where speed of delivery and shared TypeScript win.",
      "approach": [
        "The right runtime for each service",
        "Serverless when it saves money",
        "TypeScript end to end",
        "Real-time features built with care"
      ],
      "proof": [
        [
          "Momos",
          "He moved scheduled Foodpanda and Grab data imports onto Node.js on AWS Lambda. Operating costs dropped 25%, with nothing left running between jobs."
        ],
        [
          "JoomShaper",
          "He led the team building a SaaS platform’s Node.js and MySQL backend, owning milestones and delivery, not just tickets."
        ],
        [
          "AERQ, home24, Refurbed",
          "Node.js services next to Go, used wherever they were the better fit."
        ],
        [
          "Oceanize",
          "Where it started: APIs behind client websites, dashboards and mobile apps."
        ]
      ],
      "team": "A Go engineer who won’t force Go everywhere, and who can work in an existing Node.js codebase from day one.",
      "related": [
        "Go",
        "TypeScript",
        "AWS"
      ]
    },
    {
      "name": "TypeScript",
      "tool": "ship_ui",
      "level": "Strong",
      "since": 2020,
      "aliases": [
        "typescript",
        "ts"
      ],
      "intro": "Yes, on both sides of the stack, and at the level where other developers depend on his types.",
      "say": "Most engineers use TypeScript; fewer design with it. He has built a public SDK that outside developers integrate against, which means treating types as an interface: what should be impossible to get wrong, and what a caller sees when something is wrong. He brings the same mindset to Node.js services and React frontends, where shared types keep both sides honest.",
      "approach": [
        "Types as the contract",
        "Make misuse hard",
        "Shared types across front and back",
        "Strict over permissive"
      ],
      "proof": [
        [
          "AERQ",
          "He built and maintained a TypeScript SDK for third-party app developers. Their integration time dropped by about 40%."
        ],
        [
          "Refurbed",
          "TypeScript frontends wired to Go APIs, with data handled the same way on every page."
        ],
        [
          "oss://strictgen",
          "For fun: a generator whose whole point is that TypeScript, Go and Rust agree on every input. Strict typing, taken seriously."
        ]
      ],
      "team": "Someone who can design APIs and SDKs that other developers enjoy using.",
      "related": [
        "React",
        "Node.js",
        "Go"
      ]
    },
    {
      "name": "JavaScript",
      "tool": "ship_ui",
      "level": "Core skill",
      "since": 2015,
      "aliases": [
        "javascript",
        "js",
        "ecmascript",
        "webpack"
      ],
      "intro": "Every year since 2015. It’s the language underneath most of his career.",
      "say": "JavaScript is the foundation his frontend and Node.js work sits on. Ten years in, the interesting part isn’t the syntax, it’s the runtime and tooling knowledge: why a bundle is slow, how the event loop behaves under load, and where the real performance wins hide.",
      "approach": [
        "Understand the runtime",
        "Fix load time at the build",
        "Typed where it counts"
      ],
      "proof": [
        [
          "JoomShaper",
          "He cut load times by 40% by reworking the Webpack build, a win that came from understanding the tooling rather than the framework."
        ],
        [
          "Oceanize",
          "Where it started: JavaScript on both client and server for client projects."
        ]
      ],
      "team": "Deep fundamentals that make him effective in any JavaScript codebase, old or new.",
      "related": [
        "TypeScript",
        "React",
        "Node.js"
      ]
    },
    {
      "name": "React",
      "tool": "ship_ui",
      "level": "Strong",
      "since": 2018,
      "aliases": [
        "react",
        "reactjs",
        "react.js"
      ],
      "intro": "Yes, React at five companies in a row, mostly as the place where his APIs meet users.",
      "say": "He uses React the way a backend-minded engineer should: components that are reusable, data that flows predictably, and pages that behave the same way everywhere. That discipline pays off in speed. Once the building blocks are right, new features become assembly rather than reinvention.",
      "approach": [
        "Reusable building blocks",
        "Predictable data flow",
        "API and UI designed together",
        "Performance from the start"
      ],
      "proof": [
        [
          "Momos",
          "He built a reusable component library that made frontend development about 30% faster."
        ],
        [
          "JoomShaper",
          "React frontend for a SaaS product, with load times down 40% after build optimizations."
        ],
        [
          "Refurbed",
          "Storefront components connected to Go APIs, with consistent data handling across pages."
        ]
      ],
      "team": "Someone who can ship the UI for his own APIs without handing it off.",
      "related": [
        "TypeScript",
        "Next.js",
        "A/B testing"
      ]
    },
    {
      "name": "Next.js",
      "tool": "ship_ui",
      "level": "Working",
      "aliases": [
        "nextjs",
        "next.js"
      ],
      "say": "Next.js is part of his React toolkit for pages that need server rendering, routing or a fast first load out of the box. He reaches for it when search visibility and initial load time matter.",
      "approach": [
        "Server rendering where it helps",
        "Routing and data fetching"
      ],
      "proof": [],
      "team": "Comfortable on modern React stacks, not just client-side apps.",
      "related": [
        "React",
        "TypeScript"
      ]
    },
    {
      "name": "Redux",
      "tool": "ship_ui",
      "level": "Strong",
      "aliases": [
        "redux"
      ],
      "say": "He has used Redux on large React apps for years, and explored its edges too, publishing a multi-store experiment on GitHub. That makes him good at the real question: how much global state an app actually needs.",
      "approach": [
        "Keep global state small",
        "Predictable updates",
        "Store design for large apps"
      ],
      "proof": [
        [
          "GitHub",
          "redux-multistore: an experiment with multiple Redux stores in one app."
        ]
      ],
      "team": "State management that stays maintainable as an app grows.",
      "related": [
        "React",
        "TypeScript"
      ]
    },
    {
      "name": "A/B testing",
      "tool": "ship_ui",
      "level": "Strong",
      "aliases": [
        "a/b",
        "ab test",
        "ab testing",
        "a/b testing",
        "experiment",
        "experiments",
        "experimentation",
        "growthbook",
        "feature flag",
        "feature flags"
      ],
      "intro": "Yes, end to end, from the backend flag to the results review.",
      "say": "Plenty of engineers can add a feature flag. He runs the whole loop: he sets up the experiment in the backend, ships the UI change, and sits down with product to read the results. When the tooling got in the way, he improved the tooling instead of working around it.",
      "approach": [
        "Own the full experiment loop",
        "Decisions from data",
        "Fix the tooling, not just the test"
      ],
      "proof": [
        [
          "Refurbed",
          "A steady stream of A/B tests, each taken from backend setup to UI change to a results review with product."
        ],
        [
          "Refurbed",
          "He pushed for JSON config support in GrowthBook so teams could set up experiments more flexibly."
        ]
      ],
      "team": "An engineer who connects code to business outcomes, not just tickets.",
      "related": [
        "React",
        "Go"
      ]
    },
    {
      "name": "gRPC",
      "tool": "build_api",
      "level": "Working",
      "aliases": [
        "grpc",
        "protobuf",
        "protocol buffers"
      ],
      "say": "He uses gRPC where services talk to each other and contracts matter: Protocol Buffers as the source of truth, Go services behind them, and a REST gateway for clients that need plain HTTP.",
      "approach": [
        "Contracts first",
        "gRPC inside, REST at the edge"
      ],
      "proof": [
        [
          "GitHub",
          "grpc-mvp-apps: Go microservices over gRPC behind an API gateway, tested with race detection and coverage reports."
        ]
      ],
      "team": "The right protocol for each boundary.",
      "related": [
        "Go",
        "Microservices"
      ]
    },
    {
      "name": "GraphQL",
      "tool": "build_api",
      "level": "Working",
      "aliases": [
        "graphql",
        "apollo"
      ],
      "say": "GraphQL sits in his API toolkit next to REST and gRPC. He picks it when clients need flexible queries over a rich data model, and sticks with REST when they don’t.",
      "approach": [
        "The right API style per client",
        "Schema-first design"
      ],
      "proof": [],
      "team": "Pragmatic API choices instead of one style for everything.",
      "related": [
        "Node.js",
        "React"
      ]
    },
    {
      "name": "WebSockets",
      "tool": "build_api",
      "level": "Production",
      "aliases": [
        "websocket",
        "websockets",
        "socket.io",
        "real-time",
        "realtime",
        "real time"
      ],
      "intro": "Yes, in production, more than once.",
      "say": "Real-time features look simple in a demo and get hard in production: dropped connections, reconnects, fan-out to many clients, and keeping live data consistent with the database. He has shipped them in two very different products, so he knows where those problems hide.",
      "approach": [
        "Plan for reconnects",
        "Events as the source of updates",
        "Consistency over cleverness"
      ],
      "proof": [
        [
          "AERQ",
          "Real-time WebSocket services and event-driven flows for in-flight entertainment systems."
        ],
        [
          "Momos",
          "Live data updates pushed to users over WebSockets."
        ]
      ],
      "team": "Real-time features that survive real users.",
      "related": [
        "Kafka",
        "Node.js"
      ]
    },
    {
      "name": "Microservices",
      "tool": "build_api",
      "level": "Core skill",
      "aliases": [
        "microservice",
        "microservices",
        "event-driven",
        "event driven",
        "distributed",
        "distributed systems",
        "ddd",
        "domain-driven",
        "system design",
        "architecture"
      ],
      "intro": "Yes, it’s the thread through his last three companies.",
      "say": "He designs services the way they will actually be run: boundaries drawn around the business domain, communication through events where it makes sense, and retries and partial failure planned from day one rather than after the first incident. He’s just as comfortable with the less glamorous parts, like authentication and access control that work across many services.",
      "approach": [
        "Boundaries follow the domain",
        "Events over tight coupling",
        "Design for partial failure",
        "Security across services"
      ],
      "proof": [
        [
          "Refurbed",
          "Go services behind the core storefront, with shared packages so related services stay consistent."
        ],
        [
          "home24",
          "Event-driven microservices on Azure Service Bus, plus a multi-portal platform where each portal has its own authentication and role-based access."
        ],
        [
          "AERQ",
          "Go microservices for in-flight entertainment systems, connected with Kafka, RabbitMQ and WebSockets."
        ]
      ],
      "team": "An engineer who can design a distributed system, not just add another service to one.",
      "related": [
        "Kafka",
        "Kubernetes",
        "Go"
      ]
    },
    {
      "name": "PostgreSQL",
      "tool": "move_data",
      "level": "Strong",
      "since": 2021,
      "aliases": [
        "postgres",
        "postgresql",
        "psql"
      ],
      "intro": "Yes, it’s his go-to database, used in production at four companies.",
      "say": "He works with PostgreSQL well past CRUD. He designs schemas around how data is actually read, reads query plans before adding indexes, and treats migrations as part of the deploy rather than a risky manual step. When an API is slow, the database is one of the first places he looks, and often where the biggest wins are.",
      "approach": [
        "Schema follows access patterns",
        "EXPLAIN before indexing",
        "Migrations in the pipeline",
        "Cache only what’s hot"
      ],
      "proof": [
        [
          "Momos",
          "He redesigned the database schemas and made queries about 60% faster."
        ],
        [
          "home24",
          "Go and PostgreSQL services on Azure, with automated migrations and SQL tuning that cut API latency."
        ],
        [
          "AERQ",
          "PostgreSQL behind Go microservices for in-flight entertainment systems."
        ],
        [
          "Refurbed",
          "PostgreSQL behind the Go storefront APIs."
        ]
      ],
      "team": "Someone who finds and fixes the slow query before it becomes an incident.",
      "related": [
        "Redis",
        "MySQL",
        "Go"
      ]
    },
    {
      "name": "MySQL",
      "tool": "move_data",
      "level": "Strong",
      "since": 2015,
      "aliases": [
        "mysql",
        "mariadb"
      ],
      "intro": "Yes. It was his main database for the first six years of his career.",
      "say": "MySQL is where his relational instincts were formed: modeling, indexing, and keeping queries fast as data grows. That foundation is why he moves between MySQL and PostgreSQL without friction, and works comfortably in older codebases built on it.",
      "approach": [
        "Solid relational modeling",
        "Indexes that match the queries",
        "At home in legacy schemas"
      ],
      "proof": [
        [
          "Oceanize",
          "MySQL behind Laravel and CakePHP projects for remote clients."
        ],
        [
          "JoomShaper",
          "MySQL backing the Node.js services of a SaaS platform."
        ]
      ],
      "team": "Strong relational fundamentals, whatever the database.",
      "related": [
        "PostgreSQL",
        "Node.js"
      ]
    },
    {
      "name": "MongoDB",
      "tool": "move_data",
      "level": "Working",
      "since": 2015,
      "aliases": [
        "mongo",
        "mongodb",
        "mongoose"
      ],
      "say": "He used MongoDB with Node.js early in his career for dashboards and mobile APIs. That left him with a clear sense of when a document store fits, and when the data really wants to be relational.",
      "approach": [
        "Documents where they fit",
        "Relational when they don’t"
      ],
      "proof": [
        [
          "Oceanize",
          "Dashboards and mobile APIs built on Node.js and MongoDB."
        ]
      ],
      "team": "Good judgment on picking the right database for the data.",
      "related": [
        "Node.js",
        "PostgreSQL"
      ]
    },
    {
      "name": "Redis",
      "tool": "move_data",
      "level": "Strong",
      "aliases": [
        "redis"
      ],
      "intro": "Yes, mostly as a precise tool for latency.",
      "say": "He uses Redis the way it should be used: as a cache in front of genuinely hot paths, chosen after profiling shows where the time goes, and paired with query tuning rather than hiding a slow database. That keeps caches small and invalidation manageable.",
      "approach": [
        "Profile first, cache second",
        "Cache hot paths only",
        "Plan invalidation up front"
      ],
      "proof": [
        [
          "home24",
          "He cut API latency by combining Redis caching with SQL tuning and profiling of Go services."
        ]
      ],
      "team": "Faster APIs without a fragile caching layer.",
      "related": [
        "PostgreSQL",
        "Go"
      ]
    },
    {
      "name": "Kafka",
      "tool": "move_data",
      "level": "Production",
      "aliases": [
        "kafka"
      ],
      "intro": "Yes, in production.",
      "say": "He thinks in events, consumers and failure modes rather than just topics. That’s what matters once real traffic arrives: what happens when a consumer falls behind, a message arrives twice, or a downstream service is down.",
      "approach": [
        "Events as the contract",
        "Consumers that tolerate retries",
        "Async where it decouples"
      ],
      "proof": [
        [
          "AERQ",
          "Event-driven flows on Kafka and RabbitMQ for in-flight entertainment systems."
        ]
      ],
      "team": "Event-driven systems that stay reliable under load.",
      "related": [
        "RabbitMQ",
        "Microservices",
        "Azure Service Bus"
      ]
    },
    {
      "name": "RabbitMQ",
      "tool": "move_data",
      "level": "Production",
      "aliases": [
        "rabbitmq",
        "rabbit",
        "amqp"
      ],
      "say": "He has run RabbitMQ in production alongside Kafka, which gives him a practical sense of when you want a work queue and when you want an event log, and the experience to pick correctly.",
      "approach": [
        "Queue or log: pick deliberately",
        "Routing and retries"
      ],
      "proof": [
        [
          "AERQ",
          "Event-driven flows using RabbitMQ next to Kafka."
        ]
      ],
      "team": "The right messaging tool for each job.",
      "related": [
        "Kafka",
        "Microservices"
      ]
    },
    {
      "name": "Azure Service Bus",
      "tool": "move_data",
      "level": "Production",
      "aliases": [
        "service bus",
        "servicebus"
      ],
      "say": "He designed event-driven microservices on Azure Service Bus with reliability in mind: messages that aren’t lost when a service restarts or slows down, and services that don’t need to know about each other.",
      "approach": [
        "Reliable async processing",
        "Decoupled services"
      ],
      "proof": [
        [
          "home24",
          "Event-driven microservices on Service Bus for reliable async processing."
        ]
      ],
      "team": "Event-driven design that carries over to any cloud.",
      "related": [
        "Azure",
        "Kafka"
      ]
    },
    {
      "name": "SQS/SNS",
      "tool": "move_data",
      "level": "Working",
      "aliases": [
        "sqs",
        "sns"
      ],
      "say": "SQS and SNS are part of his AWS toolkit: the AWS-native way to queue work and fan out events, built on the same ideas he has used with Kafka, RabbitMQ and Service Bus.",
      "approach": [
        "Queues and fan-out on AWS"
      ],
      "proof": [],
      "team": "Messaging experience that transfers across clouds.",
      "related": [
        "AWS",
        "Kafka"
      ]
    },
    {
      "name": "Kubernetes",
      "tool": "run_platform",
      "level": "Core skill",
      "since": 2022,
      "aliases": [
        "kubernetes",
        "k8s",
        "kubectl",
        "k3s",
        "eks",
        "aks",
        "crd",
        "crds"
      ],
      "intro": "Yes, and deeper than most application engineers.",
      "say": "He doesn’t just deploy to Kubernetes, he extends it. Writing a custom controller and a full operator means he understands how the cluster actually makes decisions: reconcile loops, custom resources, and what happens when things fail halfway. That depth shows up in everyday work too: when a deployment misbehaves, he can work out why.",
      "approach": [
        "Automate with controllers",
        "Design custom resources",
        "Scale on the right signals",
        "Own the deployment"
      ],
      "proof": [
        [
          "AERQ",
          "He wrote a custom controller that set up test environments automatically, cutting setup time by 80%, and built a Kubernetes-based virtual test environment so engineers could test without physical hardware."
        ],
        [
          "home24",
          "Go services deployed and run on Kubernetes."
        ],
        [
          "oss://hafen",
          "For fun: an operator that serves LLMs, with queue-aware autoscaling, scale to zero and automatic canary rollback."
        ]
      ],
      "team": "An application engineer who’s fully at home in the cluster his code runs on.",
      "related": [
        "Helm",
        "Go",
        "Terraform"
      ]
    },
    {
      "name": "Docker",
      "tool": "run_platform",
      "level": "Strong",
      "aliases": [
        "docker",
        "container",
        "containers",
        "docker compose"
      ],
      "say": "Containers are simply how he ships. He keeps images lean and builds reproducible, and he cares about the developer side too: a new engineer should get a working local environment in minutes, not days.",
      "approach": [
        "Reproducible builds",
        "Fast local setup",
        "Containers in CI/CD"
      ],
      "proof": [
        [
          "home24",
          "Container-based CI/CD, plus CLI tools that set up local infrastructure automatically so developers could get a working environment fast."
        ]
      ],
      "team": "Smoother onboarding and fewer works-on-my-machine bugs.",
      "related": [
        "Kubernetes",
        "CI/CD"
      ]
    },
    {
      "name": "Helm",
      "tool": "run_platform",
      "level": "Strong",
      "aliases": [
        "helm",
        "helm chart",
        "helm charts"
      ],
      "say": "He packages software for other people to install, which is a different skill from writing a chart for yourself: sane defaults, values that don’t surprise anyone, and a one-command install.",
      "approach": [
        "Sane defaults",
        "One-command installs"
      ],
      "proof": [
        [
          "oss://hafen",
          "Installs with a single helm install and is published on Artifact Hub."
        ]
      ],
      "team": "Deployments other teams can actually reuse.",
      "related": [
        "Kubernetes",
        "ArgoCD"
      ]
    },
    {
      "name": "ArgoCD",
      "tool": "run_platform",
      "level": "Working",
      "aliases": [
        "argo",
        "argocd",
        "gitops"
      ],
      "say": "ArgoCD is how he likes Kubernetes delivery to work: Git as the source of truth, with the cluster reconciling to it, so every change is reviewable and easy to roll back.",
      "approach": [
        "Git as the source of truth",
        "Reviewable deploys"
      ],
      "proof": [],
      "team": "Calm, auditable deployments.",
      "related": [
        "Kubernetes",
        "Helm"
      ]
    },
    {
      "name": "Terraform",
      "tool": "run_platform",
      "level": "Strong",
      "aliases": [
        "terraform",
        "iac",
        "infrastructure as code",
        "opentofu"
      ],
      "intro": "Yes, across real multi-environment setups.",
      "say": "He manages infrastructure as code across real environments, not just a sandbox. That means handling the parts that make Terraform hard: modules that stay reusable, state that stays safe, and promotion from dev to staging without surprises.",
      "approach": [
        "Everything as code",
        "The same setup in every environment",
        "Small, reviewable changes"
      ],
      "proof": [
        [
          "home24",
          "He managed Azure infrastructure with Terraform across dev, UAT and staging, with database migrations automated in the pipeline."
        ],
        [
          "AERQ",
          "Cloud infrastructure for the in-flight platform managed as code with Terraform."
        ]
      ],
      "team": "Infrastructure changes that go through review like any other code.",
      "related": [
        "Azure",
        "Kubernetes"
      ]
    },
    {
      "name": "AWS",
      "tool": "run_platform",
      "level": "Strong",
      "since": 2018,
      "aliases": [
        "aws",
        "amazon web services",
        "lambda",
        "ec2",
        "rds",
        "s3",
        "cloudwatch",
        "api gateway",
        "serverless"
      ],
      "intro": "Yes, since 2018, both the classic way and serverless.",
      "say": "He has used AWS both ways: EC2, RDS and S3 behind a CI/CD pipeline, and serverless with Lambda. He pays attention to the bill as well as the architecture, which is how one of his projects ended up 25% cheaper to run.",
      "approach": [
        "Serverless where it pays off",
        "Cost as a design input",
        "Automated delivery to AWS"
      ],
      "proof": [
        [
          "Momos",
          "Node.js services on Lambda that cut operating costs by 25%."
        ],
        [
          "JoomShaper",
          "Jenkins CI/CD to EC2, RDS and S3 for staging and production."
        ]
      ],
      "team": "Cloud architecture that keeps an eye on cost.",
      "related": [
        "Node.js",
        "Terraform",
        "Azure"
      ]
    },
    {
      "name": "Azure",
      "tool": "run_platform",
      "level": "Strong",
      "since": 2022,
      "aliases": [
        "azure",
        "microsoft azure"
      ],
      "intro": "Yes, at two companies, end to end.",
      "say": "He has built and run production systems on Azure across the full picture: services, messaging, infrastructure as code and monitoring. That breadth means he can take a new service live on Azure himself.",
      "approach": [
        "Infrastructure as code",
        "Managed messaging",
        "Observability built in"
      ],
      "proof": [
        [
          "home24",
          "A platform on Azure with Service Bus, Terraform-managed environments, automated migrations and Log Analytics."
        ],
        [
          "AERQ",
          "Services and environments for the in-flight platform running on Azure."
        ]
      ],
      "team": "Can take a service from idea to running on Azure.",
      "related": [
        "Terraform",
        "Azure Service Bus",
        "AWS"
      ]
    },
    {
      "name": "CI/CD",
      "tool": "run_platform",
      "level": "Strong",
      "aliases": [
        "ci/cd",
        "cicd",
        "ci",
        "cd",
        "pipeline",
        "pipelines",
        "jenkins",
        "github actions",
        "gitlab ci"
      ],
      "intro": "Yes, and he treats the pipeline as a product.",
      "say": "Slow or flaky pipelines tax every engineer on a team, every day. He invests in them accordingly: faster builds, automated migrations, and deploys that are boring in the best way. The results are measurable.",
      "approach": [
        "Fast feedback",
        "Boring, repeatable deploys",
        "Automate the risky steps"
      ],
      "proof": [
        [
          "AERQ",
          "He optimized the CI/CD pipelines and made deployments 40% faster."
        ],
        [
          "home24",
          "Container-based CI/CD with database migrations automated in the pipeline."
        ],
        [
          "JoomShaper",
          "He set up Jenkins CI/CD to AWS for staging and production."
        ]
      ],
      "team": "A team that ships more often, with less stress.",
      "related": [
        "Docker",
        "Kubernetes"
      ]
    },
    {
      "name": "Prometheus & Grafana",
      "tool": "run_platform",
      "level": "Production",
      "aliases": [
        "prometheus",
        "grafana",
        "monitoring",
        "observability",
        "metrics",
        "dashboards"
      ],
      "say": "He sets up observability so production stops being a black box: metrics that answer real questions, and dashboards people actually open during an incident.",
      "approach": [
        "Measure what matters",
        "Dashboards for incidents, not decoration"
      ],
      "proof": [
        [
          "AERQ",
          "He added Prometheus and Grafana for clear visibility into production."
        ],
        [
          "oss://hafen",
          "Ships Prometheus metrics and a ready-made Grafana dashboard with its Helm chart."
        ]
      ],
      "team": "Problems spotted on a dashboard, not in a user complaint.",
      "related": [
        "OpenTelemetry & ELK",
        "Kubernetes"
      ]
    },
    {
      "name": "OpenTelemetry & ELK",
      "tool": "run_platform",
      "level": "Working",
      "aliases": [
        "opentelemetry",
        "otel",
        "tracing",
        "elk",
        "elasticsearch",
        "kibana",
        "logging",
        "log analytics"
      ],
      "say": "Beyond metrics, he works with tracing through OpenTelemetry and logs through ELK and Azure Log Analytics, so a single request can be followed across services when something goes wrong.",
      "approach": [
        "Trace across services",
        "Logs you can search"
      ],
      "proof": [
        [
          "home24",
          "Azure Log Analytics for the platform’s services."
        ]
      ],
      "team": "Faster debugging in distributed systems.",
      "related": [
        "Prometheus & Grafana",
        "Microservices"
      ]
    },
    {
      "name": "LLM APIs",
      "tool": "wire_agents",
      "level": "Strong",
      "aliases": [
        "llm",
        "llms",
        "ai",
        "genai",
        "gen ai",
        "gpt",
        "openai",
        "rag",
        "vllm",
        "model serving",
        "inference"
      ],
      "intro": "Yes, from both sides: using models and serving them.",
      "say": "Most engineers working with AI either build on top of an API or run the infrastructure. He has done both: building workflows on LLM APIs, bringing AI tools into a team’s daily work and, on weekends, writing the Kubernetes operator that serves open models.",
      "approach": [
        "Practical over hype",
        "Agents in real workflows",
        "Self-hosted models when it makes sense"
      ],
      "proof": [
        [
          "Refurbed",
          "He brought Claude Code and Codex into the team’s daily workflow."
        ],
        [
          "oss://hafen",
          "For fun: a Kubernetes operator for serving open LLMs with vLLM, scaling on queue depth and down to zero when idle."
        ]
      ],
      "team": "Someone who can help a team adopt AI where it genuinely helps.",
      "related": [
        "MCP",
        "Kubernetes",
        "AI coding agents"
      ]
    },
    {
      "name": "MCP",
      "tool": "wire_agents",
      "level": "Working",
      "aliases": [
        "mcp",
        "model context protocol"
      ],
      "say": "He uses MCP to connect tools to agent workflows. And yes, this whole page is a small MCP server in costume: his skills, exposed as tools an agent can call.",
      "approach": [
        "Tools for agents",
        "Small, focused servers"
      ],
      "proof": [
        [
          "this page",
          "Skills exposed as tools, with answers drawn from a structured skill graph."
        ]
      ],
      "team": "Hands-on with how agents actually connect to systems.",
      "related": [
        "LLM APIs",
        "AI coding agents"
      ]
    },
    {
      "name": "AI coding agents",
      "tool": "wire_agents",
      "level": "Strong",
      "aliases": [
        "claude",
        "claude code",
        "codex",
        "copilot",
        "cursor",
        "agent",
        "agents",
        "agentic",
        "vibe coding"
      ],
      "intro": "Yes, and he brought them to his team.",
      "say": "Using a coding agent yourself is easy. Getting a whole team to benefit is harder: knowing where agents help, where they don’t, and how to review what they write. He led that adoption, which says as much about his engineering judgment as about the tools.",
      "approach": [
        "Agents for the repetitive parts",
        "Review everything",
        "Share what works"
      ],
      "proof": [
        [
          "Refurbed",
          "He brought Claude Code and Codex into the team’s daily workflow."
        ]
      ],
      "team": "A team that gets faster with AI without lowering the bar.",
      "related": [
        "LLM APIs",
        "MCP"
      ]
    },
    {
      "name": "Testing",
      "tool": "build_api",
      "level": "Solid",
      "aliases": [
        "test",
        "tests",
        "testing",
        "jest",
        "unit test",
        "unit tests",
        "integration test",
        "integration tests",
        "tdd"
      ],
      "say": "He tests at the level that catches real bugs: unit tests for logic, integration tests where services meet. On his own projects he goes further: strictgen is backed by a conformance suite and a differential fuzzer.",
      "approach": [
        "Test where bugs hide",
        "Integration tests at the boundaries",
        "Automated in CI"
      ],
      "proof": [
        [
          "oss://strictgen",
          "A conformance suite and a differential fuzzer that check three languages agree."
        ],
        [
          "GitHub",
          "Go services tested with race detection and coverage reports."
        ]
      ],
      "team": "Code that’s safe to change.",
      "related": [
        "Go",
        "CI/CD"
      ]
    },
    {
      "name": "PHP",
      "tool": "build_api",
      "level": "Earlier career",
      "since": 2015,
      "aliases": [
        "php",
        "laravel",
        "cakephp",
        "wordpress",
        "symfony"
      ],
      "say": "PHP is where he learned to ship for real customers: Laravel and CakePHP for clients, then product features that moved revenue. Today he reaches for Go and Node.js, but he can still read, fix and modernize a PHP codebase.",
      "approach": [
        "Ship for real users",
        "Modernize gradually"
      ],
      "proof": [
        [
          "Oceanize",
          "Client websites and APIs with Laravel and CakePHP."
        ],
        [
          "JoomShaper",
          "PHP and React features that helped grow sales by 35%."
        ]
      ],
      "team": "Comfortable with legacy code, and with moving on from it.",
      "related": [
        "Go",
        "MySQL"
      ]
    }
  ],
  unknown: [
    {
      "name": "Rust",
      "aliases": [
        "rust"
      ],
      "say": "Rust isn’t one of his listed skills, though strictgen generates strict Rust decoders, so he reads it comfortably. For systems work he reaches for Go."
    },
    {
      "name": "Python",
      "aliases": [
        "python",
        "django",
        "flask",
        "fastapi"
      ],
      "say": "Python isn’t on his list. His backend languages are Go and Node.js, which cover the same ground for services and tooling."
    },
    {
      "name": "Java",
      "aliases": [
        "java",
        "spring",
        "spring boot",
        "kotlin",
        "jvm"
      ],
      "say": "No JVM in his background. He covers the same ground with Go and Node.js."
    },
    {
      "name": ".NET",
      "aliases": [
        "c#",
        ".net",
        "dotnet",
        "asp.net"
      ],
      "say": ".NET isn’t in his background, though he has shipped plenty on Azure with Go."
    },
    {
      "name": "Vue",
      "aliases": [
        "vue",
        "vuejs",
        "vue.js",
        "nuxt"
      ],
      "say": "He has touched Vue, but React is clearly his main frontend."
    },
    {
      "name": "Angular",
      "aliases": [
        "angular",
        "svelte"
      ],
      "say": "Not in his background; React is his frontend of choice."
    },
    {
      "name": "GCP",
      "aliases": [
        "gcp",
        "google cloud",
        "gke",
        "bigquery"
      ],
      "say": "His cloud experience is AWS and Azure. The Kubernetes depth carries over to GKE, though."
    },
    {
      "name": "Mobile",
      "aliases": [
        "ios",
        "android",
        "swift",
        "flutter",
        "react native",
        "mobile app",
        "mobile apps"
      ],
      "say": "He has built the APIs behind mobile apps, not the native apps themselves."
    },
    {
      "name": "Other",
      "aliases": [
        "ruby",
        "rails",
        "scala",
        "elixir",
        "haskell",
        "c\\+\\+",
        "cpp",
        "solidity",
        "blockchain",
        "cobol"
      ],
      "say": "That one isn’t in his background. Worth asking him directly; he picks things up fast."
    }
  ]
};

// Answer for "What is he best at?"
window.SAHID.bestAt = {
  "receipt": "found · Go backends · distributed systems · end-to-end delivery",
  "intro": "His real strength is backend engineering: designing Go services and APIs, connecting them into reliable distributed systems, and taking them all the way to production.",
  "card": {
    "name": "Backend systems, end to end",
    "level": "Core strength",
    "badge": "Core strength · 10+ years",
    "say": "Sahid is at his best designing the backend a product runs on. He builds clean APIs in Go and Node.js, models the data in PostgreSQL, and connects services with events and queues so they stay reliable under real traffic. He profiles and tunes until latency drops, and he’s at home in Kubernetes and the cloud too, so he can take a service all the way to production himself. When a feature needs a UI, he can build that part as well.",
    "proof": [
      [
        "Refurbed",
        "Go REST APIs for the core storefront; led the refactor of search and category APIs into shared Go packages, about 30% less code."
      ],
      [
        "home24",
        "Event-driven Go microservices on Azure Service Bus with PostgreSQL; designed a multi-portal platform with its own auth and role-based access per portal."
      ],
      [
        "AERQ",
        "Go microservices for in-flight entertainment systems, plus a custom Kubernetes controller that cut test environment setup by 80%."
      ],
      [
        "Momos",
        "Node.js services on AWS Lambda and PostgreSQL with scheduled data imports, cutting operating costs by 25%; a schema redesign made queries about 60% faster."
      ],
      [
        "oss://hafen",
        "For fun: a Kubernetes operator that serves open LLMs, from design to Helm chart to docs."
      ],
      [
        "oss://strictgen",
        "For fun: one JSON Schema in, Rust, Go and TypeScript decoders out that agree on every input."
      ]
    ],
    "related": [
      "Go",
      "Microservices",
      "PostgreSQL"
    ],
    "approach": [
      "APIs designed for the people calling them",
      "Events over tight coupling",
      "Measure, then optimize",
      "Cost and latency as design inputs",
      "Own it all the way to production"
    ],
    "team": "Someone who can own a backend service from design to production, and build the UI for it when needed."
  }
};
