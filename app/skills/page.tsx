import { ChevronDown } from "lucide-react";

export default function SkillsPage() {
  const sections = [
    {
      title: "Programming & Software Engineering",
      color: "violet",
      items: [
        {
          title: "Object-Oriented Programming",
          subtitle: "Java, clean code principles, structured problem solving",
          short:
            "Built a strong foundation in object-oriented programming and software design.",
          details:
            "Through programming modules and practical exercises, I learned how to structure code, work with classes and objects, apply abstraction, and solve problems in a systematic way. I also strengthened my understanding of readable code, debugging, and implementation logic.",
        },
        {
          title: "Software Engineering",
          subtitle: "Testing, modular design, maintainability",
          short:
            "Developed an understanding of how software projects are designed, structured, and maintained.",
          details:
            "This area helped me understand software development beyond writing code. I worked with concepts such as maintainability, modularity, testing, and software quality. I also gained experience in thinking about software architecture and long-term usability.",
        },
        {
          title: "Practical Coding Projects",
          subtitle: "Hands-on implementation in academic work",
          short:
            "Applied programming concepts in exercises and project-based coursework.",
          details:
            "Coursework gave me the opportunity to implement solutions in practice, improve my debugging process, and get more comfortable translating requirements into working code. It also improved my confidence when dealing with unfamiliar technical problems.",
        },
      ],
    },
    {
      title: "ICT Systems",
      color: "emerald",
      items: [
        {
          title: "System Foundations",
          subtitle: "Infrastructure, system thinking, technical environments",
          short:
            "Learned how different technical systems interact and support software solutions.",
          details:
            "This area strengthened my understanding of how systems are structured and connected. I gained insight into technical environments, infrastructure basics, and the broader context in which software operates. It helped me think more holistically about technology.",
        },
        {
          title: "Databases & Data Handling",
          subtitle: "SQL, structured data, querying and organization",
          short:
            "Built foundational knowledge in handling, structuring, and querying data.",
          details:
            "Through database-related learning, I improved my understanding of relational structures, SQL queries, and data organization. This connected very well to my professional interest in data quality, analysis, and structured information systems.",
        },
        {
          title: "Tools & Technical Workflows",
          subtitle: "Docker, Maven, technical setup and development tooling",
          short:
            "Worked with tools that support professional software development workflows.",
          details:
            "I gained experience with development tools and workflows that are relevant in modern technical environments. This includes understanding how tools help with dependency management, setup consistency, project execution, and technical collaboration.",
        },
      ],
    },
    {
      title: "Technical Project Work",
      color: "violet",
      items: [
        {
          title: "Team-Based Project Experience",
          subtitle: "Collaboration, implementation, shared responsibility",
          short:
            "Worked on academic projects involving planning, technical execution, and teamwork.",
          details:
            "Project work in my studies helped me develop collaboration skills in technical settings. I learned how to divide tasks, communicate clearly, align on solutions, and contribute to a common technical goal while keeping quality and deadlines in mind.",
        },
        {
          title: "Applied Problem Solving",
          subtitle: "From requirements to implementation",
          short:
            "Strengthened my ability to approach open-ended technical tasks in a structured way.",
          details:
            "Projects taught me how to deal with uncertainty, changing requirements, and practical constraints. I learned how to break down broader tasks, iterate on solutions, and connect theoretical concepts with practical outcomes.",
        },
        {
          title: "Documentation & Presentation",
          subtitle: "Communicating technical work clearly",
          short:
            "Improved the way I document, explain, and present technical solutions.",
          details:
            "Beyond implementation itself, project work also trained me to communicate results clearly. I learned how to document decisions, explain technical ideas to others, and present outcomes in a structured and understandable way.",
        },
      ],
    },
    {
      title: "Mathematics",
      color: "emerald",
      items: [
        {
          title: "Mathematical Thinking",
          subtitle: "Logic, abstraction, structured reasoning",
          short:
            "Developed analytical thinking and a more precise approach to technical problem solving.",
          details:
            "Mathematics has helped me strengthen logical reasoning, abstraction, and precision. It improved the way I break down problems and work through complex topics step by step, which is highly relevant in programming and technical analysis.",
        },
        {
          title: "Foundations for Computer Science",
          subtitle: "Conceptual support for algorithms and systems",
          short:
            "Built the theoretical basis that supports many areas of computer science.",
          details:
            "This area supports my broader technical understanding by providing a formal basis for computational thinking. It has been especially useful for understanding structures, methods, and the reasoning behind technical concepts in computer science.",
        },
      ],
    },
  ];

  const getSectionClasses = (color: "violet" | "emerald") => {
    if (color === "emerald") {
      return {
        heading: "text-emerald-700 dark:text-emerald-400",
        ring: "ring-emerald-100 dark:ring-emerald-900/40",
        pill: "border-emerald-700/40 bg-white text-emerald-800 dark:border-emerald-700/40 dark:bg-[#1a1326] dark:text-emerald-300",
        moreInfo:
          "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-100 dark:bg-emerald-950/30 dark:text-emerald-300 dark:ring-emerald-900/40",
        detailBorder: "border-emerald-100 dark:border-emerald-900/40",
        detailBox: "dark:bg-[#20192b] dark:ring-emerald-900/40",
      };
    }

    return {
      heading: "text-violet-700 dark:text-violet-400",
      ring: "ring-violet-100 dark:ring-violet-900/40",
      pill: "border-violet-900/40 bg-white text-violet-950/70 dark:border-violet-700/40 dark:bg-[#1a1326] dark:text-violet-300",
      moreInfo:
        "bg-violet-50 text-violet-700 ring-1 ring-violet-100 dark:bg-[#1a1326] dark:text-violet-300 dark:ring-violet-900/40",
      detailBorder: "border-violet-100 dark:border-violet-900/40",
      detailBox: "dark:bg-[#20192b] dark:ring-violet-900/40",
    };
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 via-violet-50 to-emerald-50 text-mauve-800 transition-colors dark:from-[#0f0b14] dark:via-[#140f1f] dark:to-[#0b1410] dark:text-slate-100">
      <style>{`
        details > summary { list-style: none; }
        details > summary::-webkit-details-marker { display: none; }
      `}</style>

      <div className="mx-auto max-w-5xl px-6 py-12 md:px-10 md:py-20">
        <header className="mx-auto max-w-3xl text-center">
          <p className="mt-5 inline-flex rounded-full border border-violet-900/40 bg-white px-6 py-2 text-xl font-semibold text-violet-950/70 shadow-sm dark:border-violet-700/40 dark:bg-[#1a1326] dark:text-violet-300">
            Skills
          </p>

          <h1 className="mt-5 text-4xl font-semibold tracking-tight text-mauve-800 dark:text-white">
            Skill Set & Current Education
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-[15px] leading-7 text-slate-700 md:text-base dark:text-slate-300">
            This page provides an overview of the skills I acquired through
            completed modules and project work in my studies.
          </p>
        </header>

        <div className="mt-14 space-y-12">
          {sections.map((section) => {
            const styles = getSectionClasses(
              section.color as "violet" | "emerald"
            );

            return (
              <section key={section.title} className="mx-auto max-w-4xl">
                <div className="mb-6 text-center">
                  <h2
                    className={`text-xl font-semibold uppercase tracking-[0.24em] ${styles.heading}`}
                  >
                    {section.title}
                  </h2>
                </div>

                <div className="space-y-5">
                  {section.items.map((item) => (
                    <details
                      key={item.title}
                      className={`group overflow-hidden rounded-[1.75rem] bg-white/80 shadow ring-1 backdrop-blur transition hover:-translate-y-0.5 dark:bg-[#181420] ${styles.ring}`}
                    >
                      <summary className="cursor-pointer px-6 py-6 md:px-8">
                        <div className="flex flex-col items-center gap-3 text-center">
                          <div
                            className={`inline-flex rounded-full border px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] shadow-sm ${styles.pill}`}
                          >
                            Module / Project Area
                          </div>

                          <h3 className="text-2xl font-semibold tracking-tight text-mauve-800 dark:text-white md:text-3xl">
                            {item.title}
                          </h3>

                          <p className="max-w-2xl text-sm text-slate-600 md:text-base dark:text-slate-300">
                            {item.subtitle}
                          </p>

                          <p className="max-w-2xl text-sm leading-6 text-slate-700 dark:text-slate-300">
                            {item.short}
                          </p>

                          <div
                            className={`mt-2 inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition ${styles.moreInfo}`}
                          >
                            <span>More info</span>
                            <ChevronDown className="h-4 w-4 transition duration-300 group-open:rotate-180" />
                          </div>
                        </div>
                      </summary>

                      <div
                        className={`border-t px-6 py-6 md:px-10 ${styles.detailBorder}`}
                      >
                        <div
                          className={`mx-auto max-w-2xl rounded-3xl bg-white/90 px-6 py-5 shadow-sm ring-1 ring-slate-100 transition-colors ${styles.detailBox}`}
                        >
                          <p className="text-[15px] leading-7 text-slate-700 md:text-base dark:text-slate-300">
                            {item.details}
                          </p>
                        </div>
                      </div>
                    </details>
                  ))}
                </div>
              </section>
            );
          })}
        </div>
      </div>
    </div>
  );
}