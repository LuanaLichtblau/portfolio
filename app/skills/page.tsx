import Link from "next/link";
import { ChevronDown } from "lucide-react";

type TopSection = {
  title: string;
  accent: "violet" | "emerald";
  modules: string[];
  acquiredSkills: string[];
  infoText: string;
};

type BottomTextSection = {
  heading: string;
  text: string;
};

type BottomSection = {
  title: string;
  accent: "violet" | "emerald";
  sections: BottomTextSection[];
  modules?: string[];
  link?: {
    label: string;
    href: string;
  };
};

export default function SkillsPage() {
  const topSections: TopSection[] = [
    {
      title: "Programming & Software Engineering",
      accent: "violet",
      modules: [
        "Object Oriented Programming with Java",
        "Data Base Systems",
        "Software Construction",
        "Requirements Engineering",
        "Software Development Processes",
      ],
      acquiredSkills: [
        "Java",
        "SQL",
        "NoSQL",
        "Agile Processes",
        "Database Design",
        "Software Testing",
        "Git",
        "CI/CD",
        "Build Tools",
        "Clean Code",
        "Software Architecture Basics",
        "User Stories",
        "Requirement Analysis",
      ],
      infoText: `• Developed Java applications with GUI and persistent data storage
• Applied object-oriented programming and core data structures (List, Map, Set)
• Worked with streams, lambda expressions and modern Java features
• Implemented unit testing and debugging workflows
• Designed and implemented relational databases using SQL
• Applied clean code principles and refactoring techniques

Development Workflow:
• Worked with version control and build tools
• Applied CI/CD concepts and automated workflows
• Structured projects using modular architecture principles
• Defined requirements using user stories, use cases and UML`,
    },
    {
      title: "ICT Systems",
      accent: "emerald",
      modules: [
        "IT System Management",
        "System Administration",
        "Data Networks",
      ],
      acquiredSkills: [
        "Linux",
        "System Administration",
        "Networking",
        "TCP/IP",
        "Routing (RIP, OSPF)",
        "Operating Systems",
        "Shell Scripting",
        "System Monitoring",
        "Virtualization Basics",
        "IT Service Management",
        "Security Basics",
      ],
      infoText: `• Administered Linux systems (users, permissions, file systems)
• Configured networking basics (TCP/IP, routing, OSI model)
• Worked with shell commands and basic scripting
• Monitored system performance and managed resources

Project Work:
• Deployed Gitea with MariaDB in a Linux environment
• Integrated services using NGINX and SSL
• Implemented automated backups
• Integrated monitoring using Prometheus and Grafana`,
    },
  ];

  const bottomSections: BottomSection[] = [
    {
      title: "Project Work",
      accent: "violet",
      sections: [
        {
          heading: "Project",
          text: "This year-long project was carried out for Syngenta, a global agricultural company. The goal was to address inconsistent agricultural trial protocols and improve standardization without disrupting the researchers’ existing workflow.",
        },
        {
          heading: "Team, Role & Process",
          text: "We worked in a Scrum team of 7 people. During the first half of the project, I contributed as a Developer. In the second half, I took on a combined Developer + Scrum Master role, supporting both implementation and team coordination.",
        },
        {
          heading: "Technical Solution",
          text: "We developed a prototype application using large language models (LLMs) to review and standardize agricultural testing protocols. The solution follows a two-stage approach: first, protocols are analyzed to detect inconsistencies, and then they are regenerated in a more consistent and structured format.",
        },
      ],
      link: {
        label: "View project page",
        href: "https://web0.fhnw.ch/ht/informatik/ip34/26bb/agriculturetrialsexplorer/",
      },
    },
    {
      title: "Mathematics",
      accent: "emerald",
      modules: [
        "Discrete Probability",
        "Introduction to Analysis",
        "Linear Algebra and Geometry",
        "Mathematical Foundations of Computer Science",
      ],
      sections: [
        {
          heading: "Foundation",
          text: "Mathematics strengthens analytical thinking, abstraction, and structured approach to technical problems.",
        },
        {
          heading: "Relevance for Computer Science",
          text: "It supports logical reasoning and helps to understand more complex technical concepts with greater precision and clarity.",
        },
      ],
    },
  ];

  const styles = (accent: "violet" | "emerald") => {
    if (accent === "emerald") {
      return {
        ring: "ring-emerald-100 dark:ring-emerald-900/40",
        heading: "text-emerald-700 dark:text-emerald-400",
        moduleTag:
          "border border-emerald-700/30 bg-emerald-100/40 text-emerald-800 dark:border-emerald-700/40 dark:bg-emerald-950/30 dark:text-emerald-300",
        skillTag:
          "border border-emerald-700/20 bg-white text-slate-700 dark:border-emerald-700/40 dark:bg-[#20192b] dark:text-slate-200",
        divider: "border-emerald-100 dark:border-emerald-900/40",
        moreInfo:
          "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200 dark:bg-emerald-950/30 dark:text-emerald-300 dark:ring-emerald-900/40",
        subheading: "text-emerald-700 dark:text-emerald-400",
      };
    }

    return {
      ring: "ring-violet-100 dark:ring-violet-900/40",
      heading: "text-violet-900/80 dark:text-violet-400",
      moduleTag:
        "border border-violet-300 bg-violet-100/40 text-violet-900/80 dark:border-violet-700/40 dark:bg-[#1a1326] dark:text-violet-300",
      skillTag:
        "border border-violet-200 bg-white text-slate-700 dark:border-violet-700/40 dark:bg-[#20192b] dark:text-slate-200",
      divider: "border-violet-200 dark:border-violet-900/40",
      moreInfo:
        "bg-violet-50 text-violet-900/80 ring-1 ring-violet-300 dark:bg-[#1a1326] dark:text-violet-300 dark:ring-violet-900/40",
      subheading: "text-violet-900/80 dark:text-violet-400",
    };
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 via-violet-50 to-emerald-50 text-mauve-800 transition-colors dark:from-[#0f0b14] dark:via-[#140f1f] dark:to-[#0b1410] dark:text-slate-100">
      <style>{`
        details > summary { list-style: none; }
        details > summary::-webkit-details-marker { display: none; }
      `}</style>

      <div className="mx-auto max-w-6xl px-6 py-12 md:px-10 md:py-20">
        <header className="mx-auto max-w-3xl text-center">
          <p className="mt-5 inline-flex rounded-full border border-violet-900/80 bg-white px-6 py-2 text-xl font-semibold text-violet-900/80 shadow-sm dark:border-violet-700/40 dark:bg-[#1a1326] dark:text-violet-300">
            Skills
          </p>

          <h1 className="mt-5 text-4xl font-semibold tracking-tight text-mauve-800 dark:text-white">
            Skill Set & Education
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-[15px] leading-7 text-slate-700 md:text-base dark:text-slate-300">
            This page provides an overview of the skills I acquired through
            completed modules or projects in my studies.
          </p>
        </header>

        <section className="mt-14 grid gap-6 lg:grid-cols-2">
          {topSections.map((section) => {
            const s = styles(section.accent);

            return (
              <div
                key={section.title}
                className={`rounded-[1.75rem] bg-white/80 p-6 shadow ring-1 transition-colors dark:bg-[#181420] ${s.ring} md:p-8`}
              >
                <h2
                  className={`text-center text-lg font-semibold uppercase tracking-[0.24em] ${s.heading}`}
                >
                  {section.title}
                </h2>

                <h3 className="my-5 text-center text-sm font-semibold uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400">
                  Completed Modules
                </h3>

                <div className="mt-8 flex flex-wrap justify-center gap-3">
                  {section.modules.map((module) => (
                    <span
                      key={module}
                      className={`rounded-full px-4 py-2 text-sm font-medium ${s.moduleTag}`}
                    >
                      {module}
                    </span>
                  ))}
                </div>

                <div className={`my-8 border-t ${s.divider}`} />

                <h3 className="text-center text-sm font-semibold uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400">
                  Acquired Skills
                </h3>

                <div className="mt-5 flex flex-wrap justify-center gap-3">
                  {section.acquiredSkills.map((skill) => (
                    <span
                      key={skill}
                      className={`rounded-full px-4 py-2 text-sm font-medium ${s.skillTag}`}
                    >
                      {skill}
                    </span>
                  ))}
                </div>

                <details className="group mt-8 overflow-hidden rounded-2xl bg-white/70 shadow-sm ring-1 ring-slate-100 transition-colors dark:bg-[#20192b] dark:ring-slate-800">
                  <summary className="cursor-pointer px-5 py-4">
                    <div
                      className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition ${s.moreInfo}`}
                    >
                      <span>More info</span>
                      <ChevronDown className="h-4 w-4 transition duration-300 group-open:rotate-180" />
                    </div>
                  </summary>

                  <div className={`border-t px-5 py-5 ${s.divider}`}>
                    <p className="whitespace-pre-line text-[15px] leading-7 text-slate-700 dark:text-slate-300">
                      {section.infoText}
                    </p>
                  </div>
                </details>
              </div>
            );
          })}
        </section>

        <section className="mt-12 grid gap-6 lg:grid-cols-2">
          {bottomSections.map((section) => {
            const s = styles(section.accent);
            const isMathSection = section.title === "Mathematics";

            return (
              <div
                key={section.title}
                className={`rounded-[1.75rem] bg-white/80 p-6 shadow ring-1 transition-colors dark:bg-[#181420] ${s.ring} md:p-8`}
              >
                <h2
                  className={`text-center text-lg font-semibold uppercase tracking-[0.24em] ${s.heading}`}
                >
                  {section.title}
                </h2>

                {isMathSection && (
                  <h3 className="my-5 text-center text-sm font-semibold uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400">
                    Completed Modules
                  </h3>
                )}

                {section.modules && section.modules.length > 0 ? (
                  <div className="mt-8 flex flex-wrap justify-center gap-3">
                    {section.modules.map((module) => (
                      <span
                        key={module}
                        className={`rounded-full px-4 py-2 text-sm font-medium ${s.moduleTag}`}
                      >
                        {module}
                      </span>
                    ))}
                  </div>
                ) : null}

                <div className="mt-8 space-y-6">
                  {section.sections.map((entry, index) => (
                    <div key={entry.heading}>
                      <h3
                        className={`text-sm font-semibold uppercase tracking-[0.18em] ${s.subheading}`}
                      >
                        {entry.heading}
                      </h3>
                      <p className="mt-2 text-[15px] leading-7 text-slate-700 dark:text-slate-300">
                        {entry.text}
                      </p>
                      {index < section.sections.length - 1 ? (
                        <div className={`mt-5 border-t ${s.divider}`} />
                      ) : null}
                    </div>
                  ))}

                  {section.link ? (
                    <>
                      <div className={`border-t pt-6 ${s.divider}`}>
                        <a
                          href={section.link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`inline-flex rounded-full px-4 py-2 text-sm font-medium transition ${s.moreInfo}`}
                        >
                          {section.link.label}
                        </a>
                      </div>
                    </>
                  ) : null}
                </div>
              </div>
            );
          })}
        </section>

        <section className="mt-16">
          <div className="mb-8 text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-violet-900/80 dark:text-violet-400">
              Continue exploring
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-mauve-800 dark:text-white">
              Learn more about my background
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-slate-600 dark:text-slate-400">
              You can return to my portfolio overview or continue to my work
              experience page for a broader picture of my background.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <Link
              href="/"
              className="group rounded-[1.75rem] bg-white/80 p-8 shadow ring-1 ring-violet-100 transition hover:-translate-y-1 hover:shadow-xl dark:bg-[#181420] dark:ring-violet-900/40"
            >
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-violet-900/80 dark:text-violet-400">
                Portfolio
              </p>
              <h3 className="mt-4 text-2xl font-bold text-mauve-800 dark:text-white">
                Back to my portfolio page
              </h3>
              <p className="mt-4 leading-7 text-slate-600 dark:text-slate-400">
                Return to the main page to view my profile, current goals,
                contact details, and overall introduction.
              </p>
              <p className="mt-6 text-sm font-semibold text-violet-900/80 transition group-hover:text-violet-700 dark:text-violet-400 dark:group-hover:text-violet-300">
                Go to portfolio →
              </p>
            </Link>

            <Link
              href="/cv"
              className="group rounded-[1.75rem] bg-white/80 p-8 shadow ring-1 ring-emerald-100 transition hover:-translate-y-1 hover:shadow-xl dark:bg-[#181420] dark:ring-emerald-900/40"
            >
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-emerald-700/80 dark:text-emerald-400">
                Work Experience
              </p>
              <h3 className="mt-4 text-2xl font-bold text-mauve-800 dark:text-white">
                Explore my CV page
              </h3>
              <p className="mt-4 leading-7 text-slate-600 dark:text-slate-400">
                See my professional experience, previous roles, and the
                practical environments in which I have worked so far.
              </p>
              <p className="mt-6 text-sm font-semibold text-emerald-700 transition group-hover:text-emerald-800 dark:text-emerald-400 dark:group-hover:text-emerald-300">
                View CV →
              </p>
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}