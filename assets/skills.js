// Skill graph for the agent on the home page.
// Written from Sahid’s CV. `since` is the first year a skill shows up in his work.
// Edit freely: every answer the agent gives comes from this file.

window.SAHID = {
  "now": 2026,
  "tools": {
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
  "skills": [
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
      "say": "Go has been his main backend language across his last three companies, used side by side with Node.js. He uses it for everything from REST APIs to Kubernetes controllers, and cares about the parts that keep services healthy over time: clear package boundaries, profiling under load, and code that stays easy to change.",
      "can": [
        "REST and gRPC APIs",
        "Concurrency and profiling",
        "Shared packages and large refactors",
        "Kubernetes controllers",
        "Unit and integration tests"
      ],
      "proof": [
        [
          "Refurbed",
          "Led the refactor of the core search and category APIs into shared Go packages, about 30% less code."
        ],
        [
          "home24",
          "Event-driven Go services on Azure; cut API latency by profiling and tuning them."
        ],
        [
          "AERQ",
          "Wrote a custom Kubernetes controller in Go that cut test environment setup by 80%."
        ],
        [
          "oss://hafen",
          "A complete LLM-serving operator, written in Go."
        ]
      ],
      "related": [
        "Node.js",
        "Kubernetes",
        "PostgreSQL"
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
      "say": "Yes, Node.js runs through almost his entire career, over ten years in production. Recently Go has taken the lead, but he still builds with Node.js side by side, so he can pick the right runtime per service instead of forcing one everywhere.",
      "can": [
        "Express and NestJS APIs",
        "Serverless on AWS Lambda",
        "Scheduled data imports",
        "Real-time WebSockets",
        "Mixed Go + Node.js systems"
      ],
      "proof": [
        [
          "AERQ, home24, Refurbed",
          "Node.js services alongside Go in his last three companies."
        ],
        [
          "Momos",
          "Node.js services on AWS Lambda and PostgreSQL, including scheduled Foodpanda and Grab imports; operating costs down 25%."
        ],
        [
          "JoomShaper",
          "Node.js and MySQL backend for a SaaS platform."
        ],
        [
          "Oceanize",
          "APIs behind websites, dashboards and mobile apps."
        ]
      ],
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
      "say": "He writes TypeScript on both sides of the stack, and he has designed public APIs with it. That is a different skill from just using it: a developer-facing SDK has to be typed so that other people can’t misuse it.",
      "can": [
        "Typed SDK and API design",
        "React frontends",
        "Node.js services",
        "Types shared across front and back"
      ],
      "proof": [
        [
          "AERQ",
          "Built and maintained a TypeScript SDK for third-party developers, cutting their integration time by about 40%."
        ],
        [
          "Refurbed",
          "Storefront features wired to Go APIs."
        ],
        [
          "oss://strictgen",
          "Generates strict TypeScript decoders from a JSON Schema."
        ]
      ],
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
      "say": "JavaScript runs through his whole career, from 2015 client projects to today’s React frontends. He knows the tooling underneath too, which is where real performance wins usually hide.",
      "can": [
        "Modern JS and tooling",
        "Bundle and load-time optimization",
        "Browser and Node runtimes"
      ],
      "proof": [
        [
          "JoomShaper",
          "Cut load times by 40% with Webpack optimizations."
        ]
      ],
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
      "say": "React has been his frontend of choice for years, across five companies in a row. His focus is reusable components and consistent data handling, so features ship faster and every page behaves the same way.",
      "can": [
        "Reusable component libraries",
        "State management with Redux",
        "API integration",
        "A/B-tested UI changes",
        "Load-time performance"
      ],
      "proof": [
        [
          "Momos",
          "Built a component library that made frontend work about 30% faster."
        ],
        [
          "JoomShaper",
          "React frontend for a SaaS product; load times down 40%."
        ],
        [
          "Refurbed",
          "Reusable storefront components connected to backend APIs."
        ]
      ],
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
      "say": "Next.js is part of his frontend toolkit alongside React and TypeScript, for when a page needs server rendering or routing out of the box.",
      "can": [
        "Server-rendered React",
        "Routing and data fetching"
      ],
      "proof": [],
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
      "say": "He has used Redux for years on complex React apps, and even published a multi-store Redux experiment on GitHub to push its limits.",
      "can": [
        "Predictable app state",
        "Store design for large apps"
      ],
      "proof": [
        [
          "GitHub",
          "redux-multistore: multiple Redux stores in one app."
        ]
      ],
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
      "say": "He runs experiments end to end, which is rarer than it sounds: backend setup, the UI change, and reading the results with product afterwards. He also improves the tooling when it gets in the way.",
      "can": [
        "Experiment setup end to end",
        "Feature flags",
        "Reading results with product"
      ],
      "proof": [
        [
          "Refurbed",
          "A steady stream of A/B tests from backend to UI, reviewed with product."
        ],
        [
          "Refurbed",
          "Pushed for JSON config support in GrowthBook so teams could set up experiments more flexibly."
        ]
      ],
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
      "say": "He uses gRPC with Protocol Buffers for service-to-service calls, typically with Go services behind a REST gateway for public clients.",
      "can": [
        "Protobuf contracts",
        "Go gRPC services",
        "REST gateways"
      ],
      "proof": [
        [
          "GitHub",
          "grpc-mvp-apps: Go microservices over gRPC with an API gateway."
        ]
      ],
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
      "say": "GraphQL sits in his API toolkit next to REST and gRPC; he picks whichever fits the client, rather than one for everything.",
      "can": [
        "Schema design",
        "Resolvers in Node.js"
      ],
      "proof": [],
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
      "say": "He has shipped real-time features in production more than once, so he knows the hard parts: connection lifecycles, fan-out, and keeping live data consistent.",
      "can": [
        "Real-time services",
        "Live data updates",
        "Event-driven fan-out"
      ],
      "proof": [
        [
          "AERQ",
          "Real-time WebSocket services and event-driven flows for in-flight systems."
        ],
        [
          "Momos",
          "WebSocket features for live data updates."
        ]
      ],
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
      "say": "Distributed systems are the thread through his last three companies. He draws service boundaries around the domain, connects services with events, and plans for retries and partial failure from day one instead of after the first incident.",
      "can": [
        "Domain-driven service boundaries",
        "Event-driven messaging",
        "Async reliability patterns",
        "Auth and RBAC across services"
      ],
      "proof": [
        [
          "Refurbed",
          "Go services behind the core storefront, with search and category APIs refactored into shared packages."
        ],
        [
          "home24",
          "Event-driven microservices on Azure Service Bus; a multi-portal platform with independent auth and role-based access per portal."
        ],
        [
          "AERQ",
          "Go microservices with Kafka, RabbitMQ and WebSockets."
        ]
      ],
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
      "say": "Yes, PostgreSQL is one of his strongest data skills, used in production at four companies over five years. He goes well past CRUD: designing schemas that fit the domain, reading query plans, tuning indexes and slow queries, and shipping migrations safely.",
      "can": [
        "Schema design",
        "Query optimization with EXPLAIN",
        "Indexing strategy",
        "Safe automated migrations",
        "Caching in front of hot queries"
      ],
      "proof": [
        [
          "Refurbed",
          "PostgreSQL behind the Go storefront APIs."
        ],
        [
          "Momos",
          "Redesigned the database schemas, making queries about 60% faster."
        ],
        [
          "AERQ",
          "PostgreSQL behind Go microservices for in-flight entertainment systems."
        ],
        [
          "home24",
          "Go and Postgres services on Azure with automated migrations; SQL tuning to cut API latency."
        ]
      ],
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
      "say": "Yes, MySQL was his main database for the first six years of his career, from client projects to a SaaS platform. The relational fundamentals are second nature, and he moves between MySQL and Postgres without friction.",
      "can": [
        "Relational modeling",
        "Query tuning and indexing",
        "Node.js and PHP integration"
      ],
      "proof": [
        [
          "Oceanize",
          "MySQL behind Laravel and CakePHP client projects."
        ],
        [
          "JoomShaper",
          "Node.js and MySQL backend for a SaaS platform."
        ]
      ],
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
      "say": "He used MongoDB with Node.js early in his career for dashboards and mobile APIs, so he knows when a document store fits and, just as importantly, when it doesn’t.",
      "can": [
        "Document modeling",
        "Node.js APIs on Mongo"
      ],
      "proof": [
        [
          "Oceanize",
          "Dashboards and mobile APIs with Node.js and MongoDB."
        ]
      ],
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
      "say": "He uses Redis the way it should be used: as a cache in front of genuinely hot paths, combined with query tuning and profiling, not as a band-aid over a slow database.",
      "can": [
        "Caching hot paths",
        "Cache invalidation",
        "Latency reduction"
      ],
      "proof": [
        [
          "home24",
          "Cut API latency with Redis caching, SQL tuning and profiling of Go services."
        ]
      ],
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
      "say": "Yes, he has run Kafka in production. He thinks in events, consumers and failure modes rather than just topics, which is what matters once real traffic arrives.",
      "can": [
        "Event-driven design",
        "Producers and consumers",
        "Async processing"
      ],
      "proof": [
        [
          "AERQ",
          "Event-driven flows on Kafka and RabbitMQ for in-flight entertainment systems."
        ]
      ],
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
      "say": "He has used RabbitMQ in production next to Kafka, so he can explain when you want a work queue and when you want a log.",
      "can": [
        "Work queues",
        "Routing and retries"
      ],
      "proof": [
        [
          "AERQ",
          "Event-driven flows with RabbitMQ and Kafka."
        ]
      ],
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
      "say": "He designed event-driven microservices on Azure Service Bus, focused on reliable async processing rather than fire-and-forget.",
      "can": [
        "Reliable async messaging",
        "Event-driven services on Azure"
      ],
      "proof": [
        [
          "home24",
          "Event-driven microservices on Service Bus for reliable async processing."
        ]
      ],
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
      "say": "SQS and SNS are part of his AWS messaging toolkit, the AWS-native cousins of the queues he has run elsewhere.",
      "can": [
        "Queues and fan-out on AWS"
      ],
      "proof": [],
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
      "say": "Yes, and deeper than most application engineers. He doesn’t just deploy to Kubernetes, he extends it: he has written custom controllers and a full operator, so he understands reconcile loops, CRDs and how the cluster actually makes decisions.",
      "can": [
        "Custom controllers and operators",
        "CRD design",
        "Autoscaling strategies",
        "Helm packaging",
        "Virtual test environments"
      ],
      "proof": [
        [
          "home24",
          "Go services deployed and run on Kubernetes."
        ],
        [
          "AERQ",
          "Custom controller that cut test environment setup by 80%; a K8s-based virtual test environment that replaced physical hardware."
        ],
        [
          "oss://hafen",
          "An operator for LLM serving: queue-aware autoscaling, scale to zero, canary rollback."
        ]
      ],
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
      "say": "Containers are the default in everything he ships, from local developer setups to container-based CI/CD.",
      "can": [
        "Lean images",
        "Local dev environments",
        "Container-based CI/CD"
      ],
      "proof": [
        [
          "home24",
          "Container-based CI/CD and CLI tools that set up local infrastructure automatically."
        ]
      ],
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
      "say": "He packages software for other people to install with Helm, which means thinking about sane defaults and values that don’t surprise anyone.",
      "can": [
        "Chart design",
        "Release packaging"
      ],
      "proof": [
        [
          "oss://hafen",
          "Installs with a single helm install, published on Artifact Hub."
        ]
      ],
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
      "say": "ArgoCD is how he likes Kubernetes delivery to work: Git as the source of truth, with the cluster reconciling to it.",
      "can": [
        "GitOps delivery"
      ],
      "proof": [],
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
      "say": "He manages infrastructure as code across real environments, not just a sandbox. That means modules, state and promotion between stages are all things he has dealt with.",
      "can": [
        "Multi-environment IaC",
        "Azure resources",
        "Repeatable environments"
      ],
      "proof": [
        [
          "home24",
          "Managed Azure infrastructure with Terraform across dev, UAT and staging."
        ],
        [
          "AERQ",
          "Cloud infrastructure for the in-flight platform managed as code with Terraform."
        ]
      ],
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
      "say": "He has used AWS since 2018, both the classic EC2-and-RDS way and serverless. He also pays attention to the bill, which is how one of his projects ended up 25% cheaper to run.",
      "can": [
        "Lambda and serverless",
        "EC2, RDS and S3",
        "Cost optimization",
        "CI/CD into AWS"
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
      "say": "He has built and run production systems on Azure at two companies, end to end: services, messaging, infrastructure as code and monitoring.",
      "can": [
        "Go services on Azure",
        "Service Bus messaging",
        "Terraform-managed environments",
        "Log Analytics"
      ],
      "proof": [
        [
          "home24",
          "Platform on Azure with Service Bus, Terraform and automated migrations."
        ],
        [
          "AERQ",
          "Services and environments for the in-flight platform running on Azure."
        ]
      ],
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
      "say": "He treats the pipeline as a product. Faster, safer deploys add up across a whole team, and he has the numbers to show for it.",
      "can": [
        "Pipeline speed-ups",
        "Automated DB migrations",
        "Container-based builds",
        "Jenkins and GitHub Actions"
      ],
      "proof": [
        [
          "AERQ",
          "Made deployments 40% faster by optimizing CI/CD pipelines."
        ],
        [
          "home24",
          "Container-based CI/CD with automated database migrations."
        ],
        [
          "JoomShaper",
          "Set up Jenkins to AWS for staging and production."
        ]
      ],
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
      "say": "He sets up observability so production stops being a black box: metrics that answer real questions, and dashboards people actually look at.",
      "can": [
        "Metrics instrumentation",
        "Grafana dashboards",
        "Production visibility"
      ],
      "proof": [
        [
          "AERQ",
          "Added Prometheus and Grafana for clear visibility into production."
        ],
        [
          "oss://hafen",
          "Ships Prometheus metrics and a Grafana dashboard in its chart."
        ]
      ],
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
      "say": "Beyond metrics, he works with tracing through OpenTelemetry and logs through ELK and Azure Log Analytics, so he can follow a request across services.",
      "can": [
        "Distributed tracing",
        "Centralized logging"
      ],
      "proof": [],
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
      "say": "He works on both sides of AI: building features and workflows on top of LLM APIs, and running the infrastructure that serves open models. Few engineers have done both.",
      "can": [
        "LLM API integration",
        "Agent workflows",
        "Model serving on Kubernetes",
        "MCP tools"
      ],
      "proof": [
        [
          "Refurbed",
          "Brought Claude Code and Codex into the team’s daily workflow."
        ],
        [
          "oss://hafen",
          "Kubernetes operator for serving open LLMs with vLLM."
        ]
      ],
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
      "say": "He uses MCP to connect tools to agent workflows, and yes, this whole page is an MCP server in costume.",
      "can": [
        "Tool servers for agents",
        "Agent workflow wiring"
      ],
      "proof": [
        [
          "this page",
          "Skills exposed as tools that an agent can call."
        ]
      ],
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
      "say": "He doesn’t just use coding agents himself, he brought them into his team’s daily workflow, which means figuring out where they help, where they don’t, and how to review what they write.",
      "can": [
        "Team adoption of AI tools",
        "Agent-assisted development",
        "Reviewing AI-written code"
      ],
      "proof": [
        [
          "Refurbed",
          "Brought Claude Code and Codex into the team’s daily workflow."
        ]
      ],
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
      "say": "He tests at the level that catches real bugs: unit tests for logic, integration tests where services meet. Jest on the frontend, Go’s testing package on the backend.",
      "can": [
        "Unit tests",
        "Integration tests",
        "Jest and go test"
      ],
      "proof": [
        [
          "oss://strictgen",
          "Backed by a conformance suite and a differential fuzzer."
        ]
      ],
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
      "say": "PHP is where he cut his teeth: Laravel and CakePHP for clients, then product features that moved real revenue. Today he reaches for Go, but he can still read and fix a PHP codebase.",
      "can": [
        "Laravel and CakePHP",
        "Product features"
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
      "related": [
        "Go",
        "MySQL"
      ]
    }
  ],
  "unknown": [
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
  receipt: 'found · Go backends · distributed systems · end-to-end delivery',
  intro: 'His real strength is backend engineering: designing Go services and APIs, connecting them into reliable distributed systems, and taking them all the way to production.',
  card: {
    name: 'Backend systems, end to end',
    level: 'Core strength',
    badge: 'Core strength · 10+ years',
    say: 'Sahid is at his best designing the backend a product runs on. He builds clean APIs in Go and Node.js, models the data in PostgreSQL, and connects services with events and queues so they stay reliable under real traffic. He profiles and tunes until latency drops, and he’s at home in Kubernetes and the cloud too, so he can take a service all the way to production himself. When a feature needs a UI, he can build that part as well.',
    can: ['API design in Go and Node.js', 'Event-driven microservices', 'Data modeling and query performance', 'Messaging with Kafka, RabbitMQ and Service Bus', 'Latency and cost optimization', 'Kubernetes controllers and cloud delivery'],
    proof: [
      ['Refurbed', 'Go REST APIs for the core storefront; led the refactor of search and category APIs into shared Go packages, about 30% less code.'],
      ['home24', 'Event-driven Go microservices on Azure Service Bus with PostgreSQL; designed a multi-portal platform with its own auth and role-based access per portal.'],
      ['AERQ', 'Go microservices for in-flight entertainment systems, plus a custom Kubernetes controller that cut test environment setup by 80%.'],
      ['Momos', 'Node.js services on AWS Lambda and PostgreSQL with scheduled data imports, cutting operating costs by 25%; a schema redesign made queries about 60% faster.'],
      ['oss://hafen', 'For fun: a Kubernetes operator that serves open LLMs, from design to Helm chart to docs.'],
      ['oss://strictgen', 'For fun: one JSON Schema in, Rust, Go and TypeScript decoders out that agree on every input.']
    ],
    related: ['Go', 'Microservices', 'PostgreSQL']
  }
};
