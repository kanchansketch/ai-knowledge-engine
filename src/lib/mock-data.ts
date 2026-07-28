import type { Topic, KnowledgeEdge, UserProfile, Goal } from './types';

// ── Pre-seeded Topics ──

export const seedTopics: Topic[] = [
  {
    id: 'java-streams',
    name: 'Java Streams',
    aliases: ['Java Stream API', 'Streams API', 'java.util.stream'],
    category: 'programming',
    subcategory: 'Java → Collections → Streams API',
    description:
      'The Stream API in Java provides a functional approach to processing sequences of elements. It supports map-filter-reduce operations, lazy evaluation, and parallel execution for efficient data processing.',
    difficulty: 3,
    importance: 85,
    enterpriseUsage: 90,
    bankingUsage: 85,
    interviewFrequency: 88,
    dependencies: ['java-functional-interfaces', 'java-lambda'],
    prerequisites: ['java-collections', 'java-lambda'],
    learningPath: [
      'Java Collections',
      'Lambda Expressions',
      'Functional Interfaces',
      'Streams API',
      'Parallel Streams',
    ],
    estimatedHours: 40,
    relatedSkills: [
      'Lambda Expressions',
      'Functional Interfaces',
      'Collectors',
      'Parallel Streams',
      'Optional',
    ],
    resources: [
      {
        title: 'Oracle Streams Tutorial',
        url: 'https://docs.oracle.com/javase/tutorial/collections/streams/',
        type: 'documentation',
        difficulty: 2,
      },
      {
        title: 'Baeldung Java Streams Guide',
        url: 'https://www.baeldung.com/java-streams',
        type: 'article',
        difficulty: 3,
      },
      {
        title: 'Modern Java in Action',
        url: 'https://www.manning.com/books/modern-java-in-action',
        type: 'book',
        duration: '15 hours',
        difficulty: 3,
      },
    ],
    evaluationStatus: 'pending',
    lastUpdated: Date.now(),
    knowledgeVersion: 1,
    aiConfidence: 0,
    knowledgePercent: 0,
    confidencePercent: 0,
    currentScore: 0,
    evidence: [],
    learningPlan: {
      overview5min:
        'Java Streams let you process collections declaratively with chainable operations like filter, map, and collect. They support both sequential and parallel execution.',
      study30min:
        'Practice creating streams from collections, arrays, and I/O. Learn intermediate operations (filter, map, flatMap, distinct, sorted) and terminal operations (collect, forEach, reduce, count). Understand lazy evaluation — intermediate ops don\'t execute until a terminal op is called.',
      deepDive2h:
        'Dive into collectors (toList, toSet, toMap, groupingBy, partitioningBy). Explore parallel streams and the ForkJoinPool. Understand stream characteristics (ORDERED, SIZED, DISTINCT, SORTED) and how they affect performance. Implement custom collectors. Study reduction operations and their associativity requirements.',
      weekendProject:
        'Build a data analytics pipeline that reads CSV files, streams records through validation/transformation/filtering stages, aggregates results with collectors, and generates reports. Compare sequential vs parallel performance with microbenchmarks (JMH).',
      enterpriseImplementation:
        'Design a batch processing system using Streams for ETL pipelines. Implement error handling with try-catch in lambdas (or extract to helper methods). Use parallel streams cautiously with shared mutable state. Implement logging with peek() for debugging. Use custom thread pools for parallel streams in web applications.',
      bankingImplementation:
        'Implement a transaction monitoring system that streams through real-time transactions, filters suspicious patterns, groups by risk category, and computes rolling aggregates. Ensure no shared mutable state for regulatory compliance. Use sequential streams for ordered transaction processing. Implement audit logging through stream pipelines.',
      interviewPreparation:
        'Be ready to explain: difference between intermediate and terminal ops, lazy evaluation, parallel stream internals, performance trade-offs, Collector vs collect, when NOT to use parallel streams. Practice coding: group transactions by type and compute average, find top N items, implement custom collector.',
      commonMistakes: [
        'Calling forEach to mutate external state (not truly functional)',
        'Using parallel streams without understanding the overhead',
        'Modifying source collection while streaming (ConcurrentModificationException)',
        'Reusing streams (can\'t — they\'re consumed after terminal op)',
        'Nested streams without flatMap',
      ],
      revisionNotes:
        'Key concepts: lazy evaluation, intermediate vs terminal operations, parallel stream mechanics, collector customisation. Remember: streams are consumed after a terminal operation.',
      flashcards: [
        {
          question: 'What is the difference between intermediate and terminal operations in Java Streams?',
          answer: 'Intermediate operations (e.g., filter, map) return a new stream and are lazy — they don\'t execute until a terminal operation is invoked. Terminal operations (e.g., collect, forEach) trigger execution and close the stream.',
          difficulty: 2,
        },
        {
          question: 'How does lazy evaluation work in Java Streams?',
          answer: 'Intermediate operations are combined into a single pipeline. Only when a terminal operation is called does the pipeline execute. This enables optimisations like short-circuiting and fusion of operations.',
          difficulty: 3,
        },
        {
          question: 'When should you NOT use parallel streams?',
          answer: 'Avoid parallel streams when: you need ordered results (findFirst, limit), the workload involves I/O (not CPU-bound), the data size is small (overhead > benefit), or you\'re using non-thread-safe sources/operations with shared mutable state.',
          difficulty: 4,
        },
      ],
    },
    gaps: [
      {
        type: 'practical-gap',
        description:
          'Need to practice building custom collectors and understanding their characteristics.',
        severity: 40,
        resolved: false,
      },
      {
        type: 'confidence-gap',
        description:
          'Confidence in parallel stream thread safety needs improvement.',
        severity: 30,
        resolved: false,
      },
    ],
  },
  {
    id: 'java-lambda',
    name: 'Lambda Expressions',
    aliases: ['Java Lambdas', 'Lambda', 'Arrow Functions Java'],
    category: 'programming',
    subcategory: 'Java → Language Features → Functional Programming',
    description:
      'Lambda expressions are anonymous functions introduced in Java 8. They enable functional programming by treating code as data, with syntax (parameters) -> { body }.',
    difficulty: 2,
    importance: 90,
    enterpriseUsage: 92,
    bankingUsage: 88,
    interviewFrequency: 82,
    dependencies: [],
    prerequisites: ['java-collections'],
    learningPath: [
      'Anonymous Inner Classes',
      'Lambda Syntax',
      'Functional Interfaces',
      'Method References',
    ],
    estimatedHours: 15,
    relatedSkills: [
      'Functional Interfaces',
      'Method References',
      'Streams API',
      'Optional',
      'CompletableFuture',
    ],
    resources: [
      {
        title: 'Oracle Lambda Tutorial',
        url: 'https://docs.oracle.com/javase/tutorial/java/javaOO/lambda.html',
        type: 'documentation',
        difficulty: 2,
      },
    ],
    evaluationStatus: 'pending',
    lastUpdated: Date.now(),
    knowledgeVersion: 1,
    aiConfidence: 0,
    knowledgePercent: 0,
    confidencePercent: 0,
    currentScore: 0,
    evidence: [],
    learningPlan: {
      overview5min:
        'Lambdas are concise anonymous functions: (x) -> x * 2. They work with functional interfaces (interfaces with one abstract method).',
      study30min:
        'Learn lambda syntax variants: (params) -> expression, (params) -> { statements }, () -> value, x -> x * 2. Understand target typing and common functional interfaces: Predicate, Function, Consumer, Supplier.',
      deepDive2h:
        'Master method references (ClassName::method, instance::method). Understand variable capture (effectively final). Explore scope and shadowing rules. Learn about the compiled form (invokedynamic).',
      weekendProject:
        'Refactor a legacy application with anonymous inner classes to use lambdas and functional interfaces.',
      enterpriseImplementation:
        'Use lambdas for callback handlers, event listeners, comparator implementations, and thread pool task definitions.',
      bankingImplementation:
        'Implement lambda-based validation rules for transactions, customer credit scoring functions, and compliance check predicates.',
      interviewPreparation:
        'Be ready to: write lambda syntax, explain functional interfaces, discuss effectively final variables, compare lambdas vs anonymous classes.',
      commonMistakes: [
        'Using lambdas for complex logic (consider extracting to method)',
        'Capturing mutable variables (must be effectively final)',
        'Overusing lambdas at the expense of readability',
      ],
      revisionNotes: 'Lambda: (params) -> body. Target type = functional interface. Effectively final capture.',
      flashcards: [
        {
          question: 'What makes a functional interface?',
          answer: 'A functional interface has exactly one abstract method. It can have any number of default or static methods. The @FunctionalInterface annotation is optional but recommended.',
          difficulty: 2,
        },
      ],
    },
    gaps: [
      {
        type: 'forgotten-concept',
        description: 'The invoke dynamic compilation model needs review.',
        severity: 20,
        resolved: false,
      },
    ],
  },
  {
    id: 'spring-boot',
    name: 'Spring Boot',
    aliases: ['Spring', 'Spring Framework', 'Spring Boot 3'],
    category: 'framework',
    subcategory: 'Java → Frameworks → Spring Ecosystem',
    description:
      'Spring Boot is an opinionated framework for building production-grade Spring-based applications with auto-configuration, embedded servers, and starter dependencies.',
    difficulty: 3,
    importance: 92,
    enterpriseUsage: 95,
    bankingUsage: 92,
    interviewFrequency: 90,
    dependencies: ['spring-core', 'spring-mvc'],
    prerequisites: ['java-core', 'java-servlet-api'],
    learningPath: [
      'Dependency Injection',
      'Spring Core',
      'Spring MVC',
      'Spring Boot Auto-Configuration',
      'Spring Data JPA',
      'Spring Security',
      'Spring Boot Actuator',
    ],
    estimatedHours: 80,
    relatedSkills: [
      'Dependency Injection',
      'REST APIs',
      'JPA/Hibernate',
      'Spring Security',
      'Microservices',
    ],
    resources: [
      {
        title: 'Spring Boot Reference',
        url: 'https://docs.spring.io/spring-boot/docs/current/reference/htmlsingle/',
        type: 'documentation',
        difficulty: 3,
      },
    ],
    evaluationStatus: 'pending',
    lastUpdated: Date.now(),
    knowledgeVersion: 1,
    aiConfidence: 0,
    knowledgePercent: 0,
    confidencePercent: 0,
    currentScore: 0,
    evidence: [],
    learningPlan: {
      overview5min:
        'Spring Boot simplifies Spring development with auto-configuration, embedded Tomcat, starter POMs, and production-ready features like metrics and health checks.',
      study30min:
        'Create a REST API with @RestController. Understand @SpringBootApplication, auto-configuration, and application.properties. Use Spring Initializr to scaffold projects.',
      deepDive2h:
        'Explore auto-configuration internals, conditional annotations (@ConditionalOnClass, @ConditionalOnProperty), custom starters, actuator endpoints, and externalised configuration with profiles.',
      weekendProject:
        'Build a production-ready RESTful CRUD application with Spring Data JPA, validation, exception handling, actuator, and API documentation (OpenAPI).',
      enterpriseImplementation:
        'Implement distributed configuration with Spring Cloud Config, service discovery, circuit breakers (Resilience4j), and distributed tracing with Micrometer.',
      bankingImplementation:
        'Build a transaction processing service with declarative transactions, auditing with Spring Data Envers, role-based access control with Spring Security, and compliance logging.',
      interviewPreparation:
        'Understand auto-configuration, difference between @Component and @Bean, Spring Boot vs Spring MVC, starter dependencies, embedded containers, actuators, profiles.',
      commonMistakes: [
        'Overusing @Autowired (prefer constructor injection)',
        'Not understanding auto-configuration conditions',
        'Missing @Transactional on service methods',
        'Circular dependencies between beans',
      ],
      revisionNotes:
        'Spring Boot = opinionated auto-configuration, embedded server, production-ready. Key: @SpringBootApplication, starters, actuators.',
      flashcards: [
        {
          question: 'What does @SpringBootApplication include?',
          answer: '@Configuration, @EnableAutoConfiguration, and @ComponentScan in one annotation.',
          difficulty: 2,
        },
      ],
    },
    gaps: [],
  },
  {
    id: 'microservices',
    name: 'Microservices',
    aliases: ['MSA', 'Microservice Architecture'],
    category: 'architecture',
    subcategory: 'Software Architecture → Distributed Systems',
    description:
      'Microservices is an architectural style that structures an application as a collection of loosely coupled, independently deployable services, each running its own process and communicating via lightweight mechanisms.',
    difficulty: 4,
    importance: 88,
    enterpriseUsage: 90,
    bankingUsage: 85,
    interviewFrequency: 85,
    dependencies: ['rest-apis', 'docker'],
    prerequisites: ['software-architecture', 'rest-apis'],
    learningPath: [
      'REST APIs',
      'Docker',
      'API Gateways',
      'Service Discovery',
      'Circuit Breakers',
      'Event-Driven Architecture',
    ],
    estimatedHours: 120,
    relatedSkills: [
      'Docker',
      'Kubernetes',
      'API Gateway',
      'Event-Driven Architecture',
      'Distributed Tracing',
    ],
    resources: [
      {
        title: 'Microservices Patterns',
        url: 'https://microservices.io/patterns/',
        type: 'book',
        difficulty: 4,
      },
    ],
    evaluationStatus: 'pending',
    lastUpdated: Date.now(),
    knowledgeVersion: 1,
    aiConfidence: 0,
    knowledgePercent: 0,
    confidencePercent: 0,
    currentScore: 0,
    evidence: [],
    learningPlan: {
      overview5min:
        'Microservices break a large application into small, independent services that communicate over a network. Each service focuses on one business capability.',
      study30min:
        'Learn the main patterns: service decomposition, inter-service communication (sync via REST/gRPC, async via messaging), API gateway, service discovery, and database per service.',
      deepDive2h:
        'Study coordination patterns: saga (choreography/orchestration), CQRS, event sourcing. Understand distributed transactions, eventual consistency, and CAP theorem tradeoffs.',
      weekendProject:
        'Build a simple e-commerce system with 3+ services (product, order, payment) communicating via REST and a message broker (RabbitMQ).',
      enterpriseImplementation:
        'Implement CI/CD pipelines per service, blue-green deployments, canary releases, centralised logging (ELK), distributed tracing (Jaeger), and metrics aggregation (Prometheus/Grafana).',
      bankingImplementation:
        'Design services around banking domains: accounts, transactions, loans, fraud detection, compliance. Implement saga patterns for money transfers. Ensure audit logging per service.',
      interviewPreparation:
        'Discuss: advantages vs monolith, service boundaries, data management, inter-service communication, testing strategies, deployment, monitoring, and when NOT to use microservices.',
      commonMistakes: [
        'Starting with microservices (prefer modular monolith first)',
        'Shared databases between services',
        'Tight coupling through synchronous calls',
        'Distributed monolith (services that depend on each other to function)',
        'Ignoring network latency and failures',
      ],
      revisionNotes:
        'Key: bounded contexts, independent deployability, database-per-service, eventual consistency, resilience patterns.',
      flashcards: [
        {
          question: 'What is the Saga pattern and when would you use it?',
          answer: 'Saga manages distributed transactions by coordinating a series of local transactions. Each step publishes an event triggering the next step, and compensating transactions roll back on failure. Used for operations spanning multiple services (e.g., money transfer).',
          difficulty: 4,
        },
      ],
    },
    gaps: [],
  },
  {
    id: 'docker',
    name: 'Docker',
    aliases: ['Container', 'Containerization'],
    category: 'tool',
    subcategory: 'DevOps → Containerization',
    description:
      'Docker is a platform for developing, shipping, and running applications in lightweight, portable containers that package code and all dependencies together.',
    difficulty: 2,
    importance: 85,
    enterpriseUsage: 90,
    bankingUsage: 80,
    interviewFrequency: 75,
    dependencies: [],
    prerequisites: ['linux-basics'],
    learningPath: [
      'Docker Basics',
      'Dockerfile',
      'Docker Compose',
      'Docker Networking',
      'Docker Volumes',
    ],
    estimatedHours: 25,
    relatedSkills: ['Kubernetes', 'Docker Compose', 'CI/CD', 'Infrastructure as Code'],
    resources: [
      {
        title: 'Docker Documentation',
        url: 'https://docs.docker.com/',
        type: 'documentation',
        difficulty: 2,
      },
    ],
    evaluationStatus: 'pending',
    lastUpdated: Date.now(),
    knowledgeVersion: 1,
    aiConfidence: 0,
    knowledgePercent: 0,
    confidencePercent: 0,
    currentScore: 0,
    evidence: [],
    learningPlan: {
      overview5min:
        'Docker packages apps into containers — lightweight, isolated environments that run anywhere Docker is installed.',
      study30min:
        'Learn basic Docker commands: docker run, build, pull, push. Write a Dockerfile from a base image, copy your app, set the entrypoint.',
      deepDive2h:
        'Dive into multi-stage builds, Docker networking (bridge, host, overlay), volumes vs bind mounts, layer caching optimisation, and Docker Compose for multi-container apps.',
      weekendProject:
        'Containerise a full-stack app (React frontend, Node API, PostgreSQL) with Docker Compose. Set up volumes for persistent data and dev hot-reloading.',
      enterpriseImplementation:
        'Implement private registry, image scanning in CI/CD, minimal base images (distroless, Alpine), health checks, resource limits (CPU/memory), and secrets management.',
      bankingImplementation:
        'Use hardened base images, run containers as non-root, implement image signing and attestation, scan for CVEs in CI/CD, and manage secrets with HashiCorp Vault.',
      interviewPreparation:
        'Understand Docker vs VM, image layers, container lifecycle, Dockerfile best practices (minimal layers, .dockerignore, multi-stage), networking modes, and Compose.',
      commonMistakes: [
        'Forgetting .dockerignore (bloated builds)',
        'Running as root in containers',
        'Too many layers (combine RUN commands)',
        'Hardcoding environment-specific values',
        'Not using health checks',
      ],
      revisionNotes:
        'Dockerfile: FROM, WORKDIR, COPY, RUN, CMD/ENTRYPOINT, EXPOSE. Multi-stage builds reduce image size.',
      flashcards: [],
    },
    gaps: [],
  },
  {
    id: 'typescript',
    name: 'TypeScript',
    aliases: ['TS'],
    category: 'programming',
    subcategory: 'Languages → TypeScript',
    description:
      'TypeScript is a typed superset of JavaScript that compiles to plain JavaScript. It adds static type checking, interfaces, generics, and modern ES features.',
    difficulty: 2,
    importance: 90,
    enterpriseUsage: 88,
    bankingUsage: 70,
    interviewFrequency: 80,
    dependencies: [],
    prerequisites: ['javascript'],
    learningPath: [
      'Basic Types',
      'Interfaces & Types',
      'Generics',
      'Advanced Types',
      'Modules',
      'TypeScript Config',
    ],
    estimatedHours: 30,
    relatedSkills: ['React', 'Node.js', 'Angular', 'Next.js'],
    resources: [
      {
        title: 'TypeScript Handbook',
        url: 'https://www.typescriptlang.org/docs/handbook/',
        type: 'documentation',
        difficulty: 2,
      },
    ],
    evaluationStatus: 'pending',
    lastUpdated: Date.now(),
    knowledgeVersion: 1,
    aiConfidence: 0,
    knowledgePercent: 0,
    confidencePercent: 0,
    currentScore: 0,
    evidence: [],
    learningPlan: {
      overview5min:
        'TypeScript adds static types to JavaScript, catching errors at compile time. It supports modern JS features plus types, interfaces, generics, and enums.',
      study30min:
        'Learn basic types (string, number, boolean, array, tuple, enum, any, void, never, unknown). Use interfaces and type aliases. Set up tsconfig.json with strict mode.',
      deepDive2h:
        'Master advanced types: union/intersection, discriminated unions, mapped types, conditional types, template literal types, satisfies operator, and branded types.',
      weekendProject:
        'Convert a JavaScript project to TypeScript, progressively adding types. Set up strict mode, ESLint with typescript-eslint, and automated type checking in CI.',
      enterpriseImplementation:
        'Use strict mode, path aliases, barrel exports, declaration files for third-party libraries, and incremental builds for faster compilation.',
      bankingImplementation:
        'Implement domain-driven types with branded types for financial values (e.g., EuroAmount, AccountNumber), union types for transaction statuses, and exhaustive type checking in switch statements.',
      interviewPreparation:
        'Explain: interface vs type, any vs unknown, generics constraints, utility types, type narrowing, discriminated unions, satisfies operator.',
      commonMistakes: [
        'Overusing any (defeats the purpose of TypeScript)',
        'Not enabling strict mode',
        'Using type assertions (as) instead of proper narrowing',
        'Ignoring compiler errors with @ts-ignore',
      ],
      revisionNotes:
        'TypeScript = JS + types. Key features: structural typing, generics, union/intersection, mapped/conditional types.',
      flashcards: [
        {
          question: 'What is the difference between interface and type?',
          answer: 'Interfaces can be extended/merged (declaration merging) and are primarily for object shapes. Types can represent unions, primitives, tuples, and can use computed properties. Both can be generic.',
          difficulty: 2,
        },
      ],
    },
    gaps: [],
  },
  {
    id: 'react',
    name: 'React',
    aliases: ['React.js', 'ReactJS'],
    category: 'framework',
    subcategory: 'Frontend → React Ecosystem',
    description:
      'React is a JavaScript library for building user interfaces with a component-based architecture, declarative rendering, and efficient virtual DOM diffing.',
    difficulty: 2,
    importance: 92,
    enterpriseUsage: 85,
    bankingUsage: 60,
    interviewFrequency: 88,
    dependencies: [],
    prerequisites: ['javascript', 'html-css'],
    learningPath: [
      'JSX',
      'Components & Props',
      'State & Lifecycle',
      'Hooks',
      'Context',
      'State Management',
    ],
    estimatedHours: 50,
    relatedSkills: ['TypeScript', 'Next.js', 'React Native', 'Redux', 'TailwindCSS'],
    resources: [],
    evaluationStatus: 'pending',
    lastUpdated: Date.now(),
    knowledgeVersion: 1,
    aiConfidence: 0,
    knowledgePercent: 0,
    confidencePercent: 0,
    currentScore: 0,
    evidence: [],
    learningPlan: {
      overview5min:
        'React builds UIs from components — self-contained pieces that manage their own state and compose to form complex interfaces using a declarative approach.',
      study30min:
        'Learn JSX syntax, functional components, useState and useEffect hooks, props, conditional rendering, lists and keys, and event handling.',
      deepDive2h:
        'Explore advanced hooks: useReducer, useCallback, useMemo, useRef, useLayoutEffect. Understand the rendering lifecycle, reconciliation, batching, and custom hooks for logic reuse.',
      weekendProject:
        'Build a task management app with drag-and-drop (react-beautiful-dnd), context-based state, local persistence, and dark mode.',
      enterpriseImplementation:
        'Implement code splitting with lazy/Suspense, error boundaries, performance optimisation with React.memo, useMemo, useCallback, proper component composition patterns, and integration tests with React Testing Library.',
      bankingImplementation:
        'Build a secure transaction dashboard with role-based UI rendering, audit log displays, real-time data with Server-Sent Events, and high-contrast accessibility for compliance.',
      interviewPreparation:
        'Be ready to: explain virtual DOM, component lifecycle, hooks rules, closure pitfalls in useEffect, custom hooks, performance optimisation, state management choices.',
      commonMistakes: [
        'Mutating state directly instead of using setState',
        'Missing dependency arrays in useEffect',
        'Using index as key (anti-pattern)',
        'Over-engineering state management (Redux for everything)',
        'Not handling cleanup in useEffect (memory leaks)',
      ],
      revisionNotes:
        'React: declarative, component-based, unidirectional data flow. Key hooks: useState, useEffect, useContext, useReducer, useCallback, useMemo.',
      flashcards: [
        {
          question: 'What is the purpose of the dependency array in useEffect?',
          answer: 'The dependency array tells React to re-run the effect only when specified values change. An empty array runs the effect once (on mount). Omitting it runs on every render. Missing dependencies cause stale closures.',
          difficulty: 2,
        },
      ],
    },
    gaps: [],
  },
  {
    id: 'concurrency-java',
    name: 'Java Concurrency',
    aliases: ['Multithreading Java', 'Java Threads', 'Concurrency'],
    category: 'programming',
    subcategory: 'Java → Concurrency',
    description:
      'Java Concurrency covers multithreading, thread safety, synchronization, concurrent collections, executors, and the java.util.concurrent package for building thread-safe, scalable applications.',
    difficulty: 4,
    importance: 85,
    enterpriseUsage: 88,
    bankingUsage: 90,
    interviewFrequency: 85,
    dependencies: ['java-streams'],
    prerequisites: ['java-core', 'operating-systems-basics'],
    learningPath: [
      'Thread Basics',
      'Synchronization',
      'Locks',
      'Concurrent Collections',
      'Executors',
      'ForkJoinPool',
      'CompletableFuture',
    ],
    estimatedHours: 60,
    relatedSkills: [
      'CompletableFuture',
      'Parallel Streams',
      'Reactive Programming',
      'Virtual Threads',
    ],
    resources: [],
    evaluationStatus: 'pending',
    lastUpdated: Date.now(),
    knowledgeVersion: 1,
    aiConfidence: 0,
    knowledgePercent: 0,
    confidencePercent: 0,
    currentScore: 0,
    evidence: [],
    learningPlan: {
      overview5min:
        'Java Concurrency enables multiple threads to run simultaneously. Key concepts: thread safety, synchronization, locks, concurrent collections, and executors for managing thread pools.',
      study30min:
        'Learn Thread and Runnable basics, synchronized keyword, volatile, wait/notify, and the java.util.concurrent package overview.',
      deepDive2h:
        'Master: ReentrantLock, ReadWriteLock, CountDownLatch, CyclicBarrier, Semaphore, ConcurrentHashMap, CopyOnWriteArrayList, BlockingQueue, ThreadPoolExecutor, ForkJoinPool, CompletableFuture, and Virtual Threads (Project Loom).',
      weekendProject:
        'Build a concurrent web crawler using ExecutorService and CompletableFuture, with rate limiting and result aggregation.',
      enterpriseImplementation:
        'Design thread-safe services with proper isolation, bounded thread pools, monitoring thread pool metrics, graceful shutdown handling, and ThreadLocal for request-scoped context.',
      bankingImplementation:
        'Implement concurrent transaction processing with ReentrantReadWriteLock for non-blocking reads, ConcurrentHashMap for account stores, and CompletableFuture for async compliance checks.',
      interviewPreparation:
        'Understand: happens-before, visibility, atomicity, ordering, deadlock/starvation/livelock, thread pool sizing, race conditions. Know Executors, CompletableFuture, Virtual Threads.',
      commonMistakes: [
        'Synchronising on non-final fields',
        'Thread starvation from poorly sized pools',
        'Mixing locking strategies leading to deadlocks',
        'Using ThreadLocal without cleanup (memory leaks in pools)',
      ],
      revisionNotes:
        'Concurrency: visibility (volatile), atomicity (synchronized/atomics), ordering (happens-before). Prefer java.util.concurrent over low-level synchronization.',
      flashcards: [],
    },
    gaps: [],
  },
];

