export type Course = {
  code: string;
  title: string;
  credits: number;
  instructor: string;
  semester: string;
  summary: string;
  accent: string;
  modules: { week: string; topic: string; detail: string }[];
};

export const courses: Course[] = [
  {
    code: "AWT-301",
    title: "Advance Web Technologies",
    credits: 3,
    instructor: "Sir Aman",
    semester: "Semester 6",
    summary:
      "Modern full-stack web development with Next.js, React Server Components, API routes and deployment pipelines.",
    accent: "#6366f1",
    modules: [
      { week: "Week 01", topic: "App Router Foundations", detail: "Layouts, nested routes, loading and error boundaries." },
      { week: "Week 02", topic: "Server & Client Components", detail: "Data fetching, streaming and the client boundary." },
      { week: "Week 03", topic: "API Routes & Server Actions", detail: "Mutations, validation and secure form handling." },
      { week: "Week 04", topic: "Deployment", detail: "Build optimisation, environment variables and Vercel." },
    ],
  },
  {
    code: "DSA-202",
    title: "Data Structures & Algorithms",
    credits: 4,
    instructor: "Dr. Sana Khalid",
    semester: "Semester 4",
    summary:
      "Core data structures, complexity analysis and algorithmic problem solving with hands-on labs.",
    accent: "#22d3ee",
    modules: [
      { week: "Week 01", topic: "Arrays & Complexity", detail: "Big-O notation, amortised analysis and memory layout." },
      { week: "Week 02", topic: "Trees & Heaps", detail: "BST operations, heaps and priority queues." },
      { week: "Week 03", topic: "Graphs", detail: "BFS, DFS, shortest paths and spanning trees." },
      { week: "Week 04", topic: "Dynamic Programming", detail: "Memoisation, tabulation and classic problems." },
    ],
  },
  {
    code: "DB-210",
    title: "Database Systems",
    credits: 3,
    instructor: "Dr. Hamza Raza",
    semester: "Semester 4",
    summary:
      "Relational modelling, normalisation, SQL, transactions and indexing for production workloads.",
    accent: "#f59e0b",
    modules: [
      { week: "Week 01", topic: "Relational Model", detail: "Entities, relationships and keys." },
      { week: "Week 02", topic: "Normalisation", detail: "Functional dependencies up to 3NF and BCNF." },
      { week: "Week 03", topic: "Transactions", detail: "ACID guarantees, isolation levels and locking." },
      { week: "Week 04", topic: "Indexing", detail: "B-trees, query plans and performance tuning." },
    ],
  },
  {
    code: "SE-305",
    title: "Software Engineering",
    credits: 3,
    instructor: "Ms. Ayesha Noor",
    semester: "Semester 5",
    summary:
      "Requirements engineering, agile delivery, architecture patterns and software quality assurance.",
    accent: "#34d399",
    modules: [
      { week: "Week 01", topic: "Requirements", detail: "Stakeholders, user stories and acceptance criteria." },
      { week: "Week 02", topic: "Agile Delivery", detail: "Scrum ceremonies, estimation and velocity." },
      { week: "Week 03", topic: "Architecture", detail: "Layered, event-driven and microservice styles." },
      { week: "Week 04", topic: "Quality Assurance", detail: "Testing pyramid, code review and CI gates." },
    ],
  },
  {
    code: "OS-220",
    title: "Operating Systems",
    credits: 4,
    instructor: "Dr. Bilal Ahmed",
    semester: "Semester 5",
    summary:
      "Processes, threads, scheduling, memory management, file systems and concurrency primitives.",
    accent: "#f472b6",
    modules: [
      { week: "Week 01", topic: "Processes", detail: "Process lifecycle, context switching and IPC." },
      { week: "Week 02", topic: "Scheduling", detail: "Round robin, priority and multi-level queues." },
      { week: "Week 03", topic: "Memory", detail: "Paging, segmentation and virtual memory." },
      { week: "Week 04", topic: "Concurrency", detail: "Mutexes, semaphores and deadlock avoidance." },
    ],
  },
  {
    code: "CN-315",
    title: "Computer Networks",
    credits: 3,
    instructor: "Dr. Usman Tariq",
    semester: "Semester 6",
    summary:
      "Layered network models, TCP/IP, routing, DNS and the HTTP stack that powers modern web apps.",
    accent: "#a78bfa",
    modules: [
      { week: "Week 01", topic: "Layered Models", detail: "OSI and TCP/IP reference models." },
      { week: "Week 02", topic: "Routing", detail: "Distance vector, link state and BGP basics." },
      { week: "Week 03", topic: "Transport", detail: "TCP congestion control and UDP trade-offs." },
      { week: "Week 04", topic: "Web Protocols", detail: "HTTP/2, HTTP/3, TLS and caching." },
    ],
  },
];

export function getCourse(code: string): Course | undefined {
  return courses.find((course) => course.code.toLowerCase() === code.toLowerCase());
}