// ── Knowledge Graph Edges ──

export const seedEdges: KnowledgeEdge[] = [
  {
    sourceId: 'java-streams',
    targetId: 'java-lambda',
    relationship: 'depends-on',
    strength: 0.9,
  },
  {
    sourceId: 'java-streams',
    targetId: 'concurrency-java',
    relationship: 'related',
    strength: 0.6,
  },
  {
    sourceId: 'java-streams',
    targetId: 'spring-boot',
    relationship: 'related',
    strength: 0.5,
  },
  {
    sourceId: 'spring-boot',
    targetId: 'microservices',
    relationship: 'implements',
    strength: 0.8,
  },
  {
    sourceId: 'microservices',
    targetId: 'docker',
    relationship: 'depends-on',
    strength: 0.7,
  },
  {
    sourceId: 'typescript',
    targetId: 'react',
    relationship: 'related',
    strength: 0.9,
  },
  {
    sourceId: 'concurrency-java',
    targetId: 'java-streams',
    relationship: 'related',
    strength: 0.7,
  },
];

// ── Default Profile ──

export const defaultProfile: UserProfile = {
  skillScores: {
    'Java': 35,
    'Frameworks': 25,
    'Architecture': 20,
    'DevOps': 15,
    'Frontend': 55,
  },
  categoryScores: {
    programming: 35,
    framework: 25,
    tool: 15,
    architecture: 20,
    concept: 0,
    'soft-skill': 0,
    'business-domain': 0,
    project: 0,
    certification: 0,
    database: 0,
    infrastructure: 0,
    security: 0,
    'design-pattern': 0,
    testing: 0,
    devops: 15,
    'ai-ml': 0,
    other: 0,
  },
  overallScore: 22,
  weaknesses: ['Architecture patterns', 'Concurrency', 'DevOps tools'],
  strengths: ['TypeScript', 'React', 'JavaScript basics'],
  learningHistory: [],
  goals: [
    {
      id: 'goal-1',
      description: 'Become Senior Java Developer with AI in Banking',
      priority: 'critical',
      importance: 95,
      businessImpact: 90,
      promotionImpact: 100,
      interviewImpact: 85,
      salaryImpact: 90,
      dailyUsage: 80,
      progress: 18,
    },
  ],
  knowledgeGraph: seedEdges,
  confidence: 30,
};

// ── Progress History ──

export const seedProgressHistory = [
  { date: '2026-01-01', overallScore: 15, topicsStudied: 3, averageConfidence: 25, categoriesCompleted: 2 },
  { date: '2026-02-01', overallScore: 18, topicsStudied: 4, averageConfidence: 28, categoriesCompleted: 2 },
  { date: '2026-03-01', overallScore: 20, topicsStudied: 5, averageConfidence: 30, categoriesCompleted: 3 },
  { date: '2026-04-01', overallScore: 21, topicsStudied: 6, averageConfidence: 30, categoriesCompleted: 3 },
  { date: '2026-05-01', overallScore: 22, topicsStudied: 7, averageConfidence: 32, categoriesCompleted: 3 },
  { date: '2026-06-01', overallScore: 22, topicsStudied: 8, averageConfidence: 32, categoriesCompleted: 3 },
];
